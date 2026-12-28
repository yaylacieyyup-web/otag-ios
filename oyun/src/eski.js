// yıpranmış görünüm: ortak renk havası ve yapı yüzeylerinde kir, akıntı, yosun
import * as T from 'three';import {havaEk} from './world.js';
T.ShaderChunk.tonemapping_fragment+=`
#if defined(TONE_MAPPING)
{vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.2126,.7152,.0722)),g=clamp((c.g-max(c.r,c.b))*5.,0.,1.),b=clamp((c.b-c.r)*2.2,0.,1.);
c=mix(c,vec3(l),.04+.36*g+.12*b);c*=mix(vec3(1.),vec3(1.12,.99,.80),g*.85);
c=mix(c*vec3(.93,.97,1.06),c*vec3(1.075,1.005,.90),smoothstep(.02,.45,l));gl_FragColor.rgb=c*.985+.007;}
#endif
`;
// kir: dipte toprak, akı: yukarıdan inen izler, yos: yosun, leke: geniş ton oynaması
export const eskit=(m,{kir=.5,aki=.3,yos=.3,leke=.3}={})=>{m.onBeforeCompile=s=>{havaEk(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vEy;varying vec3 vEw,vEn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvEy=position.y;vEw=(modelMatrix*vec4(position,1.)).xyz;vEn=mat3(modelMatrix)*normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vEy;varying vec3 vEw,vEn;').replace('#include <color_fragment>',`#include <color_fragment>
{float yu=smoothstep(.25,.8,abs(normalize(vEn).y)),ky=vEw.x*.83+vEw.z*.71;vec2 dv=mix(vec2(ky,vEw.y),vEw.xz,yu);
float n1=hvn(dv*.55),n2=hvn(dv*2.3+9.),n3=hvn(dv*7.1+3.);
diffuseColor.rgb*=1.+${leke.toFixed(2)}*((n1*.65+n2*.35)*1.7-.85);
float dp=(1.-yu)*smoothstep(1.25+n1*.7,-.05,vEy+n2*.35-.1);diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.41,.32),dp*${kir.toFixed(2)});
float ak=(1.-yu)*smoothstep(.56,.86,hvn(vec2(ky*3.3,vEw.y*.28))*.75+n3*.25);diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.47,.42),ak*${aki.toFixed(2)});
float ys=smoothstep(.55,.8,n1*.5+n2*.35+n3*.15+yu*.10+(1.-yu)*smoothstep(1.4,0.,vEy)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.33))*vec3(.82,1.02,.42),ys*${yos.toFixed(2)});}`)};
 m.customProgramCacheKey=()=>['esk',kir,aki,yos,leke].join();return m};
