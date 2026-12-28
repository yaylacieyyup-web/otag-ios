// Yüz yüze konuşma metinleri. OLAY sırasıyla aynı.
export const KIM=[
 {n:'Elçi',r:'Komşu obadan',k:'koylu',yol:1,s:'Beyim, kışı zor geçirdik. Çocuklarımızın karnı aç. Obanın kapısını yiyecek için çaldım.',a:'Allah razı olsun beyim! Obam bunu unutmaz. Elimizdeki akçeyi de sen kabul et.',b:'Anladım beyim. Yolum uzun, başka kapı çalayım.'},
 {n:'Tüccar',r:'Kervancıbaşı',k:'koylu2',yol:1,s:'Selam olsun bey! Kervanım yolda odunsuz kaldı. Satarsan iyi akçe veririm.',a:'Bereketli olsun bey! Odunun da sözün gibi sağlam.',b:'Ne güzel sofra! Misafirliğini unutmam. Şu akçeyi hediyem say.'},
 {n:'Çoban',r:'Ağıldan',k:'koylu2',yer:'agil',s:'Beyim, sürüden birkaç koyun halsiz düştü. Ne yapalım?',a:'Otacı otları kaynattı, sürü toparlandı. Süt de arttı beyim.',b:'Birkaç koyun kaybettik ama hastalık yayılmadı beyim.'},
 {n:'Genç yiğit',r:'Yolcu',k:'alp',yol:1,s:'Obam dağıldı, bir kılıcım kaldı. Sancağının altında durmak isterim beyim.',a:'Kılıcım bundan böyle senindir. Ant olsun!',b:'Baltam da kılıcım kadar iyidir beyim. İlk odunları getirdim bile.'},
 {n:'Gözcü',r:'Oba nöbetçisi',k:'alp',yol:1,s:'Beyim, ormanda duman gördüm. Eşkıya olabilir. Buyruğun nedir?',a:'Eşkıyanın yatağını dağıttık beyim. Malları obaya getirdik.',b:'Nöbeti artırdık beyim. Gece sakin geçti.'},
 {n:'Aşçı kadın',r:'Kazan başından',k:'kadin',yer:'kazan',s:'Beyim, halk çoktandır toy görmedi. Kazanları kaynatalım mı?',a:'Yaşa beyim! Davullar çalsın, bu gece halay var.',b:'Peki beyim, başka zamana kalsın.'},
 {n:'Mimar Yakup',r:'Yapı ustası',k:'koylu2',yol:1,s:'Devletlim, nehrin geçidinde kağnılar çamura batıyor. Odununu verirsen taş döşerim, kervanlar bize akar.',a:'Geçide taş döşendi devletlim! Geçen her kervan hazineye akçe bırakıyor.',b:'Çizimlerim hazır durur devletlim, buyruğunu beklerim.'},
 {n:'Yabancı elçi',r:'Uzak ellerden',k:'koylu',yol:1,s:'Hükümdarım sana selam yolladı. Namın ülkemize kadar ulaştı.',a:'Böyle bir sofra görmedim! Hükümdarımın hediyelerini kabul buyur.',b:'Selamını hükümdarıma iletirim. Şu küçük kese de hatıram olsun.'},
 {n:'Köylü kadın',r:'Adalet istiyor',k:'kadin',yer:'kazan',s:'Devletlim, sel tarlamı aldı. Bu yıl vergimi ödeyemem. Adaletine sığındım.',a:'Allah devletine zeval vermesin! Bunu bütün köyler duyacak.',b:'Sağ ol devletlim. Hasat gelince borcumu öderim, şimdilik bu buğdayı al.'}];
