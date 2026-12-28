// Büyüyen dünya: yeni diyarlar, onları bağlayan yollar ve yerleşimler (yalnız veri)
export const BOLGE=[{k:'dogu',x:800,z:-20,r:340},{k:'kuzey',x:170,z:-780,r:345},{k:'dag',x:640,z:-560,r:270},{k:'guney',x:60,z:800,r:340},{k:'harabe',x:610,z:520,r:300},{k:'bizans',x:-720,z:-560,r:340}];
export const BGOL={k:'balikli',x:-35,z:870,r:110};
// son yollar da PATIKA'ya eklenir: 8'den başlar
export const YOL2=[
 [[352,-21],[372,-46],[410,-56],[452,-44],[510,-18],[570,-34],[640,-14],[700,2],[754,0]],
 [[754,0],[800,0],[846,0],[900,14],[960,-16],[1010,-14],[1026,-14]],
 [[156,-346],[141,-380],[140,-420],[164,-460],[190,-520],[160,-590],[176,-660],[160,-722],[160,-760]],
 [[160,-760],[136,-812],[104,-852],[90,-874]],
 [[160,-760],[230,-770],[310,-730],[390,-690],[470,-660],[550,-630],[608,-600]],
 [[608,-600],[670,-540],[700,-450],[690,-360],[722,-270],[700,-180],[690,-90],[700,2]],
 [[700,2],[690,90],[660,180],[682,270],[640,350],[612,430],[592,500]],
 [[592,500],[552,498],[520,545],[440,612],[360,680],[290,722],[220,745],[166,780],[128,790]],
 [[48,362],[38,400],[44,446],[80,480],[110,540],[90,610],[110,680],[132,740],[128,790]],
 [[-772,71],[-766,40],[-764,0],[-762,-50],[-766,-110],[-762,-170],[-742,-230],[-738,-290],[-744,-340],[-768,-400],[-822,-470],[-856,-550],[-846,-612],[-800,-620],[-740,-620]],
 [[-740,-620],[-680,-620],[-630,-612],[-580,-570],[-552,-525],[-500,-520]],
 [[-744,-340],[-762,-336.4],[-778,-336],[-790,-336]]];
// yerleşimler. Y: [tür, x, z, bakış] yerel; bakış verilmezse meydana döner
export const KENT=[
 {k:'sarikent',b:'dogu',ad:'Sarıkent',x:800,z:0,r:50,h:3,sur:46,nuf:9,s:'Surların içinde çarşı, hamam, medrese ve ulu bir cami. Kapıları gece bile açık durur.',Y:[
  ['dukkan',-33,-8.5,0],['dukkan',-25,-8.5,0],['dukkan',-17,-8.5,0],['dukkan',-33,8.5,3.1416],['dukkan',-25,8.5,3.1416],['dukkan',-17,8.5,3.1416],
  ['cami',4,-23,0],['medrese',-15,-25,0],['hamam',21,-19,0],['han',20,22,3.1416],['saray',-3,23,3.1416],['darphane',-18,24,3.1416],['pazar',10,7,3.1416],['cesme',11,-8,0],
  ['ev',33,-9,0],['ev',34,9,3.1416],['ev',-30,-22,.8],['ev',-31,21,2.4],['ev',35,-19,-.9],['ev',36,18,-2.2],['ev',9,37,3.1416],['ev',-12,36,3.1416],['ev',-7,-38,0],['ev',13,-37,0]]},
 {k:'akcahan',b:'dogu',ad:'Akça Han',x:1040,z:-14,r:20,h:4,nuf:3,s:'Doğu yolunun son hanı. Buradan ötesini bilen azdır.',Y:[['han',8,-3,-1.571],['cesme',-2,-11,0],['kulube',-3,11,2.6]]},
 {k:'taspinar',b:'kuzey',ad:'Taşpınar',x:160,z:-760,r:32,h:4,nuf:6,s:'Dağın eteğinde bir köy. Yel değirmenleri gece bile döner.',Y:[['degirmen',-24,-4],['degirmen',25,-17],['ev',-15,11],['ev',12,-14],['ev',17,12],['kulube',-20,-19],['dukkan',9,22],['kulube',-13,25],['kulube',2,-25,.3],['cesme',-7,-2,1.2]]},
 {k:'dervis',b:'kuzey',ad:'Derviş Evi',x:80,z:-892,r:18,h:6,nuf:2,s:'Kapısında kilit yoktur. Yolu buraya düşen bir gece kalır.',Y:[['tekke',-3,-6,.35],['kulube',-13,6],['cesme',8,-4,-.8]]},
 {k:'demirkoy',b:'dag',ad:'Demirköy',x:610,z:-600,r:30,h:7,nuf:5,s:'Dağın içine kazılmış ocaklar. Obaların kılıcı buradan çıkan demirle dövülür.',Y:[['maden',-4,-23,0],['demirhane',14,-13],['ev',-23,-17],['kulube',-20,8],['kulube',-9,18],['kulube',4,21],['ev',22,2],['dukkan',22,-8]]},
 {k:'yedisutun',b:'harabe',ad:'Yedi Sütun',x:590,z:530,r:34,h:3,nuf:2,s:'Bizden önce yaşayanların şehri. Taş basamaklarda hâlâ yankı var.',Y:[['tiyatro',-2,22,3.1416],['tapinak',-21,-3,1.571],['sutun',20,-2,-1.571],['sutun',14,-20,-.5],['kulube',-9,-24]]},
 {k:'balikligol',b:'guney',ad:'Balıklıgöl Köyü',x:130,z:808,r:30,h:.9,nuf:6,s:'Balıkçılar ağlarını kıyıya serer. Gölün bir ucundan öbür ucu görünmez.',Y:[['kulube',-15,-10],['kulube',-14,-24,.6],['kulube',12,14],['kulube',-10,17],['kulube',4,22,3],['ev',19,3],['dukkan',14,-13],['cesme',6,4,-1]]},
 {k:'erguvan',b:'bizans',ad:'Erguvan',x:-740,z:-620,r:60,h:5,sur:56,rum:1,nuf:9,s:'Bizans’ın mor sancaklı şehri. Sarayı, kilisesi, yer altında koca bir sarnıcı var. Kılıcını kınında tutana kapısı açık.',Y:[
  ['rsaray',0,-31,0],['rkilise',-4,30,3.1416],['rsarnic',22,-20,-.2],['anit',2,8],['rev',-20,-14,0],['rev',-31,-13,0],['rev',34,-12,0],['rev',-34,12,3.1416],['rev',34,13,3.1416],['rev',24,13,3.1416],['rev',-24,12.5,3.1416],['rev',-22,-30,.4],['rev',-34,-26,.8],['rev',36,-26,-.7],['rev',20,30,3.1416],['rev',33,27,-2.4],['rev',-22,28,2.6],['rev',-34,25,2.3],['rev',18,-40,-.3],['rev',-13,-43,.2],['rev',17,43,3.3],['burc',-43,-20,1.2],['kisla',9,-13,0],['dukkan',-13,-11,0],['dukkan',13,12,3.1416],['dukkan',-13,12,3.1416],['kuyu',-7,-9]]},
 {k:'kizil',b:'bizans',ad:'Kızılburç',x:-800,z:-336,r:26,h:4,sur:22,rum:1,kal:1,nuf:3,s:'Erguvan yolunu tutan Bizans kalesi. Kızıl taşlı burcundan bütün vadi görünür.',Y:[['burc',-3,-13,0],['kisla',-1,13,3.1416],['kuyu',8,-9],['rev',-12,8,2.2]]},
 {k:'kartal',b:'bizans',ad:'Kartal Hisarı',x:-490,z:-520,r:28,h:7,sur:24,rum:1,kal:1,nuf:3,s:'Dağın dibindeki son Bizans kalesi. Askeri çok, kapısı dardır.',Y:[['burc',9,-13,0],['kisla',-5,-14,0],['kisla',2,14,3.1416],['kuyu',-9,8],['rev',13,10,-2.2]]}];
