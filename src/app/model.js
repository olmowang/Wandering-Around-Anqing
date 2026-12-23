import {pools,siteLighting} from './glow.js'
import {bankFinish,bankNormal,rockTile} from './revet.js'
import {swatch,heritageMaterial,relief} from './finishes.js'
// Decode the compact, self-contained glTF subset produced by tools/geometry.mjs.
import * as T from '../lib/three.js'
import {MeshoptDecoder} from '../lib/meshopt.js'
const decoder=new TextDecoder()
export async function geometry(buffer){
 await MeshoptDecoder.ready
 const file=new DataView(buffer)
 if(file.getUint32(0,true)!==0x46546c67||file.getUint32(4,true)!==2)throw Error('glTF 格式错误')
 const jsize=file.getUint32(12,true),doc=JSON.parse(decoder.decode(new Uint8Array(buffer,20,jsize)))
 const bin=28+jsize,desc=doc.nodes[0],sc=desc.scale[0],p0=desc.translation
 // Support the interleaved development GLB and a deinterleaved transfer
 // GLB. Each keeps quantised positions, original indices and all face data.
 const separate=doc.accessors[1].bufferView!==doc.accessors[0].bufferView
 const streams=doc.bufferViews.map(v=>{
  const c=v.extensions?.EXT_meshopt_compression
  if(!c)return new Uint8Array(buffer,bin+v.byteOffset,v.byteLength)
  const data=new Uint8Array(c.count*c.byteStride)
  MeshoptDecoder.decodeGltfBuffer(data,c.count,c.byteStride,new Uint8Array(buffer,bin+c.byteOffset,c.byteLength),c.mode,c.filter||'NONE')
  return data
 })
 const g=new T.BufferGeometry(),n=doc.accessors[0].count
 const raw=new Int16Array(streams[0].buffer,streams[0].byteOffset,streams[0].length/2)
 const pos=new Float32Array(n*3),normal=new Int8Array(n*3),color=new Uint8Array(n*3)
 const occ=doc.extras?.skyByte,result=occ?new Uint8Array(n):null
 let bay,style
 if(separate){
  // Four-byte records are either meshopt streams or slices of the same GLB.
  // Copy the latter when the buffer would retain unrelated streams.
  const N=streams[1],C=streams[2]
  const pair=b=>new Uint16Array(b.byteOffset||b.byteLength!==b.buffer.byteLength?b.slice().buffer:b.buffer)
  bay=pair(streams[3]);style=pair(streams[4])
  for(let i=0;i<n;i++){
   const r=i*4,k=i*3
   pos[k]=raw[r]*sc+p0[0];pos[k+1]=raw[r+1]*sc+p0[1];pos[k+2]=raw[r+2]*sc+p0[2]
   for(let j=0;j<3;j++){normal[k+j]=N[r+j];color[k+j]=C[r+j]}
   if(occ)result[i]=Math.round(C[r+3]*(255/occ[1]))
  }
 }else{
  const bytes=streams[0]
  bay=new Uint16Array(n*2);style=new Uint16Array(n*2)
  for(let i=0;i<n;i++){
   const a=i*12,b=i*3,h=i*2
   pos[b]=raw[a]*sc+p0[0];pos[b+1]=raw[a+1]*sc+p0[1];pos[b+2]=raw[a+2]*sc+p0[2]
   for(let j=0;j<3;j++){normal[b+j]=bytes[a*2+8+j];color[b+j]=bytes[a*2+12+j]}
   bay[h]=raw[a+8];bay[h+1]=raw[a+9];style[h]=raw[a+10];style[h+1]=raw[a+11]
   if(occ)result[i]=Math.round(bytes[a*2+occ[0]]*(255/occ[1]))
  }
 }
 if(occ)g.setAttribute('shelter',new T.BufferAttribute(result,1,true))
 const connectivity=streams[doc.accessors[5].bufferView].buffer
 g.setAttribute('position',new T.BufferAttribute(pos,3))
 g.setAttribute('normal',new T.BufferAttribute(normal,3,true))
 g.setAttribute('color',new T.BufferAttribute(color,3,true))
 g.setAttribute('bay',new T.BufferAttribute(bay,2))
 g.setAttribute('styleId',new T.BufferAttribute(style,2))
 g.setIndex(new T.BufferAttribute(doc.accessors[5].componentType===5123?new Uint16Array(connectivity):new Uint32Array(connectivity),1))
 g.name=desc.name;g.userData=doc.extras||{}
 g.computeBoundingBox();g.computeBoundingSphere()
 return g
}
export function uniform(env,key,value){
 const bag=env.uniforms||(env.uniforms={})
 return bag[key]||(bag[key]={value})
}
const courtyardAO=`
 // Street blocks share a material. Ordinary massings use coarser geometry,
 // so use a gentler curve than on the corbels and reveals of the post office.
 float shelterAO=smoothstep(.078,1.,vShelter);
 bool postal=type==2.&&phase==242.&&abs(vRealm.x+2523.)<21.&&abs(vRealm.z-2514.)<29.;
 float k=postal?.635:(flag==0.?.264:.43);
 if(postal&&flag==5.)k=.41;
 reflectedLight.indirectDiffuse*=1.-k*shelterAO;
 reflectedLight.indirectSpecular*=1.-k*shelterAO;
`
const visibility=`
 // The sun has its own shadow map. Reduce diffuse skylight inside the eaves
 // and vaulted entrances while leaving light sources intact.
 float shelterAO=smoothstep(.025,.99,vShelter);
 float absorption=(type==8.&&phase==75.)?.426:.738;
 bool gateArea=(vRealm.z>2915.&&vRealm.z<2949.&&vRealm.x>-2426.&&vRealm.x< -2366.);
 if(gateArea&&((type==6.&&phase==21.)||(type==9.&&phase==183.)))absorption=.414;
 bool quayHouse=type==13.&&phase==116.;
 if(quayHouse)absorption=.483;
 if(type==9.&&(phase==143.||phase==170.)){
  absorption=.529;
  reflectedLight.indirectDiffuse*=1.+vec3(.947,.871,.851)*(1.-uNight);
 }
 if(type==15.&&phase==63.&&vRealm.x< -2440.){
  absorption=.519;
  reflectedLight.indirectDiffuse*=1.+vec3(.412,.474,.509)*(1.-uNight);
 }
 // The stone arch at Jianshe Road receives a broad wash of reflected
 // light from the open road, including under the lintel and inside the carvings.
 if(type==15.&&phase==63.&&abs(vRealm.x+1936.87)<6.&&abs(vRealm.z-2636.48)<6.){
  vec3 n=normalize(transpose(mat3(viewMatrix))*normal);
  float facade=abs(dot(n.xz,vec2(.929,.369)));
  float pavement=(1.-uNight)*(1.-.481*uDusk);
  absorption=.39;
  reflectedLight.indirectDiffuse*=1.+vec3(1.468,1.373,1.299)*pavement*(.652+facade*.567);
 }
 // The church has a large uncovered courtyard. Use the face orientation
 // and shelter to keep the north-facing masonry separate from the deep sills.
 bool churchSite=vRealm.x> -2212.&&vRealm.x< -2122.&&vRealm.z>2653.&&vRealm.z<2745.;
 bool parish=churchSite&&((type==7.&&(phase==46.||phase==47.))||
    type==15.||type==6.&&phase==46.||type==0.&&vStyle.w==0.);
 if(parish){
  vec3 n=normalize(transpose(mat3(viewMatrix))*normal);
  float shade=1.-smoothstep(-.41,.49,dot(n.xz,vec2(-.728,.686)));
  float light=(1.-uNight)*(.985-.461*uDusk);
  float bounce=(type==7.?1.181:.721)+shade*1.021;
  if(flag==5.)bounce=.084;
  if(type==6.)bounce=.276;
  if(phase==47.)bounce=.828;
  absorption=.386;
  reflectedLight.indirectDiffuse*=1.+vec3(1.016,1.012,.973)*bounce*light*(.78+.34*(1.-shelterAO));
 }
 // Diffuse interreflection from the pale paving of the two courts,
 // with less fill behind the deep doors. The garden is shaded by trees.
 if(vStyle.w==0.&&vRealm.x> -1750.&&vRealm.x< -1667.&&vRealm.z>2366.&&vRealm.z<2483.){
  vec2 rel=vRealm.xz-vec2(-1717.03,2411.03);
  vec2 site=mat2(.983975,-.178307,.178307,.983975)*rel;
  bool hall=site.x>0.&&site.x<21.&&site.y>12.&&site.y<31.5;
  bool inside=site.x>8.27&&site.x<13.2&&site.y>32.&&site.y<37.84;
  bool front=site.y>37.85&&site.y<40.44&&abs(site.x-10.73)<2.367;
  bool garden=site.y< -10.5&&site.x<0.;
  if(garden||hall||front||site.x>22.){
   float strength=(hall?1.418:front?1.368:garden?.923:1.388);
   if(flag==5.)strength*=.458;
   float fall=hall?smoothstep(14.8,20.109,site.y):1.;
   float intensity=strength*fall*(1.-uNight)*(.95-.496*uDusk);
   reflectedLight.indirectDiffuse*=1.+vec3(.84,.99,1.126)*intensity;
   absorption=mix(absorption,.419,fall);
  }
  if(inside)absorption=.539;
 }
 if(vStyle.w==0.&&vRealm.x> -2507.&&vRealm.x< -2441.&&vRealm.z>2610.&&vRealm.z<2672.){
  vec2 d=vRealm.xz-vec2(-2498.422,2661.797);
  vec2 gate=mat2(.92742,-.37402,.37402,.92742)*d;
  bool canopy=abs(gate.x)<2.208&&gate.y<.21&&gate.y> -2.;
  bool openCourt=gate.y< -5.25;
  if(canopy||openCourt){
   float lift=canopy?.277:.925;
   vec2 u=mat2(.91048,-.413537,.413537,.91048)*(vRealm.xz-vec2(-2480.44,2638.10));
   bool rear=u.y<.017&&u.y> -8.26;
   if(u.x<.09&&u.x> -12.7){
    bool inside=rear||u.y<14.05&&u.y>5.75;
    if(inside)lift=-.46;
    else if(u.y<5.)lift=1.694;
    else if(u.y<23.)lift=1.42;
   }
   if(flag==6.&&canopy)lift=.057;
   if(flag==5.)lift=.052;
   if(type==7.&&phase==4.)lift=.736;
   float bounce=lift*(1.-uNight)*(1.-uDusk*.39);
   reflectedLight.indirectDiffuse*=1.+vec3(1.02,1.07,1.136)*bounce;
   absorption=canopy?.528:.501;
  }
 }
 if(type==8.&&phase==84.){
  vec2 q=vRealm.xz-vec2(-1024.38,2928.42);
  float east=dot(q,vec2(.979667,.200629));
  float along=dot(q,vec2(-.200629,.979667));
  float s=vRealm.y-21.88;
  bool tile=flag==14.||flag==3.;
  float gallery=1.-smoothstep(14.4,19.7,abs(abs(east)-19.87));
  gallery*=1.-smoothstep(22.,29.,abs(along-1.4));
  float daylight=(1.-uNight)*(1.-.433*uDusk);
  absorption=tile?.33:mix(.517,.347,gallery);
  float bounce=tile?.461:mix(.489,1.101,gallery);
  if(s>12.)bounce*=.817;
  if(flag==6.||flag==5.)bounce*=.183;
  reflectedLight.indirectDiffuse*=1.+daylight*vec3(1.043,1.05,1.146)*bounce;
 }
 bool bookHouse=type==7.&&phase==12.;
 if(bookHouse)absorption=.554;
 bool anqingBell=type==6.&&(phase==9.||phase==65.||phase==63.||phase==32.);
 if(anqingBell||type==8.&&phase==91.){
  // Large open court to the south and playing field to the north.
  vec2 q=vRealm.xz-vec2(-2699.36,2242.31);
  float through=1.-smoothstep(2.012,2.6,abs(dot(q,vec2(.99774,.06714))));
  float gate=through*(1.-smoothstep(8.,8.632,abs(dot(q,vec2(-.06714,.99774)))))*(1.-smoothstep(33.91,35.2,vRealm.y));
  float arch=type==8.?.24:mix(.397,.232,gate);
  absorption=phase==63.?.651:arch;
  float exposure=mix(.935,2.04,gate);
  if(type==8.)exposure=.894;
  if(phase==65.)exposure=.314;
  if(phase==9.)exposure=.831+.86*gate;
  if(type==6.&&phase==9.)absorption=.499-.069*gate;
  if(phase==63.||phase==32.)exposure=.654;
  reflectedLight.indirectDiffuse*=1.+vec3(1.044,1.069,1.128)*exposure*(1.-uNight)*(1.-uDusk*.427);
 }
 float indirectAO=1.-absorption*shelterAO;
 if(quayHouse){
  vec3 n=transpose(mat3(viewMatrix))*normal;
  float skyFill=smoothstep(-.791,.69,-n.z)*(1.-uNight);
  reflectedLight.indirectDiffuse*=1.+vec3(1.233,1.379,1.592)*skyFill;
 }
 // The eastern elevation faces the open expanse of the pale stone plaza.
 // Sky and ground fill the shadow side. Keep recessed and interior walls dark.
 if(bookHouse&&uNight<1.){
  vec3 n=transpose(mat3(viewMatrix))*normal;
  vec2 east=vec2(.929903,.367804);
  float z=dot(vRealm.xz-vec2(-2143.06,2407.94),east);
  float openFace=smoothstep(8.72,11.26,z)*smoothstep(-.24,.89,dot(n.xz,east));
  float light=(.136+openFace*2.153)*(1.-uNight)*(.988-.425*uDusk);
  reflectedLight.indirectDiffuse*=1.+vec3(1.09,.979,.848)*light;
 }
 // Pale paved forecourt and dressed arch throw light back into the north
 // elevation. This response only modifies illumination, not the sun or the
 // colour of the bricks under direct light.
 if(gateArea&&(type==6.&&phase==21.||type==9.&&phase==183.)){
  vec3 N=transpose(mat3(viewMatrix))*normal;
  float court=(1.-uNight)*smoothstep(-.2,.79,-N.z);
  reflectedLight.indirectDiffuse*=1.+vec3(.96,.865,.733)*court;
 }
 reflectedLight.indirectDiffuse*=indirectAO;
 reflectedLight.indirectSpecular*=indirectAO;
 reflectedLight.directDiffuse*=1.-.086*shelterAO;
`
const preamble=`
 varying vec2 vBay;
 varying vec4 vStyle;
 varying vec3 vRealm;
 varying float vGround;
 uniform float uNight;
 uniform float uDusk;
 uniform float uRiverLevel;
`
const functions=`
 float aqrnd(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.12706));
  p3+=dot(p3,p3.yzx+31.32);
  return fract((p3.x+p3.y)*p3.z);
 }
 float band(float value,float cut,float aa){return 1.-smoothstep(cut-aa,cut+aa,value);}
 float stripe(float u,float w,float aa){return band(abs(fract(u+.5)-.5),w,aa);}
 float pane(vec2 st,vec2 halfSize,vec2 scan){
  vec2 f=smoothstep(halfSize-scan,halfSize+scan,abs(st));
  return (1.-f.x)*(1.-f.y);
 }
`
const facade=`
 vec3 aqEmissive=vec3(0.);
 float aqGlaze=0.;
 float type=floor(vStyle.x+.5),flag=floor(vStyle.y+.5),phase=floor(vStyle.z+.5);
 vec2 dim=max(fwidth(vBay),vec2(.001));
 vec2 width=clamp(dim*.56,.002,.38);
 float coverage=max(dim.x,dim.y);
 float distView=length(vViewPosition);
 vec3 forward=normalize(vViewPosition);
 float weather=aqrnd(vec2(phase,30.4));
 float selectStyle=mod(phase,5.);
 float na=1.-smoothstep(.12,.62,coverage);
 float nearDetail=(1.-smoothstep(.025,.16,coverage));
 vec3 base=diffuseColor.rgb;
 // Local masonry courses are evaluated in metres and vanish before subpixel scale.
 if((flag==0.||(flag==1.&&vStyle.w>.5&&vStyle.w<30000.))&&distView<185.&&type<=4.){
   float materialCode=mod(phase,7.);
   bool brick=(type==1.&&materialCode==1.)||(type==2.&&selectStyle==3.)||(type==0.&&selectStyle<2.);
   vec3 p=vRealm;
   float wf=max(fwidth(p.x),fwidth(p.z));
   float px=max(.0005,max(fwidth(p.y),wf));
   if(brick||type==3.){
    vec2 size=brick?vec2(.313,.105):vec2(.188,.075);
    float yt=p.y/size.y;
    vec2 line=vec2((p.x+p.z)/size.x+.5*mod(floor(yt),2.),yt);
    vec2 e=abs(fract(line+.5)-.5)*size;
    float contrast=(1.-smoothstep(.0027,.005+px*.39,min(e.x,e.y)));
    float clay=aqrnd(floor(line)+phase);
    float amt=(1.-smoothstep(.011,.082,px))*(brick?.94:.36);
    base*=1.+((clay-.5)*.226+contrast*(brick?.271:.164))*amt;
   }
   vec3 grain=floor(p*18.);
   base*=1.+.116*(aqrnd(vec2(grain.x+grain.z,grain.y))-.5)*(1.-smoothstep(.024,.085,px));
   diffuseColor.rgb=base;
 }
 if(flag<.5){
   vec2 slot=fract(vBay);
   vec2 cell=floor(vBay);
   float story=cell.y;
   float wNoise=aqrnd(cell+vec2(phase,phase*.51));
   float isDoor=(1.-step(1.,story))*step(aqrnd(vec2(cell.x,phase+1.)),type==1.||type==2.?.86:type==5.?.8:.175);
   float balcony=0.;
   float emphasis=0.;
   vec3 trim=vec3(.45,.425,.365);
   vec3 border=vec3(.215,.217,.198);
   vec2 halfSize=vec2(.265+.023*mod(phase,4.),.269);
   float offset=.535;
   float sash=2.;
   if(type==0.){
     halfSize=vec2(.246+.025*mod(phase,3.),.235);
     border=vec3(.20,.202,.19);trim=mix(vec3(.285,.286,.28),vec3(.6,.55,.47),weather);
   }else if(type==1.){
     float variant=mod(phase,7.);
     halfSize=variant==5.?vec2(.23,.27):vec2(.346,.319);
     trim=vec3(.165,.085,.048);border=vec3(.084,.043,.026);sash=4.;
     base=mix(base,base*.4,band(slot.y,.21,width.y)*(1.-step(1.,story))*na);
     float beam=max(stripe(vBay.x,.047,width.x),stripe(vBay.y,.057,width.y));
     base=mix(base,border,beam*na*((variant==1.||variant==5.||variant==6.)?.08:.91));
     if(variant==3.||variant==0.)base=mix(base,vec3(.096,.046,.026),.49);
   }else if(type==2.){
     halfSize=selectStyle==1.?vec2(.34,.304):selectStyle==3.?vec2(.302,.345):vec2(.275,.317);trim=vec3(.87,.795,.649);border=vec3(.112,.081,.059);
     float cornice=band(abs(slot.y-.91),.053,width.y);
     float pilaster=band(abs(slot.x-.5),.426,width.x);
     base=mix(base,trim,(1.-pilaster)*.83*na);
     base=mix(base,trim,cornice*na);
     sash=selectStyle==3.?5.:selectStyle==1.?2.:3.;
   }else if(type==3.||type==4.){
     float repeatNum=type==4.?4.:3.;
     balcony=1.-step(.6,mod(cell.x+mod(phase,repeatNum),repeatNum));
     halfSize=vec2(.291+.025*mod(phase,3.)+balcony*.052,.252+balcony*.084);
     offset=.547;
     sash=balcony==1.?4.:3.;
     trim=mix(vec3(.32,.286,.25),vec3(.81,.776,.697),step(2.,selectStyle));
     border=mix(vec3(.213,.219,.207),vec3(.103,.101,.10),step(3.,type));
     if(type==4.){
      emphasis=step(.5,mod(cell.x+mod(phase,3.),4.))*step(mod(cell.x+mod(phase,3.),4.),1.5);
      vec3 pier=mix(vec3(.28,.20,.155),vec3(.305,.30,.27),step(2.,selectStyle));
      base=mix(base,pier,.71*emphasis*(1.-smoothstep(.24,1.65,coverage)));
      if(selectStyle==3.||selectStyle==1.){
       float central=band(abs(slot.x-.5),.372,width.x);
       base=mix(base,pier*.78,central*.51*na);
      }
      base=mix(base,base*.785,(1.-step(2.,story))*.8);
     }
     float sill=band(abs(slot.y-.145),.027,width.y);
     base=mix(base,trim,sill*na*.7);
   }else if(type==5.){
     halfSize=vec2(.345+.021*mod(phase,4.),.393);
     if(selectStyle<2.)halfSize=vec2(.461,.436);
     trim=vec3(.635,.631,.59);border=vec3(.135,.169,.184);sash=2.;
     base*=1.-.16*stripe(vBay.x,.06,width.x)*na;
   }else if(type==6.){
     halfSize=vec2(.39,.124);offset=.666;
     trim=vec3(.257,.336,.399);border=vec3(.166,.219,.263);sash=5.;
     base*=1.-.1*stripe(vBay.x*14.,.08,width.x*12.)*nearDetail;
     base=mix(base,trim,(1.-smoothstep(.064,.09,slot.y))*na);
   }
   halfSize=mix(halfSize,vec2(type==6.?.32:.344,.404),isDoor);
   offset=mix(offset,.387,isDoor);
   vec2 st=slot-vec2(.5,offset);
   float outline=pane(st,halfSize+vec2(.037,.047),width);
   float shade=pane(st+vec2(.011,.026),halfSize+vec2(.051,.035),width);
   float glass=pane(st,halfSize,width);
   if(type==2.&&isDoor<.5&&st.y>.13&&(selectStyle==0.||selectStyle==2.||selectStyle==4.&&story==1.)){
    float arch=band(length(vec2(st.x,1.52*(st.y-.13))),halfSize.x,width.x+width.y);
    glass*=arch;outline*=band(length(vec2(st.x,1.52*(st.y-.13))),halfSize.x+.047,width.x+width.y);
   }
   vec2 pt=st/(2.*halfSize)+.5;
   float frame=max(stripe(pt.x*sash,.036,width.x*sash*1.3),band(abs(pt.y-.713),.026,width.y*1.44));
   if(type==1.){
    float lattice=max(stripe(pt.x*8.,.081,width.x*7.),stripe(pt.y*7.,.058,width.y*6.));
    frame=max(frame,lattice*.74);
   }
   if(type==3.&&selectStyle<2.)frame=max(frame,.65*stripe(pt.y*6.,.066,width.y*6.));
   float graze=pow(1.-abs(dot(normalize(vNormal),forward)),3.);
   vec3 reflectSky=mix(vec3(.174,.265,.31),vec3(.45,.48,.48),uDusk);
   vec3 glassColor=mix(vec3(.042,.076,.091),reflectSky,clamp(.12+wNoise*.395+graze*.55+st.y*.34,0.,1.));
   if(type==1.)glassColor*=vec3(.74,.582,.53);
   if(type==5.)glassColor=mix(glassColor,vec3(.288,.44,.534),.35+st.y*.44);
   float blinds=step(.68,wNoise)*(1.-step(4.8,type));
   glassColor=mix(glassColor,base*.77,blinds*.46*smoothstep(-.25,.03,st.x));
   float dark=1.-.28*band(pt.y,.96,width.y)*band(.785,pt.y,width.y);
   glassColor*=dark;
   // Recessed setback, soffit and mullion shadows. An inexpensive depth cue
   // in each individual bay, with broader lit blinds at grazing angles.
   if(distView<275.){
    vec3 V=normalize(transpose(mat3(viewMatrix))*forward);
    vec3 N=normalize(transpose(mat3(viewMatrix))*vNormal);
    float depth=clamp(abs(dot(V,N)),.17,1.);
    vec2 delta=vec2(dot(V,vec3(N.z,0.,-N.x)),V.y)/depth;
    vec2 inner=pt-delta*.134;
    vec2 rev=clamp(inner,0.,1.);
    float edgeRoom=1.-smoothstep(.0,.012+max(width.x,width.y),length(rev-inner));
    float brightTop=smoothstep(.86,.958,inner.y);
    float transom=step(.61,wNoise)*stripe(inner.y*10.,.086,width.y*14.);
    float curtain=.66*smoothstep(.865,.957,inner.x)+.71*(1.-smoothstep(.113,.237,inner.x));
    vec3 liner=mix(vec3(.17,.139,.11),vec3(.461,.416,.374),wNoise);
    vec3 suite=mix(glassColor*.513,liner,clamp(transom*.243+curtain*step(.43,wNoise)+brightTop*.36,0.,1.));
    suite=mix(border*.436,suite,edgeRoom);
    float fresnel=pow(1.-depth,2.);
    vec3 reflection=mix(vec3(.062,.083,.077),reflectSky,smoothstep(-.086,.12,-V.y+(wNoise-.5)*.085));
    suite=mix(suite,reflection,clamp(.17+.76*fresnel,0.,.813));
    glassColor=mix(glassColor,suite,nearDetail*(1.-smoothstep(71.,275.,distView))*.828);
   }
   float lightVar=aqrnd(vec2(phase*7.7,24.33));
   float threshold=type==5.?.698-lightVar*.209:.912-.217*lightVar;
   float lit=step(threshold,aqrnd(cell+vec2(phase*.13,61.)));
   lit*=mix(.325,1.12,aqrnd(cell+vec2(phase,10.)));
   if(type==6.)lit*=.32;
   float windowRatio=4.*halfSize.x*halfSize.y;
   vec3 plain=mix(base,glassColor,clamp(windowRatio,0.,.775));
   base*=1.-.22*shade*nearDetail;
   base=mix(base,trim,outline);
   base=mix(base,mix(glassColor,border,frame*nearDetail),glass);
   if(balcony>.5){
    float rail=band(abs(st.y+.179),.008,width.y);
    float floorSlab=band(abs(st.y+.351),.046,width.y);
    float bars=stripe(pt.x*11.,.077,width.x*10.)*step(st.y,-.18)*step(-.32,st.y);
    float guard=max(rail,bars*.75)*band(abs(st.x),.416,width.x);
    base=mix(base,vec3(.215,.22,.215),guard*nearDetail);
    base=mix(base,trim,floorSlab);
   }
   if(type==6.)base=mix(base,border,step(.5,isDoor)*glass*stripe(pt.y*19.,.11,width.y*14.)*.54*nearDetail);
   float windowMask=mix(windowRatio,glass*(1.-frame*.7*nearDetail),na);
   aqGlaze=windowMask;
   float lightSource=mix(.147,lit,na);
   vec3 warmth=mix(vec3(1.,.555,.21),vec3(.79,.883,.982),step(.746,wNoise)*.89);
   aqEmissive+=warmth*(windowMask*lightSource*uNight*(.269+.483*mix(.46,wNoise,na)));
   vec3 mean=mix(diffuseColor.rgb,vec3(.151,.203,.226),type==5.?.60:type==4.?.37:type==3.?.322:.207);
   float detailBlend=1.-smoothstep(.21,.85,coverage);
   diffuseColor.rgb=mix(mean,mix(plain,base,na),detailBlend);
   diffuseColor.rgb*=mix(.73,1.,smoothstep(0.,1.22,vBay.y));
 }else if(flag==2.){
   diffuseColor.rgb*=.96;
 }else if(flag==3.||flag==4.){
   float seam=stripe(vBay.x*(flag==3.?6.:3.1),.117,width.x*6.);
   float tile=stripe(vBay.y*4.2,.087,width.y*4.);
   float plate=(flag==3.?max(seam,tile*.6):seam);
   diffuseColor.rgb*=1.-.235*plate*(1.-smoothstep(.019,.34,coverage));
   if(flag==4.){
    float skylight=band(abs(fract(vBay.x*.1)-.45),.064,width.x*.12)*step(.12,fract(vBay.y*.088));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.296,.419,.477),skylight*na);
   }
 }else if(flag==5.){
   aqGlaze=1.;
   float tilt=(transpose(mat3(viewMatrix))*forward).y;
   float shine=clamp(1.-abs(dot(normalize(vNormal),forward)),0.,1.);
   vec3 imageTone=mix(vec3(.039,.052,.051),vec3(.254,.373,.46),smoothstep(-.12,.13,-tilt+.035));
   diffuseColor.rgb=mix(diffuseColor.rgb*.64,imageTone,.072+.362*shine);
   aqEmissive+=vec3(1.,.489,.185)*(.59*diffuseColor.g+.053)*uNight;
 }else if(flag==6.){
   aqEmissive+=diffuseColor.rgb*(uNight*2.15+.095);
 }else if(flag==7.){
   aqEmissive+=vec3(1.,.539,.173)*(.085+1.85*uNight);
 }else if(flag==9.||(flag==10.&&type!=7.&&type!=6.)){
   vec2 q=flag==9.?vRealm.xz:vec2(abs((transpose(mat3(viewMatrix))*vNormal).z)>.61?vRealm.x:vRealm.z,vRealm.y);
   vec2 w=flag==9.?vec2(.85,.49):(type==13.?vec2(.59,.427):vec2(.79,.322));
   if(type==6.&&(phase==32.||phase==9.)&&flag==9.){
    q=mat2(.99774,-.06714,.06714,.99774)*(q-vec2(-2699.36,2242.31));
    w=phase==32.?vec2(.714,.493):vec2(.671,.358);
   }
   bool yard=type==7.&&flag==9.&&(phase>=68.&&phase<=70.);
   if(yard){
    q=mat2(.413536,.910488,-.910488,.413536)*(q-vec2(-2467.73,2640.225));
    w=phase==68.?vec2(.207,.103):vec2(.92,.414);
   }
   vec2 cell=vec2(q.x+(type==13.?0.:mod(floor(q.y/w.y),2.)*w.x*.5),q.y)/w;
   vec2 aff=abs(fract(cell+.5)-.5)*w;
   float grain=aqrnd(floor(cell));
   float d=.5*(fwidth(q.x)+fwidth(q.y));
   float kerf=1.-smoothstep(.003,.015+min(.04,d),min(aff.x,aff.y));
   if(phase==116.&&type==13.)kerf*=.185;
   if(yard&&phase==69.){grain=.52;kerf=0.;}
   if(phase==117.&&type==13.&&flag==9.){grain=.5;kerf=0.;}
   diffuseColor.rgb*=1.+((grain-.5)*.128-.254*kerf)*(1.-smoothstep(.046,.43,d));
 }else if(flag==11.){
   aqEmissive+=vec3(1.,.416,.093)*uNight*(.15+diffuseColor.r*.749);
 }else if(flag==12.){
   vec3 shade=vec3(1.,.584,.211);
   float wash=uNight*(.417+.506*max(0.,vNormal.y));
   aqEmissive+=base*shade*wash;
 }else if(flag==13.){
   aqEmissive+=vec3(1.,.676,.34)*uNight*(.094+base.r*.14);
 }else if(flag==8.){
   aqEmissive+=vec3(1.,.73,.39)*uNight*.65;
 }
`
// Metric curtain-wall sheets on the old-town commercial blocks. Preserve the
// large changes in reflected light, while integrating subpixel joints and
// the smaller opening lights into the surrounding pane colour at distance.
const curtainFinish=`
 // Minglun Hall and the lower courtyard roofs use tile coordinates from
 // traditional.roof. Keep the dark channel, highlight and lapped end of
 // each course legible between the modelled eave caps and the ridge.
 if(flag==14.&&abs(vRealm.x+2640.)<30.&&abs(vRealm.z-2378.)<16.){
  float across=1.-smoothstep(.17,.66,dim.x);
  float along=1.-smoothstep(.17,.61,dim.y);
  float roll=cos(6.2831853*vBay.x);
  float trough=stripe(vBay.x-.42,.126,width.x);
  float lap=stripe(vBay.y,.079,width.y);
  float lip=stripe(vBay.y-.113,.039,width.y);
  float clay=aqrnd(floor(vBay)+phase);
  float relief=.233*roll+.112*sin(6.2831853*vBay.x)-.212*trough;
  diffuseColor.rgb*=1.+across*relief+along*(.121*lip-.32*lap)+across*along*(clay-.5)*.294;
 }
 // The handmade Yuhong walls use this reserved phase on the exposed faces.
 // Keep light mortar and mineral bloom separate from the gate's arch stones.
 if(type==0.&&flag==15.&&phase==246.){
  vec3 n=abs(transpose(mat3(viewMatrix))*vNormal);
  vec2 p=vec2(n.x>n.z?vRealm.z:vRealm.x,vRealm.y);
  vec2 d=vec2(.354,.148);
  vec2 st=p/d;
  st.x+=.5*mod(floor(st.y),2.);
  float fine=1.-smoothstep(.026,.21,length(fwidth(p)));
  float stone=aqrnd(floor(st)+11.);
  vec2 cell=abs(fract(st+.5)-.5)*d;
  float joint=1.-smoothstep(.004,.011+.376*length(fwidth(p)),min(cell.x,cell.y));
  float bloomNoise=.53*aqrnd(floor(st*vec2(.18,.21)))+.47*aqrnd(floor(st*vec2(.043,.102)));
  float mineral=smoothstep(.58,.95,bloomNoise*.617+stone*.436);
  vec3 value=diffuseColor.rgb*(.732+.396*stone+.081*bloomNoise);
  value=mix(value,vec3(.505,.484,.455),.633*mineral+.233*joint);
  diffuseColor.rgb=mix(diffuseColor.rgb,value,fine);
 }
 // Brushed, folded sheets on the mall. Fade fine individual flutes before
 // the projected spacing reaches one pixel, retaining the glancing highlight.
 if(flag==12.&&type==5.&&phase>=131.){
  float a=1.-smoothstep(.162,.877,width.x);
  float grooves=sin(vBay.x*6.2831853);
  vec3 r=transpose(mat3(viewMatrix))*reflect(-forward,normalize(vNormal));
  float sheen=pow(max(0.,1.-abs(r.x-.335*r.z+.237*grooves*a)),3.);
  diffuseColor.rgb*=.892+.094*a*grooves+.374*sheen-.223*stripe(vBay.x,.048,width.x)*a;
  aqEmissive+=vec3(.13,.088,.053)*sheen;
 }
 if(flag==15.&&type==5.){
  vec2 panel=floor(vBay);
  float uneven=aqrnd(panel+phase);
  vec3 reflection=transpose(mat3(viewMatrix))*reflect(-forward,normalize(vNormal));
  float edge=1.-clamp(abs(dot(forward,normalize(vNormal))),0.,1.);
  float skyline=reflection.y+.019*sin(reflection.x*32.+reflection.z*13.)-.051;
  float up=smoothstep(-.106,.191,skyline);
  vec3 ceiling=mix(vec3(.465,.635,.784),vec3(.747,.486,.408),uDusk);
  float rim=1.-smoothstep(.026,.412,abs(skyline-.17));
  vec3 sky=mix(vec3(.085,.106,.117),ceiling*(.77+.44*rim),up);
  float frame=max(stripe(vBay.x,.021,width.x),stripe(vBay.y,.019,width.y));
  float spandrel=1.-smoothstep(.145-width.y,.145+width.y,abs(fract(vBay.y*.5)-.93));
  float sash=step(.953,uneven);
  float open=step(.977,uneven);
  float inner=max(stripe(vBay.y+.195,.034,width.y),stripe(vBay.x,.054,width.x));
  float shadow=clamp(1.-.224*spandrel-.31*open-.31*inner*sash,0.,1.);
  float keep=1.-smoothstep(.109,.705,coverage);
  float amount=1.-keep*(.616*frame+.12*(1.-uneven));
  float sheen=.084+.295*edge*edge;
  vec3 blue=base*(.67+.18*up)+sky*sheen;
  diffuseColor.rgb=blue*amount*mix(.914,shadow,keep);
  aqGlaze=.84*(1.-keep*.46*frame);
  vec2 room=floor((vBay+vec2(mod(floor(vBay.y*.5),2.),0.))/vec2(3.,2.));
  float lamp=aqrnd(room+vec2(phase,.135));
  float internal=mix(.061,step(.831,lamp)*(.216+.136*uneven)*(1.-.94*spandrel),keep);
  vec3 glow=mix(vec3(1.,.587,.32),vec3(.616,.838,1.),step(.923,lamp));
  aqEmissive=amount*(sky*(.052+.188*edge*edge)*(1.-uNight*.96)+glow*uNight*internal);
 }
`
const trafficFinish=`
 // The street layer is instanced. Use the transformed normal, not the source
 // frame of the mesh, for horizon and sky reflections. No environment fetch.
 if(type==10.){
  vec3 reflected=transpose(mat3(viewMatrix))*reflect(-forward,normalize(vNormal));
  float angle=1.-abs(dot(forward,normalize(vNormal)));
  float above=smoothstep(-.16,.32,reflected.y);
  float glint=pow(clamp(angle,0.,1.),2.43);
  vec3 ambient=mix(vec3(.036,.04,.032),vec3(.188,.278,.393),above);
  if(flag==5.){
   float d=reflected.x*14.+reflected.z*31.;
   float glass=reflected.y-.062*sin(d)-.034*cos(d*3.48);
   float tree=smoothstep(.109,.114+min(.26,fwidth(glass)),glass);
   vec3 horizon=mix(vec3(.05,.063,.05),vec3(.318,.404,.451),tree);
   float lobe=1.-smoothstep(.052,.31,abs(glass-.33));
   float band=.528+lobe*.612;
   float rim=1.-smoothstep(.001,.056,abs(glass-.138));
   float glare=1.-smoothstep(.005,.164,abs(glass-.533));
   aqEmissive=(horizon*(.164+.49*glint)*band+vec3(.046,.049,.059)*(.77*rim+.273*glare))*(1.-uNight*.976);
   diffuseColor.rgb=base*.574+horizon*(.134+glint*.151);
   aqGlaze=.886;
  }else if(flag==1.||flag==3.){
   aqGlaze=flag==3.?1.:.806;
   aqEmissive=ambient*(.026+glint*.174)*(1.-uNight*.944);
   diffuseColor.rgb=mix(base,ambient*.271+base*.316,.198*glint);
  }else if(flag==6.){
   diffuseColor.rgb=base*.756;
   aqEmissive=base*(.052+uDusk*.484+uNight*1.962);
  }
 }
`
export function cityMaterial(env,key='city'){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.025})
 const quay=key==='quay',isSite=key==='heritage'||quay||key==='city',tex=isSite?swatch(env):null
 const selfShade=isSite
 if(selfShade)mat.defaultAttributeValues={shelter:[0]}
 mat.customProgramCacheKey=()=>key+'_bay_4'
 mat.onBeforeCompile=s=>{
  if(isSite)s.uniforms.uStone={value:tex}
  if(quay)s.uniforms.uRevet={value:rockTile(env)}
  s.uniforms.uRiverLevel=uniform(env,'riverLevel',15.205);s.uniforms.uNight=uniform(env,'night',0);s.uniforms.uDusk=uniform(env,'dusk',0)
  s.vertexShader='attribute vec2 bay; attribute vec2 styleId;\n'+preamble+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vBay=bay/128.;float digits=styleId.y;
   vStyle=vec4(mod(digits,16.),mod(floor(digits/16.),16.),floor(digits/256.),styleId.x);
   vRealm=position;vGround=position.y;
  `)
  s.fragmentShader=(quay?'uniform sampler2D uRevet;\n':'')+(isSite?'uniform sampler2D uStone;\n':'')+preamble+functions+s.fragmentShader
   .replace('#include <color_fragment>','#include <color_fragment>\n'+facade+(isSite?heritageMaterial:'')+(quay?bankFinish:'')+(isSite?siteLighting:'')+(key==='vehicles'?trafficFinish:key==='city'?curtainFinish:''))
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.25,aqGlaze);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(isSite?(quay?relief.replace('if(aqRelief!=','if(flag!=15.&&aqRelief!=')+bankNormal:relief)+'\nroughnessFactor*=1.-aqVarnish;':''))
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=aqEmissive;')
  if(selfShade){
   s.vertexShader='attribute float shelter; varying float vShelter;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvShelter=shelter;')
   s.fragmentShader='varying float vShelter;\n'+s.fragmentShader.replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+(key==='city'?courtyardAO:visibility))
  }
  if(key==='city'){
   s.uniforms.uPicked=uniform(env,'picked',-1)
   s.fragmentShader='uniform float uPicked;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(abs(vStyle.w-uPicked)<.5)outgoingLight=outgoingLight*vec3(.91,.69,.47)+vec3(.214,.114,.032);
    #include <opaque_fragment>`)
  }
  if(key==='heritage'){
   // Over the river the main span remains visible through the warmer city haze.
   s.fragmentShader='#define AQ_MIST_FACTOR ((vRealm.x>1029. && vRealm.x<1146. && vRealm.z>2800.) ? .505 : 1.)\n'+s.fragmentShader
  }
  pools(env,s,quay?.812:key==='city'?.724:.489)
 }
 return mat
}

