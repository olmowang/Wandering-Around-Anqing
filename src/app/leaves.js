// One atlas of distant whole-tree silhouettes and another of individual sprays.
// The same oriented quads and coverage are used by the shadow pass.
import * as T from '../lib/three.js'
import {uniform} from './model.js'
const prefix=`
 attribute vec4 treeCenter;
 attribute vec4 form;
 uniform vec3 uNearTrees;
 varying float vTone;
 varying vec3 vLeafNormal;
`
const start=`
 float h=treeCenter.w;
 vec3 center=treeCenter.xyz;
 vec3 polar=cameraPosition-center;
 vec3 viewDir=normalize(polar);
 vec3 side=normalize(vec3(polar.z+.001,0.,-polar.x));
 vec3 upper=normalize(cross(viewDir,side));
 float tilt=smoothstep(.36,.91,viewDir.y);
 float topView=step(.688,viewDir.y);
 float mirror=step(.49,fract(form.y*12.13));
 float variant=floor(mod(form.y*14.,2.));
 vec2 leafUv=vec2(mix(uv.x,1.-uv.x,mirror),uv.y);
 vTone=form.w;
 vec3 vertical=normalize(mix(vec3(0.,1.,0.),upper,tilt));
`
const far=`
 float layer=mix(variant,2.,topView);
 vMapUv=(vec2(form.x,2.-layer)+leafUv)*vec2(.25,1./3.);
 center.y+=h*mix(.46,.63,tilt);
 bool close=distance(treeCenter.xyz,uNearTrees)<AQ_TREE_RADIUS;
 if(close)h=0.;
 // Desaturate and keep the coarse stand just behind the finer leaf cards.
 vTone*=mix(.495,.532,topView);
`
const close=`
 vMapUv=(vec2(form.x,1.-variant)+leafUv)*vec2(.25,.5);
 float willow=1.-step(.4,abs(form.x-1.));
 float r=(fract(form.y*7.391)-.5)*mix(1.82,.118,willow);
 vertical=normalize(mix(upper,vertical,willow*.95));
 vec3 A=cos(r)*side+sin(r)*vertical;vertical=cos(r)*vertical-sin(r)*side;side=A;
`
const end=`
 vec3 transformed=center+h*(side*position.x*form.z+vertical*position.y);
 // A biased leaf normal gives a little transmission to the shaded side.
 vLeafNormal=normalize(vec3(0.,.592,0.)+position.y*vertical+.79*position.x*side+.433*viewDir);
`
export function foliage(env,texture,local=false){
 const radius=env.portable?52:70
 const near=uniform(env,'nearTrees',new T.Vector3(0,-1e4,0))
 const shader=start+(local?close:far.replace('AQ_TREE_RADIUS',radius+'.'))+end
 const vertex=s=>{
  s.uniforms.uNearTrees=near
  s.vertexShader=prefix+s.vertexShader.replace('#include <begin_vertex>',shader)
 }
 const depth=new T.MeshDepthMaterial({map:texture,depthPacking:T.RGBADepthPacking,alphaTest:local?.496:.42,side:T.DoubleSide})
 depth.onBeforeCompile=vertex
 depth.customProgramCacheKey=()=>local?'local-dapple':'distant-dapple'
 const opt={map:texture,alphaTest:local?.277:.334,side:T.FrontSide,alphaToCoverage:true}
 const mat=local?new T.MeshLambertMaterial(opt):new T.MeshBasicMaterial(opt)
 mat.shadowSide=T.DoubleSide
 mat.userData.depth=depth
 mat.customProgramCacheKey=()=>local?'crown-near-4':'crown-wide-4'
 mat.onBeforeCompile=s=>{
  vertex(s)
  s.uniforms.uNight=uniform(env,'night',0);s.uniforms.uDusk=uniform(env,'dusk',0)
  s.fragmentShader='uniform float uDusk;uniform float uNight;varying float vTone;varying vec3 vLeafNormal;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb*=vTone;
   `+(local?`
   diffuseColor.rgb*=vec3(1.22,1.07,1.01);
   `:`
   diffuseColor.rgb*=mix(mix(vec3(1.03,.926,1.15),vec3(1.20,.61,.417),uDusk),vec3(.058,.091,.167),uNight);
   `))
  if(local)s.fragmentShader=s.fragmentShader
   .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(mat3(viewMatrix)*vLeafNormal);')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(.12,.149,.09),vec3(.018,.039,.063),uNight);')
 }
 return mat
}
