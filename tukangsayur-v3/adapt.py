#!/usr/bin/env python3
"""Runner-side adapt: inventory roblox kit, install tukangsayur video, patch Root.
Runs ONLY on GitHub Actions runner. setup scripts in kit are audited as text, never executed.
Fails loudly with audit.log so iteration 2 can adapt to real kit API."""
import os, re, shutil, sys, glob
SRC = os.environ['SRC']; PROJECT = os.environ['PROJECT']; WS = os.environ['GITHUB_WORKSPACE']
log = open(os.path.join(PROJECT, 'audit.log'), 'w', encoding='utf-8')
def L(*a): print(*a); print(*a, file=log)
zip_path = os.path.join(SRC, 'kits', 'roblox', 'animated-shorts-kit.zip')
L('zip exists:', os.path.exists(zip_path))
extract = os.path.join(PROJECT, 'kit-extract'); os.makedirs(extract, exist_ok=True)
import zipfile, hashlib
L('zip sha256:', hashlib.sha256(open(zip_path,'rb').read()).hexdigest())
zipfile.ZipFile(zip_path).extractall(extract)
allf = [os.path.relpath(p, extract) for p in glob.glob(extract+'/**', recursive=True) if os.path.isfile(p)]
L('== KIT INVENTORY (%d files) ==' % len(allf))
for f in sorted(allf)[:400]: L(' ', f)
# audit any setup/install scripts as text only
for f in allf:
    if re.search(r'(setup|install)\.(sh|ps1|bat)$', f, re.I):
        L('== SETUP SCRIPT AUDIT (text only, NOT executed):', f)
        L(open(os.path.join(extract,f), encoding='utf-8', errors='replace').read()[:3000])
# locate Remotion code dir: package.json mentioning remotion
code = None
for f in allf:
    if f.endswith('package.json'):
        t = open(os.path.join(extract,f), encoding='utf-8', errors='replace').read()
        if 'remotion' in t: code = os.path.dirname(os.path.join(extract,f)); L('code dir:', code); L(t[:2000]); break
if not code: L('FATAL: no remotion package.json found'); log.close(); sys.exit(2)
open(os.path.join(PROJECT,'code-dir.txt'),'w').write(code)
# dump headers of example videos + engine entry for API discovery
for pat in ['src/videos/_template/*','src/engine/render/Video.tsx','src/engine/core/clock.ts','src/engine/camera/takes_api.ts','src/engine/look/look.ts','src/videos/*/stage.ts','src/videos/*/takes.ts','src/videos/*/set.tsx','src/videos/*/timeline.ts','src/Root.tsx','src/index.ts','webpack.mjs','render.command']:
    for p in sorted(glob.glob(os.path.join(code,pat)))[:4]:
        L('== HEAD', os.path.relpath(p,code)); L(open(p,encoding='utf-8',errors='replace').read()[:6000])
# install our video + audio
dst = os.path.join(code,'src','videos','tukangsayur'); os.makedirs(dst, exist_ok=True)
for f in glob.glob(os.path.join(WS,'tukangsayur-v3','src','videos','tukangsayur','*')):
    shutil.copy(f, dst); L('installed', os.path.basename(f))
pub = os.path.join(code,'public','tukangsayur'); os.makedirs(pub, exist_ok=True)
audios = glob.glob(os.path.join(WS,'tukangsayur-v3','audio','*'))
# Audio biner dikirim sebagai base64 teks (snapshot push UTF-8 saja):
# decode audio-final.mp3.b64 -> public/tukangsayur/audio-final.mp3
import base64
for f in audios:
    if f.endswith('.b64'):
        raw = base64.b64decode(open(f, encoding='utf-8').read())
        out = os.path.join(pub, os.path.basename(f)[:-4])
        open(out, 'wb').write(raw); L('audio decoded', os.path.basename(out), len(raw))
    else:
        shutil.copy(f, pub); L('audio', os.path.basename(f))
if not audios:
    # Gerbang stills sebelum VO ada: lepas Audio dari salinan terpasang
    # agar still tidak gagal file hilang. Full WAJIB audio-final.mp3.
    mp = os.path.join(dst, 'TukangSayur.tsx'); mt = open(mp, encoding='utf-8').read()
    mt = mt.replace("import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';",
                    "import { AbsoluteFill, useCurrentFrame } from 'remotion';")
    mt = re.sub(r"\s*<Audio[^/]*/>", "", mt)
    open(mp, 'w', encoding='utf-8').write(mt)
    L('WARNING: audio kosong, Audio dilepas untuk stills; full butuh tukangsayur-v3/audio/audio-final.mp3(.b64)')
# find roblox character component, fix import in set.tsx
rob = [p for p in glob.glob(code+'/**', recursive=True) if os.path.basename(p).lower().startswith('roblox') and p.endswith(('.tsx','.ts'))]
L('roblox component candidates:', [os.path.relpath(p,code) for p in rob])
if rob:
    rel = os.path.relpath(rob[0], dst).replace(os.sep,'/').rsplit('.',1)[0]
    if not rel.startswith('.'): rel = './'+rel
    sp = os.path.join(dst,'set.tsx'); t = open(sp,encoding='utf-8').read()
    t = t.replace('../../engine/chars/roblox', rel); open(sp,'w',encoding='utf-8').write(t)
    L('set.tsx roblox import ->', rel)
    L('== HEAD roblox component'); L(open(rob[0],encoding='utf-8',errors='replace').read()[:2500])

# register composition in Root.tsx (best-effort; audit shows result)
roots = glob.glob(os.path.join(code,'src','Root.tsx'))
if roots:
    rp = roots[0]; t = open(rp,encoding='utf-8').read()
    if 'TukangSayur' not in t:
        t = "import { TukangSayur } from './videos/tukangsayur/TukangSayur';\nimport { TOTAL_FRAMES, FPS } from './videos/tukangsayur/timeline';\n" + t
        comp = '<Composition id="TukangSayur" component={TukangSayur} durationInFrames={TOTAL_FRAMES} fps={FPS} width={720} height={1280} />'
        if '</>' in t: t = t.replace('</>', comp + '</>', 1)
        elif '</Composition>' in t: t = t.replace('</Composition>', '</Composition>' + comp, 1)
        open(rp,'w',encoding='utf-8').write(t); L('Root.tsx patched with TukangSayur composition')
    L('== HEAD Root.tsx after patch'); L(open(rp,encoding='utf-8').read()[:2000])

log.close(); print('adapt ok')
