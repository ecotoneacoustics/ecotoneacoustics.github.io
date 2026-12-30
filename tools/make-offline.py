#!/usr/bin/env python3
"""Run this after changing anything in assets/models, assets/light, assets/textures or the json files:
    python3 tools/make-offline.py
1. Packs new models (.glb) and .bin files to .gz, which halves what a visitor has to load. To get a model back: gunzip -k assets/models/NAME.glb.gz
2. Writes the version of the 3D files into every page, so browsers that kept the old ones load the new ones.
3. Puts the files of the landing page into assets/offline.js, those of the VR page into assets/offline-vr.js and those of the material models into assets/models/bench/offline.js. They are only used when a page is opened by double click."""
import base64, gzip, hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
for f in [*root.glob('assets/models/*.glb'), *root.glob('assets/light/*.bin')]:
    f.with_name(f.name + '.gz').write_bytes(gzip.compress(f.read_bytes(), 9, mtime=0)); f.unlink()
files = sorted(f for f in [*root.glob('assets/models/*.glb.gz'), *root.glob('assets/light/*'), *root.glob('assets/textures/*'), *root.glob('assets/*.json')] if f.is_file())
alone = lambda f: f.parent.name == 'light' and f.name.startswith('own') or f.name.split('-')[0] in ('woodwool', 'mineral', 'fibres')          # used by the VR page only
room = sorted([f for f in files if alone(f)] + [*root.glob('assets/models/vr/*'), *root.glob('assets/light/vr/*')]); files = [f for f in files if not alone(f)]
bench = sorted(f for f in root.glob('assets/models/bench/*') if f.name != 'offline.js')
mark = hashlib.sha1(b''.join(f.name.encode() + f.read_bytes() for f in files + bench + room)).hexdigest()[:8]
pages = [p for p in [root / 'index.html', root / '404.html', *root.glob('*/index.html'), *root.glob('projects/*/index.html')] if p.exists()]
for page in pages: page.write_text(re.sub(r'data-version="[^"]*"', f'data-version="{mark}"', page.read_text(), count=1))
def pack(name, variable, files, key):
    with open(root / name, 'w') as out:
        out.write(f'/* made by tools/make-offline.py, do not edit */\nself.{variable} = {{\n')
        for f in files: out.write(f'"{key(f)}": "{base64.b64encode(f.read_bytes()).decode()}",\n')
        out.write('}\n')
    return round((root / name).stat().st_size / 1e6, 1)
print(len(files), 'files,', pack('assets/offline.js', 'ECO_FILES', files, lambda f: f.relative_to(root).as_posix()), 'MB;', len(room), 'files of the VR page,', pack('assets/offline-vr.js', 'ECO_VR_FILES', room, lambda f: f.relative_to(root).as_posix()), 'MB;', len(bench), 'files of the models,', pack('assets/models/bench/offline.js', 'ECO_BENCH_FILES', bench, lambda f: f.name), 'MB; version', mark, 'in', len(pages), 'pages')
