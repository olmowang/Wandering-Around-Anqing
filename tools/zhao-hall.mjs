// South elevation, second hall. Origin is the centre of the entrance bay at the front pair of pillars.
import {PI,TAU,sin,cos,step,tint,rand,mix,rect,stairs,lattice} from './architecture.mjs'
import {plinth,taper,oval,stroke,scroll} from './ornaments.mjs'
import {roof} from './traditional.mjs'
import {boxLamp,lime} from './compound.mjs'
const teak=0x744639,rust=0xbc6e59,ebony=0x342827,ink=0x292631,gold=0xd4b16c,slate=0x494b4b
const tile=0x69676a,glass=0x364342,bronze=0x373639,brick=0x827f78
export function stand(f,h,wood=teak,r=.125){
 f.pole(0,0,.064,h,r,wood,f.hi?10:6,1,r*.921)
 if(f.med)f.lathe(0,0,[[0,r*1.33],[.047,r*1.52],[.08,r*1.365],[.125,r*1.213],[.205,r*1.41],[.256,r*1.41],[.301,r*1.207]],0xc3bca6,f.hi?10:6,1,true)
}
export function silk(f,x,y,z,c=0xe8a040,r=.181,h=.523,w=''){
 const lamp=f.at(x,y,z)
 lamp.pole(0,0,.442*h,h+.258,.009,teak,4)
 lamp.lathe(0,0,[[-.495*h,r*.638],[-.407*h,r*.94],[-.301*h,r],[.287*h,r],[.409*h,r*.933],[.506*h,r*.658]],c,f.hi?13:7,6,true)
 if(f.hi){
  for(let s of [-1,1])lamp.pole(0,0,h*.498*s-.021,h*.498*s+.021,r*.642,0x8b452a,11)
  for(let j=0;j<10;j++)lamp.pole(0,0,(j-4.56)*.063*h-.004,(j-4.56)*.063*h+.004,r+.002,tint(c,.882),13,6,r+.002,false)
  if(w)lamp.text(w,0,.006,r+.011,r*1.21,h*.65,0x281d19,0,{vertical:true})
 }
}
// Bent-lintel patterned Chinese lattice. Use front strips on a recessed glass sheet to avoid solid duplicate mullions.
function fret(g,w,h,pill,red){
 const a=w*.5,b=h*.5,r=.016,c=red?0xc2816a:0xb57763
 g.panel(0,0,0,w,h,glass,5)
 if(!g.med)return
 for(let k of [-1,1]){
  g.box(k*(a-.024),0,.025,.046,h,.074,c)
  g.box(0,k*(b-.018),.024,w,.043,.072,c)
 }
 if(!g.hi)return
 const strip=(u,v,U,V,t=.019,d=.041)=>{
  let len=Math.hypot(v-V,u-U),x=(v-V)*t*.5/len,y=(U-u)*t*.5/len
  g.face([[u-x,v-y,d],[u+x,v+y,d],[U+x,V+y,d],[U-x,V-y,d]],c)
 }
 for(let s of [-1,1]){
  let y=(b-.116)*s
  strip(-a,y,a,y,.021)
  for(let k of [-1,1]){
   let z=a*k
   strip(z*.64,y,z*.64,.17*s,.023)
   strip(z*.38,y-.042*s,z*.38,.097*s)
   strip(z*.64,.179*s,z*.411,.063*s)
   strip(z*.27,y,z*.656,y-.08*s)
   strip(z*.66,y-.214*s,z*.848,y-.214*s)
   strip(z*.86,y-.215*s,z*.86,y+.077*s)
   strip(z*.419,.095*s,z*.266,.094*s)
   strip(z*.266,.089*s,z*.266,0)
   strip(z*.91,-.092*s,z*.733,.026*s)
   strip(z*.693,.24*s,z*.89,.24*s)
  }
  strip(.149,y-.074*s,.149,y+.031*s)
  strip(-.149,y-.074*s,-.149,y+.031*s)
  strip(-.207,y-.153*s,.207,y-.153*s,.017)
  strip(0,.031*s,0,y-.247*s,.018)
  strip(-.087,y-.281*s,0,y-.196*s,.018)
  strip(.087,y-.281*s,0,y-.196*s,.018)
 }
 if(pill){
  g.beam([0,0,.041],[0,0,.068],.094,0xcc3423,12,1,.094,true)
  g.beam([0,0,.066],[0,0,.073],.081,0xdba13c,12,1,.081,true)
  g.beam([0,0,.071],[0,0,.077],.073,0xcd2a1c,12,1,.073,true)
  if(red){
   g.pole(0,.073,-.332,-.076,.012,0xd83821,5)
   g.pole(0,.073,-.334,-.169,.026,0xb52a1a,7,1,.015)
   g.pole(0,.073,.097,.36,.008,0xae261b,5)
   g.beam([0,0,.072],[0,0,.081],.031,0xf8af39,7,1,.044,true)
  }
 }
}
function leaf(f,x,s){
 let u=f.at(x,0,-1.31)
 let c=tint(rust,1+s*.061)
 u.box(0,.548,0,.614,.837,.069,c)
 if(f.hi){
  for(let k of [-1,1]){
   u.box(.288*k,.547,.047,.032,.805,.039,tint(c,.778))
   u.box(0,.522+k*.347,.051,.522,.033,.043,tint(c,.851))
   u.box(0,.517+k*.306,.045,.498,.011,.023,tint(c,1.293))
  }
  for(let k of [-1,1]){
   let w=u.at(k*.28,.877,.073)
   w.box(0,0,0,.039,.11,.019,0x47382a)
   w.pole(0,.027,-.041,.026,.008,gold,6)
  }
 }
 fret(u.at(0,1.753,.023),.613,1.607,true,Math.abs(x)<1.301)
}
function board(f,txt,y,z,w,h,rtl=false,c=ink){
 f.box(0,y,z,w,h,.115,c)
 if(!f.hi)return
 for(let k of [-1,1]){
  f.box(k*(w*.5-.061),y,z+.059,.013,h-.108,.016,0xac9160)
  f.box(0,y+k*(h*.5-.048),z+.058,w-.109,.009,.016,0xb49669)
 }
 f.text(txt,0,y,z+.073,w*.807,h*.687,gold,0,{rtl})
}
function bust(f){
 const g=f.at(0,0,-7.423)
 const c=0xdad5c5
 g.block(0,0,1.12,1.092,.006,.107,c)
 g.block(0,0,1.006,.931,.101,.165,c)
 g.block(0,0,.945,.902,.164,1.045,c)
 if(!f.hi)return
 g.text('赵朴初先生',0,.739,.463,.526,.084,0x493834)
 // The low bronze memorial is seen against a light calligraphy panel inside the hall.
 g.box(0,1.058,0,.926,.042,.701,0x42352b)
 g.lathe(0,0,[[1.081,.284],[1.189,.321],[1.337,.368],[1.44,.353],[1.511,.123],[1.571,.109]],bronze,10)
 oval(g,0,1.692,0,.169,.205,.171,bronze,10)
 g.bar([-.155,1.551,.127],[.034,1.093,.265],.053,.045,0x4c4846)
 g.bar([.15,1.538,.131],[.045,1.178,.266],.051,.042,0x4a4a48)
 g.box(0,1.691,.161,.128,.025,.042,0x232521)
}
function inside(f){
 // The two deep jambs, column bases, dark ceiling and light wall define the view through the opening.
 const d=8.2
 f.block(0,-d-.014,9.65,.298,-.125,4.194,ebony)
 f.panel(0,2.301,-d+.174,4.84,1.702,0xb19059)
 if(f.hi){
  for(let k=0;k<14;k++){
   let x=(k-6.5)*.309
   for(let j=0;j<8;j++){
    let w=f.at(x,2.879-j*.201,-d+.194)
    let a=rand(12*k+j*45)*.15
    if(j>=7&&k%4===0)continue
    for(let n of [-1,1]){
     w.panel(a*.22,n*.041,.024,.125-a*.443,.018,0x453126)
     w.panel(n*.029,a*.096,.029,.014,.071+a*.259,0x543523)
    }
   }
  }
  f.box(0,4.015,-4.391,9.976,.163,7.713,0x2f231d)
  for(let s of [-1,1]){
   let g=f.at(4.078*s,0,-4.557,s*PI*.5)
   g.box(0,1.812,0,7.05,4.175,.268,0x775140)
   for(let i=0;i<4;i++)lattice(g,(i-1.5)*1.631,1.599,.157,1.517,2.65,0x65412d,0x322e2a,2,false)
   for(let t of [-2.887,-5.783])stand(f.at(s*2.146,0,t),3.95)
  }
  boxLamp(f,0,3.235,-1.651,.814)
 }
 board(f,'四代翰林',2.739,-4.971,1.805,.534,true,0x232120)
 bust(f)
}
function lower(f,base,h,W,D){
 f.set(7,4)
 f.block(0,-D*.5,W,D,-.612,base,0x776f64,0xb1a99c,0,9)
 f.set()
 f.box(0,base-.055,-.102,W,.098,.286,0x958a7c)
}
export function memorial(f){
 const w=20.314,h=3.786,depth=9.994
 lower(f.at(0,0,.472),0,h,w,depth+.133)
 stairs(f.at(0,-.404,1.295),4.192,.404,.923,{n:3,side:0,c:0x89837f})
 if(f.hi)for(let j=0;j<3;j++){
  f.box(0,-.318+j*.134,1.295-j*.308,4.188,.045,.039,0x4d4d4b)
  f.box(0,-.269+j*.134,1.288-j*.308,4.197,.021,.072,0xb9b1a4)
 }
 // Aperture and threshold. Recessed timber plane set behind the two columns in the photograph.
 for(let k of [-1,1]){
  f.set(7,4)
  f.block(6.056*k,-1.416,8.058,.334,-.108,.982,brick,brick,0,10)
  f.set()
  let ps=[2.04,5.634,8.334,9.854]
  for(let n=0;n<ps.length;n++){
   const X=ps[n]*k
   let p=f.at(X,0,0)
   stand(p,h,teak,n===0?.116:.127)
   if(n<2&&f.med){
    const r=p.at(0,2.981,.047,Math.PI*.5)
    r.bar([0,0,0],[.641,.461,0],.148,.19,0x693425)
    r.bar([.411,.106,0],[.588,.425,0],.068,.071,0x81412f)
    if(f.hi){
     for(let s of [-1,1])scroll(r,.383,.182,.079*s,.114,0x8d4934,.023,1,s,1.13,9)
     for(let q=0;q<4;q++)r.box(.138+q*.093,.174+q*.037,.001,.08,.179,.126,tint(0x9a5140,1-q*.087))
    }
   }
   if(n===0){
    p.box(0,1.507,.117,.239,2.423,.074,ink)
    p.text(k===1?'春氣遂為詩人所覺':'夜坐能使畫理自深',0,1.521,.165,.183,2.337,0xc7b58d,0,{vertical:true,bold:false})
   }
  }
  f.box(2.018*k,1.687,-1.392,.183,3.374,.202,teak)
  for(let x of [.896,1.522])leaf(f,k*x,k)
  for(let i=0;i<12;i++)fret(f.at((2.374+i*.657)*k,1.79,-1.298),.662,1.681,i%3!==0,false)
  for(let j of [3.391,7.354])silk(f,k*j,2.466,.064)
  f.box(6.046*k,3.209,-1.395,8.072,1.188,.179,teak)
  f.box(6.046*k,2.823,-1.244,8.072,.182,.139,0x4b2f27)
  if(f.med){
   const R=f.at(k*6.993,0,-4.574)
   R.block(0,0,6.022,6.056,-.459,h+.491,0x342923)
  }
 }
 f.box(0,.087,-1.28,3.81,.182,.143,rust)
 f.box(0,3.12,-1.411,4.116,1.086,.237,teak)
 f.box(0,3.286,.036,w,.237,.214,0x492824)
 f.box(0,3.59,.638,w,.22,.196,0x482621)
 board(f,'赵朴初故居',2.977,-.396,2.461,.681,false,0x201e24)
 if(f.med){
  inside(f)
  for(let i=-18;i<=18;i++)f.box(i*.531,3.706,-.373,.092,.095,2.45,teak)
 }
 roof(f.at(0,h,-4.194),20.412,10.025,2.447,{tile,turn:.061,rib:.211,edge:0x443d39,ornament:.05,under:ebony,end:0xece5d6,crest:.149})
 f.set(7,4)
 f.block(0,-8.712,20.256,1.089,-.316,4.031,0x938978,0x7f7765,0,10)
 f.set()
}
