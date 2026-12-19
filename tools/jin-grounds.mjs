import {drying,yardGreen,yardPlanter,landingRail,overhead} from './court-details.mjs'
// Private lanes are sketched only in the ground mesh. Keep the interpolated
// height at each vertex, particularly on the climb beyond the double bend.
import {Frame,H,read,rand,tint,stairs} from './architecture.mjs'
import {out} from './geometry.mjs'
import {rails} from './street-walls.mjs'
import {chain,courtLane,westLane,schoolApproach,street,courtFrame,landingFloor,rampHeight} from './jin-streets.mjs'
const {PI,min,hypot,ceil,atan2}=Math
const iron=0x3a3a36,slate=0x959995,white=0xe1ddcf,stone=0xbcbdb5,yellow=0xe7b944
const point=(x,z,h)=>[x,H(x,z)+h,z]
function strip(f,line,width,c,side=0,height=.138){
 const p=chain(line)
 // Bisect each turn to join the two edges exactly.
 const offset=(i,u)=>{
  const s=p.stops[i],l=p.at(s-.02),r=p.at(s+.02),d=hypot(r[0]-l[0],r[1]-l[1])
  return [line[i][0]+u*(l[1]-r[1])/d,line[i][1]+u*(r[0]-l[0])/d]
 }
 const corners=line.map((a,i)=>[offset(i,side-width/2),offset(i,side+width/2)])
 for(let j=1;j<corners.length;j++){
  const n=ceil((p.stops[j]-p.stops[j-1])/1.52)
  const at=(i,u)=>{
   const [x,z]=corners[j-1][u],[X,Z]=corners[j][u]
   return point(x+(X-x)*i/n,z+(Z-z)*i/n,height)
  }
  for(let i=0;i<n;i++)f.face([at(i,0),at(i,1),at(i+1,1),at(i+1,0)],c,9)
 }
}
function plane(f,x,z,w,d,y,c){
 const p=(u,v)=>[x+u,f.hill(x+u,z+v)+y,z+v]
 const nx=ceil(w/2.7),nz=ceil(d/2.62)
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const a=w*(i/nx-.5),b=a+w/nx,t=d*(j/nz-.5),l=t+d/nz
  f.face([p(a,t),p(a,l),p(b,l),p(b,t)],c,9)
 }
}
function flowerBox(f,w,h=.5){
 f.block(0,0,w,.88,-.32,h,0x814d3f)
 f.box(0,h,.02,w+.081,.101,.918,0xa66551)
 f.box(0,h+.056,0,w-.109,.04,.707,0x524537)
 for(let j=0;j<w/.31;j++){
  const x=.286*j-w*.445,y=h+.19+.216*rand(31+j)
  f.pole(x,.063,h+.067,y,.34,tint(0x527036,.81+.41*rand(19*j)),7,1,.211)
  if(j%3)f.pole(x-.07,.105,y,y+.085,.064,0xc58483,6)
 }
}
function forecourt(f){
 const q=f.at(-2577.67,0,1984.61,-PI/2)
 plane(q,1.14,8.27,21.74,17.27,.159,0x818383)
 plane(q,.98,22.64,17.63,14.04,.156,0x898b87)
 for(let i=-6;i<7;i++)plane(q,i*.915+.76,4.419,.55,3.09,.192,yellow)
 for(const v of [2.57,6.22])plane(q,.73,v,12.032,.114,.197,yellow)
 for(let i=-3;i<=5;i++)plane(q,.64+i*1.31,9.35,1.047,.247,.181,0xc9be9e)
 for(const x of [-5.02,6.54])for(let i=0;i<4;i++){
  const z=1.39+i*1.57
  q.lathe(x,z,[[0,.159],[.09,.289],[.27,.345],[.47,.211],[.552,.029]].map(([y,r])=>[y+q.hill(x,z)+.157,r]),0x858480,10,1,true)
 }
 for(const [x,z,w] of [[8.114,1.413,2.23],[-7.16,1.29,2.29],[9.731,10.5,2.18]])flowerBox(q.at(x,q.hill(x,z)+.15,z),w)
 for(let j=0;j<6;j++){
  const z=18.85+j*2.74
  plane(q,-5.667,z,4.81,.085,.187,0xdbd4bf)
 }
 // Low side walls, with the top rail climbing in short horizontal runs.
 for(const side of [-1,1]){
  const right=side===1
  for(let i=0;i<(right?5:7);i++){
   const x=right?11.44:-8.94,z=1.61+3.14*i
   const a=q.at(x,q.hill(x,z)+.192,z,PI/2*side)
   a.block(0,0,3.14,.39,-.513,.67,0xb6aea0)
   a.box(0,.686,0,3.19,.098,.466,0xe3d3b2)
   rails(a,0,0,.72,3.102,1.18,.153,0x617070)
   a.block(-1.56,0,.395,.47,-.519,2.074,0x9d5642)
   a.box(-1.56,2.103,0,.492,.104,.538,white)
  }
 }
}
function power(f,line,positions,transformer=false){
 const p=chain(line),posts=[]
 for(const [i,[s,u]]of positions.entries()){
  const [x,z]=p.at(s,u),[X,Z]=p.at(s+.036,u),y=H(x,z)
  const a=f.at(x,y,z,atan2(Z-z,X-x)),rack=transformer&&(i===2||i===3)
  a.pole(0,0,-.283,8.67,.179,0xa59e8e,10,1,.121)
  for(let j=0;j<6;j++)a.pole(0,0,.156+j*.292,.453+j*.292,.185,j%2?iron:yellow,9)
  for(let h of [6.39,8.09]){
   a.box(0,h,0,.111,.109,1.614,iron)
   for(let k=-1;k<=1;k++)a.pole(0,k*.681,h,h+.277,.061,0x535654,6)
  }
  a.box(0,5.39,.18,.44,.55,.321,0x7d807a)
  if(rack)a.bar([0,2.77,.11],[0,4.07,1.09],.063,.09,iron)
  posts.push(a)
 }
 for(let i=1;i<posts.length;i++){
  const a=posts[i-1],b=posts[i],l=hypot(b.x-a.x,b.z-a.z)
  for(let k=0;k<5;k++){
   const at=t=>{
    const low=k>=3,h=low?6.256+(k-3)*.121:8.374,tr=low?.395:(k-1)*.681
    const u=a.P(0,h,tr),v=b.P(0,h,tr)
    return u.map((x,j)=>x+t*(v[j]-x)-(j===1?4*t*(1-t)*min(l*.022,.783):0))
   }
   const n=ceil(l/4.3)
   for(let j=1;j<=n;j++)f.beam(at((j-1)/n),at(j/n),k===4?.053:.021,0x343635,4)
  }
 }
 if(transformer){
  const a=posts[2],b=posts[3],w=hypot(b.x-a.x,b.z-a.z)
  const q=f.at((a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,atan2(b.z-a.z,b.x-a.x))
  q.box(0,4.061,0,w+.393,.174,1.426,iron)
  q.box(0,4.79,0,2.027,1.34,1.183,0x8b8b7f)
  for(const v of [-1,1])for(let i=-8;i<=8;i++)q.box(i*.117,4.73,v*.664,.042,1.076,.192,0xa4a493)
  for(let i=-2;i<=2;i++){
   q.pole(i*.377,0,5.39,5.81,.053,darkBrown)
   q.beam([i*.377,5.81,0],[i*.656,6.45,.275],.024,iron)
  }
 }
}
const darkBrown=0x55433b
function approachRail(f,line){
 const p=chain(line)
 for(let i=0;i<15;i++){
  const s=39.63+i*3.02,a=p.at(s,-3.135),b=p.at(s+3.02,-3.135)
  const box=f.edge(a,b),y=box.hill()
  box.block(0,0,box.width+.028,.384,y-.617,y+.233,0x777975)
  box.box(0,y+.269,0,box.width,.09,.424,0xd0cbbb)
  for(const h of [.46,1.18])f.bar(point(...a,h),point(...b,h),.054,.067,iron)
  for(let j=0;j<11;j++){
   const x=(j/11-.5)*box.width
   box.pole(x,0,box.hill(x,0)+.275,box.hill(x,0)+1.181,j===0?.051:.021,iron,5)
  }
 }
 const main=p
 for(let t=11;t<90;t+=9.33){
  const [x,z]=main.at(t,-2.297),[X,Z]=main.at(t+.12,-2.297)
  const q=f.at(x,0,z,atan2(Z-z,X-x))
  plane(q,0,0,.61,.34,.195,0x635e53)
  for(let j=0;j<6;j++)plane(q,j*.09-.229,0,.055,.281,.209,0x373d3b)
 }
}
// A small raised landing beside a lower brick apron. The side railing,
// steps and wall cap follow the same flight rather than the terrain grid.
function splitCourt(f){
 const [X,Z,angle]=courtFrame,q=f.at(X,H(X,Z)+.216,Z,angle)
 const floor=(x,z)=>landingFloor(...q.xz(x,z),H)-q.y
 for(let j=0;j<13;j++){
  const z=2.66+j*.362,t=z+.362,w=2.29-.067*j
  const pt=(x,d)=>[x,floor(x,d),d]
  q.face([pt(-w,z),pt(-w,t),pt(w,t),pt(w,z)],0xa6aba9,9)
  for(const side of [-1,1])q.face([pt(w*side,z),pt(w*side,t),[w*side,-.8,t],[w*side,-.8,z]],0x8d8f88)
 }

 const rise=2.232,z0=-6.62,run=4.22
 for(let j=0;j<21;j++){
  const z=2.45-j*.44,l=rampHeight(z)
  q.block(0,z,4.58,.452,-1.124,l,0x909796,tint(0x969d9b,.95+.075*rand(j+15)))
  for(let i=-3;i<4;i++)q.box(i*.616+(j%2)*.113,l+.007,z,.012,.013,.444,0x8f9794)
 }
 const y=rampHeight(z0),a=q.at(0,y,0)
 // Fit the back of the landing to the oblique rear wall. A rectangular
 // platform here would continue through the west end of that building.
 a.prism([[-5.327,-10.362],[-5.327,-10.249],[-1.696,-10.246],[-1.684,-10.807],
  [6.383,-10.807],[6.383,-14.379],[.035,-13.451],[-1.959,-12.41]],-1.768,rise,slate,0xb0b6b1)
 stairs(a.at(-.214,0,z0),2.76,rise,run,{n:13,c:0x9da2a0,side:.174})
 for(let i=0;i<13;i++){
  const y=rise*(i+1)/13
  a.box(-.214,y-.016,z0-(i+.003)*run/13,2.737,.045,.049,0xc1c1b9)
  a.box(-.214,y+.006,z0-(i+.281)*run/13,2.724,.016,.027,0x747c79)
 }
 for(const s of [-1,1]){
  const x=s*1.619-.214
  for(let j=0;j<=13;j++)a.box(x,rise*j/13+.522,z0-j*run/13,.041,1.01,.041,iron)
  for(let h of [.174,1.05])a.bar([x,h,z0],[x,rise+h,z0-run],.071,.061,iron)
  a.bar([x,.158,z0],[x,rise+.158,z0-run],.221,.236,0xe0e1d9,1,true)
  a.box(x,.28,z0,.204,.649,.193,0xccd0c6)
  const right=s===1
  const col=a.at(right?3.903:-3.619,0,right?-10.748:-9.989)
  landingRail(col,right?4.859:3.279,rise+.517,s)
 }
 yardGreen(a.at(-2.862,.049,-8.119),0x786d5d,76)
 yardGreen(a.at(2.412,.057,-7.328),0x8e5241,27)
 for(let j=0;j<4;j++){
  const z=1.552-j*2.01,v=.48-.046*z,b=q.at(2.205,v,z,PI/2)
  b.block(0,0,2.03,.186,-1.158,.078,0x777f7b,0xe9e5d9)
  rails(b,0,0,.075,2.023,1.036,.145,iron)
  if(j!==1){
   const c=[0xddd4c4,0xd5ceb9,0x9eb2bc,0xebe7df][j]
   drying(b.at(-.037,1.112,.017),j===0?1.633:1.379,j===0?.968:.896,c,
    j===2?0x647991:j===3?0xaf774e:0)
  }
 }
 q.pole(-.79,.384,.317,.391,.327,0x686761,17)
 q.pole(-.79,.384,.394,.407,.277,0x5a5953,17)
 for(let i=-2;i<=2;i++)q.box(-.79,.414,.384+i*.088,.396,.012,.012,0x74736a)
 // Shaded planter, light masonry wall and the top guardrail.
 yardPlanter(q)
 // The brick apron sits below the ramp and continues to the stair foot.
 plane(q,4.116,-7.854,5.178,4.837,.147,0x8b7063)
 plane(q,-2.985,-6.293,1.651,6.894,.163,0x878d8b)
 for(let k=0;k<14;k++){
  const z=-5.73-k*.316
  plane(q,4.141,z,4.989,.021,.164,0x675e54)
 }
 for(const [x,z,h]of [[4.087,-7.937,2.318],[5.811,-7.096,3.097],[3.963,-9.747,2.406]]){
  const b=q.at(x,q.hill(x,z)+.1,z)
  b.pole(0,0,-.147,h,.091,0x725741,7,1,.142)
  for(let j=0;j<21;j++){
   const r=b.at(0,h,0,j*2.394),u=.68+.76*rand(j),dy=rand(7*j+3)*.87-.53,c=tint(0x426235,.84+rand(j*17)*.523)
   r.face([[0,0,0],[-.212,.297+dy,.74*u],[0,dy-.183,u],[.198,.23+dy,.74*u]],c)
   r.bar([0,0,0],[0,dy+.25,.653*u],.024,.025,0x657441)
  }
 }
 overhead(q)
 for(let k=0;k<3;k++)flowerBox(a.at(3.69+k*.83,.037,-8.7),.783)

}
export function schoolStreet(mesh){
 const f=new Frame({mesh,lod:2}),j=street(read(out+'roads.json'))
 for(const [line,width,c]of [[schoolApproach,5.71,0x8a8980],[westLane,5.68,0x74736e],[courtLane,4.39,0xa09e96]]){
  strip(f,line,width,c)
  for(let s of [-1,1]){
   const part=line===schoolApproach?line.slice(0,-1):line
   strip(f,part,.288,0x78756b,s*(width/2-.202),.164)
   strip(f,part,.063,0x454641,s*(width/2-.274),.179)
  }
 }
 // Cross-lane paving and the gap between the pale gate and the school wing.
 plane(f,-2590.1,1987.67,20.525,15.27,.132,0x9a958a)
 plane(f,-2594.4,1881.16,5.57,15.47,.147,0x777770)
 plane(f,-2595.2,1897.62,5.85,20.2,.144,0x88877d)
 plane(f,-2459.71,2036.25,17.74,10.78,.131,0x9a8776)
 // Narrow yellow dashes and tree-side paving along the residential street.
 const p=chain(j)
 for(let s=7;s<p.length-3;s+=5.65){
  strip(f,[p.at(s),p.at(s+1.991)],.088,0xc3a565,0,.168)
 }
 for(const sign of [-1,1]){
  strip(f,j,3.75,0xa49d91,sign*5.237,.141)
  strip(f,j,.13,0xbeb5a3,sign*3.398,.169)
 }
 // Low garden wall and intermittent brick piers along the uphill side.
 const slope=chain(schoolApproach)
 for(let i=0;i<10;i++){
  const a=slope.at(35+i*4.56,-5.27),b=slope.at(39.56+i*4.56,-5.27)
  const w=f.edge(a,b),y=w.hill()
  w.block(0,0,w.width+.04,.363,y-1.31,y+.612,0x957f68)
  w.box(0,y+.662,0,w.width+.094,.141,.475,0xafa696)
  w.block(2.23,0,.461,.491,y-.616,y+1.48,0x994e36)
  w.box(2.23,y+1.493,0,.551,.101,.593,white)
  rails(w,0,0,y+.724,w.width,.586,.187,iron)
  for(let j=0;j<5;j++)w.pole(-1.83+j*.86,-.61,y+.416,y+.97+.33*rand(99*i+j),.541,tint(0x486835,.82+.32*rand(37*j+i)),7,1,.329)
 }
 forecourt(f)
 power(f,j,[[17,-3.76],[79,-3.93],[133.22,-3.814],[136.77,-3.814],[158,-3.76],[184,-4.26],[219,-3.32],[252,-3.66]],true)
 power(f,westLane,[[11,3.12],[32.62,3.29],[46.25,2.74],[74.39,2.86]])
 power(f,schoolApproach,[[14,-3.29],[37,-3.2],[68,-3.29],[94,-3.108]])
 approachRail(f,schoolApproach)
 splitCourt(f)
 const [x,z]=p.at(186,-4.237),[a,b]=p.at(190,-4.237)
 const fence=f.at(x,H(x,z),z,atan2(b-z,a-x))
 for(let i=-4;i<=4;i++){
  const u=i*3.07,q=fence.at(u,fence.hill(u,0),0)
  q.block(0,0,3.08,.279,-.355,.44,0xd6c491)
  rails(q,0,0,.436,3.072,1.591,.163,white)
  q.pole(1.517,0,.4,2.133,.063,white)
 }
}
