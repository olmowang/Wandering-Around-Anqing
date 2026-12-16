// Full-resolution colour and depth. A reduced-size depth-aware occlusion pass
// darkens contact areas, preserving the sky and the other side of a roofline.
import * as T from '../lib/three.js'
import {uniform} from './model.js'
const plane=`
 varying vec2 uv0;
 void main(){
  uv0=.5*position.xy+.5;
  gl_Position=vec4(position.xy,0.,1.);
 }`
const optics=`
 varying vec2 uv0;
 uniform sampler2D uDepth;
 uniform vec2 uPlanes,uTexel;
 uniform mat4 uInverse;
 uniform float uNight,uDusk;
 float depthAt(vec2 p){
  float v=texture2D(uDepth,p).r;
  return uPlanes.x*uPlanes.y/(uPlanes.x+(1.-v)*(uPlanes.y-uPlanes.x));
 }
 vec3 sampleAt(vec2 p){
  float z=depthAt(p);
  vec2 a=(p*2.-1.)*vec2(uInverse[0].x,uInverse[1].y)+uInverse[3].xy;
  return vec3(a,-1.)*z;
 }
 vec2 packDepth(float z){
  float x=clamp(log2(1.+z)/16.,0.,.999);
  float y=fract(x*255.);
  return vec2(x-y/255.,y);
 }
 float fromDepth(vec2 u){
  return exp2(16.*(u.x+u.y/255.))-1.;
 }
`
const occlusion=optics+`
 float phase(vec2 px){
  return fract(52.982*fract(dot(px,vec2(.06711056,.00583715))));
 }
 vec3 tangent(vec3 a,vec3 b){
  return abs(a.z)<abs(b.z)?a:b;
 }
 void main(){
  vec2 xy=(floor(uv0/uTexel)+.5)*uTexel;
  vec3 p=sampleAt(xy);
  float z=-p.z;
  float visibility=1.;
  if(z<min(1680.,uPlanes.y*.99)){
   vec3 DX=tangent(sampleAt(xy+vec2(uTexel.x,0.))-p,p-sampleAt(xy-vec2(uTexel.x,0.)));
   vec3 DY=tangent(sampleAt(xy+vec2(0.,uTexel.y))-p,p-sampleAt(xy-vec2(0.,uTexel.y)));
   vec3 N=normalize(cross(DX,DY)+vec3(.0,.0,1.e-13));
   if(dot(p,N)>0.)N=-N;
   float projected=uTexel.y*2.*z*uInverse[1].y;
   float radius=min(21.,.676+z*.044);
   float span=min(39.,radius/projected);
   float maxD=max(3.,min(64.,span*1.82))*projected;
   float start=6.28318*phase(gl_FragCoord.xy);
   vec2 dir=vec2(cos(start),sin(start));
   float sum=0.;
   float w=0.;
   for(int i=0;i<TAPS;i++){
    float s=(float(i)+.29)/float(TAPS);
    vec2 d=dir*(1.49+s*s*span);
    vec2 off=floor(d+.5)*uTexel;
    vec3 V=sampleAt(xy+off)-p;
    float r2=max(dot(V,V),.00000001);
    float falloff=max(0.,1.-r2/(maxD*maxD));
    float cosA=max(.0,dot(N,V)*inversesqrt(r2)-.089);
    float nearWeight=1.-.421*s;
    sum+=cosA*falloff*falloff*nearWeight;
    w+=nearWeight;
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
   }
   float amt=(1.-smoothstep(612.,1680.,z))*(1.-.28*uNight);
   visibility=clamp(1.-amt*sum/max(w,.01)*2.07,.326,1.);
  }
  gl_FragColor=vec4(visibility,packDepth(z),1.);
 }
`
const luminous=`
 varying vec2 uv0;
 uniform sampler2D uInput;
 uniform float uCut;
 uniform vec2 uStep;
 vec3 light(vec2 d){
  vec3 col=texture2D(uInput,uv0+d*uStep).rgb;
  float high=max(max(col.r,col.g),col.b);
  return min(col,vec3(6.))*smoothstep(uCut*.48,uCut+.001,high);
 }
 void main(){
  vec3 r=light(vec2(-1.,1.))+light(vec2(1.,1.))+light(vec2(1.,-1.))+light(vec2(-1.,-1.));
  vec3 b=light(vec2(0.,0.))*.5;
  b+=.25*(light(vec2(2.,0.))+light(vec2(-2.,0.))+light(vec2(0.,-2.))+light(vec2(0.,2.)));
  gl_FragColor=vec4((.57*r+b)/3.78,1.);
 }
`
const finish=optics+`
 #include <common>
 #include <dithering_pars_fragment>
 uniform sampler2D uImage,uAo,uHalo,uSpill,uWide;
 uniform vec2 uCells;
 uniform float uScreen;
 uniform float uAoScale;
 float contact(float z){
  if(z>1670.||uAoScale<=.0)return 1.;
  vec2 px=uv0*uCells;
  vec2 p=floor(px)+.5;
  vec2 delta=px-p;
  float den=0.,total=0.;
  float e=max(.042,(z+.47)*uTexel.y*2.*uInverse[1].y*6.81);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
   vec2 d=vec2(float(i),float(j));
   vec3 a=texture2D(uAo,(p+d)/uCells).rgb;
   float dz=abs(fromDepth(a.gb)-z)/e;
   float w=(1.-smoothstep(.25,1.,dz))*max(.0,1.48-length(d-delta));
   total+=w*(1.-a.r);
   den+=w;
  }
  return clamp(1.-uAoScale*total/max(.17,den),.322,1.);
 }
 void main(){
  vec3 col=texture2D(uImage,uv0).rgb;
  float z=depthAt(uv0);
  float o=contact(z);
  float lum=dot(col,vec3(.2126,.7152,.0722));
  col*=mix(o,1.,smoothstep(.52,1.43,lum)*.51);
  if(uNight>.002){
   vec3 bloom=texture2D(uHalo,uv0).rgb*.37+texture2D(uSpill,uv0).rgb*.556+texture2D(uWide,uv0).rgb*.626;
   col+=bloom*(.329*uNight+.041*uDusk);
  }
  // A subtle optical rolloff. Keep the central part photometrically neutral.
  vec2 radial=(uv0-.5)*1.4142;
  float v=dot(radial,radial);
  col*=1.-v*v*(.081+.086*uNight+.028*uDusk);
  vec3 grade=mix(vec3(1.017,1.011,1.015),vec3(1.044,1.026,.99),uNight);
  col*=grade;
  gl_FragColor=vec4(max(vec3(0.),col),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
 }`
