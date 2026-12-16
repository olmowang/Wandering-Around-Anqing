import {PI,step,rect,tint,abs} from './architecture.mjs'
import {plinth,taper} from './ornaments.mjs'
import {glass,pointed,lancet,belfry,ribs} from './lancet.mjs'
const stone=0xb0a99d,pale=0xdad3c6,grey=0x928d86,brick=0x88847f,edge=0x766f67
export function pinnacle(f,b,y,w=.544){
 f.set(15,53)
 taper(f,b,y,w,w,.048,.048,0xc1bcb4,.014)
 f.box(0,b-.041,0,w+.051,.085,w+.051,pale)
}
function steeple(f,c){
 const h=c?1:.915
 f.set(15,53)
 f.box(0,.41*h,0,.34,.82*h,.34,0xb6afa4)
 f.box(0,.779*h,0,.502,.12,.502,0xd1cabb)
 if(f.med){
  taper(f,.596*h,.723*h,.365,.365,.495,.495,stone,.025)
  f.box(0,.894*h,0,.526,.095,.526,0xdcd5c9)
 }
 taper(f,.933*h,2.126*h,.374,.374,.014,.014,0xbeb9af,.005)
}
function entry(p){
 p.set()
 const w=2.073,b=.118,h=5.247,sp=3.477
 lancet(p,w,b,sp,h,.023,0x2b2423)
 if(!p.med)return
 const plank=0x74422a
 pointed(p,w,b,sp,h,.023,.079,.295,0x5b5249,0x36312d,.093)
 pointed(p,w+.137,b,sp,h+.091,.021,.17,.323,0xaba497,0x756759,.238)
 pointed(p,w+.476,b+.267,sp,h+.325,.026,.094,.406,0x776f62,0x49443e,.164)
 pointed(p,w+.65,sp-.127,sp,h+.458,.026,.088,.426,0xb2aa9d,0x867e74,.149)
 p.box(0,3.411,.101,w,.149,.137,0x70442c)
 lancet(p,w-.161,sp,sp+.048,h-.177,.058,0x5d5648,5)
 for(let s of [-1,1]){
  const g=p.at(.496*s,0,0)
  g.box(0,1.744,.067,.954,3.214,.074,plank)
  if(p.hi){
   for(let [Y,H] of [[.692,.772],[2.141,1.924]]){
    g.box(0,Y,.127,.764,H,.069,0x492a1e)
    g.box(0,Y,.172,.647,H-.141,.046,0x805135)
    g.box(0,Y,.204,.551,H-.229,.038,0x6e4029)
   }
   g.box(-.333*s,1.398,.261,.069,.404,.083,0xb18c42)
   g.box(0,1.217,.187,.874,.12,.146,0x653621)
   g.box(s*.938,sp-.176,.281,.376,.095,.342,stone)
   for(let a of [.158,.411,.702]){
    p.beam([s*a,sp,.116],[s*a,h-.222-1.04*a,.116],.032,0x503629,5)
   }
  }
 }
 p.box(0,4.223,.118,.096,1.641,.073,0x54382c)
 p.block(0,.481,2.213,1.015,-.63,b,stone,0xe5ddd2)
 for(let i=1;i<=3;i++)p.block(0,.963+i*.313,2.419,.336,-.58,b-i*.123,grey,0xc2baae)
}
function bells(p,side){
 const east=side===0
 east?entry(p):glass(p,1.963,2.179,4.147,5.459)
 belfry(p)
 p.set(7,46)
 p.box(0,9.79,.059,2.632,5.563,.118,0x918c84,0,10)
 if(!p.med)return
 p.set(15,61)
 for(let y of [6.997,12.527,19.588]){
  p.box(0,y,.126,2.793,.102,.252,0xaca597)
  p.box(0,y+.071,.185,2.934,.065,.149,pale)
  if(p.hi)for(let i=-4;i<=4;i++)p.box(.308*i,y-.134,.107,.157,.189,.246,0x797266)
 }
 if(east){
  p.box(0,8.232,.161,1.672,1.011,.125,0xbeb9b0)
  p.box(0,8.232,.233,1.502,.844,.047,0x8f8d88)
  p.box(0,8.232,.271,1.447,.769,.048,0xd3cec4)
  p.text('聖救主堂',0,8.227,.301,1.321,.345,0x474444,0,{rtl:true,faded:.322})
 }
}
function pier(f){
 // Towers narrow in three stages with pale stepped caps.
 for(let [b,H,w,d,x] of [[-.21,6.71,.821,.821,.129],[6.71,12.48,.71,.71,.071],[12.48,17.18,.594,.594,.024],[17.18,19.561,.472,.472,-.026]]){
  let g=f.at(x,0,x)
  g.set(7,46)
  g.block(0,0,w,d,b,H-.011,brick,grey,0,10)
  if(!f.med)continue
  g.set(15,52)
  if(H<19){
   taper(g,H-.044,H+.328,w+.054,d+.054,w-.179,d-.179,pale,.023)
   if(g.hi)g.box(0,H-.096,0,w+.032,.079,d+.032,0xc0b9b0)
  }
 }
}
export function bellTower(f){
 f.set(7,46)
 f.block(0,0,4.199,4.184,-.84,19.668,0x8f8c88,0xb4aca1,0,10)
 f.set(15,53)
 f.box(0,19.61,0,4.566,.191,4.566,0xc6bfb5)
 f.box(0,19.736,0,4.613,.081,4.613,0xeee8df)
 f.box(0,19.781,0,3.856,.058,3.856,0xb6aa93)
 f.block(0,0,4.512,4.568,-.924,.068,edge,0xaca498)
 for(let i=0;i<4;i++){
  let p=f.at(0,0,0,-i*PI*.5)
  let z=i%2===0?2.092:2.0995
  let wall=p.at(0,0,z)
  if(i!==2)bells(wall,i)
  else belfry(wall)
  if(i===1||i===2)wall.box(0,.587,.096,4.32,.195,.192,0xb1a99b)
  pier(p.at(1.83,0,1.83))
  p.set(7,46)
  p.box(0,20.005,2.063,4.282,.637,.318,grey,0,10)
  for(let s of [-1,0,1]){
   const t=p.at(s*1.968,0,2.063)
   const w=s===0?1.139:.842
   t.set(7,46)
   t.box(0,20.536,0,w,.614,.33,0x938f88,0,10)
   if(f.med){
    t.set(15,53)
    t.box(0,20.86,0,w+.037,.061,.398,0xd3ccc2)
    if(s!==0)t.box(-s*.875,20.364,0,.959,.081,.382,0xa39c90)
   }
   if(s<=0)steeple(p.at(s*2.048,20.86,2.048),s<0)
  }
 }
}
