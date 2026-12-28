// 1. bölüm "Kara Kış" metinleri. {ad} yerine oyuncunun verdiği ad gelir.
export const KISI={
 ana:{m:'kadin',ad:'Bilge Ana',r:'Anan',c:'#a08fb0',s:1},
 aga:{m:'alp',ad:'Kutluca',r:'Ağabeyin',c:'#c98a62',s:1.05,si:'kilic'},
 balta:{m:'koylu',ad:'Karaca',r:'Yoldaşın',c:'#c9a184',s:1.08,si:'balta'},
 okcu:{m:'koylu2',ad:'Yağız',r:'Yoldaşın',c:'#93b08a',s:1,si:'kilic'},
 ulak:{m:'koylu2',ad:'Ulak Boran',r:'Kırık okun sahibi',c:'#b7b2ab',s:.97}};
export const HED={
 1:['Ananla konuş','Bilge Ana otağın önünde seni bekliyor.'],
 2:['Yoldaşlarını bul','Karaca ile Yağız obanın girişinde.'],
 3:['İzleri takip et','Geyik izleri doğudaki ormana gidiyor.'],
 3.5:['Geyik avla','Yaya geç, basılı tutup ger, bırak. Rüzgâr arkandan eserse geyikler kokunu erken alır.'],
 4:['Kan izini sür','Karda taze kan var. İz ormanın içine gidiyor.'],
 5:['Ulakla konuş','Yaralı adam seninle konuşmak istiyor.'],
 6:['Ağabeyinle konuş','Kutluca ateşin yanında, yüzü asık.'],
 7:['Ulağı dinle','Gece oldu. Ulağın sana söyleyeceği var.'],
 8:['Obayı savun','Kara sancaklılar obaya saldırıyor.'],
 9:['Sabahı karşıla','Oba geceyi atlattı. Seninle konuşmak istiyorlar.']};
export const SOZ={
 ana:[['ana','Oğul, güzün yardığın odun olmasa donmuştuk. Ama ambar boşaldı, üç günlük aş kaldı.','Avcılar ne diyor?'],['ana','Eli boş döndüler. Kar her izi örtüyor.','Babam nasıl?'],['ana','Ateşi düşmüyor. Kimse söylemiyor ama oba artık sana bakıyor.','Ava ben çıkarım'],['ana','Karaca ile Yağız obanın girişinde. Yalnız gitme.','Duanı eksik etme ana']],
 yol:[['balta','Ayaz kemiğe işliyor {ad} Bey. Baltam bile üşüdü.','Et bulmadan dönmek yok'],['okcu','Şafakta doğu ormanında geyik izi gördüm. Daha tazeydi.','Yolu göster Yağız'],['okcu','Atları bırakalım bey. Nal sesi karda uzağa gider.','Yürüyelim']],
 kan:[['balta','Bu et çocukları doyurur bey. Haydi dönelim. Dur hele, şuna bakın. Karda kan var.','Geyiğin kanı mı?'],['okcu','Değil. Biri yaralı, ayağını sürüyerek gitmiş. Peşinde de çizme izleri var.','İzi sürelim']],
 ulak:[['ulak','Sağ ol yiğit. Canımı sana borçluyum. Adını bağışla.','{ad}. Peşindekiler kim?'],['ulak','Kara sancaklılar. Doğudan gelen büyük ordunun gözcüleri. Geçtikleri yerde ot bitmiyor.','Senden ne istiyorlar?'],['ulak','Şu kırık oku. Hangi obaya varırsa toy çağrısıdır. Dağınık obalar bir araya gelsin diye taşırım.','Demek ondan korkuyorlar'],['balta','Bey, onu götürürsek peşindekiler obamıza gelir.','Biliyorum'],['okcu','Bırakırsak da bu ayazda sabaha çıkmaz.','Haklısın']],
 ulakSon:'Karar senin yiğit. Hangisini seçersen seç, gönlüm kırılmaz.',
 secA:'Obamın misafirisin',secB:'Yaranı saralım, yoluna git',
 ayril:[['ulak','Hakkını helal et {ad}. Kırık okun yarısı sende kalsın. Bir gün lazım olur.','Yolun açık olsun']],
 agaA:[['aga','Bir yabancı için peşimize ordu mu taktın?','Yaralı bir adamı karda bırakmadım'],['aga','Babam ayakta olsa buna izin vermezdi!','Babam olsa ilk o elini uzatırdı'],['ana','Kapımıza gelen misafirdir Kutluca. Töremiz böyle.','Sağ ol ana'],['aga','Töre karın doyurmaz. Bu gece ne olursa senin boynuna!','Olacağı varsa karşılarız']],
 agaB:[['aga','Et getirmişsin kardeş, eline sağlık. Ama kılıcında kan var.','Kara sancaklılarla karşılaştık'],['aga','Yaralı bir adamı karda mı bıraktın yani?','Obayı tehlikeye atamazdım'],['ana','Eti dağıtın, çocuklar doysun. Ama içim hiç rahat değil oğul.','Benim de ana'],['aga','Doğrusunu yapmışsın. Bu gece kılıcımla yatarım, yanındayım.','Gözünü açık tut']],
 geceA:[['ulak','Seni de uyku tutmadı demek. Dinle bak, kurtlar sustu.','Neden sustular?'],['ulak','Kurt ancak kalabalıktan korkar. Geliyorlar yiğit.','Silah başına!']],
 geceB:[['ulak','{ad}! İzinizi buldular, obaya geliyorlar!','Sen gitmemiş miydin?'],['ulak','Yaramı saran eli karanlıkta bırakamazdım. Çabuk ol, az vaktin var.','Silah başına!']],
 son:[['ulak','Bunlar yalnız gözcüydü {ad}. Ordunun kendisi baharda burada olur.','O zaman burada kalamayız'],['ana','Baban gözünü açtı oğul. Tek söz söyledi: "Yurt arayın."','Yurt ararız ana']],
 sonA:[['aga','Ulak haklı çıktı, ben de haksız. Ama beylik ayrı mesele kardeş.','Onu da konuşuruz ağabey']],
 sonB:[['aga','İyi dövüştün kardeş. Ama beylik ayrı mesele.','Onu da konuşuruz ağabey']]};