export const VEZ=['Hazine senin, adalet senin devletlim. Divanı toplayalım mı?','Halk seni görünce yüzü gülüyor devletlim.','Kervanlar yolda, surlar sağlam. Sırada ne var devletlim?'];
export const AD_E=['Bayrak','Tuğrul','Aydoğdu','Korkut','Sungur','Turgut','Balaban'],AD_K=['Selcen','Aybike','Burçak','Gülçin','Banu','Umay','Çiçek'];
export const LAF=[
 'Gökyüzü açık beyim. Bu yıl otlak bol olacak.',
 'Dedem derdi ki, ata iyi bakan yolda kalmaz.',
 'Kazandan güzel koku geliyor. Bir kâse de senin için ayırdık.',
 'Akşam ateş başında ozan destan söyleyecek. Sen de gel beyim.',
 'Yeni çadırın keçesini biz dövdük. Kar da yağmur da geçirmez.',
 'Çocuklar er meydanındaki alpleri seyretmekten eve girmiyor.'];
export const IS=[
 {n:'Kayıp koyunu bul',t:'koyun',p:[[-40.5,9],[-30,-38],[-20,41]],s:'Beyim, bir koyunum nehir kıyısında kayboldu. Atınla bakıverir misin?',b:'Koyun sürüye dönüyor',o:{y:55}},
 {n:'Düşen yükü al',t:'yuk',p:[[3,47],[-6,46],[9,54]],s:'Dün yolda arabadan bir yük düşürdük. Obanın dışında, yol kenarında kaldı.',b:'Yükü obaya gönderdin',o:{o:60,a:10}},
 {n:'Yolcuya yardım et',t:'yolcu',p:[[43,14],[35,-29],[44,-4]],s:'Orman kıyısında yaşlı bir yolcu gördüm beyim, oturmuş kalmıştı. Halini bir sorsan.',b:'',o:{a:30}},
 {n:'Şifalı ot topla',t:'ot',p:[[10,-45.5],[21,-42.5],[-10,-42.5],[36,-31]],s:'Beyim, anam ateşler içinde. Hekim ormandaki şifalı otu ister, patika kenarında bitermiş.',b:'Otları hekime yolladın',o:{y:60,a:10}},
 {n:'Kaybolan çocuğu bul',t:'cocuk',p:[[-7,-47],[-31,-33],[29,-37]],s:'Beyim, kızım mantar toplamaya ormana girdi, hâlâ dönmedi. Patikaları bir dolaşsan.',b:'',o:{y:40,a:30},u:{k:'kiz',ad:'Küçük Elif',r:'Oba kızı',m:'Bey amca! Mantar ararken patikayı kaybettim, geyiklerin peşine takılmışım.',c:'Haydi, anan bekler',son:'Çocuk obaya dönüyor'}},
 {n:'Ulağı karşıla',t:'ulak',p:[[2,49],[8,55],[-3,46]],s:'Beyim, yol üstünde bir ulak gördüm. Atı çatlamış, yaya kalmış. Elinde mektup varmış.',b:'',o:{a:45},u:{k:'koylu2',ad:'Ulak',r:'Kervan yolundan',m:'Beyim, komşu obalar selam yollar. Şu keseyi de sana emanet ettiler.',c:'Buyur, soluklan',son:'Ulak obaya gidiyor'}},
 {n:'Kesilmiş kütüğü bul',t:'kutuk',p:[[27,-37],[41,-18],[35,-31]],s:'Beyim, dün iyi bir meşe devirdik ama akşam çöktü, kütüğü ormanda bıraktık. Yerini gösterirsen getiririz.',b:'Kütük obaya taşınıyor',o:{o:90}}];

export const YLAF=['Bereket yağıyor beyim. Otlak iki güne kalmaz yeşerir.','Islandık ama değer beyim, dereler dolsun.','Keçeyi iyi gerdik beyim, içeri damla geçmiyor.'];
export const KLAF=['Kar diz boyu beyim. Atını yorma, yolda ağırlaşır.','Bu kışı da atlatırız beyim, odunumuz var ateşimiz var.','Kurtlar karda aç kalır beyim, sürüye göz kulak olalım.'];
export const GLAF=['Herkes uykuda beyim, ateşin nöbeti bu gece bizde.','Yıldızlar bu gece pek parlak beyim. Hayra alamet.','Uyku tutmadı beyim, ateşin başı daha sıcak.'];
