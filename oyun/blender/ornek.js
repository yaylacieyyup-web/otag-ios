import*as T from'three';import{tex,sway,H}from'./world.js';
export const ORN=typeof location!=='undefined'&&/ornek/.test(location.search);
if(ORN){// ortak renk havası: ton eşlemeden sonra ılık ışık, serin gölge, yatışmış yeşil
T.ShaderChunk.tonemapping_fragment+=`
#if defined(TONE_MAPPING)
{vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.2126,.7152,.0722)),g=clamp((c.g-max(c.r,c.b))*5.,0.,1.),b=clamp((c.b-c.r)*2.2,0.,1.);
c=mix(c,vec3(l),.03+.27*g+.12*b);c*=mix(vec3(1.),vec3(1.09,1.,.80),g*.75);
c=mix(c*vec3(.93,.97,1.06),c*vec3(1.075,1.005,.90),smoothstep(.02,.45,l));c=c*.985+.007;gl_FragColor.rgb=c;}
#endif
`}
let MT;async function malz(){const t=async(a)=>{const[m,n]=await Promise.all([tex(a+'.webp',1),tex(a+'_n.webp',0)]);m.anisotropy=8;n.anisotropy=4;return{map:m,normalMap:n}},S=o=>new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide,color:new T.Color(3,2.92,2.8),envMapIntensity:1.75,...o});
 const[a,b,c]=await Promise.all(['btas','bsiva','bahsap'].map(t));return{tas:S({...a,normalScale:new T.Vector2(.95,.95)}),siva:S({...b,color:new T.Color(4.3,4.35,4.7),normalScale:new T.Vector2(.9,.9)}),ahsap:S({...c,roughness:.82,color:new T.Color(5.4,5.0,4.6)}),duz:S({roughness:.78}),yaprak:S({roughness:.6}),kumas:S({}),ot:S({}),alev:new T.MeshBasicMaterial({color:new T.Color(5,1.7,.35),side:T.DoubleSide}),
 yer:new T.MeshBasicMaterial({color:'#1a0f08',vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}}
export async function parca(ad){MT??=malz();const M=await MT,b=await(await fetch('assets/'+ad+'.bin')).arrayBuffer(),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,G=new T.Group();
 for(const k in h){const q=h[k],V=new DataView(b,o+q.v),P=new Float32Array(q.n*3),U=new Float32Array(q.n*2),N=new Int8Array(q.n*3),yr=k==='yer',C=yr?new Float32Array(q.n*4):new Float32Array(q.n*3);
  for(let i=0;i<q.n;i++){const z=i*20;for(let j=0;j<3;j++){P[i*3+j]=V.getUint16(z+j*2,true)/65535*q.sp[j]+q.lo[j];N[i*3+j]=V.getInt8(z+12+j);const c=V.getUint8(z+16+j)/255;if(!yr)C[i*3+j]=c*c}if(yr){const c=V.getUint8(z+16)/255;C[i*4]=C[i*4+1]=C[i*4+2]=1;C[i*4+3]=Math.min(.82,c*c*2*1.05);P[i*3+1]=.05}for(let j=0;j<2;j++)U[i*2+j]=V.getUint16(z+8+j*2,true)/65535*q.us+q.uo[j]}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setAttribute('color',new T.BufferAttribute(C,yr?4:3));g.setIndex(new T.BufferAttribute(new Uint32Array(b.slice(o+q.i,o+q.i+q.m*4)),1));const m=new T.Mesh(g,M[k]);m.castShadow=!yr&&k!=='alev';m.receiveShadow=!yr;m.name=k;G.add(m)}return G}
export async function kur(scene,K){const g=new T.Group();g.position.set(K.x,K.h,K.z);const[a,b,c]=await Promise.all(['ev','kapi','ev2'].map(parca));a.position.set(32,0,9.5);a.rotation.y=Math.PI;b.position.set(46,0,0);b.rotation.y=Math.PI/2;c.position.set(33.5,0,-10);g.add(a,b,c);scene.add(g);return g}
