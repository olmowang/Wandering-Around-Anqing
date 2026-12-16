import {MeshoptDecoder as codec} from '../lib/meshopt.js'
import {expandRaster} from './raster.js'
import {axis} from './geo.js'
function unpackCoast(source,base,V,F,width,height){
 const meta=new Uint32Array(source,0,9)
 let at=36
 const fail=()=>{throw Error('水岸索引与地形版本不符')}
 function block(n){
  const a=new Uint8Array(source,at,n)
  at+=n;return a
 }
 const mask=block(meta[4]),wet=new Uint8Array((width-1)*(height-1))
 for(let i=0;i<wet.length;i++)wet[i]=(mask[i>>>3]>>>(i&7))&1
 const points=new Int32Array(3*V),idx=new Uint32Array(3*F)
 function read(a,count,fn){
  let k=0
  for(let i=0;i<count;i++){
   let value=0,bits=0,b
   do{
    if(k>=a.length||bits>28)fail()
    b=a[k++];value|=(b&127)<<bits;bits+=7
   }while(b>127)
   fn(i,value)
  }
  if(k!==a.length)fail()
 }
 const signed=q=>(q>>>1)^-(q&1)
 for(let j=0;j<3;j++){
  let v=0
  read(block(meta[j+5]),V,(i,q)=>{points[i*3+j]=v+=signed(q)})
 }
 let v=base,grid=0
 read(block(meta[8]),3*F,(i,q)=>{
  if(!q)idx[i]=v++
  else if(q&1)idx[i]=grid+=signed(q>>>1)
  else idx[i]=v-(q>>>1)
  if(idx[i]>=v)fail()
 })
 if(v!==base+V||at!==source.byteLength)fail()
 return {points,idx,wet}
}
export async function decodeShore(source,grid){
 await codec.ready
 const meta=new Uint32Array(source,0,7)
 const [base,I,V,F]=meta,{x,z,w,h}=grid
 if(base!==w*h)throw Error('水岸网格与地形版本不符')
 let points,idx,wet
 if(I===0x32435141){
  ;({points,idx,wet}=unpackCoast(source,base,V,F,w,h))
 }else{
  if(source.byteLength!==28+meta[4]+meta[5]+meta[6])throw Error('水岸分块不完整')
  let at=28
  function decode(bytes,count,stride,type='ATTRIBUTES'){
   const target=new Uint8Array(count*stride)
   codec.decodeGltfBuffer(target,count,stride,new Uint8Array(source,at,bytes),type,'NONE')
   at+=bytes;return new Uint32Array(target.buffer)
  }
  const omit=decode(meta[4],I,4)
  points=new Int32Array(decode(meta[5],V,12).buffer)
  idx=decode(meta[6],F*3,4,'TRIANGLES')
  wet=new Uint8Array((w-1)*(h-1))
  for(const k of omit)wet[k]=1
 }
 const count=base+V,positions=new Float32Array(count*3),weight=new Uint8Array(count*2)
 for(let i=0;i<V;i++){
  const j=i*3,k=(i+base)*3,c=points[j+2]&3
  positions[k]=points[j]*.001;positions[k+1]=(points[j+2]>>2)*.001;positions[k+2]=points[j+1]*.001
  if(c)weight[2*(base+i)+c-1]=255
 }
 const tiles=new Map()
 function indexTiles(width,depth){
  for(let k=0;k<idx.length;k+=3){
   const a=idx[k]*3,b=idx[k+1]*3,c=idx[k+2]*3
   const u=axis(x,(positions[a]+positions[b]+positions[c])/3),v=axis(z,(positions[a+2]+positions[b+2]+positions[c+2])/3)
   let q=v-v%depth,Q=u-u%width,key=q*w+Q
   let tile=tiles.get(key);if(!tile)tiles.set(key,tile=[])
   tile.push(a/3,b/3,c/3)
  }
 }
 return {count,positions,weight,wet,tiles,indexTiles,idx,added:V}
}
export const landDetail=`
 float terrainDetail=1.-smoothstep(.12,1.5,fwidth(vLand.x)+fwidth(vLand.y));
 vec3 gravel=texture2D(uGravel,vLand*.187).rgb-.5;
 vec3 herb=texture2D(uGravel,vLand*.061).rgb-.5;
 vec3 valley=texture2D(uGravel,vLand*.008).rgb-.5;
 diffuseColor.rgb*=1.+herb.r*.113+valley.r*.094+gravel.g*.188+gravel.b*.236;
 float distanceWater=shoreDistance(vLand);
 float nearRiver=1.-smoothstep(7.4,10.5,vHeight);
 float border=smoothstep(-mix(5.3,20.2,nearRiver),0.,distanceWater);
 if(border>.002){
  float wave=herb.r*.069+valley.r*.087+gravel.g*.052;
  float silt=smoothstep(.18,.854,border+wave);

  vec3 mud=mix(vec3(.29,.248,.181),vec3(.49,.428,.311),1.-smoothstep(.83,1.,border+wave*.51));
  vec3 lakeEdge=mix(vec3(.103,.142,.082),vec3(.22,.245,.126),herb.g+.52);
  float shoreLip=smoothstep(.035,.983,vCoast.x);
  vec3 stock=mix(vec3(.19,.177,.146),vec3(.361,.301,.218),smoothstep(7.4,12.8,vHeight));
  vec3 ground=mix(mix(lakeEdge,mud,nearRiver),stock,shoreLip);
  silt=max(silt,smoothstep(.02,.87,shoreLip));
  ground*=1.+gravel.g*.6+herb.r*.345+gravel.b*.373;
  diffuseColor.rgb=mix(diffuseColor.rgb,ground,silt*.965);
 }`

