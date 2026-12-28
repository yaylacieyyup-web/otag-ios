// Uygulama köprüsü: ses ayarı, kaydın ikinci kopyası ve oyunun başlatılması.
// Oyun kaydını localStorage'a yazar; iOS yer darlığında onu silebilir. Bu yüzden kayıt ayrıca
// uygulamanın kendi klasörüne, sırayla iki dosyaya yazılır (biri yarım kalırsa öbürü durur;
// bu klasör iCloud yedeğine de girer). Açılışta hangisi daha yeniyse o kullanılır.
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

const ANAHTAR = 'otag-1', ASIL = 'otag-1-asil', DOSYA = ['kayit-a.json', 'kayit-b.json'];
const YER = { directory: Directory.Library, encoding: Encoding.UTF8 };
let sira = 0, son = null, acik = false, yaziyor = false, yine = false;

const gecerli = s => { try { const j = JSON.parse(s); return j && j.v === 1 && j.boy && j.t > 0 ? j : null; } catch (e) { return null; } };
const al = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

async function oku() {
  let varlar;
  try { varlar = (await Filesystem.readdir({ path: '', directory: YER.directory })).files.map(f => f.name || f); }
  catch (e) { return false; }
  let en = null;
  for (let i = 0; i < 2; i++) {
    if (!varlar.includes(DOSYA[i])) continue;
    let ham;
    try { ham = (await Filesystem.readFile({ path: DOSYA[i], ...YER })).data; } catch (e) { return false; }
    try { const p = JSON.parse(ham), j = gecerli(p.s); if (j && (!en || j.t > en.t)) en = { t: j.t, i, p }; } catch (e) {}
  }
  if (en) { sira = 1 - en.i; son = en.p.s + '|' + (en.p.a || ''); }
  return en || true;
}

async function yedekle() {
  if (!acik) return;
  if (yaziyor) { yine = true; return; }
  const s = al(ANAHTAR), a = al(ASIL) || '';
  if (!gecerli(s) || s + '|' + a === son) return;
  yaziyor = true;
  try { await Filesystem.writeFile({ path: DOSYA[sira], data: JSON.stringify({ s, a }), ...YER }); sira = 1 - sira; son = s + '|' + a; }
  catch (e) {}
  yaziyor = false;
  if (yine) { yine = false; yedekle(); }
}

// iPhone'un sessiz düğmesi açıkken de oyun sesi çalsın (Safari'nin Audio Session desteği varsa)
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}

(async () => {
  const y = await Promise.race([oku(), new Promise(r => setTimeout(() => r(false), 4000))]);
  // okunamadıysa bu oturumda dosyaya dokunulmaz: eski yedek ezilmesin
  acik = y !== false;
  if (y && y !== true) {
    const c = gecerli(al(ANAHTAR));
    if (!c || c.t < y.t) try {
      localStorage.setItem(ANAHTAR, y.p.s);
      if (y.p.a) localStorage.setItem(ASIL, y.p.a); else localStorage.removeItem(ASIL);
    } catch (e) {}
  }
  const o = document.createElement('script');
  o.src = 'oyun.js';
  o.onerror = () => { document.getElementById('loadT').textContent = 'Oyun açılamadı. Uygulamayı kapatıp yeniden aç.'; };
  document.body.appendChild(o);
  setInterval(yedekle, 20000);
  // oyun kendi kaydını aynı olayda yazar: hemen ardından yedeklensin
  document.addEventListener('visibilitychange', () => { if (document.hidden) setTimeout(yedekle, 0); });
})();
