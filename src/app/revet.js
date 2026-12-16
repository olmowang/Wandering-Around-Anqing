import * as T from '../lib/three.js'
export function rockTile(env){
 if(env.rockTile)return env.rockTile
 const t=new T.TextureLoader().load('assets/revet.webp',()=>env.invalidate?.())
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=6
 return env.rockTile=t
}
export const bankFinish=`
 // Materials for the old city embankment. The lighting uses a derivative normal, not a painted shadow.
 if(flag==1.&&type==6.&&phase==223.){
  vec3 n=abs(transpose(mat3(viewMatrix))*vNormal);
  vec2 metre=n.y>.65?vRealm.xz:vec2(n.x>n.z?vRealm.z:vRealm.x,vRealm.y);
  vec3 crystals=texture2D(uStone,metre*1.532).rgb-.5;
  vec3 mist=texture2D(uStone,metre*.126).rgb-.5;
  float fade=1.-smoothstep(19.,126.,distView);
  float grain=.42*crystals.r+.68*crystals.b+.31*crystals.g+.29*mist.g;
  diffuseColor.rgb*=1.+clamp(grain,-.326,.28)*fade;
  if(n.y>.62){
   float glancing=1.-abs(dot(normalize(vNormal),forward));
   aqGlaze=.38+.025*grain;
   aqEmissive+=vec3(.127,.175,.213)*pow(glancing,3.)*(1.-uNight*.96);
  }
 }
 if(flag==15.){
  vec3 rockN=abs(transpose(mat3(viewMatrix))*vNormal);
  vec2 ground=rockN.y>.6?vRealm.xz:(rockN.z>rockN.x?vRealm.xy:vRealm.zy);
  vec3 dust=texture2D(uStone,.276*ground).rgb-.5;
  vec3 cloud=texture2D(uStone,.071*ground).rgb-.5;
  vec3 low=texture2D(uStone,.017*ground).rgb-.5;
  if(type==6.||type==7.||type==8.){
   vec2 p=vRealm.xz-vec2(-2439.18,2982.77);
   vec2 q=vec2(dot(p,vec2(.96965,.24450)),type==6.?vRealm.y:dot(p,vec2(-.24450,.96965)));
   vec2 span=type==6.?vec2(.834,.327):type==7.?vec2(3.37,5.6):vec2(1.71,1.24);
   vec2 unit=q/span;
   if(type==6.)unit.x+=.5*mod(floor(unit.y),2.);
   vec2 edge=abs(fract(unit+.5)-.5)*span;
   float d=max(length(dFdx(q)),length(dFdy(q)));
   float lip=type==6.?.027:.012;
   float seam=(1.-smoothstep(.001,lip+d*.51,min(edge.x,edge.y)))*(1.-smoothstep(.031,.413,d));
   float random=(aqrnd(floor(unit))-.5)*(1.-smoothstep(.174,.74,d));
   float fine=texture2D(uStone,q*vec2(.181,1.919)).r-.5;
   float grain=.215*low.r+.35*cloud.g+.29*dust.g+.43*dust.b+.26*fine;
   float wetT=1.-smoothstep(.056,.728,vRealm.y-uRiverLevel+.231*cloud.r);
   diffuseColor.rgb*=clamp(1.+grain+random*(type==6.?.235:.108)-seam*.5,.281,1.49);
   diffuseColor.rgb*=1.-.56*wetT;
   aqRelief=.015*grain-.018*seam+.006*random;
   aqVarnish=.451*wetT;
  }else if(type==1.||type==9.){
   vec2 pt=vec2(vRealm.x*.96+vRealm.z*.088,vRealm.z*.99-vRealm.y*.47-vRealm.x*.067);
   vec3 block=texture2D(uRevet,pt/vec2(8.16,6.24)).rgb;
   float fill=clamp(block.g,.03,1.);
   float tone=block.r-.49;
   float grain=cloud.r*.347+dust.g*.52+dust.b*.44+low.r*.238;
   float dry=smoothstep(.084,1.49,vRealm.y-uRiverLevel+low.g*.49+cloud.r*.29+tone*.37);
   float moss=smoothstep(.033,.305,low.r*.655+cloud.r*.741+dust.r*.401+tone*.24);
   vec3 hue=mix(vec3(.92,.94,.979),vec3(1.003,.997,.960),.5+tone*2.);
   vec3 earth=vec3(.295,.25,.197)*hue;
   if(type==9.){
    // The low-water oblique shows a strip of coarse, pale rubble, with a
    // broken line of vegetation at its top. Blend to the drier February face
    // close to the intake rather than drawing a green ribbon at the water.
    float western=(1.-smoothstep(-2514.,-2445.,vRealm.x))*smoothstep(-2649.,-2602.,vRealm.x);
    float heap=cloud.g*.59+low.g*.55+dust.r*.37;
    float scruff=smoothstep(9.3,10.29,vRealm.y+.83*heap+.26*tone);
    float grass=western*scruff*smoothstep(-.24,.05,heap+.108*cloud.b);
    earth=mix(earth,vec3(.491,.379,.262)*hue*clamp(1.+heap*.86+tone*.27,.52,1.46),western);
    earth=mix(earth,vec3(.145,.197,.046)*(.93+.763*heap),grass);
    moss=mix(moss,.37*grass,western);
   }
   vec3 tint=mix(earth,earth*vec3(.511,.733,.39),moss*.83);
   float core=clamp(.97+tone*1.68+grain,.34,1.64);
   float groove=.312+.82*fill;
   diffuseColor.rgb=tint*core*groove*mix(vec3(.39,.413,.43),vec3(1.),dry);
   aqRelief=.143*(block.b-.5)+.004*dust.b+.037*cloud.g;
   aqVarnish=mix(.433,.081,dry);
  }else if(type==4.){
   float bands=dust.r*.24+cloud.g*.21+cloud.r*.27+low.r*.38;
   diffuseColor.rgb*=.95+bands+dust.g*.268+dust.b*.328;
   diffuseColor.rgb*=mix(vec3(.93,.94,.99),vec3(1.18,.984,.76),smoothstep(-.03,.39,bands));
   aqRelief=.032*dust.g+.011*cloud.r+.024*dust.b;
  }else{
   bool stone=type==3.;
   vec2 q=stone?vec2(ground.x+.087*dot(rockN.xz,vRealm.zx),ground.y):vec2(ground.x+.022*ground.y,ground.y-.022*ground.x);
   if(type==5.)q=vBay;
   vec2 size=stone?vec2(.33,.17):type==5.?vec2(.1175,.1175):vec2(.402,.402);
   vec2 grid=q/size;grid.x+=stone?.5*mod(floor(grid.y),2.):0.;
   vec2 edge=abs(fract(grid+.5)-.5)*size;
   float d=max(length(dFdx(q)),length(dFdy(q)));
   float joint=(1.-smoothstep(.001,.006+min(.022,.63*d),min(edge.x,edge.y)))*(1.-smoothstep(.021,.239,d));
   float minor=(aqrnd(floor(grid))-.5)*(1.-smoothstep(.12,.71,d/min(size.x,size.y)));
   if(type==5.){
    float largeLine=abs(fract((q.x-.17625)/3.76+.5)-.5)*3.76;
    float inner=abs(fract((q.y-.52875)/3.76+.5)-.5)*3.76;
    float seam=(1.-smoothstep(.134,.182+d*.6,min(largeLine,inner)))*(1.-smoothstep(.051,.429,d));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.274,.321,.347),seam*.84);
    joint*=1.36*(1.-smoothstep(.015,.089,d));
   }
   float grit=cloud.g*.382+dust.r*.355+dust.g*.239+low.r*.21;
   diffuseColor.rgb*=clamp(1.+grit+minor*(stone?.19:.138)-.36*joint,.432,1.432);
   aqRelief=.005*dust.g+.006*cloud.r-.014*joint+.004*minor;
  }
 }
`
// Screen-space detail fades before it can sparkle or create sub-pixel rail patterns.
export const bankNormal=`
 if(flag==15.&&distView<181.){
  vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition);
  vec3 U=cross(Y,normal),V=cross(normal,X);
  float det=dot(X,U);
  vec2 grad=vec2(dFdx(aqRelief),dFdy(aqRelief));
  float influence=1.-smoothstep(46.,181.,distView);
  vec3 shift=sign(det)*(grad.x*U+grad.y*V)*influence*(type==1.?.75:.455);
  normal=normalize(max(1e-9,abs(det))*normal-shift);
 }
`
