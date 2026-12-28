import * as T from 'three';import {FET} from './fetih.js';import {BOLGE,YOL2,KENT,BGOL} from './diyar.js';
export const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
let sd=7;export const seed=s=>{sd=s},R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a);
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b);return lerp(lerp(hs(i,j),hs(i+1,j),u),lerp(hs(i,j+1),hs(i+1,j+1),u),v)};
export const fbm=(x,y,o=4)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*vn(x,y);t+=a;a*=.5;x=x*2.03+17;y=y*2.01+9}return s/t};
// tekfurun sınır kalesi: merkez, zemin yüksekliği; kapısı -z yönünde
export const SKALE={x:-340,z:68,h:3,R:23};
// CR: oba çitinin yarıçapı. Irmak obanın batısında geniş bir kavis çizer
export const CR=38;
export const riverX=z=>-37+9*Math.sin(z/27)+3*Math.sin(z/11)-(z>-14&&z<90?18*Math.exp(-(((z-12)/22)**2))*sm(-14,4,z):0);
// oba çitinden yalnız öndeki (+z) ve arkadaki (-z) kapıdan geçilir: hedefe giden yol çiti kesiyorsa uğranacak nokta
const halkaD=(x,z,X,Z)=>{const a=X-x,b=Z-z,q=a*a+b*b;if(q<1e-6)return Math.hypot(x,z);const t=clamp(-(x*a+z*b)/q,0,1);return Math.hypot(x+a*t,z+b*t)};
const dolan=(x,z,p)=>{const a=Math.atan2(x,z);let e=p-a;e=Math.atan2(Math.sin(e),Math.cos(e));const y=a+clamp(e,-.3,.3),R=clamp(Math.hypot(x,z),CR+3.2,CR+9);return[Math.sin(y)*R,Math.cos(y)*R]};
export function kapiYol(x,z,X,Z){const c=x*x+z*z,d=X*X+Z*Z,R2=CR*CR;if(c>4e4&&d>4e4)return null;const ic=c<R2,hi=d<R2;if(ic&&hi)return null;
 if(!ic&&!hi)return halkaD(x,z,X,Z)<CR+.7?dolan(x,z,Math.atan2(X,Z)):null;
 {const a=X-x,b=Z-z,A=a*a+b*b,B=x*a+z*b,t=(-B+(ic?1:-1)*Math.sqrt(Math.max(0,B*B-A*(c-R2))))/A;if(Math.abs(x+a*t)<1.2)return null}
 const m=g=>Math.hypot(x,z-g*CR)+Math.hypot(X,Z-g*CR)+(ic?0:1.2*Math.abs(Math.atan2(x*g,z*g))*CR*.5)+(ic?1.2*Math.abs(Math.atan2(X*g,Z*g))*CR*.5:0),g=m(1)<=m(-1)?1:-1;
 if(Math.abs(x)<1.25&&Math.abs(z-g*CR)<4.2)return[0,g*(CR+(ic?4.4:-4.4))];if(ic){// arka kapı otağın ardında: önce otağın yanından dolan
  if(g<0&&z>-22.5){const s=x<-2?-1:1;if(Math.abs(x)<7.2||z>-14&&Math.abs(x*(z+18)/(z+CR))<9)return z>-12.5||Math.abs(x)<7.2?[s*8.2,z>-12.5&&Math.abs(x)<6?-12:-21]:[s*8.2,-21]}return[0,g*(CR-2.6)]}
 return halkaD(x,z,0,g*(CR+2.6))<CR+.9?dolan(x,z,g>0?0:Math.PI):[0,g*(CR+2.6)]}
export const WATER=-1.05;
// gezilebilir alan, komşu obalar ve nehrin sığ geçidi
export const SINIR=480,KAMP={karesi:[-412,5],saruhan:[78,418],germiyan:[410,-10],karaman:[174,-398]},GECIT=[-44.3,-14];const KL=Object.values(KAMP);
// Rum ili: batıdaki ikinci ülke. Boğazdan geçilir; köy, gözcü tepesi, büyük ova ve hisar
export const BATI={x:-800,z:60,r:330},OVA2={x:-806,z:66,r:118},HISAR={x:-1034,z:10,h:6,R:30},KOY={x:-628,z:98,r:21},TEPE={x:-694,z:166,r:64};
let eski=1;const yeniYer=(x,z,m)=>KENT.some(k=>{const a=x-k.x,b=z-k.z,q=k.r+m-17;return a*a+b*b<q*q})||x<-480&&(fetY(x,z,m-1)||Math.hypot(x-OVA2.x,z-OVA2.z)<OVA2.r-24+m||Math.hypot(x-HISAR.x-8,z-HISAR.z)<HISAR.R+m+4||Math.hypot(x-KOY.x,z-KOY.z)<KOY.r+m-13||Math.hypot(x-TEPE.x,z-TEPE.z)<16||x<-684&&x>-790&&z>58&&z<176&&(Math.abs((x-TEPE.x)*62+(z-TEPE.z)*-68)/92<20+(TEPE.x-x)*.42));
export const FETY=FET.filter(f=>f.h).map(f=>({k:f.k,x:f.x,z:f.z,h:f.h,y:Math.atan2(OVA2.x-f.x,OVA2.z-f.z)})),fetY=(x,z,r)=>FETY.some(f=>Math.hypot(x-f.x-Math.sin(f.y)*8,z-f.z-Math.cos(f.y)*8)<r);
let duz=0;export const duzle=v=>{duz=v};
export const icerde=(x,z,m=0)=>Math.hypot(x,z)<SINIR+m||Math.hypot(x-BATI.x,z-BATI.z)<BATI.r+m||BOLGE.some(b=>Math.hypot(x-b.x,z-b.z)<b.r+m);
export const sinirla=p=>{if(icerde(p.x,p.z))return 0;let o=null,m=1e9;for(const b of[{x:0,z:0,r:SINIR},BATI,...BOLGE]){const q=Math.hypot(p.x-b.x,p.z-b.z)-b.r;if(q<m){m=q;o=b}}const dx=p.x-o.x,dz=p.z-o.z,q=Math.hypot(dx,dz);p.x=o.x+dx*o.r/q;p.z=o.z+dz*o.r/q;return 1};
export const kampta=(x,z,m)=>!eski&&yeniYer(x,z,m)||KL.some(k=>Math.hypot(x-k[0],z-k[1])<m)||Math.hypot(x-SKALE.x,z-SKALE.z+8)<m+22||TARIH.some(t=>{const a=x-t.x,b=z-t.z,s=Math.sin(t.y),c=Math.cos(t.y),i=a*s+b*c;return Math.hypot(a,b)<t.r+m-18||i>0&&i<t.r+14&&Math.abs(a*c-b*s)<t.r*.75+m-18});
// göller: yolların kıyısında, suyu nehirle aynı düzeyde
export const GOL=[['turna',-121,-31,23],['nilufer',148,-48,23],['gokgol',99,-105,23],['sazli',41,131,23]].map(([k,x,z,r])=>({k,x,z,r}));GOL.push(BGOL);
export const kiyi=(g,a)=>g.r*(1+.12*Math.sin(a*3+g.x)+.07*Math.sin(a*5+g.z));
// geçit: nehir tabanı burada yükselir, su diz boyudur
export const gecitte=(x,z,e=0)=>Math.abs(x-GECIT[0])<11&&Math.abs(z-GECIT[1])<3+e;
// ayağın bastığı yer: zemin ya da derin suda göğüs hizası
// geçici düz zemin (Kuzgun Hisarı'nın avlusu)
let tab=null;export const tabla=o=>tab=o;
export const yer=(x,z)=>{if(duz&&x>300&&z>300&&x<560&&z<560)return 0;const h=Math.max(H(x,z),WATER-1.2);if(tab){const d=Math.hypot(x-tab.x,z-tab.z);if(d<tab.r+4)return lerp(tab.h,h,sm(tab.r,tab.r+4,d))}return h};
// H0: arazinin formülü. H: ekranda çizilen ağın tam yüksekliği; her şey bunun üstüne oturur, havada kalmaz
let agY=null,agN=0;const agF=i=>{const t=i*2/agN-1;return Math.sign(t)*Math.pow(Math.abs(t),1.25)*160},agU=new Map(),ucg=(a,b,c,d,u,v)=>u+v<1?a+(d-a)*u+(b-a)*v:c+(b-c)*(1-u)+(d-c)*(1-v);
const agI=x=>{let i=clamp(Math.floor((Math.sign(x)*Math.pow(Math.abs(x)/160,.8)+1)*agN/2),0,agN-1);while(i>0&&agF(i)>x)i--;while(i<agN-1&&agF(i+1)<=x)i++;return i};
export function H(x,z){if(!agY)return H0(x,z);if(Math.abs(x)<160&&Math.abs(z)<160){const i=agI(x),j=agI(z),a=agF(i),b=agF(j),w=agN+1,k=j*w+i;return ucg(agY[k],agY[k+w],agY[k+w+1],agY[k+1],(x-a)/(agF(i+1)-a),(z-b)/(agF(j+1)-b))}
 const c=agU.get(Math.floor(x/40)*1000+Math.floor(z/40));if(!c||c.n<3)return H0(x,z);const p=(x/40-Math.floor(x/40))*c.n,q=(z/40-Math.floor(z/40))*c.n,i=Math.min(c.n-1,p|0),j=Math.min(c.n-1,q|0),w=c.n+3,k=(i+1)*w+j+1;return ucg(c.h[k],c.h[k+1],c.h[k+w+1],c.h[k+w],p-i,q-j)}
