import {PI,rect,step,cos,sin,abs,mix,triangles} from './architecture.mjs'
import {taper,oval,scroll} from './ornaments.mjs'
const stone=0x423e3a,black=0x302a28,gold=0xb17a34,lime=0xbdb39e
function lamp(p){
 p.box(0,.082,0,.076,.164,.076,black)
 p.set()
 taper(p,.141,.347,.176,.176,.208,.208,0x96937d,.01,7)
 for(let x of [-1,1])for(let z of [-1,1])p.beam([x*.082,.139,z*.082],[x*.11,.35,z*.11],.011,black,4)
 p.box(0,.351,0,.286,.034,.286,black)
 taper(p,.361,.434,.274,.274,.046,.046,black,.014)
 p.pole(0,0,.434,.517,.022,black,6,1,.012)
}
function ashlar(f,w,h,d){
 f.set(7,47)
 f.block(0,0,w,d,-.934,h,0x343438,0x423835,0,10)
 f.set()
 f.box(0,h-.012,0,w+.106,.099,d+.106,stone)
 f.box(0,h+.058,0,w+.183,.063,d+.137,0x68605b)
}
function pillar(f){
 ashlar(f,.603,3.31,.616)
 if(f.med){
  f.box(0,3.135,0,.67,.092,.672,black)
  f.box(0,.081,0,.705,.167,.684,0x4d4742)
  lamp(f.at(0,3.349,0))
 }
}
function spear(f,x,y,z,c=black,q=.036){
 f.pole(x,z,y,y+.072,q,c,4,1,q*.61)
 f.pole(x,z,y+.066,y+.181,q*1.03,c,4,1,.004)
}
function railing(p,q,f){
 let g=f.edge(p,q),w=g.width
 ashlar(g,w,1.154,.297)
 for(let y of [1.326,2.435,2.236])g.box(0,y,0,w,.044,.048,black)
 let n=Math.round(w/(g.hi?.118:.303))
 if(g.med)for(let i=0;i<=n;i++){
  let x=w*(i/n-.5)
  g.box(x,1.831,0,.032,1.37,.03,black)
  if(g.hi){
   spear(g,x,2.474,0)
   if(i%6===0){
    g.box(x,1.864,0,.069,.766,.046,black)
    for(let s of [-1,1]){
     g.beam([x,1.684,.037],[x+s*.088,1.864,.037],.012,black,4)
     g.beam([x+s*.088,1.864,.037],[x,2.043,.037],.012,black,4)
    }
   }
  }
 }
}
function decorative(g){
 const crown=x=>2.715-.386*Math.pow(Math.sin(x*.7795),1.74)
 for(let s of [-1,1]){
  let b=g.at(s*1.004,0,.108)
  const bronze=0x96672e
  for(let y of [.093,.652,2.191])b.box(0,y,0,1.984,.071,.077,gold)
  for(let x of [-.945,.936])b.box(x,1.166,0,.069,2.161,.086,bronze)
  if(!g.med)continue
  let n=g.hi?16:8
  for(let j=0;j<=n;j++){
   const x=.051+j*(1.87/n),y=crown(x),k=j===0?gold:black
   g.box(x*s,y*.486,.107,j===0?.087:.023,y-.026,.038,k)
   if(j)for(let t of [0,.178]){
    let u=x-1.87/n
    g.bar([u*s,crown(u)+t,.11],[x*s,y+t,.11],.071,.056,t>0?bronze:gold)
   }
   if(!g.hi)continue
   g.box(x*s,y+.069,.103,.021,.291,.031,k)
   spear(g,x*s,y+.177,.103,k)
   if(j>0&&j<16){
    const px=s*(x-.059)
    g.beam([px,.189,.154],[px+.109,.516,.154],.012,black,4)
    g.beam([px,.189,.154],[px-.109,.516,.154],.012,black,4)
    if(j%5===1)for(let t of [-1,1]){
     g.beam([px,1.149,.155],[px+.083*t,1.322,.155],.012,black,4)
     g.beam([px+.083*t,1.322,.155],[px,1.519,.155],.012,black,4)
    }
   }
  }
  if(g.hi){
   for(let t of [-1,1])scroll(g,s*.126,1.403,.16,.112,bronze,.016,.4,t,1.26,9)
   g.box(s*.036,1.548,.156,.074,3.071,.074,gold)
   spear(g,s*.036,3.073,.151,gold,.052)
  }
 }
}
export function gate(f){
 const p=f.at(-7.145,-.238,34.278,.6818)
 for(let s of [-1,1])pillar(p.at(2.317*s,0,0))
 decorative(p)
 const A=[-11.689,30.59],B=[-9.014,32.774],C=[-5.237,35.812],D=[-1.37,36.483],E=[3.522,36.708]
 const court=f.at(0,-.239,0)
 railing(A,B,court);railing(C,D,court);railing(D,E,court)
 for(let P of [A,D,E])pillar(court.at(P[0],0,P[1]))
 if(f.hi){
  // Cable bundle and the loop hanging between the masonry gateposts, seen
  // from the corner in the two eastern views. Shape is for visual context.
  const g=p.at(0,3.584,.474)
  for(let j=0;j<5;j++){
   const y=.036*j-.059
   let prev
   for(let i=0;i<=12;i++){
    const u=i/12,x=-5.858+13.076*u
    const cur=[x,y+.063*x+.117*(u-.5)**2+.028*sin(x*.54+j*1.1),.04*j]
    if(prev)g.beam(prev,cur,.021,0x24262a,5)
    prev=cur
   }
  }
  for(let j=0;j<3;j++){
   let prev
   for(let i=0;i<=19;i++){
    let a=i/19*PI*2
    let cur=[-1.291+(.231+.01*j)*sin(a),-.327+.242*cos(a),.146+.024*j]
    if(prev)g.beam(prev,cur,.014,0x242428,4)
    prev=cur
   }
  }
 }
 // Drop to the concrete edge of 小二郎巷, leaving a continuous path out of the forecourt.
 let g=f.at(0,0,0);g.set(15,52)
 // Brick kerb below the two sloping edges. A ramp without a fascia read as a floating sheet.
 // In the front photo the pavement is on the LEFT of the corner, sweeping round
 // toward the camera. Do not put a stone apron between the gate and the asphalt.
 const bend=[]
 for(let i=0;i<=16;i++){
  const a=i/16,t=a*PI*.5
  let x=-13.175-2.394*(1-cos(t)),z=32.779+4.566*sin(t)
  let L=[x,-.214-.237*a,z]
  let R=[x+.207*cos(t),L[1]-.021,z+.207*sin(t)]
  let P=[x+.279*cos(t),L[1]-.13,z+.284*sin(t)]
  let W=[-16.919,-.501-.116*a,32.958+3.821*a]
  bend.push({L,R,P,W})
 }
 for(let i=1;i<bend.length;i++){
  let a=bend[i-1],b=bend[i]
  for(let [r,s,c,k] of [['L','W',0x866e59,9],['L','R',0xbdb3a4,1],['R','P',0x9d9787,1]])g.face([a[r],b[r],b[s],a[s]],c,k)
  g.bar(a.R,b.R,.037,.022,0xddd4c4)
 }
 const pts=[[-13.179,-.213,32.566],[-11.612,-.174,30.493],[-9.147,-.177,32.679],[-4.936,-.181,36.024],[-3.897,-.175,36.522],[3.644,-.181,36.584],[3.644,-.639,38.07],[-4.121,-.696,38.17],[-10.893,-.729,39.75],[-15.58,-.683,39.49],...bend.map(r=>r.P).reverse()]
 const vals=pts.map(([x,y,z])=>[x,z])
 for(let tri of triangles([vals]))g.face(tri.map(p=>pts[vals.findIndex(v=>v[0]===p[0]&&v[1]===p[1])]),0x575657,1)
 const ends=[bend[0].W,bend[0].L,bend[0].R,bend[0].P,pts[0],pts[1]]
 for(let i=1;i<ends.length;i++){
  let a=ends[i-1],b=ends[i]
  g.face([a,b,[b[0],-.96,b[2]],[a[0],-.96,a[2]]],0x858077)
 }
 let a=bend.at(-1)
 g.face([a.L,a.W,[-17.161,-.695,37.373],a.R],0x887661,9)
 g.face([a.R,[-17.161,-.695,37.373],[-17.232,-.821,37.391],a.P],0xbab0a0)
 g.face([a.P,[-17.232,-.821,37.391],[-17.231,-.734,39.117],pts[9]],0x555456)
}
function standard(f){
 // Centre line and placement taken from the entrance photograph.
 const L=2.775,H=2/3*L,red=0xc71215,amber=0xffd65a
 f.set()
 f.pole(0,0,-.33,11.113,.067,0xb6b7b7,10,1,.036)
 if(!f.med)return
 f.box(0,.118,0,.578,.638,.578,0xc6bdaf)
 f.box(0,.482,0,.427,.132,.434,0xf0eadf)
 oval(f,0,11.133,0,.092,.091,.088,0xd3af71,7)
 const surface=(u,v,r=0)=>{
  const j=u/L
  return [-.061-u*(.544+v*.089)+.079*sin(j*5)*v,10.873-v-2.098*j+.094*sin(j*4.42)*j, .142*sin(j*10+v*.4)*j+.065*sin(j*3)+r]
 }
 for(let i=0;i<22;i++)for(let t=0;t<4;t++){
  let l=i*L/22,R=l+L/22,y=t*H/4
  f.face([surface(l,y),surface(R,y),surface(R,y+H/4),surface(l,y+H/4)],red)
 }
 if(!f.hi)return
 const star=(x,y,r,theta)=>{
  let poly=step(10,i=>{
   let v=theta+i*PI/5,zr=r*(i%2===0?1:.381966)
   return [(x+zr*cos(v))*L/30,(y+zr*sin(v))*L/30]
  })
  for(let p of triangles([poly]))for(let side of [-1,1])f.face(p.map(([u,v])=>surface(u,v,.023*side)),amber)
 }
 star(5,5,3,-PI/2)
 for(let [x,y] of [[10,2],[12,4],[12,7],[10,9]])star(x,y,1,Math.atan2(5-y,5-x))
}
export function flagpole(f){standard(f.at(-.94,0,29.82,.818))}
