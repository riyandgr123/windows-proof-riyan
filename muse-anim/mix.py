#!/usr/bin/env python3
"""Own mix.py for the stickman kit (kit zip ships without one).

Usage: python mix.py voice.wav music.wav sfx.wav [out.wav]
Locks music gated-RMS to -6.0 dB vs voice, SFX gated-RMS <= -6.0 dB and
SFX peak <= 0.7x voice peak. Prints measured levels. WAV in/out, numpy only.
"""
import sys
import wave

import numpy as np


def read_wav(path):
    with wave.open(path, "rb") as w:
        sr, ch, sw, n = w.getframerate(), w.getnchannels(), w.getsampwidth(), w.getnframes()
        raw = w.readframes(n)
    if sw == 2:
        x = np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768.0
    elif sw == 4:
        x = np.frombuffer(raw, dtype=np.int32).astype(np.float64) / 2147483648.0
    elif sw == 1:
        x = (np.frombuffer(raw, dtype=np.uint8).astype(np.float64) - 128.0) / 128.0
    else:
        raise ValueError(f"unsupported sample width {sw} in {path}")
    if ch > 1:
        x = x.reshape(-1, ch).mean(axis=1)
    return sr, x


def resample(x, sr_from, sr_to):
    if sr_from == sr_to or len(x) == 0:
        return x
    n = int(round(len(x) * sr_to / sr_from))
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)


def gated_rms(x, sr, gate_db=-45.0):
    """RMS over 50 ms blocks above gate relative to peak block."""
    block = max(1, int(sr * 0.05))
    nb = len(x) // block
    if nb == 0:
        return float(np.sqrt(np.mean(x ** 2))) if len(x) else 0.0
    blocks = x[: nb * block].reshape(nb, block)
    rms = np.sqrt(np.mean(blocks ** 2, axis=1))
    keep = rms[rms >= rms.max() * 10 ** (gate_db / 20.0)]
    return float(np.sqrt(np.mean(keep ** 2))) if len(keep) else float(rms.max())


def db(ratio):
    return 20.0 * np.log10(max(ratio, 1e-12))


def main():
    if len(sys.argv) < 4:
        print(__doc__)
        return 2
    voice_p, music_p, sfx_p = sys.argv[1:4]
    out_p = sys.argv[4] if len(sys.argv) > 4 else "mix.wav"
    sr, voice = read_wav(voice_p)
    sr_m, music = read_wav(music_p)
    sr_s, sfx = read_wav(sfx_p)
    music = resample(music, sr_m, sr)
    sfx = resample(sfx, sr_s, sr)

    n = len(voice)
    def fit(x):
        if len(x) >= n:
            return x[:n]
        return np.pad(x, (0, n - len(x)))
    music, sfx = fit(music), fit(sfx)

    v_rms = gated_rms(voice, sr)
    target = v_rms * 10 ** (-6.0 / 20.0)
    m_rms = gated_rms(music, sr)
    if m_rms > 0:
        music = music * (target / m_rms)
    s_rms = gated_rms(sfx, sr)
    if s_rms > 0:
        sfx = sfx * min(1.0, target / s_rms)
    v_peak = float(np.max(np.abs(voice))) if n else 0.0
    s_peak = float(np.max(np.abs(sfx))) if n else 0.0
    if s_peak > 0.7 * v_peak > 0:
        sfx = sfx * (0.7 * v_peak / s_peak)

    mix = voice + music + sfx
    peak = float(np.max(np.abs(mix))) if n else 0.0
    if peak > 0.99:
        mix = mix * (0.99 / peak)
    print(f"voice gated-RMS {db(v_rms):.1f} dBFS peak {db(v_peak):.1f} dBFS")
    print(f"music gated-RMS {db(gated_rms(music, sr) / v_rms):+.2f} dB vs voice (target -6.00)")
    print(f"sfx   gated-RMS {db(gated_rms(sfx, sr) / v_rms):+.2f} dB vs voice, "
          f"peak {float(np.max(np.abs(sfx))) / max(v_peak, 1e-12):.2f}x voice peak (cap 0.70)")
    pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
    with wave.open(out_p, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    print(f"wrote {out_p} sr={sr} dur={n / sr:.2f}s")
    return 0


if __name__ == "__main__":
    sys.exit(main())