export function H0(x,z){const r=Math.hypot(x,z),road=Math.exp(-((x-6*Math.sin(z/30))**2)/420)*sm(10,40,z);
 const uz=r>100,yd=uz?yolD(x,z):0;let y=(fbm(x/36,z/36)-.5)*13*sm(46,92,r)*(1-road*.85)*(uz?1-.5*sm(100,140,r)*(1-sm(5,45,yd)):1)+(fbm(x/8+3,z/8,2)-.5)*.5*sm(15,46,r);
 const wx=uz?(fbm(x/90+11,z/90,2)-.5)*46:0,wz=uz?(fbm(x/90,z/90+23,2)-.5)*46:0,rg=uz?1-Math.abs(fbm((x+wx)/118+5,(z+wz)/118+2,2)*2-1):0,r2=uz?1-Math.abs(fbm((x+wz)/46+9,(z+wx)/46+4,2)*2-1):0;if(uz)y+=sm(118,262,r)*sm(24,118,yd)*sm(18,85,Math.abs(x-riverX(z)))*(7+Math.pow(rg,2.1)*64+r2*r2*17*(.35+.65*rg)+(fbm(x/24,z/24,2)-.5)*7)*(1-road*.8);
 if(r>80)for(const k of KL){const q=Math.hypot(x-k[0],z-k[1]);if(q<36)y=lerp(y,.1,sm(36,19,q))}
 if(uz)for(const t of DUZ){const q=Math.hypot(x-t.x,z-t.z);if(q<t.r+13)y=lerp(y,t.h,sm(t.r+13,t.r+1,q))}
 if(uz){const q=Math.hypot(x-SKALE.x,z-SKALE.z+8);if(q<78)y=lerp(y,SKALE.h,sm(78,45,q))}
 if(!eski&&x<-430){let q=Math.hypot(x-TEPE.x,z-TEPE.z);if(q<TEPE.r+26)y=lerp(y,2+21*sm(TEPE.r,5,q)+(fbm(x/14,z/14,2)-.5)*1.6,sm(TEPE.r+26,TEPE.r-8,q));q=Math.hypot(x-OVA2.x,z-OVA2.z);if(q<OVA2.r+62&&Math.hypot(x-TEPE.x,z-TEPE.z)>1)y=lerp(y,1.5+(fbm(x/42,z/42,2)-.5)*2.6,sm(OVA2.r+62,OVA2.r,q)*(1-sm(TEPE.r+10,TEPE.r-14,Math.hypot(x-TEPE.x,z-TEPE.z))));q=Math.hypot(x-HISAR.x-8,z-HISAR.z);if(q<92)y=lerp(y,HISAR.h,sm(92,50,q));q=Math.hypot(x-KOY.x,z-KOY.z);if(q<58)y=lerp(y,2.4,sm(58,27,q));for(const f of FETY){q=Math.hypot(x-f.x-Math.sin(f.y)*10,z-f.z-Math.cos(f.y)*10);if(q<44)y=lerp(y,f.h,sm(44,20,q))}}
 if(!eski)for(const k of KENT){const q=Math.hypot(x-k.x,z-k.z);if(q<k.r+34)y=lerp(y,k.h,sm(k.r+34,k.r+2,q))}
 if(y<-.2)y=-.2+(y+.2)*.08; // kuru toprak su düzeyinin altına inmez
 if(uz)for(const g of GOL){const q=Math.hypot(x-g.x,z-g.z);if(q<g.r*1.2+24){const R=kiyi(g,Math.atan2(z-g.z,x-g.x));y=lerp(y,Math.min(y,.1)*.25,sm(R+22,R+3,q));y=lerp(y,-2.7,sm(R+1.5,R-6,q))}}
 const d=Math.abs(x-riverX(z))+(z>735?(z-735)*2:0);y=lerp(y,Math.min(y,.1)*.25,sm(17,7,d));return lerp(y,d<6.4?lerp(-2.5,-1.52,sm(7.5,3.2,Math.abs(z-GECIT[1]))):-2.5,sm(6.4,2.4,d))}