// bölümden sonra obada kalanların sözleri
export const KALAN={ana:['Baban bugün iki lokma yedi oğul. Şükür.','Kar dinince yola çıkarız. Sandıkları topluyorum.'],aga:['Beylik kılıçla değil akılla olur derler. Göreceğiz.','Baban iyileşince konuşacağız bunları.'],balta:['Baltamı biledim bey. Göç yolu kurtsuz olmaz.','O geyik etinin tadı hâlâ damağımda.'],okcu:['Rüzgârı arkana alma bey. Geyik de düşman da kokunu alır.','Batıda dağların ardı yeşilmiş, öyle derler.'],ulak:['Kırık ok bir obada durmaz yiğit. Yola hazır ol.','Yolda geçen ömür, ateşin kıymetini öğretir.']};
// ---- 2. bölüm "Göç"
Object.assign(KISI,{
 baba:{m:'koylu',ad:'Turalp Bey',r:'Baban',c:'#fff4e2',p:1.12,s:1.02},
 dervis:{m:'haydut',ad:'Gezgin derviş',r:'Yol ehli',c:'#e9d7b4',p:1.9,s:.98},
 hatun:{m:'kiz',ad:'Ilgın Hatun',r:'Akdoğan obasının beyi',c:'#ffffff',s:1.03,si:'kilic',ka:1},
 yig1:{m:'kadin',ad:'Akdoğanlı yiğit',r:'Ilgın Hatun’un yanında',c:'#b9c6a4',s:1,si:'kilic',ka:1},
 yig2:{m:'alp',ad:'Akdoğanlı yiğit',r:'Ilgın Hatun’un yanında',c:'#9fc2b4',s:1.02,si:'balta',ka:1}});
Object.assign(HED,{
 21:['Ananla konuş','Yükler bağlandı. Bilge Ana otağın önünde bekliyor.'],
 22:['Yolu seç','Kutluca ile Boran obanın girişinde tartışıyor.'],
 23:['Kervanla yürü','Kervan yanında olunca ilerler. Uzaklaşırsan seni bekler.'],
 24:['Kağnıyı it','Kağnının arkasına geç, yüzünü kağnıya dön ve çubuğu ileri bas.'],
 25:['Kervanla yürü','Gece olmadan konaklayacak bir yer bulun.'],
 26:['Dervişle konuş','Ateşin başına bir yabancı geldi.'],
 27:['Babanın yanına otur','Turalp Bey seninle konuşmak istiyor.'],
 28:['Kervanla yürü','Vadi uzak değil. Kervanın yanından ayrılma.'],
 29:['Kervanı koru','Kara sancaklılar yolu kesti.'],
 30:['Hatunla konuş','Yardıma gelen hatunla tanış.'],
 31:['Er meydanı','Ilgın Hatun ile dostça dövüşüyorsun.'],
 32:['Hatunla konuş','Dövüş bitti. Ilgın Hatun seni bekliyor.'],
 33:['Babanla konuş','Yeni yurttasınız. Turalp Bey ateşin başında.']});
Object.assign(SOZ,{
 g1:[['ana','Kar çözülüyor {ad}. Yükleri bağladık, baban kağnıda yatıyor.','Bu yola dayanır mı?'],['ana','Yol onu yormaz, burada beklemek yorar. "Yurt arayın" dedi, kendi de gelecek.','Öyleyse oyalanmayalım'],['ana','Kutluca ile Boran obanın girişinde yol tartışıyor. Son sözü sen söyle.','Bakayım dertleri ne']],
 g2:[['aga','Orman yolu kısadır. Sürüyü önüme katar, iki günde geçerim.','Orman güvenli mi?'],['ulak','Kurtlar bu mevsimde aç olur. Irmak yolu açıktır ama su yüksek, kağnı zorlanır.','İkisi de dertli yani']],
 g2s:'Dertsiz yol olmaz kardeş. Hangisinden gidiyoruz?',yI:'Irmak yolundan',yO:'Orman yolundan',
 gI:[['balta','Durun! Kağnı çamura saplandı. Öküzler çekemiyor.','Babam içinde, acele edin'],['aga','Arkasına geçelim. Üçümüz itersek çıkar.','Omuz verin!']],
 gIs:[['ana','Baban içeriden güldü. "Ben de gençken böyle iterdim" dedi.','Güldüyse iyidir']],
 gO:[['okcu','Bey, ağaçların arasında gözler parlıyor. Aç kurtlar, sürüyü kolluyorlar.','Sürüyü ortaya alın!']],
 gOs:[['aga','Kısa yol dedim, kolay demedim.','Sürü sağlam ya, gerisi önemsiz']],
 g3:[['dervis','Ateşinizi uzaktan gördüm. Bir garibe yer var mı?','Bizim ateşimiz herkese yanar'],['dervis','Yurt arıyormuşsunuz.','Öyle. Yolumuz uzun']],
 g3s:'Söyle bakalım yiğit, yurt dediğin nedir?',uK:'Kılıçla korunan topraktır',uO:'Ocağın tüttüğü yerdir',
 g3K:[['dervis','Öyleyse kılıcını öfkeyle değil akılla vur. O zaman ağır iner.','Aklımda tutarım']],
 g3O:[['dervis','Güzel söyledin. Ocağı olanın yanında duranı da çok olur.','Eyvallah derviş']],
 g3z:[['dervis','Üç tepenin ardında bir vadi var, suyu bol. Ama arkana da bak. Her ok önden gelmez.','Bu da ne demek?']],
 g4:[['baba','Gel oğul, yanıma otur. Yıldızlara bakınca yaramı unutuyorum.','Nasılsın baba?'],['baba','Daha iyiyim. Kutluca güçlüdür ama sözü serttir. Sen dinlemeyi bilirsin. Oba ikisini de ister.','Onsuz yapamam zaten'],['baba','Haydi uyu artık. Yarın vadiyi görürüz.','Hayırlı geceler baba']],
 g5:[['hatun','Geç kalmadım ya?','Tam vaktinde geldin. Kimsin sen?'],['hatun','Ilgın. Akdoğan obasının beyiyim. Kara sancaklılar benim de obamı yaktı.','Başın sağ olsun'],['hatun','Şu ilerideki vadiye biz de gidiyoruz. İki oba, tek vadi.','Zor iş']],
 g5s:'Ne dersin, nasıl çözelim bunu?',hD:'Vadi ikimize de yeter',hR:'Er meydanında çözelim',
 g5D:[['hatun','Sözün senet olsun. Suyun beri yanı sizin, öte yanı bizim.','Sözüm söz Ilgın Hatun']],
 g6W:[['hatun','Bileğin sağlammış. Suyun beri yanı senin olsun.','Öte yanı da senin. Komşu kalalım'],['hatun','Komşu değil, yoldaş. Bu gelenler son değil.','Biliyorum'],['hatun','Atın da bileğin kadar hızlı mı?','Bir gün yarışırız, görürsün']],
 g6L:[['hatun','Kalk hadi. Düşeni değil, kalkmayanı küçümserim.','Elin ağırmış'],['hatun','Vadi ikimize de yeter. Kılıcını kara sancaklıya sakla.','Sözüm söz'],['hatun','Kılıçta ben kazandım. At üstünde de şansını dener misin?','Bir gün yarışırız, görürsün']],
 g7:[['baba','İşte yurt. Suyu tatlı, otu diz boyu. Bu obayı kıştan sen çıkardın, yola sen koydun.','Hep birlikte yaptık baba'],['baba','Ben artık ateş başında oturacağım. Beylik senindir {ad} Bey.','Emanetin başımın üstüne'],['aga','Büyük olan benim baba! … Neyse. Söz ağızdan çıktı bir kere.','Yanımda dur ağabey'],['ulak','Bey, kimse duymasın. Kırık ok yok. Gece heybemden almışlar.','Kim alır onu?'],['ulak','Heybemin yerini yalnız sizin obadakiler biliyordu. Hain içimizde.','Şimdilik kimseye söyleme']]});