export function lens(env){
 const {renderer,camera,scene}=env
 const debug=['localhost','127.0.0.1'].includes(location.hostname)?new URLSearchParams(location.search):new URLSearchParams()
 if(debug.has('plain'))return ()=>renderer.render(scene,camera)
 const phone=env.portable
 const gl=renderer.getContext()
 // MSAA belongs on the scene render target. The final canvas only sees a
 // full-screen triangle. Avoid a second set of multisampled colour/depth buffers.
 const samples=format=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)||[])
 const depthSamples=samples(gl.DEPTH_COMPONENT24)
 const available=format=>samples(format).filter(n=>depthSamples.includes(n)&&n<=4)
 const floating=renderer.extensions.has('EXT_color_buffer_float')?available(gl.RGBA16F):[]
 const hdr=floating.length>0
 const type=hdr?T.HalfFloatType:T.UnsignedByteType
 const allowed=hdr?floating:available(gl.RGBA8)
 const msaa=phone&&allowed.includes(2)?2:Math.max(0,...allowed)
 const depth=new T.DepthTexture(2,2,T.UnsignedIntType)
 depth.magFilter=depth.minFilter=T.NearestFilter
 const picture=new T.WebGLRenderTarget(2,2,{type,depthTexture:depth,samples:msaa,depthBuffer:true})
 const ao=new T.WebGLRenderTarget(2,2,{depthBuffer:false,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
 const blur=[0,1,2].map(()=>new T.WebGLRenderTarget(2,2,{depthBuffer:false}))
 const vec=(x=1,y=1)=>({value:new T.Vector2(x,y)})
 const U={uDepth:{value:depth},uImage:{value:picture.texture},uTexel:vec(),uPlanes:vec(),uInverse:{value:camera.projectionMatrixInverse},
 uNight:uniform(env,'night',0),uDusk:uniform(env,'dusk',0),uCells:vec(),uAo:{value:ao.texture},uHalo:{value:blur[0].texture},
 uSpill:{value:blur[1].texture},uWide:{value:blur[2].texture},uAoScale:{value:debug.has('noao')?0:1},uScreen:{value:0}}
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const material=(fragmentShader,uniforms=U,opts={})=>new T.ShaderMaterial({uniforms,fragmentShader,vertexShader:plane,toneMapped:false,depthTest:false,depthWrite:false,...opts})
 const R=material(occlusion,U,{defines:{TAPS:phone?10:16}}),E=material(finish,U,{toneMapped:true,dithering:true})
 const B=material(luminous,{uInput:{value:picture.texture},uCut:{value:0},uStep:vec()})
 const face=new T.Mesh(geom,E);face.frustumCulled=false
 const size=new T.Vector2()
 const state=env.post={msaa,hdr,picture,U,ao,quality:1}
 const pass=(mat,target)=>{
  face.material=mat
  renderer.setRenderTarget(target)
  renderer.render(face,ortho)
 }
 renderer.info.autoReset=false
 return ()=>{
  renderer.info.reset()
  renderer.getDrawingBufferSize(size)
  const w=size.x,h=size.y
  if(picture.width!==w||picture.height!==h){
   picture.setSize(w,h)
   const factor=phone?.432:.537
   ao.setSize(Math.max(1,Math.floor(w*factor)),Math.max(1,Math.floor(h*factor)))
   U.uCells.value.set(ao.width,ao.height)
   U.uTexel.value.set(1/w,1/h)
   blur.forEach((r,j)=>r.setSize(Math.max(1,w>>((j+1)*2)),Math.max(1,h>>((j+1)*2))))
  }
  U.uPlanes.value.set(camera.near,camera.far)
  renderer.setRenderTarget(picture)
  renderer.render(scene,camera)
  if(U.uAoScale.value>0)pass(R,ao)
  if(U.uNight.value>.002){
   for(let i=0;i<3;i++){
    const src=i?blur[i-1]:picture
    B.uniforms.uInput.value=src.texture
    B.uniforms.uCut.value=i?0:.458+.74*(1.-U.uNight.value)
    B.uniforms.uStep.value.set(1.17/src.width,1.17/src.height)
    B.uniformsNeedUpdate=true
    pass(B,blur[i])
   }
  }
  pass(E,null)
 }
}
