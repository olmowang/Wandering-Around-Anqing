// Overall proportions checked against both street elevations. Seen from Jianshe Road.
import {PI,cos,sin,H,tint,rand,step} from '../architecture.mjs'
import {plinth,taper,oval,scroll,stroke,panelSculpt} from '../ornaments.mjs'
const x=-1936.8754,z=2636.4831,a=-1.19233648,y=H(x,z)+.128
const stone=0xccc6b9,cap=0xd9d4ca,recess=0x867f73,patina=0xb0a99b
const pos=(u,h,v)=>[x+u*cos(a)-v*sin(a),y+h,z+u*sin(a)+v*cos(a)].map(i=>+i.toFixed(3))
function base(f,top){
 plinth(f,.567,2.34,-.279,.23,0x99968f,.028)
 taper(f,.23,.279,.568,2.34,.527,2.308,stone)
 plinth(f,.521,2.302,.278,.308,0xaca99f,.025)
 plinth(f,.385,.438,.307,top,stone,.023,1)
 if(!f.med)return
 for(let s of [-1,1]){
  const g=f.at(0,0,0,s===1?0:PI)
  // Side profile of the two carved drumstones let into the base of each post.
  const k=g.at(.157,0,0,PI*.5)
  const side=[[.201,.306],[1.058,.306],[1.056,.388],[.915,.43],[.952,.61],[.918,.789],[.823,.934],[.752,1.123],[.665,1.199],[.548,1.246],[.508,1.342],[.549,1.472],[.521,1.662],[.422,1.884],[.351,2.105],[.206,2.194]]
  panelSculpt(k,side,0,.314,0xaaa9a5,0x919090)
  g.box(0,.386,.715,.358,.095,.74,stone)
  g.box(0,top-1.404,.272,.117,.298,.115,patina)
  if(!f.hi)continue
  for(let d of [1,-1]){
   const u=g.at(.157*d,0,0,-d*PI*.5)
   const X=-d
   oval(u,X*.605,.797,.001,.339,.37,.036,cap,8)
   scroll(u,X*.612,.798,.037,.29,patina,.022,1.409,X,1.157,12,1.07)
   stroke(u,[[X*.637,1.082,.037],[X*.45,1.285,.016],[X*.413,1.554,.022],[X*.346,1.924,.017],[X*.251,2.025,.024]],stone,.026,.016)
  }
  for(let j=0;j<4;j++)g.box(0,1.488+j*.148,.501-.039*j,.354,.048,.08,j%2===1?cap:patina)
 }
}
function roof(f,w,h,top){
 const half=w/2,d=top?.849:.757
 let c=top?0xadaeac:0xaaa9a6
 // A thin pair of sloping ledges and an integral, rectangular stone ridge.
 f.box(0,h-.125,0,w-.44,.14,d*1.616,patina)
 f.box(0,h+.137,0,w-.96,.399,d*.636,c)
 f.box(0,h+.343,0,w-.919,.078,d*.717,cap)
 for(const s of [-1,1]){
  const g=f.at(0,h,0,s===1?0:PI)
  const curve=side=>[[-half,.149],[-half+.111,.092],[-half+.29,.045],[-half+.6,.02],[half-.6,.02],[half-.29,.045],[half-.111,.092],[half,.149]].map(([u,Y])=>[u,Y+(1-side)*.26,d*side])
  const front=curve(1),back=curve(.218)
  for(let i=0;i<front.length-1;i++){
   const j=i+1,p=front[i],q=front[j]
   const lower=pt=>[pt[0],pt[1]-.159,pt[2]-.031]
   g.face([p,q,back[j],back[i]],cap)
   g.face([lower(p),lower(q),q,p],i%3?c:0xbab9b3)
   g.face([lower(p),lower(q),lower(back[j]),lower(back[i])],patina)
   if(i===0||j===front.length-1){const k=i===0?i:j;g.face([lower(front[k]),front[k],back[k],lower(back[k])],stone)}
   if(f.hi){
    const n=Math.max(1,Math.round((q[0]-p[0])/.141))
    for(let a=0;a<n;a++){
     const t=(a+.5)/n,u=p[0]*(1-t)+q[0]*t,y=p[1]*(1-t)+q[1]*t
     g.beam([u,y-.057,d-.032],[u,y-.061,d+.016],.042,a%3?stone:cap,6,1,.047,true)
    }
   }
   if(f.med)g.bar([p[0],p[1]-.021,d+.009],[q[0],q[1]-.021,d+.009],.033,.042,cap)
  }
  if(f.med){
   const r=g.at(half-.52,.244,0)
   panelSculpt(r,[[-.108,.062],[.084,.018],[.278,.149],[.2,.189],[.165,.318],[.235,.444],[.138,.433],[.054,.378],[-.051,.431],[-.111,.424],[-.021,.318],[-.032,.189],[-.121,.133]],-.151,.302,stone)
   if(f.hi)for(let k of [1,-1]){
    let b=r.at(0,0,0,k===1?0:PI)
    scroll(b,k*.072,.197,.151,.124,cap,.028,-.4,k,1.16,10,.866)
   }
   const n=Math.floor((w-.676)/.51)
   for(let j=0;j<n;j++){
    let X=(w-.676)*((j+.5)/n-.5)
    g.box(X,-.266,.335,.128,.304,.603,0x696869)
    g.box(X,-.231,.597,.166,.09,.204,stone)
    if(f.hi){
     g.box(X,-.231,.701,.086,.051,.011,patina)
     g.box(X,-.288,.557,.088,.041,.186,cap)
     g.box(X,-.348,.452,.127,.101,.173,0x898784)
     g.box(X,-.433,.319,.264,.105,.231,0x757370)
     if(j<n-1)g.box(X+.25,-.26,.341,.456,.058,.101,recess)
    }
   }
  }
 }
}
// Relative silhouettes from the 2018 side-span detail and the newer
// frontal view. Bridge the two relief faces with cut-through stone webs.
function openwork(f,w,y,h,main,lower){
 const k=f.at(0,y,0),n=main?7:4,R=w/n
 if(!f.med){k.box(0,0,0,w,h,.292,0xbdb6aa);return}
 k.box(0,.47*h,0,w+.019,.049,.351,stone)
 k.box(0,-.475*h,0,w+.021,.052,.358,patina)
 const half=w/2
 for(let i=0;i<n;i++){
  const u=R*(i+.5)-half,s=i%2?1:-1
  const band=k.at(u,(rand(i*917+y*8)-.5)*.033,0)
  const S=(pts,z,r,c)=>panelSculpt(band,pts.map(([x,y])=>[x*R*s,y*h]),z,r,c,tint(c,.83))
  S([[-.51,-.3],[-.49,-.016],[-.31,.082],[-.142,.386],[.171,.435],[.23,.281],[.411,.211],[.51,.223],[.505,.041],[.211,.007],[.087,-.33],[-.114,-.424],[-.22,-.29],[-.11,-.084],[-.211,.011],[-.364,-.226]],-.102,.204,0xb9b2a5)
  S([[-.512,.388],[-.349,.475],[-.259,.348],[-.395,.088],[-.516,.14]],-.127,.254,stone)
  S([[.123,-.36],[.385,-.271],[.498,-.079],[.529,-.143],[.534,-.448],[.11,-.451]],-.119,.238,stone)
  if(!k.hi)continue
  for(const a of [1,-1]){
   const q=k.at(u,0,.098*a,a===1?0:PI),d=s*a
   const swing=rand(711*i+y*200),lift=.61+swing*.63
   const z=(x,y,v)=>[x*R*d,y*h*lift,v+.016*swing]
   const C=tint(cap,.913+.123*rand(233+i+h))
   stroke(q,[z(-.559,-.267,.022),z(-.332,-.094,.047),z(-.224,.254,.056),z(.013,.311,.085),z(.189,.111,.063),z(.295,-.027,.063),z(.498,.139,.031)],C,.031,.019,4)
   stroke(q,[z(-.49,.372,.019),z(-.201,.326,.05),z(.098,-.279,.115),z(.217,-.251,.064),z(.369,-.347,.044),z(.42,-.394,.026)],stone,.021,.032)
   scroll(q,-.143*R*d,-h*.121,.063,h*.193,C,.024,1.62,-d,1.11,9,.93)
   scroll(q,.331*R*d,h*.18,.035,h*.163,tint(C,.939),.023,2.388,-d,.967,7,.927)
   const strand=q.at((.107-swing*.111)*d,.02,.015)
   oval(strand,.081*d,.069,.046,.054+swing*.061,.036+.025*swing,.063,stone,6)
   const n=7+Math.floor(3*swing)
   scroll(strand,(swing*.53-.22)*R*d,-.019*h,.086,h*(.15+swing*.046),stone,.025,2.51+swing,-d,1.23,n,.781)
   if(lower){
    const b=q.at(0,0,.024)
    oval(b,.046*d,.038,.08,.09,.061,.041,C,6,1,-.02)
    stroke(b,[z(-.202,.144,.082),z(-.185,.309,.085),z(-.376,.344,.013)],cap,.028,.009)
   }
  }
 }
 // One projecting figure at the centre of either narrow opening, with
 // the surrounding scrolls partly detached from the back relief.
 if(!main&&lower&&k.hi)for(const a of [1,-1]){
  const q=k.at(0,0,.152*a,a===1?0:PI)
  const face=0xdad4c7
  stroke(q,[[.219,.123,.031],[.116,.111,.092],[.037,.052,.137],[-.032,-.094,.134],[-.096,-.112,.108]],face,.082,.064,7)
  oval(q,-.164,-.002,.103,.091,.119,.087,face,8,1,.026)
  oval(q,-.102,-.051,.176,.078,.043,.052,cap,7)
  oval(q,-.14,.033,.195,.016,.022,.01,0x7a7165,6)
  stroke(q,[[-.156,.018,.147],[-.244,.157,.133],[-.282,.122,.102],[-.298,.044,.114]],stone,.039,.011,5)
  stroke(q,[[.159,.063,.106],[.235,.092,.114],[.327,.004,.139],[.31,-.042,.124],[.257,-.019,.11]],cap,.051,.022)
  scroll(q,.324,-.037,.072,.139,stone,.037,2.68,1,1.25,11)
  stroke(q,[[.102,.074,.152],[.109,-.093,.174],[.055,-.134,.201],[.064,-.19,.182]],face,.046,.02)
 }
}
function build(f){
 f.set(15,63)
 for(const s of [-1,1]){
  const g=f.at(0,0,0,s===1?0:PI)
  base(g.at(3.245,0,0),4.343)
  base(g.at(1.515,0,0),5.485)
  const wing=g.at(2.38,0,0)
  openwork(wing,1.404,2.707,.487,false,true)
  wing.box(0,3.096,0,1.381,.297,.264,0xb5aea0)
  openwork(wing,1.403,3.428,.367,false,false)
  wing.box(0,3.908,0,1.661,.123,.352,0x9b9a95)
  if(f.med){
   wing.box(-.006,3.743,0,1.462,.232,.289,0x99968d)
   wing.box(-.342,4.652,0,.606,.091,.331,0x898782)
  }
  roof(g.at(3.164,0,0),1.722,4.394,false)
  roof(g.at(2.146,0,0),1.878,5.409,false)
  wing.box(-.389,4.814,0,.724,.125,.36,stone)
  if(f.med){
   for(let j of [-1,1]){
    let k=g.at(0,0,0,j===1?0:PI)
    const bracket=(u,y,sign,r)=>{
     const b=k.at(u*j,y,0)
     panelSculpt(b,[[0,0],[0,-r],[-.131,-r+.044],[-r*.527,-r+.155],[-r*.664,-r*.366],[-r,-.082],[-r,0]].map(([u,v])=>[u*sign*j,v]),-.002,.14,stone,patina)
     if(f.hi)scroll(b,-sign*j*.154,-.131,.145,.11,cap,.028,1.58,sign*j,1.147,10)
    }
    bracket(1.34,2.957,1,.445)
    bracket(1.684,2.433,-1,.344)
    bracket(3.075,2.432,1,.338)
    let k2=k.at(j*1.99,4.464,0)
    scroll(k2,0,.021,.034,.296,stone,.065,5.333,j,1.318,f.hi?15:8,.99)
   }
   wing.box(-.052,4.281,0,.139,1.036,.347,stone)
  }
 }
 openwork(f,2.702,3.21,.518,true,true)
 f.box(0,3.716,0,2.689,.508,.293,0xbfb6a7)
 openwork(f,2.694,4.151,.373,true,false)
 f.box(0,4.432,0,2.716,.172,.376,stone)
 f.box(0,4.587,0,2.901,.123,.532,cap)
 f.box(0,4.766,0,2.43,.264,.289,patina)
 f.box(0,5.11,0,2.61,.573,.284,0xd6d3c9)
 f.box(0,5.471,0,2.823,.174,.423,stone)
 f.box(0,5.599,0,2.869,.075,.516,cap)
 f.box(0,5.767,0,2.897,.233,.365,patina)
 f.box(0,5.99,0,.928,.412,.426,0x817c71)
 if(f.hi)for(let s of [1,-1]){
  const g=f.at(0,5.966,0,s===1?0:PI)
  for(let v of [-1,1]){
   g.box(0,.275*v,.221,.889,.047,.068,0x8f8a7f)
   g.box(.429*v,0,.221,.047,.592,.064,0x98907f)
  }
  for(let j=-1;j<=1;j++)g.box(j*.189,.024,.225,.112,.168,.014,0x756c60)
 }
 if(f.med)for(let t of [-1,1])f.box(t*.632,5.981,0,.135,.409,.392,0x898683)
 roof(f,4.026,6.421,true)
 f.text('古柱史',0,5.118,.16,2.035,.367,0x385f53,0,{rtl:true,faded:.246})
 if(!f.med)return
 for(let s of [-1,1]){
  const g=f.at(0,0,0,s===1?0:PI)
  for(let k of [-1,1]){
   g.box(k*1.265,5.11,.156,.055,.575,.049,cap)
   g.box(0,5.112+k*.277,.16,2.49,.045,.06,cap)
   g.box(0,3.72+k*.225,.158,2.708,.044,.042,stone)
  }
  if(f.hi){
   for(let j=-13;j<=13;j++)g.box(j*.095,4.449,.217,.047,.123,.109,cap)
   for(let j=-3;j<=3;j++)g.box(j*.352,4.729,.173,.15,.185,.098,stone)
  }
 }
}
export default [{id:'qianpailou',title:'钱牌楼石牌坊',area:'建设路',category:'街巷',keywords:'古柱史 钱牌楼街 牌坊 建设路',origin:[x,y,z],a,focus:pos(0,3.59,0),pose:[...pos(2,2.12,12.7),...pos(0,3.52,0),46],range:7.94,priority:1,near:75,medium:296,maxDistance:536,
 story:'从建设路看向钱牌楼街，石坊四柱三间，三层石檐向上收分。站到东侧还能辨出横额上褪色的「古柱史」三字。',dimensions:'四柱外宽约 7 米，含脊饰通高约 7 米',detail:'参考现存石坊的正背面照片和街口俯视影像。资料所列坊体高 4.43 米仅作横枋位置参考，总高及柱脚位置按影像估算。雕纹作简化浮雕。',build}]
