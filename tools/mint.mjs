// 2026 high oblique + 2022 south & east photographs and registered plan.
// Geometry in its own street frame. The step on the west end, recessed front,
// paired dormers and faceted bay are deliberately asymmetric.
import {Frame,tint,rand,H,PI} from './architecture.mjs'
const brick=0x979999,stone=0xd8dad7,edge=0xb7b3a7,slate=0x73777b,shade=0x413b31,wood=0x52685c,glaze=0x3e4c4a
const east=7.555,west=-east,north=-6.88,south=6.88,porch=4.475,l=-5.7,r=2.74,post=-1.8
const high=7.01,floor=3.658
const outline=[[west,north],[west,7.44],[l,7.44],[l,south],[r,south],[r,8.275],[3.865,9.4],[6.43,9.4],[east,8.275],[east,north]]
function sash(f,w,h,bottom,pane=2,tone=wood,doors=false){
 // The window sits behind two courses of brick; the sill projects.
 const y=bottom+h*.5
 f.panel(0,y,-.157,w,h,shade,15)
 f.panel(0,y,-.148,w-.106,h-.121,doors?0x172623:glaze,5)
 for(let i=0;i<=pane;i++){
  const x=(i/pane-.5)*(w-.074)
  f.box(x,y,-.108,i===0||i===pane?.095:.052,h,.098,tone,0,15,false)
 }
 for(let j=0;j<=(h>1.1?4:1);j++){
  const Y=bottom+.04+(h-.07)*j/(h>1.1?4:1)
  f.box(0,Y,-.094,w-.087,j===0||j===4?.079:j===3?.072:.036,.051,tone,0,15,false)
 }
 for(const sign of [-1,1])f.box(sign*(.5*w+.019),y,-.08,.046,h+.035,.19,tint(brick,.82))
 f.box(0,y-.5*h-.048,.001,w+.2,.098,.35,stone,0,15)
 f.box(0,y+h*.5+.018,-.061,w+.083,.068,.25,tint(brick,.78))
 if(doors)f.box(0,bottom+.265,-.069,w-.1,.451,.066,tone,0,15)
}
function facade(f,W,records,i){
 // Wall strips stop on either side of the deep reveals.
 let p=-W/2
 const block=(a,b,y,Y,col=brick)=>{if(b-a>.002&&Y-y>.002)f.wall([a,0],[b,0],y,Y,col)}
 for(const [x,w,h=1.95,b=.921,n=2,isDoor=false] of records){
  const a=x-w/2,e=x+w/2
  if(a<p-.001||e>W/2+.001)throw Error('mint bay '+i+' / '+[p,W/2,a,e])
  block(p,a,.06,high)
  let y=.06
  for(let j=0;j<2;j++){
   const oy=b+j*floor-.047*j
   block(a,e,y,oy)
   sash(f.at(x,0,0),w,h,oy,n,isDoor?0x364534:wood,isDoor)
   if(h>1.28){
    for(let k=-3;k<=3;k++)f.box(x+k*(w+.135)/7,oy+h+.077-.051*(k*k/9),.004,(w+.126)/7-.01,.155,.047,tint(brick,.83+.112*rand(i*377+47*k)))
   }
   y=oy+h
  }
  block(a,e,y,high)
  p=e
 }
 block(p,W/2,.06,high)
 f.box(0,.142,.015,W+.055,.209,.135,0x858075,0,15)
 for(const [y,h,d,c]of[[floor-.155,.056,.074,slate],[floor-.041,.187,.115,edge],[floor+.075,.054,.139,stone],[high-.25,.113,.112,0x887d69],[high-.115,.12,.184,edge]]){
  f.box(0,y,d/2-.017,W+.044,h,d,c,0,15)
 }
}
function walls(f,plinth){
 f.prism(outline,plinth-.12,.125,0x817e76,0xbebbb2)
 const parts=[
 // Left rear gable / small side room / recessed loggia / canted oriel / long east elevation.
 [[-5.16,1.04],[-2.79,1.1],[1.16,1.07],[3.36,1.06],[5.42,.72,.647,1.735]],
 [[0,1.147,.567,1.784,3]],[],null,[],[[0,.929]],[[0,1.413,1.903,.933,3]],[[0,.956]],
 [[-2.352,.989],[-.365,.984],[3.082,1.025],[5.25,1.031]],
 [[-5.921,1.017],[-3.78,1.103],[-1.498,1.14],[1.5,1.14],[3.395,1.02],[5.38,1.061]]]
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length]
  if(parts[i]===null)continue
  const g=f.edge(a,b)
  facade(g,g.width,parts[i],i)
 }
 for(const [i,a,b,open]of[[10,[l,south],[l,porch],[]],[11,[l,porch],[r,porch],[[-2.96,1.106,2.56,.172,2,true],[-.88,1.22,1.938,.922],[1.051,1.094,1.94,.93],[2.93,1.238,2.57,.172,2,true]]],[12,[r,porch],[r,south],[]]]){
  const g=f.edge(a,b)
  facade(g,g.width,open,i)
 }
 const x=(l+r)/2,z=(porch+south)/2
 for(const h of [floor,high-.056]){
  f.box(x,h-.108,z,r-l+.06,.233,south-porch+.27,0xb7a893,0,15,true,0xbcb9af)
  f.box(x,h-.279,south-.035,r-l+.14,.195,.264,0xa79f91,0,15)
  for(let u=l+.26;u<r;u+=.42)f.box(u,h-.288,z,.089,.14,south-porch-.1,0x554339,0,15,true)
 }
 f.box(post,high*.5,south-.177,.514,high,.55,0xb0aca2)
 for(const y of [.185,floor-.231,floor+.116,high-.417])f.box(post,y,south-.177,.633,.138,.622,edge,0,15)
 for(let [a,b] of [[l,post-.25],[post+.25,r]]){
  const n=Math.ceil((b-a)/.148)
  for(let j=0;j<=n;j++)f.box(a+j*(b-a)/n,floor+.483,south-.03,.041,.917,.063,wood,0,15)
  for(const [y,d]of[[.135,.083],[.806,.059],[.991,.093]])f.box((a+b)/2,floor+y,south-.03,b-a,d,.114,wood,0,15)
 }
 f.box(x,.062,south+.174,r-l+.034,.143,.713,stone,0,9)
 f.box(x,-.062,south+.497,r-l+.24,.158,.722,edge,0,9)
}
function tiled(f,ps,col=slate,spacing=.217){
 let [p,q,s]=ps
 if((q[0]-p[0])*(s[2]-p[2])>(q[2]-p[2])*(s[0]-p[0]))ps=ps.slice().reverse()
 const a=Math.atan2(q[2]-p[2],q[0]-p[0]),c=Math.cos(a),d=Math.sin(a)
 const uv=ps.map(([x,y,z])=>[97+(x*c+z*d)*4.26,25+Math.hypot(y-p[1],(x-p[0])*d-(z-p[2])*c)/spacing])
 f.face(ps,col,14,uv)
}
function dormer(f){
 const front=[[-.52,1.2,.024],[.52,1.2,.024],[0,1.536,.024]]
 f.face(front,0xb3ac95,15)
 f.block(0,.099,1.04,.225,-.21,1.206,0xc8c7ae,0xb9ac92,0,15)
 const b=f.at(0,0,.38)
 sash(b,.724,.98,.119,2)
 b.box(0,.578,-.125,.057,1.038,.142,wood)
 for(const sign of [-1,1]){
  const x=.509*sign,q=[[x,-.2,.091],[x,1.231,.091],[x,1.789,-2.685]]
  f.face(sign<0?q:q.reverse(),0xa7a796,15)
  const e=.679*sign
  tiled(f,[[e,1.242,.464],[0,1.68,.464],[0,2.334,-2.994],[e,1.886,-2.994]],tint(slate,1.1),.236)
  f.bar([0,1.617,.436],[e,1.183,.436],.125,.095,shade)
  f.bar([e,1.198,.446],[e,1.841,-2.975],.123,.088,edge)
 }
 f.beam([0,1.705,.492],[0,2.322,-2.93],.075,edge)
}
function roof(f){
 const ht=7.059,h=9.491,g=12.43,s=[5.08,h,7.24],e=[5.08,h,-4.77],k=[5.08,h,4.319]
 const p=[[ -8.133,ht,-7.455],[-8.133,ht,7.463],[2.157,ht,7.463],[2.157,ht,8.512],[3.622,ht,9.986],[6.668,ht,9.986],[8.139,ht,8.512],[8.139,ht,-7.455]]
 const l=[-4.96,h,4.319],a=[-4.96,h,-4.77]
 const R=[4.68,g,.391],L=[-2.036,g,.391],u=[4.68,11.324,1.865],v=[4.68,11.324,-1.55]
 // Lower hipped roof. The polygonal turret shares a ridge with the east wing.
 tiled(f,[p[0],p[1],l,a],0x646461)
 tiled(f,[p[1],p[2],k,l])
 tiled(f,[p[2],p[3],s,k])
 for(let i=3;i<6;i++)tiled(f,[p[i],p[i+1],s])
 tiled(f,[p[6],p[7],e,s],0x6f7884)
 tiled(f,[k,e,v,u],0x777a7b)
 tiled(f,[p[7],p[0],a,e],0x6c6b69)
 // The long east slope and its gable have near-equal ridges in perspective.
 tiled(f,[l,k,u,R,L],0x878888)
 tiled(f,[a,e,v,R,L],0x777a79)
 tiled(f,[l,a,L],0x676563)
 f.face([u,v,R],0xb5b1a8)
 for(const [A,B] of [[e,s],[k,u],[e,v],[u,R],[v,R],[L,R],[a,l],[l,L],[a,L],[p[1],l],[p[0],a],[p[2],k],[p[7],e],...p.slice(3,7).map(q=>[q,s])]){
  f.beam(A,B,.092,0x8b8881,6)
 }
 for(const [A,B] of [[u,R],[v,R],[l,L],[a,L]]){
  let shift=A[0]>0?.054:-.054
  f.bar([A[0]+shift,A[1]-.139,A[2]],[B[0]+shift,B[1]-.139,B[2]],.148,.127,0xbeb7a4)
 }
 const rim=p.map(([x,y,z])=>[x,z])
 f.prism(rim,high-.124,ht-.006,shade,null,15,true)
 for(let i=0;i<rim.length;i++){
  const j=(i+1)%rim.length
  f.bar(p[i],p[j],.093,.124,0x605952)
  const g=f.edge(rim[i],rim[j])
  g.box(0,high-.115,0,g.width+.018,.058,.107,0x958b78,0,15)
 }
 for(const u of [-2.917,.573]){
  dormer(f.at(u,7.566,6.641))
  dormer(f.at(u,7.537,-6.738,PI))
 }
}
function yard(f){
 // Narrow double charcoal border, pale forecourt and the front landing.
 // Follow the sloping pavement rather than burying the south edge in terrain.
 function mat(x,z,w,d,t,c,flag=15){
  const r=[[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]]
  const points=r.map(([u,v])=>[u,f.hill(u,v)+t,v])
  f.face(points,c,flag)
 }
 mat(.5,1.263,20.5,22.9,.055,0xc2c0b8,9)
 mat(-1.52,9.27,9.418,2.391,.09,0x656663)
 mat(-1.52,9.27,9.09,2.066,.116,0xd8d4c9,9)
 mat(9.25,1.02,3.14,19.55,.116,0x374837,15)
 mat(4.931,10.49,5.84,1.831,.167,0x2e422c,15)
 mat(-5.99,11.355,7.38,.935,.181,0x2e422c,15)
 mat(-8.67,.2,1.889,19.5,.142,0x344222,15)
 mat(.5,11.943,20.5,.13,.134,0x6c6b65)
 mat(18,1.263,14.52,22.9,.081,0xb8b7b0,9)
 for(const x of [11.13,24.5])mat(x,1.263,.13,22.9,.145,0x696966)
 for(const z of [-9.591,-2.31,4.9,11.932])mat(17.814,z,13.436,.13,.145,0x72716d)
}
export function mintHouse(mesh,id,y,foot){
 const f=new Frame({mesh,lod:2},-1548.45,y,2816.33,.286).set(2,243,id)
 walls(f,foot-y);roof(f);yard(f)
}
