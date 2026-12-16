import * as T from '../lib/three.js'
// Repeating bands in object metres. Antialias with pixel derivatives before distant reduction.
export function swatch(env){
 if(env.swatch)return env.swatch
 const t=new T.TextureLoader().load('assets/mineral.webp',()=>env.invalidate?.())
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 env.swatch=t;return t
}
export function showSwatch(env){
 if(env.riverShow)return env.riverShow
 const t=new T.TextureLoader().load('assets/river-show.webp',()=>env.invalidate?.())
 t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=6
 return env.riverShow=t
}
export const facadeLED=`
 if(flag==15.&&type==12.){
  vec2 st=vBay/vec2(448.,174.);
  vec2 pixels=st*vec2(9920.,3840.);
  float amount=(1.-smoothstep(.35,1.8,length(fwidth(pixels))));
  vec3 image=texture2D(uShow,st).rgb;
  vec3 colour=image*(1.-amount*.15*stripe(pixels.x,.132,.05));
  diffuseColor.rgb=colour*.135;
  aqEmissive+=colour*(.85+.26*uDusk+.35*uNight);
 }
`
export const heritageMaterial=`
 float aqRelief=0.;
 float aqVarnish=0.;
 if(type==12.&&phase>=71.&&phase<=73.){
  // Warm uplight on each tower, cooler thin stays. The lamp line is deliberately quiet.
  diffuseColor.rgb*=.803+.197*uNight;
  vec3 lamp=vec3(1.,.688,.329);
  if(phase==71.){
   float cove=.35*exp(-abs(vRealm.y-52.)*.078)+.76*exp(-abs(vRealm.y-128.)*.031);
   float wash=.206+.407*clamp((vRealm.y-12.)*.018,0.,1.)+cove;
   aqEmissive+=diffuseColor.rgb*lamp*wash*uNight;
  }else if(phase==72.){
   aqEmissive+=diffuseColor.rgb*vec3(.458,.484,.513)*(.197+.264*uNight);
  }else{
   aqEmissive+=vec3(.237,.314,.419)*uNight;
  }
 }
 // Clear limewash and cool dark-grey tile at Zhenfeng Pagoda.
 if(type==8.&&phase==75.){
  if(flag==12.){
   float wash=smoothstep(.48,.92,diffuseColor.g);
   diffuseColor.rgb*=mix(vec3(1.12,1.24,1.348),vec3(1.377,1.439,1.527),wash);
  }
  if(flag==11.||flag==3.)diffuseColor.rgb*=vec3(1.432,1.427,1.38);
  if(flag==14.)diffuseColor.rgb*=vec3(1.351,1.233,1.049);
  if(vRealm.y>69.09&&flag==6.)aqVarnish=.614;
 }
 if(distView<385.){
  vec3 worldN=abs(transpose(mat3(viewMatrix))*vNormal);
  vec3 P=vRealm;
  vec2 surface=worldN.y>.71?P.xz:(worldN.z>worldN.x?P.xy:P.zy);
  vec2 size=fwidth(surface);float px=max(.0004,max(size.x,size.y));
  float nearby=1.-smoothstep(137.,380.,distView);
  vec3 dry=texture2D(uStone,surface*.368).rgb-.5;
  vec3 cloud=texture2D(uStone,surface*.092+vec2(.11,.46)).rgb-.5;
  float wet=cloud.r*.175+dry.r*.13+dry.g*.085+dry.b*.068;
  if(flag==1.||flag==10.||flag==9.||flag==11.||flag==12.||flag==13.){
   if(flag==9.||flag==10.){
    wet+=cloud.g*.18+dry.g*.19;
    aqRelief=(.017*dry.g+.035*dry.r+.008*dry.b);
   }else if(flag==12.||flag==13.){
    wet+=dry.g*.22+cloud.r*.22;
    float mist=texture2D(uStone,surface*vec2(.92,.12)).r;
    wet-=smoothstep(.46,.8,mist)*.24;
    aqRelief=.013*dry.g+.006*dry.b+.007*dry.r;
   }else if(flag==11.){
    wet+=cloud.r*.32+dry.g*.146;
    aqRelief=.009*dry.g+.016*dry.r;
   }else{
    float wood=step(1.32,diffuseColor.r/(diffuseColor.g+.0001))*step(diffuseColor.b,.184);
    vec2 grain=worldN.y<.6?surface:surface.yx;
    float fibre=texture2D(uStone,grain*vec2(1.63,.164)).g-.5;
    wet+=(fibre*.51+cloud.g*.155)*wood;
    aqRelief=.009*dry.g+.009*dry.b+.014*dry.r+fibre*.006*wood;
    aqVarnish=.32*wood;
   }
   diffuseColor.rgb*=clamp(1.+wet*nearby,.58,1.49);
  }
  if(type==7.&&phase==96.){
   // Grass around the garden, worn and sandy beside the stepping stones.
   float clumps=texture2D(uStone,P.xz*1.398).r-.485;
   float lime=texture2D(uStone,P.xz*.236).b-.511;
   vec3 turf=vec3(.279,.303,.106)*(.95+.779*dry.b+.483*cloud.b+.631*clumps+.438*dry.r);
   float ground=smoothstep(-.165,.261,lime+dry.g*.354+cloud.g*.2+clumps*.52);
   diffuseColor.rgb=mix(turf,vec3(.354,.292,.183)*(.916+.56*dry.r+.781*clumps),ground*.807);
   aqRelief+=clumps*.019+lime*.016+dry.g*.017;
  }
  if((flag==0.||flag==1.||flag==2.)&&type<=6.&&vStyle.w>.5){
   float age=type<1.5?.93:type<3.5?.58:.237;
   float soot=texture2D(uStone,surface*vec2(.893,.053)+vec2(.012,.726)).r;
   float stain=texture2D(uStone,surface*vec2(.178,.079)+vec2(.513,.027)).g;
   float washed=1.-smoothstep(.35,.718,soot);
   float bright=clamp((cloud.r+.13)*.473,0.,.42);
   float drip=smoothstep(.43,.767,soot)*smoothstep(.321,.702,cloud.r*.58+stain*.82);
   float dripEdge=smoothstep(.44,.7,stain)*.23+smoothstep(.53,.687,cloud.g+.43)*.122;
   float damp=smoothstep(.43,.716,cloud.r+.47)*.34+dripEdge+drip*.486;
   float cement=1.+.273*cloud.r+.124*dry.g+.108*dry.b+.134*(stain-.5);
   float wa=nearby*(1.-aqGlaze)*mix(.45,1.,age);
   vec3 moss=mix(vec3(1.),vec3(.319,.354,.35),min(.852,damp*age));
   float tone=clamp(cement+.189*bright,.57,1.32);
   if(flag==1.&&type==1.)tone+=.23*(washed-.51);
   diffuseColor.rgb*=mix(vec3(1.),tone*moss,wa);
   aqRelief+=wa*(.002*dry.b+.004*dry.g+.007*cloud.r+drip*.003);
   if(flag==2.)aqVarnish+=wa*.071;
  }
  if(type==2.&&phase==242.&&abs(P.x+2523.)<21.&&abs(P.z-2514.)<29.){
   // Streaks accumulate on the weathering face of the deep original ledge.
   vec2 post=P.xz-vec2(-2527.33,2536.06);
   float u=dot(post,vec2(.97302,.23072)),v=dot(post,vec2(-.23072,.97302));
   float y=P.y-29.96;
   float front=smoothstep(-2.02,-1.,v);
   if(flag==1.){
    float pale=smoothstep(.09,.46,diffuseColor.g);
    float marble=smoothstep(.0,.104,diffuseColor.b-diffuseColor.g);
    float field=texture2D(uStone,vec2(u*.287,(y+3.)*.06)).r;
    float runoff=texture2D(uStone,vec2(u*2.38,(y-1.)*.088)).r;
    float water=smoothstep(.176,.811,.385*field+.672*runoff+.272*dry.r);
    float cornice=11.38-smoothstep(8.31,8.602,abs(u))*.329;
    float frieze=exp(-abs(y-cornice+.14)*4.83)+.45*exp(-abs(y-16.02)*5.14);
    float drip=exp(-abs(y-cornice+.44)*1.942)*.392;
    float paint=smoothstep(.29,.449,y-16.)*.17+1.-smoothstep(.2,1.69,y);
    float wear=clamp((water*.94+.11)*(frieze+drip+paint+max(0.,cloud.g)*.37),0.,.73);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.942,.971,1.011)*(1.-wear),front*pale);
    diffuseColor.rgb*=1.+.116*marble*front;
    aqRelief+=.011*dry.r*front;
   }
   if(flag==5.){
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.186,1.13,1.043),front);
    aqVarnish=.291;
   }
  }
  if(type==7.&&phase>=184.&&phase<=189.){
   vec2 lane=P.xz-vec2(-2533.2,2376.7);
   float station=dot(lane,vec2(.822803,.568326));
   float height=P.y-32.014+.0337*max(0.,station-38.);
   float stain=texture2D(uStone,vec2(station*.834,P.y*.092)).r;
   float drip=texture2D(uStone,vec2(station*.279,P.y*.049)).g;
   float chalk=smoothstep(.173,.55,diffuseColor.g);
   float baseWear=exp(-abs(height)*1.94);
   float moss=smoothstep(.0,.663,.318+dry.g+cloud.r+stain-.638);
   float smear=smoothstep(.425,.771,stain+.262*cloud.r+.244*dry.g);
   float lip=exp(-abs(.266+height-3.428-.104*drip)*4.);
   if(flag==1.||flag==13.){
    vec3 plaster=diffuseColor.rgb;
    float wear=.274*lip+(.189*moss+.133*smear+.255*baseWear)*chalk;
    plaster*=1.-clamp(.622*baseWear+wear+dry.r*.21+dry.g*.243,0.,.79)*nearby;
    float lichen=.49*smear*baseWear;
    diffuseColor.rgb=mix(plaster,plaster*vec3(.443,.512,.231),lichen);
    aqRelief+=.0134*dry.g*chalk;
   }
  }
  if(type==7.&&phase==178.&&flag==1.){
   float u=dot(P.xz-vec2(-2170.65,2696.61),vec2(.915,.404));
   vec2 q=vec2(u,P.y-26.29);
   float drip=texture2D(uStone,q*vec2(.881,.082)).g-.51;
   float film=smoothstep(.052,.348,.394*drip+.25*cloud.r+.441*dry.g);
   float lintel=1.-smoothstep(.023,.413,abs(3.085*fract(q.y/3.085+.052)-.174));
   float shade=1.-clamp(.137*lintel+.438*film,0.,.61);
   float pale=smoothstep(.064,.245,.383*dry.b+.32*cloud.g-.53*drip);
   diffuseColor.rgb*=shade*(1.063+.273*drip+.156*dry.r+.175*pale);
   aqRelief+=.013*drip;
  }
  if(type==8.&&phase==91.){
   if(flag==1.||flag==11.){
    float orange=step(diffuseColor.b,diffuseColor.r*.55);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.719,1.054,1.264),orange);
    if(flag==11.)diffuseColor.rgb*=vec3(1.765,1.344,1.281);
   }
   if(flag==14.)diffuseColor.rgb*=vec3(1.321,1.36,1.429);
  }
  if(type==6.&&phase==63.&&flag==1.){
   vec3 grain=texture2D(uStone,surface*1.681).rgb-.473;
   float ochre=.359*dry.g+.121*cloud.r+.32*grain.b+.089*wet;
   float pits=smoothstep(.149,.311,grain.r+.512*grain.g+.117*dry.r);
   diffuseColor.rgb*=vec3(.975,1.003,1.069)*(1.+ochre-.436*pits-.076*grain.g);
   aqRelief+=.0071*grain.r+.008*grain.b-.0037*pits;
  }
  if(type==6.&&phase==65.&&flag==11.){
   vec2 planks=vec2(dot(P.xz-vec2(-2699.36,2242.31),vec2(.99774,.06714)),P.y-31.163);
   float worn=texture2D(uStone,planks*vec2(2.148,.293)).r-.482;
   float red=smoothstep(.04,.414,.781*dry.r+.343*wet+.467*worn+.737*dry.g);
   float damp=1.-smoothstep(.024,.815,planks.y+.27*dry.r+.362*worn);
   diffuseColor.rgb*=vec3(.974,.993,1.44)*(.936+.657*worn+.441*dry.g-.509*damp);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.194,.043,.039),red*.343);
   aqRelief+=worn*.016;
  }
  if(type==6.&&phase==32.&&flag==9.){
   vec2 cube=mat2(.99774,-.06714,.06714,.99774)*(P.xz-vec2(-2699.36,2242.31))/vec2(.714,.493);
   cube.x+=.5*mod(floor(cube.y),2.);
   float z=aqrnd(floor(cube)+.467);
   float fade=1.-smoothstep(.12,.39,px);
   diffuseColor.rgb*=vec3(.912,.956,1.064)*(1.+fade*(.449*z-.264+.251*cloud.g+.114*dry.r));
   aqRelief+=.014*dry.g;
  }
  if(type==13.&&phase==117.){
   vec2 ramp=P.xz-vec2(-1647.5,3022.497);
   ramp.x-=.124*max(0.,ramp.y-.51);
   if(flag==9.){
    // Poured concrete strips have a different scale than the square paving above.
    float t=abs(ramp.x);
    float foot=1.-smoothstep(.08,.338,abs(t-1.419+.184*cloud.b));
    float edge=smoothstep(2.55,3.131,t+.13*dry.r);
    float join=abs(fract(ramp.y*.241+.138)-.5)*4.149;
    float brush=texture2D(uStone,ramp*vec2(.464,3.846)).r-.5;
    float groove=1.-smoothstep(.007,.028+1.42*px,join);
    float mud=smoothstep(13.7,33.4,ramp.y+.625*dry.r);
    float tire=1.-.085*foot-.173*edge-.201*groove*(1.-smoothstep(.02,.117,px))-.149*mud;
    diffuseColor.rgb*=vec3(1.097,1.046,.966)*tire*(1.+.123*brush+.336*cloud.b+.14*dry.b);
    aqRelief+=.014*brush+.011*cloud.b-.027*groove;
   }else if(flag==10.){
    float wash=texture2D(uStone,vec2(.913*ramp.y,.082*P.y)).r-.473;
    float drip=smoothstep(.116,.452,wash+.63*dry.g+.45*cloud.g);
    float mortar=1.-smoothstep(13.94,15.716,P.y+.155*dry.b);
    float pale=smoothstep(.564,.899,.37+cloud.r+.286*dry.r+.58*wash);
    vec3 stone=diffuseColor.rgb*vec3(1.098,.974,.941)*(.977+.487*cloud.g+.241*dry.g+.284*wash);
    diffuseColor.rgb=mix(stone,vec3(.444,.393,.336),.31*pale)*(1.-.37*drip-.216*mortar);
    aqRelief+=.016*wash+.023*drip;
   }
  }
  if(type==13.&&phase==116.){
   // Pink granite at the ferry entrance. A darker, narrower set of dressed
   // blocks surrounds the portal. Stains follow the two old frame brackets.
   vec2 delta=P.xz-vec2(-1647.5,3020.6);
   float u=-dot(delta,vec2(.999695,.02470));
   float v=dot(delta,vec2(.02470,-.999695)),h=P.y-16.63;
   bool raised=v>4.917&&abs(u)<3.701;
   if(flag==10.){
    vec2 st=vec2((worldN.z>.5?u:v)+.04,h-.123);
    vec2 pitch=raised?vec2(.592,.296):vec2(.611,.346);
    vec2 id=st/pitch;
    vec2 dist=abs(fract(id+.5)-.5)*pitch;
    vec2 fw=max(fwidth(st),vec2(.001));
    float wear=aqrnd(floor(id)+vec2(.193,42.17))-.5;
    vec2 seams=(1.-smoothstep(.005-.413*fw,.008+.418*fw,dist))*(1.-smoothstep(.118,.611,fw/pitch));
    float seam=max(seams.x,seams.y);
    float soil=texture2D(uStone,st*vec2(.73,.143)).g-.462;
    float efflorescence=smoothstep(.47,.75,texture2D(uStone,st*vec2(.33,.199)).b+dry.b*.248);
    float weathered= .424*cloud.r+.246*dry.g+.211*soil+.146*cloud.b;
    float wash=1.+.191*wear+weathered;
    float line=exp(-1.04*max(.0,h-.08));
    wash*=1.-.315*line-.122*efflorescence;
    vec3 stone=diffuseColor.rgb*vec3(1.103,1.087,1.045)*wash;
    stone*=1.-seam*(raised?.211:.136);
    float pale=smoothstep(.641,.895,texture2D(uStone,st*.425).r-.351*soil);
    stone=mix(stone,vec3(.749,.69,.629),.239*pale);
    if(raised){
     float side=u<0.?-3.364:3.319;
     float edge=u<0.?-2.72:2.392;
     stone*=vec3(.795,.812,.869);
     float z=texture2D(uStone,st*vec2(1.87,.337)).r-.5;
     float drip=exp(-abs(u-side-.05*z)*13.)*smoothstep(2.69,3.911,h)*(1.-smoothstep(4.916,5.927,h));
     float fixture=exp(-abs(u-edge-.089*z)*11.)*smoothstep(4.66,5.346,h)*(1.-smoothstep(6.347,6.44,h));
     float tarnish=clamp((drip+fixture)*(.812-.657*soil+z),0.,.841);
     stone=mix(stone,vec3(.371,.109,.049),tarnish);
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,stone,nearby);
    aqRelief+=nearby*(.005*dry.g+.004*soil-.007*seam);
    aqVarnish=.143;
   }
   if(flag==5.){
    vec3 V=normalize(transpose(mat3(viewMatrix))*forward);
    vec3 n=normalize(transpose(mat3(viewMatrix))*vNormal);
    vec3 ray=reflect(-V,n);
    float shine=smoothstep(.041,.215,ray.y+.113*dry.b);
    vec3 glint=mix(vec3(.044,.082,.072),vec3(.213,.371,.533),shine);
    diffuseColor.rgb=mix(diffuseColor.rgb,glint,h>7.?.388:.176);
    aqEmissive+=glint*(h>7.?.122:.072)*(1.-uNight);
   }
  }
  if((type==7.||type==5.||type==6.)&&flag==5.){
   vec3 gaze=normalize(transpose(mat3(viewMatrix))*forward);
   vec3 face=normalize(transpose(mat3(viewMatrix))*vNormal);
   vec3 ray=reflect(-gaze,face);
   float theta=atan(ray.z,ray.x);
   float oblique=1.-abs(dot(gaze,face));
   vec2 grid=vec2(theta*6.+P.x*.041+P.z*.026,ray.y*15.);
   vec2 blur=max(fwidth(grid),vec2(.01));
   float window=band(abs(fract(grid.x)-.5),.258,blur.x)*band(abs(fract(grid.y)-.5),.242,blur.y);
   float line=texture2D(uStone,vec2(theta*.47,.726)).r*.317+.073;
   float sky=smoothstep(line-.035,line+.018,ray.y);
   vec3 opposite=mix(vec3(.271,.252,.207),vec3(.117,.141,.162),window);
   vec3 sheen=mix(opposite,vec3(.408,.584,.714),sky);
   float ref=clamp((type==5.?.412:.285)+oblique*.473+cloud.r*.173,.14,.86);
   if(type==5.){
    float w=aqrnd(floor(surface*vec2(.65,.28)));
    float bands=1.-smoothstep(.12,.39,px);
    vec2 mesh=vec2(dot(P.xz,vec2(-face.z,face.x)),P.y);
    vec2 pos=mesh-vec2(ray.x+ray.z,ray.y)*1.68;
    float wood=.12+aqrnd(floor(pos*.33))*.31;
    vec3 silhouette=mix(vec3(.177,.164,.15),vec3(.424,.404,.339),w);
    float blind=stripe((mesh.y+.164)*5.5,.17,px*3.);
    float haze=texture2D(uStone,vec2(sin(theta)*.293,ray.y*.813)).g;
    float reflected=smoothstep(.57,.82,haze)*smoothstep(-.48,-.173,ray.y);
    vec3 low=mix(silhouette,vec3(.073,.118,.052),reflected);
    sheen=mix(mix(low,sheen,.7),mix(sheen,vec3(.516,.639,.71),.44),sky);
    float floors=1.-step(.525,fract(pos.y*.245+phase*.127));
    float occupied=step(.843,aqrnd(floor(mesh*vec2(.271,.241))+phase));
    diffuseColor.rgb*=mix(.884,1.636,w)*(1.-.277*blind*occupied*bands);
    vec3 backs=mix(vec3(.097,.084,.069),vec3(wood,.14,.08),w);
    aqEmissive+=mix(backs,low,.67)*bands*.27*(1.-uNight)*(.45+.55*floors);
   }
   if(type==7.&&phase==46.){
    ref*=.082;
    float morning=smoothstep(-.3,.573,ray.y);
    float upper=step(32.89,P.y);
    diffuseColor.rgb=mix(base*vec3(1.104,.979,.815),diffuseColor.rgb*.65,.363);
    aqEmissive+=vec3(.105,.108,.119)*(.14+.47*morning)*(.956-.24*upper)*(1.-uNight);
   }
   if(type==7.&&phase==178.){
    vec2 obj=P.xz-vec2(-2170.65,2696.61);
    float linear=dot(obj,vec2(.915,.404));
    float height=P.y-26.29;
    float blinds=step(.52,aqrnd(vec2(floor(linear*.335),floor(height*.307))));
    float curtain=aqrnd(vec2(floor(linear*1.033),floor(height*.325)));
    float white=smoothstep(.516,.89,curtain);
    float bars=1.-smoothstep(.075,.137+fwidth(height)*3.62,abs(fract(height*5.413)-.5));
    float shade=clamp(.888+cloud.g*.433+dry.r*.296+.246*curtain,0.,1.);
    vec3 tone=mix(vec3(.198,.157,.107),vec3(.567,.535,.452),white);
    diffuseColor.rgb=mix(diffuseColor.rgb,tone*shade,(.21+.317*blinds)*white);
    diffuseColor.rgb*=1.-.28*blinds*bars*(1.-smoothstep(.025,.096,px));
    ref*=.676;
   }
   diffuseColor.rgb=mix(diffuseColor.rgb,sheen,ref*nearby);
   float paleWindow=step(.31,aqrnd(floor(vec2((surface.x+.72)/2.29,P.y/4.01))));
   aqEmissive+=vec3(1.,.586,.215)*(.28+.548*paleWindow)*uNight*(type==5.?.516:1.);
   if(type==7.&&phase==178.){
    vec2 flatId=floor(vec2(dot(P.xz,vec2(.915,.404))*.211,(P.y-26.29)*.324));
    aqEmissive*=.106+1.187*step(.694,aqrnd(flatId+71.89));
   }
   if(type==5.)aqEmissive+=sheen*(1.-uNight)*ref*.215;
   bool onBridge=(type==6.&&phase==21.&&P.z<2951.);
   if((type==5.&&phase==46.)||onBridge){
    float openSky=smoothstep(.133,.639,ray.y);
    float ground=1.-smoothstep(19.7,22.2,P.y);
    float amount=(onBridge?.421:.527)-.16*ground+.329*openSky;
    diffuseColor.rgb*=amount*vec3(.884,.923,1.02);
    aqEmissive*=.381+.334*openSky;
    if(onBridge){
     float rim=smoothstep(-1.,.017,ray.y);
     aqEmissive+=vec3(.022,.032,.041)*(.285+.811*rim)*(1.-uNight);
    }
   }
  }
  if((type==7.||type==6.)&&flag==10.){
   vec3 n=normalize(transpose(mat3(viewMatrix))*vNormal);
   vec2 st=vec2(dot(P.xz,vec2(-n.z,n.x)),P.y);
   vec2 pitch=type==7.?vec2(.251,.0725):vec2(.372,.126);
   bool brocade=type==7.&&phase==34.;
   bool oldLanding=type==7.&&phase==58.;
   if(oldLanding)pitch=vec2(.861,.389);
   bool dressed=type==7.&&(phase==35.||phase==47.);
   if(brocade){st=mat2(.70711,-.70711,.70711,.70711)*st;pitch=vec2(.498);}
   if(dressed)pitch=phase==47.?vec2(.342,.215):vec2(.411,.279);
   bool centralGate=type==6.&&phase==21.&&P.z<2951.;
   if(centralGate)pitch=vec2(.359,.1076);
   bool watch=type==6.&&phase==9.;
   bool roundArch=false;
   if(watch){
    vec2 local=mat2(.997744,-.067139,.067139,.997744)*(P.xz-vec2(-2699.36,2242.31));
    pitch=vec2(.31,.096);
    float above=P.y-32.511;
    if(abs(local.x)<2.144&&abs(local.y)<8.613&&P.y<34.613){
     float arc=above<.001?sign(local.x)*(3.31-above):2.107*atan(local.x,max(above,.0001));
     st=vec2(local.y,arc);pitch=vec2(.316,.086);roundArch=true;
    }
   }
   vec2 pt=st/pitch;
   vec2 dist=max(fwidth(st),vec2(.0005));
   if(!brocade&&!dressed)pt.x+=.5*mod(floor(pt.y),2.);
   vec2 delta=abs(fract(pt+.5)-.5)*pitch;
   vec2 cut=1.-smoothstep(vec2(.0036)-dist*.39,vec2(.005)+dist*.43,delta);
   vec2 keep=1.-smoothstep(vec2(.094),vec2(.675),dist/pitch);
   float joint=max(cut.x*keep.x,cut.y*keep.y);
   float mixBrick=(aqrnd(floor(pt)+vec2(41.,phase))-.5)*keep.x*keep.y;
   float patina=texture2D(uStone,surface*vec2(1.247,.136)).r-.5;
   vec3 brick=diffuseColor.rgb*(1.+.382*mixBrick+.32*cloud.r+.155*dry.g+.18*patina);
   vec3 grout=type==7.?vec3(.666,.627,.561):vec3(.22,.208,.193);
   if(brocade){
    // Faint diagonal rubbed-brick joints and the darker tide mark
    // along the bottom where moisture has penetrated the lime.
    float base=1.-smoothstep(20.862,21.333,P.y+dry.g*.425+cloud.b*.413);
    float paper=texture2D(uStone,surface*vec2(.341,.375)).g-.519;
    float worn=smoothstep(.017,.346,paper+.324*dry.b+cloud.r*.361);
    brick=diffuseColor.rgb*vec3(.996,.995,1.017)*(1.+.18*mixBrick+.185*cloud.r+.128*dry.g+.18*patina);
    brick=mix(brick,vec3(.366,.341,.322),worn*.281+base*.288);
    grout=mix(vec3(.896,.841,.822),vec3(.593,.571,.541),.427*worn);
    aqRelief+=dry.b*.0034+paper*.016;
    joint=min(1.28,joint*2.13);
   }
   if(type==6.&&phase==21.){
    vec2 cell=floor(pt);
    float offset=aqrnd(cell+vec2(9.21,7.2))-.5;
    float pale=aqrnd(cell+vec2(17.21,82.2));
    float block=keep.x*keep.y;
    brick=mix(brick,brick*vec3(.813,.879,.964),.71);
    brick*=1.137+(.774*offset+.38*mixBrick)*block;
    brick=mix(brick,vec3(.738,.682,.549),step(.863,pale)*block*.36);
    brick*=1.-.096*smoothstep(.12,.29,texture2D(uStone,st*vec2(.973,.14)).r-.366);
    grout=vec3(.677,.663,.604);
   }
   if(type==7.&&phase==12.){
    vec2 cell=floor(pt);
    float pale=aqrnd(cell+vec2(17.2,1.4));
    float groutFade=aqrnd(cell+vec2(5.94,2.87));
    float veins=texture2D(uStone,surface*vec2(.24,1.376)).g-.49;
    float lime=smoothstep(.04,.438,.25*cloud.b+.378*dry.g+.451*patina);
    float black=smoothstep(.019,.359,-.517*cloud.g+.77*patina-.36*veins);
    vec3 soot=vec3(.59,.602,.647);
    brick=mix(brick,vec3(.579,.567,.506),.185*lime);
    brick*=mix(vec3(1.),soot,black*.487)*vec3(.973,1.005,1.066);
    float chips=step(.947,pale)*keep.x*keep.y;
    brick*=1.+.234*chips+.16*mixBrick+.225*veins;
    grout=mix(vec3(.413,.421,.421),vec3(.811,.785,.728),.36+.46*groutFade);
    joint*=.912+.4*dry.r;
    aqRelief+=.015*veins+.006*dry.g+.007*lime-.005*black;
   }
   if(centralGate){
    float bloom=texture2D(uStone,st*vec2(.29,.514)).r-.455;
    float scrape=texture2D(uStone,st*vec2(1.321,2.17)).b-.478;
    float shoulder=step(.725,aqrnd(floor(pt)+2.826))*keep.x*keep.y;
    float base=1.-smoothstep(16.988,17.704,P.y+dry.g*.16);
    float mottling=1.+bloom*.453+scrape*.287+.254*dry.b+.271*cloud.g;
    vec3 grit=diffuseColor.rgb*mottling*vec3(1.068,1.044,1.022);
    brick=mix(brick,grit,.424)*(.931+.174*shoulder-.269*base);
    grout=vec3(.741,.707,.643)*(.945+.293*bloom-.143*base);
    joint=min(1.,1.425*joint);
    aqRelief+=.0033*scrape+.0046*patina+.0067*bloom;
   }
   if(watch){
    vec2 brickId=floor(pt);
    float coarse=texture2D(uStone,surface*.165+.321).r-.5;
    float wash=smoothstep(-.021,.298,cloud.r*.50+dry.r*.658+coarse*.479+.141*mixBrick);
    float crust=smoothstep(.092,.35,coarse*.423+dry.g*.537+dry.b*.342);
    vec3 soot=vec3(.107,.112,.125)*(1.+.58*mixBrick);
    brick=mix(brick,soot,clamp(.19-.85*coarse+.294*patina,.0,.71));
    brick=mix(brick,vec3(.637,.599,.541),clamp(wash*.352+crust*.502,0.,.713));
    brick*=1.069-.174*mixBrick+.233*cloud.g+.25*dry.g;
    float scratch=texture2D(uStone,st*vec2(.537,2.891)).r-.486;
    float leach=texture2D(uStone,st*vec2(.087,.559)).g-.489;
    float streak=texture2D(uStone,st*vec2(.889,.086)).r-.477;
    float ox=aqrnd(brickId+409.)-.5;
    float deep=aqrnd(brickId+17.)-.5;
    vec3 baked=brick*vec3(.914,.962,1.096);
    baked*=1.003+.391*deep+.303*dry.b+.206*patina+.336*leach;
    baked=mix(baked,baked*vec3(1.355,1.06,.868),step(.32,ox));
    float salt=smoothstep(.067,.381,.634*dry.r+.487*dry.g+.449*streak+.537*scratch+.181*mixBrick);
    float erode=smoothstep(.164,.49,.674*leach+.328*cloud.g+.504*coarse+.087*ox);
    brick=mix(baked,vec3(.672,.659,.632),clamp(.459*salt+.531*erode,0.,.649));
    float damp=smoothstep(.011,.456,streak+.716*cloud.b-.47*dry.r);
    brick*=1.112-.329*damp+.234*scratch-.063*ox;
    if(roundArch)brick=mix(brick,vec3(.253,.241,.233)*(.99+.246*dry.g+.609*ox), .423);
    grout=mix(vec3(.393,.384,.402),vec3(.733,.725,.717),.577+.61*dry.r-.145*coarse);
    joint*=1.32+.357*dry.r;
    aqRelief+=.0091*scratch+.0067*salt+.0061*ox-.009*damp;
   }
   if(oldLanding){
    vec2 fog=vec2(.363,.651)*st;
    float stain=texture2D(uStone,fog+vec2(.381,.099)).r-.495;
    vec2 a=st/pitch+vec2(.018*stain,.132*stain);
    a.x+=.5*mod(floor(a.y),2.);
    vec2 e=abs(fract(a+.5)-.5)*pitch;
    float cut=min(e.x,e.y);
    float d=max(.001,max(dist.x,dist.y));
    float face=1.-smoothstep(.013-d*.44,.025+.44*d,cut);
    float lip=exp(-abs(cut-.028)/.0141);
    float stoneNoise=(aqrnd(floor(a))-.5)*.204+dry.r*.381+stain*.36+dry.g*.224;
    vec3 grit=vec3(.303,.236,.173)*max(.377,1.+stoneNoise);
    joint=face*(1.-smoothstep(.117,.367,d));
    brick=grit*(1.056+.294*lip);
    grout=brick*.321;
    aqRelief+=.021*stain+.009*lip-.036*face;
   }
   if(type==7.&&phase==46.){
    // Weathered blue brick and lime bloom of the restored church.
    vec2 cell=floor(pt);
    float chip=aqrnd(cell+vec2(7.04,31.3));
    float lime=texture2D(uStone,surface*vec2(.437,.263)+vec2(.301,.661)).r;
    float scour=texture2D(uStone,surface*vec2(.086,.703)+vec2(.77,.454)).g-.5;
    float wash=smoothstep(.44,.841,lime+.131*dry.r+.24*cloud.g+scour*.389+mixBrick*.319);
    float wall=keep.x*keep.y;
    float salt=clamp(.396*wash+.143*step(.82,chip)*wall,.0,.475);
    float damp=1.-smoothstep(27.055,27.751,P.y+cloud.r*.37+patina*.58+dry.g*.131);
    float rim=1.-smoothstep(27.568,29.01,P.y+.136*cloud.r+patina+.064*dry.g);
    brick*=vec3(.787,.828,.909)*clamp(.992+.261*mixBrick+.48*scour+.319*patina,.54,1.546);
    brick=mix(brick,vec3(.615,.583,.547),salt);
    float algae=1.-smoothstep(27.117,27.966,P.y+.217*dry.g+.132*cloud.g+.267*dry.b);
    float leak=texture2D(uStone,st*vec2(.437,.107)).r-.5;
    brick*=1.-.516*damp-.211*rim;
    brick*=mix(vec3(.969,.992,1.),vec3(.452,.605,.468),algae*.892);
    brick*=1.+.37*leak+.146*dry.b+.149*cloud.r;
    grout=vec3(.586,.576,.559)*(1.-.571*damp-.184*algae);
    joint*=1.273;
    aqRelief+=.0037*mixBrick+.019*dry.g+.007*scour+.004*leak;
   }
   if(dressed)grout=mix(brick,grout,phase==47.?.263:.49);
   float wear=clamp(joint*(.582+dry.r*.44),0.,1.);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(brick,grout,wear),nearby);
   aqRelief+=mixBrick*.0035-joint*.007;
   if(type==7.&&phase==12.){
    vec2 site=P.xz-vec2(-2143.06,2407.94);
    float u=abs(dot(site,vec2(.367804,-.929903))),z=dot(site,vec2(.929903,.367804));
    float height=P.y-25.26,top=step(12.984,height);
    float lift=fract((height-.888)/4.023);
    float aboveGrade=smoothstep(.711,.935,height);
    float openFace=smoothstep(8.752,11.18,z);
    float arch=max(0.,1.-abs(u-1.421));
    float center=1.-smoothstep(2.873,3.325,u);
    float bath=(exp(-5.783*lift)+.125*exp(-9.*(1.-lift)))*aboveGrade*(.34+.66*openFace);
    float strip=1.-smoothstep(.015,.092,abs(height-13.178));
    float porch=exp(-abs(height-3.553)*.673)*arch*.335;
    float spread=1.-top*.923;
    float lit=spread*(bath*1.921+porch*.689+.053*center*aboveGrade)*(.526+.463*smoothstep(3.4,5.5,height));
    vec3 clay=diffuseColor.rgb;
    aqEmissive+=clay*(vec3(.096,.125,.17)+vec3(1.,.695,.393)*(lit+.55*strip))*uNight;
   }
  }
  if(type==11.&&flag==1.){
   // Lime render over old brick. The stain follows the actual courtyard floor.
   float y=P.y-phase*.25;
   float streak=texture2D(uStone,surface*vec2(.886,.145)).r-.5;
   float fleck=texture2D(uStone,surface*.226+vec2(.56,.737)).g-.5;
   float low=1.-smoothstep(.027,.869,y+.47*cloud.r+.261*dry.r+.351*streak);
   float plaster=clamp(1.+.173*streak+.118*dry.g+.169*cloud.g-.034,.74,1.09);
   float spots=smoothstep(.181,.451,streak*.35+.524*dry.g+fleck*.637);
   float falloff=1.-smoothstep(.074,.73,px);
   float water=low*clamp(.38-.71*dry.r-.48*streak+.724*cloud.b,.015,.823);
   if(P.x> -2507.&&P.x< -2441.&&P.z>2610.&&P.z<2672.){
    // Moisture around the stone plinth and limewashed gables at Renjiapo.
    float chalk=.584*streak+.44*fleck+.723*dry.r+.36*dry.g;
    float tide=1.-smoothstep(.417,.72,y+chalk+.188*cloud.b);
    water=min(.93,.59*water+tide*(.31+.416*smoothstep(-.19,.16,dry.g+chalk)));
    float crumble=smoothstep(.101,.297,abs(chalk+.241*cloud.b));
    plaster*=1.071+.122*dry.r+.071*cloud.b-.214*crumble;
    aqRelief+=.024*chalk-.006*crumble;
   }
   diffuseColor.rgb*=mix(vec3(1.),mix(vec3(plaster),vec3(.327,.309,.248),water+spots*.183),nearby);
   aqRelief+=nearby*(.011*streak+.024*dry.g+.008*fleck-.033*spots)*falloff;
  }
  if(type==15.&&flag==1.){
   vec3 veining=texture2D(uStone,surface*vec2(1.783,.17)).rgb-.5;
   float vert=1.-smoothstep(.391,.74,worldN.y);
   float stain=texture2D(uStone,surface*vec2(.571,.133)+.213).r;
   float sooty=smoothstep(-.027,.288,veining.r)*smoothstep(.366,.743,stain);
   float soot=1.-(vert*sooty*.451+.067*smoothstep(.40,.7,stain));
   float grade=1.+dry.b*.168+dry.g*.143+dry.r*.282+cloud.g*.171+veining.g*.091;
   diffuseColor.rgb*=mix(1.,clamp(soot*grade,.347,1.61),nearby);
   aqRelief+=.009*dry.g+.006*dry.b+.012*dry.r+.003*veining.g;
   aqVarnish+=.111*(1.-vert);
   if(phase==63.&&abs(P.x+1936.875)<6.&&abs(P.z-2636.483)<6.){
    // Windblown dust beneath the ledges. Pale edges on the high-relief
    // carving and darker wash below the stone gutter and tenon mortises.
    vec2 loc=P.xz-vec2(-1936.8754,2636.4831);
    float h=P.y-23.264;
    float u=dot(loc,vec2(.3695,-.9292)),v=dot(loc,vec2(.9292,.3695));
    float t=mix(u,v,step(.703,abs(dot(normalize(transpose(mat3(viewMatrix))*vNormal).xz,vec2(.3695,-.9292)))));
    float lateral=abs(u);
    float postDist=min(abs(lateral-1.515),abs(lateral-3.245));
    float pier=1.-smoothstep(.151,.198,postDist);
    float bracket=1.-smoothstep(.015,.084,min(abs(h-2.612),abs(h-4.081)));
    float meet=(lateral<1.388?6.36:lateral<2.655?5.375:4.378)-h;
    vec3 mark=texture2D(uStone,vec2(t*1.93+dry.r*.046,h*.273+sin(t*.19)*.013+v*.017)).rgb-.5;
    float rain=smoothstep(.006,.26,.917*mark.r+.284*dry.r+.168*dry.b);
    float eave=1.-smoothstep(.222,.794,abs(meet)-.196*mark.b);
    float aging=1.-smoothstep(.0,.42,h-.368+cloud.r*.124+dry.b*.09);
    float carving=(1.-pier)*max(1.-smoothstep(.451,.84,abs(h-(lateral<1.44?3.67:3.043))),.0);
    float chalk=clamp(.979+mark.r*.219+cloud.g*.13+.079*mark.g-.306*rain
     -.113*bracket*rain-.341*eave-.289*aging-.212*carving,.273,1.33);
    vec3 col=diffuseColor.rgb;
    vec3 oldStone=vec3(col.r*.84+col.g*.16,col.g*.96+col.b*.054,col.b*.92+col.r*.092);
    oldStone*=mix(vec3(1.),vec3(.794,.797,.771),smoothstep(.121,.22,mark.r)*rain);
    oldStone*=mix(vec3(1.01,.99,.981),vec3(.92,.959,.995),smoothstep(3.61,5.69,h));
    diffuseColor.rgb=mix(col,oldStone*chalk,nearby);
    aqRelief+=.012*mark.b-.005*rain;
   }
  }
  if(P.y<uRiverLevel+1.7&&P.z>2700.&&P.x>-2980.&&P.x<200.&&type!=14.&&flag!=15.){
   float distanceToStage=P.y-uRiverLevel-.19*cloud.r-.075*dry.b;
   float moisture=1.-smoothstep(.058,.545,distanceToStage);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.447,.458,.471),moisture);
   aqVarnish=max(aqVarnish,.362*moisture);
  }
  if(type==15.&&phase==88.&&flag==1.){
   vec2 q=P.xz-vec2(-2439.18,2982.77);
   float t=dot(q,vec2(-.244502,.969651));
   float detail=1.-smoothstep(.028,.168,fwidth(t));
   float grooves=stripe(t/.119,.047,fwidth(t)*4.68);
   diffuseColor.rgb*=clamp(1.117-.149*detail*grooves+.185*dry.r+.109*cloud.r,.623,1.24);
   aqRelief+=.006*dry.g-.004*grooves*detail;
  }
  if(type==14.&&flag==1.){
   vec2 st=surface;
   float streak=texture2D(uStone,vec2((P.x+P.z*.73)*1.482,P.y*.093)).r;
   float wetTraces=texture2D(uStone,vec2(st.x*.674,st.y*.083)).b;
   float grime=1.-.61*smoothstep(.41,.79,streak)*smoothstep(.22,.78,wetTraces);
   float grout=1.-smoothstep(.002,.013+px*.5,abs(fract((P.y-.099)/1.64+.5)-.5));
   float spots=texture2D(uStone,surface*.239+.111).g;
   aqRelief+=(spots-.5)*.028+dry.b*.041;
   float tone=1.+.602*cloud.r+.42*dry.g+.437*dry.b+(spots-.5)*.26-grout*.18;
   diffuseColor.rgb*=mix(1.,clamp(grime*tone,.32,1.41),nearby);
   float above=P.y-uRiverLevel-.136*(spots-.44)-.35*cloud.g;
   float wetLine=1.-smoothstep(.063,.703,above);
   float tideMarks=(1.-smoothstep(.24,1.1,abs(P.y-15.421+dry.g*.16)))*(1.-wetLine);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.38,.426,.449),wetLine);
   diffuseColor.rgb*=1.-tideMarks*.246;
   if(phase==2.&&length(P.xz-vec2(-2439.18,2982.77))<3.43){
    float band=1.-smoothstep(.033,.291,abs(P.y-12.003-.069*cloud.g));
    float streaks=1.-smoothstep(.107,.53,abs(P.y-18.792+.171*cloud.g));
    float faded=1.-smoothstep(.016,.18,abs(P.y-14.761+.125*dry.b));
    float misted=smoothstep(11.,11.37,P.y)*(1.-smoothstep(15.829,16.302,P.y));
    diffuseColor.rgb*=1.093+.186*band+.151*faded-.237*streaks+.231*misted;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb.bgr,.136);
   }
   aqVarnish+=.45*wetLine;
  }
  if(type==8.&&phase==84.&&(flag==1.||flag==12.)){
   vec2 p=P.xz-vec2(-1024.38,2928.42);
   float sx=dot(p,vec2(.979667,.200629));
   float sz=dot(p,vec2(-.200629,.979667));
   float side=abs(sx)>14.?sz:sx;
   // Lime finish on the sheltered galleries. Oxide and splash stains
   // occur under the copings and on the lower wall, not on the signs.
   float y=P.y-21.88;
   float bright=smoothstep(.156,.491,diffuseColor.g);
   float yellow=smoothstep(.092,.456,diffuseColor.g-diffuseColor.b);
   float run=texture2D(uStone,vec2(side*.976,y*.057)).r;
   float bloom=smoothstep(.48,.789,run+.16*dry.r+.069*cloud.r);
   float feet=exp(-max(.02,abs(y-.346))*.93);
   float lime=clamp(1.+.24*cloud.g+.208*dry.b+.245*dry.g-.085*bloom,.606,1.319);
   diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.006,1.032,1.073),vec3(1.072,1.038,.804),yellow)*lime*(1.-feet*(.105+.427*bloom)),bright*nearby);
   aqRelief+=bright*.009*dry.g;
  }
  if(flag==14.&&type==2.&&phase==243.){
   // Rectangular grey roofing tiles, staggered and stepped along the slope.
   vec2 p=vBay;
   vec2 fw=max(fwidth(p),vec2(.003));
   float keep=1.-smoothstep(.18,.89,max(fw.x,fw.y));
   float row=floor(p.y);
   vec2 axis=vec2(p.x+.5*mod(row,2.),p.y);
   float lip=stripe(axis.y,.097,fw.y*.53);
   float joint=stripe(axis.x,.032,fw.x*.53);
   float rim=stripe(axis.y+.113,.036,fw.y*.53);
   float tile=aqrnd(floor(axis))-.5;
   float soot=texture2D(uStone,p*.038).g-.5;
   float tone=(.296*tile-.407*lip+.168*rim-.229*joint)*keep;
   diffuseColor.rgb*=clamp(.979+tone+.35*dry.r+.226*soot,.436,1.61);
   aqRelief=(.007*dry.r+.018*rim-.011*lip-.005*joint)*keep;
   aqVarnish=.202;
  }else if(flag==14.&&phase==46.){
   vec2 p=vBay;
   vec2 fw=max(fwidth(p),vec2(.001));
   float keep=1.-smoothstep(.13,.72,fw.x);
   float joint=stripe(p.x,.027,.63*fw.x)*keep;
   float rib=stripe(p.x+.063,.048,.42*fw.x)*keep;
   float tin=aqrnd(vec2(floor(p.x),46.))-.5;
   float pale=texture2D(uStone,p*vec2(.063,.326)+.436).r-.5;
   diffuseColor.rgb*=clamp(1.-.54*joint+.158*rib+.223*dry.g+.183*pale+.109*tin*keep,.4,1.6);
   diffuseColor.rgb*=vec3(1.134,1.166,1.198);
   aqVarnish=.124;
   aqRelief=.003*dry.r+.009*rib-.009*joint;
  }else if((flag==14.||flag==3.)&&type==8.&&phase==84.){
   // Cover tiles are ~0.30m apart on the orange southern gable roof.
   // Two lower frequency terms survive the transition to filtered colour.
   bool ceramic=diffuseColor.r>diffuseColor.b*1.29;
   vec2 p=flag==14.?vBay:vBay*vec2(ceramic?3.94:4.95,3.6);
   vec2 fw=max(fwidth(p),vec2(.003));
   float span=fract(p.x+.5)-.5;
   float roll=.5+.5*cos(6.2831853*span);
   float cardinal=sin(6.2831853*span);
   float fine=1.-smoothstep(.076,.439,fw.x);
   float shape=1.-smoothstep(.244,.679,fw.x);
   float close=1.-smoothstep(.121,.445,fw.y);
   float upper=smoothstep(.0,.5,roll)*smoothstep(.03,.61,roll);
   float barrel=mix(roll,pow(max(0.,roll),2.26),fine);
   float relief=(barrel-.427-.051*shape)*shape;
   float seam=(1.-smoothstep(.024,.056+fw.y*.28,abs(fract(p.y+.52)-.5)))*close;
   float variation=texture2D(uStone,p*vec2(.033,.007)).r-.5;
   float wash=texture2D(uStone,p*vec2(.161,.021)).g-.5;
   float cap=aqrnd(vec2(floor(p.x+.5),0.))-.5;
   float pieceTone=aqrnd(floor(p+vec2(.5,.01)))-.5;
   float stone=dot(cloud,vec3(.17,.15,.16))+.163*dry.g;
   float tone=.981+relief*.944+.339*shape*cardinal-.17*shape*upper;
   tone+=.37*variation+.276*wash-.266*seam+stone+(.159*cap+.108*pieceTone*close)*shape;
   float streak=smoothstep(.687,.897,wash+.29*variation+.33+.097*dry.r);
   vec3 tint=ceramic?vec3(.985,.893,.896):vec3(1.552,1.475,1.419);
   float edgeMoss=exp(-max(p.y,0.)*.716)*(.211+.18*wash);
   tint*=1.-edgeMoss;
   diffuseColor.rgb*=mix(vec3(1.),tint*clamp(tone,.253,1.642),nearby);
   diffuseColor.rgb+=vec3(.42,.395,.32)*streak*nearby*shape;
   aqRelief=.051*fine*barrel-.004*seam+(.0048*dry.r+.006*dry.b)*fine;
   aqVarnish=ceramic?.161+.242*barrel*fine:.078;
  }else if(flag==14.||flag==3.){
   vec2 p=flag==14.?vBay:vBay*vec2(6.,4.2);
   vec2 fw=max(fwidth(p),vec2(.006));
   float tile=fract(p.x);
   float detail=1.-smoothstep(.2,.81,fw.x);
   float barrel=sin(6.28318*(tile+.25))*.5+.5;
   float halfRoll=pow(max(0.,barrel),3.6);
   float shadow=1.-smoothstep(.09,.33,abs(tile-.244));
   float ring=stripe(p.y,.029,fw.y*.53);
   float glaze=aqrnd(vec2(floor(p.x),floor(p.y)))-.5;
   wet+=detail*(halfRoll*.722-.156-shadow*.588-.236*ring+.123*glaze);
   diffuseColor.rgb*=clamp(1.+wet*nearby,.333,1.471);
   aqRelief=(.005*dry.g+.008*dry.r+.043*halfRoll-.003*ring)*detail;
   aqVarnish=.155+halfRoll*.127;
  }
 }
`
export const relief=`
 if(aqRelief!=0.&&distView<118.){
  vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition);
  vec3 U=cross(Y,normal),V=cross(normal,X);
  float det=dot(X,U);
  vec2 grad=vec2(dFdx(aqRelief),dFdy(aqRelief));
  float f=(1.-smoothstep(46.,118.,distView));
  vec3 shift=sign(det)*(grad.x*U+grad.y*V)*f*(flag==14.?.82:.146);
  normal=normalize(max(1e-9,abs(det))*normal-shift);
 }
`
