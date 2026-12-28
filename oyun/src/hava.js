// Hava: saat, rüzgâr, bulut, yağmur, kar, şimşek ve bunların zemine, kumaşa, ışığa etkisi. Hepsi tek kaynaktan beslenir.
import * as T from 'three';import{V,H,clamp,lerp,sm,uE,uHv,havaEk,sagan}from'./world.js';
const rnd=(a,b)=>a+Math.random()*(b-a),sec=L=>L[Math.random()*L.length|0];
// b bulut, r rüzgâr, y yağmur, k kar, s şimşek, sure sn, son: ardından gelebilecekler
export const DURUM_H={
 acik:{b:.08,r:.18,y:0,k:0,sure:[80,200],son:['parcali','ruzgarli','ruzgarli','bulutlu']},
 parcali:{b:.42,r:.32,y:0,k:0,sure:[60,140],son:['acik','bulutlu','ruzgarli']},
 ruzgarli:{b:.35,r:.85,y:0,k:0,sure:[50,120],son:['acik','bulutlu','parcali']},
 bulutlu:{b:.92,r:.36,y:0,k:0,sure:[35,90],son:['yagis','yagis','yagis','parcali']},
 yagmur:{b:1,r:.45,y:.65,k:0,sure:[70,160],son:['firtina','parcali','acik','acik']},
 firtina:{b:1.1,r:1,y:1,k:0,s:1,sure:[45,95],son:['yagmur','yagmur','bulutlu']},
 kar:{b:.95,r:.25,y:0,k:.7,sure:[90,190],son:['tipi','bulutlu','acik']},
 tipi:{b:1.05,r:.95,y:0,k:1,sure:[40,85],son:['kar','kar','bulutlu']}};
