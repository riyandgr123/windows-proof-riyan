#!/usr/bin/env python3
"""Assemble stickman kit project on the CI runner only.

Audits tools/setup.sh as text (never runs it), copies engine + example story
into project/web, copies render/sheet tools to project root, scans imports,
and patches Chromium launch flags to SwiftShader if absent.
No network, no credentials, writes only inside --project.
"""
import argparse
import re
import shutil
import sys
from pathlib import Path

SUSPICIOUS = re.compile(
    r"(curl|wget|Invoke-WebRequest|Invoke-Expression|iex\b|rm\s+-rf|Remove-Item|"
    r"credential|password|token|secret|ssh|AppData|registry|reg\s+add|"
    r"git\s+clone|npm\s+(i|install|pack)|pip\s+install|https?://)",
    re.IGNORECASE,
)
IMPORT_RE = re.compile(r"""(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"]+)['"]""")


def log(lines, msg):
    lines.append(msg)
    print(msg, flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kit", required=True, help="extracted cartoon-short-kit dir")
    ap.add_argument("--project", required=True)
    args = ap.parse_args()
    kit = Path(args.kit).resolve()
    project = Path(args.project).resolve()
    web = project / "web"
    web.mkdir(parents=True, exist_ok=True)
    lines = []

    # --- inventory ---
    log(lines, "== KIT INVENTORY ==")
    for p in sorted(kit.rglob("*")):
        if p.is_file():
            log(lines, f"{p.stat().st_size:>9}  {p.relative_to(kit)}")

    # --- audit setup.sh as text only; never execute it ---
    setup = kit / "tools" / "setup.sh"
    log(lines, "\n== SETUP.SH AUDIT (text only, NOT executed) ==")
    if setup.exists():
        text = setup.read_text(encoding="utf-8", errors="replace")
        log(lines, text)
        hits = [ln for ln in text.splitlines() if SUSPICIOUS.search(ln)]
        log(lines, f"-- suspicious-pattern lines: {len(hits)}")
        for h in hits:
            log(lines, f"   HIT: {h.strip()}")
    else:
        log(lines, "setup.sh not found")
    for name in ("vendor/toon.ts", "vendor/three.module.js", "mix.py", "tools/mix.py"):
        log(lines, f"present in kit: {name} = {(kit / name).exists()}")

    # --- assemble project ---
    log(lines, "\n== ASSEMBLE ==")
    engine = kit / "engine"
    if not engine.is_dir():
        log(lines, "FATAL: engine/ missing in kit")
        (project / "audit.log").write_text("\n".join(lines), encoding="utf-8")
        return 2
    for p in sorted(engine.iterdir()):
        if p.is_file():
            shutil.copy2(p, web / p.name)
            log(lines, f"engine/{p.name} -> web/{p.name}")
    story = kit / "example" / "soldier" / "story.js"
    if story.exists():
        shutil.copy2(story, web / "story.js")
        log(lines, "example/soldier/story.js -> web/story.js")
    else:
        log(lines, "WARN: example/soldier/story.js missing")
    for tool in ("render.mjs", "sheet.py", "timing.py"):
        src = kit / "tools" / tool
        if src.exists():
            shutil.copy2(src, project / tool)
            log(lines, f"tools/{tool} -> {tool}")

    # --- import scan ---
    log(lines, "\n== IMPORTS ==")
    missing = []
    for p in sorted(list(web.glob("*.js")) + [project / "render.mjs"]):
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8", errors="replace")
        for spec in IMPORT_RE.findall(text):
            log(lines, f"{p.name}: import '{spec}'")
            if spec.startswith("."):
                target = (p.parent / spec).resolve()
                if not target.exists():
                    missing.append(f"{p.name} -> {spec}")
    log(lines, f"-- unresolved relative imports before vendor completion: {missing}")

    # --- SwiftShader launch flags for render.mjs (recorded patch) ---
    render = project / "render.mjs"
    if render.exists():
        text = render.read_text(encoding="utf-8", errors="replace")
        flags = ("args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', "
                 "'--ignore-gpu-blocklist'], ")
        if "swiftshader" in text:
            log(lines, "render.mjs already has swiftshader flags")
        elif "chromium.launch({" in text:
            render.write_text(text.replace("chromium.launch({",
                                           "chromium.launch({ " + flags, 1),
                              encoding="utf-8")
            log(lines, "patched render.mjs launch({ + swiftshader args")
        elif "chromium.launch()" in text:
            render.write_text(text.replace(
                "chromium.launch()",
                "chromium.launch({ " + flags.rstrip(", ") + " })", 1),
                encoding="utf-8")
            log(lines, "patched render.mjs launch() + swiftshader args")
        else:
            log(lines, "WARN: no chromium.launch( pattern found; left as-is")
        for ln in text.splitlines():
            if "launch" in ln or "executablePath" in ln or "channel" in ln:
                log(lines, f"launch-line: {ln.strip()}")

    (project / "audit.log").write_text("\n".join(lines), encoding="utf-8")
    log(lines, "\nprep done")
    return 0


if __name__ == "__main__":
    sys.exit(main())