export const HAL={
 erguvan:['Bu şehrin taşları senin dedenden de yaşlı, yabancı.','Sarnıca indin mi? Sütunları sayan kaybolur derler.','Saraydakiler vergi ister, biz ekmek isteriz.','Obandan söz ettiler. Sandığım kadar korkunç değilsin.','Mor boya bir denizden, bir de bizim boyacıdan çıkar.','Kızılburç’un askerleri yolda kimseyi rahat bırakmıyor.'],
 kizil:['Burç artık bizim beyim, gözümüz yolda.','Kapıyı gece de nöbetle bekliyoruz.'],
 kartal:['Kartallar hâlâ burcun tepesinde, alıştılar bize.','Buradan bakınca Erguvan’ın kubbesi görünüyor beyim.'],
 sarikent:['Çarşıda aradığını bulursun beyim, aramadığını da.','Hamamın suyu bugün pek sıcak.','Medresede yıldız sayan hocalar var, gece uyumazlar.','Surun içinde doğdum, dışarısını senden dinlerim.','Ulu Cami’nin taşını dedem taşımış.'],
 akcahan:['Doğudan gelen kervan üç gündür görünmedi.','Handa bütün odalar açık, istediğini seç.'],
 taspinar:['Rüzgâr esti mi değirmen döner, köy doyar.','Bu suyu içen yaşlanmaz derler, inanma, bana bak.','Yukarı yolda bir derviş evi var, uğramadan geçme.'],
 dervis:['Sessizlik de bir sohbettir.','Bahçedeki elmadan al, senin payındır.'],
 demirkoy:['Dağ demir verir, biz ter veririz.','Ocağa inerken başını eğ, taş kimseyi tanımaz.','Demirhanede üç nesil aynı örste döver.'],
 yedisutun:['En üst basamağa çık, fısılda, aşağıdan duyarım.','Bu taşları kim dikti bilmem, ama gölgesi bana yetiyor.'],
 balikligol:['Bugün göl cömert, ağlar dolu.','Koca bir yayın var bu gölde, sandaldan uzun.','Karşı kıyıya kürek çekmek yarım gün sürer.','Balığın tazesi konuşur, bayatı susar.']};
export const DYER=Object.fromEntries([...KENT.map(k=>[k.k,[k.ad,k.s]]),['balikli',['Balıklıgöl','Nehir burada dinlenir. Kıyısında balıkçılar, üstünde ördekler.']]]);