export const YOLSOZ={I:['Yağız: Suyun kokusunu aldım, ırmak yakın.','Bilge Ana: Baban uyudu. Yavaş gidin.','Karaca: Eskiden kervanlar bu yoldan ipek taşırmış.','Kutluca: Orman yolundan gitseydik çoktan varmıştık.'],O:['Karaca: Bu ormanın ağacından yüz kağnı çıkar.','Yağız: Kuşlar sustu bey. Gözünüz açık olsun.','Boran: Bu yolu kırık okla üç kez geçtim.','Bilge Ana: Koyunlar yoruldu, az kaldı deyin de yürüsünler.'],S:['Yağız: Önde toz var. Belki rüzgârdır.','Kutluca: Dervişin sözü aklımdan çıkmıyor.']};
KALAN.baba=['Beylik zor zanaattir oğul. Önce dinle, sonra söyle.','Bu suyun sesi iyi geliyor bana.'];KALAN.hatun=['Bizim obanın kapısı sana açık {ad} Bey.','Kara sancaklıları ararsan beni de çağır.'];

// ---- 3. bölüm "İçerideki Hain"
Object.assign(KISI,{kardes:{m:'koylu2',ad:'Sungur',r:'Yağız’ın kardeşi',c:'#f0c98c',p:1.45,s:.94}});
Object.assign(HED,{
 41:['Boran’la konuş','Ulak Boran seni ateşin yanında bekliyor.'],
 42:['İz ara','Heybenin çalındığı geceden kalan üç izi bul.'],
 43:['Yoldaşları dinle','Kutluca, Karaca ve Yağız’a o geceyi sor. Sözler birbirini tutmayabilir.'],
 44:['Boran’a danış','İzleri gördün, herkesi dinledin. Şimdi karar zamanı.'],
 45:['Gölgeyi izle','Uzağından yürü. Durup arkasına bakınca kıpırdama ya da bir ağacın ardına geç.'],
 46:['Hainle yüzleş','Maskesi düştü. Ne diyeceğini dinle.'],
 47:['Tuzağı kur','Eski çeşmede Kutluca ile son hazırlığı yap.'],
 48:['Tuzağı kapat','Kara sancaklılar çeşmeye geldi.'],
 49:['Sungur’la konuş','Tutsak kurtuldu.'],
 50:['Babanla konuş','Turalp Bey olan biteni senden duymak istiyor.']});
Object.assign(SOZ,{
 h1:[['ulak','Ok hâlâ yok {ad} Bey. O ok olmadan hiçbir oba toya gelmez.','Kimseye söylemedin, değil mi?'],['ulak','Söylemedim. Heybemi de olduğu gibi bıraktım, elini süren olmadı.','İyi etmişsin'],['ulak','Hırsız iz bırakır. Heybeye bak, sonra izin gittiği yere.','Önce izler, sonra sözler']],
 iz:['Kayış tek vuruşta kesilmiş. Balta böyle kesmez, bu ince bir bıçak.','Adımlar kısa, ucuna basarak yürümüş. Sessiz gezmeye alışık biri.','Yine kara bez. Düğümünde bir kaz tüyü kalmış. Kaz tüyü ok yapanda bulunur.'],
 s_aga:[['aga','O gece mi? Bir ara kalktım, babamın üstünü örttüm. Sonra yattım.','Ateşin başında kim vardı?'],['aga','Yağız nöbetteydi. Görmedim ama oradadır dedim. Yoksa benden mi şüpheleniyorsun?','Herkese soruyorum ağabey']],
 s_balta:[['balta','Ben yatınca kütük gibi yatarım bey. Ama gece bir kez su içmeye kalktım.','Bir şey gördün mü?'],['balta','Ateşin başı boştu. Nöbetçi odun almaya gitmiştir dedim, yine yattım.','Demek ateşin başı boştu']],
 s_okcu:[['okcu','Nöbet bendeydi bey. Sabaha kadar ateşin başından ayrılmadım.','Hiç mi kalkmadın?'],['okcu','Hiç. Bir baykuş öttü, o kadar. Kuş uçsa görürdüm.','Gözün keskindir, bilirim']],
 h4:[['ulak','İzleri gördün, sözleri dinledin.','Birinin sözü ötekini tutmuyor']],
 h4s:'İçinden geçen ad kim?',
 h4K:[['ulak','Kutluca öfkelidir ama öfkesi yüzündedir. Yine de sen bilirsin.','Emin olmam gerek']],
 h4B:[['ulak','Karaca mı? O bir şey saklasa kulakları kızarır. Yine de sen bilirsin.','Emin olmam gerek']],
 h4Y:[['ulak','Nöbette olup da hiçbir şey görmeyen adam. Ben de onu düşündüm.','Yine de kanıt gerek']],
 h4z:[['ulak','O zaman her birine toy için ayrı bir yer söyle. Düşman hangi yere gelirse, hain odur.','Akıllıca. Bu gece söylerim']],
 y1:[['okcu','Demek beni izledin bey.','Neden Yağız?'],['okcu','Kardeşim Sungur ellerinde. Kış başında yakaladılar. "Ya haber getirirsin ya mezarını kazarsın" dediler.','Bana neden gelmedin?'],['okcu','Utandım. Sonra da çok geç oldu. Kağnıda babanın yattığını bildiklerini sonradan öğrendim.','Hepimiz ölebilirdik']],
 y1s:'Biliyorum. Canım senin elinde bey, ne dersen o.',yA:'Kardeşini birlikte alacağız',yB:'Töre ne derse o olacak',
 y1A:[['okcu','Bu iyiliğin altından kalkamam bey. Yarın okum senin için gerilecek.','Yayını al, gidiyoruz']],
 y1B:[['okcu','Hakkındır. Bağla beni. Yalnız Sungur’u orada bırakma bey.','Kardeşinin suçu yok, onu alırım']],
 t1K:[['aga','Boran söyledi. Benden şüphelenmişsin.','Yanılmışım ağabey. Hakkını helal et'],['aga','Helal olsun. Ama canımı yaktı. Ben arka yamacı tutarım, gelir gelmez yetişirim.','Seni bekleyeceğim']],
 t1B:[['aga','Karaca biraz kırgın bey kardeşim. Ondan şüphelendiğini duymuş.','Gönlünü alırım'],['aga','Arka yamaca geçti, gelir gelmez yetişecek. Ben yanındayım.','Sağ ol ağabey']],
 t1Y:[['aga','Yağız’ı ilk sen gördün ha. Ben olsam bağırır çağırır, hepsini kaçırırdım.','Senin kılıcın da bana lazım'],['aga','Öyleyse yanındayım. Karaca da burada.','Omuz omuza']],
 t2:[['hatun','Akdoğan yiğitleri de ağaçların ardında. Çeşmeye gelince üstlerine çökeriz.','Boru çalınca saldırın']],
 k1:[['kardes','Beni gerçekten almaya geldiniz. Ağabeyim nerede?','{yer}']],
 k1A:[['okcu','Buradayım Sungur. Bundan sonra da hep burada olacağım.','Haydi, eve gidiyoruz']],
 k1z:[['ulak','Bey, reisin koynundan kırık ok çıktı. Yanında da mühürlü bir kese.','Kimin mührü bu?'],['ulak','Sınırdaki kalenin tekfuru. Kara sancaklıya altını o veriyor.','Demek düşman iki kapıdan geliyor'],['hatun','Tek oba buna yetmez {ad} Bey.','O zaman tek oba kalmayacağız']],
 b1A:[['baba','Yağız’ı bağışlamışsın. Affetmek vurmaktan ağırdır oğul. Taşıyabilir misin?','Taşırım baba'],['okcu','Bir daha ateşin başından ayrılmam bey.','Biliyorum Yağız']],
 b1B:[['baba','Yağız için ne karar verdin oğul?','Canı bağışlandı, silahı alındı'],['baba','Yaylada sürü güdecek. Sungur da yanına gidip gelir. Adil olmuş.','Töre böyle dedi']],
 b1K:[['aga','Kardeşim. Büyük olan bendim ama beylik sana yakıştı. Kılıcım senindir.','Seninle daha güçlüyüm ağabey']],
 b1z:[['ulak','Kırık ok yeniden heybemde. Emret, bütün obalara taşıyayım.','Haber sal. Obalar toplansın']]});
