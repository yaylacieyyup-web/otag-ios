// Ses: müzik, ortam, konumlu efektler. Hepsi tek ana kazançtan geçer.
const AD=['oba','cayir','ates','adim','nal','savur','kilic','kalkan','boru','kisne','balta','kurt','koyun','ok','nara','cekic','hit','good','coin','flag','win','lose','tick','su','savas'];
const SERIT={adim:1,nal:1};
// tek tek ölçülmüş kısma oranları
const KIS={su:.34,adim:.4,nal:.3,savur:.35,kilic:.38,kalkan:.38,balta:.32,cekic:.28,koyun:.22,kisne:.4,boru:.4,nara:.35,kurt:.3,ok:.28,hit:.32,coin:.22,good:.4,win:.45,lose:.45,flag:.3,tick:.4};
let dz=[.5,.5],AC=null,ana=null,muz=null,efk=null,BUF={},acik=true,son={},LP={},mz={t:3,s:null};
// ---- kesinti onarımı: arama, başka uygulama ya da ekran kilidi sesi askıda bırakabilir
let sup=0,sonKur=-1e9,bek=new Set(),saat=-1,kac=0;
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
function kur(){let A;try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return false}
 AC=A;sonKur=performance.now();saat=-1;kac=0;ana=AC.createGain();muz=AC.createGain();efk=AC.createGain();muz.gain.value=dz[0]*2;efk.gain.value=dz[1]*2;muz.connect(ana);efk.connect(ana);const k=AC.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;ana.connect(k).connect(AC.destination);
 A.onstatechange=()=>{if(A===AC&&A.state!=='running'&&A.state!=='closed'&&performance.now()-sonKur>1500)sup=1};if(AC.state!=='running')AC.resume().catch(()=>{});yukle();return true}
async function yukle(){const yuk=async n=>{if(BUF[n]||bek.has(n))return;bek.add(n);for(let d=0;d<3&&!BUF[n];d++)try{const r=await fetch(`assets/${n}.mp3`);if(!r.ok)break;const b=await r.arrayBuffer(),A=AC;BUF[n]=await new Promise((o,h)=>{const p=A.decodeAudioData(b,o,h);p&&p.catch&&p.catch(h);setTimeout(()=>h(0),15000)})}catch(e){}bek.delete(n)};await Promise.all(AD.filter(n=>n!=='oba'&&n!=='savas').map(yuk));await yuk('oba');await yuk('savas')}
// çözülmüş sesler saklanır; yalnız motor değişir
function yenile(){const E=AC;if(!kur())return;for(const n in LP)delete LP[n];son={};ses.hv=null;mz.g=null;mz.b=0;if(mz.s){mz.s.onended=null;mz.s=null}mz.t=1;sup=0;if(E){E.onstatechange=null;try{E.close().catch(()=>{})}catch(e){}}}
function uyan(){if(!AC||document.hidden)return;const A=AC;if(A.state!=='running')A.resume().catch(()=>{});const t=A.currentTime;setTimeout(()=>{if(A!==AC||document.hidden)return;if(A.state!=='running'||A.currentTime<=t)sup=2;else if(!ios)sup=0},500)}
// dokunuş: tarayıcının sese izin verdiği an
function dokun(){if(!AC||document.hidden)return;const yeni=performance.now()-sonKur<1500;if(sup&&!yeni&&(ios||sup===2))return yenile();if(AC.state!=='running'){AC.resume().catch(()=>{});if(!yeni)uyan()}}
if(typeof window!=='undefined'){for(const e of['pointerup','touchend','click','keydown'])window.addEventListener(e,dokun,{capture:true,passive:true});window.addEventListener('pageshow',()=>uyan());window.addEventListener('focus',()=>uyan());
 // "çalışıyor" deyip saati durmuş motoru yakala
 setInterval(()=>{if(!AC||document.hidden)return;if(AC.state!=='running'){if(performance.now()-sonKur>1500){uyan()}return}const t=AC.currentTime;if(t===saat){if(++kac>1)sup=2}else kac=0;saat=t},1000)}
