import {joinXinhe} from './renmin-bridge.js'
import {binjiang} from './longshan.js'
import {indexedBounds} from './occlusion.js'
import {riverStages,floodMargin} from './river.js'
import {decodeShore,landDetail,bankTexture,coastalDistance} from './shore.js'
import {aprons,apronUniform,apronDetail} from './apron.js'
import {roadStrips} from './road-strips.js'
import {buildSections} from './cross-sections.js'
import {swatch} from './finishes.js'
import {pools} from './glow.js'
import * as T from '../lib/three.js'
import {terrainGrid,roadGrade,roadAxis,clamp,rand} from './geo.js'
import {binary,json} from './io.js'
export {binary,json}
const UP=new T.Vector3(0,1,0)
function mesh(geo,mat,parent,order=0){
 const o=new T.Mesh(geo,mat)
 o.renderOrder=order;o.receiveShadow=true;parent.add(o);return o
}
function geoFrom(p,idx,norms=true){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(idx)g.setIndex(idx)
 if(norms)g.computeVertexNormals()
 return g
}
function terrain({x,z,d,w,h,box},env,tex,shore,bank){
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const {positions,weight,wet,tiles,count}=shore,uv=new Float32Array(count*2)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=j*w+i
  positions[k*3]=x[i];positions[k*3+1]=d[k]*.1;positions[k*3+2]=z[j]
  uv[k*2]=(x[i]-box[0])/(box[2]-box[0]);uv[k*2+1]=(-z[j]-box[1])/(box[3]-box[1])
 }
 for(let k=w*h;k<count;k++){
  uv[k*2]=(positions[k*3]-box[0])/(box[2]-box[0]);uv[k*2+1]=(-positions[k*3+2]-box[1])/(box[3]-box[1])
 }
 env.extra=floodMargin(shore,bank)
 shore.indexTiles(64,64)
 const base=geoFrom(positions,null,false)
 base.setAttribute('coast',new T.BufferAttribute(weight,2,true))
 base.setAttribute('uv',new T.BufferAttribute(uv,2))
 function gridIndices(x0,z0,x1,z1,step=1){
  const ids=[]
  for(let j=z0;j<z1;j+=step)for(let i=x0;i<x1;i+=step){
   if(wet[j*(w-1)+i])continue
   const a=j*w+i,b=a+Math.min(x1-i,step),c=a+Math.min(z1-j,step)*w,d=c+(b-a)
   ids.push(a,c,b,b,c,d)
  }
  if(x0===0&&z0===0&&x1===w-1&&z1===h-1){
   for(const p of shore.idx)ids.push(p)
  }else{
   const patch=tiles.get(z0*w+x0)
   if(patch)for(const p of patch)ids.push(p)
  }
  return new T.Uint32BufferAttribute(ids,1)
 }
 base.setIndex(gridIndices(0,0,w-1,h-1));base.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.97,metalness:0})
 const group=new T.Group();env.scene.add(group);group.name='山地与平原'
  // Each tile shares vertex attributes with the full mesh. Compute bounds from its own indices.
 for(let j=0;j<h-1;j+=64)for(let i=0;i<w-1;i+=64){
  const ix=Math.min(i+64,w-1),jz=Math.min(j+64,h-1)
  const g=new T.BufferGeometry()
  for(const a in base.attributes)g.setAttribute(a,base.getAttribute(a))
  const hi=gridIndices(i,j,ix,jz)
  if(!hi.count)continue
  g.setIndex(hi)
  indexedBounds(g)
  const patch=mesh(g,mat,group,-7);patch.userData.ground=true

 }
 env.ground=group;env.groundMat=mat
 const urban={value:tex},focus={value:tex},fine={value:0},active={value:0},gravel={value:swatch(env)}
 mat.onBeforeCompile=s=>{
  aprons(env,s)
  s.uniforms.uRegion0=env.bankRegion[0];s.uniforms.uRegion1=env.bankRegion[1]
  s.uniforms.uBank0=env.bankField[0];s.uniforms.uBank1=env.bankField[1];s.uniforms.uGravel=gravel;s.uniforms.uUrban=urban;s.uniforms.uUrbanWeight=active;s.uniforms.uFocus=focus;s.uniforms.uFine=fine
  s.vertexShader='attribute vec2 coast;varying vec2 vCoast;varying vec2 vLand;varying float vHeight;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLand=position.xz;vCoast=coast;vHeight=position.y;')
  s.fragmentShader='#define AQ_MIST_FACTOR (1.-.181*smoothstep(3250.,3850.,vLand.y))\n'+apronUniform+coastalDistance+'\nuniform sampler2D uGravel;varying vec2 vCoast;uniform sampler2D uUrban; uniform float uUrbanWeight;uniform sampler2D uFocus;uniform float uFine; varying vec2 vLand;varying float vHeight;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  vec2 loc=vec2((vLand.x+6640.)/14336.,1.-(6744.+vLand.y)/10752.);
  vec2 edge=min(loc,1.-loc);
  float inCity=smoothstep(.002,.046,min(edge.x,edge.y));
  vec3 urbanColor=texture2D(uUrban,loc).rgb;
  vec2 old=(loc*vec2(4096.,3072.)-vec2(768.,0.))/vec2(1472.,960.);
  vec2 rim=min(old,1.-old);
  float core=smoothstep(.007,.104,min(rim.x,rim.y))*uFine;
  diffuseColor.rgb=mix(diffuseColor.rgb,urbanColor,inCity*uUrbanWeight);
  diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(uFocus,old).rgb,core);
  ${landDetail}
  ${apronDetail}
  `)
  pools(env,s,.976,true)
 }
 function paint(name,u,v){
  new T.TextureLoader().load('data/'+name+'.webp',t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;u.value=t;v.value=1;env.invalidate?.()})
 }
 paint('focus',focus,fine);paint('metro',urban,active)
}
function waters(items,env){
 const lists=[env.extra],areas=new Map();delete env.extra
 for(const [type,name,level,parts] of items){
  const shell=parts.map(a=>a.map(([x,y])=>new T.Vector2(x,y)))
  const faces=T.ShapeUtils.triangulateShape(shell[0],shell.slice(1))
  const verts=shell.flat()
  for(const f of faces){
   let target=lists[0]
   if(type!=='yangtze'){
    const a=verts[f[0]],b=verts[f[1]],c=verts[f[2]]
    const id=Math.floor((a.x+b.x+c.x)/11928)+','+Math.floor((a.y+b.y+c.y)/11928)
    if(!areas.has(id))areas.set(id,[])
    target=areas.get(id)
   }
   for(const i of f){const v=verts[i];target.push(v.x,level+.09,-v.y)}
  }
 }
 const make=i=>new T.MeshStandardMaterial({color:i?0x549995:0x739f9f,roughness:.42,metalness:.09,side:T.DoubleSide})
 const mats=[make(0),make(1)]
 env.lakes=[]
 env.waters=lists.concat([...areas.values()]).map((positions,i)=>{
  const m=mesh(geoFrom(positions,null),mats[+!!i],env.scene,-5);m.userData.isWater=true
  if(i){m.geometry.computeBoundingBox();env.lakes.push(m)}
  m.name=i?'湖泊与河汊':'长江';return m
 })
}
function renderRoads(rows,env,profile,sections){
 const {height}=env.grid,strips=roadStrips()
 const palette={runway:0x777b7d,taxiway:0x939796,motorway:0x7b8589,primary:0x83898b,secondary:0x8b9091,trunk:0x85898b,rail:0x74695f,walk:0xbab2a2}
 env.dividers=profile
 const transport=new T.Group();env.scene.add(transport);transport.name='道路和铁路'
 env.roads=rows;env.roadMesh=transport
 const b=new T.Color()
 for(let ri=0;ri<rows.length;ri++){
  const [id,name,type,width,lanes,one,raised,p]=rows[ri]
  if(p.length<2||sections[ri]||id===binjiang)continue
  const track=type==='rail',walk=type==='walk',run=type==='runway',taxi=type==='taxiway'
  const pts=roadAxis(rows[ri]),heights=env.grades[ri]
  if(pts.length<2)continue
  const major=['motorway','primary','secondary','trunk'].includes(type)
  const pav=track||walk||raised||taxi||run?0:major?1.65:type==='service'?.42:1.12
  let cum=0; b.setHex(palette[type]||0x929598)
  const mode=track?1:name==='倒扒狮步行街'?5:name==='人民路步行街'?6:name==='钱牌楼街'?5:walk?2:run?3:taxi?4:0
  const pr=profile[ri],samples=strips.space(pts.length)
  for(let i=0;i<pts.length;i++){
   const [x,z]=pts[i],a=pts[Math.max(0,i-1)],c=pts[Math.min(i+1,pts.length-1)]
   const dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz)||1
   cum+=Math.hypot(x-a[0],z-a[1]);const at=i*10
   let near=0,outer=width*.5
   if(pr){
    const n=Math.min(pr[1].length-1,cum/pr[0]),l=Math.floor(n),r=Math.min(pr[1].length-1,l+1)
    const w=pr[1][l],e=pr[1][r]
    near=w&&e?w+(e-w)*(n-l):w||e
   }
   let inner=near?Math.min(outer,Math.max(1.13,near*.5-.17)):outer
   const half=(inner+outer)/2,bias=(outer-inner)/2
   const medianPaving=near?Math.max(0,Math.min(.25,near*.5-inner-.018)):pav
   const pathWidth=mode===5?(name==='钱牌楼街'?.38:1.11):mode===6?2.55:0
   for(const side of [-1,1]){
    const cross=side<0?-(inner+medianPaving+pathWidth):outer+pav+pathWidth
    const X=x-dz/len*cross,Z=z+dx/len*cross
    const hh=(type==='primary'||type==='secondary'||type==='tertiary')?env.streetHeight(X,Z):height(X,Z)
    const y=heights?heights[i]:joinXinhe(id,X,roadGrade(id,hh,X,Z,raised)+(raised?.18:major?.165:walk?.095:.12))
    const k=at+(side<0?0:3)
    samples[k]=X;samples[k+1]=y;samples[k+2]=Z
    samples[at+(side<0?6:7)]=cross-bias
   }
   samples[at+8]=half;samples[at+9]=cum
  }
  strips.add(pts.length,ri,b,(one?-1:1)*(10*mode+lanes))
 }
 const m=new T.MeshStandardMaterial({roughness:.88,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetUnits:-4,polygonOffsetFactor:0})
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute vec4 road; varying vec4 vRoad;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRoad=road;')
  s.fragmentShader='varying vec4 vRoad;\nfloat roadGrain(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.13147,.13669,.14673)); v+=dot(v,v.yzx+31.3);return fract((v.x+v.y)*v.z);}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float u=vRoad.x, v=vRoad.y, halfW=vRoad.z;
   float code=abs(vRoad.w), mode=floor(code*.1), lanes=mod(code,10.);
   float aa=max(.014,fwidth(u)*.68), adv=max(.02,fwidth(v)*.67);
   float fade=1.-smoothstep(.22,1.2,aa+adv*.22);
   float boundary=abs(u)-halfW;
   vec3 asphalt=diffuseColor.rgb;
   vec3 pavement=vec3(.436,.418,.379);
   float roadNoise=(roadGrain(floor(vec2(u,v)*16.))-.5)*(1.-smoothstep(.028,.126,aa+adv));
   asphalt*=.91+roadNoise*.149;
   if(mode<.5){
    float d=abs(fract((u/(halfW*2.)+.5)*lanes+.5)-.5)*halfW*2./lanes;
    float stripe=(1.-smoothstep(.048,.093+aa,d))*(1.-smoothstep(3.0,3.0+adv,mod(v,9.)));
    stripe*=step(1.5,lanes)*step(abs(u),halfW-.52);
    float edge=1.-smoothstep(.06,.09+aa,abs(boundary+.32));
    float middle=(1.-step(0.,vRoad.w))*0.;
    if(vRoad.w>1.5)middle=1.-smoothstep(.075,.1+aa,abs(u));
    asphalt=mix(asphalt,vec3(.93,.925,.84),max(edge,stripe)*fade);
    asphalt=mix(asphalt,vec3(.91,.64,.12),middle*fade);
    asphalt=mix(asphalt,pavement,smoothstep(-min(.45,aa),min(.45,aa),boundary));
    asphalt*=1.-.32*(1.-smoothstep(.008,.065+aa,abs(boundary)))*fade;
    vec2 block=abs(fract(vec2(boundary,v)/vec2(.48,.86)+.5)-.5);
    float kerb=1.-smoothstep(.004,.027+min(.08,aa),min(block.x,block.y));
    if(boundary>0.)asphalt*=1.-.24*kerb*fade+.085*roadNoise;
    if(halfW<2.4)asphalt=mix(asphalt,vec3(.326,.324,.313),.43);
    if(boundary<-.4&&halfW>2.8)asphalt*=1.-.064*(1.-smoothstep(.18,.435,abs(abs(u)-1.18)))*fade;

   }else if(mode<1.5){
    float sleeper=(1.-smoothstep(.10,.15+adv,abs(mod(v,.65)-.325)))*step(abs(u),1.37);
    float rail=1.-smoothstep(.035,.063+aa,abs(abs(u)-.718));
    asphalt=mix(asphalt,vec3(.16,.135,.11),sleeper*fade);
    asphalt=mix(asphalt,vec3(.55,.55,.54),rail*fade);
   }else if(mode<2.5){
    vec2 course=vec2(u+mod(floor(v/.5),2.)*.43,v)/vec2(.86,.5);
    vec2 d=abs(fract(course+.5)-.5);
    float seam=1.-smoothstep(.008,.03+aa,min(d.x,d.y));
    asphalt*=(1.-.19*seam*fade)+.05*sin(floor(course.x)*19.+floor(course.y)*.7)*fade;
   }else if(mode<3.5){
    float line=step(abs(u),.65)*step(mod(v,50.),30.)+step(halfW-.4,abs(u));
    asphalt=mix(asphalt,vec3(.92),min(1.,line));
   }else if(mode<4.5){
    asphalt=mix(asphalt,vec3(.89,.66,.13),(1.-smoothstep(.13,.2+aa,abs(u)))*fade);
   }else{
    bool old=mode<5.5;
    float off=abs(u);
    vec2 wh=old?vec2(.71,.367):vec2(.844,.59);
    vec2 cell=vec2(u+.5*wh.x*mod(floor(v/wh.y),2.),v)/wh;
    vec2 seam=abs(fract(cell+.5)-.5)*wh;
    float edge=(1.-smoothstep(.004,.016+min(.025,aa),min(seam.x,seam.y)))*fade;
    float n=roadGrain(floor(cell));
    float coarse=roadGrain(floor(vec2(u,v)*2.));
    asphalt=(old?vec3(.246,.23,.212):vec3(.406,.41,.391))*(old?.806+.363*n:.935+.116*n);
    if(old){
     float line=abs(off-.57),center=.5+.5*step(.0,u);
     vec2 q=vec2(u/1.117,v/.386);
     vec2 df=abs(fract(q+.5)-.5)*vec2(1.117,.386);
     float centerJoint=1.-smoothstep(.005,.011+min(.04,aa),min(df.x,df.y));
     vec3 block=mix(vec3(.183,.192,.187),vec3(.295,.273,.251),roadGrain(floor(q)));
     float t=step(off,.58);
     asphalt=mix(asphalt,block*(1.-.31*centerJoint*fade),t);
     asphalt*=1.-.46*(1.-smoothstep(.009,.029+aa,line))*fade;
     float slit=mod(v,5.16);
     if(off>1.65&&off<1.997&&slit<.41)asphalt*=.66-.47*step(.051,mod(u,.085))*fade;
     float nuance=roadGrain(floor(vec2(v,u)*37.));
     asphalt*=1.-(.079+.085*nuance)*smoothstep(1.82,2.62,off)*fade;
    }
    asphalt*=1.-.32*edge+.091*roadNoise+.025*(coarse-.5)*fade;
    float gutter=old?1.83:4.91;
    float band=1.-smoothstep(.157,.175+aa,abs(off-gutter));
    float slot=1.-smoothstep(.013,.03+aa,abs(off-gutter));
    asphalt*=1.-.278*band-.4*slot*fade;
    if(off>gutter+.29)asphalt*=.91;
    float center=1.-smoothstep(.184,.197+aa,abs(u));
    if(old)asphalt*=.986;
    else{
     float rim=1.-smoothstep(.07,.103+aa,abs(off-2.14));
     float bar=1.-smoothstep(.09,.108+adv,abs(fract(v/9.+.5)-.5)*9.);
     asphalt=mix(asphalt,vec3(.211,.249,.24),max(rim,bar)*.66*fade);
    }
   }
   diffuseColor.rgb=asphalt;
  `)
 }
 strips.finish(transport,m)
 buildSections(env,rows,sections,transport)
}
export async function buildMap(env){
 const t=new T.TextureLoader()
 const [layout,buffer,tex,hydro,roads,profile,bank,grades,shore,sections]=await Promise.all([json('data/terrain.json'),binary('data/terrain.bin'),t.loadAsync('data/land-small.webp'),json('data/water.json'),json('data/roads.json'),json('data/dividers.json'),json('data/river-grade.json'),json('data/grades.json'),binary('data/shore.bin'),json('data/paving.json')])
 const grid=env.grid=terrainGrid(layout,buffer)
 env.grades=grades
 // The silhouette is in the shore mesh. Delay only the signed distance
 // field used to tint soil near water, so it cannot block the first draw.
 const neutral=new T.DataTexture(new Uint8Array([0]),1,1,T.RedFormat,T.UnsignedByteType)
 neutral.needsUpdate=true
 env.bankField=[{value:neutral},{value:neutral}]
 env.bankRegion=[2256,2304].map(h=>({value:new T.Vector4(0,0,1/3072,1/h)}))
 env.waterTintReady=false
 env.afterMap=()=>{
  binary('data/distance.bin').then(raw=>bankTexture(T,raw)).then(channels=>{
   env.bankField.forEach((u,i)=>{
    u.value=channels[i].value;env.bankRegion[i].value.copy(channels[i].bounds)
   })
   neutral.dispose();env.waterTintReady=true;env.invalidate?.()
  }).catch(e=>{env.waterTintReady=true;console.error('水岸材质载入失败',e)})
 }
 env.bankLine=(x,z)=>{
  if(x< -3130||x>1490||z<2620||z>3050)return 0
  let k=(x-bank[0][0])/10,l=Math.floor(k),p=bank[l],q=bank[l+1],v=z-(p[1]+(q[1]-p[1])*(k-l))
  if(v< -18||v>10.7)return 0
  return p[2]+(q[2]-p[2])*(k-l)
 }
 env.streetHeight=(x,z)=>Math.max(grid.height(x,z),env.bankLine(x,z))
 terrain(grid,env,tex,await decodeShore(shore,grid),bank);waters(hydro,env);riverStages(env);renderRoads(roads,env,profile,sections)
}
