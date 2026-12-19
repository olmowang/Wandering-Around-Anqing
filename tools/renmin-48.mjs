// People’s Road 48. The south and west exteriors are photo-backed.
// The north and east elevations are deliberately quiet, conservative returns.
import {PI,max,min,round,tint,rand} from './architecture.mjs'
import {ac,sash,windows} from './street-walls.mjs'

const copper=0x703e2c,amber=0xbe884d,dark=0x49372f,metal=0xa29e96
// The front row of columns sits in the existing opening between the
// low shop and the tall western stair bay. Do not close the drive below.
export function parkGate({f,w,d,h,base}){
 const lintel=h-.68,low=lintel-1.163
 const q=f.at(0,0,d/2)
 for(const side of [-1,1])for(const depth of [-.414,-d*.81]){
  const x=side*(w*.5-.462)
  q.pole(x,depth,base,low+.15,.309,0x563427,16)
  q.pole(x,depth,.002,.221,.396,0x764332,16)
  for(const y of [1.01,3.817]){
   q.pole(x,depth,y-.097,y+.088,.329,0x392f2b,14)
   for(let j=0;j<14;j++){
    const a=PI*j/7,u=.337*Math.cos(a),v=.337*Math.sin(a)
    q.box(x+u,y,depth+v,.041,.058,.041,metal)
   }
  }
 }
 q.block(0,-d*.504,w,d-.244,low,lintel-.079,0x594037,0x857064)
 q.box(0,low-.041,-d*.491,w-.11,.112,d-.411,0x696158)
 for(let j=-4;j<=4;j++)q.box(j*.781,low-.115,-d*.508,.027,.053,d-.483,dark)
 for(let j=0;j<4;j++)q.box(0,low-.121,-.531-j*1.46,w-.182,.052,.038,dark)
 for(const k of [-1,1])for(const z of [-1.46,-4.02])q.pole(k*2.208,z,low-.183,low-.112,.133,0xffdeb0,10,7)
 // A shallow bow in the metal apron is visible in the two oblique views.
 const P=(i,y)=>[(i/14-.5)*w,y,.253*(2*i/14-1)**2]
 for(let i=0;i<14;i++){
  q.face([P(i,low),P(i+1,low),P(i+1,lintel),P(i,lintel)],0x643d31)
  for(const y of [low+.027,lintel-.023])q.bar(P(i,y),P(i+1,y),.093,.092,0xa9775d)
 }
 q.box(-2.682,lintel-.168,.262,1.173,1.015,.107,0xba3c32)
 q.text('48',-2.669,lintel-.141,.347,1.144,.827,0xfaf3df,0,{modern:true,bold:true})
 q.text('号',-1.813,lintel-.312,.332,.528,.556,0xece6de,0,{bold:true})
 q.text('电商文化园',-.051,lintel-.561,.298,2.866,.571,0xf4e9d3,0,{edge:true})
 q.text('48E-commerce Park',2.537,lintel-.671,.301,1.906,.224,0xe9decd,0,{modern:true})
 // The retracted leaves allow sight of the paving beyond the column bases.
 for(const k of [-1,1]){
  const gate=q.at(k*(w*.5-.921),0,-d*.771)
  for(let j=0;j<=6;j++)gate.box(j*.086*k,.829,0,.045,1.584,.386,0x494741)
  for(const y of [.211,1.367,1.581])gate.box(.245*k,y,0,.561,.087,.42,0x746c61)
 }
}
function shops48(q,w,seed){
 const n=max(2,round(w/1.004)),step=(w-.251)/n
 q.box(0,1.544,.183,w-.164,2.945,.264,0x362f2a)
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*step
  q.panel(x,1.459,.338,step-.039,2.542,tint(0x444c42,.817+.211*rand(i+seed)),5)
  q.box(x-step/2,1.479,.399,.053,2.606,.083,0x866347)
  if(i%3===1)q.box(x,2.529,.414,.33,.113,.101,0xeab977,0,7)
 }
 for(const k of [-1,1])q.box(k*.11,1.26,.451,.038,.614,.052,0xcdab74)
 q.box(0,2.348,.418,w-.235,.073,.059,0x83593c)
 q.box(0,1.033,.441,w-.315,.039,.067,0xc29961)
 q.box(0,.133,.634,w-.142,.23,.845,0xa29888)
 q.box(0,.097,1.052,w-.194,.131,.439,0x817763)
 q.box(0,3.174,.584,w+.012,.758,1.21,seed%7===2?0x906337:copper)
 q.box(0,2.792,.744,w-.321,.048,.068,0xffdb96,0,7)
 if(seed%2===0)q.text(['茶 室','书 店','餐 厅','咖 啡','展 厅'][seed%5],0,3.217,1.222,min(2.5,w*.676),.413,0xffcd84,0,{modern:true})
}
function terrace(a,w,n){
 a.box(0,.25,0,w,.548,.433,0x846c54)
 for(let j=0;j<n;j++){
  const L=(j/n-.5)*w,R=L+w/n
  a.box(L,.962,0,.118,1.077,.119,amber)
  a.bar([L,.594,0],[R,1.361,0],.074,.103,amber)
  a.bar([L,1.361,.04],[R,.594,.04],.073,.099,0xb27a43)
  for(let i=0;i<5;i++)a.box(L+(i+.5)*w/(5*n),.289,.224,w/(5*n)-.028,.31,.067,tint(0x927c65,.76+.44*rand(i+j*47)))
 }
 a.box(w/2,.962,0,.119,1.077,.119,amber)
 for(const h of [.547,1.39])a.box(0,h,.011,w+.219,.12,.136,amber)
}
function roofLetters(f,w,h,d){
 const W=w*.66,frame=f.at(2.968,h,d/2-1.252)
 for(let i=-7;i<=7;i++){
  const x=W*i/14
  frame.box(x,1.182,0,.088,3.219,.081,metal)
  frame.bar([x,2.318,0],[x,-.071,-1.778],.064,.064,metal)
 }
 for(let y of [.313,1.318,2.367])frame.box(0,y,0,W+.224,.074,.064,0x898580)
 frame.box(-W*.419,1.704,.124,3.58,2.726,.103,0xb53e30)
 frame.text('48',-W*.419,1.677,.229,3.111,2.491,0xfff4df,0,{modern:true,bold:true})
 frame.text('号',-W*.263,1.539,.218,1.752,1.976,0x604e49,0,{bold:true,edge:true})
 const letters='电商文化园'
 for(let k=0;k<letters.length;k++)frame.text(letters[k],-3.823+k*3.87,1.648,.197,2.374,2.421,0xae3525,0,{edge:true,bold:true})
}


