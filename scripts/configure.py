#!/usr/bin/env python3
"""iOS projesini ayarlar: Info.plist, yalnızca iPhone, ikon ve açılış ekranı.
`npx cap sync ios` sonrasında (yerelde ve GitHub Actions'ta) çalıştırılır. Tekrar çalıştırmak güvenlidir."""
import json, os, plistlib, re, shutil
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = json.load(open(os.path.join(R, 'ios-config.json')))
app = os.path.join(R, 'ios', 'App', 'App')
assert re.fullmatch(r'\d+(\.\d+)*', cfg['version'])

p = os.path.join(app, 'Info.plist')
d = plistlib.load(open(p, 'rb'))
d['CFBundleDisplayName'] = cfg['displayName']
d['CFBundleDevelopmentRegion'] = 'tr'
d['CFBundleLocalizations'] = ['tr']
d['ITSAppUsesNonExemptEncryption'] = False
d['UIRequiredDeviceCapabilities'] = ['arm64']
d['UIStatusBarHidden'] = True
d['UIViewControllerBasedStatusBarAppearance'] = False
d['UIRequiresFullScreen'] = True
d['LSApplicationCategoryType'] = 'public.app-category.games'
d['UISupportedInterfaceOrientations'] = ['UIInterfaceOrientationPortrait', 'UIInterfaceOrientationLandscapeLeft', 'UIInterfaceOrientationLandscapeRight']
# reklam ve izleme yok
for k in ('UISupportedInterfaceOrientations~ipad', 'GADApplicationIdentifier', 'NSPhotoLibraryAddUsageDescription',
          'NSUserTrackingUsageDescription', 'SKAdNetworkItems'):
    d.pop(k, None)
plistlib.dump(d, open(p, 'wb'))

pb = os.path.join(R, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj')
s = open(pb).read()
s = re.sub(r'\n\s*CODE_SIGN_ENTITLEMENTS = [^;]+;', '', s)
s = re.sub(r'PRODUCT_BUNDLE_IDENTIFIER = [^;]+;', 'PRODUCT_BUNDLE_IDENTIFIER = %s;' % cfg['bundleId'], s)
s = re.sub(r'MARKETING_VERSION = [^;]+;', 'MARKETING_VERSION = %s;' % cfg['version'], s)
s = re.sub(r'IPHONEOS_DEPLOYMENT_TARGET = [^;]+;', 'IPHONEOS_DEPLOYMENT_TARGET = 16.4;', s)
s = re.sub(r'TARGETED_DEVICE_FAMILY = [^;]+;', 'TARGETED_DEVICE_FAMILY = 1;', s)
open(pb, 'w').write(s)

ic = os.path.join(app, 'Assets.xcassets', 'AppIcon.appiconset')
shutil.copy(os.path.join(R, 'res', 'icon-1024.png'), os.path.join(ic, 'AppIcon-512@2x.png'))
sp = os.path.join(app, 'Assets.xcassets', 'Splash.imageset')
for f in os.listdir(sp):
    if f.endswith('.png'):
        shutil.copy(os.path.join(R, 'res', 'splash-2732.png'), os.path.join(sp, f))

# Yeni sürüm penceresi: App Store kimliği belli olunca (ios-config.json) kendiliğinden eklenir
pub = os.path.join(app, 'public')
if cfg.get('appStoreId') and os.path.isdir(pub):
    assert re.fullmatch(r'\d+', cfg['appStoreId']) and re.fullmatch(r'#[0-9a-f]{6}', cfg['guncelleRenk'])
    g = open(os.path.join(R, 'src', 'guncelle.js'), encoding='utf-8').read()
    for a, b in (("'__SURUM__'", cfg['version']), ("'__APPID__'", cfg['appStoreId']), ("'__RENK__'", cfg['guncelleRenk'])):
        assert g.count(a) == 1, a
        g = g.replace(a, "'%s'" % b)
    open(os.path.join(pub, 'guncelle.js'), 'w', encoding='utf-8').write(g)
    f = os.path.join(pub, 'index.html')
    h = open(f, encoding='utf-8').read()
    if 'src="guncelle.js"' not in h:
        i = h.rfind('</body>'); assert i > 0
        open(f, 'w', encoding='utf-8').write(h[:i] + '<script src="guncelle.js"></script>\n' + h[i:])
    print('Yeni sürüm penceresi eklendi ·', cfg['version'])
print('iOS ayarları uygulandı ·', cfg['bundleId'], cfg['version'])
