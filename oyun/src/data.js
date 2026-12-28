export const BOY=[
 {id:'kayi',n:'Kayı',c:'#7a1b20',y:'Bey vuruşu %25 güçlü',k:{bey:1.25}},
 {id:'kinik',n:'Kınık',c:'#1f4a63',y:'Alpler %20 dayanıklı',k:{can:1.2}},
 {id:'avsar',n:'Avşar',c:'#3f5a2a',y:'Alpler %20 hızlı',k:{hiz:1.2}},
 {id:'bayindir',n:'Bayındır',c:'#c08a2b',y:'Ağıldan %25 fazla yiyecek',k:{yiy:1.25}},
 {id:'salur',n:'Salur',c:'#5a2d56',y:'Oduncudan %25 fazla odun',k:{odun:1.25}},
 {id:'cepni',n:'Çepni',c:'#2b2b33',y:'Oklar %30 güçlü',k:{ok:1.3}}];
// x,z: yer | r: yarıçap | t: gereken otağ seviyesi | max
export const B={
 otag:{n:'Bey Otağı',x:0,z:-18,r:5.4,h:5,t:1,max:8,bm:4,dm:6,d:'Obanın kalbi. Büyüdükçe yeni yapılar açılır.',c:[,,{o:150,y:80},{o:380,y:240,a:60},{o:700,y:520,a:120},{o:900,y:700,a:220},{o:1500,y:1200,a:450},{o:1900,y:1500,a:600},{o:3000,y:2600,a:1200}],s:14},
 cadir:{n:'Çadırlar',x:-15,z:-12,r:2.9,h:3,t:1,max:12,dm:6,d:'Her çadır obaya 2 kişi katar.',c:[,,{o:50,y:20},{o:80,y:45},{o:130,y:80},{o:200,y:130},{o:290,y:200},{o:350,y:220,a:90},{o:400,y:260,a:110},{o:460,y:300,a:130},{o:520,y:350,a:150},{o:590,y:400,a:180},{o:660,y:460,a:210}],s:8,sites:[[-15,-12],[15,-12],[-21.5,0],[20.5,0],[-29.5,-8],[30,-3]]},
 odun:{n:'Oduncu Yeri',x:27,z:-15,r:3.2,h:2.6,t:1,max:4,w:'o',d:'Oduncular ormandan odun taşır.',c:[,{o:45},{o:110,y:50},{o:230,y:130,a:20},{o:450,y:260,a:60}],s:7},
 agil:{n:'Ağıl',x:-21,z:-21,r:5.6,h:1.6,t:1,max:4,w:'y',d:'Çobanlar süt ve peynir getirir.',c:[,{o:70},{o:130,y:60},{o:260,y:140,a:20},{o:480,y:280,a:60}],s:8},
 kazan:{n:'Aş Kazanı',x:0,z:3,r:2.9,h:2.1,t:1,max:3,d:'Alpler savaştan sonra burada iyileşir, köylüler hızlanır.',c:[,,{o:120,y:80},{o:280,y:200,a:40}],s:7},
 talim:{n:'Er Meydanı',x:-17,z:9.5,r:4.3,h:2,t:2,max:5,bm:3,d:'Alpler burada yetişir, sen de meydanda talim yaparsın. Her seviye 3 alplik yer açar.',c:[,{o:90,y:40},{o:210,y:120,a:30},{o:430,y:260,a:90},{o:600,y:450,a:180},{o:850,y:700,a:300}],s:9},
 cit:{n:'Oba Çiti',x:0,z:38,r:2.4,h:3.6,t:2,max:3,d:'Obanın çevresindeki alçak çiti yüksek kütük çite çevirir. Öndeki ve arkadaki kapılar baskında kapanır.',c:[,{o:160},{o:320,a:40},{o:620,a:110}],s:12},
 tavla:{n:'At Tavlası',x:-30,z:4.5,r:5,h:2.3,t:2,max:3,d:'At yetiştirip satarsın, akçe getirir. Alpler hızlanır.',c:[,{o:150,y:110},{o:300,y:230,a:50},{o:560,y:420,a:120}],s:10},
 demir:{n:'Demirci',x:16,z:17,r:3.2,h:3,t:3,max:3,d:'Alplerin kılıcı ve zırhı güçlenir. Kendi kılıcını ve zırhını da otağının içinde ustaya işlet.',c:[,{o:180,a:50},{o:340,y:150,a:110},{o:640,y:300,a:220}],s:10},
 kule:{n:'Gözcü Kulesi',x:6.5,z:32,r:2.1,h:7,t:3,max:3,d:'Okçular uzaktan vurur. Baskında ok yağmuru açılır.',c:[,{o:190,a:30},{o:350,a:80},{o:620,a:170}],s:11},
 sur:{n:'Taş Sur',x:0,z:38,r:2.4,h:6.6,t:4,max:3,bey:1,d:'Ahşap çitin yerini kesme taş alır. Kapı çok daha dayanıklı olur.',c:[,{o:350,y:250,a:120},{o:600,y:450,a:220},{o:950,y:750,a:380}],s:16},
 pazar:{n:'Pazar',x:24,z:10.5,r:3.9,h:2.6,t:4,max:3,bey:1,d:'Odun ve yiyecek alıp satarsın. Tezgâh kirası akçe getirir, ticaret yollarını açar.',c:[,{o:300,y:180,a:60},{o:520,y:380,a:150},{o:820,y:650,a:300}],s:12},
 cami:{n:'Ulu Cami',x:-10.5,z:-28,r:5.6,h:13.5,t:7,max:3,dev:1,d:'Halk işine daha şevkle sarılır, işçiler hızlanır.',c:[,{o:900,y:700,a:350},{o:1300,y:1000,a:550},{o:1900,y:1500,a:850}],s:18},
 medrese:{n:'Medrese',x:10.5,z:-28,r:5,h:7,t:7,max:3,dev:1,d:'Alimler ilim öğretir. Her ilim devletini kalıcı olarak güçlendirir.',c:[,{o:800,y:600,a:300},{o:1200,y:900,a:500},{o:1700,y:1300,a:800}],s:15},
 darphane:{n:'Darphane',x:20.5,z:-24.5,r:3.6,h:5.5,t:7,max:3,dev:1,d:'Kendi akçeni basarsın, hazineye durmadan akçe girer.',c:[,{o:700,y:450,a:300},{o:1100,y:800,a:520},{o:1600,y:1200,a:820}],s:13},
 mancinik:{n:'Mancınık Ocağı',x:13,z:28,r:2.6,h:5,t:7,max:3,dev:1,d:'Kale kuşatmak için şart. Her seviye kuşatmaya bir mancınık daha götürür.',c:[,{o:850,y:400,a:250},{o:1300,y:700,a:480},{o:1900,y:1100,a:780}],s:13}};
