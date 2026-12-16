import * as T from '../lib/three.js'
import {uniform} from './model.js'

// The opaque surface is the glass plane. Cabinet, side walls, floor and the
// back wall are separate ray intersections. Furniture is original illustration.
const kinds=[7,1,2,7,2,7,7,3,2,1,5,6,5,2,0,7,0,4,4,6,7,5,3,5,7,1,2,4,7,6,3,4]
export function showInside(K,f,x,y,z,w,h,plate,seed){
 if(w<1||h<1.25)return
 const index=kinds[plate]??6
 // The third basis vector of an instanced plane does not change its size.
 const style=index+1+8*(seed%7)
 K.add('display',...f.world(x,y,z),w,h,style,0xffffff,Math.atan2(f.si,f.co),'display')
}
const vert=`
 varying vec2 vPane;
 varying vec3 vVisit;
 varying vec2 vExtent;
 varying float vKind;
`
const frag=`
 uniform sampler2D uShelf;
 uniform float uNight;
 uniform float uDusk;
 uniform float uIllustrated;
 vec4 shelfTile(float tile,vec2 coord){
  vec2 origin=vec2(mod(tile,4.),3.-floor(tile*.25));
  vec2 c=(origin+clamp(coord,vec2(.006,.008),vec2(.994,.992)))*.25;
  return texture2D(uShelf,c);
 }
 vec3 boutique(vec2 p){
  float id=mod(vKind,8.);
  float seed=floor(vKind*.125);
  vec2 ratio=-vVisit.xy/max(.105,vVisit.z);
  vec2 r=ratio/vExtent;
  vec2 t=(step(vec2(0.),r)-p)/(r+vec2(.00001));
  t=max(t,vec2(.0));
  float deep=min(vExtent.x*.813,2.77)+.137*seed;
  float depth=min(deep,min(t.x,t.y));
  vec2 hit=p+r*depth;
  vec4 back=shelfTile(id,hit);
  vec4 cabinet=shelfTile(id+8.,p+r*(.36+seed*.056));
  vec2 card=p+r*(.36+seed*.056);
  float inside=min(min(card.x,card.y),min(1.-card.x,1.-card.y));
  float avail=smoothstep(.0,.021,inside);
  float q=depth/deep;
  float keyLight=.66+.29*cos(seed*82.7);
  vec3 shop=back.rgb*(.32+.32*keyLight);
  if(q<.99999){
    float footing=1.-smoothstep(.01,.124,min(hit.y,1.-hit.y));
    if(t.x<t.y){
      // Shelves project onto the side walls at glancing angles.
      vec4 side=shelfTile(id,vec2(fract(q*.86+.081),hit.y));
      vec3 cladding=mix(vec3(.158,.092,.056),side.rgb*.579,smoothstep(.0,.14,q));
      shop=cladding*(1.-.58*footing)*(.58+.28*sin(3.14159*q));
    }else{
      vec2 floorUV=vec2(hit.x,q);
      vec2 a=min(fract(floorUV*vec2(5.,4.)),1.-fract(floorUV*vec2(5.,4.)));
      float seams=1.-smoothstep(.002,.038,min(a.x,a.y));
      float shine=exp(-14.*(hit.x-.426)*(hit.x-.426));
      shop=vec3(.185,.147,.108)*(.45+.7*shine)*(1.-.22*seams);
      if(hit.y>.5){
       vec2 lamps=vec2(fract(hit.x*2.)-.5,fract(q*1.8)-.5);
       shop=vec3(.097,.069,.04)+vec3(1.,.64,.28)*exp(-54.*dot(lamps,lamps))*2.63;
      }
    }
    shop*=.64+.36*smoothstep(.0,.21,q);
  }
  shop=mix(shop,cabinet.rgb*(.59+keyLight*.30),cabinet.a*avail);
  // Glass reflection approximates the vertical rhythm of the opposite shop windows.
  vec2 coord=p*vExtent-ratio*2.23;
  float sky=smoothstep(.59,2.81,coord.y*.32-ratio.y*2.34);
  float pillar=smoothstep(.22,.45,abs(fract(coord.x*.288)-.5));
  vec3 refl=mix(vec3(.067,.082,.092),vec3(.398,.539,.621),sky)*(.67+.28*pillar);
  refl=mix(refl,vec3(.46,.252,.123),.35*uDusk);
  float fade=pow(1.-clamp(vVisit.z/length(vVisit),.0,1.),3.);
  float rim=smoothstep(.0,.078,min(min(p.x,p.y),min(1.-p.x,1.-p.y)));
  float on=.79+uDusk*.26+uNight*(.91+keyLight*.62);
  return mix(vec3(.029,.032,.03),mix(shop*on,refl*(1.-uNight*.79),.122+.54*fade)*(.56+.44*rim),uIllustrated);
 }
`
export function windowMaterial(env){
 const mat=new T.MeshStandardMaterial({roughness:.176,metalness:.09})
 const ready={value:0}
 const map=new T.TextureLoader().load('assets/shop-depth.webp',()=>{ready.value=1;env.invalidate?.()})
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mat.customProgramCacheKey=()=> 'aq-shop-interior-3'
 mat.onBeforeCompile=s=>{
  s.uniforms.uNight=uniform(env,'night',0)
  s.uniforms.uDusk=uniform(env,'dusk',0)
  s.uniforms.uShelf={value:map}
  s.uniforms.uIllustrated=ready
  s.vertexShader=vert+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vPane=uv;
   mat4 mount=modelMatrix*instanceMatrix;
   vec3 pos=(mount*vec4(position,1.)).xyz;
   vec3 toEye=cameraPosition-pos;
   vExtent=vec2(length(mount[0].xyz),length(mount[1].xyz));
   vVisit=vec3(dot(toEye,normalize(mount[0].xyz)),dot(toEye,normalize(mount[1].xyz)),dot(toEye,normalize(mount[2].xyz)));
   vKind=floor(length(mount[2].xyz)+.5)-1.;
  `)
  s.fragmentShader=vert+frag+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   diffuseColor.rgb=vec3(.019,.024,.029);
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=boutique(vPane);
   `)
 }
 return mat
}
