# Baut index.html aus src/ (Assets werden als echte Dateien nach assets/img/ geschrieben).
import re, os, base64, hashlib
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
r = lambda n: open(os.path.join(root, 'src', n), encoding='utf8').read()
main = r('main.js')
# neue Menü-Oberfläche, Sprache und Freischaltungen (src/flow.js, src/i18n-de-en.js) werden vor dem Start eingefügt
main = main.replace('/*@@FLOW@@*/', r('i18n-de-en.js') + '\n' + r('flow.js'), 1)
out = r('head.html') + main + r('mid.html') + r('style.css') + r('noir.css') + r('kid.css') + r('tail.html')
imgdir = os.path.join(root, 'assets', 'img')
os.makedirs(imgdir, exist_ok=True)
EXT = {'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'font/woff2': 'woff2', 'image/svg+xml': 'svg'}
written = set()
existing = {}
for f in os.listdir(imgdir):
    mm = re.match(r'a(\d+)-[0-9a-f]{8}\.\w+$', f)
    mm and existing.setdefault(mm.group(1), f)
def sub(m):
    txt = os.path.join(root, 'src', 'assets', m.group(1) + '.txt')
    if not os.path.exists(txt):
        # frischer Klon ohne src/assets/: die eingecheckte Datei in assets/img/ weiterverwenden
        name = existing.get(m.group(1))
        if not name:
            raise SystemExit('Asset %s fehlt (weder src/assets/%s.txt noch assets/img/a%s-*)' % (m.group(1), m.group(1), m.group(1)))
        written.add(name)
        return 'assets/img/' + name
    data = open(txt, encoding='utf8').read().strip()
    mm = re.match(r'data:([\w/+.-]+);base64,(.*)$', data, re.S)
    if not mm:
        return data
    ext = EXT.get(mm.group(1), 'bin')
    raw = base64.b64decode(mm.group(2))
    name = 'a%s-%s.%s' % (m.group(1), hashlib.sha1(raw).hexdigest()[:8], ext)
    path = os.path.join(imgdir, name)
    if name not in written:
        if not os.path.exists(path):
            open(path, 'wb').write(raw)
        written.add(name)
    return 'assets/img/' + name
out = re.sub(r'__ASSET_(\d+)__', sub, out)
# alte, nicht mehr referenzierte Dateien entfernen
for f in os.listdir(imgdir):
    if f not in written:
        os.remove(os.path.join(imgdir, f))
open(os.path.join(root, 'index.html'), 'w', encoding='utf8', newline='').write(out)
print('index.html', len(out), 'bytes;', len(written), 'Bilddateien,', sum(os.path.getsize(os.path.join(imgdir, f)) for f in written), 'bytes')