export async function bankTexture(T,source){
 await codec.ready
 const index=new Uint32Array(source,0,2),clipped=index[0]===0x32445141,predicted=clipped||index[0]===0x31445141
 let at=predicted?4:8
 const bounds=clipped?bankWindows:[[0,0,3072,2256],[0,0,3072,2304]]
 return bounds.map(([x,y,w,h],i)=>{
  let channel
  if(predicted){
   channel=expandRaster(new Uint8Array(source,at,w*h),w);at+=w*h
  }else{
   channel=new Uint8Array(w*h)
   codec.decodeGltfBuffer(channel,w*h/4,4,new Uint8Array(source,at,index[i]),'ATTRIBUTES','NONE')
   at+=index[i]
  }
  const tex=new T.DataTexture(channel,w,h,T.RedFormat,T.UnsignedByteType)
  tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
  tex.needsUpdate=true
  return {value:tex,bounds:new T.Vector4(x,y,1/w,1/h)}
 })
}
// Texture windows in the two original raster grids. The centre preserves
// its full 4.6667 m sample spacing. Only the colour mask is windowed,
// never water geometry, topography, reflective edges or river stages.
export const bankWindows=[[896,448,1536,1536],[256,768,2048,1536]]
export const coastalDistance=`
 uniform sampler2D uBank0;
 uniform sampler2D uBank1;
 uniform vec4 uRegion0,uRegion1;
 float shoreDistance(vec2 coord){
  vec2 farUV=(coord+vec2(32000.,22200.))/vec2(56800.,41600.);
  vec2 uv=(coord+vec2(6640.,6744.))/vec2(14336.,10752.);
  farUV=(farUV*vec2(3072.,2256.)-uRegion0.xy)*uRegion0.zw;
  uv=(uv*vec2(3072.,2304.)-uRegion1.xy)*uRegion1.zw;
  vec2 edge=min(uv,1.-uv);
  float local=smoothstep(.002,.043,min(edge.x,edge.y));
  float wide=(texture2D(uBank0,farUV).r-.5)*186.;
  float centre=(texture2D(uBank1,uv).r-.5)*56.;
  vec2 outer=min(farUV,1.-farUV);
  wide=mix(-93.,wide,smoothstep(0.,.027,min(outer.x,outer.y)));
  return mix(wide,centre,local);
 }
`
