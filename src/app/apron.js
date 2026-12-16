import {pools} from './glow.js'
import * as T from '../lib/three.js'
import {swatch} from './finishes.js'
export function aprons(env,s){
 if(!env.apron){
  const active={value:0}
  const tex=new T.TextureLoader().load('data/apron.webp',()=>{active.value=1;env.invalidate?.()})
  tex.anisotropy=4
  env.apron={mask:{value:tex},active}
 }
 s.uniforms.uLots=env.apron.mask
 s.uniforms.uLotsLoaded=env.apron.active
}
export const apronUniform=`
 uniform sampler2D uLots;
 uniform float uLotsLoaded;
 vec3 parcels(vec2 p){
  vec2 uv=(p-vec2(-3160.,1180.))/vec2(3379.2,1996.8);
  vec2 border=min(uv,1.-uv);
  return texture2D(uLots,vec2(uv.x,1.-uv.y)).rgb*smoothstep(.003,.026,min(border.x,border.y))*uLotsLoaded;
 }
`
export const apronDetail=`
 vec3 paving=parcels(vLand);
 if(paving.r>.024||paving.g>.013){
  vec2 s=vec2(vLand.x*.96593+vLand.y*.25882,-vLand.x*.25882+vLand.y*.96593);
  float historic=smoothstep(.22,.9,paving.b);
  vec2 pitch=mix(vec2(2.733,2.08),vec2(.72,.393),historic);
  vec2 tile=s/pitch;tile.x+=.5*mod(floor(tile.y),2.)*step(.5,historic);
  vec2 fw=max(vec2(.001),fwidth(tile)*.5);
  vec2 grid=abs(fract(tile+.5)-.5);
  vec2 seam=1.-smoothstep(.005/pitch-fw,.005/pitch+fw,grid);
  float detail=1.-smoothstep(.048,.53,max(fw.x,fw.y));
  float gap=max(seam.x,seam.y)*detail;
  float dye=sin(dot(floor(tile),vec2(83.07,91.526)))*.064*detail;
  vec3 concrete=mix(vec3(.351,.344,.323),vec3(.307,.286,.252),historic);
  concrete*=1.+dye-gap*.451+gravel.g*.176+gravel.r*.173+gravel.b*.333+herb.r*.275+herb.g*.195;
  diffuseColor.rgb=mix(diffuseColor.rgb,concrete,.927*paving.r*(1.-nearRiver));
  diffuseColor.rgb*=max(.39,1.-.665*paving.g);
 }
`
export function markingMaterial(env){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,polygonOffset:true,polygonOffsetFactor:-1.42,polygonOffsetUnits:-6,side:T.DoubleSide})
 const t=swatch(env)
 m.onBeforeCompile=s=>{
  aprons(env,s)
  s.uniforms.uMineral={value:t}
  s.vertexShader='attribute vec2 styleId;varying vec3 vGroundMark;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGroundMark=vec3(position.xz,styleId.x);')
  s.fragmentShader=apronUniform+'uniform sampler2D uMineral;varying vec3 vGroundMark;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=vGroundMark.xy;
   vec3 grain=texture2D(uMineral,p*.375).rgb-.5;
   vec3 field=texture2D(uMineral,p*.073+vec2(.04,.27)).rgb-.5;
   float k=1.-smoothstep(145.,435.,length(vViewPosition));
   float dust=grain.r*.107+grain.g*.393+grain.b*.707+field.r*.174+field.g*.25;
   if(abs(vGroundMark.z-31005.)<.5){
    diffuseColor.rgb=vec3(.149,.156,.158)*(1.+dust*k);
   }else if(abs(vGroundMark.z-31006.)<.5){
    diffuseColor.rgb=vec3(.778,.782,.729)*(1.-k*.38*smoothstep(.09,.376,grain.b+field.b*.28));
   }else diffuseColor.rgb*=1.+k*dust*.69;
   diffuseColor.rgb*=1.-.428*parcels(p).g;
  `)
  pools(env,s,1.02,true)
 }
 return m
}
