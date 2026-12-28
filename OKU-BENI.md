# Otağ: Obadan Devlete · iOS uygulaması

Oyunun kaynağı ve iPhone uygulaması aynı depodadır. Mac gerekmez; derlemeyi GitHub Actions'ın macOS makineleri yapar.

- `oyun/` · oyunun kaynağı: `src/` (three.js kodu), `assets/` (modeller, dokular, sesler), `index.html`, `blender/` (yapı modellerini üreten betikler). Varlıkların lisansları `KAYNAKLAR.txt` içindedir.
- `src/native.js` · kaydın ikinci kopyasını uygulama klasöründe tutar, sonra oyunu başlatır.
- `src/guncelle.js` · yeni sürüm penceresi. `ios-config.json` içinde `appStoreId` dolunca açılır.
- `ios-config.json` · paket kimliği, ad ve sürüm.
- `npm run www` · `www/` klasörünü üretir (depoda tutulmaz).

Uygulama hesapsızdır, internetsiz çalışır, reklam ve izleme içermez.

## İlk kurulum
1. Settings > Secrets and variables > Actions: `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`.
2. Actions > Hazırlık > Run workflow: anahtarları denetler, paket kimliğini oluşturur.
3. App Store Connect > Uygulamalar > + > Yeni uygulama: ad **Otağ: Obadan Devlete**, dil Türkçe, paket kimliği `com.yaylacigames.otag`, SKU `otag`.
4. Actions > iOS > Run workflow: imzalı derler ve TestFlight'a yükler.