// kaleler: as asker, lv güç, kg kapı dayanıklılığı
export const KALE={
 akkaya:{n:'Akkaya Kalesi',c:'#6b6254',y:'Kervan yolunu tutuyor',as:24,lv:8,kg:1500,sv:1},
 demirhisar:{n:'Demirhisar',c:'#2c3440',y:'Demir madenlerinin başında',as:32,lv:9.5,kg:2300,sv:2},
 karadoruk:{n:'Karadoruk Kalesi',c:'#3d1f2e',y:'Dağların en sarp kalesi',as:40,lv:11,kg:3200,sv:3}};
export const FERMAN={
 imar:{n:'İmar fermanı',d:'Yapılar üçte bir daha hızlı biter'},
 bereket:{n:'Bereket fermanı',d:'Odun ve yiyecek %25 fazla gelir'},
 sefer:{n:'Sefer fermanı',d:'Alpler ve sen %15 güçlü olursunuz'},
 ticaret:{n:'Ticaret fermanı',d:'Akçe geliri yarı yarıya artar'}};
export const ILIM={
 celik:{n:'Çelik ilmi',d:'Kılıçlar %20 keskin',l:1,c:{o:300,a:220}},
 tip:{n:'Tıp ilmi',d:'Yenilgide de alp ölmez',l:1,c:{y:500,a:220}},
 hendese:{n:'Hendese ilmi',d:'Mancınık %50 güçlü',l:2,c:{o:700,a:320}},
 hesap:{n:'Hesap ilmi',d:'Akçe geliri %30 artar',l:3,c:{y:700,a:400}}};
