// töre divanı: davalar. Her hükmün hemen görünen bir sonucu, bir de aylar sonra dönen bir borcu vardır
// s: [düğme, sonuç, {a,y,o}, sevinen 'a'|'b'|'', kırılan 'a'|'b'|'']
export const DAVA=[
 {k:'koyun',a:['koylu','Memiş','Çoban'],b:['koylu2','Osman','Komşun'],
  L:[['a','Beyim, üç koyunum gece ağıldan gitti. Sabah kulakları kesik, bunun ağılında buldum.','Sen ne dersin?'],['b','Çaldım beyim, yalan yok. Çocuğum üç gündür süt içmedi. Dilenmeye utandım.','Hükmümü dinleyin']],
  s:[['Koyunlar geri, üstüne bir koyun ceza','Osman başını eğdi, koyunları kendi eliyle götürdü. Memiş hakkını aldı.',{},'a','b'],['Koyunlar geri, sütünü oba versin','Koyunlar döndü. Osman’ın çocuğuna her sabah obanın sütünden bir tas gidecek.',{y:-30},'b',''],['Koyunlar onda kalsın','Memiş sustu ama yumruğunu sıktı. Osman gözyaşını sakladı.',{},'b','a']]},
 {k:'kan',a:['koylu2','Bekir','Kan davalı'],b:['koylu','Durali','Kan davalı'],
  L:[['a','Onun babası benim amcamı vurdu beyim. On yıl bekledim. Artık elim kendiliğinden kılıca gidiyor.','Sıra sende Durali'],['b','Ben o gün beş yaşındaydım. Babamın günahını ben mi ödeyeceğim?','Hükmümü dinleyin']],
  s:[['Kan bedeli ödensin, dava kapansın','Durali on yılın birikimini verdi. İkisi de aynı kazandan yedi, kimse kimseye bakmadı.',{a:20},'a',''],['Bedelini ben öderim, el sıkışın','Keseni ortaya koydun. Önce eller, sonra omuzlar değdi. Oba o gece rahat uyudu.',{a:-60},'b',''],['Biri obadan gitsin','Durali çadırını söktü. Bekir kazandı ama arkasından bakarken sevinmedi.',{y:-20},'','b']]},
 {k:'gelin',a:['koylu','Hamit','Kızın babası'],b:['kiz','Zeliha','Hamit’in kızı'],
  L:[['a','Beyim, söz verdiğim aileye gelin gitmek istemiyor. Sözüm yere düştü.','Sen konuş Zeliha'],['b','Söz veren ben değilim beyim. Sevdiğim başka. Atımı alır giderim, yine de o eve girmem.','Hükmümü dinleyin']],
  s:[['Gönlü kiminleyse ona varsın','Zeliha’nın yüzü güldü. Hamit üç gün konuşmadı, dördüncü gün düğün aşını kendi pişirdi.',{y:-25},'b','a'],['Söz sözdür','Zeliha o gece atıyla gitti. Hamit her akşam kapıda bekliyor.',{},'','b'],['Bir yıl beklesinler','İkisi de tam sevinmedi, ikisi de itiraz etmedi. Zaman senin yerine konuşacak.',{},'','']]},
 {k:'otlak',a:['koylu2','Şaban','Sürü sahibi'],b:['kadin','Döne','Sürü sahibi'],
  L:[['a','Dere boyunu dedem açtı beyim. Bu yıl Döne Hatun’un sürüsü girmiş, ot kalmamış.','Ne dersin Döne Hatun?'],['b','Yukarısı kurudu. Su herkesin değil mi beyim? Dere dedesinin tapusu mu?','Hükmümü dinleyin']],
  s:[['Gün gün nöbetleşe otlatsınlar','İlk hafta söylendiler, ikinci hafta birbirlerinin sürüsünü de gütmeye başladılar.',{y:20},'',''],['Otlak dedesinin emeği, Şaban’ındır','Şaban taşları yeniden dizdi. Döne Hatun sürüsünün yarısını sattı.',{a:25},'a','b'],['Su da ot da obanındır','Taşlar kalktı. Döne Hatun hayır duası etti, Şaban arkasını dönüp gitti.',{y:15},'b','a']]},
 {k:'nobet',a:['alp','Rüstem','Alpbaşı'],b:['alp','Selim','Genç alp'],
  L:[['a','Beyim, Selim nöbette uyudu. O gece sürüye kurt girdi, iki kuzu gitti.','Doğru mu Selim?'],['b','Doğru beyim. Anam hastaydı, iki gecedir başındaydım. Söylemeye utandım.','Hükmümü dinleyin']],
  s:[['Kılıcı bir ay duvarda asılı kalsın','Selim her sabah o kılıca bakıp geçiyor. Kimse bir daha nöbette uyumadı.',{},'a','b'],['Kuzuları öde, anana ben bakarım','Selim o günden sonra nöbeti iki kişilik tutuyor. Anasına her gün çorba gidiyor.',{y:-20},'b',''],['Bu seferlik affettim','Selim ayağına kapandı. Rüstem ise “gevşersek ölürüz” diye söylendi.',{},'b','a']]},
 {k:'terazi',a:['kadin','Emine','Dokumacı'],b:['koylu','Tacir Halil','Gezgin tüccar'],
  L:[['a','Beyim, bunun terazisi eksik tartıyor. Altına mum yapıştırmış, elimle buldum.','Ne diyeceksin Halil?'],['b','Yolda yapışmış olacak beyim. Hem ben gelmezsem tuzu nereden bulacaksınız?','Hükmümü dinleyin']],
  s:[['Üç katını ödesin, terazisi kırılsın','Terazi meydanda kırıldı. Halil ödedi ama arabasını toplarken arkana kötü kötü baktı.',{a:55},'a','b'],['Eksiği tamamlasın, göz önünde satsın','Halil artık otağın önünde, herkesin gözü önünde tartıyor. Tuz ucuzladı.',{y:20},'a',''],['Kanıt az, bu sefer uyarı','Halil eğilip selam verdi. Emine Hatun terazisini kendi yaptı.',{a:15},'b','a']]},
 {k:'siginan',a:['koylu2','Veli','Kaçak'],b:['alp','Rüstem','Alpbaşı'],
  L:[['a','Beyim, efendimin elinden kaçtım. Beni geri verirsen sabaha çıkmam. Kapına sığındım.','Sen ne dersin Rüstem?'],['b','Adamın atlıları yolda beyim. Verirsek mesele kapanır. Vermezsek düşman kazanırız.','Hükmümü dinleyin']],
  s:[['Kapıma sığınan verilmez','Atlılar geldi, bakıştılar, döndüler. Veli o gün kılıç istedi.',{alp:1},'a',''],['Bedelini ödeyip azat edeyim','Kese el değiştirdi. Veli bir süre avucuna bakıp durdu, ilk kez kendi eliydi.',{a:-70,alp:1},'a',''],['Obamı tehlikeye atamam','Veli başını kaldırmadan yürüdü. O akşam kazan başında kimse konuşmadı.',{a:30},'b','a']]},
 {k:'miras',a:['koylu','Cemal','Büyük kardeş'],b:['koylu2','Kemal','Küçük kardeş'],
  L:[['a','Babamızdan bir kılıç bir de çadır kaldı beyim. Büyük benim, kılıç bana düşer.','Sen ne istersin Kemal?'],['b','Babamın son iki kışında başında ben vardım. Ağabeyim gelmedi. Kılıcı bana uzattı.','Hükmümü dinleyin']],
  s:[['Kılıç başında bekleyenindir','Kemal kılıcı öptü. Cemal çadırı aldı ama içine girmedi.',{},'b','a'],['Kılıç büyüğün, çadır küçüğün','Töre böyle derdi. Kemal çadırda babasının yastığını buldu, ağzını açmadı.',{},'a','b'],['Kılıç otağda dursun, isteyen gelip baksın','İki kardeş her ay aynı gün geliyor. Son seferinde birlikte geldiler.',{},'','']]}];
