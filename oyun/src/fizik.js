// fizik: bez beden (parçacık + çubuk), kemikleri parçacıklara göre döndürür
import * as T from 'three';import{yer as H,V}from'./world.js';
const N=['pelvis','spine_03','upperarm_l','upperarm_r','thigh_l','thigh_r','Head','lowerarm_l','lowerarm_r','hand_l','hand_r','calf_l','calf_r','foot_l','foot_r'];
const R=[.13,.14,.1,.1,.11,.11,.12,.06,.06,.05,.05,.07,.07,.07,.07];
// kemik, bağlı olduğu dönüş: L kalça, M bel, U göğüs, ya da [parçacık a, b, üst dönüş]
const KEM=[['pelvis','L'],['spine_01','M'],['spine_02','M'],['spine_03','U'],['neck_01','U'],['Head',[1,6,'U']],['clavicle_l','U'],['upperarm_l',[2,7,'U']],['lowerarm_l',[7,9,'upperarm_l']],['clavicle_r','U'],['upperarm_r',[3,8,'U']],['lowerarm_r',[8,10,'upperarm_r']],['thigh_l',[4,11,'L']],['calf_l',[11,13,'thigh_l']],['thigh_r',[5,12,'L']],['calf_r',[12,14,'thigh_r']]];
const IN={N,R,KEM,boy:1.3,kok:'pelvis',ek:[],C:[[2,7],[7,9],[3,8],[8,10],[4,11],[11,13],[5,12],[12,14]],A:[[2,7,9,.4],[3,8,10,.4],[4,11,13,.5],[5,12,14,.5]],K:[[11,12,.17],[13,14,.16],[9,0,.17],[10,0,.17],[7,1,.2],[8,1,.2]],yu:[]};
// kurt: ilk yedi parçacık aynı sırada (kalça, göğüs, omuzlar, sağrılar, baş); patiler ayrı kemik
const KURT={N:['Back','Torso3','FrontUpperLegL','FrontUpperLegR','BackLegL','BackLegR','Head','FrontLowerLegL','FrontLowerLegR','IKFrontLegL','IKFrontLegR','BackUpperLegL','BackUpperLegR','BackLowerLegL','BackLowerLegR','IKBackLegL','IKBackLegR','Tail4','Tail8'],
 R:[.13,.14,.07,.07,.07,.07,.09,.05,.05,.05,.05,.05,.05,.04,.04,.05,.05,.05,.04],boy:.6,kok:'Back',
 KEM:[['Back','L'],['Torso','M'],['Torso2','U'],['Torso3','U'],['Neck1',[1,6,'U']],...['L','R'].flatMap((s,i)=>[['FrontShoulder'+s,'U'],['FrontUpperLeg'+s,[2+i,7+i,'U']],['FrontLowerLeg'+s,[7+i,9+i,'FrontUpperLeg'+s]],['BackShoulder'+s,'L'],['BackLeg'+s,[4+i,11+i,'L']],['BackUpperLeg'+s,[11+i,13+i,'BackLeg'+s]],['BackLowerLeg'+s,[13+i,15+i,'BackUpperLeg'+s]]]),['Tail1',[0,17,'L']],['Tail2','Tail1'],['Tail3','Tail1'],['Tail4',[17,18,'Tail1']]],
 ek:[['IKFrontLegL',9,'FrontLowerLegL'],['IKFrontLegR',10,'FrontLowerLegR'],['IKBackLegL',15,'BackLowerLegL'],['IKBackLegR',16,'BackLowerLegR']],
 C:[[2,7],[7,9],[3,8],[8,10],[4,11],[11,13],[13,15],[5,12],[12,14],[14,16],[0,17],[17,18]],A:[[2,7,9,.55],[3,8,10,.55],[4,11,13,.6],[5,12,14,.6],[11,13,15,.6],[12,14,16,.6]],K:[[9,10,.1],[15,16,.1],[17,1,.45]],yu:[[2,9],[3,10],[4,15],[5,16],[4,13],[5,14]]};
