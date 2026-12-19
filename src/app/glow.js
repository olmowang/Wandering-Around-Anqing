// Light received from the street and levee. Two colour channels are stored
// as square roots. The third carries local grade, used to limit vertical spill.
import * as T from '../lib/three.js'
export function sources(env){
 if(!env.pools)env.pools={map:{value:null},power:{value:0},enabled:false}
 return env.pools
}
export function illuminate(env){
 const u=sources(env)
 if(u.enabled)return
 u.enabled=true
 new T.TextureLoader().load('assets/evening.webp',tex=>{
  u.map.value=tex;u.power.value=1;env.invalidate?.()
 },undefined,()=>{u.enabled=false})
}
const lightField=`
 uniform sampler2D uStreetLight;
 uniform float uStreetWeight,uStreetNight;
 vec3 roadIrradiance(vec3 world,vec3 N,float yPad,vec3 eye){
  vec2 p=(world.xz-vec2(-3160.,1180.))/vec2(3379.2,1996.8);
  vec2 border=min(p,1.-p);
  float conf=smoothstep(.001,.011,min(border.x,border.y));
  vec3 samp=texture2D(uStreetLight,vec2(p.x,1.-p.y)).rgb;
  float y=world.y-samp.b*63.75;
  conf*=1.-smoothstep(4.+yPad,10.97+yPad,abs(y));
  vec2 shade=samp.rg*samp.rg;
  // Smoother surface response at grazing angles, sharpest on stone pavements.
  float grazing=pow(1.-abs(dot(eye,N)),3.);
  float weight=.489+.54*max(0.,N.y)+.315*grazing;
  vec3 light=vec3(1.0,.563,.214)*shade.r+vec3(.866,.919,1.0)*shade.g;
  // Put ambient spill on the stone floor without washing out the west arch.
  if(world.x<-2495.&&world.y>27.&&world.z>2364.&&world.z<2411.)
   weight*=.265+.735*smoothstep(8.,21.,distance(world.xz,vec2(-2521.28,2384.94)));
  // Spill from the two under-deck lights and the raised pavements.
  if(world.x< -2600.&&world.x> -2698.&&world.z>2530.&&world.z<2765.){
   vec2 d=world.xz-vec2(-2644.008,2640.61);
   float s=dot(d,vec2(-.29114,.95668)),u=abs(dot(d,vec2(.95668,.29114)));
   float curb=1.-smoothstep(1.,6.3,abs(u-9.8));
   float walk=curb*(1.-smoothstep(86.,102.,abs(s)));
   float lightY=world.y-32.1+.024*s;
   float lamp=exp(-.044*pow(abs(mod(s+1.7,31.)-15.5),2.));
   light+=vec3(.68,.73,.78)*walk*(.12+.35*lamp+.44*exp(-.07*s*s))*
      (1.-smoothstep(1.1,4.6,abs(lightY)));
  }
  if(world.x> -2375.&&world.x< -2250.&&world.z>2414.&&world.z<2545.){
   vec2 d=world.xz-vec2(-2271.1,2415.7);
   float s=dot(d,vec2(-.52586,.85057));
   float u=dot(d,vec2(.85057,.52586))+.05*max(0.,s-69.6)+.302*max(0.,s-106.);
   float wash=(1.-smoothstep(2.6,5.,abs(u)))*smoothstep(7.,15.,s)*(1.-smoothstep(126.,140.,s));
   light+=vec3(.57,.43,.31)*wash*(.21+.049*cos(1.62*s))*(1.-smoothstep(29.,33.,world.y));
  }
  // The two theatre entrances and their upper fascia cast shallow
  // pools of light into the street. Restrict the red eaves to the screen.
  vec2 op=world.xz-vec2(-2383.,2402.);
  float u=dot(op,vec2(-.83754,-.54636));
  float v=dot(op,vec2(.54636,-.83754));
  if(abs(u)<16.&&v> -2.&&v<17.){
   float fall=1.-smoothstep(1.6,15.7,v);
   float y=world.y-28.78;
   float wash=(1.-smoothstep(4.5,14.5,y))*(.86+.142*cos(1.983*u));
   light+=vec3(1.,.673,.329)*fall*max(0.,wash)*smoothstep(1.,5.,y)*.671;
   light+=vec3(.29,.38,.586)*fall*(1.-smoothstep(.3,4.7,y))*.582;
  }
  return max(light-.001,vec3(.0))*conf*weight*1.61;
 }
`
export function pools(env,s,strength=1,ground=false){
 const u=sources(env),bag=env.uniforms??={}
 s.uniforms.uStreetLight=u.map
 s.uniforms.uStreetWeight=u.power
 s.uniforms.uStreetNight=bag.night??={value:0}
 s.fragmentShader=lightField+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(uStreetNight>.001&&uStreetWeight>.001){
  vec3 V=transpose(mat3(viewMatrix))*vViewPosition;
  vec3 N=normalize(transpose(mat3(viewMatrix))*normal);
  vec3 incident=roadIrradiance(cameraPosition-V,N,${ground?'3.3':'.73'},normalize(V));
  totalEmissiveRadiance+=diffuseColor.rgb*incident*uStreetNight*${strength.toFixed(3)};
 }`)
}
// Dedicated light treatments use the actual wall and eave courses in the glTF.
export const siteLighting=`
 if(type==8.&&phase==75.){
  float y=vRealm.y-21.88;
  if(flag==11.||flag==3.||flag==14.){
   float lit=clamp(diffuseColor.r*2.,0.,1.);
   diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.25,1.199,1.068)+vec3(.024,.023,.021),diffuseColor.rgb*1.12,lit);
   aqEmissive+=vec3(.024,.0255,.026)*(1.-uNight);
  }
  if(flag==12.){
   float chalk=smoothstep(.39,.789,diffuseColor.g);
   vec3 lime=mix(diffuseColor.rgb,vec3(1.024,1.038,1.01),.40*chalk);
   diffuseColor.rgb=lime;
  }
  if(flag==6.&&y>49.18)diffuseColor.rgb*=vec3(.585,.522,.834);
  if(uNight>.001){
   float row=y<6.28?0.:y<13.7?8.15:y<20.74?15.68:y<26.86?22.47:y<32.79?28.677:y<38.41?34.528:39.86;
   float h=y-row;
   float stripe=exp(-abs(h-.58)*1.41);
   float amber=exp(-abs(h+1.12)*2.74);
   float edge=exp(-abs(h+2.02)*3.137);
   float top=exp(-abs(y-43.893)*2.27);
   vec3 gold=vec3(1.,.504,.106);
   if(flag==11.){
    float lit=clamp(diffuseColor.r*2.41,0.,1.);
    aqEmissive=gold*(.012+.067*lit+(.61*edge+.088*amber+1.169*stripe+top*.731)*(.233+lit))*uNight;
   }else if(flag==12.){
    float up=1.-smoothstep(.31,3.68,h);
    float rim=.101+.224*up+.822*stripe+.67*top;
    aqEmissive=diffuseColor.rgb*gold*rim*uNight;
   }else if(flag==3.||flag==14.){
    aqEmissive+=gold*(.021+.156*edge+top*.372)*uNight;
   }else if(y>47.)aqEmissive*=.582;
  }
 }
 if(uNight>.001){
  float h=vRealm.y;
  vec2 xz=vRealm.xz;
  vec3 gold=vec3(1.,.567,.197);
  // High level lamps belong to the buildings. The street light field is
  // height-limited and only contributes to the pavement and lower walls.
  if(xz.x> -2401.&&xz.x< -2365.&&xz.y>2388.&&xz.y<2415.){
   vec2 d=xz-vec2(-2383.,2402.);
   float u=dot(d,vec2(-.83754,-.54636)),v=dot(d,vec2(.54636,-.83754));
   float y=h-28.78;
   if(abs(u)<12.94&&v> -1.06&&v< -.34&&y>5.03&&y<14.76){
    float dy=max(.0,y-5.32);
    float t=mod(u+1.349,2.698)-1.349;
    float spread=.81+.33*dy;
    float beam=exp(-t*t/(spread*spread));
    float end=1.-smoothstep(8.,13.,abs(u));
    float wash=exp(-dy*.42)*(.28+beam*.87)*(.29+.71*end);
    float spill=exp(-.23*abs(u+7.25)-.67*abs(y-12.97));
    aqEmissive+=diffuseColor.rgb*vec3(1.,.678,.373)*(wash*2.07+.022+.31*spill)*uNight;
   }
   if(u> -13.48&&u<2.16&&v> -.33&&v<.29&&y>.12&&y<4.84){
    float high=smoothstep(2.39,2.65,y);
    float spots=.18+.36*pow(abs(cos(u*1.091)),4.);
    vec3 shop=mix(vec3(.081,.152,.446),vec3(.139,.437,.515),smoothstep(-5.,-3.6,u));
    aqEmissive+=mix(shop,vec3(.298,.179,.061),high)*spots*uNight;
   }
  }
  if(xz.x> -2046.&&xz.x< -2010.&&xz.y>2475.&&xz.y<2500.){
   vec2 d=xz-vec2(-2027.35,2487.45);
   float u=dot(d,vec2(-.9003,-.4352)),v=dot(d,vec2(.4352,-.9003));
   float y=h-24.35;
   if(abs(u)<15.09&&v> -.62&&v<2.31&&y> -.19&&y<10.99){
    float wash=exp(-.62*abs(y-3.67))*(.6+.39*cos(2.504*u));
    if(flag==5.)aqEmissive+=mix(vec3(.207,.112,.044),vec3(.022,.037,.045),step(4.,y))*uNight;
    aqEmissive+=(diffuseColor.rgb+.072)*vec3(1.,.668,.368)*(.119+wash*1.42)*uNight;
   }
  }
  if(xz.x> -2428.&&xz.x< -2379.&&xz.y>2300.&&xz.y<2331.){
   vec2 d=xz-vec2(-2406.812,2320.346);
   float u=dot(d,vec2(.92903,.37006)),v=dot(d,vec2(-.37006,.92903));
   if(abs(u)<19.47&&v> -5.11&&v<2.08&&h>28.65&&h<43.41){
    float light=exp(-.58*abs(h-38.742))*(.46+.33*cos(1.666*u));
    float entry=1.-smoothstep(7.11,10.,abs(u));
    aqEmissive+=(diffuseColor.rgb+.032)*vec3(1.,.796,.537)*(.198+.263*entry+1.095*light)*uNight;
   }
  }
  if(type==7.&&phase>=184.&&phase<=189.){
   vec2 street=xz-vec2(-2533.2,2376.7);
   float s=dot(street,vec2(.822803,.568326));
   float y=h-32.014+.0337*max(0.,s-38.);
   if(flag==5.){
    float unit=aqrnd(vec2(floor(s*.193),phase));
    vec3 gaze=normalize(transpose(mat3(viewMatrix))*forward);
    vec2 side=vec2(.822803,.568326);
    vec2 local=vec2(s,y)-vec2(dot(side,gaze.xz),gaze.y)*1.073;
    float pane=aqrnd(vec2(floor(local.x*.71),phase));
    float open=step(.399,pane);
    float stripes=stripe(local.x*.86,.031,fwidth(local.x)*.46);
    float ledge=stripe(local.y*1.82,.116,fwidth(local.y)*1.74);
    float ceiling=smoothstep(1.81,2.268,y)*(1.-smoothstep(2.419,2.717,y));
    float intensity=.337+.482*unit+.154*open+.23*ceiling;
    float upstairs=smoothstep(3.29,3.914,y);
    intensity*=1.-upstairs*(.41+.491*step(.44,pane));
    intensity*=.937-.311*ledge*open-.42*stripes;
    vec3 paper=mix(vec3(.871,.541,.279),vec3(.672,.865,1.03),mod(phase,2.)*.242+.21*step(188.,phase));
    aqEmissive=paper*(.068+.714*intensity)*uNight;
   }
   if(flag==1.||flag==10.){
    float edge=exp(-abs(y-2.672)*1.734);
    float spill=(.028+.627*edge)*(.45+.455*exp(-abs(s-43.62)*.33));
    aqEmissive+=diffuseColor.rgb*vec3(1.,.601,.247)*spill*uNight;
   }
  }
  if(type==13.&&phase==116.){
   vec2 p=xz-vec2(-1647.5,3020.6);
   float u=abs(p.x+.0247*p.y);
   float v=abs(p.y-.0247*p.x);
   float spill=exp(-.35*abs(h-22.11)-.31*abs(v-4.55));
   float lintel=exp(-.13*u*u-.154*abs(h-22.52));
   float trim=exp(-.98*abs(h-27.214)-.275*abs(v-4.36));
   float ramp=1.-smoothstep(3.92,7.73,v);
   vec3 lamp=vec3(1.,.778,.479)*(.04+.173*spill+.051*trim+.12*ramp*lintel);
   if(flag==5.)aqEmissive*=.491;
   aqEmissive+=diffuseColor.rgb*lamp*uNight;
  }
  if(type==13.&&(phase==118.||phase==119.)){
   float y=h-uRiverLevel;
   float beam=exp(-abs(y-3.562)*.974);
   float pilot=exp(-abs(y-6.377)*.883);
   vec3 blue=vec3(.653,.791,1.);
   if(flag==5.){
    float cool=step(4.533,y);
    aqEmissive*=.482;
    aqEmissive+=vec3(.039,.048,.072)*cool*uNight;
   }else if(flag==7.)aqEmissive*=1.493;
   else{
    vec3 lit=phase==119.?vec3(.18,.193,.203)*(1.-smoothstep(3.,6.8,y))
     :blue*.058+vec3(1.,.687,.394)*(.132*beam+.093*pilot);
    aqEmissive+=diffuseColor.rgb*lit*uNight;
   }
  }
  // The two disused intakes are unoccupied. Light falls on the outer masonry.
  vec2 greyDelta=xz-vec2(-2439.18,2982.77);
  float oldPump=length(greyDelta);
  if(oldPump<8.19&&h>15.8){
   vec3 wall=normalize(transpose(mat3(viewMatrix))*vNormal);
   float aim=max(.0,dot(wall,normalize(vec3(-.718,.29,-.644))));
   float light=.061+.693*aim;
   float hit=exp(-.146*abs(h-23.366));
   float amount=light*(.447+.537*hit)*smoothstep(13.641,20.76,h);
   if(flag==5.)aqEmissive=vec3(.0);
   if(flag!=7.&&flag!=8.)aqEmissive+=diffuseColor.rgb*vec3(1.,.904,.654)*uNight*amount*(flag==5.?.227:.828);
  }
  if(length(xz-vec2(-829.4,3011.23))<13.419&&flag==5.)aqEmissive=vec3(0.);
  if(type==8.&&phase==84.){
   // Temple glazed ridge and entrance hall.
   float lantern=exp(-.136*length(xz-vec2(-1035.,2981.)));
   float front=exp(-.082*length(xz-vec2(-1030.,2953.)));
   float e=flag==14.||flag==3.?.123:.054;
   aqEmissive+=gold*diffuseColor.rgb*(e+.31*lantern+.32*front)*uNight;
   if(flag==12.)aqEmissive*=.491;
  }
  if(type==15.&&phase==63.){
   bool west=xz.x< -2440.;
   float y=h-(west?32.014:23.13);
   vec2 p=xz-(west?vec2(-2521.277,2384.935):vec2(-1936.875,2636.483));
   float x=dot(p,west?vec2(-.568,.823):vec2(-.543,.841));
   float wash=exp(-.349*(y-4.812)*(y-4.812))*(1.-.027*x*x);
   float sides=exp(-.73*abs(abs(x)-2.12));
   float bal=exp(-.207*(y-2.61)*(y-2.61));
   float beam=max(.0,.012+.039*sides+wash*.779+bal*(.134*sides+.014));
   float detail=clamp(pow(max(.01,diffuseColor.g*1.8),1.29),.41,1.36);
   if(west){
    float uplight=.81+.196*exp(-abs(y-4.714)*.664);
    float candle=.081+.127*sides+.62*wash+.156*bal;
    vec3 stone=max(vec3(.0),diffuseColor.rgb)*vec3(1.278,.996,.561);
    vec3 face=normalize(transpose(mat3(viewMatrix))*vNormal);
    float rake=clamp(dot(face,normalize(vec3(-.765,-.841,.219))),0.,1.);
    float depth=smoothstep(.037,.765,rake);
    float furrow=mix(.418,1.029,depth);
    aqEmissive+=stone*(candle*.942+.089)*uplight*uNight*furrow;
    aqEmissive+=vec3(.083,.101,.138)*diffuseColor.rgb*bal*uNight;
   }else aqEmissive+=diffuseColor.rgb*vec3(1.,.536,.107)*beam*detail*uNight*.817;
  }
  if(type==15.&&phase==18.&&xz.x<-2495.){
   vec2 lane=xz-vec2(-2533.2,2376.7);
   float fit=exp(-abs(dot(lane,vec2(-.5683,.8228)))*.283);
   float wash=.177+.166*fit+.145*sin(dot(lane,vec2(1.013,.855))+.29);
   aqEmissive+=diffuseColor.rgb*vec3(.903,.68,.412)*wash*uNight;
  }
  if(type==9.&&(phase==143.||phase==170.)){
   float y=h-32.014;
   float lamp=.139+.485*exp(-abs(y-2.754)*.415);
   vec2 st=xz-vec2(-2533.2,2376.7);
   float s=dot(st,vec2(.8228,.5683));
   float lower=1.-smoothstep(1.344,2.484,y);
   float wash=exp(-abs(y-1.423)*.687);
   float lum=aqrnd(floor(vec2(s*.271,.239*y)));
   vec3 warm=mix(vec3(1.,.552,.212),vec3(.936,.925,.971),step(.695,lum));
   aqEmissive+=(diffuseColor.rgb+.019)*warm*lamp*uNight;
   if(flag==5.)aqEmissive+=warm*(.118+.686*lum*lower+wash*.079)*uNight;
   if(flag==7.)aqEmissive=warm*(1.414+.806*lower)*uNight;
   if(flag==1.||flag==14.){
    float lamp=exp(-abs(y-1.691)*1.03);
    float contour=exp(-abs(y-5.196)*1.82)+exp(-abs(y-8.152)*2.063);
    aqEmissive+=(diffuseColor.rgb+.056)*warm*(.741*lamp+.263*contour)*uNight;
   }
  }
  if(type==6.&&phase==21.&&xz.y<2951.){
   vec2 p=xz-vec2(-2395.8,2934.32);
   vec2 l=vec2(dot(p,vec2(.98616,.16582)),dot(p,vec2(-.16582,.98616)));
   float v=h-16.701;
   float wash=exp(-.306*abs(v-6.6));
   float light=exp(-.76*abs(abs(l.x)-5.37))+.75*exp(-.882*abs(abs(l.x)-10.47));
   float glow=.196+.253*wash+.471*light;
   if(flag==10.||flag==1.)aqEmissive+=diffuseColor.rgb*gold*glow*uNight;
   float strip=min(1.,uNight+uDusk*.514);
   if(flag==5.)aqEmissive=aqEmissive*.146+vec3(.018,.021,.023)*uDusk;
   if(flag==10.&&abs(l.x)>10.&&v>6.72){
    float liner=exp(-abs(v-8.777)*4.48)+1.071*exp(-abs(v-8.217)*2.88);
    aqEmissive+=vec3(1.,.692,.266)*strip*diffuseColor.rgb*(.129+1.676*liner);
   }
   if(flag==7.&&abs(l.x)>10.)aqEmissive+=gold*strip*.919;
  }
  if(type==9.&&phase==183.){
   float yy=h-16.701;
   float rim=exp(-abs(yy-13.027)*3.433)+exp(-abs(yy-15.165)*3.374)+.66*exp(-abs(yy-16.829)*3.819);
   float beam=.431+.578*exp(-.628*abs(yy-11.81));
   vec3 norm=normalize(transpose(mat3(viewMatrix))*vNormal);
   float under=clamp(.347-.743*norm.y,.16,1.);
   float light=min(1.,uNight+.541*uDusk);
   float cornice=exp(-abs(yy-12.568)*3.95)+exp(-abs(yy-14.672)*4.07);
   float coat=exp(-abs(yy-13.879)*.924);
   vec3 honey=vec3(1.,.481,.139);
   if(flag!=14.&&flag!=6.){
    vec3 frame=diffuseColor.rgb+vec3(.045,.028,.013);
    float inset=(1.31*cornice+.271*rim)*under;
    float top=1.-.857*smoothstep(15.09,15.32,yy)*smoothstep(-.45,.43,norm.y);
    if(flag==11.)top*=.183;
    aqEmissive+=honey*light*top*(frame*(beam+.942*coat+.679*under)+inset*(.88+1.113*diffuseColor.r));
    if(flag==7.)aqEmissive+=honey*light*2.016;
   }
  }
  if(type==6.&&phase==9.)aqEmissive+=gold*diffuseColor.rgb*(.221+.294*exp(-.848*abs(h-37.117)))*uNight;
  if(type==8.&&phase==91.)aqEmissive+=gold*diffuseColor.rgb*(.327+.323*exp(-.762*abs(h-40.84)))*uNight;
  if(type==7.&&phase==12.){
   vec2 p=xz-vec2(-2143.06,2407.94);
   float u=dot(p,vec2(.367804,-.929903)),z=dot(p,vec2(.929903,.367804));
   float y=h-25.26;
   float entry=1.-smoothstep(2.866,3.344,abs(u));
   float front=smoothstep(8.882,11.186,z);
   if(flag==5.){
    // A dim rear wall and ceiling behind the glazing, in the plaza axes.
    // Offset the reflected details with the eye instead of painting every
    // sash with the same uniform emission.
    vec3 gaze=normalize(transpose(mat3(viewMatrix))*forward);
    float az=dot(gaze.xz,vec2(.929903,.367804));
    float horizontal=dot(gaze.xz,vec2(.367804,-.929903));
    vec2 parallax=vec2(horizontal,gaze.y)/max(.32,abs(az));
    vec2 room=vec2(u,y)-parallax*1.823;
    float low=1.-smoothstep(4.221,4.827,y);
    float high=smoothstep(8.626,9.128,y);
    float floorY=fract((room.y-.855)*.2484);
    vec2 cell=vec2(room.x*.663,(room.y-.855)*.249);
    vec2 dist=max(fwidth(cell),vec2(.001));
    float shelf=1.-stripe(cell.y*6.313,.042,dist.y*3.146);
    float post=1.-stripe(cell.x,.044,dist.x*.724);
    float unit=aqrnd(floor(cell)+vec2(.472,1.3));
    float bare=.042+.058*unit+.099*post;
    float lamp=smoothstep(.57,.899,floorY);
    float curtain=.58+.415*stripe(cell.x*3.84,.21,.1+dist.x*2.);
    float lit=(.119+1.209*lamp)*(.427+1.029*unit)*(.42+.63*shelf*post);
    float foyer=(.31+.623*post*curtain)*(.182+.813*lamp+.225*shelf);
    float lateral=entry*front;
    float interior=mix(mix(lit,bare+.49*lit,lateral*.89),foyer,low*lateral);
    float spill=mix(.52,1.,smoothstep(1.62,2.,y));
    aqEmissive*=.015+.067*interior;
    vec3 tint=mix(vec3(.956,.513,.177),vec3(.519,.679,.775),lateral*low);
    aqEmissive+=tint*(.012+(.47-.174*high)*interior)*uNight*spill;
    float ceiling=smoothstep(6.687,7.673,y)*(1.-smoothstep(7.941,8.796,y));
    float blind=smoothstep(9.73,10.124,y)*(1.-smoothstep(10.153,11.129,y));
    float litBay=mix(.201,.421,unit)*ceiling+.073*blind;
    vec2 steps=vec2(u*2.811,(y-.362)*2.601)-parallax*.832;
    vec2 da=max(fwidth(steps),vec2(.001));
    float light=pane(fract(steps)-.5,vec2(.363,.238),.531*da);
    float neon=smoothstep(1.873,2.321,y)*(1.-smoothstep(2.35,3.193,y));
    vec3 cove=vec3(1.,.607,.26)*litBay*(.45+post*.864);
    vec3 entrance=vec3(.837,.891,.871)*(.037+.34*neon*(.491+.731*light));
    aqEmissive+=uNight*(cove+entrance*low*lateral);
    float heat=.466*exp(-abs(y-3.294)*1.531)*step(.671,unit)*low;
    aqEmissive+=heat*vec3(1.,.672,.215)*uNight;
    aqEmissive+=vec3(.012,.024,.034)*front*entry*low*uNight;
   }
   if(flag==1.){
    float pale=smoothstep(.163,.381,diffuseColor.g);
    float band=fract((y-.894)/4.01);
    float lip=exp(-8.86*abs(band-.733))+.34*exp(-4.54*band);
    float wet=smoothstep(.626,.952,diffuseColor.r);
    float upper=smoothstep(3.6,5.3,y)*front;
    float key=pow(clamp((diffuseColor.g-.123)*3.,0.,1.),1.35);
    float light=(.198*lip+.123*entry+.076*pale)*(.28+.69*front);
    float warm=clamp(1.43*diffuseColor.r-diffuseColor.b*.78,0.,1.);
    vec3 clay=diffuseColor.rgb;
    float edge=1.-smoothstep(.034,.152,abs(z-12.15));
    float line=step(.094,clay.g)*.891*upper*lip+.354*upper*edge;
    aqEmissive+=(clay+.011)*vec3(1.,.689,.352)*(light+line+.37*warm+.081*wet)*uNight;
    aqEmissive+=vec3(1.,.631,.306)*.133*key*upper*lip*uNight;
   }
   if(flag==6.)aqEmissive=vec3(.913,.573,.138)*uNight*.799;
   if(flag==11.)aqEmissive*=.547;
   if(flag==14.)aqEmissive+=vec3(.146,.721,.599)*uNight;
  }
  if(type==5.&&xz.x>-2517.&&xz.x< -2110.&&xz.y>2820.&&xz.y<2972.){
   vec2 tile=vec2(floor((xz.x+xz.y*.48)*.263),floor((h-16.73)*.236));
   float palette=aqrnd(tile+phase);
   float level=exp(-abs(fract((h-16.82)*.237)-.791)*11.);
   if(flag==5.){
    float nearFloor=1.-smoothstep(19.12,22.05,h);
    float bars=aqrnd(floor(vec2(dot(xz,vec2(.923,.341)),.36*h))*vec2(.374,.177));
    vec3 accent=mix(vec3(1.,.557,.257),vec3(.739,.874,1.),step(.664,aqrnd(vec2(phase,tile.y))));
    aqEmissive=accent*((.052+.255*palette+.102*bars)+nearFloor*.376+level*.124)*uNight;
   }
   if(flag==7.)aqEmissive*=2.13;
   if(flag==6.)aqEmissive*=2.56;
   if(flag==3.){
    float line=1.-smoothstep(.0,.23+min(.59,.69*dim.y),vBay.y);
    aqEmissive+=gold*line*uNight*1.069;
   }
   if(flag==14.||flag==3.)aqEmissive+=gold*diffuseColor.rgb*.119*uNight;
   if(flag==1.)aqEmissive+=gold*diffuseColor.rgb*(.212+.524*level)*uNight;
  }
 }`

// The luminaires survive at distances where a 6 cm strip cannot cover a pixel.
// Far markers are tiny depth-tested point sprites with the same origins as the fixtures.
export function glints(env,props,bank){
 const coords=[],tones=[],rays=(x,y,z,k)=>{coords.push(x,y,z);tones.push(k)}
 for(const [x,z,a,side,k] of props.lights){
  const ca=Math.cos(a),sa=Math.sin(a),y=env.streetHeight(x,z)+.145
  if(k===2){for(let n of [-1,1])rays(x+ca*n*.547,y+4.121,z+sa*n*.547,.713)}
  else{
   let p=side*(k===1?1.959:2.289),tall=k===1?7.25:8.1
   rays(x-sa*p,y+tall+.022,z+ca*p,k===1?.673:.277)
   if(k===1)rays(x+.9*side*sa,y+tall-1.194,z-.9*side*ca,.429)
  }
 }
 for(const [x,y,z,a,k] of bank.lamps){
  if(k===2)for(let n of [-1,1])rays(x+n*.479*Math.cos(a),y+3.431,z+n*.479*Math.sin(a),.37)
  else rays(x,y+(k?3.806:3.547),z,.542)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 geometry.setAttribute('tint',new T.Float32BufferAttribute(tones,1))
 const night=env.uniforms.night,mag={value:1}
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{uGlowNight:night,uMag:mag},
  vertexShader:`
   attribute float tint;
   uniform float uGlowNight,uMag;
   varying vec3 vColour;
   void main(){
    vec4 p=viewMatrix*vec4(position,1.);
    float z=max(.7,-p.z);
    float px=projectionMatrix[1][1]*uMag/z;
    p.xyz-=normalize(p.xyz)*min(1.4,.248+.0011*z);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(2.42+px*.527,2.42,41.);
    float rate=(1.-smoothstep(1370.,3290.,z))*(.716+.227*smoothstep(.21,3.8,px));
    rate*=1.-.68*smoothstep(5.6,45.,px);
    vColour=mix(vec3(.824,.941,1.),vec3(1.,.592,.194),tint)*rate*uGlowNight;
   }`,
  fragmentShader:`
   varying vec3 vColour;
   void main(){
    vec2 p=2.*gl_PointCoord-1.;
    float r2=dot(p,p);
    float star=(1.-smoothstep(.36,1.,r2))*exp(-3.94*r2);
    float s=length(p);
    float diffraction=exp(-s*3.18)*(exp(-abs(p.x)*28.)+exp(-abs(p.y)*28.));
    gl_FragColor=vec4(vColour*(star+.618*diffraction),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})
 const mesh=new T.Points(geometry,material)
 mesh.name='街灯远景';mesh.renderOrder=13
 mesh.onBeforeRender=(r)=>{mag.value=(r.getRenderTarget()?.height??r.domElement.height)*.5}
 mesh.raycast=()=>{}
 env.scene.add(mesh)
 return ()=>mesh.visible=night.value>.004
}