export const kulak={x:0,z:0,rx:1,rz:0};
export const ses={get ac(){return AC},get ana(){return ana},buf:BUF,lp:LP,mz,say:{},
 // m: müzik, e: efekt (0-1; .5 = normal)
 duzey(m,e){dz=[m,e];acik=m+e>0;if(AC){muz.gain.setTargetAtTime(m*2,AC.currentTime,.05);efk.gain.setTargetAtTime(e*2,AC.currentTime,.05)}},
 basla(){if(AC){if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{});return}kur()},
 // ekrandan çıkınca sus, dönünce uyan; uyanamazsa ilk dokunuşta yeniden kurulur
 uyu(h){if(!AC)return;if(h){sup=1;AC.suspend().catch(()=>{})}else uyan()},
 // v: ses, r: hız, p: {x,z} verilirse uzaklığa göre kısılır ve sağa-sola kayar
 cal(n,v=.5,r=1,p,sus=.05){const b=BUF[n];if(!AC||!dz[1]||!b||AC.state!=='running')return;v*=KIS[n]??.4;const t=AC.currentTime;if(t-(son[n]??-9)<sus)return;let pan=0;
  if(p){const dx=p.x-kulak.x,dz=p.z-kulak.z,d=Math.hypot(dx,dz);v*=Math.min(1,1/(1+Math.max(0,d-2.5)*.16))*Math.max(0,1-d/55);if(v<.012)return;if(d>.8)pan=Math.max(-.7,Math.min(.7,(dx*kulak.rx+dz*kulak.rz)/d*.7))}
  son[n]=t;ses.say[n]=(ses.say[n]||0)+1;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;let u=s.connect(g);if(pan&&AC.createStereoPanner){const q=AC.createStereoPanner();q.pan.value=pan;u=u.connect(q)}u.connect(efk);if(SERIT[n])s.start(0,(Math.random()*4|0)*.5,.48);else s.start()},
 // kesintisiz döngü: uçlar üst üste bindirilir
 dongu(n,v,bin=1.5,uzun=0){const b=BUF[n];if(!AC||!b)return;let L=LP[n];if(!L){if(v<=0)return;L=LP[n]={g:AC.createGain(),v:0,next:0,s:null,bos:0};L.g.gain.value=0;L.g.connect(n==='savas'?muz:efk)}const t=AC.currentTime;
  if(Math.abs(v-L.v)>.004||v===0&&L.v){L.v=v;L.g.gain.cancelScheduledValues(t);L.g.gain.setTargetAtTime(v,t,v?.5:.8)}
  if(v<=0){L.bos=L.bos||t;if(L.s&&t-L.bos>5){L.s.forEach(s=>{try{s.stop()}catch(e){}});L.s=null;L.next=0}return}L.bos=0;
  if(t>=L.next){const D=Math.min(uzun||1e9,b.duration),s=AC.createBufferSource(),e=AC.createGain();s.buffer=b;const f=L.next?bin:.05;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+f);e.gain.setValueAtTime(1,t+D-bin);e.gain.linearRampToValueAtTime(0,t+D);s.connect(e).connect(L.g);s.start(t,0,D);L.s=[...(L.s||[]).slice(-1),s];L.next=t+D-bin}},
 // hava sesi: süzülmüş yumuşak gürültü; içerideyken boğuklaşır
 hava(w,y,ic){if(!AC||AC.state!=='running')return;let h=ses.hv;if(!h){const sr=AC.sampleRate,b=AC.createBuffer(2,sr*6,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<d.length;i++){const r=Math.random()*2-1;p=.97*p+.03*r;d[i]=c?r*.35:p*6}const n=sr*.3|0;for(let i=0;i<n;i++){const k=i/n;d[d.length-n+i]=d[d.length-n+i]*(1-k)+d[i]*k}}const kol=(ch,t,f,q)=>{const s=AC.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.3;s.loopEnd=6;const a=AC.createChannelSplitter(2),z=AC.createBiquadFilter(),g=AC.createGain();z.type=t;z.frequency.value=f;z.Q.value=q;g.gain.value=0;s.connect(a);a.connect(z,ch);z.connect(g).connect(efk);s.start(0,Math.random()*4);return{z,g}};h=ses.hv={r:kol(0,'bandpass',320,.6),y:kol(1,'bandpass',2100,.35),a:kol(0,'lowpass',500,.3),t:0}}
  const t=AC.currentTime;if(t-h.t<.12)return;h.t=t;const s=(p,v,k)=>p.setTargetAtTime(v,t,k);s(h.r.g.gain,Math.max(0,w-.22)*(ic?.035:.11),.35);s(h.r.z.frequency,(ic?170:230)+w*330,.4);s(h.y.g.gain,y*(ic?.012:.05),.6);s(h.y.z.frequency,ic?900:2100,.3);s(h.a.g.gain,y*(ic?.06:.045),.6)},
 gok(v){if(!AC||!dz[1]||AC.state!=='running')return;const sr=AC.sampleRate,n=sr*4.5|0,b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);let p=0;const f=[0,1,2,3].map(()=>[Math.random()*1.6,.3+Math.random()*.7]);for(let i=0;i<n;i++){const t=i/sr;p=.985*p+.015*(Math.random()*2-1);let e=0;for(const[a,k]of f)if(t>a)e+=k*Math.exp(-(t-a)*1.9)*Math.min(1,(t-a)*14);d[i]=p*5*e*Math.min(1,(4.5-t)*2)}const s=AC.createBufferSource(),z=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;z.type='lowpass';z.frequency.value=260;g.gain.value=v*.34;s.connect(z).connect(g).connect(efk);s.start()},
 // oba ezgisi: çalar, biter, bir süre yalnız doğa sesi kalır, yeniden başlar
 ezgi(v,dt){const b=BUF.oba;if(!AC||!b||AC.state!=='running')return;if(!mz.g){mz.g=AC.createGain();mz.g.gain.value=0;mz.g.connect(muz);mz.v=0}const t=AC.currentTime;if(v!==mz.v){mz.v=v;mz.g.gain.cancelScheduledValues(t);mz.g.gain.setTargetAtTime(v,t,v?.7:.5)}
  if(mz.s){if(v===0){mz.b=(mz.b||0)+dt;if(mz.b>4){const s=mz.s;mz.s=null;s.onended=null;s.stop();mz.t=4}}else mz.b=0}else if(v>0&&(mz.t-=dt)<=0){const s=AC.createBufferSource();s.buffer=b;s.connect(mz.g);s.onended=()=>{if(mz.s===s){mz.s=null;mz.t=25+Math.random()*25}};s.start();mz.s=s}}};
