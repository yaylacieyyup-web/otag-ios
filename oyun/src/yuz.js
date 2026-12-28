// kişi görünümü: ten boyanmaz, yüz ayrıntılı dokudan gelir, konuşurken portre ışığı düşer
import * as T from 'three';
export const PI={pk:{value:0},pr:{value:new T.Color('#fff1dc')},pd:{value:new T.Vector3(-.52,.42,.74).normalize()},pg:{value:0}};
const bos=(()=>{const t=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1);t.needsUpdate=true;return t})();
const COM=`#include <common>
uniform sampler2D yzT;uniform float yzV,pk,pg,elV;uniform vec3 pr,pd;float yB,yTen,yGz;`;
const MAP=`{vec2 k=vMapUv;yB=step(k.x,.5)*step(k.y,.5);vec4 c=texture2D(map,k);vec2 h=k*2.;
if(yzV>.5){vec4 q=textureGrad(yzT,h,dFdx(h),dFdy(h));c=mix(c,q,yB);}
float el=step(.5,k.x)*step(k.y,.5)*smoothstep(.34,.5,c.r)*smoothstep(.26,.33,c.g/max(c.r,.01))*(1.-smoothstep(.62,.72,c.g/max(c.r,.01)));
yTen=max(yB,el);yGz=yB*(1.-smoothstep(.040,.062,length((h-vec2(.2627,.932))*vec2(1.,1.))));
float m=max(diffuse.r,max(diffuse.g,diffuse.b));
diffuseColor.rgb=c.rgb*mix(diffuse,vec3(smoothstep(-.02,.16,m)),yTen);diffuseColor.rgb*=1.-.52*yGz;}`;
const ROU=`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.2,yGz);`;
const ISK=`#include <lights_fragment_end>
if(pk>.001){float uz=1.-smoothstep(4.6,6.6,length(vViewPosition));float vr=dot(reflectedLight.directDiffuse,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.015);uz*=1.-.86*smoothstep(.12,.85,vr);float nl=dot(normal,pd);
vec3 w=vec3(clamp((nl+.32)/1.32,0.,1.));w*=w;w=mix(w,vec3(clamp((nl+.45)/1.45,0.,1.),w.g,w.b*.96),yTen*.55);
vec3 vd=normalize(vViewPosition);float kn=pow(1.-clamp(dot(normal,vd),0.,1.),3.);
float gu=mix(.62,1.,yTen);
reflectedLight.directDiffuse+=diffuseColor.rgb*pr*(w*gu+.10)*pk*uz;
reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.80,.88,1.)*kn*clamp(normal.x*.9+.25,0.,1.)*pk*.8*uz;
vec3 hv=normalize(pd+vd);float nh=max(dot(normal,hv),0.);
reflectedLight.directSpecular+=pr*pk*uz*(yGz*pow(nh,220.)*1.1+(yTen-yGz)*step(.5,yB)*pow(nh,18.)*.045);}`;
export function kisiMal(m,hava,tex){const u={yzT:{value:tex||bos},yzV:{value:tex?1:0},elV:{value:1}};m.yz=u;
 m.onBeforeCompile=s=>{hava(s);Object.assign(s.uniforms,u,PI);s.fragmentShader=s.fragmentShader.replace('#include <common>',COM).replace('#include <map_fragment>',MAP).replace('#include <roughnessmap_fragment>',ROU).replace('#include <lights_fragment_end>',ISK)};m.customProgramCacheKey=()=>'kisi';return m}
const D={},TL=new T.TextureLoader();
export function yuzYukle(k,f){if(D[k]){f(D[k]);return}TL.load(`assets/yuz_${k}.webp`,t=>{t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;D[k]=t;f(t)},undefined,()=>{})}
export const yuzTak=(u,k)=>yuzYukle(k,t=>u.m.traverse(m=>{const y=m.isMesh&&m.material.yz;if(y){y.yzT.value=t;y.yzV.value=1}}));