// komşu beylikler: n asker, lv güç, c sancak rengi
export const KOMSU={
 karesi:{bey:'Demir Bey',n:'Karesi',c:'#2f5d50',y:'Batıda, nehrin ötesinde',as:20,lv:5},
 saruhan:{bey:'Alagöz Bey',n:'Saruhan',c:'#4a3b78',y:'Güneyde, kervan yolunun ucunda',as:26,lv:6.5},
 germiyan:{bey:'Kaya Bey',n:'Germiyan',c:'#7a4a1c',y:'Doğuda, geçitlerin başında',as:33,lv:8},
 karaman:{bey:'Boran Bey',n:'Karaman',c:'#1c2f5c',y:'Ormanın ardında, en güçlüsü',as:42,lv:9.5}};
export const DURUM=['Tarafsız','Ticaret yolu açık','Müttefik','Sancağına bağlı'];
export const AD=['','Küçük Oba','Oba','Büyük Oba','Ulu Oba','Beylik','Ulu Beylik'];
const ZY=s=>Object.keys(s.zy).length;
const KS=(s,n)=>Object.values(s.kom).filter(k=>k.s>=n).length;
export const GOREV=[
 {n:'İkinci çadırı kur',b:'cadir',f:s=>s.b.cadir>=2,o:{y:40}},
 {n:'Oduncu yeri aç',b:'odun',f:s=>s.b.odun>=1,o:{o:50}},
 {n:'Obandan biriyle konuş',y:1,ip:'Birine yaklaş, konuşma simgesine bas.',f:s=>s.sy.laf>=1,o:{y:20}},
 {n:'Ağıl kur',b:'agil',f:s=>s.b.agil>=1,o:{o:40}},
 {n:'Otağına gir, postuna otur',y:1,hd:'otag',ip:'Otağın kapısına git, içeride posta otur.',f:s=>s.sy.otur>=1,o:{o:30}},
 {n:'Üçüncü çadırı kur',b:'cadir',f:s=>s.b.cadir>=3,o:{y:50,o:40}},
 {n:'Atına bin',y:1,hd:'at',ip:'Atın otağın önünde bağlı. Yanına git.',f:s=>s.sy.at>=1,o:{y:30}},
 {n:'Otağı 2. seviyeye çıkar',b:'otag',f:s=>s.b.otag>=2,o:{o:60,a:30}},
 {n:'Er meydanını kur',b:'talim',f:s=>s.b.talim>=1,o:{y:60}},
 {n:'Er meydanında kılıç talimi yap',y:1,hd:'mey',ip:'Er meydanının ortasına git.',f:s=>s.sy.man>=1,o:{a:20,y:30}},
 {n:'3 alp yetiştir',b:'talim',f:s=>s.alp>=3,o:{o:60}},
 {n:'Er meydanında bir alpi yen',y:1,hd:'mey',ip:'Er meydanının ortasına git, alplerinden birini çağır.',f:s=>s.sy.er>=1,o:{a:30}},
 {n:'İlk baskını püskürt',b:'cit',raid:1,f:s=>s.win>=1,o:{a:40,o:80}},
 {n:'Bir obalının derdine koş',y:1,dert:1,ip:'Başında işaret olan obalıyla konuş.',f:s=>s.sy.is>=1,o:{a:25}},
 {n:'Oba çitini çek',b:'cit',f:s=>s.b.cit>=1,o:{y:100}},
 {n:'Ok talimi yap',y:3,hd:'mey',ip:'Er meydanının ortasına git, ok talimini seç.',f:s=>s.sy.ok>=1,o:{a:40,y:40}},
 {n:'Patikayı izle, ormandaki pınarı bul',y:1,hd:'pinar',ip:'Otağın arkasındaki patikayı izle.',f:s=>s.sy.pinar>=1,o:{a:40}},
 {n:'Nehrin karşı kıyısına geç',y:2,hd:'gecit',ip:'Batı patikası nehrin sığ geçidine iner. Atınla sudan karşıya geç.',f:s=>s.sy.su>=1,o:{a:40}},
 {n:'Otağı 3. seviyeye çıkar',b:'otag',f:s=>s.b.otag>=3,o:{a:60}},
 {n:'Demirci ocağını yak',b:'demir',f:s=>s.b.demir>=1,o:{o:120}},
 {n:'Kılıcını bilet',y:1,hd:'otag',ip:'Otağının içinde kılıç askısına git.',f:s=>s.kl>=1,o:{o:80}},
 {n:'Gözcü kulesi dik',b:'kule',f:s=>s.b.kule>=1,o:{y:120}},
 {n:'Zırhını güçlendir',y:1,hd:'otag',ip:'Otağının içinde zırh askısına git.',f:s=>s.zr>=1,o:{o:80}},
 {n:'3 baskın püskürt',b:'cit',raid:1,f:s=>s.win>=3,o:{a:80}},
 {n:'Komşu bir obayı ziyaret et',y:2,hd:'kom',ip:'Yol uzun, atına bin. Yola çıkınca yol simgesine basarsan at yolu kendi izler.',f:s=>ZY(s)>=1,o:{a:60}},
 {n:'Kılıç ustalığını 2. seviyeye çıkar',y:1,hd:'mey',ip:'Er meydanında talim yaptıkça ustalığın artar.',f:s=>s.us>=2,o:{a:60}},
 {n:'Otağı 4. seviyeye çıkar',b:'otag',f:s=>s.b.otag>=4,o:{a:50}},
 {n:'Komşu bir obaya baskın yap',y:2,hd:'kom',ip:'Obaya git, beyleriyle konuş ve kılıcını çek. En az 3 alp gerek.',f:s=>s.sy.bas>=1,o:{a:100}},
 {n:'5 baskın püskürt, beyliği ilan et',by:1,b:'cit',raid:1,f:s=>s.win>=5,o:{a:200}},
 {n:'Pazar kur',b:'pazar',f:s=>s.b.pazar>=1,o:{a:60}},
 {n:'Pazarda alışveriş yap',b:'pazar',f:s=>s.tic>=1,o:{o:80,y:80}},
 {n:'At tavlası kur',y:1,b:'tavla',f:s=>s.b.tavla>=1,o:{y:120}},
 {n:'Taş sur ör',b:'sur',f:s=>s.b.sur>=1,o:{a:80}},
 {n:'Bir komşuyla ticaret yolu aç',kom:1,f:s=>KS(s,1)>=1,o:{a:80}},
 {n:'Üç obalının derdine derman ol',y:1,dert:1,ip:'Başında işaret olan obalıyla konuş.',f:s=>s.sy.is>=3,o:{a:90}},
 {n:'9 alp yetiştir',b:'talim',f:s=>s.alp>=9,o:{o:200,y:200}},
 {n:'Okçuluk ustalığını 3. seviyeye çıkar',y:3,hd:'mey',ip:'Ok talimi yaptıkça okçuluğun artar.',f:s=>s.uo>=3,o:{a:120}},
 {n:'İlk meydan savaşını kazan',kom:1,f:s=>s.sef>=1,o:{a:150}},
 {n:'Otağı 5. seviyeye çıkar',b:'otag',f:s=>s.b.otag>=5,o:{a:150}},
 {n:'Kılıcını 3. seviyeye çıkar',y:1,hd:'otag',ip:'Otağının içinde kılıç askısına git. Demirci 2. seviye olmalı.',f:s=>s.kl>=3,o:{a:100}},
 {n:'Bir komşuyla ittifak kur',kom:1,f:s=>Object.values(s.kom).some(k=>k.s===2),o:{a:120}},
 {n:'Dört komşu obayı da gez',y:2,hd:'kom',ip:'Yol uzun, atına bin. Yola çıkınca yol simgesine basarsan at yolu kendi izler.',f:s=>ZY(s)>=4,o:{a:200}},
 {n:'Taş suru 3. seviyeye çıkar',b:'sur',f:s=>s.b.sur>=3,o:{a:200}},
 {n:'Er meydanında 5 alp yen',y:1,hd:'mey',ip:'Er meydanının ortasına git, alplerinden birini çağır.',f:s=>s.sy.er>=5,o:{a:150}},
 {n:'Dört komşuyu da müttefik ya da bağlı yap',dv:1,kom:1,f:s=>KS(s,2)>=4,o:{a:500}},
 {n:'Otağını saraya çevir',b:'otag',f:s=>s.b.otag>=7,o:{a:250}},
 {n:'Divanda bir ferman çıkar',kom:1,sek:'fer',f:s=>!!s.fer,o:{y:300}},
 {n:'Sarayında tahtına otur',y:1,hd:'otag',ip:'Sarayın kapısından gir, tahta otur.',f:s=>s.sy.taht>=1,o:{a:100}},
 {n:'Ulu Camiyi yaptır',b:'cami',f:s=>s.b.cami>=1,o:{o:400,a:150}},
 {n:'Mancınık ocağını kur',b:'mancinik',f:s=>s.b.mancinik>=1,o:{a:200}},
 {n:'Akkaya Kalesi\'ni fethet',kom:1,sek:'kale',f:s=>!!s.kale.akkaya,o:{a:300}},
 {n:'Medrese aç',b:'medrese',f:s=>s.b.medrese>=1,o:{a:200}},
 {n:'Medresede bir ilim öğret',b:'medrese',f:s=>Object.keys(s.il).length>=1,o:{o:400,y:400}},
 {n:'Zırhını 4. seviyeye çıkar',y:1,hd:'otag',ip:'Sarayının içinde zırh askısına git.',f:s=>s.zr>=4,o:{a:200}},
 {n:'Tek ok taliminde 55 puan topla',y:3,hd:'mey',ip:'Er meydanından ok talimine git. Tam ortası 10 puan.',f:s=>s.sy.okR>=55,o:{a:300}},
 {n:'Darphanede kendi akçeni bas',b:'darphane',f:s=>s.b.darphane>=1,o:{a:300}},
 {n:'Üç çadırı taş konağa çevir',b:'cadir',f:s=>s.b.cadir>=9,o:{a:250}},
 {n:'Demirhisar\'ı fethet',kom:1,sek:'kale',f:s=>!!s.kale.demirhisar,o:{a:400}},
 {n:'Sarayı büyüt',b:'otag',f:s=>s.b.otag>=8,o:{a:400}},
 {n:'Kılıç ustalığını 6. seviyeye çıkar',y:1,hd:'mey',ip:'Er meydanında talim yaptıkça ustalığın artar.',f:s=>s.us>=6,o:{a:300}},
 {n:'Karadoruk\'u da fethet',kom:1,sek:'kale',f:s=>!!s.kale.karadoruk,o:{a:1000}}];