const tl=new T.TextureLoader();
export const tex=(f,srgb=1,rep=1)=>new Promise((a,b)=>tl.load('assets/'+f,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.repeat.setScalar(rep);a(t)},0,b));
export const wind={value:0};
// esinti: x evre, y güç, zw yön | hava: x ıslaklık, y kar örtüsü, z yağan yağmur, w zaman
export const uE={value:new T.Vector4(0,.8,.7,.7)},uHv={value:new T.Vector4(0,0,0,0)};
// güz: yeşil olan ne varsa yer yer sararır
export const uGz={value:0};
export const GZF=`if(uGz>.01){float gv=(diffuseColor.g-max(diffuseColor.r*.9,diffuseColor.b))/(diffuseColor.g+.015),gn=hvn(gp*.11),gl=dot(diffuseColor.rgb,vec3(.3,.6,.1)),ga=smoothstep(.0,.2,gv)*smoothstep(gn*.55,gn*.55+.4,uGz)*.86;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(1.62,.86,.26),vec3(1.45,1.12,.42),hvn(gp*.23+9.))*gl,ga);}`;
const HVF=`uniform float uGz;uniform vec4 uHv;
float hvh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float hvn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hvh(i),hvh(i+vec2(1,0)),f.x),mix(hvh(i+vec2(0,1)),hvh(i+vec2(1,1)),f.x),f.y);}
vec2 hvs(vec2 q){vec2 r=vec2(0.);for(int k=0;k<2;k++){vec2 p=q*(1.6+float(k)*.9)+float(k)*7.3,i=floor(p);float h=hvh(i),t=fract(uHv.w*(1.1+h*.5)+h*9.);vec2 c=fract(p)-.5-(vec2(hvh(i+3.),hvh(i+8.))-.5)*.4;float l=length(c),g=l-t*.45;r+=c/max(l,.02)*sin(g*46.)*exp(-g*g*260.)*(1.-t);}return r;}`;
// her yüzeyde ortak: ıslanınca koyulaşıp parlar, yukarı bakan yerde kar tutar
export const havaEk=(s,ek='')=>{s.uniforms.uHv=uHv;s.uniforms.uGz=uGz;const kk=s.skinning?'.55':'1.';s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+HVF).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
#ifndef USE_SKINNING
{vec2 gp=(cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz).xz;${GZF}}
#endif
if(uHv.x+uHv.y>.004){vec3 hp=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz,hn=normalize((vec4(normal,0.)*viewMatrix).xyz);
 float hu=uHv.x*(.6+.4*clamp(hn.y,0.,1.));diffuseColor.rgb*=1.-.34*hu;
 #ifndef USE_ALPHATEST
 roughnessFactor=mix(roughnessFactor,max(.3,roughnessFactor*.74),hu);
 #endif
 ${ek}
 if(uHv.y>.004){float hz=hvn(hp.xz*1.1+hp.y*.7)*.6+hvn(hp.xz*4.7+hp.y*2.)*.4,ha=hn.y*.78+hz*.34*${kk},ht=mix(1.14,.50,uHv.y*${kk}),hs=smoothstep(ht,ht+.13,ha);
 float yl=1.;
 #ifdef USE_ALPHATEST
 hs*=.70;yl=.34+.80*smoothstep(.0,.16,dot(diffuseColor.rgb,vec3(.3,.6,.1)));
 #endif
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.40,.47,.60),vec3(.66,.70,.77),smoothstep(.25,.75,hvn(hp.xz*.33)*.55+hz*.45))*yl,hs);roughnessFactor=mix(roughnessFactor,.82,hs);metalnessFactor*=1.-hs;}}`)};
{const f=function(s){if(this.isMeshStandardMaterial)havaEk(s)};f.toString=()=>'hava';T.Material.prototype.onBeforeCompile=f}
const EGF=`uniform vec4 uE;vec2 esn(float g,float k,vec2 ip){float ds=dot(ip,uE.zw),on=.5+.5*sin(ds*.24-uE.x*1.15+sin(ip.x*.07+ip.y*.05)*2.),a=uE.y;return uE.zw*g*k*a*(a*.62*(.25+on)+(.45+.4*on)*sin(uE.x*1.7+ip.x*.35+ip.y*.2))+vec2(-uE.w,uE.z)*g*k*a*.45*cos(uE.x*1.4+ip.y*.4);}`;
export const sagan=(m,h,k)=>{m.onBeforeCompile=s=>{havaEk(s);soluk(s);s.uniforms.uE=uE;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+EGF).replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
{float g=pow(max(0.,position.y)/${h.toFixed(2)},1.6);transformed.xz+=esn(g,${k.toFixed(3)},instanceMatrix[3].xz);}
#endif`)};m.customProgramCacheKey=()=>'eg'+h+k;return m};
export const EGIL=EGF;
// çadır kumaşı: rüzgâr alan yüz içeri çöker, üstünde dalga yürür
export const kumas=(m,on=0)=>{m.onBeforeCompile=s=>{havaEk(s);s.uniforms.uE=uE;s.uniforms.uIc=uIc;s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uIc*vec3(1.,.52,.20);');s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 uE;').replace('#include <begin_vertex>',`#include <begin_vertex>
{vec3 kp=(modelMatrix*vec4(position,1.)).xyz,kn=normalize(mat3(modelMatrix)*objectNormal);float ru=dot(kn.xz,uE.zw),g=max(0.,uE.y-.45)*smoothstep(.12,.8,position.y),bo=.5+.5*sin(dot(kp.xz,uE.zw)*.24-uE.x*1.15);
 float f1=dot(kp.xz,uE.zw)*3.1+kp.y*2.3-uE.x*5.2,f2=kp.x*4.7+kp.z*4.1-kp.y*1.7-uE.x*8.3,q=g*(.45+.75*bo);transformed+=objectNormal*q*(${on.toFixed(3)}-.040*max(0.,-ru)-.022+.020*sin(f1)+.010*sin(f2));
 vNormal=normalize(vNormal+(viewMatrix*vec4(vec3(uE.z,.7,uE.w)*cos(f1)*-.17*q+vec3(1.,-.35,.87)*cos(f2)*-.10*q,0.)).xyz);}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uIc;')};m.customProgramCacheKey=()=>'kumas'+on;return m};
export const uIc={value:0};
// ---- orman patikaları: obanın arkasından pınara, oradan doğu ve batı yamacına
export const PINAR=[-4,-54];
const yol=[[[4.6,-5],[7,-9.5],[8,-15],[7.4,-21],[4.6,-27],[1.2,-31.5],[0,-36],[0,-40],[-.6,-44],[-2,-48],[-3.6,-51.5]],[[.2,-41],[8,-44],[19,-44],[31,-38],[40,-27],[44,-13],[44,1],[41,14],[34,27],[23,38],[12,43.5],[4,44]],[[-.3,-41.5],[-9,-44],[-20,-41.5],[-30,-34.5],[-36.8,-26],[-38.6,-17],[-39.6,-7],[-40.4,4],[-39.5,14]],
 [[-36.8,-26],[-38.4,-17.2],[-44.3,-14],[-55,-14],[-75,-10],[-120,6],[-165,-8],[-215,-34],[-262,-20],[-310,14],[-360,20],[-401,6]],
 [[44,-5],[47,-13],[54,-17],[70,-12],[110,-20],[158,-2],[205,28],[250,30],[300,0],[345,-22],[399,-11]],
 [[13,-44.5],[25,-50],[27,-64],[38,-92],[70,-130],[84,-175],[66,-225],[88,-275],[136,-315],[160,-352],[171,-387]],
 [[0,38.5],[2.6,43.5],[6,52],[4.3,70],[.9,90],[-1.5,106],[8,150],[34,200],[46,250],[30,305],[44,355],[74,407]],
 [[-352,20],[-372,30],[-398,50],[-438,62],[-500,42],[-560,26],[-618,56],[-690,80],[-745,74],[-806,66],[-868,48],[-925,24],[-975,13],[-1001,10]],...YOL2];
export const ROTA={karesi:3,germiyan:4,karaman:5,saruhan:6};
export const PATIKA=yol.map((l,i)=>{const c=new T.CatmullRomCurve3(l.map(p=>V(p[0],0,p[1])));c.arcLengthDivisions=900;return c.getSpacedPoints(i<3?Math.round(l.length*9):Math.round(c.getLength()/1.2)).map(p=>[p.x,p.z])});
// yola uzaklık: 10 m karelere önceden yazılır, arası yumuşatılır
export const RUMY=(()=>{const a=PATIKA[3],b=PATIKA[7];let i=0;for(let j=0,m=1e9;j<a.length;j++){const q=Math.hypot(a[j][0]-b[0][0],a[j][1]-b[0][1]);if(q<m){m=q;i=j}}return[...a.slice(0,i),...b]})();
const DN=165,DY=820,DF=new Float32Array(DN*DN);{const L=[...KL];for(const l of PATIKA.slice(0,7))for(let i=0;i<l.length;i+=5)L.push(l[i]);for(let i=0;i<DN;i++)for(let j=0;j<DN;j++){const x=i*10-DY,z=j*10-DY;let m=1e9;for(const p of L){const a=p[0]-x,b=p[1]-z,q=a*a+b*b;if(q<m)m=q}DF[i*DN+j]=Math.sqrt(m)}}
// batı yolu ayrı bir karede
const WX=-1480,WZ=-480,WN=116,WM=112,WF=new Float32Array(WN*WM);{const l=PATIKA[7];for(let i=0;i<WN;i++)for(let j=0;j<WM;j++){let m=1e9;for(let k=0;k<l.length;k+=4){const a=l[k][0]-WX-i*10,b=l[k][1]-WZ-j*10,q=a*a+b*b;if(q<m)m=q}WF[i*WM+j]=Math.sqrt(m)}}
// yeni yollar 15 m karelerde
const NX=-1200,NZ=-1290,NN=170,NM=172,NF=new Float32Array(NN*NM).fill(1e3);{const L=[];for(const l of PATIKA.slice(8))for(let i=0;i<l.length;i+=7)L.push(l[i]);for(const k of KENT)L.push([k.x,k.z]);for(let i=0;i<NN;i++)for(let j=0;j<NM;j++){let m=1e9;const x=NX+i*15,z=NZ+j*15;for(const p of L){const a=p[0]-x,b=p[1]-z,q=a*a+b*b;if(q<m)m=q}NF[i*NM+j]=Math.sqrt(m)}}
const yolY=(x,z)=>{const a=(x-NX)/15,b=(z-NZ)/15,i=a|0,j=b|0;if(a<0||b<0||i>NN-2||j>NM-2)return 1e3;const u=a-i,v=b-j,k=i*NM+j;return lerp(lerp(NF[k],NF[k+NM],u),lerp(NF[k+1],NF[k+NM+1],u),v)};
export const yolD=(x,z)=>eski?yolE0(x,z):Math.min(yolE0(x,z),yolY(x,z));
const yolE0=(x,z)=>{const d=x<-820&&!eski?1e3:yolD0(x,z);if(eski||x>-330)return d;const a=clamp((x-WX)/10,0,WN-1.01),b=clamp((z-WZ)/10,0,WM-1.01),i=a|0,j=b|0,u=a-i,v=b-j,k=i*WM+j;return Math.min(d,lerp(lerp(WF[k],WF[k+WM],u),lerp(WF[k+1],WF[k+WM+1],u),v))};
export const eskiYer=v=>{eski=v};
const yolD0=(x,z)=>{const a=clamp((x+DY)/10,0,DN-1.01),b=clamp((z+DY)/10,0,DN-1.01),i=a|0,j=b|0,u=a-i,v=b-j,k=i*DN+j;return lerp(lerp(DF[k],DF[k+DN],u),lerp(DF[k+1],DF[k+DN+1],u),v)};
// yol boyundaki tarihî yerler: [tür, yol, yolun neresinde, yoldan uzaklık, yarıçap]
const DUZ=[];export const TARIH=[['cesme','saruhan',.36,6,4],['han','saruhan',.64,17,11],['kumbet','karesi',.38,11,5],['kule','karesi',.7,-13,6],['balbal','germiyan',.42,-10,6.5],['sutun','germiyan',.72,12,7],['yazit','karaman',.4,-7,4],['cenk','karaman',.7,10,7]].map(([k,y,t,o,R])=>{const L=PATIKA[ROTA[y]],i=L.length*t|0,a=L[i-3],b=L[i+3],d=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/d*o,nz=(b[0]-a[0])/d*o,x=L[i][0]+nx,z=L[i][1]+nz;return{k,x,z,r:R,y:Math.atan2(-nx,-nz),h:H0(x,z)}});DUZ.push(...TARIH);eski=0;
const PG=new Map(),pg=v=>Math.round(v/4);for(const l of PATIKA)for(const p of l){if(PATIKA.indexOf(l)>6)p[2]=1;const k=pg(p[0])+','+pg(p[1]);PG.has(k)?PG.get(k).push(p):PG.set(k,[p])}
export const pdist=(x,z)=>{let m=9;const i=pg(x),j=pg(z);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const p of PG.get((i+a)+','+(j+b))||[]){if(eski&&p[2])continue;const d=Math.hypot(p[0]-x,p[1]-z);if(d<m)m=d}return m};
// ---- zemin
const F4=1024,A4=800,uF4={value:new T.Vector2(1e5,1e5)};const FS=1536,FA=320,FB=1000,FC=940,FCX=-900,FCZ=50;const MS=512,MA=100; // yol/toprak maskesi: 100x100 m
import KY from './kaya.json';export const uzL=[];
// zemin ve çim aynı yeşili paylaşır
const YESIL='vec3 yesil(vec2 q){float a=nz(q*.031),b=nz(q*.17+7.),c=nz(q*.0085+3.);vec3 k=mix(vec3(.060,.118,.022),vec3(.150,.215,.045),a*.6+b*.4);return mix(k,vec3(.185,.225,.060),smoothstep(.55,.95,c*.6+b*.4)*.45);}';
export function makeGround(scene,X,mob){
 const N=mob?200:240,g=new T.PlaneGeometry(2,2,N,N);g.rotateX(-Math.PI/2);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const f=t=>Math.sign(t)*Math.pow(Math.abs(t),1.25)*160;const x=f(p.getX(i)),z=f(p.getZ(i));p.setXYZ(i,x,H0(x,z),z)}g.computeVertexNormals();{const Y=new Float32Array(p.count);for(let i=0;i<p.count;i++)Y[i]=p.getY(i);agN=N;agY=Y}
 const cv=document.createElement('canvas');cv.width=cv.height=MS;const c=cv.getContext('2d',{willReadFrequently:true});c.fillStyle='#000';c.fillRect(0,0,MS,MS);const mask=new T.CanvasTexture(cv);
 const fc=document.createElement('canvas');fc.width=fc.height=FS;const fx=fc.getContext('2d');fx.fillStyle='#000';fx.fillRect(0,0,FS,FS);const orm=new T.CanvasTexture(fc);const fc2=document.createElement('canvas');fc2.width=fc2.height=FS;const fx2=fc2.getContext('2d',{willReadFrequently:true});fx2.fillStyle='#000';fx2.fillRect(0,0,FS,FS);const orm2=new T.CanvasTexture(fc2);orm2.anisotropy=4;const fc3=document.createElement('canvas');fc3.width=fc3.height=FS;const fx3=fc3.getContext('2d',{willReadFrequently:true});fx3.fillStyle='#000';fx3.fillRect(0,0,FS,FS);const orm3=new T.CanvasTexture(fc3);orm3.anisotropy=4;const fc4=document.createElement('canvas');fc4.width=fc4.height=F4;const fx4=fc4.getContext('2d',{willReadFrequently:true});fx4.fillStyle='#000';fx4.fillRect(0,0,F4,F4);const orm4=new T.CanvasTexture(fc4);orm4.anisotropy=4;
 const m=new T.MeshStandardMaterial({roughness:.96});
 m.onBeforeCompile=s=>{havaEk(s,`{float su=smoothstep(.50,.66,hvn(q*.37+3.)*.62+hvn(q*.9)*.38-.10+.24*max(md,pt))*smoothstep(.955,.99,wN.y)*smoothstep(.35,.9,uHv.x)*(1.-uHv.y);diffuseColor.rgb*=mix(1.,.40,su);roughnessFactor=mix(roughnessFactor,.045,su*su*su);vec3 yk=vec3(0.,1.,0.);if(uHv.z>.02&&uzm<26.){vec2 h=hvs(q)*uHv.z*(1.-uzm/26.);yk=normalize(vec3(h.x*.55,1.,h.y*.55));}normal=normalize(mix(normal,normalize((viewMatrix*vec4(yk,0.)).xyz),smoothstep(0.,.3,su)));}`);Object.assign(s.uniforms,{tA:{value:X.cim},tB:{value:X.cim2},tD:{value:X.toprak},tR:{value:X.dag},nA:{value:X.cimN},nR:{value:X.kayaN},tM:{value:mask},tZ:{value:X.ayr},tF:{value:orm},tF2:{value:orm2},tF3:{value:orm3},tF4:{value:orm4},uF4});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;varying vec3 wN;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=position;wN=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 wP;varying vec3 wN;uniform sampler2D tA,tB,tD,tR,nA,nR,tM,tZ,tF,tF2,tF3,tF4;uniform vec2 uF4;vec3 gN;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
${YESIL}`)
  .replace('#include <map_fragment>',`vec2 q=wP.xz;float yk=1.-smoothstep(9.,30.,length(vViewPosition));vec2 zq=q*.46+.05*vec2(sin(q.y*.31),cos(q.x*.27)),zx=dFdx(zq),zy0=dFdy(zq);vec3 zy=vec3(.5);if(yk>.01)zy=mix(zy,textureGrad(tZ,zq,zx,zy0).rgb,yk);float n1=nz(q*.045),n2=nz(q*.21+7.),n3=nz(q*1.3);
 vec3 a=texture2D(tA,q*.17).rgb,a2=texture2D(tA,q.yx*.053).rgb,b=texture2D(tB,q*.045).rgb;
 vec3 gr=mix(a,a*a2*2.6,.55); {vec3 ye=yesil(q);float l1=dot(gr,vec3(.3,.6,.1)),l2=dot(texture2D(tA,q*.021).rgb,vec3(.3,.6,.1)),l3=dot(b,vec3(.3,.6,.1));gr=mix(ye*(.35+l1*3.4),gr*vec3(.80,1.0,.55),.22)*(.72+l2*1.6)*(.8+l3*1.0);}
 vec3 d=texture2D(tD,q*.21).rgb*vec3(.445,.42,.34);{float ta=smoothstep(.56,.76,zy.g);d*=1.+(zy.g-.5)*2.1;d=mix(d,vec3(dot(d,vec3(.3,.6,.1)))*vec3(1.12,1.08,1.),ta*.8);d*=.80+.28*n2;}gr*=1.+(zy.r-.5)*1.75;
 float md=0.;vec2 mu=q/${MA}.+.5;if(mu.x>0.&&mu.x<1.&&mu.y>0.&&mu.y<1.)md=texture2D(tM,vec2(mu.x,1.-mu.y)).r;
 float road=exp(-pow((q.x-6.*sin(q.y/30.))/2.6,2.))*smoothstep(38.,50.,q.y)*(1.-smoothstep(84.,104.,q.y));md=max(md,road*.95);
 {float ke=step(.02,md);md+=((n3-.5)*.45+(n2-.5)*.25+((nz(q*3.7+11.)-.5)*.55+(zy.g-.5)-(zy.r-.5)*1.6)*yk)*ke;md=smoothstep(mix(.28,.40,yk),mix(.72,.60,yk),md);}float kn=md*(1.-md)*4.;
 vec2 fu=q/${FA.toFixed(1)}+.5;vec3 fo=vec3(0.);if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.)fo=texture2D(tF,vec2(fu.x,1.-fu.y)).rgb;else{vec2 fv=q/${FB.toFixed(1)}+.5;fo.g=.55*smoothstep(.35,.6,n1);if(fv.x>0.&&fv.x<1.&&fv.y>0.&&fv.y<1.)fo=texture2D(tF2,vec2(fv.x,1.-fv.y)).rgb;else{vec2 fw=(q-vec2(${FCX.toFixed(1)},${FCZ.toFixed(1)}))/${FC.toFixed(1)}+.5;if(fw.x>0.&&fw.x<1.&&fw.y>0.&&fw.y<1.)fo=texture2D(tF3,vec2(fw.x,1.-fw.y)).rgb;else{fw=(q-uF4)/${A4.toFixed(1)}+.5;if(fw.x>0.&&fw.x<1.&&fw.y>0.&&fw.y<1.)fo=texture2D(tF4,vec2(fw.x,1.-fw.y)).rgb;}}}
 float pt=smoothstep(.25,.65,fo.r+(n3-.5)*.5*step(.03,fo.r));float lit=smoothstep(.06,.5,fo.g+(n2-.5)*.35*step(.03,fo.g));
 vec3 dk=texture2D(tD,q*.34).rgb*(1.+(mix(zy.g,zy.b,.5)-.5)*1.7);vec3 ot=dk*vec3(.40,.35,.21)*(.75+.5*n3);ot=mix(ot,a*vec3(.55,.70,.34),smoothstep(.36,.66,n2*.6+n1*.45)*.85);
 vec3 aw=pow(abs(wN),vec3(4.));aw/=aw.x+aw.y+aw.z;vec3 rk=(texture2D(tR,wP.zy*.052).rgb*aw.x+texture2D(tR,q*.052).rgb*aw.y+texture2D(tR,wP.xy*.052).rgb*aw.z);rk=mix(rk,(texture2D(tR,wP.zy*.013+.3).rgb*aw.x+texture2D(tR,q*.013+.3).rgb*aw.y+texture2D(tR,wP.xy*.013+.3).rgb*aw.z),.45);{float gl=dot(rk,vec3(.3,.6,.1)),ye=smoothstep(.0,.05,rk.g-max(rk.b,rk.r*.93));rk=mix(vec3(gl)*vec3(1.75,1.76,1.74),yesil(q)*(.35+gl*6.),clamp(ye+.18,0.,1.));}
 float sl=smoothstep(.68,.50,wN.y+(n2-.5)*.20+(n3-.5)*.06);float bank=smoothstep(-.62,-1.08,wP.y+(n2-.5)*.24);
 float uzm=length(vViewPosition);float hi=smoothstep(44.,74.,wP.y+(n1-.5)*30.+(1.-wN.y)*30.);float sn=smoothstep(66.,82.,wP.y+(n2-.5)*14.)*smoothstep(.5,.8,wN.y);
 {float kt=nz(q*.30)*.55+nz(q*.13+5.)*.45,ms=smoothstep(.40,.62,nz(q*.013+40.)*.65+nz(q*.05)*.35)*smoothstep(7.,16.,wP.y)*(1.-smoothstep(50.,66.,wP.y))*smoothstep(.62,.78,wN.y)*smoothstep(55.,120.,uzm);gr=mix(gr,mix(vec3(.030,.062,.018),vec3(.085,.135,.035),smoothstep(.3,.75,kt)),ms*.85);}
 float fl=fo.b*(1.-lit)*(1.-pt)*(1.-md),uzk=length(vViewPosition);if(fl>.02){vec2 fq=q*2.6,fi=floor(fq);float fr=h2(fi),fz=nz(q*.09+31.);vec2 fk=fract(fq)-.5-(vec2(h2(fi+3.1),h2(fi+9.7))-.5)*.55;
  vec3 fc=fz<.34?vec3(.62,.05,.03):fz<.52?vec3(.72,.70,.62):fz<.7?vec3(.74,.50,.04):vec3(.34,.17,.50);fc=mix(fc,vec3(.72,.70,.60),step(.82,fr));
  float ds=smoothstep(.21,.10,length(fk))*step(.42,fr);ds=mix(ds,.05,smoothstep(18.,46.,uzk))*smoothstep(9.,24.,uzk);gr=mix(gr,gr*vec3(.86,1.10,.72),fl*.8);gr=mix(gr,fc,min(1.,fl*1.7)*ds*.75);}
 gr=mix(gr,gr*vec3(1.02,1.0,.78),hi);vec3 col=mix(gr,ot,lit*.92);col=mix(col,dk*vec3(.70,.55,.40)*(.85+.3*n3),pt);col=mix(col,d,md);col*=1.-.20*kn;col*=1.-.46*lit*(1.-pt*.7);col=mix(col,d*.8,bank);col=mix(col,mix(rk,gr,.10),max(sl,hi*.7)*.95);col=mix(col,vec3(.86,.9,.96),sn);
 vec3 t1=texture2D(nA,q*.17).xyz*2.-1.,t2=texture2D(nR,vec2(q.x+q.y,wP.y*1.2)*.09).xyz*2.-1.;vec2 t=mix(t1.xy*.9,t2.xy*1.5,max(sl,hi*.5))*(1.-sn*.8)*mix(1.,1.5,smoothstep(20.,90.,length(vViewPosition)));
 vec2 zn=vec2(0.);if(yk>.01){float to=max(md,max(pt,lit*.7)),e=.0022;vec3 za=textureGrad(tZ,zq+vec2(e,0.),zx,zy0).rgb,zb=textureGrad(tZ,zq+vec2(0.,e),zx,zy0).rgb;zn=vec2(mix(zy.r-mix(.5,za.r,yk),zy.g-mix(.5,za.g,yk),to),mix(zy.r-mix(.5,zb.r,yk),zy.g-mix(.5,zb.g,yk),to))*yk*mix(1.3,2.1,to)*(1.-max(sl,sn));}
 gN=normalize(wN+vec3(t.x,0.,-t.y)*smoothstep(260.,20.,length(vViewPosition))+vec3(zn.x,0.,zn.y));diffuseColor.rgb=col;`)
  .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')};
 const me=new T.Mesh(g,m);me.receiveShadow=true;me.frustumCulled=false;scene.add(me);
 // uzak arazi: 160 m karelik parçalar; yol ve nehir boyu sık, dağlar seyrek ağ
 const nv=V(),PR=new Map(),AB=[],parca=function*(a,b){const P=[],Nn=[],I=[],yeni=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(AB.length)yield;const x0=a*160+i*40,z0=b*160+j*40,cx=x0+20,cz=z0+20,rr0=Math.min(Math.hypot(cx,cz),Math.hypot(cx-BATI.x,cz-BATI.z)+170,...AB.map(q=>Math.hypot(cx-q.x,cz-q.z)+(540-q.r-25))),n=rr0<540&&(yolD(cx,cz)<62||Math.abs(cx-riverX(cz))<44||GOL.some(g=>Math.hypot(cx-g.x,cz-g.z)<62))?16:rr0>640?2:yolD(cx,cz)<200?8:5,s=40/n,w=n+3,h=new Float32Array(w*w);for(let u=0;u<w;u++)for(let v=0;v<w;v++)h[u*w+v]=H0(x0+(u-1)*s,z0+(v-1)*s);yeni.push([Math.floor(cx/40)*1000+Math.floor(cz/40),{n,h}]);
   const o=P.length/3,q=n+1,nok=(u,v,al)=>{const k=(u+1)*w+v+1;P.push(x0+u*s,h[k]-al,z0+v*s);nv.set(h[k-w]-h[k+w],2*s,h[k-1]-h[k+1]).normalize();Nn.push(nv.x,nv.y,nv.z)};for(let u=0;u<q;u++)for(let v=0;v<q;v++)nok(u,v,0);for(let u=0;u<n;u++)for(let v=0;v<n;v++){const k=o+u*q+v;I.push(k,k+1,k+q,k+q,k+1,k+q+1)}
   for(let e=0;e<4;e++){const k=P.length/3;for(let t=0;t<q;t++){const u=e===0?0:e===1?n:t,v=e===2?0:e===3?n:t;nok(u,v,0);nok(u,v,5);if(t){const m=k+t*2;e===0||e===3?I.push(m-2,m-1,m,m,m-1,m+1):I.push(m-2,m,m-1,m,m+1,m-1)}}}}
  const t=new T.BufferGeometry();t.setAttribute('position',new T.Float32BufferAttribute(P,3));t.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));t.setIndex(I);const x=new T.Mesh(t,m);x.receiveShadow=true;sokP(a,b);for(const[k,v]of yeni)agU.set(k,v);scene.add(x);uzL.push(x);x.userData.m=[a*160+80,b*160+80];PR.set(a+','+b,x)},
 sokP=(a,b,sil)=>{const x=PR.get(a+','+b);if(x){scene.remove(x);x.geometry.dispose();uzL.splice(uzL.indexOf(x),1);PR.delete(a+','+b)}if(sil)for(let i=0;i<4;i++)for(let j=0;j<4;j++)agU.delete((a*4+i)*1000+b*4+j)},ilkP=(a,b)=>a>=-9&&a<5&&b>=-5&&b<5&&!(a<-5&&(b<-3||b>3)),orta=(a,b)=>a>=-1&&a<1&&b>=-1&&b<1;
 for(let a=-9;a<5;a++)for(let b=-5;b<5;b++)if(ilkP(a,b)&&!orta(a,b))for(const _ of parca(a,b));
 // yeni diyarın toprağı yaklaşınca parça parça kurulur, uzaklaşınca kaldırılır
 const cev=(q,f)=>{for(let a=-9;a<9;a++)for(let b=-9;b<9;b++)if(!orta(a,b)&&Math.hypot(a*160+80-q.x,b*160+80-q.z)<q.r+230)f(a,b)},bolgeKur=function*(q){AB.push(q);const L=[];cev(q,(a,b)=>L.push([a,b]));L.sort((s,t)=>Math.hypot(s[0]*160+80-bolgeKur.x,s[1]*160+80-bolgeKur.z)-Math.hypot(t[0]*160+80-bolgeKur.x,t[1]*160+80-bolgeKur.z));for(const[a,b]of L)yield*parca(a,b)},
 bolgeSil=function*(q){const i=AB.indexOf(q);if(i>=0)AB.splice(i,1);const L=[];cev(q,(a,b)=>L.push([a,b]));for(const[a,b]of L){if(ilkP(a,b)||AB.some(o=>Math.hypot(a*160+80-o.x,b*160+80-o.z)<o.r+230))yield*parca(a,b);else sokP(a,b,1);yield}};
 const U=v=>(v/MA+.5)*MS;let data=null;
 const dab=(x,z,r,a=1)=>{const gr=c.createRadialGradient(U(x),U(z),0,U(x),U(z),r/MA*MS);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.6,`rgba(255,255,255,${a*.75})`);gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.beginPath();c.arc(U(x),U(z),r/MA*MS,0,7);c.fill();data=null;mask.needsUpdate=true};
 const path=(ax,az,bx,bz,w=1.3)=>{const L=Math.hypot(bx-ax,bz-az);if(L<.6)return;const n=Math.ceil(L/.7),k=(hs(ax+bx,az+bz)-.5)*L*.22;for(let i=0;i<=n;i++){const t=i/n,o=Math.sin(t*Math.PI)*k;dab(lerp(ax,bx,t)+o*(bz-az)/L,lerp(az,bz,t)-o*(bx-ax)/L,w*(.85+.4*hs(i,ax)),.5)}};
 const at=(x,z)=>{if(!data)data=c.getImageData(0,0,MS,MS).data;const i=U(x)|0,j=U(z)|0;return i<0||j<0||i>=MS||j>=MS?0:data[(j*MS+i)*4]/255};
 let fd=null,fd2=null,fd3=null;const sp=c=>{const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${c},1)`);q.addColorStop(.55,`rgba(${c},.7)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return k},yes=sp('0,255,0'),kir=sp('255,0,0'),mav=sp('0,0,255');
 const orman=pl=>{for(const[g,A,uz,CX,CZ]of[[fx,FA,0,0,0],[fx2,FB,1,0,0],[fx3,FC,1,FCX,FCZ]]){const L=A/2-2,nok=(x,z,r,c,a)=>{x-=CX;z-=CZ;if(Math.abs(x)>L||Math.abs(z)>L)return;const q=r/A*FS;g.globalAlpha=a;g.drawImage(c,(x/A+.5)*FS-q,(z/A+.5)*FS-q,2*q,2*q)};g.globalCompositeOperation='lighter';for(const p of pl)nok(p.x,p.z,3.9*p.s*(uz?1.15:1),yes,.52);PATIKA.forEach((l,k)=>l.forEach((p,i)=>nok(p[0]+(hs(i,3)-.5)*.35,p[1]+(hs(i,7)-.5)*.35,uz?2.5+.4*hs(i,1):(k>2?1.6:1.25)+.35*hs(i,1),kir,.5)));nok(PINAR[0],PINAR[1],5.2,kir,.55);for(const k of KL){nok(k[0],k[1],15,kir,.6);nok(k[0],k[1],9,kir,.5)}for(const t of TARIH)nok(t.x,t.z,t.r*.95,kir,.62);for(const k of KENT)if(k.x<-430){nok(k.x,k.z,k.r*1.05,kir,.55);nok(k.x,k.z,k.r*.6,kir,.4)}nok(HISAR.x,HISAR.z,32,kir,.55);nok(HISAR.x,HISAR.z,18,kir,.5);nok(KOY.x,KOY.z,16,kir,.6);nok(KOY.x,KOY.z,9,kir,.5);nok(SKALE.x,SKALE.z,24,kir,.6);nok(SKALE.x,SKALE.z,14,kir,.5);for(let i=0;i<9;i++)nok(SKALE.x+Math.sin(i)*.6,SKALE.z-27-i*2.6,2.6,kir,.5);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // çiçek tarlaları: ormanın dışındaki açıklıklara mavi kanala yazılır
  fd=fx.getImageData(0,0,FS,FS).data;fd2=fx2.getImageData(0,0,FS,FS).data;fd3=fx3.getImageData(0,0,FS,FS).data;const T0=[];for(let i=-80;i<0;i++)for(let j=-42;j<43;j++){const x=-492+i*8.2+hs(i,j)*6,z=60+j*8.2+hs(j,i+7)*6;if(!icerde(x,z,4)||Math.hypot(x,z)<487||fbm(x/44+31,z/44+5,2)<.45||yolD(x,z)>100&&Math.hypot(x-OVA2.x,z-OVA2.z)>140||pdist(x,z)<2.6||Math.hypot(x-HISAR.x,z-HISAR.z)<40||Math.hypot(x-KOY.x,z-KOY.z)<24||fetY(x,z,19)||kat(x,z,1)>.42)continue;const h=H0(x,z);if(h<-.4||h>24)continue;T0.push([x,z,3.5+hs(i+3,j)*4.5])}for(let i=-60;i<60;i++)for(let j=-60;j<60;j++){const x=i*8.2+hs(i,j)*6,z=j*8.2+hs(j,i+7)*6,q=Math.hypot(x,z);if(q<27||q>485||fbm(x/44+31,z/44+5,2)<.47||yolD(x,z)>80&&q>150||pdist(x,z)<2.6||kampta(x,z,19)||kat(x,z,1)>.42)continue;const h=H0(x,z);if(h<-.4||h>20)continue;T0.push([x,z,3.5+hs(i+3,j)*4.5])}
  for(const[g,A,CX,CZ]of[[fx,FA,0,0],[fx2,FB,0,0],[fx3,FC,FCX,FCZ]]){g.globalCompositeOperation='lighter';g.globalAlpha=.6;for(const[x0,z0,r]of T0){const x=x0-CX,z=z0-CZ;if(Math.abs(x)>A/2-9||Math.abs(z)>A/2-9)continue;const q=r/A*FS;g.drawImage(mav,(x/A+.5)*FS-q,(z/A+.5)*FS-q,2*q,2*q)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}orm.needsUpdate=orm2.needsUpdate=orm3.needsUpdate=true;fd3=fx3.getImageData(0,0,FS,FS).data;fd=fx.getImageData(0,0,FS,FS).data;fd2=fx2.getImageData(0,0,FS,FS).data};
 // etkin diyarın yol, orman ve çiçek boyası
 let fd4=null;const boya4=function*(q,pl){fx4.globalAlpha=1;fx4.globalCompositeOperation='source-over';fx4.fillStyle='#000';fx4.fillRect(0,0,F4,F4);fx4.globalCompositeOperation='lighter';const L=A4/2-2,nok=(x,z,r,c,a)=>{x-=q.x;z-=q.z;if(Math.abs(x)>L||Math.abs(z)>L)return;const w=r/A4*F4;fx4.globalAlpha=a;fx4.drawImage(c,(x/A4+.5)*F4-w,(z/A4+.5)*F4-w,2*w,2*w)};
  for(const p of pl)nok(p.x,p.z,4.5*p.s,yes,.52);yield;for(const l of PATIKA.slice(8))l.forEach((p,i)=>nok(p[0],p[1],2.7+.4*hs(i,1),kir,.5));for(const k of KENT){nok(k.x,k.z,k.r*1.05,kir,.55);nok(k.x,k.z,k.r*.6,kir,.4)}
  yield;const f0=fx4.getImageData(0,0,F4,F4).data,k0=(x,z)=>{const i=((x-q.x)/A4+.5)*F4|0,j=((z-q.z)/A4+.5)*F4|0;return i<0||j<0||i>=F4||j>=F4?0:f0[(j*F4+i)*4+1]/255};for(let i=-48;i<48;i++){yield;for(let j=-48;j<48;j++){const x=q.x+i*8.2+hs(i,j)*6,z=q.z+j*8.2+hs(j,i+7)*6;if(fbm(x/44+31,z/44+5,2)<.45||pdist(x,z)<2.6||yeniYer(x,z,17)||k0(x,z)>.42)continue;const h=H0(x,z);if(h<-.4||h>24)continue;nok(x,z,3.5+hs(i+3,j)*4.5,mav,.6)}}
  yield;fx4.globalAlpha=1;fd4=fx4.getImageData(0,0,F4,F4).data;uF4.value.set(q.x,q.z);orm4.needsUpdate=true};
 const kat=(x,z,c)=>{if(!fd)return 0;if(fd4&&(x>500||Math.abs(z)>500||x<=-499&&z<-420)){const i=((x-uF4.value.x)/A4+.5)*F4|0,j=((z-uF4.value.y)/A4+.5)*F4|0;return i<0||j<0||i>=F4||j>=F4?0:fd4[(j*F4+i)*4+c]/255}if(x<=-499){if(!fd3)return 0;const i=((x-FCX)/FC+.5)*FS|0,j=((z-FCZ)/FC+.5)*FS|0;return i<0||j<0||i>=FS||j>=FS?0:fd3[(j*FS+i)*4+c]/255}const y=Math.abs(x)<FA/2&&Math.abs(z)<FA/2,A=y?FA:FB,i=(x/A+.5)*FS|0,j=(z/A+.5)*FS|0;return i<0||j<0||i>=FS||j>=FS?0:(y?fd:fd2)[(j*FS+i)*4+c]/255};
 return{mesh:me,dab,path,at,orman,kat,bolgeKur,bolgeSil,boya4,clear(){c.fillStyle='#000';c.fillRect(0,0,MS,MS);data=null;mask.needsUpdate=true}}}
// ---- su
export const halka={value:new T.Vector4(0,0,0,0)};
export function makeWater(scene,X){const g=new T.PlaneGeometry(1,1,14,620);const p=g.attributes.position,dp=(g,P)=>{const D=new Float32Array(P.count);for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);D[i]=WATER-(Math.abs(z)>600?H0:H)(x,z)};g.setAttribute('dp',new T.BufferAttribute(D,1))};for(let i=0;i<p.count;i++){const z=p.getY(i)*1930-195;p.setXYZ(i,riverX(z)+p.getX(i)*17,WATER,-z*-1)}g.computeVertexNormals();const nn=g.attributes.normal;for(let i=0;i<nn.count;i++)nn.setXYZ(i,0,1,0);dp(g,p);
 const m=new T.MeshStandardMaterial({color:'#173f3f',roughness:.07,metalness:.0,transparent:true,opacity:.93,envMapIntensity:1.7,side:T.DoubleSide});
 m.onBeforeCompile=s=>{s.uniforms.uT=wind;s.uniforms.uHv=uHv;s.uniforms.uR=halka;s.uniforms.nA={value:X.kayaN};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float dp;varying float vD;varying vec3 wP;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=position;vD=dp;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vD;varying vec3 wP;uniform float uT;uniform vec4 uR;uniform sampler2D nA;'+HVF).replace('#include <map_fragment>',`float rl=length(wP.xz-uR.xy);float dr0=smoothstep(0.,1.25,vD);diffuseColor.rgb=mix(vec3(.10,.17,.11),diffuseColor.rgb,dr0);diffuseColor.a*=mix(.18,1.,dr0);{float ky=smoothstep(.17,.03,vD+.05*sin(uT*1.1+wP.x*.9+wP.z*.7))*smoothstep(-.12,.0,vD);float kn=sin(wP.x*4.1+sin(wP.z*3.3+uT)*1.4)*sin(wP.z*3.7-uT*.6);diffuseColor.rgb+=ky*.16*smoothstep(-.3,.7,kn);diffuseColor.a+=ky*.22*smoothstep(-.3,.7,kn);}float gc=smoothstep(7.5,3.,abs(wP.z-(${GECIT[1].toFixed(1)})))*smoothstep(13.,8.,abs(wP.x-(${GECIT[0].toFixed(1)})));diffuseColor.a*=1.-.5*gc;float kp=1.-abs(sin(wP.x*2.3+sin(wP.z*.9+uT*1.5)*.9+sin(wP.z*2.3+uT*2.4)*.35));kp=smoothstep(.86,1.,kp)*smoothstep(-.1,.9,sin(wP.z*1.15+uT*1.9+wP.x*.8)*sin(wP.x*.9+wP.z*.35-uT*.4));diffuseColor.rgb+=gc*.13*kp;diffuseColor.a+=gc*.16*kp;diffuseColor.rgb+=uR.z*exp(-rl*.9)*(.10+.16*smoothstep(.55,1.,sin(rl*6.-uT*8.)));`).replace('#include <normal_fragment_maps>',`vec2 a=(texture2D(nA,wP.xz*.07+vec2(.01,-.055)*uT).xy+texture2D(nA,wP.xz*.16+vec2(-.02,-.09)*uT).xy-1.0);a+=(wP.xz-uR.xy)/max(rl,.1)*sin(rl*6.-uT*8.)*exp(-rl*.5)*uR.z;if(uHv.z>.02){float ul=length(vViewPosition);if(ul<45.)a+=hvs(wP.xz*1.2)*uHv.z*1.5*(1.-ul/45.);}normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*.55,1.,a.y*.55)),0.)).xyz);`)};
 const me=new T.Mesh(g,m);me.receiveShadow=true;me.frustumCulled=false;scene.add(me);
 for(const q of GOL){const P=[q.x,WATER,q.z],I=[],n=72,HL=[.45,.7,.8,.88,.94,1,1.08];HL.forEach((k,h)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,R=kiyi(q,a)*k+(k>1?1:0);P.push(q.x+Math.cos(a)*R,WATER,q.z+Math.sin(a)*R);const j=(i+1)%n,o=1+h*n;if(!h)I.push(0,j+1,i+1);else I.push(o-n+i,o-n+j,o+i,o-n+j,o+j,o+i)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((v,i)=>i%3===1?1:0),3));g.setIndex(I);dp(g,g.attributes.position);const s=new T.Mesh(g,m);s.receiveShadow=true;scene.add(s)}
 return me}
