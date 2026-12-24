"""Package a validated build without caches, private inputs, or test captures."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import re
import shutil
import sys

root = Path(__file__).resolve().parent
out = root / 'release'
out.mkdir(exist_ok=True)
release = ['index.html', 'preview.mjs', '启动本机预览.cmd', 'style.css', 'immersive.css', 'director.css', 'keepsake.css', 'unveil.css', 'post.css', 'touch.css', 'garden.css', 'paper.css', 'story.css', 'winter.js', 'THREE-LICENSE.txt', 'README.md',
           'hands/lens.js', 'hands/hand-worker-bundle.js', 'hands/NOTICE.txt',
           'hands/LICENSE-MEDIAPIPE.txt']
preview = 'docs/preview.jpg'
(out / '第61秒-作品预览.jpg').write_bytes((root / preview).read_bytes())
release.append(preview)
source = release + ['package.json', 'package-lock.json', 'build.js', 'pack.py',
                    '.gitattributes', '.gitignore', 'hands-source/.gitignore',
                    '.github/workflows/release.yml', 'RELEASE.md', 'server/parcel.mjs', 'server/README.md']
source.extend(p.relative_to(root).as_posix() for folder in ['src', 'checks']
              for p in sorted((root / folder).glob('*.js')))
source.extend('hands-source/' + p for p in [
    'README.md', 'package.json', 'package-lock.json', 'build.cjs', 'worker.js',
    'lens.js', 'gesture-test.cjs', 'test.cjs', 'test.html', 'scenarios.cjs'])

# Only the generated fictional sample may supply the online demonstration.
if '--pages' in sys.argv:
    site = out / 'site'
    site.mkdir(exist_ok=True)
    allowed = {name for name in release if name.endswith(('.css', '.js', '.txt')) or name == 'index.html'}
    allowed.add('letter.html')
    for item in site.rglob('*'):
        if item.is_symlink() or (item.is_file() and item.relative_to(site).as_posix() not in allowed):
            raise ValueError(f'Unexpected file in Pages staging directory: {item.name}')
    for name in release:
        if not name.endswith(('.css', '.js', '.txt')) and name != 'index.html':
            continue
        destination = site / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(root / name, destination)
    gift = (out / '第61秒-示例来信.html').read_text(encoding='utf-8')
    code = re.search(r'<body\s+data-gift="([A-Za-z0-9_-]{1,12000})"',gift)[1]
    target = './#winter=' + code
    (site / 'letter.html').write_text(
        '<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
        '<title>小屿寄来的一封圣诞来信</title>'
        f'<meta http-equiv="refresh" content="0;url={target}">'
        f'<a href="{target}">拆开礼物</a></html>',encoding='utf-8')

for flavor, entries in [('完整离线版', release), ('项目源码', source)]:
    path = out / f'第61秒-{flavor}.zip'
    with ZipFile(path, 'w', ZIP_DEFLATED, compresslevel=7) as z:
        for name in entries:
            z.write(root / name, name)
    with ZipFile(path) as z:
        assert z.namelist() == entries and z.testzip() is None
        for name in entries:
            assert z.read(name) == (root / name).read_bytes()
    print(path.name, len(entries), 'files,', path.stat().st_size, 'bytes verified')