export const DBORC={
 sevinen:[['{ad} kapına bir sepet bıraktı. “Beyimin hükmü bana yol gösterdi” demiş.',{y:45}],['{ad} ormandan bir araba odun indirdi. Karşılığını istemedi.',{o:60}],['{ad} harmandan payını getirdi, kesesini masana koydu.',{a:40}]],
 helal:'{ad} uzun uzun yüzüne baktı. “Hakkım helal olsun beyim” dedi.',
 ihanet:['Kapı içeriden açıldı!','Kapıyı açan {ad} çıktı. Alpler onu ateşin başında buldu, kaçmamıştı. “O gün beni dinlemedin beyim” dedi.'],
 ihA:['Seni dinlemedim, haklısın','{ad} dizlerinin üstüne çöktü. O günden sonra kapıyı her gece kendi kapatıyor.'],ihB:['Töre bellidir, yurdundan ol','{ad} bir heybeyle gitti. Kapının önünde uzun süre durdu.']};
export const KALITE=[['Sade kılıç','İşini görür. Demiri biraz soğuk kalmış.'],['İyi kılıç','Düzgün dövülmüş, dengesi yerinde.'],['Usta işi kılıç','Damarları su gibi akıyor. Usta başını salladı.'],['Destanlık kılıç','Demir sesini buldu. Usta “ben böylesini iki kez gördüm” dedi.']];