export const KALAN3={ana:['Oba yine rahat uyuyor oğul. Şükür.','Kapıyı açık tut ama gözünü de.'],aga:['Benden şüphelendiğin gün oldu mu? Boş ver, geçti gitti.','Kılıcım senindir kardeş.'],balta:['Su içmeye kalkmasam hain bulunmazdı bey.','Tekfurun kapısı kalınmış. Baltam da kalın.'],okcu:['Ateşin başından bir an ayrılmıyorum bey.','Sungur’a ok yapmayı öğretiyorum.'],ulak:['Kırık ok yola çıkmaya hazır bey.','Üç oba söz verdi, gerisi de gelir.'],kardes:['Burada sabahları kimse bağırmıyor. Güzelmiş.','Ağabeyim bana yay yapıyor.'],hatun:['Çeşmede iyi dövüştün {ad} Bey.','Akdoğan yanında. Toy ne zaman?']};

// ---- 4. bölüm "Uç Beyi"
Object.assign(KISI,{
 toktar:{m:'haydut',ad:'Toktar Bey',r:'At obasının beyi',c:'#b9a582',p:1.5,s:1.02,si:'kilic'},
 burkut:{m:'alp',ad:'Bürküt Bey',r:'Dağ obasının beyi',c:'#dba898',s:1.09,si:'kilic',ka:1},
 elci:{m:'koylu2',ad:'Tekfurun elçisi',r:'Sınır kalesinden',c:'#ded4ea',p:1.2,s:1}});
Object.assign(HED,{
 61:['Babanla konuş','Turalp Bey ateşin başında. Kırık ok yola çıktı ama iki bey yerinden kımıldamadı.'],
 62:['Toktar Bey’e git','Yolu izle, balbal taşlarının yanında bekliyor. Yanına varınca konuş.'],
 63:['Kabakları vur','At üstünde yol boyunca git. Basılı tut, yayı ger, bırak. En az üç kabak vur.'],
 64:['Bürküt Bey’e git','Yolu izle, eski hanın önünde oturuyor. Yanına varınca konuş.'],
 65:['Toyu aç','Bütün beyler ateşin başında. Yolda dinlediklerini hatırla.'],
 66:['Elçiyi dinle','Tekfurun adamı kapıdan girdi.'],
 67:['Toyu savun','Tekfurun askerleri toyu basıyor.'],
 68:['Sancağı dik','Obanın önündeki düzlüğe çık, sancağı toprağa dik.'],
 69:['Babanla konuş','Turalp Bey seni ateşin başında bekliyor.']});
