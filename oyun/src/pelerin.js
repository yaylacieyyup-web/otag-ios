// beyin pelerini: ağırlığı olan kumaş. Omuzdan tutulur; bedene, ata ve yere çarpar, rüzgârla kıpırdar
import * as T from 'three';import{V}from'./world.js';
const S=11,R=15,N=S*R,h=1/60,a=V(),b=V(),c=V(),d=V(),m=new T.Matrix4();
const at=(i,j)=>i*S+j;
export class Pelerin{
 constructor(u){this.u=u;const B=u.mesh,G=B.geometry.clone(),ix=G.index,P=G.attributes.position,I=G.attributes.skinIndex,W=G.attributes.skinWeight,U=G.attributes.uv,sk=B.skeleton,ad=sk.bones.map(q=>q.name),kap=new Set([ad.indexOf('kap1'),ad.indexOf('kap2')]);
  // eski sert pelerin gövdeden ayrılır
  const ata=new Int32Array(P.count).map((_,i)=>i),kok=i=>{while(ata[i]!==i)i=ata[i]=ata[ata[i]];return i};for(let i=0;i<ix.count;i+=3){const k=kok(ix.getX(i));ata[kok(ix.getX(i+1))]=k;ata[kok(ix.getX(i+2))]=k}
  const K=new Set();for(let i=0;i<P.count;i++)for(let k=0;k<4;k++)if(kap.has(I.getComponent(i,k))&&W.getComponent(i,k)>.05)K.add(kok(i));
  const kal=[],L=[];for(let i=0;i<ix.count;i+=3)if(!K.has(kok(ix.getX(i))))kal.push(ix.getX(i),ix.getX(i+1),ix.getX(i+2));for(let i=0;i<P.count;i++)if(K.has(kok(i)))L.push([U.getX(i),U.getY(i),V().fromBufferAttribute(P,i)]);G.setIndex(kal);B.geometry=G;
  const uy=(k,f)=>f(...L.map(q=>q[k])),u0=uy(0,Math.min),u1=uy(0,Math.max),v0=uy(1,Math.min),v1=uy(1,Math.max),en=(s,k)=>L.reduce((p,q)=>s*q[k]>s*p[k]?q:p)[2],yu=en(1,1).y<en(-1,1).y,xu=en(1,0).x>en(-1,0).x;
  // dinlenme biçimi: eski kalıbın ölçüsü, etekte biraz daha bol
  this.sp=u.bone('spine_03');this.ters=sk.boneInverses[ad.indexOf('spine_03')].clone().multiply(B.bindMatrix);u.o.updateMatrixWorld(true);
  const uv=new Float32Array(N*2);this.D=[];for(let i=0;i<R;i++)for(let j=0;j<S;j++){const t=i/(R-1),s=j/(S-1),x=u0+(u1-u0)*(xu?s:1-s),y=v0+(v1-v0)*(yu?t:1-t),n=at(i,j);uv[n*2]=x;uv[n*2+1]=y;const w=V();let q=0;for(const[p,r,v]of L){const e=1/(((p-x)/(u1-u0))**2+((r-y)/(v1-v0))**2+1e-4)**2;w.addScaledVector(v,e);q+=e}this.D.push(w.divideScalar(q).applyMatrix4(this.ters))}
  this.Q=this.D.map(q=>q.clone().applyMatrix4(this.sp.matrixWorld));this.P=this.Q.map(q=>q.clone());this.O=this.Q.map(q=>q.clone());this.n0=this.Q.slice(0,S).map(q=>q.clone());
  this.C=[];const bag=(p,q,k,e=1)=>this.C.push([p,q,this.Q[p].distanceTo(this.Q[q])*e,k]);
  for(let i=0;i<R;i++)for(let j=0;j<S;j++){const e=1+.3*i/(R-1);if(i<R-1)bag(at(i,j),at(i+1,j),1);if(j<S-1)bag(at(i,j),at(i,j+1),1,e);if(i<R-1&&j<S-1){bag(at(i,j),at(i+1,j+1),.35,1+(e-1)*.6);bag(at(i,j+1),at(i+1,j),.35,1+(e-1)*.6)}if(i<R-2)bag(at(i,j),at(i+2,j),.16);if(j<S-2)bag(at(i,j),at(i,j+2),.07,e)}
  this.boy=[];for(let i=0;i<R;i++)for(let j=0;j<S;j++)this.boy.push(i?this.boy[at(i-1,j)]+this.Q[at(i,j)].distanceTo(this.Q[at(i-1,j)]):0);
  const g=new T.BufferGeometry(),id=[];for(let i=0;i<R-1;i++)for(let j=0;j<S-1;j++){const p=at(i,j);id.push(p,p+1,p+S,p+1,p+S+1,p+S)}g.setIndex(id);g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('uv',new T.BufferAttribute(uv,2));
  const M=B.material;this.m=new T.Mesh(g,new T.MeshStandardMaterial({map:M.map,normalMap:M.normalMap,normalScale:M.normalScale,roughness:.9,metalness:0,side:T.DoubleSide}));this.m.castShadow=this.m.receiveShadow=true;this.m.frustumCulled=false;u.o.add(this.m);
  this.ak=0;this.t=0;this.F=Array.from({length:N},()=>V());const k=n=>u.bone(n);
  this.K=[['pelvis','spine_03',.2,.075,.025],['pelvis','spine_03',.2,-.075,.025],['spine_03','neck_01',.16,0],['upperarm_l','upperarm_r',.15,0,.045],['spine_02','spine_03',.19,0,.03],['upperarm_l','lowerarm_l',.082],['lowerarm_l','hand_l',.062],['upperarm_r','lowerarm_r',.082],['lowerarm_r','hand_r',.062],['thigh_l','calf_l',.135],['calf_l','foot_l',.095],['thigh_r','calf_r',.135],['calf_r','foot_r',.095],['pelvis','thigh_l',.17],['pelvis','thigh_r',.17]].map(([p,q,r,x=0,z=0])=>({p:k(p),q:k(q),r,x,z,a:V(),b:V(),a0:V(),b0:V()}));this.sif=1}
 sifirla(){this.sif=1}
 // rz: rüzgâr {x,z}, at: {yaw} binekteyse, zemin: (x,z)=>y
 tick(dt,rz,at0,zemin){const u=this.u,{P,O,D,Q,K,F}=this;if(!(dt>0)||!u.o.visible)return;u.o.updateMatrixWorld(true);const M=this.sp.matrixWorld,ust=[];
  for(let j=0;j<S;j++)ust.push(a.copy(D[j]).applyMatrix4(M).clone());if(ust[5].distanceTo(this.n0[5])>1.1+dt*11)this.sif=1;
  for(const k of K){k.a0.copy(k.a);k.b0.copy(k.b);k.a.setFromMatrixPosition(k.p.matrixWorld);k.b.setFromMatrixPosition(k.q.matrixWorld);if(k.x||k.z){const y=u.o.rotation.y,X=Math.cos(y)*k.x-Math.sin(y)*k.z,Z=-Math.sin(y)*k.x-Math.cos(y)*k.z;k.a.x+=X;k.a.z+=Z;k.b.x+=X;k.b.z+=Z}}
  if(!this.hk)this.hk={r:.37,a:V(),b:V(),a0:V(),b0:V()};const H=this.hk;if(!!at0!==!!H.on)this.sif=1;H.on=!!at0;if(at0){H.a0.copy(H.a);H.b0.copy(H.b);const s=Math.sin(at0.yaw),e=Math.cos(at0.yaw);a.copy(K[0].a);H.a.set(a.x-s*1.05,a.y-.36,a.z-e*1.05);H.b.set(a.x+s*.45,a.y-.36,a.z+e*.45);if(H.a0.distanceTo(H.a)>2)H.a0.copy(H.a),H.b0.copy(H.b)}
  let n;if(this.sif){this.sif=0;for(let i=0;i<N;i++){P[i].copy(D[i]).applyMatrix4(M);O[i].copy(P[i])}for(let j=0;j<S;j++)this.n0[j].copy(ust[j]);for(const k of K){k.a0.copy(k.a);k.b0.copy(k.b)}this.ak=0;n=24}else{this.ak=Math.min(.1,this.ak+dt);n=Math.floor(this.ak/h);this.ak-=n*h}
  if(n){const yer=[];for(let j=0;j<S;j++)yer.push(zemin(P[N-S+j].x,P[N-S+j].z)+.025);const KK=K,yk=K[0].a,dik=K[2].b.y-K[0].a.y>.3;
   const vm=(4+a.copy(ust[5]).distanceTo(this.n0[5])/(n*h))*h;for(let s=1;s<=n;s++){const f=s/n;this.t+=h;const t=this.t;this.guc(rz,t);
    for(let i=0;i<N;i++){const p=P[i],o=O[i],q=F[i],x=p.x,y=p.y,z=p.z;let vx=x-o.x,vy=y-o.y,vz=z-o.z;const v=Math.hypot(vx,vy,vz),e=v>vm?vm/v*.98:.984;p.x+=vx*e+q.x*h*h;p.y+=vy*e+q.y*h*h;p.z+=vz*e+q.z*h*h;o.set(x,y,z)}
    for(let j=0;j<S;j++){P[j].lerpVectors(this.n0[j],ust[j],f)}
    for(let e=0;e<6;e++){for(const[i,j,L,k]of this.C){const p=P[i],q=P[j],dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,l=Math.hypot(dx,dy,dz)||1e-5,w=i<S?0:1,v=j<S?0:1;if(!(w+v))continue;const g=(l-L)/l*k/(w+v);p.x+=dx*g*w;p.y+=dy*g*w;p.z+=dz*g*w;q.x-=dx*g*v;q.y-=dy*g*v;q.z-=dz*g*v}
     // kumaş uzamaz: her nokta omuzdaki ucuna en çok kendi boyu kadar uzak
     if(e%3===2)for(let i=S;i<N;i++){const p=P[i],q=P[i%S],L=this.boy[i]*1.015,l=p.distanceTo(q);if(l>L)p.lerp(q,1-L/l)}
     if(e%2===0)for(const k of KK){a.lerpVectors(k.a0,k.a,f);b.lerpVectors(k.b0,k.b,f).sub(a);const bb=b.lengthSq()||1e-6,r2=k.r*k.r;for(let i=S;i<N;i++){const p=P[i],dx=p.x-a.x,dy=p.y-a.y,dz=p.z-a.z,w=Math.max(0,Math.min(1,(dx*b.x+dy*b.y+dz*b.z)/bb)),X=dx-b.x*w,Y=dy-b.y*w,Z=dz-b.z*w,q2=X*X+Y*Y+Z*Z;if(q2<r2&&q2>1e-8){const l=Math.sqrt(q2),g=(k.r-l)/l;p.x+=X*g;p.y+=Y*g;p.z+=Z*g;const o=O[i];o.x+=X*g;o.y+=Y*g;o.z+=Z*g}}}
     // atın sağrısı: kumaş üstüne serilir
     if(H.on){a.lerpVectors(H.a0,H.a,f);b.lerpVectors(H.b0,H.b,f).sub(a);const l=Math.hypot(b.x,b.z),X=b.x/l,Z=b.z/l;for(let i=S;i<N;i++){const p=P[i],dx=p.x-a.x,dz=p.z-a.z,o=dx*X+dz*Z,y=dx*Z-dz*X;if(o<-.12||o>l||Math.abs(y)>=H.r)continue;const u0=a.y+Math.sqrt(H.r*H.r-y*y)*(o<0?1+o*2:1);if(p.y<u0&&p.y>a.y-.55){p.y+=(u0-p.y)*.5;const q=O[i];q.x+=(p.x-q.x)*.1;q.z+=(p.z-q.z)*.1;q.y+=(p.y-q.y)*.5}}}
     // sırtın önüne geçmez
     const Y=u.o.rotation.y,sx=Math.sin(Y),sz=Math.cos(Y);for(let i=S;i<N;i++){const p=P[i],o=(p.x-yk.x)*sx+(p.z-yk.z)*sz,mx=p.y>yk.y-.1?-.06:.16;if(o>mx){const g=(o-mx)*.6;p.x-=sx*g;p.z-=sz*g;O[i].x-=sx*g;O[i].z-=sz*g}}}
    // ayaktayken kumaş omuz hizasına kalkmaz
    if(dik)for(let i=S;i<N;i++){const p=P[i],y=P[i%S].y-.34*this.boy[i];if(p.y>y){const g=(p.y-y)*.5;p.y-=g;O[i].y-=g*.7}}
    for(let i=N-S*5;i<N;i++){const p=P[i],y=yer[i%S];if(p.y<y){p.y=y;const o=O[i];o.x+=(p.x-o.x)*.5;o.z+=(p.z-o.z)*.5}}}
   for(let j=0;j<S;j++)this.n0[j].copy(ust[j])}
  else for(let j=0;j<S;j++)P[j].copy(ust[j]);
  this.ciz()}
 // ağırlık ve hava: kumaş yalnızca yüzüne çarpan hava kadar açılır
 guc(rz,t){const{P,O,F}=this,gx=rz?rz.x:0,gz=rz?rz.z:0,es=.75+.3*Math.sin(t*1.3)+.22*Math.sin(t*3.1+1);for(let i=0;i<N;i++){const r=i/S|0,j=i%S,p=P[i];a.copy(P[r?i-S:i]).sub(P[r<R-1?i+S:i]);b.copy(P[j<S-1?i+1:i]).sub(P[j?i-1:i]);c.crossVectors(a,b).normalize();
   d.set((p.x-O[i].x)/h-gx*es,(p.y-O[i].y)/h,(p.z-O[i].z)/h-gz*es);const v=Math.hypot(d.x,d.y,d.z);if(v>6)d.multiplyScalar(6/v);const q=d.dot(c),g=-.075*Math.abs(q)*q*(1+.22*Math.sin(t*5.2+r*.55+j*.8));F[i].set(c.x*g-d.x*.1,c.y*g-9.81-d.y*.1,c.z*g-d.z*.1)}}
 ciz(){const g=this.m.geometry,p=g.attributes.position;m.copy(this.u.o.matrixWorld).invert();for(let i=0;i<N;i++){a.copy(this.P[i]).applyMatrix4(m);p.setXYZ(i,a.x,a.y,a.z)}p.needsUpdate=true;g.computeVertexNormals();g.attributes.normal.needsUpdate=true}
}
