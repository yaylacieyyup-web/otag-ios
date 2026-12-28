// can yoldaşları, baş düşman ve obada kalan izler: sözler ve yerler
export const YOL={
 balta:{ad:'Karaca',is:'Baltası yanındakilere de değer',dert:'Babanın baltası',yer:[80,-59]},
 okcu:{ad:'Yağız',is:'Uzaktan ok atar',dert:'Kaçan Boz',yer:[27,64]},
 ulak:{ad:'Boran',is:'Vurduğu düşman sendeler',dert:'Sönmüş ocak',yer:[70,71]}};
export const YDERT={
 balta:{ac:[['balta','Bey, bir derdim var. Babamın baltası doğu ormanında, eski kulübenin orada kaldı.','Neden almadın?'],['balta','Kurtlar yuvalanmış. Tek başıma denedim, kolumdan oldum az daha.','Birlikte gideriz']],
  h:[['Karaca’nın baltası','Karaca ile doğu ormanındaki açıklığa git.'],['Kurtları kov','Karaca ile sırt sırta ver.'],['Baltayı al','Kütüğe saplı duruyor.'],['Obaya dön','Karaca baltayı ocağın başında bileyecek.']],
  son:[['balta','Sapını babam oymuştu. Parmaklarının izi hâlâ üstünde.','Artık senin elinde'],['balta','Bu balta bundan böyle senin önünde iner bey. Söz.','Sağ ol yoldaş']]},
 okcu:{ac:[['okcu','Bey, Boz kaçtı. Gök gürleyince ipini kopardı. Onu tayken ben büyüttüm.','Nereye gitti?'],['okcu','Güneydeki düzlükte görmüşler. Koşarak varırsan ürker, usul usul yaklaşmak gerek.','Gel, bulalım']],
  h:[['Boz’u bul','Atından in, koşmadan yaklaş. Ürkerse başka yere kaçar.'],['Boz’u obaya götür','Boz arkandan geliyor.']],
  son:[['okcu','Bak, burnunu omzuma dayadı. Bu hayvan küsmeyi bilmiyor.','Sen de öyle'],['okcu','Ben uzaktan bakarım bey. Arkanda kimse yoksa bil ki okum vardır.','Biliyorum Yağız']]},
 ulak:{ac:[['ulak','Yiğit, benim de bir ocağım vardı. Kara sancak geçti, külü kaldı.','Neresi orası?'],['ulak','Güneydoğudaki açıklık. Gidip bakamadım. Yalnız gitmeye yüreğim yetmedi.','Yalnız gitmeyeceksin']],
  h:[['Boran’ın ocağı','Boran ile güneydoğudaki açıklığa git.'],['Yağmacıları kov','Kara sancaklılar küllerin arasında hâlâ bir şey arıyor.'],['Külü karıştır','Ocağın içinde bir şey parlıyor.'],['Obaya dön','Bulduğunu Boran’a obada ver.']],
  son:[['ulak','Anamın tarağı. Yanmamış. Her şey yanmış da bu yanmamış.','Sende kalsın'],['ulak','Külün üstünde bir iz vardı, gördün mü? Kül Argas’ın izi. Bizim ocağı o söndürdü.','Hesabı sorulacak'],['ulak','Artık bir obam var yiğit. Kaçmak yok.','Hoş geldin Boran']]}};
export const YOLAF={
 yarali:['Yaram ağır bey. Ama seni görmek iyi geldi.','Sırtın sertmiş bey. Bir daha yaralanmam.'],
 iyi:'yarası kapandı, yeniden yanında'};
// Kül Argas: her karşılaşmada bir şey öğrenir
export const ARGAS={ad:'Kül Argas',
 gel:[[['Kara sancağın bu yöredeki başı. Geçtiği yerde yalnız kül kalırdı.',''],['Demek ulağı saklayan bey sensin. Adını öğrenmeye geldim.','k']],
  [['Kül yeniden savruldu.',''],['Geçen sefer seni ölçtüm bey. Şimdi {og}','k']],
  [['Üçüncü kez geldi. Bu kez yalnız değildi.',''],['Adamlarım seni konuşuyor. Bugün susacaklar.','k']]],
 og:{o:'okların kalkanıma çarpacak.',k:'kılıcının nereye ineceğini biliyorum.'},
 kac:['Bugünlük bu kadar bey. Ateşi yaktım, külünü beklerim.','İyi dövüşüyorsun. Yazık, daha iyisini gömdüm.','Bir dahaki sefere ordu yok. Sen ve ben.'],
 haber:['Kül Argas haber yolladı','“Ordu yok, yoldaş yok. Obanın önündeki ovada, teke tek. Gelmezsen adın kül olur.” Kapının dışındaki ovaya gidince teke tek başlar.'],
 h:['Teke tek','Kül Argas obanın önündeki ovada bekliyor.'],
 duelL:[['Rüzgâr durdu. Ovada iki kişi kaldı.',''],['Üç kez kaçtım sandın. Üç kez seni ezberledim.','k'],['Ben de seni ezberledim Argas.','b']],
 bit:[['Kül Argas ilk kez diz çöktü.',''],['Vur bey. Külüm senin yurduna savrulsun.','k']]};
export const COCUK=[['kiz','Elçin','Ece','Umay'],['koylu2','Tuna','Alper','Doruk']];
export const CLAF=[['Beyim, tahta kılıcım var! Bak, uzunluğu kolum kadar.','Ben senden hızlı koşarım, istersen yarışalım.'],['Artık koyunları tek başıma getiriyorum beyim.','Alplerin talimini her gün izliyorum.'],['Az kaldı beyim, seneye kılıç kuşanırım.','Yayı geriyorum artık, hedefi de vuruyorum.']];
export const SEHIT=['Tolga','Kaya','Aras','Ertan','Bozkurt','Yaman','Çağan','Tarkan','Orçun','Sarp','Batur','Alaz','Kuzgun','Demir','Toprak','Oktar'];
