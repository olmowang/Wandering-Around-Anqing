// Health Road Primary School, Gangqing Road campus: only the three north
// facade masses directly facing Renmin East Road. No school routes are wired.
import {max,round,min,polyArea,tint} from './architecture.mjs'
const white=0xd7d7d0, concrete=0xa8ada8, metal=0x979b96, roof=0xbfc4c1
const ground=0x656e6c, rail=0x697772, window=0x485b62
const bronze=0xc9934a
const boxRing=(w,d,inset=0)=>[[-w*.5,-d*.5+inset],[-w*.5,d*.5],[w*.5,d*.5],[w*.5,-d*.5+inset]]

function glazing(e,x,y,z,w,h,sep=2,c=window){
 e.panel(x,y,z,w,h,c)
 const d=w/sep
 for(let k=1;k<sep;k++)e.panel(x-w*.5+k*d,y,z+.048,.075,h,tint(rail,.82))
 e.panel(x,y+h*.18,z+.052,w,.062,rail)
}

function classroom(f,p,base,g,h,w,d){
 const top=h-.25, step=(top-g)/4, rr=boxRing(w,d,1.05)
 // Recess the actual curtain wall behind solid pale expressed facade
 // mullions and slab edges; no empty rooms or walkable balcony meshes.
 f.prism(rr,base,top,white,roof)
 const e=f.at(0,0,-d*.5,Math.PI)
 const columns=5, dx=w/columns
 e.box(0,g+.16,.02,w,.32,.36,ground)
 e.box(0,h-.20,-.51,w,.40,1.05,white)
 for(let k=0;k<4;k++){
  const y=g+k*step
  e.box(0,y+.20,-.48,w,.42,1.10,k===0?ground:white)
  for(let j=0;j<columns;j++){
   const x=(j+.5-columns*.5)*dx, W=dx-.75
   // The dark perimeter return wraps the full glazed recess.
   e.box(x,y+step*.58,-1.043,W,step*.66,.048,ground)
   glazing(e,x,y+step*.59,-.997,W-.22,step*.55,3,tint(window,.97+(j%2)*.095))
   if(k>0){
    e.box(x,y+.68,-.18,W+.12,.13,.52,concrete)
    e.panel(x,y+.87,.11,W+.06,.55,rail)
    e.box(x,y+1.17,.13,W+.06,.083,.065,tint(rail,.88))
   }
  }
 }
 for(let j=0;j<=columns;j++){
  const x=(j-columns*.5)*dx+(j===0?.20:j===columns?-.20:0)
  e.box(x,(g+h)*.5,-.48,j===0||j===columns?.40:.68,h-g,1.08,white)
 }
 f.prism(p,top,h,white,roof)
 // Side walls repeat the visible thin classroom windows, without inventing
 // another entrance or the continuation of the campus teaching spine.
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  if(e.width>w*.8)continue
  for(let k=1;k<4;k++)glazing(e,0,g+(k+.55)*step,.065,min(e.width*.47,7.4),step*.24,4)
 }
}

function theatre(f,p,base,g,h,w,d){
 const e=f.at(0,0,-d*.5,Math.PI), plinth=g+3.10, top=h-.21
 f.prism(boxRing(w,d,1.02),base,plinth,ground,roof)
 f.prism(p,plinth,top,metal,roof)
 f.prism(p,top,h,concrete,roof)
 glazing(e,0,g+1.53,-.94,w*.80,2.28,8,tint(window,.94))
 const cols=11, cw=w*.86/cols, sp=.075, topBand=h-2.02
 e.panel(0,topBand+.85,.057,w*.87,.83,bronze)
 glazing(e,0,topBand,.071,w*.87,.88,12,0x577079)
 for(let k=0;k<cols;k++){
  const x=(k+.5-cols*.5)*cw
  for(let j=0;j<5;j++){
   const z0=plinth+.49+(topBand-plinth-.86)*(j+.5)/5
   e.panel(x,z0,.048,cw-sp,max(.08,(topBand-plinth-.84)/5-.07),tint(metal,.97+.012*((j+k)%5)))
  }
 }
}

function gym(f,p,base,g,h,w,d){
 const e=f.at(0,0,-d*.5,Math.PI), plinth=g+2.92, crest=h-.34
 f.prism(p,base,plinth,ground,roof)
 f.prism(boxRing(w,d,.37),plinth,crest,white,roof)
 f.prism(p,crest,h,white,roof)
 const n=max(5,round(w/2.34)),b=w/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*b
  if(i%4!==3)glazing(e,x,(plinth+crest)*.50,-.27,b*.71,(crest-plinth)*.84,1,tint(window,i%3===0?.77:1.02))
  e.box(x-b*.42,(plinth+crest)*.50,-.08,.21,crest-plinth,.57,white)
  if(i%4===1)glazing(e,x,g+1.72,.079,b*.68,1.03,1,0x62706d)
 }
 e.box(0,plinth-.11,.05,w,.24,.34,concrete)
}
export function renminGangqingNorth({f,h,base,rings,w,d,opts}){
 const q=rings[0].map(v=>f.inv(...v)), p=polyArea(q)<0?q:[...q].reverse()
 const g=max(0,base)
 if(opts.wing==='teaching')classroom(f,p,base,g,h,w,d)
 else if(opts.wing==='hall')theatre(f,p,base,g,h,w,d)
 else gym(f,p,base,g,h,w,d)
 const n=max(2,round(w/5.3)), m=max(2,round(d/7.8))
 for(let j=1;j<n;j++)f.box((j/n-.5)*w,h+.024,0,.049,.049,d-.43,tint(roof,.92),0,1,false)
 for(let j=1;j<m;j++)f.box(0,h+.034,(j/m-.5)*d,w-.43,.049,.049,tint(roof,.94),0,1,false)
}
