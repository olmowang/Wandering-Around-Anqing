import * as T from '../lib/three.js'
// Local sky, drawn at infinity. The mirror uses the same sky and cloud field.
// Uniform colours and the light direction are linear and shared with the river.
const vertexShader=`
 varying vec3 vRay;
 void main(){
  vRay=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=p.xyww;
 }`
const fragmentShader=`
 #include <common>
 #include <dithering_pars_fragment>
 varying vec3 vRay;
 uniform sampler2D uCloud;
 uniform vec3 uTop,uMist,uSun,uScatter,uLight;
 uniform float uAirNight,uTwilight,uOvercast;
 float grain(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1073,.0975,.1281));
  q+=dot(q,q.yzx+11.641);
  return fract((q.x+q.y)*q.z);
 }
 void main(){
  vec3 r=normalize(vRay);
  float h=max(.0,r.y);
  float facing=max(dot(r,uSun),0.);
  float rim=1.-smoothstep(.005,.362,h);
  float air=1.-exp(-h*3.57);
  // The low sun scatters further along the western horizon.
  vec3 middle=mix(uTop,uMist,.25);
  vec3 sky=mix(uMist,middle,smoothstep(-.07,.387,h));
  sky=mix(sky,uTop,.741*air+.259*smoothstep(.26,.98,h));
  float west=pow(facing,4.)*(.27+.73*rim);
  sky+=uScatter*(pow(facing,3.)*.206+.658*west+pow(facing,32.)*.364);
  float height=max(.065,h+.128);
  vec2 xz=r.xz/height;
  // Broken cirrus above a shallower, warmer line of lower clouds.
  vec2 q=vec2(dot(xz,vec2(.884,.465)),dot(xz,vec2(-.465,.884)));
  vec3 samples=texture2D(uCloud,q*vec2(.152,.196)+vec2(.71,.391)).rgb-.5;
  vec3 cells=texture2D(uCloud,q*vec2(.309,.572)+samples.rg*.042).rgb-.5;
  vec3 filaments=texture2D(uCloud,q*vec2(.202,.953)+samples.gb*.14+vec2(.723,.167)).rgb-.5;
  float cumulus=samples.r*.855+.35*cells.g+.179*cells.b+.099*filaments.g;
  float thin=.551*samples.g+.274*filaments.r+.295*filaments.b+.194*cells.b;
  float coverage=smoothstep(.142-.084*uTwilight-.362*uOvercast,.371-.282*uOvercast,cumulus-.207*h);
  float vapour=smoothstep(-.071,.337,thin)*.348;
  float layer=smoothstep(.006,.142,h)*(1.-.62*smoothstep(.416,.91,h));
  float weight=clamp((coverage+vapour)*layer,0.,.976);
  vec3 pearl=vec3(.951,.958,.965)+.578*cells.g+.224*samples.b;
  vec3 cloud=mix(pearl,mix(vec3(.292,.242,.348),vec3(1.25,.677,.391),min(1.,west*1.8+thin*.46+.34)),uTwilight);
  cloud=mix(cloud,vec3(.036,.047,.079)*max(.3,1.+cells.g*.69),uAirNight);
  sky=mix(sky,cloud,weight*(.52+.224*uTwilight+.23*uAirNight+.179*uOvercast));
  sky+=uLight*(.042*pow(facing,17.)+.108*pow(facing,118.)+.136*pow(facing,849.)+1.7*smoothstep(.999937,.999983,facing))*(1.-coverage*.886);
  // Keep the horizon continuous against the air perspective at long range.
  sky=mix(uMist,sky,smoothstep(-.057,.071,r.y));
  if(uAirNight>.1){
   // A moon above the downstream reach, on the bearing seen from the west landing.
   vec3 lunar=normalize(vec3(.7654,.6118,.1931));
   float d=distance(r,lunar);
   float aura=exp(-9.41*d)*.092+exp(-51.8*d)*.275;
   float disk=1.-smoothstep(.0041,.0061+fwidth(d)*.49,d);
   vec3 silver=vec3(.971,.927,.785);
   sky+=silver*(aura+disk*2.61)*uAirNight*(1.-weight*.36);
   vec2 stars=q*109.;
   float seed=grain(floor(stars)+.072);
   float point=(1.-smoothstep(.018,.114,length(fract(stars)-.5)))*smoothstep(.997,.99983,seed);
   sky+=vec3(.38,.469,.663)*point*smoothstep(.237,.576,h)*uAirNight;
  }
  gl_FragColor=vec4(max(vec3(0.),sky),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
 }`
export function horizon(env){
 const tex=new T.TextureLoader().load('assets/cloud.webp',()=>env.invalidate?.())
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 const color=()=>({value:new T.Color()}),u={uTop:color(),uMist:color(),uSun:{value:new T.Vector3()},uScatter:color(),uLight:color(),
   uAirNight:{value:0},uTwilight:{value:0},uOvercast:{value:0},uCloud:{value:tex}}
 const mat=new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,depthWrite:false,
  side:T.BackSide,depthTest:true,dithering:true,fog:false,transparent:false})
 const sky=new T.Mesh(new T.BoxGeometry(2,2,2),mat)
 sky.name='江天空色';sky.renderOrder=110;sky.frustumCulled=false;sky.userData.sky=true
 env.scene.add(sky)
 return u
}
