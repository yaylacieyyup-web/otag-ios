// Blender'da yapılan yapılar: tek pakette yakın ve uzak halleri
import * as T from 'three';
const UZK=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches?.7:1;
let H=null,O=0,B=null,MT=null;const GE=new Map();
export const YP=()=>!!H;
export async function yapiYukle(X){try{let b=await(await fetch('assets/yapi.bin')).arrayBuffer();const u=new Uint8Array(b,0,2);if(u[0]===31&&u[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const n=new DataView(b).getUint32(0,true);H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));O=4+n;B=b}catch(e){H=null;return}
 const S=(c,o)=>new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide,color:new T.Color(...c),envMapIntensity:1.6,...o}),v=q=>new T.Vector2(q,q);
 MT={tas:S([2.5,2.42,2.3],{map:X.btas,normalMap:X.btasN,normalScale:v(1)}),siva:S([2.9,2.85,2.9],{map:X.bsiva,normalMap:X.bsivaN}),ahsap:S([4,3.7,3.4],{map:X.bahsapD,normalMap:X.bahsapDN,roughness:.85}),kir:S([2.5,2.4,2.3],{map:X.bkir,normalMap:X.bkirN}),kece:S([1.95,1.82,1.6],{map:X.kece,normalMap:X.keceN,normalScale:v(1.3)}),renk:S([2.9,2.85,2.75],{roughness:.8}),sancak:S([2.9,2.85,2.75]),
  yer:new T.MeshBasicMaterial({color:'#1a0f08',vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};
 MT.sancakM=MT.sancak.clone();MT.sancakM.color.setRGB(1.25,2.6,1);MT.sancakM.onBeforeCompile=s=>{T.Material.prototype.onBeforeCompile.call(MT.sancakM,s);s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float k=step(diffuseColor.g*2.2,diffuseColor.r);diffuseColor.b+=k*diffuseColor.r*1.15;}')};MT.sancakM.customProgramCacheKey=()=>'mor';MT.kece2=MT.kece.clone();MT.kece2.color.setRGB(1.5,1.32,1.02)}
// ayar: [yarıçap, duvar] çadırı istenen ölçüye uydurur
function geo(ad,l,k,ay){const key=ad+l+k+(ay||'');let g=GE.get(key);if(g)return g;const[a,n,i,m,lo,sp,uo,us]=H[ad][l][k],V=new DataView(B,O+a),P=new Float32Array(n*3),U=new Float32Array(n*2),N=new Int8Array(n*3),yr=k==='yer',C=new Float32Array(n*(yr?4:3));
 for(let q=0;q<n;q++){const z=q*20;for(let j=0;j<3;j++){P[q*3+j]=V.getUint16(z+j*2,true)/65535*sp[j]+lo[j];N[q*3+j]=V.getInt8(z+12+j);if(!yr){const c=V.getUint8(z+16+j)/255;C[q*3+j]=c*c}}
  if(yr){const c=V.getUint8(z+16)/255;C[q*4]=C[q*4+1]=C[q*4+2]=1;C[q*4+3]=Math.min(.8,c*c*2.05);P[q*3+1]=.045}
  if(ay){const[R,W]=ay,x=P[q*3],y=P[q*3+1],w=P[q*3+2],r=Math.hypot(x,w)||1e-6,e=(r<2.5?r*R/2.5:R+(r-2.5)*.75)/r;P[q*3]=x*e;P[q*3+2]=w*e;if(!yr)P[q*3+1]=y<1.9?y*W/1.9:W+(y-1.9)*R/2.5}
  for(let j=0;j<2;j++)U[q*2+j]=V.getUint16(z+8+j*2,true)/65535*us+uo[j]}
 g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setAttribute('color',new T.BufferAttribute(C,yr?4:3));const I=B.slice(O+i,O+i+m*(n<65536?2:4));g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(I):new Uint32Array(I),1));g.computeBoundingSphere();g.dispose=()=>{};GE.set(key,g);return g}
// yakında ayrıntılı, uzakta hafif; küçük eşya çok uzakta hiç çizilmez
export function yapiKur(ad,{ay,mor,koyu,uz=46,son=0}={}){uz*=UZK;const L=new T.LOD();for(const l of[0,1]){const g=new T.Group();for(const k in H[ad][l]){const m=new T.Mesh(geo(ad,l,k,ay),k==='sancak'&&mor?MT.sancakM:k==='kece'&&koyu?MT.kece2:MT[k]);m.receiveShadow=k!=='yer';m.castShadow=k!=='yer';if(k==='yer')m.renderOrder=1;g.add(m)}L.addLevel(g,l?uz:0,.08)}if(son)L.addLevel(new T.Object3D(),son,.05);L.userData.yapi=ad;return L}
// aynı parçadan çok varsa (sur gibi) tek gövdede birleştirir; L: [{ad,m}]
export function yapiDizi(L,{uz=46,mor}={}){uz*=UZK;const O=new T.Vector3(),t=new T.Vector3(),n=new T.Matrix3(),D=new T.LOD();for(const q of L)O.add(t.setFromMatrixPosition(q.m));O.divideScalar(L.length);
 for(const l of[0,1]){const g=new T.Group(),K={};for(const q of L)for(const k in H[q.ad][l])if(k!=='yer')(K[k]??=[]).push([geo(q.ad,l,k),q.m]);
  for(const k in K){let N=0,I=0;for(const[e]of K[k]){N+=e.attributes.position.count;I+=e.index.count}const P=new Float32Array(N*3),R=new Int8Array(N*3),U=new Float32Array(N*2),C=new Float32Array(N*3),X=new Uint32Array(I);let a=0,b=0;
   for(const[e,m]of K[k]){const A=e.attributes,c=A.position.count,x=e.index.array;n.getNormalMatrix(m);for(let i=0;i<c;i++){t.fromBufferAttribute(A.position,i).applyMatrix4(m).sub(O).toArray(P,(a+i)*3);t.fromBufferAttribute(A.normal,i).applyMatrix3(n).normalize();R[(a+i)*3]=t.x*127;R[(a+i)*3+1]=t.y*127;R[(a+i)*3+2]=t.z*127}U.set(A.uv.array,a*2);C.set(A.color.array,a*3);for(let i=0;i<x.length;i++)X[b+i]=x[i]+a;a+=c;b+=x.length}
   const f=new T.BufferGeometry();f.setAttribute('position',new T.BufferAttribute(P,3));f.setAttribute('normal',new T.BufferAttribute(R,3,true));f.setAttribute('uv',new T.BufferAttribute(U,2));f.setAttribute('color',new T.BufferAttribute(C,3));f.setIndex(new T.BufferAttribute(X,1));f.computeBoundingSphere();const m=new T.Mesh(f,k==='sancak'&&mor?MT.sancakM:MT[k]);m.castShadow=m.receiveShadow=true;g.add(m)}
  D.addLevel(g,l?uz:0,.08)}D.position.copy(O);D.userData.yapi='dizi';return D}
// kent ve obalardaki eşya takımları: [ad, yarıçap]
export const ESYA={p_fici:1.15,p_odun:1.3,p_sepet:1.1,p_cam:.3,p_kabak:.9,p_saman:1.35,kagni:1.7};