Object.assign(SOZ,{
 j1:[['baba','Kırık okun haberi dört yana gitti oğul. Ama ok tek başına adam getirmez.','Ne getirir?'],['baba','Söz getirir. Toktar Bey ile Bürküt Bey çağrıyı duydu, yerinden kımıldamadı.','O zaman ayaklarına ben giderim'],['ulak','Toktar Bey balbal taşlarının orada konaklıyor. Lafa değil biniciye bakar.','Atımı hazırlayın'],['baba','Giderken kulağını aç. Her beyin bir derdi var. Derdini bilen gönlünü de bilir.','Aklımda tutarım baba']],
 j2:[['toktar','Turalp’ın oğlu sensin demek. Atın iyiymiş.','Seni toya çağırmaya geldim Toktar Bey'],['toktar','Çok toy gördüm. Bol laf, az iş. Geçen kış tekfur yayla yolunu kesti, yetmiş atım karda öldü.','Yolu kimse açmadı mı?'],['toktar','Herkes kendi atını saydı. Benim derdim altın değil, o yol.','Anladım'],['toktar','Önce elini göreyim. Yol boyunda beş kabak asılı. At üstünden üçünü vur, sonra konuşuruz.','Say bakalım Toktar Bey']],
 j3x:[['toktar','Beşi de indi! Dedem görse sana atını bağışlardı.','Atın hakkı da var bunda']],
 j3:[['toktar','Elin tutuyor, atın da seni dinliyor. Bu bana yeter.','Sağ ol Toktar Bey']],
 j3z:[['toktar','Toya geleceğim. Sancağın altına girer miyim, onu ateşin başında söylerim.','Ateşimiz yanıyor, bekleriz']],
 j4:[['burkut','Buyruk vermeye geldiysen geldiğin yoldan dön.','Buyruk değil, çağrı getirdim'],['burkut','Benim dedem kimsenin önünde eğilmedi. Ben de başkasının sancağını taşımam.','Eğilmeni istemiyorum'],['burkut','Tekfur da adam yolladı, bir sandık altın bıraktı. "Toya gitme" dedi.','Sandığı aldın mı?'],['burkut','Açmadım bile. Ama sana da güvenmiyorum.','Haklısın, beni tanımıyorsun']],
 j4s:'Söyle öyleyse, neden geleyim?',bS:'Dedenin hatırı için gel',bK:'Korkmuyorsan gel',
 j4S:[['burkut','Dedemi anana kapım kapalı olmaz. Geleceğim.','Yerin hazır Bürküt Bey']],
 j4K:[['burkut','Bürküt korkmaz! Geleceğim, gözünle görürsün.','Göreceğiz']],
 j5:[['baba','Dört oba, tek ateş. Bunu görmek de nasipmiş.','Hoş geldiniz beyler'],['ulak','Kırık okun iki ucunu birleştirdim. Söz {ad} Bey’in.','Önce siz sorun, ben söyleyeyim']],
 q1:'Sancağın altına girersem benim obam ne kazanır?',q1D:'Yayla yolunu birlikte açarız',q1Y:'Altını eşit bölüşürüz',
 q1d:[['toktar','İşte bunu duymaya gelmiştim.','Yol hepimizin']],q1y:[['toktar','Altınla at ısınmaz {ad} Bey.','…']],
 q2:'Neden senin sancağın? Benimki neyine yetmiyor?',q2D:'Tek bir sancak olsun, hepimizin olsun',q2Y:'Çünkü en güçlü oba benim',
 q2d:[['burkut','Hepimizin ha? Dedem duysa o da susar, düşünürdü.','Düşün Bürküt Bey']],q2y:[['burkut','Bak işte. Buyruk dediğim buydu.','…']],
 q3:'Benim obam yanarken kimse gelmedi. Yarın birinin obası yanarsa?',q3D:'Dumanı gören herkes atına biner',q3Y:'Herkes önce kendi obasını korur',
 q3d:[['hatun','Bu söz bana yeter.','Bir daha yalnız kalmazsın']],q3y:[['hatun','O gün de herkes böyle demişti.','…']],
 j5z3:[['aga','Üçü de sana bakıyor kardeş. Böyle sessizlik duymadım.','Dur, kapıda biri var']],
 j5z:[['aga','Herkes ikna olmadı kardeş. Ama kimse kalkıp gitmedi.','Dur, kapıda biri var']],
 j6:[['elci','Efendim, sınır kalesinin tekfuru selam yollar. Bu kese senin {ad} Bey.','Karşılığında ne istiyor?'],['elci','Küçük bir şey. Herkes obasına dönsün. Sana da ırmağa kadar olan toprağı bırakır.','Ya dönmezlerse?']],
 j6s:'O zaman bu ateş son toyunuz olur.',eR:'Keseni al, sözümüz satılık değil',eO:'Düşüneyim, bu gece misafirim ol',
 j6R:[['burkut','Keseyi yüzüne çaldın! Dedem seni severdi {ad} Bey.','Herkes silah başına!']],
 j6O:[['ulak','Elçi uyurken atına baktım. Nalında kale kumu var, arkasında asker gelmiş. Yerlerini buldum.','O zaman biz hazır bekleriz']],
 j9:[['baba','Ben bir oba beyiydim oğul. Sen uç beyi oldun.','Sancak ağırmış baba'],['baba','Ağır olsun. Hafif sancağı rüzgâr alır.','Bu sözü unutmam'],['ulak','Bey, elçinin heybesinden bir kâğıt çıktı. Kalenin altından geçen bir su yolu çizilmiş.','Demek o kalenin bir kapısı daha var'],['aga','Ne zaman gidiyoruz kardeş?','Hazır olduğumuz gün ağabey'],['hatun','Bana bir yarış borcun var {ad} Bey. Unuttun sandım.','Unutmadım. Kaleden sonra ilk iş o']]});
export const KALAN4={ana:['Dört obanın aşı bir kazanda kaynadı oğul. Bunu da gördüm.','Uç beyinin anasıyım diye pazarda yol veriyorlar.'],aga:['Kale duvarına merdiven lazım. Karaca ağaç seçiyor.','Uç beyi kardeşim var, daha ne isteyeyim.'],balta:['Bürküt Bey’in baltası benimkinden ağırmış. Ölçtüm.','Kale kapısı meşeymiş. Meşeyi severim.'],okcu:['Beş kabak asalım bey, bir de ben deneyeyim.','Kalenin surunda kaç okçu var, saydım. Çok.'],ulak:['Su yolunun çizimini her gece okuyorum bey.','Kırık ok artık kırık değil. İki ucunu demirle tutturdum.'],kardes:['Toktar Bey bana bir tay verdi. Adını Rüzgâr koydum.','Tekfurun kalesini içeriden gördüm bey. Anlatırım.'],hatun:['Sancağın yanından her geçişte başımı kaldırıyorum.','Dumanı görürsem atıma binerim. Söz sözdür.'],baba:['Uç beyi dediğin önde durur ama yalnız durmaz.','Sancak iyi yere dikilmiş. Uzaktan görünüyor.']};

// ---- 5. bölüm "Tekfurun Kalesi"
Object.assign(KISI,{
 tekfur:{m:'asker',ad:'Tekfur',r:'Sınır kalesinin sahibi',c:'#b79ad6',p:1.1,s:1.07},
 usta:{m:'koylu2',ad:'Niko Usta',r:'Kalenin demircisi',c:'#e0b083',p:1.15,s:1.05}});
Object.assign(HED,{
 71:['Boran’la konuş','Su yolunun çizimi onda. Beyler ateşin başında toplandı.'],
 72:['Orduya yetiş','Yolu izle. Ilgın Hatun kalenin yakınındaki ağaçların arasında bekliyor.'],
 73:['Su yolunu bul','Izgara kalenin arka duvarında. Nöbetçiler sana dönünce kayaların ardına saklan.'],
 74:['Çarkları çevir','Demir ızgara iki çarkla açılıyor. Su yolunda ikisini de bul.'],
 75:['Avluyu ele geçir','Kapının nöbetçileri seni gördü.'],
 76:['Kapıyı aç','Çıkrık kapının yanında. Dışarıda bütün obalar bekliyor.'],
 77:['Tekfurla konuş','Kılıcını bıraktı. Sözü sende.'],
 78:['Sancağı burca çek','İç kalenin kapısına git.'],
 79:['Niko Usta’yla konuş','Kale halkı avluda toplandı, ne olacağını bekliyor.'],
 80:['Babanla konuş','Turalp Bey kaleye geldi.']});
