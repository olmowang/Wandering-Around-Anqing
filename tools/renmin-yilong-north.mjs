// First east-side tower visible behind the Renmin East Road frontage;
// not a storefront, entrance, claimed building number, or phase extension.
import {max,min,polyArea,tint} from './architecture.mjs'
const wall=0xc8c5b9, pier=0xd7d4c8, roof=0xc0c4bf, apron=0x9b9f97
const shadow=0x4b5457, rails=0x6a7679, blueGlass=0x455b65
const slitWall=0x707674, belt=0xa4a89e, lightStone=0xcecbbe
const rect=(w,d)=>[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]]
export function renminYilongNorth({f,h,base,lv,rings,w,d}){
 const q=rings[0].map(v=>f.inv(...v)), p=polyArea(q)<0?q:[...q].reverse()
 const g=max(0,base), plinth=g+2.43, upper=h-3.42
 const steps=max(1,lv-1), rise=(upper-plinth)/steps
 f.prism(p,base,plinth,apron,roof)
 const inner=rect(w,d-1.32)
 f.prism(inner,plinth,upper,wall,roof)
 // Pale returns and two visibly stepped roof crowns.
 f.block(-w*.185,0,w*.32,d*.96,upper-.02,h,pier,roof)
 f.block(w*.225,0,w*.42,d*.84,upper-.02,h-1.24,lightStone,roof)
 for(const s of [-1,1]){
  const e=f.at(0,0,s*d*.5,s<0?Math.PI:0)
  const order=[[-.40,.145,false],[-.195,.169,true],[.016,.116,false],[.213,.148,false],[.399,.145,true]]
  for(const [m,v,bal] of order){
   const x=m*w, width=v*w
   e.box(x,(plinth+upper)*.5,-.62,width,upper-plinth,.12,slitWall)
   for(let k=0;k<steps;k++){
    const y=plinth+(k+.55)*rise
    const glass=width*(bal?.85:.58)
    e.panel(x,y,-.49,glass,rise*.59,tint(blueGlass,.96+.045*((k+(bal?2:0))%4)))
    e.panel(x,y+rise*.13,-.405,glass,.065,slitWall)
    for(const side of [-1,1])e.panel(x+side*glass*.18,y,-.414,.072,rise*.59,rails)
    if(bal){
     e.box(x,y-rise*.32,-.32,width+.025,.14,.65,belt)
     e.panel(x,y-rise*.23,.025,width+.01,.42,rails)
     e.box(x,y-rise*.154,.06,width,.059,.085,shadow)
    }else e.box(x,y-rise*.30,-.39,glass+.10,.11,.34,belt)
    if(k%5===4)e.box(x,y+rise*.316,-.14,width+.07,.16,.37,pier)
   }
  }
  for(const u of [-.485,-.293,-.095,.115,.315,.485]){
   e.box(u*w,(plinth+upper)*.5,-.24,.54,upper-plinth,.83,pier)
  }
  e.box(0,upper-.24,-.11,w-.08,.45,.52,pier)
 }
 // The light gables stay predominantly solid, with sparse narrow service
 // glazing rather than extending the two main elevations all around.
 for(const s of [-1,1]){
  const e=f.at(s*w*.5,0,0,s<0?-Math.PI*.5:Math.PI*.5)
  for(let k=0;k<steps;k++){
   const y=plinth+(k+.54)*rise
   e.panel(0,y+rise*.44,.045,d-.25,.069,tint(wall,.94))
   if(s>0&&k%2===0)e.panel(d*.31,y,.09,min(1.10,d*.1),rise*.442,blueGlass)
  }
  e.panel(-d*.15,(plinth+upper)*.50,.074,.055,upper-plinth,0xbcbab1)
 }
}