// asıl görevler bitince sırayla gelen, giderek büyüyen işler
export const EKG={win:{n:h=>`${h} baskın daha püskürt`,k:2,raid:1,b:'cit'},er:{n:h=>`Er meydanında ${h} alp daha yen`,k:3,hd:'mey',ip:'Er meydanının ortasına git.'},is:{n:h=>`${h} obalının derdine koş`,k:3,dert:1,ip:'Başında işaret olan obalıyla konuş.'},man:{n:h=>`${h} kez daha kılıç talimi yap`,k:2,hd:'mey',ip:'Er meydanının ortasına git.'},ok:{n:h=>`${h} kez daha ok talimi yap`,k:2,hd:'mey',ip:'Er meydanının ortasına git, ok talimini seç.'},tic:{n:h=>`Pazarda ${h} kez daha alışveriş yap`,k:3,b:'pazar'}};
export const OLAY=[
 {t:'Komşu oba yardım istiyor',m:'Kışı zor geçirmişler. Elçileri senden yiyecek bekliyor.',a:['60 yiyecek ver',{y:-60},'Dualarını aldın. İki hafta sonra 45 akçe gönderdiler.',{a:45}],b:['Geri çevir',{},'Elçi sessizce döndü. Ambarın dolu kaldı.',{}]},
 {t:'Kervan geçiyor',m:'Bir tüccar kervanı obanın önünde konakladı. Odununa iyi para veriyor.',a:['80 odun sat',{o:-80},'Tüccar memnun kaldı.',{a:40}],b:['Yemek ikram et',{y:-30},'Kervancıbaşı misafirliğini unutmadı, kumaş ve akçe bıraktı.',{a:22}]},
 {t:'Sürüde hastalık var',m:'Koyunlardan birkaçı halsiz. Çoban ne yapacağını soruyor.',a:['Otacı çağır, 25 akçe',{a:-25},'Sürü iyileşti, sütü arttı.',{y:120}],b:['Hastaları ayır',{y:-40},'Birkaç koyun kaybettin ama hastalık yayılmadı.',{}]},
 {t:'Bir yiğit geldi',m:'Obasını kaybetmiş genç bir savaşçı, senin sancağının altında durmak istiyor.',a:['Aramıza al',{y:-30},'Genç yiğit kılıcını önüne koydu ve ant içti.',{alp:1}],b:['Köylü olsun',{},'Oduncularla çalışmaya başladı.',{o:70}]},
 {t:'Ormanda duman var',m:'Gözcüler ormanda bir ateş gördü. Eşkıya olabilir.',a:['Alpleri gönder',{},'Eşkıyaların saklandığı yeri dağıttılar, malları obaya kaldı.',{o:60,a:20}],b:['Nöbeti artır',{y:-20},'Gece sakin geçti.',{}]},
 {t:'Toy vakti',m:'Halk uzun zamandır şenlik yapmadı. Kazanlar kaynasın mı?',a:['Toy ver, 90 yiyecek',{y:-90},'Obada sabaha kadar halay çekildi. Herkes işine sevinçle sarıldı.',{toy:1}],b:['Zamanı değil',{},'Herkes işine döndü.',{}]},
 {dev:1,t:'Nehir geçidi',m:'Mimar, kağnılar çamura batmasın diye nehrin geçidine taş döşetmek istiyor.',a:['Taş döşet',{o:-300},'Geçide taş döşendi, kervanlar akın akın geçiyor.',{a:180}],b:['Sonra bakarız',{},'Mimar planlarını topladı.',{}]},
 {dev:1,t:'Uzak elden elçi',m:'Uzak bir hükümdarın elçisi dostluk için geldi, saygı bekliyor.',a:['Ziyafet ver',{y:-250},'Elçi dostluk hediyelerini sundu.',{a:160}],b:['Kısa bir selam ver',{},'Elçi teşekkür edip yoluna gitti.',{a:20}]},
 {dev:1,t:'Kadının huzurunda dava',m:'Bir köylünün tarlası sel altında kalmış, vergisini ödeyemiyor.',a:['Vergisini bağışla',{a:-60},'Halk adaletini konuşuyor, herkes şevkle çalışıyor.',{toy:1}],b:['Borcunu ertele',{},'Köylü bir çuval buğdayla söz verdi.',{y:40}]}];