Object.assign(SOZ,{
 m1:[['ulak','Çizimi çözdüm bey. Kalenin altından eski bir su yolu geçiyor. Bir ucu arka duvarda, öbür ucu avluda.','İçeri girebilir miyiz?'],['ulak','Üç kişi girer. Yolun ortasında demir bir ızgara var, iki çarkla açılıyor.','Sonra kapıyı içeriden açarız'],['aga','Ben de geliyorum kardeş. Bu sefer önünde değil, yanında.','Yanımda ol ağabey'],['burkut','Biz de kapının önünde bekleriz. Kapı açılınca ilk giren kim olacak?','Bunu düşündüm']],
 m1s:'İkisi de sana bakıyor oğul. İlk giren kim olsun?',oT:'Toktar’ın atlıları',oB:'Bürküt’ün baltaları',
 m1T:[['toktar','Kapı açıldığında atlarımız çoktan koşuyor olur.','Hazır ol Toktar Bey']],m1B:[['burkut','Baltalarımızı bu gece biletiriz. Kapıdan ilk biz gireriz.','Hazır ol Bürküt Bey']],
 m2:[['hatun','Tam vaktinde geldin. Kaleyi iki gündür izliyorum.','Ne gördün?'],['hatun','Dört nöbetçi duvarın dışında dolanıyor. Fenerleri var. Yolun sonunda durup geri dönüyorlar.','Arka duvar?'],['hatun','Orada dere yatağı var, ızgara dibinde. Boran önden gitti. Kayaların ardından yürü, ışığa çıkma.','Kapı açılınca boru çalacağım'],['hatun','Borunu duyan herkes koşacak. Sen de sağ çık, yarışımız duruyor.','Sana yenilmeden ölmem Ilgın Hatun']],
 m3:[['ulak','Geldin demek. Fenerler iki kere üstümden geçti, nefesimi tuttum.','Izgara burası mı?'],['ulak','Paslanmış. Kutluca omzunu dayadı, yerinden oynadı bile.','Meşaleyi yak, giriyoruz']],
 m7:[['tekfur','Bu duvarları dedem yaptı. Bir gecede, dere yatağından girdiler.','Kapıyı sen kapattın, biz de başka kapı bulduk'],['tekfur','Kara sancaklılara altını ben verdim. Obaları birbirine düşürmek kolaydı. Seni saymamıştım.','Artık sayarsın']],
 m7s:'Ne yapacaksın benimle?',fS:'Atını al, git',fE:'Karaman’a götürülüp yargılanacaksın',
 m7S:[['tekfur','Beni salıyorsun ha? Bunu unutmam. İyi yanıyla mı kötü yanıyla mı, onu yol gösterir.','Yol açık, arkana bakma']],
 m7E:[['tekfur','Demek hesap vereceğim. Hiç değilse vereceğim kişi belli.','Yargıçlar dinler, sen de anlatırsın']],
 m9:[['usta','Beyim, ben Niko. Kırk yıldır bu avluda demir döverim. Bir sorum var.','Sor Niko Usta'],['usta','Biz ne olacağız? Kimi sandığını topladı, kimi çocuğunu sakladı.','Kimse korkmasın']],
 m9s:'Ne diyeyim onlara?',hK:'Herkes evinde kalsın, işine baksın',hG:'Kalan da giden de özgür',
 m9K:[['usta','Öyleyse ocağı yakayım. Kapının menteşesi kırıldı, onu ben yaparım.','Eline sağlık usta']],m9G:[['usta','Gitmek serbestse kimse gitmez beyim. Kapı kilitliyken herkes kaçmak isterdi.','Kapı açık kalacak']],
 m10:[['baba','Dedemin dedesi bu dağları karda geçti oğul. Bir yurt arıyordu.','Bulduk mu baba?'],['baba','Taş duvarı bulduk. Yurt onun içinde yaşayanla olur.','O zaman daha işimiz var'],['hatun','Dört oba, bir kale, bir de kasaba. Buna artık oba denmez {ad} Bey.','Ne denir Ilgın Hatun?'],['ulak','Boş bir kâğıt getirdim. Üstüne adını siz koyacaksınız.','Hep birlikte koyarız']]});
export const KALAN5={ana:['Taş evde uyuyamadım oğul. Çadırımın sesi başka.','Kaledeki kadınlar yoğurdu bizim gibi çalıyor. Şaşırdım.'],aga:['Su yolunda dizim donmuştu, hâlâ ısınmadı.','Kapıyı içeriden açmak da güzelmiş kardeş.'],balta:['Niko Usta baltama yeni ağız vurdu. Para da almadı.','Kale kapısı gerçekten meşeymiş.'],okcu:['Surun üstünden her yer görünüyor. Ok menzili de iyi.','Kaleden obaya kadar olan yolu saydım. Çok uzun.'],ulak:['Boş kâğıt heybemde duruyor bey. Acele yok.','Su yolunun ızgarasını yeniledik. Bizim yaptığımızı başkası yapmasın.'],kardes:['Mahzende kaldığım yeri gösterdim, sonra kapısını söktük.','Artık o kaleden korkmuyorum bey.'],hatun:['Boruyu duyunca en önde ben koştum. Bunu yazsınlar.','Obamın çadırlarını yeniden kuruyoruz.'],baba:['Kale almak bir gece sürer, korumak bir ömür.','Sancak burçta güzel duruyor oğul.']};

// ---- 6. bölüm "Kırmızı Yazma"
Object.assign(KISI,{
 yonca:{m:'kiz',ad:'Yonca',r:'Ilgın Hatun’un kardeşi',c:'#f2c48a',s:.92},
 reis:{m:'asker',ad:'Kara sancak reisi',r:'Baskıncıların başı',c:'#5b5a66',s:1.12}});
Object.assign(HED,{
 91:['Ilgın Hatun’la konuş','Ilgın Hatun obanın girişinde, atının yanında seni bekliyor.'],
 92:['Ilgın’la yarış','Doğu yolunu izle, mermer sütunlara ondan önce varmaya çalış.'],
 93:['Ilgın Hatun’la konuş','Sütunların yanında soluklanıyorsunuz.'],
 94:['Kırmızı bezleri bul','Yonca geçtiği yola yazmasından parça bağlamış. Atını bezlerin yanından geçir.'],
 95:['Tutsakları kurtar','Nöbetçilerin önüne çıkma, kayaların ardından yürü. Tutsakların yanına varınca iplerini kes.'],
 96:['Baskıncıları yen','Reis Yonca’yı alıp kaçtı. Önce önündeki adamları aş.'],
 97:['Reise yetiş','Atını reisin atına yaklaştır, dizgini yakalayana kadar yanından ayrılma.'],
 98:['Sarı kantaron topla','Çiçekler Gökgöl’ün kıyısında. Yanlarına varınca topla.'],
 99:['Ilgın’ın yanına git','Ilgın Hatun gözünü açtı, ateşin başında oturuyor.'],
 100:['Babanla konuş','Turalp Bey ile obanın büyükleri seni bekliyor.']});
