// toy: güreş, cirit, at yarışı ve ozan
export const RAKIP=[['koylu','Pehlivan Durmuş','#c9a184'],['koylu2','Pehlivan Kara Ali','#a88a70'],['haydut','Pehlivan Tosun','#b09080']];
export const OZAN={ad:'Ozan Sarı Veysel',
 bas:'Bir tel vur, bir söz söyle derler. Dinleyin öyleyse, {boy} obasının {ad} Bey’ini anlatayım.',
 win:n=>n<2?'Bir toz bulutu göründü ovada. O geldi mi rüzgâr yön değiştirdi, toz geldiği yere döndü.':`${n} kez toz bulutu göründü ovada. ${n} kez aynı ses duyuldu: “Kapıyı açın, bey döndü.”`,
 sirt:'Yoldaşı yere düştü, o kılıcını bıraktı. Can dediğin sırtta taşınır, kılıç yerde de bekler.',
 kilic:(a,q)=>`Örsün başında üç gece uyumadı, demire ${a} dedi. ${q>2?'Demir de ona bey dedi.':'Demir sustu, düşman konuştu.'}`,
 dava:n=>`Postuna oturdu, ${n} dava dinledi. Kimi güldü çıktı, kimi sustu. Töre terazidir, kefesi hep titrer.`,
 kale:a=>`${a} derler bir taş yığını vardı. Şimdi burcunda bir bez sallanıyor, rengini hepiniz bilirsiniz.`,
 arg:'Kül Argas geldi, ateşi üfledi. Bilmedi ki kor üflendikçe parlar.',
 argS:'Kül Argas diz çöktü bir akşamüstü. Külünü rüzgâr aldı, adını ben aldım.',
 sehit:a=>`${a} vardı aramızda. Şimdi taşının başında çiçek var. Bir an susalım, o da dinlesin.`,
 son:'Söz bitti, ateş bitmedi. Yarın ne yaparsan bey, öbür gün onu söylerim.'};
// kılık değiştirip Kuzgun Hisarı'na sızma
export const SIZ={
 yuk:[['tuz','Tuz satıyorum, üç gün satıp gideceğim.'],['ipek','İpek getirdim, doğudan geliyorum.'],['bal','Balım var, petekli.'],['demir','Nalbandım, at nallarım.']],
 haber:'Esir alınan bir eşkıya çözüldü: Baskın emirleri ovadaki Kuzgun Hisarı’ndan geliyormuş. Emirler kâğıda yazılıp hisarın içinde bir yere saklanıyor. Kutluca bir tacir sandığı hazırladı, er meydanının yanında duruyor. Kılık değiştirip içeri girebilirsin.',
 yer:[['ors','örsün dibinde',-5.4,-11.2],['saman','samanlıkta',9.7,11.4],['fici','fıçıların arkasında',8.5,-8.9]],
 dinle:{
  yer:{ors:[['Aşçı','Nal sesinden uyuyamıyorum, demirci gece de çalışıyor.'],['Seyis','Çalıştığı yok onun. Örsün başında bir şey bekliyor.'],['Aşçı','Kâğıt mı yine? Bir gün o örsün altında yangın çıkacak.']],
   saman:[['Aşçı','Komutan atına neden kendisi saman veriyor?'],['Seyis','Atı bahane. Eli samanın içinde, gözü kapıda.'],['Aşçı','Bir şey saklıyorsa Allah inekten korusun.']],
   fici:[['Aşçı','Turşu fıçısına elimi attım, nöbetçi bağırdı.'],['Seyis','Turşuya değil ona. Fıçıların ardında kâğıt var kâğıt.'],['Aşçı','Kâğıt yenmez ki, niye bağırıyor?']]},
  nob:[['Kadın','Bu nöbetçiler hep mi böyle dik dik bakar?'],['Oduncu','Koşana bakarlar, bir de duvar dibinde oyalanana. Yürüyüp geçersen görmezler.'],['Kadın','Yakalananı ne yaparlar?'],['Oduncu','Aşağı atarlar. Ama aşağıdaki nöbetçi de öğleden sonra uyur.']]},
 mektup:['“Çiti gece yoklayın. Kapı sağlamsa odunluk tarafından ateş verin. Bey dışarı çıkarsa atına nişan alın.”','“Oba kalabalıklaşmış. Yarımızı ormanda bırakın, boru çalınca onlar da insin.”','“İki baskındır yolumuzu bekliyorlar. İçimizde konuşan var. Bu mektubu okuyan son kişi sen ol.”']};