// ---- rüzgârlı malzeme
export const bak={value:new T.Vector4(0,0,0,0)};
export const soluk=s=>{s.uniforms.uB=bak;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uB;').replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
if(uB.w>0.){vec3 qv=-vViewPosition;float qd=length(qv),qt=clamp(dot(qv,uB.xyz)/max(.01,dot(uB.xyz,uB.xyz)),0.,1.),qr=length(qv-uB.xyz*qt);float qa=max(1.-smoothstep(1.2,3.6,qd),qt<.96?1.-smoothstep(uB.w*.6,uB.w,qr):0.);float qn=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a*=clamp(1.-qa*1.12+(qn-.5)*.24*step(.001,qa),0.,1.);if(diffuseColor.a<=.01)discard;
#else
if(qa*1.02>qn)discard;
#endif
}`)};
export const sway=(m,k,h,ek='',un)=>{m.onBeforeCompile=s=>{havaEk(s);s.uniforms.uT=wind;s.uniforms.uE=uE;if(un)Object.assign(s.uniforms,un);if(m.alphaTest)soluk(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;'+EGF+(un?'uniform vec3 uC;':'')).replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;
#else
vec3 ip=vec3(0.);
#endif
float w=pow(max(0.,position.y)/${h.toFixed(2)},1.6);{vec2 e=esn(w,${k.toFixed(3)},ip.xz)+vec2(sin(uE.x*4.6+ip.x+position.x*2.+position.y),cos(uE.x*4.1+ip.z+position.z*2.))*w*${k.toFixed(3)}*uE.y*${h>5?'.32':'.22'};
#ifdef USE_INSTANCING
e=(vec3(e.x,0.,e.y)*mat3(instanceMatrix)).xz/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz)*instanceMatrix[1].y;
#endif
transformed.xz+=e;transformed.y-=min(position.y*.5,dot(e,e)/(2.*max(.1,position.y)));}${ek}`);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <map_fragment>',`#include <map_fragment>
#if defined(USE_MAP)&&defined(USE_ALPHATEST)
{vec2 yz=vec2(textureSize(map,0)),ya=dFdx(vMapUv)*yz,yb=dFdy(vMapUv)*yz;diffuseColor.a*=1.+.24*clamp(.5*log2(max(1e-6,max(dot(ya,ya),dot(yb,yb)))),0.,5.);}
#endif`)};m.customProgramCacheKey=()=>'s'+k+h+ek.length;return m};
// ---- gökyüzü: gerçek fotoğraf, üst yarı küre
export function gokKur(t,un,fs){t.wrapT=T.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=T.LinearFilter;const m=new T.Mesh(new T.SphereGeometry(400,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,toneMapped:false,uniforms:{t:{value:t},k:{value:new T.Color(1,1,1)},...un},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:fs}));m.renderOrder=-10;m.frustumCulled=false;return m}
// ---- çimen
export function makeGrass(scene,n,ground,nb=8,ot,kis){const uC={value:new T.Vector3(0,0,50)};if(!kis)seed(5);const tx=ot;tx.wrapS=tx.wrapT=T.ClampToEdgeWrapping;
 const g=new T.BufferGeometry();{const P=[],N=[],U=[],C=[],I=[];for(let b=0;b<3;b++){const a=b*1.047+.2,dx=Math.cos(a),dz=Math.sin(a),o=P.length/3,ox=-dz*.08*(b-1),oz=dx*.08*(b-1);for(const[s,h]of[[-1,0],[1,0],[1,1],[-1,1]]){P.push(ox+dx*s*.36+dz*h*.06,h*.46-.02,oz+dz*s*.36-dx*h*.06);N.push(dz*.12,1,-dx*.12);U.push((s+1)/2,h);const k=.8+.2*h;C.push(k,k,k)}I.push(o,o+1,o+2,o,o+2,o+3)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I)}
 const m=sway(new T.MeshStandardMaterial({map:tx,vertexColors:true,alphaTest:.36,alphaToCoverage:true,side:T.DoubleSide,roughness:1,envMapIntensity:.3}),.06,.4,'transformed*=1.-smoothstep(uC.z*.7,uC.z,distance(ip.xz,uC.xy));',{uC}),o0=m.onBeforeCompile;
 m.onBeforeCompile=s=>{o0(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vYs;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}'+YESIL).replace('#include <uv_vertex>','#include <uv_vertex>\nvYs=yesil(instanceMatrix[3].xz)*(.85+.3*h2(instanceMatrix[3].xz));{float hc=h2(instanceMatrix[3].zx);vMapUv.x=(clamp(vMapUv.x,.01,.99)+(hc<.55?0.:hc<.88?1.:hc<.95?2.:3.))*.25;}');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vYs;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=vYs*vec3(1.16,1.07,.80)*(.40+diffuseColor.r*3.3);').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};
 const me=new T.InstancedMesh(g,m,n);me.receiveShadow=true;me.frustumCulled=false;const L=[],M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();
 const Y=kis||(nb<8?30:44);let mx=0,mz=0,ob=[];const uy=(x,z)=>fbm(x/7,z/7,2)>=.36&&H(x,z)>-.35;
 for(let i=0;i<n;i++){let x,z,t=0;do{x=rr(-Y,Y);z=rr(-Y,Y)}while(!uy(x,z)&&t++<8);L.push([x,z,rr(.7,1.35)*(1+.9*(fbm(x/6+9,z/6,2)-.5)),rr(0,6.28)])}
 const koy=i=>{const[x,z,s,a]=L[i],y=H(x,z);const jt=.42*hs(i,17)**2;let k=uy(x,z)?s*(kis?.62:1)*(1-sm(.12+jt,.45+jt,ground.at(x,z)))*(1-sm(.1,.35,ground.kat(x,z,0))):0;if(ground.kat(x,z,1)>.3)k*=(i%4)?0:.7;if(y<-.6||y>22)k=0;if(k)for(const o of ob)if(Math.hypot(x-o.x,z-o.z)<o.r){k=0;break}M.compose(V(x,y-.02,z),Q.setFromEuler(E.set(0,a,0)),V(k,k,k));me.setMatrixAt(i,M)};
 const upd=o=>{ob=o;for(let i=0;i<n;i++)koy(i);me.instanceMatrix.needsUpdate=true};
 const git=(x,z)=>{uC.value.set(x,z,Y);if(Math.hypot(x-mx,z-mz)<2.5)return;mx=x;mz=z;let d=0;for(let i=0;i<n;i++){const p=L[i],a=p[0]-x,b=p[1]-z,X=Math.abs(a)>Y,Z=Math.abs(b)>Y;if(!X&&!Z)continue;if(X)p[0]=x+((a+Y)%(2*Y)+2*Y)%(2*Y)-Y;if(Z)p[1]=z+((b+Y)%(2*Y)+2*Y)%(2*Y)-Y;for(let t=0;t<4&&!uy(p[0],p[1]);t++){if(X)p[1]=z+(Math.random()*2-1)*Y;else p[0]=x+(Math.random()*2-1)*Y}koy(i);d=1}if(d)me.instanceMatrix.needsUpdate=true};
 scene.add(me);return{mesh:me,upd,git}}
// ---- kaya
export function rockGeo(s){seed(s);const q=KY[(s*7+(s/3|0))%4],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.u.map((v,i)=>i&1?1-v:v),2));g.setIndex(q.x);g.rotateY(rr(0,6.28));const b=q.p.reduce((a,v,i)=>i%3===1?Math.max(a,v):a,0),k=Math.min(1,.8/b);g.scale(rr(.88,1.1),k*rr(.9,1.05),rr(.88,1.1));const n=g.toNonIndexed();return n}
// ---- ağaçlar: yakındakiler tam model, uzaktakiler fotoğraf (impostor)
export const deq=g=>{for(const a of['position','normal','uv'])if(g.attributes[a]){const s=g.attributes[a],n=new Float32Array(s.count*s.itemSize);for(let i=0;i<s.count;i++)for(let j=0;j<s.itemSize;j++)n[i*s.itemSize+j]=s.getComponent(i,j);g.setAttribute(a,new T.BufferAttribute(n,s.itemSize))};return g};