export function renmin48({f,w,d,h,base,wall,roof}){
 const brick=wall,coal=0x493935,rib=0x925c49,mortar=0xa67c68
 const trim=0xd3c8b8,glass=0x758688,shop=0x473e33,stone=0x827d69,yellow=0xedb328
 const floor0=3.45,cap=h-.42,storey=(cap-floor0)/4
 const L=w*.185,end=-w/2+L/2
 f.block(0,0,w-.18,d-.21,base,cap,brick,roof)
 f.block(0,0,w+.09,d+.14,cap-.12,cap+.25,rib,roof)
 // The stepped western vertical volume is much more than the “48” painted on it.
 f.block(end,0,L,d+.14,floor0,h+.74,rib,roof)
 f.block(end,0,L+.17,d+.31,h+.74,h+.91,tint(rib,1.06),roof)
 for(const dir of [-1,1]){
  const ff=f.at(0,0,0,dir===1?0:PI)
  const front=dir===1,sep=d/2
  const n=front?8:7
  const x0=front?-w/2+L+.9:-w/2+.9
  const run=front?w-L-1.8:w-1.8
  const pitch=run/n
  if(front){
   // Rust-coloured edge beam, open lower storefront bays, and a rough stone plinth.
   ff.box(0,floor0+.04,sep+.24,w+.12,.46,.69,0x75452d)
   ff.box(0,.32,sep+.05,w,.56,.28,stone)
   for(let j=0;j<n;j++){
    const x=x0+(j+.5)*pitch
    shops48(ff.at(x,0,sep),pitch-.156,j+6)
    ff.box(x-pitch/2+.15,1.73,sep+.11,.29,3.08,.32,stone)
    ff.panel(x,2.59,sep+.06,pitch-.73,.13,0x7b6d56,1)
    ff.panel(x,1.45,sep+.08,.09,2.22,0x554d3e,1)
   }
   shops48(ff.at(end,0,sep),L-.046,1)
   ff.box(end,1.816,sep+.211,.229,2.972,.744,0x8e8171)
   terrace(ff.at(end,0,sep+1.677),L-.653,5)
   terrace(ff.at(x0+pitch*.61,0,sep+1.677),pitch*1.07,3)
   for(let k of [-1,1])ff.pole(end+k*(L*.5-.397),sep+.722,.273,2.917,.183,0x998978,8)
  }else{
   ff.box(0,.36,sep-.02,w-.13,.61,.17,stone)
   for(const j of [-1,1])ff.panel(j*w*.20,1.6,sep+.012,min(w*.19,7),2.31,shop,1)
  }
  for(let i=0;i<4;i++)for(let j=0;j<n;j++){
   const x=x0+(j+.5)*pitch,y=floor0+(i+.48)*storey
   const width=min(pitch*.61,2.54),height=storey*.55
   const dark=tint(glass,1+([.08,-.07,-.11,.02][(2*i+j)%4]))
   // Dark shadow rim inside the deeply inset window, with pale aluminium division.
   ff.panel(x,y,sep-.018,width+.24,height+.25,coal,1)
   ff.panel(x,y,sep+.023,width,height,dark,1)
   ff.panel(x,y,sep+.082,.075,height,trim,1)
   ff.panel(x,y+.29*height,sep+.082,width,.076,trim,1)
   ff.box(x,y-height*.5-.07,sep+.035,width+.28,.12,.32,mortar)
   if(front){
    for(const n of [-1,1]){
     ff.box(x+n*(width/2+.028),y,sep+.052,.119,height+.282,.314,tint(mortar,.837))
     ff.panel(x+n*width*.289,y-.087,sep+.094,.051,height-.179,trim)
    }
    ff.box(x,y+height*.5+.103,sep+.042,width+.35,.187,.298,rib)
   }
   if(front&&(i+j)%4===1){
    ac(ff,x+width*.298,y-height*.5-.15,sep+.131,0xb8b197)
   }
  }
 }
 // Sandstone and red-brick sides. The west one faces the entrance passage.
 const side=f.at(0,0,0,PI/2)
 for(let j=0;j<4;j++){
  const y=floor0+(j+.55)*storey
  for(const x of [-d*.19,d*.19]){
   side.panel(x,y,w/2+.099,1.05,1.43,coal,1)
   side.panel(x,y,w/2+.122,.86,1.27,glass,1)
   side.panel(x,y,w/2+.172,.07,1.26,trim,1)
  }
 }
 const east=f.at(0,0,0,-PI/2)
 for(let j=0;j<4;j++)for(const x of [-d*.26,0,d*.26]){
  const y=floor0+(j+.52)*storey
  east.panel(x,y,w/2+.025,1.87,1.38,coal,1)
  east.panel(x,y,w/2+.064,1.7,1.24,glass,1)
 }
 side.text('48号',-d*.288,h-.437,w/2+.197,2.861,.963,0xffe6d2,0,{bold:true,edge:true})
 for(let i=0;i<4;i++)sash(side,-d*.319,floor0+(i+.53)*storey,w/2+.056,1.51,1.837,2,trim,glass,{flat:true})
 roofLetters(f,w,h,d)
 // Horizontal corner ribs and graphic grooves are geometry, not photo textures.
 for(let y=floor0+.41;y<h+.60;y+=.27){
  f.box(end,y,d/2+.095,L,.062,.08,tint(rib,(round(y*100)%3)?1.15:.87))
 }
 const paintZ=d/2+.25,px=t=>end+(t-.5)*L,py=t=>floor0+.21+t*(h-floor0-.08)
 function line(a,b){
  f.beam([px(a[0]),py(a[1]),paintZ],[px(b[0]),py(b[1]),paintZ],.086,yellow,6,1,.086,true)
 }
 line([.292,1.006],[.046,.655]);line([.431,1.006],[.431,.047]);line([.035,.558],[.981,.558])
 for(const [cy,r] of [[.403,.136],[.147,.126]]){
  const n=20
  for(let i=0;i<n;i++){
   const a=i*2*PI/n,b=(i+1)*2*PI/n
   line([.814+.176*Math.cos(a),cy+r*Math.sin(a)],[.814+.176*Math.cos(b),cy+r*Math.sin(b)])
  }
 }
 // The low roof feature is deliberately generic; shape and use are unverified.
 f.block(w*.19,-d*.18,max(4,w*.21),d*.28,cap+.25,h+1.35,0x8e8072,roof)
}