// yol boyundaki tarihî yerler
export const YER={turna:['Turna Gölü','Göç yolundaki turnalar burada soluklanır.'],nilufer:['Nilüfer Gölü','Suyun üstü baştan başa nilüfer.'],gokgol:['Gökgöl','Dağların gölgesi bu suya düşer.'],sazli:['Sazlı Göl','Ördekler yuvasını bu sazlara kurar.'],
 cesme:['Yol Çeşmesi','Yaptıranın adı silinmiş, hayrı kalmış. Suyundan geçen her yolcu bir dua bırakır.'],
 han:['Kervansaray','İpek yüklü kervanlar burada konaklar. Selçuklu hanlarında yolcudan üç gün para alınmazdı.'],
 kumbet:['Eski Kümbet','Külahı göçebe çadırını andırır. İçinde adı unutulmuş bir bey yatar.'],
 kule:['Yıkık Gözcü Kulesi','Eski bir tekfurun askerleri bu geçidi buradan gözlerdi.'],
 balbal:['Balbal Taşları','Atalarımız yiğitlerin mezarı başına taştan yontular dikerdi. Hepsi yüzünü yola dönmüş.'],
 sutun:['Mermer Sütunlar','Bizden çok önce bu topraklarda yaşayanlardan kalma. Çobanlar gölgesinde dinlenir.'],
 yazit:['Yazıtlı Taş','Göktürkler sözlerini taşa kazırdı ki torunları okusun. Bu taş da bir şeyler anlatıyor.'],
 cenk:['Eski Cenk Meydanı','Burada kim kime karşı savaştı, bilen kalmadı. Kılıçlar hâlâ toprağa saplı.']};
