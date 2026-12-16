import * as T from '../lib/three.js'
import {uniform} from './model.js'
import {rand} from './geo.js'
// Bulbs share the same instancing map at every distance. Dimensions are
// tied to the wire, with a tassel, a wooden shoe and collar and a wire loop.
function silk(env){
 if(!env.paintedSilk){
  const ready={value:0}
  const map=new T.TextureLoader().load('assets/silk.webp',()=>{ready.value=1;env.invalidate?.()})
  map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.anisotropy=2
  env.paintedSilk={map,ready}
 }
 return env.paintedSilk
}
function lanternMaterial(env,hi){
 const mat=new T.MeshStandardMaterial({roughness:.766})
 mat.customProgramCacheKey=()=>hi?'festival-brocade':'festival-plain'
 const paint=hi?silk(env):null
 mat.onBeforeCompile=s=>{
  s.uniforms.uNight=uniform(env,'night',0)
  s.uniforms.uPrint={value:paint?.map||null}
  s.uniforms.uDyed=paint?paint.ready:{value:0}
  s.vertexShader='varying vec4 vPaper;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float seed=mod(float(gl_InstanceID)*71.+floor(instanceMatrix[3].z*11.),151.);
   float variant=mod(seed,5.);
   float yn=clamp(position.y*5.27,-1.,1.);
   // Squat drums, upright ovals and two drop profiles in the same batch.
   bool gate=dot(instanceMatrix[3].xz-vec2(-2533.2,2376.7),vec2(.822803,.568326))<28.;
   float taper=gate?-.047:variant<1.?-.251:variant<2.?.237:variant>3.5?-.096:0.;
   if(gate)transformed.xz*=mix(.741,1.085,smoothstep(.062,.167,abs(position.y)));
   transformed.xz*=1.+taper*yn;
   vPaper=vec4(uv.x,position.y,gate?-1.:mod(floor(seed/5.),4.),seed);
  `)
  s.fragmentShader='uniform float uNight;uniform sampler2D uPrint;uniform float uDyed;varying vec4 vPaper;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float yo=vPaper.y,m=abs(yo);
   float aa=max(.0003,fwidth(vPaper.x));
   float localLight=1.-smoothstep(.002,.046,aa);
   float flower=clamp(yo*2.68+.5,0.,1.);
   vec2 uvPrint=vec2(vPaper.x,(3.-vPaper.z+flower)*.25);
   vec4 print=texture2D(uPrint,uvPrint);
   float rib=abs(fract(vPaper.x*12.+.5)-.5);
   float ribShade=1.-smoothstep(.004,.022+aa*6.5,rib);
   float bone=cos(vPaper.x*75.39822);
   float fold=cos(vPaper.x*452.38934)*.056*(1.-smoothstep(.001,.008,aa));
   bool gate=vPaper.z<-.5;
   vec3 shell=gate?vec3(1.,.581,.114):diffuseColor.rgb;
   float lightness=1.-smoothstep(.016,.18,m);
   float dye=smoothstep(.018,.192,yo);
   shell=mix(shell,vec3(1.,.821,.787),.441*dye);
   shell*=.88+.212*lightness-.387*smoothstep(.1,.201,-yo);
   float fade=1.-smoothstep(8.4,38.,length(vViewPosition));
   shell=mix(shell,print.rgb*vec3(.949,.889,.88),print.a*uDyed*fade*(gate?.382:.893));
   shell*=(1.-.62*localLight*ribShade)*(.974+localLight*(fold-.043*bone));
   vec3 edge=vec3(.126,.032,.018);
   float collar=1.-smoothstep(.003,.006,abs(m-.191));
   edge=mix(edge,vec3(.666,.353,.103),collar);
   float rim=smoothstep(.173,.176,m);
   vec3 light=mix(shell,edge,rim);
   if(gate)light=mix(light,vec3(.936,.521,.089),rim*.222);
   if(yo<-.226){
    float thread=mod(vPaper.w,11.);
    light=thread<2.?vec3(.985,.483,.033):thread<4.?vec3(.201,.007,.069):
          thread<5.?vec3(.017,.075,.076):vec3(.614,.009,.021);
    light*=.819+(.54*fold-.136*bone)*localLight;
    if(yo>-.261)light=edge;
   }
   if(yo>.217)light=vec3(.048,.043,.041);
   diffuseColor.rgb=light;
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   float glow=exp(-55.*yo*yo);
   float lampRadiance=.193+.173*glow+uNight*(.416+.834*glow);
   totalEmissiveRadiance+=light*lampRadiance*(1.-rim*.855)*(gate?.939:1.);
   totalEmissiveRadiance+=vec3(1.,.367,.118)*(.096*glow*uNight);
  `)
 }
 return mat
}
export function festival(env,mesh,points,hi){
 const profile=[[.001,-.429],[.011,-.426],[.009,-.271],[.005,-.265],[.019,-.249],[.012,-.237],[.003,-.235],[.003,-.219],[.031,-.217],[.047,-.19],[.053,-.178],[.072,-.171],[.141,-.124],[.179,-.073],[.191,-.022],[.189,.03],[.171,.083],[.131,.124],[.085,.161],[.055,.175],[.049,.186],[.047,.201],[.007,.205],[.004,.39]]
 const lathe=(list,n)=>new T.LatheGeometry(list.map(([x,y])=>new T.Vector2(x,y)),n)
 const choose=(ii,n)=>lathe(ii.map(i=>profile[i]),n)
 const near=lathe(profile,12),geo=choose([1,2,8,10,12,14,15,17,19,21,22,23],9)
 const mid=choose([1,2,10,12,14,16,19,22,23],7)
 const far=lathe([[.01,-.253],[.064,-.173],[.189,-.052],[.177,.076],[.064,.182],[.004,.205]],6)
 const mat=lanternMaterial(env,hi)
 const m=new T.Matrix4(),c=new T.Color(),v=new T.Vector3(),p=new T.Vector3(),e=new T.Quaternion(),r=new T.Euler()
 const colors=[0xf04136,0xf28c75,0xd3254e,0xffaaa0,0xeab0bd,0x45bf93,0x5cc5ee,0xbdeddc,0xd34773,0xf44b45,0xc584b5,0xf6c0a1,0x83c6d7,0x85d2b2,0xed4c4d]
 const groups=new Map()
 for(const row of points){
  const k=Math.floor((row[0]*.779+row[2]*.627)/9.24)
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(row)
 }
 const batches=[]
 for(const lamps of groups.values()){
  const batch=new T.InstancedMesh(geo,mat,lamps.length)
  for(const [i,[x,y,z,h,k]] of lamps.entries()){
   const seed=Math.round(z*131+x*75),w=h*(.793+.481*rand(seed+1))
   e.setFromEuler(r.set((rand(seed+11)-.5)*.194,rand(seed+7)*Math.PI*2,(rand(seed+12)-.5)*.238))
   v.set(w,h,w)
   // Pivot about the suspension eye, independent of the height of the body.
   p.set(0,-h*.39,0).applyQuaternion(e)
   p.set(p.x+x,p.y+y+h*.39,p.z+z)
   batch.setMatrixAt(i,m.compose(p,e,v));batch.setColorAt(i,c.setHex(colors[k]))
  }
  batch.userData.landmark=mesh.userData.landmark
  batch.userData.canopy=true
  batch.receiveShadow=true;batch.name='倒扒狮街花灯'
  batch.computeBoundingSphere();batches.push(batch);mesh.add(batch)
 }
 const update=()=>{
  const cam=env.camera
  const scale=env.renderer.domElement.height/(2*Math.tan(cam.fov*Math.PI/360))
  for(const batch of batches){
   const distance=batch.boundingSphere.distanceToPoint(cam.position)
   const pixels=scale*.426/Math.max(distance,1)
   batch.geometry=!hi?far:pixels>(batch.geometry===near?31:42)?near:pixels>(batch.geometry===geo?11:14)?geo:pixels>(batch.geometry===far?5.3:4.2)?mid:far
  }
 }
 mesh.userData.canopy={update,dispose(){near.dispose();geo.dispose();mid.dispose();far.dispose();mat.dispose()}}
 update()
}