Object.assign(SOZ,{
 n1:[['hatun','Kale alındı, sözün duruyor {ad} Bey. Yarışımız vardı.','Unutmadım. Nereye kadar?'],['hatun','Mermer sütunlara kadar. Kız kardeşim Yonca oraya kırmızı yazmasını astı. Kim önce varırsa yazma onun.','Yazmasız dönersen kızmaz mı?'],['hatun','Kızar. Onun için ben kazanacağım.','Göreceğiz Ilgın Hatun']],
 n3K:[['hatun','Rüzgâr gibi geldin. Al, yazma senin.','Bunu saklarım']],
 n3Y:[['hatun','Tozumu yuttun {ad} Bey. Ama yazmayı yine de sana veriyorum.','Kaybedene ödül mü?'],['hatun','Kaybedince yüzü asılmayana.','Bunu saklarım']],
 n3o:[['hatun','Obam yandığından beri ilk kez hiçbir şey düşünmeden at sürdüm.','Bana da iyi geldi']],
 n3s:'Söylesene, işini gücünü bırakıp neden geldin?',nG:'Gülüşünü görmek için',nM:'Sana söz vermiştim',
 n3G:[['hatun','Böyle söz söylemeyi kılıçtan sonra mı öğrendin?','Söyleyecek kimsem yoktu']],
 n3M:[['hatun','Sözünde duran adam az bulunur. Hele yarış sözünde.','Sana verdiğim sözü tutarım']],
 n4:[['kardes','Bey! Kara sancaklılar göç kervanını bastı! Karaca ile Niko Usta’yı aldılar!','Başka kimi aldılar?'],['kardes','Yonca’yı da. Reisleri haber yolladı. Gün doğana kadar kaleyi istiyor.','Nereye götürdüler?'],['kardes','Orman yoluna saptılar. Yol kenarında bir kırmızı bez gördüm, dala bağlanmıştı.','Yonca bize iz bırakıyor'],['hatun','O daha çocuk {ad}. Ben gidiyorum.','Birlikte gidiyoruz']],
 n4s:'Kapılarına nasıl varacağız?',pH:'Kaleyi verir gibi yapıp onları bölelim',pS:'Sessizce gidip iplerini keselim',
 n4H:[['hatun','Yarısı kaleyi teslim almaya gider, yarısı kalır. Akıllıca.','Kutluca kale yolunda onları oyalar']],
 n4S:[['hatun','Kimse geldiğimizi bilmeyecek. Ama hepsi orada olacak.','Kutluca arkamızdan yetişir']],
 n9:[['hatun','Üç gün mü uyudum?','Bir gece. Bana üç gün gibi geldi'],['hatun','Yonca anlattı. Göl kıyısında karanlıkta çiçek aramışsın.','Yolu ezberledim artık'],['hatun','Obamı yaktıklarında ağlamadım. Bugün gözümü açtım, seni başımda gördüm, gözüm doldu.','Ben de korktum Ilgın']],
 n9s:'Bir beyin korktuğunu ilk kez duyuyorum. Neden korktun?',aM:'Bir mani söyleyeyim, sen anla',aD:'Seni seviyorum da ondan',
 n9M:[['hatun','Söyle, dinliyorum.','Dağdan iner ak duman, yol uzun, vakit yaman. Ben çok obalar gezdim, sende durdu bu zaman.'],['hatun','Manisi kısa, sözü uzun. Anladım {ad}.','Cevabın ne?']],
 n9D:[['hatun','Hiç dolandırmadın. Kılıcın gibi sözün de düz.','Dolandırırsam cesaretim kaçar'],['hatun','Kaçmasın.','Cevabın ne?']],
 n9z:[['hatun','Ver bileğini. Bu yazma cebinde değil, burada dursun.','Hiç çıkarmam'],['hatun','Ben kimsenin arkasında yürümem {ad}. Yanında yürürüm.','Ben de öyle isterim']],
 n10:[['baba','Adettir, kız istemeye büyükler gider. Ama Ilgın’ın büyüğü kalmamış oğul.','Kimden isteyeceğiz?'],['hatun','Benden. Akdoğan’ın beyi benim, sözümü kendim veririm.','Ne dersin Ilgın?'],['hatun','Evet derim. Akdoğan’ın sancağı da seninkinin yanında dalgalanır, altında değil.','Yan yana'],['ana','Çok şükür! Kazanları ben kaynatırım, kimse karışmasın.','Karışan olmaz ana']],
 n10s:'Toyu nerede kuralım oğul?',dO:'Obamızda, ateşin başında',dK:'Kalenin avlusunda',
 n10O:[['ana','Eski yurttan getirdiğimiz ateş bu. Yakışır.','Herkesi çağırın']],
 n10K:[['baba','Taş duvar bir de düğün görsün. Kapıyı ardına kadar açın.','Herkesi çağırın']]});
export const N6BEZ=['Ilgın: Bu Yonca’nın yazması! Doğru yoldayız','Ilgın: Bir parça daha. Aklını yitirmemiş kardeşim','Ilgın: Düğümü ben öğretmiştim ona','Ilgın: Duman kokusu var. Atları burada bırakalım'],
N6IP={usta:'Niko Usta: Sağ ol beyim, bileklerim kopacaktı',balta:'Karaca: Baltamı aldılar bey. Onu da geri alacağım'};
export const KALAN6={ana:['Evin bereketi arttı oğul. Kazan da büyüdü.','Ilgın’a yoğurdun püf noktasını gösterdim. Bir bakışta kaptı.'],aga:['Düğünde ayağım su topladı. Yine olsa yine oynarım.','Sıra bana geldi diyorlar. Kaçacak yer arıyorum.'],balta:['Baltamı reisin çadırında buldum bey. Hiç küsmemiş.','Bir daha beni bağlarlarsa ipi dişimle keserim.'],okcu:['Reisin atını ağıla bağladım bey. Huysuz ama hızlı.','Orman yolu artık temiz bey.'],ulak:['Kâğıt hâlâ boş bey. Adını koymanın vakti geliyor.','Doğudan haber var. Büyük ordu kımıldıyor.'],kardes:['Yonca bana düğüm atmayı öğretti. Yedi çeşit.','Rüzgâr’la yarışta ben de varım bey.'],hatun:['Yazma bileğinde duruyor. İyi.','Akşam ata binelim mi? Bu kez hiç acımam.','İki sancak yan yana ne güzel duruyor.'],yonca:['Yazmamı parçaladım diye ablam kızmadı. Şaşırdım.','Ben korkmadım. Azıcık korktum.'],baba:['Anan ile ben de bir yarışta tanışmıştık. Kimseye söyleme.','Dört oba artık akraba oldu oğul.']};

