// 南谯楼石狮。门前的站位和朝向见 bell-views.py，另有 04 颈面侧照和 85 秒背照。
// 全件按照片刻，尺寸为多机位估算。正面朝 +Z，两侧的伏兽和脚部不能镜像复用。
import {PI,sin,cos,circle,tint,rand} from './architecture.mjs'
import {sculpt} from './surface-net.mjs'
import {oval as lowOval,plinth,taper,stroke,scroll} from './ornaments.mjs'
const calcite=0xb8b5b0,vein=0x99928b,pale=0xc6c3bf,ash=0xa8a49e,shadow=0x726a60
function oval(g,x,y,z,w,h,d,c,n,flag,fall=.0){
 if(g.m.ellipsoid)return g.m.ellipsoid(g,x,y,z,w,h,d,fall)
 lowOval(g,x,y,z,w,h,d,c,n,flag,fall)
}
function carve(g,pts,n,base=calcite){
 if(g.m.profile)return g.m.profile(g,pts)
 const ring=([y,u,v,r,R])=>circle(u,v,r,n,0,R)
 for(let i=1;i<pts.length;i++){
  const a=pts[i-1],b=pts[i]
  g.loft(ring(a),ring(b),a[0],b[0],b[5]||base,1,i===pts.length-1)
 }
}
function twisted(g,sign){
 // The cheek is drawn back until it almost meets the shoulder.
 const n=g.hi?14:8
 carve(g,[
  [1.134,0,-.046,.271,.286],[1.24,0,-.041,.332,.343],
  [1.359,.018*sign,-.022,.415,.41],[1.495,.012*sign,.021,.456,.439],
  [1.661,0,.055,.462,.434],[1.792,0,.014,.416,.395],
  [1.932,-.021*sign,-.036,.342,.314],[2.006,.005*sign,-.053,.239,.217],
  [2.038,0,-.065,.079,.093]
 ],n)
 // Broad sloping brows, downturned muzzle and the grooves between the lips.
 oval(g,0,1.581,.341,.325,.239,.148,ash,n,1,.076)
 oval(g,0,1.513,.398,.245,.098,.106,vein,8,1,.027)
 oval(g,0,1.566,.46,.24,.068,.067,shadow,8,1,.022)
 for(let s of [-1,1]){
  oval(g,.108*s,1.628,.462,.17,.088,.088,calcite,8,1,.042)
  oval(g,.136*s,1.764,.394,.107,.074,.057,vein,7)
  oval(g,.335*s,1.82,.163,.12,.136,.087,ash,8,1,.061)
  const line=(p,r,end,c=pale)=>stroke(g,p.map(([x,y,z])=>[x*s,y,z]),c,r,end,6)
  line([[0,1.809,.4],[.065,1.824,.439],[.164,1.865,.405],[.223,1.863,.374],[.315,1.805,.323]],.059,.034,calcite)
  line([[0,1.511,.484],[.096,1.513,.474],[.202,1.549,.457],[.264,1.598,.447],[.303,1.676,.352]],.04,.017)
  if(!g.hi)continue
  oval(g,s*.141,1.758,.432,.048,.041,.037,calcite,7)
  line([[.033,1.818,.453],[.034,1.881,.388],[.108,1.937,.306],[.174,1.969,.211],[.292,1.952,.177]],.023,.014)
  line([[.12,1.704,.446],[.211,1.709,.42],[.247,1.752,.399],[.266,1.789,.379]],.017,.009,ash)
  line([[.221,1.598,.489],[.298,1.653,.411],[.32,1.746,.33],[.373,1.779,.298]],.018,.011)
  line([[.17,1.599,.518],[.139,1.539,.524],[.125,1.569,.513]],.023,.007)
  for(let j=0;j<4;j++){
    const a=j*.405+.521
    let x=.388*sin(a),y=1.524+.374*cos(a),z=.329-.033*j
    oval(g,s*x,y,z,.089,.095,.092,calcite,7)
    scroll(g,s*x,y,z+.082,.069,ash,.018,.76*j,s,1.18,9)
  }
  for(let j=0;j<4;j++){
   const u=j*.239,x=.386*cos(u),z=.102-.417*sin(u)
   line([[x*.484,1.366,z*.6],[x*.74,1.478,z*.902],[x,1.545,z],[.443*cos(u),1.655,.118-.432*sin(u)],[x*1.1,1.717,z]],.018,.025)
  }
  scroll(g,s*.356,1.824,.262,.085,calcite,.019,1.072,s,1.064,12)
 }
 oval(g,0,1.704,.463,.146,.072,.109,ash,8)
 if(g.hi)for(let s of [-1,1])oval(g,.067*s,1.693,.554,.024,.015,.014,vein,5)
}
function cub(f){
 // A small upright cub curves round the inside leg. Its near paw crosses it.
 const g=f.at(.284,0,.477)
 oval(g,-.044,.529,.132,.135,.254,.132,ash,8,1,.016)
 oval(g,-.014,.746,.142,.164,.164,.147,calcite,8)
 oval(g,-.042,.729,.268,.098,.064,.052,ash,7)
 if(!g.hi)return
 for(let x of [-1,1]){
  g.beam([x*.08-.039,.387,.149],[x*.079-.042,.11,.201],.074,ash,6,1,.05)
  oval(g,x*.079-.042,.094,.221,.067,.062,.083,calcite,7)
  for(let i=0;i<6;i++){
   const a=.502*i+.21
   oval(g,x*.155*sin(a)-.014,.748+.14*cos(a),.183,.055,.055,.065,pale,6)
  }
  oval(g,.049*x-.033,.785,.271,.033,.018,.012,vein,6)
 }
 stroke(g,[[.034,.588,.184],[.104,.51,.12],[.132,.508,.055],[.126,.568,-.026]],pale,.052,.039,5)
 for(let i=0;i<3;i++)stroke(g,[[-.085,.606+.02*i,.205],[-.159,.594+.022*i,.174],[-.184,.623+.022*i,.131]],calcite,.014,.018)
}
function curl(g){
 // Carved paw support. A low relief in the weathered stone.
 oval(g,0,.107,0,.232,.132,.182,ash,8)
 for(let j=0;j<7;j++){
  const b=g.at(0,0,0,j*2*PI/7)
  oval(b,0,.114,.126,.095,.106,.089,calcite,6)
  if(g.hi)scroll(b,0,.113,.201,.075,pale,.018,.07,1,1.03,9)
 }
}
function tooling(f,s){
 const l=f.m,h=f.at(-.096*s,-.052,.154,s*1.881)
 const line=(g,p,r=.017,sub=true,b=0)=>l.trace(g,p,r,sub,1.17,-.115,b)
 const loop=(g,x,y,r,d=1,a=.78,w=.017,ratio=1,n=1.213)=>{
  const p=[]
  for(let j=0;j<=24;j++){
   const t=j/24,b=t*n*2*PI+a
   p.push([x+d*r*(1-.86*t)*cos(b),y+r*ratio*(1-.86*t)*sin(b)])
  }
  line(g,p,w)
 }
 // Groove across the angled lips, double arc over each eye, concentric curls.
 for(let d of [-1,1]){
  l.bend(h,[0,1.56,0],.468,()=>{
  const brow=(a,r=.016,sub=true)=>line(h,a.map(([u,y])=>[u*d,y]),r,sub)
  brow([[.013,1.753],[.061,1.791],[.131,1.821],[.214,1.804],[.255,1.761],[.243,1.691]],.021)
  brow([[.025,1.786],[.123,1.849],[.229,1.838],[.281,1.776]],.02,false)
  brow([[.08,1.756],[.137,1.722],[.207,1.748]],.019)
  brow([[.033,1.675],[.074,1.642],[.091,1.652]],.019)
  brow([[0,1.526],[.078,1.532],[.16,1.558],[.223,1.574],[.278,1.63],[.329,1.654]],.024)
  brow([[0,1.489],[.146,1.503],[.241,1.534],[.308,1.578]],.017,false)
  brow([[.063,1.516],[.071,1.564]],.014)
  brow([[.141,1.525],[.14,1.574]],.014)
  loop(h,.327*d,1.786,.086,d,.492,.017,1.2)
  loop(h,.186*d,1.93,.088,d,.77,.017,.855)
  })
  const foot=f.at(d*.34,s===1&&d===-1?.13:0,.532)
  for(let i=-1;i<=1;i++)line(foot,[[i*.064,.021],[i*.064-.008,.085],[i*.064-.038,.133]],.014)
  const side=f.at(.23*d,0,0,-d*PI/2)
  loop(side,d*-.257,.409,.284,d,1.44,.026)
  for(let i=0;i<5;i++){
   let y=.652+i*.126,x=-.329+.082*i
   line(side,[[d*(x+.269),y+.149],[d*x,y+.058],[d*(x-.111),y-.038],[d*(x-.248),y+.037]],.018)
  }
 }
 for(let i=0;i<5;i++){
  let x=(i-2)*.131
  line(f,[[s*(x+.066),1.919],[s*(x+.029),1.799],[s*(x+.057),1.662],[s*(x+.015),1.56],[s*(x+.044),1.475]],.014)
 }
 for(let i=0;i<4;i++)loop(f,s*(-.212+i*.142),1.29+.063*cos(i*3.2),.083,s)
 line(f,[[-.357,1.116],[-.117,1.033],[.071,1.024],[.223,1.044],[.362,1.117]],.018)
 line(f,[[-.357,1.146],[-.117,1.066],[.071,1.061],[.223,1.083],[.362,1.147]],.017,false)
 for(let i=0;i<3;i++){
  let x=-.196+i*.182
  line(f,[[x,1.023],[x,.942],[x+.031,.899],[x,.869],[x-.041,.917],[x,1.023]],.016)
 }
 const rear=f.at(0,0,0,PI)
 for(let i=0;i<7;i++){
  let y=.471+.147*i
  for(let j of [-1,1]){
   let q=(i%3)*.029
   line(rear,[[.319*j,y+.163],[.292*j,y+.084],[.224*j,y+.033],[.141*j,y+.046],[q,y-.044]],.019)
  }
 }
 loop(rear,.156,.19,.173,1,2.211,.023,.871)
 loop(rear,-.178,.249,.155,-1,.861,.026,1.073)
 for(let i=0;i<4;i++)loop(rear,-.265+i*.166,1.561+.076*sin(i*4.3),.104,s,.74,.023)
 if(s<0){
  const b=f.at(.244,0,.568)
  line(b,[[-.049,.716],[.017,.731],[.099,.764]],.014)
  line(b,[[-.106,.577],[-.038,.541],[.043,.546],[.133,.523],[.176,.561]],.013)
  for(let j=0;j<3;j++)line(b,[[-.122,.65+.033*j],[-.083,.618+.033*j],[.012,.631+.033*j]],.012)
  line(b,[[-.098,.765],[.04,.778],[.107,.815]],.021)
  for(let j=0;j<6;j++)loop(b,.131*sin(.553*j),.74+.144*cos(.553*j),.044,1,.62,.012)
 }else for(let j=0;j<3;j++)loop(f,-.311+.063*j,.166,.052,1,.652,.015)
}
function statue(f,s){
 const n=f.hi?14:8
 // Continuous haunch to nape. The two sides differ slightly in the arch of the back.
 carve(f,[
  [0,0,-.359,.374,.443,vein],[.121,0,-.397,.411,.442],
  [.273,0,-.395,.423,.441],[.43,0,-.364,.415,.443],
  [.603,0,-.316,.403,.442],[.764,.02*s,-.226,.352,.453],
  [.926,.043*s,-.086,.342,.525],[1.054,.06*s,.053,.402,.473],
  [1.195,.032*s,.136,.431,.449],[1.306,.012*s,.15,.408,.422],
  [1.409,0,.169,.368,.378],[1.56,-.018*s,.179,.308,.319],
  [1.71,-.039*s,.23,.23,.263]
 ],n)
 for(let b of [-1,1]){
  const x=.28*b,inside=b===-s
  const g=f.at(x,0,.417)
  const lifted=inside&&s>0
  const h=lifted?.132:0
  carve(g,[
   [.051+h,.067*b,.091,.127,.156],[.137+h,.064*b,.089,.131,.147],
   [.249+h,.045*b,.054,.102,.116],[.407+h,.04*b,.034,.128,.127],
   [.605,.052*b,.012,.153,.139],[.738,.052*b,0,.166,.154],
   [.895,.038*b,-.017,.193,.194],[1.023,.012*b,-.033,.173,.205],
   [1.128,-.022*b,-.064,.153,.2],[1.23,-.03*b,-.086,.107,.133]],
   f.hi?10:6,ash)
  oval(g,.066*b,h+.081,.144,.147,.093,.186,calcite,8)
  if(lifted)curl(g.at(.038*b,-.002,.162))
  if(f.hi){
   for(let k=-1;k<3;k++)oval(g,.056*b+k*.064-.029,h+.068,.267-.02*k*k,.039,.055,.064,pale,7)
   stroke(g,[[.083*b,.327+h,.101],[.162*b,.451,.095],[.183*b,.704,.061],[.158*b,.764,.095]],calcite,.021,.044)
   for(let i=0;i<3;i++){
    const y=.749+.045*i
    stroke(g,[[.134*b,y-.046,.057],[.08*b,y,.131],[0,y-.036,.164],[-.077*b,y+.013,.102]],pale,.015,.019)
   }
  }
  oval(f,b*.344,.411,-.32,.177,.367,.333,calcite,9,1,.098)
  oval(f,b*.322,.133,-.129,.158,.131,.249,ash,8)
  if(f.hi){
   const o=f.at(.424*b,.397,-.356,-b*PI/2)
   scroll(o,.029*b,.064,.075,.197,ash,.034,.159,b,1.035,17,1.195)
   scroll(o,.217*b,-.173,.013,.152,pale,.031,.487,b,1.157,14,1.01)
   for(let i=0;i<5;i++){
    const y=.629+i*.103,z=-.226+i*.104
    stroke(f,[[.213*b,y+.054,z-.324],[.321*b,y+.094,z-.175],[.369*b,y+.061,z-.089],[.399*b,y-.029,z]],ash,.033,.012)
   }
  }
 }
 if(s<0)cub(f)
 else oval(f,-.259,.314,.292,.208,.343,.222,ash,8)
 // Broad, incised band and bells below the chin.
 let prev
 for(let i=0;i<=n;i++){
  const a=i*2*PI/n,z=.142+.437*cos(a),x=.423*sin(a),y=1.153-.119*cos(a)
  const q=[x,y,z]
  if(prev)f.beam(prev,q,.051,ash,5)
  if(f.hi&&i%2===0&&cos(a)>.2)oval(f,x,y-.092,z,.065,.103,.065,pale,7)
  prev=q
 }
 const neck=f.at(-.096*s,-.052,.154,s*1.881)
 if(f.m.bend)f.m.bend(neck,[0,1.56,0],.468,()=>twisted(neck,s))
 else twisted(neck,s)
 if(!f.hi)return
 // Back view in route-085: the curled tail continues in ripples up the spine.
 const rear=f.at(0,0,0,PI)
 scroll(rear,.174,.196,.792,.174,calcite,.043,.612,1,1.245,17,.913)
 stroke(rear,[[-.22,.547,.664],[-.129,.446,.738],[-.089,.307,.827],[.015,.258,.805],[.187,.362,.781]],calcite,.055,.08,6)
 for(let i=0;i<6;i++){
  let z=.541-.133*i,y=.693+.112*i
  for(let b of [-1,1])stroke(rear,[[.299*b,y+.069,z-.194],[.22*b,y+.061,z-.067],[.079*b,y,z+.048],[0,y-.058,z+.088]],ash,.021,.035,5)
 }
}
function screen(g,w,n){
 const pitch=w/n
 for(let i=0;i<n;i++){
  const x=-w*.5+i*pitch,a=g.at(x+pitch*.5,0,0)
  a.box(0,.068,0,pitch+.012,.115,.123,0x626975)
  a.box(0,.299,0,pitch-.091,.368,.047,0x93959a)
  a.box(0,.556,0,pitch,.071,.076,0x686e77)
  if(g.hi){
   a.box(0,.127,.024,pitch-.091,.053,.069,0x6b6e76)
   a.box(0,.459,.026,pitch-.091,.055,.061,0x757b86)
   for(let k of [-1,1])a.box(k*(pitch*.5-.054),.292,.022,.037,.374,.053,0x737985)
  }
 }
 for(let i=0;i<n;i++){
  const x=-w*.5+pitch*i,k=g.at(x,0,0)
  k.box(0,.309,0,.122,.638,.126,0x6c737f)
  if(g.hi){
   k.box(0,.634,0,.116,.043,.115,0x8c95a0)
   k.pole(0,0,.641,.812,.049,0x78838e,8,1,.037)
   for(let j=0;j<4;j++)k.pole(0,0,.637+j*.041,.662+j*.041,.061-j*.004,0x818998,8)
  }
 }
}
export function guardian(f,s){
 f.set(6,63)
 plinth(f,1.163,1.936,-.142,.109,0x8d877b,.06)
 plinth(f,1.071,1.792,.098,.713,0x938b80,.042)
 taper(f,.703,.827,1.09,1.853,1.113,1.885,ash)
 plinth(f,1.067,1.839,.818,1.047,0xaaa399,.061)
 if(f.hi){
  f.box(0,.103,0,1.962,.128,3.014,0x45473b)
  for(let i=0;i<38;i++){
   let b=f.at(0,0,0,i*.375+.019*i*i),z=.76+rand(i+3)*.137
   if(Math.abs(b.c)<.71)b.box(0,.211,z,.127,.191,.203,[0x51663a,0x6b773e,0x7a8837][i%3],.156*i)
  }
 }
 const figure=f.at(0,1.035,0)
 if(f.hi)sculpt(figure,.0136,[-.906,-.14,-1.087],[1.812,2.37,2.235],g=>{statue(g,s);tooling(g,s)},calcite)
 else statue(figure,s)
 for(let j of [-1,1]){
  screen(f.at(0,0,1.57*j,j<0?PI:0),2.084,2)
  screen(f.at(j*1.042,0,0,-j*PI/2),3.14,3)
 }
}