export const HAVA_AD={acik:'Güneşli',parcali:'Parçalı bulutlu',ruzgarli:'Rüzgârlı',bulutlu:'Bulutlu',yagmur:'Yağmur',firtina:'Fırtına',kar:'Kar',tipi:'Tipi'};
const R=(h,a=1)=>new T.Color(h).multiplyScalar(a),gec=new T.Color();
export class Hava{
 constructor(scene,mob,calm){this.sc=scene;this.calm=calm;this.saat=rnd(7.5,16);this.d='acik';this.t=rnd(40,110);this.soguk=Math.random()<.4;
  this.b=.1;this.r=.2;this.y=this.k=0;this.isl=this.kr=0;this.cakma=0;this.cakT=9;this.hiz=1;
  this.yon=rnd(0,6.28);this.yonH=this.yon;this.fz=[...Array(8)].map(()=>rnd(0,100));this.zt=0;this.w=.2;this.ruz={x:0,z:0,w:.2};this.gun=1;this.gece=0;this.alaca=0;
  this.gd=V(0,1,0);this.isik=V(0,1,0);this.sun=R('#fff');this.amb=R('#fff');this.sis=R('#b9cad9');this.uf={off:{value:V()},v:{value:V(0,-1,0)},c:{value:V()},T:{value:0},col:{value:V(1,1,1)}};
  this.kurYagis(mob);this.cadir=[];this.bay=[]}
 // rüzgâr: yavaş dalgalanma + bora; yere göre gecikmeli, yani esinti obanın üstünden geçer
 esinti(t){const f=this.fz;const y=.5+.5*Math.sin(t*.21+f[0])*Math.sin(t*.083+f[1]),b=Math.max(0,Math.sin(t*.47+f[2])*Math.sin(t*.29+f[3]))**1.5,c=.5+.5*Math.sin(t*1.9+f[4]+Math.sin(t*.7+f[5])*2);return this.r*(.42+.42*y+.62*b+.16*c)}
 sec(d){if(d==='yagis'){if(Math.random()<.5)this.soguk=!this.soguk;d=this.soguk?'kar':'yagmur'}this.d=d;this.t=rnd(...DURUM_H[d].sure);this.yonH=this.yon+rnd(-1,1)}
 kaydet(){return[+this.saat.toFixed(2),this.d,Math.round(this.t),+this.kr.toFixed(2),+this.isl.toFixed(2),this.soguk?1:0]}
 // kısa aradan sonra kaldığı yerden, uzun aradan sonra rastgele bir günden başlar
 ac(q,dk){if(q&&dk<12&&DURUM_H[q[1]]){[this.saat,this.d,this.t,this.kr,this.isl]=q;this.soguk=!!q[5]}else{this.saat=Math.random()<.72?rnd(6.5,17):rnd(17,29)%24;this.soguk=Math.random()<.4;this.sec(sec(['acik','acik','parcali','parcali','ruzgarli','bulutlu','yagis','yagis']));this.kr=this.d==='kar'?rnd(.2,.8):0;this.isl=this.d==='yagmur'?.7:0}this.otur()}
 otur(){const q=DURUM_H[this.d];this.b=q.b;this.r=q.r;this.y=q.y;this.k=q.k}
 kurYagis(mob){const kart=(n,vs,fs,ek)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const s=new Float32Array(n*4);for(let i=0;i<n*4;i++)s[i]=Math.random();g.setAttribute('s',new T.InstancedBufferAttribute(s,4));g.instanceCount=0;const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:this.uf,vertexShader:`attribute vec4 s;uniform vec3 off,v,c;uniform float T;varying vec2 q;varying float a;const vec3 B=vec3(20.,12.,20.);
   void main(){q=vec2(position.x,position.y);vec3 p=c-B*.5+mod(s.xyz*B+off*(.85+.3*s.w)-c+B*.5,B);${vs}}`,fragmentShader:`uniform vec3 col;varying vec2 q;varying float a;void main(){${fs}
   #include <colorspace_fragment>
   }`});const me=new T.Mesh(g,m);me.frustumCulled=false;me.visible=false;me.renderOrder=6;me.n=n;this.sc.add(me);return me};
  // s.w hız farkı yüzünden mod dikişi görünmesin diye uçlar soldurulur
  const ken='vec3 e=abs(p-c)/(B*.5);a=(1.-smoothstep(.8,1.,max(e.x,max(e.y,e.z))));';
  this.yg=kart(mob?2400:4200,`${ken}vec3 w=normalize(cameraPosition-p);vec3 yn=cross(v,w);yn/=max(length(yn),.05);float d=distance(cameraPosition,p);p+=v*position.y*-(.34+.3*s.w)+yn*position.x*max(.006,d*.0013);a*=smoothstep(.5,1.6,d)*(.34+.22*s.w);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);`,'gl_FragColor=vec4(col,a*(1.-q.x*q.x)*smoothstep(0.,.25,q.y)*(1.-q.y*.75));');
  this.kg=kart(mob?4200:7000,`p+=vec3(sin(T*1.1+s.x*40.),0.,cos(T*.9+s.z*40.))*(.18+.25*s.w);${ken}float d=distance(cameraPosition,p);a*=smoothstep(.5,1.8,d)*.95;vec4 m=viewMatrix*vec4(p,1.);m.xy+=vec2(position.x,position.y*2.-1.)*max(.018+.020*s.w,d*.0021);q.y=q.y*2.-1.;gl_Position=projectionMatrix*m;`,'float r=dot(q,q);if(r>1.)discard;gl_FragColor=vec4(col,a*(1.-r*r));');
  // yere çarpan damlalar
  const n=this.ns=mob?70:130,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));g.setIndex([0,2,1,0,3,2]);this.sa=new T.InstancedBufferAttribute(new Float32Array(n*4),4);this.sa.setUsage(T.DynamicDrawUsage);g.setAttribute('s',this.sa);g.instanceCount=n;
  this.sp=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:this.uf,vertexShader:'attribute vec4 s;varying vec2 q;varying float t;void main(){q=position.xz;t=s.w;vec3 p=s.xyz+position*vec3(1.,0.,1.)*(.03+.11*t);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'uniform vec3 col;varying vec2 q;varying float t;void main(){float r=length(q);if(r>1.||t>=1.)discard;float k=smoothstep(.55,.85,r)*(1.-smoothstep(.85,1.,r));gl_FragColor=vec4(col,k*(1.-t)*.42);\n#include <colorspace_fragment>\n}'}));this.sp.frustumCulled=false;this.sp.visible=false;this.sp.renderOrder=6;this.sc.add(this.sp);
  // yıldırım
  this.yl=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:new T.Color(3,3.3,4),transparent:true,opacity:0,fog:false,toneMapped:false,side:T.DoubleSide,depthWrite:false}));this.yl.visible=false;this.yl.frustumCulled=false;this.sc.add(this.yl)}
 yildirim(p){const a=rnd(0,6.28),D=rnd(170,260),ox=p.x+Math.sin(a)*D,oz=p.z+Math.cos(a)*D,P=[],ux=Math.cos(a),uz=-Math.sin(a);const kol=(x,y,yb,w,n)=>{let px=x,py=y;for(let i=1;i<=n;i++){const nx=px+rnd(-7,7),ny=y+(yb-y)*i/n,k=w*(1-i/n*.6);const A=[px-w,py],B=[px+w,py],C=[nx+k,ny],E=[nx-k,ny];for(const q of[A,B,C,A,C,E])P.push(ox+ux*q[0],q[1],oz+uz*q[0]);if(w>.5&&Math.random()<.3)kol(nx,ny,ny-rnd(20,45),w*.45,4);px=nx;py=ny}};kol(0,130,Math.max(0,H(ox,oz)),.75,13);this.yl.geometry.dispose();this.yl.geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3));this.yl.visible=true;return D}
 // ---- çadırlar: her biri kendi yayıyla rüzgâra yatar, bora geçince sallanıp durulur
 cadirEkle(o,kat=1){o.updateMatrix();o.matrixAutoUpdate=false;this.cadir.push({o,m:o.matrix.clone(),x:0,z:0,vx:0,vz:0,w:rnd(4.2,5.6),f:rnd(0,60),k:kat})}
 cadirSil(L){this.cadir=this.cadir.filter(c=>!L.includes(c.o))}
 cadirTik(dt,p){const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n,m=new T.Matrix4(),dx=this.dx,dz=this.dz;for(const c of this.cadir){const e=c.m.elements,X=e[12],Z=e[14];if(Math.hypot(X-p.x,Z-p.z)>130)continue;
   for(let i=0;i<n;i++){const t=this.zt+h*i-(X*dx+Z*dz)/11,w=this.esinti(t),F=w*w*(.040+.021*Math.sin(t*5.1+c.f)+.018*Math.sin(t*8.7+c.f*2)),Y=w*w*.02*Math.sin(t*3.9+c.f*3),k=c.w*c.w,s=2*.13*c.w;c.vx+=((dx*F-dz*Y)*c.k-c.x)*k*h-c.vx*s*h;c.vz+=((dz*F+dx*Y)*c.k-c.z)*k*h-c.vz*s*h;c.x+=c.vx*h;c.z+=c.vz*h}
   // dünya yönündeki yatmayı çadırın kendi yönüne çevirip kesme matrisi olarak uygula
   const a=Math.atan2(e[8],e[0]),cs=Math.cos(a),sn=Math.sin(a),lx=c.x*cs-c.z*sn,lz=c.x*sn+c.z*cs;m.set(1,lx,0,0,0,1-(lx*lx+lz*lz)*.5,0,0,0,lz,1,0,0,0,0,1);c.o.matrix.copy(c.m).multiply(m);c.o.matrixWorldNeedsUpdate=true}}
 // ---- bayrak: gerçek kumaş (yay ağı), direğe bağlı kenar sabit
 bayrakTik(L,dt,p){for(const f of L){if(!f.parent)continue;f.getWorldPosition(gp);if(Math.hypot(gp.x-p.x,gp.z-p.z)>70)continue;const A=f.geometry.attributes.position;let s=f.userData.k;if(!s){const N=A.count,P=Float32Array.from(A.array),C=[],W=15,Y=N/W;for(let j=0;j<Y;j++)for(let i=0;i<W;i++){const a=j*W+i,e=(b,k)=>C.push([a,b,Math.hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1]),k]);if(i<W-1)e(a+1,1);if(j<Y-1)e(a+W,1);if(i<W-1&&j<Y-1){e(a+W+1,.5)}if(i&&j<Y-1)e(a+W-1,.5);if(i<W-2)e(a+2,.12)}s=f.userData.k={P,O:P.slice(),C,W,N,t:rnd(0,50),b:0};f.frustumCulled=false}
   const e=f.matrixWorld.elements,a=Math.atan2(e[8],e[0]),cs=Math.cos(a),sn=Math.sin(a),w=this.esinti(this.zt-(gp.x*this.dx+gp.z*this.dz)/11),{P,O,C,W,N}=s,h=1/60;s.b=Math.min(.05,s.b+dt);while(s.b>=h){s.b-=h;s.t+=h;const t=s.t,wx=(this.dx*cs-this.dz*sn),wz=(this.dx*sn+this.dz*cs),hz=1.2+w*13;
    for(let q=0;q<N;q++){if(q%W===0)continue;const i=q%W,j=(q/W)|0,o=q*3,vx=(P[o]-O[o])/h,vy=(P[o+1]-O[o+1])/h,vz=(P[o+2]-O[o+2])/h;
     // yerel yüzey dikmesi
     const l=(q-1)*3,u=(j?q-W:q)*3,d=(j<N/W-1?q+W:q)*3,ax=P[o]-P[l],ay=P[o+1]-P[l+1],az=P[o+2]-P[l+2],bx=P[u]-P[d],by=P[u+1]-P[d+1],bz=P[u+2]-P[d+2];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;
     const tb=1+.35*Math.sin(t*4.3-i*.5+j*.4),cr=Math.sin(t*(3+w*7)-i*.75+j*.25)*(.35+w*.3)*hz,rx=wx*hz*tb-wz*cr-vx,ry=.15*hz*Math.sin(t*2.7+i*.4)-vy,rz=wz*hz*tb+wx*cr-vz,ba=(rx*nx+ry*ny+rz*nz)*2.6;
     const gx=ba*nx+rx*.55,gy=ba*ny+ry*.55-9.8*(1+uHv.value.x*.6),gz=ba*nz+rz*.55;for(const[k,g]of[[0,gx],[1,gy],[2,gz]]){const c=P[o+k],v=clamp((c-O[o+k])*.985+g*h*h,-.16,.16);O[o+k]=c;P[o+k]=c+v}}
    for(let r=0;r<5;r++)for(const[a,b,l,k]of C){const i=a*3,j=b*3,x=P[j]-P[i],y=P[j+1]-P[i+1],z=P[j+2]-P[i+2],d=Math.sqrt(x*x+y*y+z*z)||1e-5,ia=a%W?1:0,ib=b%W?1:0;if(!(ia+ib))continue;const g=(d-l)/d*k/(ia+ib);if(ia){P[i]+=x*g;P[i+1]+=y*g;P[i+2]+=z*g}if(ib){P[j]-=x*g;P[j+1]-=y*g;P[j+2]-=z*g}}}
   A.array.set(P);A.needsUpdate=true;f.geometry.computeVertexNormals()}}
 // ---- saat, geçişler, birikme
 tick(dt,p,cam,ic){const q=DURUM_H[this.d],g=this;this.zt+=dt;const gn=this.saat>5&&this.saat<20;this.saat=(this.saat+dt/60*(gn?1.75:2.7))%24;if((this.t-=dt)<=0)this.sec(sec(q.son));
  const yk=(a,b,s)=>a+(b-a)*(1-Math.exp(-dt*this.hiz/s));this.b=yk(this.b,q.b,11);this.r=yk(this.r,q.r,8);const kap=sm(.6,.85,this.b);this.y=yk(this.y,q.y*kap,6);this.k=yk(this.k,q.k*kap,8);this.yon+=(this.yonH-this.yon)*Math.min(1,dt*.04);
  // güneş
  const h=this.saat,pr=(h-5.6)/14.2,el=Math.sin(pr*Math.PI)*(h>4&&h<22?1:-1);this.el=pr>0&&pr<1?Math.sin(pr*Math.PI):-Math.min(1,.4+Math.abs(pr<0?pr:pr-1)*3)*(.0+Math.min(1,(pr<0?-pr:pr-1)*9));const e=this.el;
  this.gece=1-sm(-.16,.16,e);this.alaca=sm(-.2,.03,e)*(1-sm(.16,.56,e));this.gun=1-this.gece;
  const ax=Math.cos(clamp(pr,-.05,1.05)*Math.PI)*.9;this.gd.set(ax,Math.max(.02,e)*.95+Math.min(0,e)*.4,.46).normalize();
  const ap=((h+24-18.5)%24)/12;this.ay=(this.ay||V()).set(Math.cos(clamp(ap,.08,.92)*Math.PI)*.75,.62,.42).normalize();
  const gs=sm(.02,.3,e),as=sm(-.02,-.2,e),kp=clamp(this.b,0,1),aci=1-.86*sm(.45,1,kp);this.golge=gs*aci;
  if(gs>=as*.2)this.isik.set(this.gd.x,Math.max(.3,this.gd.y),this.gd.z);else this.isik.copy(this.ay);
  const ck=this.cakma;this.sunI=Math.max(3.5*gs,.62*as)*aci+ck*2.2;this.sun.copy(gs>=as*.2?gec.copy(R('#ff8f4a')).lerp(R('#ffecd0'),sm(.06,.45,e)):R('#9db8ea'));
  this.fillI=lerp(.55,lerp(.42,.8,kp),this.gun)+this.alaca*.25+ck*1.6;this.fill=(this.fc||(this.fc=R('#fff'))).copy(R('#5f7fb8')).lerp(R(kp>.7?'#c3cdd6':'#bcd4ea'),this.gun).lerp(R('#c9a0a8'),this.alaca*.5);
  this.env=lerp(.12,lerp(.6,.5,kp),this.gun)+ck*.4;this.poz=lerp(1.32,1.02+.04*kp,this.gun);
  // sis ve ufuk
  const yg=Math.max(this.y*.55,this.k);this.sis.copy(R('#b9cad9')).lerp(R('#98a4ad'),sm(.5,1,kp)*(1-this.k*.75)).lerp(R('#d2a08a'),this.alaca*.75*(1-.75*sm(.5,1,kp))).lerp(R('#c6ced8'),this.k*.6);const kar=this.gece;this.sis.lerp(R('#101a2b'),kar*.97);if(ck)this.sis.lerp(R('#aab8d0'),ck*.45);
  this.near=lerp(70,lerp(26,10,this.k),yg);this.far=lerp(520,lerp(330,135,this.k),yg);
  // birikme: ıslaklık yağmurla artar, güneşle kurur; kar tutar, yavaş erir
  this.isl=clamp(this.isl+dt*(this.y/16-(1-this.y)*(.35+.9*this.golge+.4*this.w)/75)+dt*(this.kr>.02&&!this.k?.012:0),0,1);this.kr=clamp(this.kr+dt*(this.k/48-(this.k>.05?0:(.35+.9*this.golge)/85)-this.y/22),0,1);
  // rüzgâr
  this.w=this.esinti(this.zt);this.dx=Math.sin(this.yon);this.dz=Math.cos(this.yon);const ww=ic?0:this.w;this.ruz.x=this.dx*ww;this.ruz.z=this.dz*ww;this.ruz.w=ww;const E=uE.value;E.x+=dt*(.75+1.15*this.w);E.y=.45+1.75*this.w;E.z=this.dx;E.w=this.dz;uHv.value.set(ic?0:this.isl,ic?0:this.kr,ic?0:this.y,E.x);this.zaman=(this.zaman||0)+dt;uHv.value.w=this.zaman%600;
  // şimşek
  this.gok=0;if(q.s&&this.y>.6&&!ic){if((this.cakT-=dt)<=0){this.cakT=rnd(8,19);const D=this.yildirim(p);this.cp=0;this.gokT=D/170;this.gokV=clamp(1.15-D/420,.4,.8)}}
  if(this.cp!==undefined){this.cp+=dt;const c=this.cp;this.cakma=(this.calm?.12:.6)*Math.max(Math.exp(-c*9),c>.16?.75*Math.exp(-(c-.16)*6):0);this.yl.material.opacity=c<.09||c>.16&&c<.3?1:0;if(c>.35)this.yl.visible=false;if(c>1.6){this.cp=undefined;this.cakma=0}}
  if(this.gokT>0&&(this.gokT-=dt)<=0)this.gok=this.gokV;
  // yağış
  const u=this.uf,c=cam.position;u.c.value.copy(c);u.T.value=this.zaman%600;const vr=this.k>this.y,vx=this.dx*(vr?1+this.w*7:this.w*6.5),vz=this.dz*(vr?1+this.w*7:this.w*6.5),vy=vr?-1.5-this.w*.6:-12.5;u.v.value.set(vx,vy,vz).normalize();const O=u.off.value;O.x+=vx*dt;O.y+=vy*dt;O.z+=vz*dt;const is=lerp(.16,.82,this.gun)*(1-.15*kp)+ck*.5;u.col.value.set(is*.92,is*.97,is*1.05);
  for(const[m,v]of[[this.yg,this.y],[this.kg,this.k]]){m.visible=!ic&&v>.02;m.geometry.instanceCount=Math.round(m.n*(this.az||1)*Math.min(1,v))}
  this.sp.visible=!ic&&this.y>.05;if(this.sp.visible){const a=this.sa.array,L=this.ns*this.y*(this.az||1);for(let i=0;i<this.ns;i++){const o=i*4;a[o+3]+=dt*4.2;if(a[o+3]>=1){if(i>L){a[o+3]=1;continue}a[o+3]=-rnd(0,.0);const b=rnd(0,6.28),r=Math.sqrt(Math.random())*13,x=p.x+Math.cos(b)*r,z=p.z+Math.sin(b)*r;a[o]=x;a[o+1]=Math.max(H(x,z),-1.05)+.035;a[o+2]=z}}this.sa.needsUpdate=true}}
}
const gp=V();
// eşit dağılımlı, dikişsiz bulut dokusu
export function bulutDoku(){const N=256,A=new Float32Array(N*N),hs=(x,y,s)=>{const v=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return v-Math.floor(v)};let a=.5;for(let o=0,P=4;o<6;o++,P*=2,a*=.55)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*P,v=y/N*P,i=u|0,j=v|0,f=u-i,g=v-j,s=f*f*(3-2*f),t=g*g*(3-2*g),h=(p,q)=>hs(p%P,q%P,o);A[y*N+x]+=a*lerp(lerp(h(i,j),h(i+1,j),s),lerp(h(i,j+1),h(i+1,j+1),s),t)}
 const I=[...A.keys()].sort((p,q)=>A[p]-A[q]),D=new Uint8Array(N*N*4);I.forEach((q,i)=>{const v=i/(N*N)*255;D[q*4]=D[q*4+1]=D[q*4+2]=v;D[q*4+3]=255});const t=new T.DataTexture(D,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
export const gokU={n:{value:null},cv:{value:.1},of:{value:new T.Vector2()},gn:{value:V(0,1,0)},ay:{value:V(0,1,0)},ge:{value:0},al:{value:0},ck:{value:0},sf:{value:new T.Color('#b9cad9')},yk:{value:0},zt:{value:0}};
export const GOKF=`varying vec3 d;uniform sampler2D t,n;uniform vec3 k,gn,ay,sf;uniform vec2 of;uniform float cv,ge,al,ck,yk,zt;float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
void main(){vec3 w=normalize(d),m=w;float c=cos(2.2),s=sin(2.2);m.xz=vec2(c*m.x-s*m.z,s*m.x+c*m.z);float u=atan(m.z,m.x)*.15915494+.5,v=acos(clamp(m.y,-1.,1.))*.31830989/.53;vec3 ph=textureGrad(t,vec2(u,1.-min(v,.995)),vec2(0.),vec2(0.)).rgb;float up=max(w.y,0.);
 float mv=clamp((ph.b-ph.r)*3.2,0.,1.);vec3 col=ph*mix(vec3(1.),vec3(1.,.80,.72),al*.8);
 vec3 gc=mix(vec3(.020,.036,.075),vec3(.005,.010,.030),smoothstep(0.,.55,up))+ph*vec3(.012,.018,.032);
 {vec3 q=w*300.,i=floor(q);float r=h3(i);vec3 f=fract(q)-.5;float st=step(.985,r)*smoothstep(.5,.0,length(f))*(.25+1.1*fract(r*913.))*(.75+.25*sin(zt*(2.+fract(r*77.)*4.)+r*900.));gc+=st*mv*vec3(.95,1.,1.15)*smoothstep(.02,.25,w.y);
  float a=dot(w,ay),dk=smoothstep(.99935,.99955,a);vec3 yz=normalize(cross(ay,vec3(0.,1.,0.)));vec2 mu=vec2(dot(w,yz),dot(w,cross(yz,ay)))*9.;gc=mix(gc,vec3(.95,.93,.84)*(.62+.38*texture2D(n,mu*.6).r),dk);gc+=vec3(.30,.38,.55)*(pow(max(a,0.),900.)*.55+pow(max(a,0.),60.)*.10);}
 col=mix(col,gc,ge);
 vec2 gx=normalize(gn.xz+vec2(1e-4));float yn=max(0.,dot(normalize(w.xz+vec2(1e-4)),gx));vec3 kz=mix(vec3(1.,.36,.12),vec3(.95,.62,.36),smoothstep(0.,.35,up));col=mix(col,kz,al*(pow(yn,2.5)*exp(-up*3.2)*.88+exp(-up*6.)*.34));
 float gs=max(dot(w,gn),0.);col+=(1.-ge)*(vec3(1.,.86,.62)*pow(gs,1600.)*2.+vec3(1.,.75,.45)*pow(gs,24.)*.16*(1.+al*1.6));
 if(cv>.02){vec2 p=w.xz/(up+.16)*.115+of;float f=texture2D(n,p).r*.62+texture2D(n,p*2.9+of*.6).r*.26+texture2D(n,p*7.3-of*.4).r*.12;float th=1.-cv*1.02,cl=smoothstep(th,th+.26,f*.86+.10),kl=smoothstep(th+.05,th+.62,f);
  vec3 ac=mix(vec3(.93,.95,.98),vec3(1.05,.62,.42),al*(.35+.65*yn)),ky=mix(vec3(.50,.55,.61),vec3(.36,.27,.34),al);ac=mix(ac,vec3(.62,.66,.71),smoothstep(.6,1.,cv));ky=mix(ky,vec3(.27,.31,.36),smoothstep(.75,1.08,cv));
  vec3 bc=mix(ac,ky,kl);bc+=vec3(1.,.8,.55)*pow(gs,14.)*.35*(1.-kl)*(1.-ge);bc=mix(bc,bc*vec3(.035,.045,.075)+vec3(.05,.065,.10)*pow(max(dot(w,ay),0.),10.)*(1.-kl),ge);bc+=ck*vec3(.55,.62,.8)*(.35+.65*(1.-kl));col=mix(col,bc,cl*smoothstep(-.02,.10,w.y));}
 col=mix(col,sf,smoothstep(mix(.10,.55,yk),mix(-.04,.0,yk),w.y)*mix(.55+.35*smoothstep(.5,1.,cv),1.,yk));gl_FragColor=vec4(col*k,1.);
#include <colorspace_fragment>
}`;