// ---- 7. bölüm: Büyük Ova
Object.assign(KISI,{kahya:{m:'koylu2',ad:'Todor Ağa',r:'Sınır köyünün kâhyası',c:'#c9b48a',s:1},dux:{m:'asker',ad:'Dük Kalistos',r:'Bizans ordusunun başı',c:'#ffe0a0',p:1.7,s:1.08}});
Object.assign(HED,{
 111:['Ulakla konuş','Ulak Boran batıdan haber getirdi. Obanın girişinde seni bekliyor.'],
 112:['Rum iline yürü','Batı yolunu izle. Atlıların arkandan geliyor.'],
 113:['Köyü kurtar','Bizans öncüleri köyü yağmalıyor. Silahlı olanları yen.'],
 114:['Kâhyayla konuş','Todor Ağa kuyunun başında seni bekliyor.'],
 115:['Ordugâhı gözle','Ekranı kaydırıp üç işarete tek tek bak, bakışını bir süre üstünde tut.'],
 116:['Kutluca’yla konuş','Ordun saf tuttu. Nasıl savaşacağınıza sen karar vereceksin.'],
 117:['Bizans ordusunu yen','Yiğitlerinden uzaklaşma. Hücum ve ok yağmuru emirlerini kullan.'],
 118:['Dükle konuş','Dük Kalistos önünde duruyor. Kararı sen vereceksin.']});
Object.assign(SOZ,{
 r1:[['ulak','Bey! Batıda, dağ başlarında haber ateşleri yandı. Bizans ordusu Mermer Hisar’dan çıktı.','Kaç kişiler?'],['ulak','Saymaya ateş yetmedi. Atlısı, okçusu, kalkanlısı. Başlarında Dük Kalistos var.','Ne istiyorlar?'],['baba','Aldığın kaleyi oğul. Bekleyen oba kuşatılır, yürüyen ordu yolunu seçer.','Yürüyelim öyleyse'],['aga','Dört obaya haber saldım. Atlılar sabaha burada olur.','Gün doğmadan yola çıkıyoruz'],['hatun','Yanında ben varım {ad}. Gerisini ovada düşünürüz.','Ovada görüşürüz']],
 r3:[['kahya','Bizi kendi askerimiz soydu bey. Siz kurtardınız. Aklım almıyor.','Aç kalan köy kimin köyü olursa olsun köydür'],['kahya','Ordunun tamamı ovada, bir günlük yolda. Yandaki tepeden hepsi görünür.','Yolu bana göster'],['hatun','Arabalarda köyün bütün kışlığı duruyor. Bizim de ordumuz aç.','Biliyorum']],
 r3s:'Buğdayı ne yapacaksın bey? Alırsan sesimiz çıkmaz.',eK:'Buğday köyün, yerine koyun',eA:'Yarısını orduya alacağım',
 r3K:[['kahya','Dedem Türk beylerinden korkuturdu bizi. Yanılmış.','Kapınızı içeriden kilitleyin'],['kahya','Yok bey. Köyün yay çeken gençleri seninle geliyor.','Okçuların yanında dursunlar']],
 r3A:[['kahya','Yarısı da bir şeydir. Öbürleri hepsini alıyordu.','Savaştan sonra borcumu öderim'],['kahya','Bunu diyen ilk sen oldun.','Unutmam']],
 r5:[['hatun','Üçünü de gördün. Kalabalıklar, ama hepsi atına ve kalkanına güveniyor.','Biz de ovaya güveniriz'],['hatun','Bizimkiler korkuyor {ad}. Ben de.','Ben de korkuyorum. Yine de yanlarında olacağım'],['hatun','O zaman yeter. Gün doğmadan saf tutalım.','İnelim']],
 r6:[['aga','Bütün yiğitler burada kardeşim. Babamın gençliğinde bile bu kadar atlı bir araya gelmedi.','Onlar kaç kişi?'],['burkut','Bizden çoklar. Kalkanlıları önde, atlıları iki yanda, dük en arkada.','Gece gördüğüm gibi'],['toktar','Benim atlılarım tepelerin ardında bekler. Yeter ki vakti geldiğinde boruyu duyalım.','Duyacaksın Toktar Bey']],
 r6s:'Söz sende. Nasıl savaşacağız?',eH:'Hilal: çekilip onları içeri alalım',eS:'Kalkan duvarı: yerimizde duralım',
 r6H:[['aga','Kaçar gibi yapacağız, onlar koşacak, kanatlar kapanacak. Dedelerin oyunu.','Boru çalana kadar kimse dönmesin']],
 r6S:[['aga','Kalkanlar bitişik, mızraklar önde. Atlıları duvara çarpsın.','Sonra biz yürüyeceğiz']],
 r8:[['dux','Bunca yıl savaştım, bir çoban beyine yenileceğim aklıma gelmezdi.','Çobanlar sürüsünü iyi tanır'],['dux','Ordum dağıldı. Ama Mermer Hisar’ın duvarları kaçmaz.','Sırası gelince ona da bakarız'],['aga','Bunu ne yapalım kardeşim? Askerler sana bakıyor.','Onun da söyleyeceği var']],
 r8s:'Bana ne yapacaksan yap bey. Yalnız askerlerimi evlerine yolla.',eB:'Fidyeni öde, git',eT:'Serbestsin, gördüğünü anlat',
 r8B:[['dux','Pazarlığı da kılıç kadar iyi biliyorsun.','O akçeyle ovanın köyleri tohum alacak']],
 r8T:[['dux','Karşılıksız mı? Hisar’da buna kimse inanmaz.','İnanmayan gelip kendi görsün']]});
export const N7YOL=['Kutluca: Şu yolun düzüne bak. Ordu geçsin diye yapılmış','Ilgın: Buralara hiç bu kadar uzak düşmemiştim','Kutluca: Boğazı geçince Rum ili başlıyor','Ilgın: Bak, sınırın öte yanında da aynı çiçekler açıyor','Ulak Boran: Köy ağaçların ardında bey, az kaldı'];
export const KALAN7={ana:['Kırk kazan aş pişirdim oğul. Kırkı da boş döndü.','Ovadan dönenlerin sökükleri bitmiyor. İğnem eskidi.'],aga:['Hâlâ gözümü kapatınca o kalkan duvarını görüyorum.','Dört obanın gençleri artık birbirine kardeş diyor.'],balta:['Bizans kalkanından güzel sofra oluyor bey. Denedim.','Gelecek sefer ben de önde yürürüm.'],okcu:['Ovada attığım okların yarısını geri topladım.','Köyün gençleri iyi yay çekiyor bey.'],ulak:['Batıdan ses yok bey. Mermer Hisar kapısını açmıyor.','Kâğıda bir ad yazmanın vakti geldi bence.'],kardes:['Ben de ovaya gelecektim! Anam bırakmadı.','Düğümle kalkan sapı yaptım, bak hiç açılmıyor.'],hatun:['Sen önde at sürerken arkana hiç bakmadın. Ben baktım, hepsi oradaydı.','Akşam yine ata binelim mi? Bu kez ordusuz.'],yonca:['Ablam ovayı anlatırken elleri titredi. Ben gördüm.','Todor Ağa bana ceviz yollamış!'],baba:['Bir ova kazandın oğul. Şimdi onu yönetmek var.','Dükün kılıcını duvara asma, kınında dursun.']};
