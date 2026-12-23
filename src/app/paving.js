import {pools} from './glow.js'
import * as T from '../lib/three.js'
import {aprons,apronUniform} from './apron.js'
import {swatch} from './finishes.js'
const header=`
 varying vec4 vRoad;
 varying vec4 vSec;
 varying vec2 vPos;
`
const helpers=`
 uniform sampler2D uPaver;
 float wayHash(vec2 p){
  vec3 v=fract(vec3(p.xyx)*vec3(.13147,.13669,.14673));
  v+=dot(v,v.yzx+31.3);return fract((v.x+v.y)*v.z);
 }
 float cutline(float d,float width,float aa){
  return 1.-smoothstep(width-aa,width+aa,abs(d));
 }
 float bandrep(float x,float pitch,float w,float aa){
  float y=abs(fract(x/pitch+.5)-.5)*pitch;
  return cutline(y,w,aa)*(1.-smoothstep(.12,.56,aa/pitch));
 }
 vec3 paver(vec2 uv,vec2 pitch,float bond,float joint,vec2 eps,out float mortar,out float level){
  vec2 tile=uv/pitch;
  tile.x+=bond*mod(floor(tile.y),2.);
  vec2 grid=abs(fract(tile+.5)-.5)*pitch;
  float far=1.-smoothstep(.10,.7,max(eps.x/pitch.x,eps.y/pitch.y));
  vec2 gap=1.-smoothstep(vec2(joint)-eps,vec2(joint)+eps,grid);
  mortar=max(gap.x,gap.y)*far;
  float tone=(wayHash(floor(tile))-.5)*far;
  float accent=(wayHash(floor(tile)+8.26)-.5)*far;
  level=tone*.004-mortar*.005;
  return 1.+vec3(.27*tone,.26*tone,.25*tone)+vec3(.058,.023,-.045)*accent;
 }
`
const materialCode=`
 float aqDepth=0.;
 float aqRough=.846;
 float cell=round(abs(vRoad.w)),kind=floor(cell*.1),lanes=mod(cell,10.);
 float u=vRoad.x,v=vRoad.y,halfW=vRoad.z,x=abs(u);
 float distView=length(vViewPosition);
 float edge=x-halfW;
 vec2 local=vec2(u,v);
 vec2 eps=clamp(fwidth(local)*.53,vec2(.0012),vec2(3.));
 float aa=eps.x,av=eps.y;
 float paint=1.-smoothstep(.078,.61,aa+.26*av);
 float close=1.-smoothstep(50.,175.,distView);
 float shade=1.-smoothstep(165.,446.,distView);
 float canopy=0.;
 vec3 fine=texture2D(uPaver,vPos*.375).rgb-.5;
 vec3 coarse=texture2D(uPaver,vPos*.073+vec2(.04,.27)).rgb-.5;
 vec3 tone=vec3(.22);
 float crumb=fine.r*.107+fine.g*.164+fine.b*.246+coarse.r*.174+coarse.g*.069;
 if(kind>=10.){
  bool xiaosu=kind==18.;
  if(xiaosu)kind=12.;
  bool divided=vSec.w>0.;
  bool slope=kind==16.;
  bool localWay=kind==13.||kind==14.||slope;
  bool market=kind==10.;
  bool below=edge>-.032;
  float mark=vSec.z;
  // A side track, kerb bed and asphalt shoulder share the dark aggregate.
  float nu=kind==11.?.019:0.;
  tone=kind==13.?vec3(.254,.246,.216):kind==14.?vec3(.192,.194,.185):
       market?vec3(.171,.172,.164):vec3(.147+nu,.153+nu,.161+nu);
  if(below){
   float footY=vSec.y;
   bool green=vSec.x>.43&&vSec.x<1.38&&u<0.&&divided&&vSec.w>2.67;
   float joint=0.,high=0.;
   vec2 base=vec2(edge,v);
   vec3 block=paver(base,localWay?vec2(.28,.43):vec2(.505,.76),.5,.0045,eps,joint,high);
   float curb=1.-smoothstep(.145-aa,.164+aa,edge);
   vec3 slab=localWay?vec3(.339,.327,.301):vec3(.41,.383,.339);
   if(green){
    slab=mix(vec3(.14,.164,.084),slab,1.-smoothstep(.105,.63,footY));
    joint*=1.-footY;
   }
   float line=bandrep(v,.914,.006,av);
   vec3 cutstone=vec3(.441,.433,.402)*(1.-line*.47+coarse.r*.094);
   vec3 roadbase=mix(slab*block*(1.-joint*.455),cutstone,curb);
   if(xiaosu&&u>0.&&!green&&vPos.x> -2034.){
    // Short red and ochre bricks between Jianshe Road and the old
    // hospital. Pale square slabs return at the hospital forecourt.
    float red=smoothstep(-2033.,-2029.,vPos.x)*(1.-smoothstep(-1576.,-1566.,vPos.x));
    float seam=0.,height=0.;
    vec3 brick=paver(base,vec2(.112,.224),.5,.003,eps,seam,height);
    vec3 clay=mix(vec3(.346,.159,.111),vec3(.493,.237,.169),.47+coarse.r);
    float border=cutline(edge-.349,.126,aa);
    vec3 course=mix(clay*brick*(1.-seam*.347),cutstone,border*.696);
    roadbase=mix(roadbase,course,(1.-curb)*red);
    high=mix(high,height,red);
    // Two pale edge strokes bracket the intermittent parking strips.
    if(vPos.x< -1643.&&edge<1.68){
     float interval=bandrep(v+.17,13.731,3.213,av);
     float lengthwise=cutline(edge-1.527,.042,aa)*interval;
     float ends=bandrep(abs(mod(v+7.035,13.731)-6.8655)-3.213,13.731,.045,av)*cutline(edge-.906,.635,aa);
     roadbase=mix(roadbase,vec3(.745,.705,.593),max(lengthwise,ends)*.762*paint*footY);
    }
   }
   if(kind==12.&&u>0.&&edge<3.3&&!green){
    float warning=cutline(edge-2.157,.157,aa);
    float studs=bandrep(edge-.006,.0605,.014,aa);
    float split=bandrep(v,.318,.0023,av);
    vec3 tact=mix(vec3(.538,.328,.116),vec3(.711,.494,.226),studs)*(1.-.39*split);
    roadbase=mix(roadbase,tact,warning*.829*footY*shade);
    high+=studs*.004*warning;
   }
   float bed=1.-smoothstep(.002,.046+aa,max(0.,edge));
   tone=mix(tone,roadbase,smoothstep(-.037-aa,.006+aa,edge));
   tone*=.968-.41*bed*footY*shade;
   aqDepth=mix(high,-.007*line,curb);
   if(green)aqDepth+=fine.r*.017;
  }else{
   float tyre=abs(fract((u/(halfW*2.)+.5)*lanes)-.5)*2.*halfW/lanes;
   float wear=cutline(tyre-.756,.176,.163+aa);
   float dust=smoothstep(-1.2,-.093,edge);
   float patina=texture2D(uPaver,local*vec2(.162,.022)).r;
   float damp=smoothstep(.37,.75,patina);
   tone*=.966+.103*damp-.112*wear*shade-.12*dust;
   tone=mix(tone,vec3(.16,.15,.133),dust*.323);
   float lip=cutline(edge+.157,.124,aa)*paint;
   if(kind<=12.)tone=mix(tone,vec3(.213,.225,.204),lip*.49);
   float white=0.,yellow=0.;
   if(lanes>1.5&&!localWay){
    float laneDistance=abs(fract((u/(halfW*2.)+.5)*lanes+.5)-.5)*halfW*2./lanes;
    float stripe=cutline(laneDistance,.068,aa);
    float broken=bandrep(v-1.65,8.9,1.617,av);
    white=stripe*broken*step(x,halfW-.52);
    if(vRoad.w>0.){
     yellow=max(yellow,cutline(u,.078,aa));
     if(lanes>3.)yellow=cutline(x-.137,.073,aa);
    }
   }
   if(!localWay){
    bool centreJoin=divided&&u<0.&&vSec.w<=2.57;
    if(centreJoin)yellow=max(yellow,cutline(edge+.131,.068,aa));
    else white=max(white,cutline(edge+.319,.065,aa));
   }
   if(kind==11.&&vPos.y>2685.&&vPos.x> -2940.&&vPos.x<126.){
    // Waterfront. Keep the two moving lanes continuous. Coach bays
    // and bicycle guidance are keyed to the riverside way stations.
    float lon=vPos.x;
    float verge=halfW-u;
    float tangent=max(.009,av);
    bool westEnd=lon< -2744.;
    if(westEnd&&u>0.){
     white=max(white,cutline(verge-1.332,.067,aa)*bandrep(v-2.457,5.77,1.133,av));
    }
    // The two north-side waiting areas face the planted dyke.
    bool stops=lon> -1338.&&lon< -1262.&&vPos.y<2988.7;
    if(stops&&u>0.){
     float delta=min(abs(lon+1317.7),abs(lon+1281.));
     float edgeLine=cutline(verge-2.527,.074,aa)*cutline(delta,12.253,tangent);
     float cap=cutline(delta-12.213,.079,tangent)*cutline(verge-1.369,1.189,aa);
     float saw=abs(fract((delta-12.179)/2.68)-.5)*4.24;
     float zig=cutline(verge-.287-saw,.109,aa+tangent)*cutline(delta-14.869,2.678,tangent);
     yellow=max(yellow,max(zig,edgeLine));
     white=max(white,cap);
    }
    // A faded directional arrow in each approach lane. Do not extend
    // beyond the stop line into the pedestrian crossings.
    if(abs(lon+1559.)<51.&&vPos.y>2988.&&vPos.y<3003.){
     bool eastbound=vPos.y>2994.06+.052*(-1559.-lon);
     float dy=eastbound?lon+1591.213:-1527.134-lon;
     float dx=abs(abs(u)-halfW*.499);
     float shaft=cutline(dx,.135,aa)*cutline(dy+.636,1.611,tangent);
     float arrow=(1.-smoothstep(.002,.015+aa+tangent,dx-(2.305-dy)*.356))*cutline(dy-1.474,.837,tangent);
     white=max(white,max(shaft,arrow));
    }
    if(!westEnd&&u>0.&&verge<1.78&&(lon> -800.||lon> -1687.&&lon< -1344.&&!stops)){
     // Broken outer stripe and compact bicycle symbol.
     float a=mod(v+5.741,73.5)-36.75,b=verge-.888;
     float rims=cutline(length(vec2(abs(a)-.69,b))-.297,.049,max(tangent,aa));
     float frame=cutline(abs(b)+.719*abs(a)-.419,.066,aa+tangent)*cutline(a,.583,tangent);
     float handle=cutline(a-.588,.061,tangent)*cutline(b,.356,aa);
     float badge=max(rims,max(frame,handle));
     white=max(white,max(badge,bandrep(v,7.67,2.34,av)*cutline(verge-1.579,.062,aa)));
    }
   }
   if(xiaosu&&vPos.x> -1891.&&vPos.x< -1614.){
    // Straight and branching arrows on the two approaches to Jianshe.
    float direction=vPos.y<2292.39+(vPos.x+1781.)*.109?-1.:1.;
    float lon=direction*(vPos.x+1781.)+33.17;
    float sid=u-.149;
    float cap=1.-smoothstep(.0,.024+aa,abs(sid)-(2.526-lon)*.457);
    float arrow=max(cutline(sid,.123,aa)*cutline(lon+.717,1.939,av),cap*cutline(lon-1.806,.747,av));
    float branch=cutline(lon-.071-abs(sid)*.622,.138,aa+av)*cutline(sid,.97,aa);
    float tip=1.-smoothstep(-aa,aa,max(abs(lon-.785)-.388*(1.583-abs(sid)),.791-abs(sid)));
    white=max(white,max(arrow,max(branch,tip)));
   }
   if(kind==17.){
    // Paired one-way meshes meet on the double yellow centreline. The
    // underpass has a solid parking boundary and transverse bay ends.
    float s=dot(vPos-vec2(-2644.008,2640.61),vec2(-.29114,.95668));
    float bays=smoothstep(-103.,-83.,s)*(1.-smoothstep(105.,140.,s));
    float inward=halfW-u;
    float divider=cutline(inward-2.28,.058,aa);
    float endMark=bandrep(s+1.25,6.2,.057,av)*step(inward,2.29);
    float dashed=bandrep(s-3.,8.6,1.84,av)*cutline(inward-3.7,.061,aa);
    white=mix(white,max(dashed,max(divider,endMark)),bays);
    yellow=cutline(u+halfW-.195,.07,aa);
    mark=max(mark,bays);
    // Cross-hatched yellow keep-clear area outside the Fourth School.
    if(vPos.y>2467.&&vPos.y<2483.){
     vec2 off=vPos-vec2(-2591.045,2474.6);
     vec2 p=vec2(dot(off,vec2(.915116,.40319)),dot(off,vec2(-.40319,.915116)));
     vec2 limits=abs(p)-vec2(2.235,5.89);
     float e=max(limits.x,limits.y),f=max(aa,av);
     float inside=1.-smoothstep(-f,f,e);
     float grid=max(bandrep(p.x+p.y,1.754,.066,f),bandrep(p.x-p.y,1.754,.066,f));
     yellow=max(yellow,max(inside*grid,cutline(e,.093,f)));
     white*=1.-inside;
    }
    // The southbound carriageway ends at the floodwall. Its outer
    // lane turns right and its inner lane turns left along the river.
    if(s>194.&&s<233.&&dot(vPos-vec2(-2644.008,2640.61),vec2(.95668,.29114))< -1.81){
     float tail=1.-smoothstep(.084,.094+aa,abs(u));
     float X=inward<halfW?halfW*.5-inward:inward-halfW*1.5;
     float Y=s-214.5;
     float shaft=max(abs(X)-.159,abs(Y+1.14)-1.498);
     float arm=max(abs(Y-.192-X*.62)-.194,abs(X-.417)-.568);
     float tip=max(max(abs(Y-.801)-(.739-X*.506),X-1.46),.394-X);
     float turn=1.-smoothstep(-aa,aa,min(shaft,min(arm,tip)));
     white=max(white,max(tail,turn));
     mark=1.;
    }
   }
   if(slope){
    // Renjiapo. The southern lane is continuous past the T junction facing the mansion.
    yellow=bandrep(v-126.28,5.04,.934,av)*cutline(u,.081,aa)*.825;
    white=cutline(edge+.114,.061,aa)*.912;
    tone*=1.+.025*coarse.r;
   }
   white*=mark*paint;yellow*=mark*paint;
   float chips=1.-close*.63*smoothstep(.081,.318,fine.b*.91+coarse.b*.29);
   tone=mix(tone,vec3(.774,.784,.739),white*chips);
   tone=mix(tone,vec3(.876,.531,.059),yellow*chips);
   tone*=1.-.241*cutline(edge+.043,.055,.069+aa)*shade;
   // Narrow cast-iron drains, aligned with the kerb. No geometry per grate.
   if((u>0.||!divided)&&!(slope&&u<0.&&abs(v-125.)<8.)){
    float drain=cutline(edge+.256,.175,aa)*bandrep(v-4.5,29.4,.332,av);
    float slot=bandrep(v,.066,.016,av)*cutline(edge+.253,.122,aa);
    tone=mix(tone,vec3(.11,.117,.116)*(1.-.901*slot),drain*mark*shade);
    aqDepth-=.004*slot*drain;
   }
   if(slope&&abs(v-126.)<12.){
    float y=v-123.824;
    float z=u+2.224;
    float block=smoothstep(-.39-av,-.381+av,y)*(1.-smoothstep(9.3-av,9.307+av,y));
    float out0=smoothstep(-aa,aa,abs(z)-.423);
    float end0=smoothstep(-aa-av,.02+aa+av,y+.163+z*.189)*smoothstep(-aa-av,.02+aa+av,y+2.06-z*.67);
    float f=block*(1.-out0)*(1.-bandrep(y+.357,.455,.0065,av))*(.79+.14*coarse.r);
    float notch=1.-smoothstep(.373-av,.392+av,abs(y-1.19)+.516*(.377-z));
    float recess=1.-smoothstep(.016-aa,.042+aa,abs(y-1.314)*.518-z+.147);
    f*=1.-recess*notch;
    tone=mix(tone,vec3(.636,.598,.518),f*end0*chips);
    vec2 r=vec2(z-.586,y-1.501);
    vec2 r1=vec2(z-.278,y+4.194);
    if(length(r1)<length(r))r=r1;
    float c=length(r),b=max(aa,av);
    float lid=1.-smoothstep(.363-b,.368+b,c);
    float slot=bandrep(r.x+r.y,.066,.009,b)*bandrep(r.y-r.x,.066,.009,b);
    float rim=cutline(c-.319,.013,b)+cutline(c-.278,.006,b)+cutline(c-.365,.014,b);
    float grit=texture2D(uPaver,r*1.32).r-.5;
    tone=mix(tone,vec3(.126,.112,.104)*(1.+grit*.31-.43*rim-.33*slot),lid*shade);
    aqDepth-=.0035*(slot+rim)*lid;
    float open=cutline(z+.716,.166,aa)*cutline(y-1.535,.404,av);
    tone=mix(tone,vec3(.078,.069,.061)*(1.-bandrep(y,.071,.019,av)*.939*cutline(z+.716,.121,aa)),open*shade);
   }
   aqRough=.812+.091*fine.r-.09*wear*close;
   crumb+=fine.g*.229+fine.b*.461+coarse.g*.181;
   aqDepth+=fine.r*.0036+fine.g*.0055+fine.b*.0031;
  }
 }else{
  float joint=0.,height=0.;
  // Old narrow alleys use long, staggered slabs and transverse stone edge bands.
  bool old=kind==5.||kind==8.||kind==7.;
  bool setts=(kind==6.&&abs(v-886.)<14.84);
  bool lane=kind==7.;
  vec2 pitch=old?vec2(.711,.348):vec2(.884,.594);
  if(lane)pitch=vec2(.563,.307);
  if(kind==9.)pitch=vec2(.68,.478);
  if(setts)pitch=vec2(.178,.124);
  vec2 stone=local;
  float zone=0.;
  if(old&&x<.59){pitch=vec2(1.18,.384);stone.x+=.59;zone=1.;}
  vec3 p=paver(stone,pitch,zone==1.?0.:.5,old?.0068:.0047,eps,joint,height);
  if(old){
   float warm=wayHash(floor(stone/pitch)+6.1)-.5;
   tone=mix(vec3(.197,.201,.198),vec3(.312,.288,.251),.63+warm*paint);
   if(zone==1.)tone=vec3(.244,.241,.218)*(1.-.16*bandrep(v,.384,.013,av));
   tone*=1.-.594*cutline(x-.59,.016,aa)*paint;
   tone*=1.-.16*smoothstep(2.12,3.43,x);
   if(kind==5.&&v<35.)tone=mix(vec3(.361,.298,.241),tone,.48);
  }else{
   tone=kind==9.?vec3(.362,.315,.278):vec3(.392,.382,.351);
   if(kind==6.&&v>693.)tone*=vec3(1.,.955,.915);
   if(setts)tone=vec3(.257,.258,.247);
   float rim=cutline(x-2.173,.087,aa);
   float bar=bandrep(v,9.184,.105,av);
   if(kind==6.)tone=mix(tone,vec3(.163,.196,.193),max(rim,bar)*.79*shade);
   if(x>5.53)tone*=.896;
   if(x>8.5)tone*=vec3(.934,.904,.888);
  }
  tone*=p*(1.-joint*(old?.516:.411));
  float gutter=old?1.936:4.84;
  float band=cutline(x-gutter,.193,aa);
  float slot=cutline(x-gutter,.023,aa);
  float hole=bandrep(v-.32,5.167,.226,av);
  float ribs=bandrep(u,.083,.017,aa);
  tone*=1.-.271*band-.533*slot*paint;
  tone*=1.-band*hole*(.339+.594*ribs)*paint;
  tone*=1.-cutline(x-gutter+.191,.009,aa)*.471*paint;
  aqDepth=height-.008*slot*paint-.005*band*ribs*hole;
  aqRough=old?.702:.798;
  if(kind==4.){
   // 墨子巷. Extend the paving from the postal stairs to the lane with
   // a stone curb on the north side. The centre line remains the OSM way.
   float apron=smoothstep(101.,120.,v)*(1.-smoothstep(154.,170.,v));
   float shift=1.972*apron;
   float z=abs(u-shift)-2.088-shift;
   float path=smoothstep(-.025-aa,.04+aa,z);
   float kerb=cutline(z,.122,aa);
   float line=cutline(z+.185,.026,aa);
   float pat=bandrep(v,.29,.014,av)*bandrep(z,.383,.016,aa);
   vec3 t=paver(vec2(z,v),vec2(.228,.375),.5,.008,eps,joint,height);
   vec3 base=mix(vec3(.37,.294,.238),vec3(.241,.235,.208),.63+coarse.r*.4);
   tone=mix(vec3(.204,.193,.178)*(1.+.22*coarse.r+.37*fine.b),base*t*(1.-.43*joint),path);
   tone=mix(tone,vec3(.34,.32,.293)*(1.-bandrep(v,.845,.014,av)*.64),kerb*paint);
   tone*=1.-line*paint*.44;
   aqDepth=mix(.0019*fine.g,height-.006*pat,path)-.006*line;
  }
  if(kind==9.&&v>245.){
   // The south-gate opening is a narrow through-road flanked by a paved plaza.
   float exitW=2.57+.073*max(0.,abs(v-297.57)-10.2);
   float curb=exitW+clamp(v-311.92,0.,7.)*clamp(v-311.92,0.,7.)*.102;
   float apronLine=cutline(x-curb-.083,.143,aa);
   float course=bandrep(v,3.492,.077,av);
   float course2=bandrep(u,3.492,.086,aa);
   float square=step(.61,wayHash(floor(local/3.492)));
   vec3 ash=vec3(.313,.324,.334)*p*(1.-joint*.72);
   vec3 grid=ash*(1.-max(course,course2)*.16);
   grid=mix(grid,vec3(.15,.139,.133),course*course2*square);
   float notch=bandrep(v,3.492,.228,av)*bandrep(u,3.492,.226,aa);
   grid=mix(grid,vec3(.626,.619,.549),notch*mix(.745,.364,square));
   grid*=1.-apronLine*.76;
   float traffic=smoothstep(-aa,.022+aa,curb-x);
   float central=cutline(x,.062,aa)*bandrep(v-1.31,5.62,1.52,av)*paint*step(v,313.33);
   float margin=cutline(x-curb+.062,.063,aa)*paint;
   float stain=texture2D(uPaver,vec2(u*.178,v*.039)).r-.5;
   float rough=.108*stain+.31*fine.b+.105*coarse.g;
   vec3 blacktop=vec3(.113,.111,.108)*(1.+rough);
   blacktop=mix(blacktop,vec3(.595,.436,.207),central*clamp(.829+stain*.44,.53,.96));
   blacktop=mix(blacktop,vec3(.678,.674,.622),margin*.65);
   float fade=smoothstep(245.,249.,v);
   tone=mix(tone,mix(grid,blacktop,traffic),fade);
   aqDepth=mix(aqDepth,mix(height-.003*max(course,course2),.006*rough,traffic),fade);
   aqRough=mix(.648,.814,traffic);
  }
  if(zone==1.)aqRough=.634;
  if(kind==5.&&v>30.){
   // The old pavement is made up of full-width centre treads, narrow
   // longitudinal stones and patched side fields. Chips follow their joints.
   float trail=1.-smoothstep(12.,72.,distView);
   float offset=u-.052;
   vec2 warp=vec2(fine.g,fine.b)*.017+vec2(coarse.g,fine.r)*.043;
   vec2 slab=vec2(offset,v)+warp*trail;
   float transverse=abs(slab.x);
   float strip=.431;
   float border=.237;
   bool edgeStone=transverse>strip&&transverse<strip+border;
   bool full=transverse<=strip;
   vec2 dim=full?vec2(.862,.334):edgeStone?vec2(.237,.946):vec2(.61,.374);
   vec2 p0=vec2(transverse-strip-border,slab.y+step(0.,slab.x)*.53);
   if(full)p0=vec2(slab.x+strip,slab.y);
   if(edgeStone)p0.x+=border;
   if(!full&&!edgeStone){
    // Short repairs interleaved with longish older slabs.
    float section=floor(p0.y/.374);
    dim.x=.357+.507*wayHash(vec2(section,step(0.,slab.x)));
    p0.x+=dim.x*.51*mod(section,2.);
   }
   vec2 tag=floor(p0/dim)+vec2(full?2.09:edgeStone?17.23:31.19,!full&&slab.x<0.?79.6:0.);
   float fossil=wayHash(tag+41.81)-.5;
   float sand=wayHash(tag)-.5;
   vec2 crack=abs(fract(p0/dim+.5)-.5)*dim;
   crack.x=min(crack.x,min(abs(transverse-strip),abs(transverse-strip-border)));
   float bevel=.0077+.011*fossil+.012*fine.g;
   vec2 chip=vec2(1.)-smoothstep(vec2(bevel)-eps-.001,vec2(bevel)+eps+.001,crack);
   float seam=max(chip.x,chip.y)*paint;
   vec2 line=vec2(1.)-smoothstep(vec2(.017)-eps,vec2(.025)+eps,crack);
   float groove=max(line.x,line.y)*paint;
   float bloom=clamp(.133+.39*fossil-.28*sand+fine.g*.517+.16*coarse.g,.02,.53);
   float acid=clamp(.795*coarse.r+1.063*fine.r+.276*coarse.b,-.451,.415);
   float dark=smoothstep(.24,.89,texture2D(uPaver,local*vec2(.178,.069)).r+acid*.46+.224*sand);
   vec3 stoneHue=full?vec3(.277,.261,.256):edgeStone?vec3(.248,.233,.218):vec3(.252,.224,.208);
   stoneHue+=sand*.151+vec3(.079,.004,-.041)*fossil;
   stoneHue=mix(stoneHue,vec3(.452,.432,.403),bloom*.39);
   stoneHue*=1.+acid*.406;
   stoneHue*=(1.-.215*dark-.163*groove-.582*seam)*vec3(1.317,1.141,.982);
   stoneHue*=1.-smoothstep(1.628,3.414,x)*.228;
   float grass=smoothstep(.13,.37,coarse.r+.44*fine.g)*smoothstep(1.8,3.,x);
   stoneHue=mix(stoneHue,vec3(.066,.091,.038),grass*.437);
   aqDepth=mix(aqDepth,-seam*.011-groove*.0068+.012*sand+.009*acid,trail);
   aqRough=mix(.756,.477,dark*trail);
   vec2 lid=local-vec2(1.146,39.211);
   vec2 B=vec2(u+.998,v-38.273);
   vec2 C=vec2(u+1.251,v-40.817);
   if(v>45.)lid=vec2(u-(2.*mod(floor((v-36.56)/18.173),2.)-1.)*1.249,mod(v-36.56,18.173)-9.086);
   if(dot(B,B)<dot(lid,lid))lid=B;
   if(dot(C,C)<dot(lid,lid))lid=C;
   float pixel=max(aa,av),frame=max(abs(lid.x),abs(lid.y));
   float grille=1.-smoothstep(.237-pixel,.244+pixel,frame);
   if(grille>.001){
    float rim=cutline(frame-.228,.01,pixel)+cutline(frame-.208,.002,pixel);
    vec2 mark=abs(lid)-vec2(.127,.089);
    float coil=cutline(length(mark)-.065,.0068,pixel)+cutline(length(mark)-.043,.0023,pixel);
    float inset=cutline(mark.y,.035,pixel)*cutline(mark.x,.013,pixel);
    inset+=cutline(lid.x,.029,pixel)*cutline(mark.y,.012,pixel);
    float steel=cutline(lid.y,.012,pixel)*cutline(lid.x,.092,pixel);
    float rough=clamp(.76*rim+.496*coil+.914*inset+.22*steel,0.,1.);
    vec3 cover=vec3(.465,.431,.418)*(1.+fine.r*.26+.342*fine.g)*(1.-rough*paint);
    stoneHue=mix(stoneHue,cover,grille);
    aqDepth=mix(aqDepth,.003-.009*rough,grille);
    aqRough=mix(aqRough,.47,grille);
   }
   vec2 hatch=abs(local-vec2(-.944,39.264))-.312;
   float iron=cutline(max(hatch.x,hatch.y),.008,pixel)*paint;
   stoneHue=mix(stoneHue,vec3(.529,.518,.479),iron);
   tone=mix(tone,stoneHue,smoothstep(30.,31.8,v)*shade);
   crumb+=.358*fine.g+.378*fine.b+.118*coarse.b;
  }

  if(kind==6.&&u< -12.&&v>76.&&v<130.){
   // Stone apron in front of the colonnade. Stop the promenade's rhythmic
   // cross-bands at its edge so they do not run into the building.
   vec2 plaza=vec2(v-102.6,-u-12.6);
   float border=abs(plaza.x)-17.6;
   vec3 granite=paver(plaza,vec2(1.1,.82),0.,.006,eps.yx,joint,height);
   vec3 slab=vec3(.35,.332,.298)*granite*(1.-.43*joint);
   float trim=max(cutline(border,.16,av),cutline(plaza.y-1.64,.16,aa));
   slab=mix(slab,vec3(.216,.224,.218),trim*.81*paint);
   tone=mix(tone,slab,smoothstep(-.5,.46,plaza.y));
  }
  if(old){
   // Use a common world-space stone field through the four-way junction.
   // All overlapping strips now agree on both the joints and their relief.
   vec2 delta=vPos-vec2(-2355.3,2526.6);
   vec2 plaza=mat2(.664,-.748,.748,.664)*delta;
   vec2 size=clamp(fwidth(plaza)*.53,vec2(.0012),vec2(3.));
   float side=max(abs(plaza.x),abs(plaza.y));
   if(side<4.85){
    vec3 slab=paver(plaza,vec2(.73,.365),.5,.0055,size,joint,height);
    float frame=cutline(side-3.285,.175,max(size.x,size.y));
    vec3 stone=mix(vec3(.303,.286,.25),vec3(.167,.18,.17),frame*.83);
    float blend=1.-smoothstep(3.55,4.8,side);
    tone=mix(tone,stone*slab*(1.-.48*joint),blend);
    aqDepth=mix(aqDepth,height,blend);
    aqRough=mix(aqRough,.716,blend);
   }
  }
  crumb+=fine.g*.21+fine.r*.155+coarse.r*.127;
 }
 aqDepth+=fine.r*.0071+fine.g*.0042+fine.b*.0017;
 diffuseColor.rgb=tone*clamp(1.+crumb*shade,.55,1.526)*(1.-.573*parcels(vPos).g);
`
const normalCode=`
 if(distView<124.){
  vec3 xx=dFdx(-vViewPosition),yy=dFdy(-vViewPosition);
  vec3 du=cross(yy,normal),dv=cross(normal,xx);
  float signum=dot(xx,du);
  vec3 strength=sign(signum)*(dFdx(aqDepth)*du+dFdy(aqDepth)*dv);
  normal=normalize(max(1e-9,abs(signum))*normal-strength*.415*(1.-smoothstep(38.,124.,distView)));
 }
`
export function streetMaterial(env){
 // True curb heights already separate the surfaces. Grazing, thin-sided
 // polygons must not pull a distant road through a nearer building.
 const m=new T.MeshStandardMaterial({roughness:.861,side:T.DoubleSide,polygonOffset:true,polygonOffsetUnits:-2,polygonOffsetFactor:0})
 const sample=swatch(env)
 m.onBeforeCompile=s=>{
  aprons(env,s)
  s.uniforms.uPaver={value:sample}
  s.vertexShader='attribute vec4 road;attribute vec4 quay;\n'+header+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRoad=road;vSec=quay;vPos=position.xz;')
  s.fragmentShader=header+helpers+apronUniform+s.fragmentShader.replace('#include <color_fragment>',materialCode).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(aqRough,.51,.98);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normalCode)
  pools(env,s,1.01,true)
  s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
   if(kind==5.&&v>30.){
    // Broad fill between paired white gables. Keep the sunlit areas dry
    // and narrow the lamp falloff on the walking surface after dark.
    float bounce=smoothstep(30.,35.,v)*(1.-smoothstep(66.,82.,v));
    reflectedLight.indirectDiffuse*=1.+bounce*vec3(.451,.419,.518)*(1.-uStreetNight);
    totalEmissiveRadiance*=1.-.539*bounce*uStreetNight;
   }
  `)
 }
 return m
}