// Transparent balustrades live in a single optional pass after the opaque
// masonry. The dark bronze rails and jambs participate in normal depth/shadows.
export function mountRailGlass(mesh){
 const panes=mesh.geometry.userData.glazing
 if(!panes?.length)return
 const p=[],n=[],idx=[]
 for(const [x,y,z,angle,w,h]of panes){
  const c=Math.cos(angle),s=Math.sin(angle),k=p.length/3
  for(const [i,j]of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   p.push(x+c*w*.5*i,y+h*.5*j,z+s*w*.5*i);n.push(-s,0,c)
  }
  idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3))
 g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n),3))
 g.setIndex(idx)
 const mat=new T.MeshStandardMaterial({color:0x829c9f,metalness:.13,roughness:.25,transparent:true,opacity:.218,depthWrite:false,side:T.DoubleSide})
 mat.forceSinglePass=true
 mat.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float edge=mix(.047,1.,pow(clamp(1.-abs(dot(normalize(vViewPosition),normal)),0.,1.),3.65));
   diffuseColor.a+=.539*edge;
   outgoingLight+=vec3(.031,.046,.056)*(.461+edge*3.);
   #include <opaque_fragment>`)
 }
 mat.customProgramCacheKey=()=> 'aq-rails'
 const o=new T.Mesh(g,mat)
 o.name='连廊玻璃';o.renderOrder=3;o.raycast=()=>{}
 mesh.add(o)
 return o
}
