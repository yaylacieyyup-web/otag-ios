#!/usr/bin/env python3
"""oyun/ klasöründeki kaynaktan www/'yi üretir (npm run www). www/ depoda tutulmaz, elle düzenlenmez."""
import os, re, shutil, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
O, W = os.path.join(R, 'oyun'), os.path.join(R, 'www')
shutil.rmtree(W, ignore_errors=True)
os.makedirs(W)
shutil.copytree(os.path.join(O, 'assets'), os.path.join(W, 'assets'))
shutil.copy(os.path.join(O, 'KAYNAKLAR.txt'), W)
ES = os.path.join(R, 'node_modules', '.bin', 'esbuild')
def paket(giris, cikis):
    subprocess.run([ES, giris, '--bundle', '--minify', '--format=iife', '--target=safari16.4', '--charset=utf8',
                    '--log-level=warning', '--outfile=' + os.path.join(W, cikis)], check=True)
paket(os.path.join(O, 'src', 'main.js'), 'oyun.js')
paket(os.path.join(R, 'src', 'native.js'), 'native.js')

s = open(os.path.join(O, 'index.html'), encoding='utf-8').read()
s = re.sub(r'<meta name="claude:[^>]*>\n?', '', s)
# oyunu native.js başlatır: önce yedek kayıt okunur, sonra oyun.js yüklenir
s, n = re.subn(r'<script src="oyun\d+\.js" defer></script>', '<script src="native.js"></script>', s)
assert n == 1, 'oyun betiği bulunamadı'
assert not re.search(r'https?://(?!www\.w3\.org/)', s), 'sayfada dış bağlantı var'
open(os.path.join(W, 'index.html'), 'w', encoding='utf-8').write(s)

p = os.path.join(W, 'oyun.js')
j = open(p, encoding='utf-8').read()
# tarayıcıya özel sözler uygulamaya uyarlanır
for a, b in (('Tarayıcını güncelleyip tekrar dene.', 'iPhone yazılımını güncelleyip tekrar dene.'),
             ('İnternetini kontrol edip sayfayı yenile.', 'Uygulamayı kapatıp yeniden aç.')):
    assert j.count(a) == 1, a
    j = j.replace(a, b)
open(p, 'w', encoding='utf-8').write(j)
t = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(W) for f in fs)
print('www hazır · %.1f MB' % (t / 1e6))