const a=V(),b=V(),c=V(),m4=new T.Matrix4(),Q=()=>new T.Quaternion(),t1=Q(),t2=Q(),h=1/60;
const taban=(P,i,j,k,l,q)=>{a.copy(P[j]).sub(P[i]).normalize();b.copy(P[l]).sub(P[k]);b.addScaledVector(a,-a.dot(b)).normalize();c.crossVectors(b,a);return q.setFromRotationMatrix(m4.makeBasis(b,a,c))};
export class Bez{
 // hiz: gövdenin o anki hızı; it: darbe [x,z,y]
 constructor(u,hiz,it){this.u=u;const T0=this.T=u.kind==='kurt'?KURT:IN,{N,KEM}=T0,kurt=T0===KURT;this.n=N.length;this.t=0;this.dur=0;this.art=0;u.o.updateMatrixWorld(true);this.B={};for(const[n]of KEM){const k=u.bone(n);this.B[n]={k,q0:k.getWorldQuaternion(Q()),q:Q(),yl:k.quaternion.clone(),yp:k.position.clone()}}
  this.P=N.map(n=>u.bone(n).getWorldPosition(V()));const g=u.bone('Head').getWorldQuaternion(Q());this.E=T0.ek.map(([n,i,d])=>{const k=u.bone(n);return{k,i,d,q0:k.getWorldQuaternion(Q()),yl:k.quaternion.clone(),yp:k.position.clone()}});if(kurt)this.P[6].addScaledVector(a.copy(this.P[6]).sub(this.P[1]).normalize(),.12);else this.P[6].add(V(0,.1,0).applyQuaternion(g));
  const y0=u.o.position.y,sx=Math.cos(u.yaw),sz=-Math.sin(u.yaw),yd=kurt?((it[0]*sx+it[1]*sz||Math.random()-.5)<0?-1:1)*1.7:0;this.O=this.P.map(p=>{const w=Math.max(0,p.y-y0)/T0.boy,v=V(hiz[0]+(it[0]+sx*yd)*w+(Math.random()-.5)*.7,(it[2]||0)*(.1+.9*w),hiz[1]+(it[1]+sz*yd)*w+(Math.random()-.5)*.7);return p.clone().addScaledVector(v,-h)});
  const s=(i,j,k=1)=>[i,j,this.P[i].distanceTo(this.P[j]),k];this.C=[s(0,1),s(1,2),s(1,3),s(2,3),s(0,4),s(0,5),s(4,5),s(1,4,.35),s(1,5,.35),s(2,4,.3),s(3,5,.3),s(2,5,.3),s(3,4,.3),s(1,6),s(2,6,.4),s(3,6,.4),...T0.C.map(([i,j])=>s(i,j)),...T0.yu.map(([i,j])=>s(i,j,.03))];
  const d=(i,k,j,o)=>[i,j,(this.P[i].distanceTo(this.P[k])+this.P[k].distanceTo(this.P[j]))*o];this.A=[...T0.A.map(q=>d(...q)),...T0.K,[6,0,this.P[6].distanceTo(this.P[0])*.72]];
  this.L0=taban(this.P,0,1,4,5,Q());this.U0=taban(this.P,0,1,2,3,Q());this.D0=KEM.map(([,k])=>Array.isArray(k)?this.P[k[1]].clone().sub(this.P[k[0]]).normalize():null);this.G={L:Q(),M:Q(),U:Q()}}
 adim(){const P=this.P,O=this.O,R=this.T.R,m=this.n,insan=this.T===IN;for(let i=0;i<m;i++){const p=P[i],o=O[i],x=p.x,y=p.y,z=p.z;p.x+=(x-o.x)*.992;p.y+=Math.max(-.25,(y-o.y)*.996)-9.81*h*h;p.z+=(z-o.z)*.992;o.set(x,y,z)}
  for(let n=0;n<7;n++){for(const[i,j,L,k]of this.C){const p=P[i],q=P[j],dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,d=Math.hypot(dx,dy,dz)||1e-4,f=(d-L)/d*.5*k;p.x+=dx*f;p.y+=dy*f;p.z+=dz*f;q.x-=dx*f;q.y-=dy*f;q.z-=dz*f}
   for(const[i,j,L]of this.A){const p=P[i],q=P[j],dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,d=Math.hypot(dx,dy,dz)||1e-4;if(d<L){const f=(d-L)/d*.5;p.x+=dx*f;p.y+=dy*f;p.z+=dz*f;q.x-=dx*f;q.y-=dy*f;q.z-=dz*f}}
   // diz geriye kırılmaz
   if(insan){a.copy(P[1]).sub(P[0]);b.copy(P[5]).sub(P[4]);c.crossVectors(b,a).normalize().multiplyScalar(this.yon??(this.yon=(()=>{const y=this.u.yaw;return c.x*Math.sin(y)+c.z*Math.cos(y)<0?-1:1})()));
   for(const[i,j,k]of[[4,11,13],[5,12,14]]){const m=(P[j].x-(P[i].x+P[k].x)/2)*c.x+(P[j].y-(P[i].y+P[k].y)/2)*c.y+(P[j].z-(P[i].z+P[k].z)/2)*c.z;if(m<.02){const f=(.02-m)*.5;P[j].addScaledVector(c,f);P[i].addScaledVector(c,-f*.5);P[k].addScaledVector(c,-f*.5)}}}
   for(let i=0;i<m;i++){const p=P[i],y=this.Y[i]+R[i];if(p.y<y){p.y=y;if(!n){const o=O[i];o.x+=(p.x-o.x)*.38;o.z+=(p.z-o.z)*.38;o.y=y-Math.max(0,o.y-y)*.12}}}}
 }
 tick(dt){if(this.uyku)return;this.t+=dt;this.art=Math.min(.1,this.art+dt);let n=0;while(this.art>=h&&n++<6){this.art-=h;if(!this.Y||!(this.say=(this.say||0)+1&1))this.Y=this.P.map(p=>H(p.x,p.z));this.adim()}
  if(!n)return;let v=0;for(let i=0;i<this.n;i++)v=Math.max(v,this.P[i].distanceToSquared(this.O[i]));this.dur=v<9e-6?this.dur+dt:0;this.poz();if(this.dur>.35||this.t>5)this.uyku=1}
 poz(){const KEM=this.T.KEM,kk=this.T.kok,P=this.P,G=this.G,B=this.B,u=this.u;taban(P,0,1,4,5,G.L).multiply(t1.copy(this.L0).invert());taban(P,0,1,2,3,G.U).multiply(t1.copy(this.U0).invert());G.M.copy(G.L).slerp(G.U,.5);
  KEM.forEach(([n,k],i)=>{const o=B[n];if(!Array.isArray(k)){o.q.copy(G[k]||B[k].q);return}const us=G[k[2]]||B[k[2]].q;a.copy(this.D0[i]).applyQuaternion(us);b.copy(P[k[1]]).sub(P[k[0]]).normalize();o.q.setFromUnitVectors(a,b).multiply(us)});
  const kok=B[kk].k.parent;kok.updateWorldMatrix(true,false);kok.getWorldQuaternion(t2);B[kk].k.position.copy(kok.worldToLocal(a.copy(P[0])));
  for(const[n]of KEM){const o=B[n];o.w=(o.w||Q()).copy(o.q).multiply(o.q0);const us=B[o.k.parent.name];o.k.quaternion.copy(us?us.w:t2).invert().multiply(o.w)}
  for(const e of this.E){const p=e.k.parent;p.updateWorldMatrix(true,false);p.getWorldQuaternion(t2);e.k.position.copy(p.worldToLocal(a.copy(P[e.i])));e.k.quaternion.copy(t2.invert().multiply(B[e.d].q).multiply(e.q0))}}
 bit(){for(const n in this.B){const o=this.B[n];o.k.quaternion.copy(o.yl);o.k.position.copy(o.yp)}for(const o of this.E){o.k.quaternion.copy(o.yl);o.k.position.copy(o.yp)}}}
