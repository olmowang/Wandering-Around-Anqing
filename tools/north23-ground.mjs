import {westGround} from './north23-west.mjs'
import {northDetails} from './north23-furniture.mjs'
// North T-junction, Yicheng Road and the short mouths of Jixiang and
// Baihuating. All overlays sample the same grade as the underlying road.
import {Frame,H,rand,tint,polyArea} from './architecture.mjs'
import {axis,ycEast,ycWest} from './north23-axis.mjs'
import {sevenFigures} from './north23-island.mjs'
const {cos,sin,hypot,PI,min,max,ceil,round}=Math
const paint=0xe5e3d8,yellow=0xd7a642,metal=0x989e99,coal=0x4b504d
const pale=0xb8b1a0,cool=0xb0b1a9,rust=0x9f6958,tarmac=0x8d8d86
const linghu=axis('w313048441',false),north=axis('w424803755',false)
const middle=z=>(ycWest(z)+ycEast(z))/2
export function groundTile(q,x,z,w,d,color,y=.312,flag=9){
 const nx=ceil(w/3.65),nz=ceil(d/3.65)
 const p=(i,j)=>{
  const X=x+(i/nx-.5)*w,Z=z+(j/nz-.5)*d
  return [X,q.hill(X,Z)+y,Z]
 }
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)q.face([p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)],color,flag)
}
// For the near ends, lower the surface onto the side street crossing.
function strip(at,ax,start,end,left,right,col,y=.312,ramp=0,flag=9){
 const n=ceil((end-start)/3.911),k=max(1,ceil((right-left)/4.14))
 for(let j=0;j<n;j++){
  const z=start+(end-start)*j/n,Z=start+(end-start)*(j+1)/n
  const f=at(ax(z),z),pt=(i,v)=>{
   const x=ax(v)+(left+(right-left)*i/k)
   const h=ramp<0?min(1,(v-start)/1.62):ramp>0?min(1,(end-v)/1.62):1
   return [x,H(x,v)+.153+(y-.153)*h,v]
  }
  for(let i=0;i<k;i++)f.m.face([pt(i,z),pt(i,Z),pt(i+1,Z),pt(i+1,z)],col,flag)
 }
}
function pavement(at){
 // The existing section supplies the kerb and its tactile strip.
 // Carry paving from its outer edge to the shop steps, opening it at
 // the side streets. Never mask the existing zebra on the opposite side.
 for(const [a,b,width,ramp]of [
  [1597.4,1655.2,17.14],[1655.2,1666.7,18.31],[1666.7,1754.71,13.21],
  [1754.71,1778.44,19.86],[1778.44,1805.67,19.11,1],[1814.52,1834.04,17.919,-1],
  [1834.04,1875.62,17.02],[1875.62,1944.79,14.13,1],[1954.04,1998.07,14.92,-1]
 ]){
  strip(at,ycEast,a,b,7.183,width,cool,.313,ramp)
  strip(at,ycEast,a,b,7.26,8.385,rust,.341,ramp)
  strip(at,ycEast,a,b,8.436,8.547,0x847d6e,.35,ramp,1)
 }
 for(const [a,b,width]of [[1667,1700.74,19.51],[1700.74,1742,22.37],[1742,1785.47,16.12],
  [1785.47,1821,13.24],[1821,1876.52,12.7],[1876.52,1925.69,16.1],[1925.69,1973.51,15.42],[1984,2025,15.03]]){
  // The last metres of the slip diverge from the west carriageway.
  const line=a===1667?z=>min(ycWest(z),-1290.5+(z-1647)*14.8/47):ycWest
  strip(at,line,a,b,-width,-7.155,pale,.308)
  strip(at,line,a,b,-8.883,-7.311,0xa26b5b,.338)
 }
 // Shop thresholds on the convex side of the one-way turn.
 const slip=axis('w357529229')
 for(const [a,b,w,v]of [[1599.8,1608.3,20.06,10.14],[1608.3,1623.3,18.61,8.411],[1623.3,1647,16.42,7.018],[1647,1667,17.26,6.834]])
  strip(at,slip,a,b,-w,-v,0xb7ae9d,.302)
 const returnPad=at(-1220.53,1593.727,.0138)
 groundTile(returnPad,0,0,55.787,8.62,0xb6b3a8,.304)
 groundTile(returnPad,0,-2.618,55.729,1.607,rust,.337)
 groundTile(returnPad,0,-1.708,55.729,.103,0x877e6e,.35,1)
 groundTile(at(-1170.5,1594.2,.0138),0,0,44.13,8.69,0xb7b5ab,.302)
 // Side pavement and short apron south of the bank entrance.
 const j=at(-1237.27,1816.114,.03808)
 groundTile(j,0,0,59.12,2.73,0xb2aea0,.237)
 groundTile(at(-1283.7,1955.332,.112),0,0,23.67,3.868,0xb8b1a1,.241)
 const lane=at(-1342.29,1973.563,.228)
 groundTile(lane,0,3.977,31.03,3.423,0xb3ab98,.217)
 groundTile(lane,0,-3.621,31.03,2.411,0xb6ac98,.218)
 for(const k of [-1,1])groundTile(lane,0,k*1.877,30.883,.154,0x998c79,.253,1)
}
function booth(t){
 const blue=0x21548a,cream=0xe0ded0
 t.block(0,0,4.752,2.813,-.529,.12,0x928f83)
 t.block(0,0,4.453,2.467,.114,2.753,0xb0af9e)
 t.box(0,2.836,0,4.815,.394,2.895,blue)
 t.box(0,3.065,0,4.934,.102,3.017,cream)
 for(const s of [-1,1]){
  const q=t.radial(s===1?0:PI,1.25)
  q.panel(0,1.62,.021,4.17,1.173,0x344448,5)
  q.box(0,1.006,.075,4.232,.105,.177,steel)
  for(let j=-3;j<=3;j++)q.box(.694*j,1.638,.059,.054,1.321,.105,steel)
  for(let j=-2;j<=2;j++)q.panel(j*.607,2.829,.213,j===0?.392:.277,.183,cream)
  q.box(0,2.237,.14,4.624,.147,.557,steel)
 }
 const r=t.radial(-PI/2,2.242)
 r.panel(0,1.259,.014,1.024,2.219,0x657372)
 r.panel(0,1.678,.041,.782,1.116,0x354844,5)
 r.box(-.317,1.248,.085,.039,.316,.116,cream)
}
const steel=0xabaea6
function forecourt(at){
 const a=at(-1226.698,1549.77,.021)
 groundTile(a,0,0,102.417,33.812,0xaca89c,.149)
 groundTile(a,0,13.582,103.13,5.862,0xbab5a6,.251)
 groundTile(a,-18.496,6.971,50.432,5.435,0x92958f,.181,1)
 groundTile(a,-19.89,10.346,50.482,.285,0x8a8478,.233,1)
 // The right-leaning glass entry is separate from the high stone wall.
 // Do not put it on the avenue or on the marked hotel parking bays.
 const t=at(-1240.22,1539.64,.022)
 for(let j=-7;j<=7;j++){
  const x=1.548*j,y=t.hill(x,5.36)+.244
  if(j!==7&&Math.abs(j+.5)>1)
   t.face([[x,y,5.575],[x+1.537,y,5.575],[x+1.537,5.225,4.12],[x,5.225,4.12]],tint(0x426766,.89+.169*rand(j+18)),5)
  t.bar([x,y,5.72],[x,5.442,4.208],.092,.117,0xb1b6aa)
  t.bar([x,5.316,4.21],[x,5.316,-5.771],.088,.159,steel)
 }
 for(const s of [-1,1]){
  t.box(0,5.394,s*4.913-.681,21.989,.226,.308,steel)
  t.box(s*10.917,5.407,-.851,.227,.227,10.483,metal)
  for(let j=0;j<3;j++)t.box(s*10.706,2.546,-5.72+4.697*j,.146,5.89,.134,steel)
  t.panel(s*.739,1.832,4.071,1.458,3.103,0x324a4b,5)
  t.box(s*.118,1.704,4.114,.048,.748,.089,steel)
 }
 t.box(0,5.241,-.86,21.756,.115,10.186,0x617b7b)
 const b=at(-1276.94,1562.33,.013)
 booth(b.at(0,.341,0))
}
function stripe(q,x,z,w,d,color=paint,y=.235){
 groundTile(q,x,z,w,d,color,y,1)
}
function arrow(q,turn=0,straight=true){
 function head(t,w=.848){
  const ps=[[-w,-.467],[0,-2.017],[w,-.467],[0,-.947]]
  for(const face of [[0,3,1],[1,3,2]]){
   const p=face.map(i=>ps[i])
   if(polyArea(p)>0)p.reverse()
   t.face(p.map(([x,z])=>[x,t.hill(x,z)+.247,z]),paint)
  }
 }
 stripe(q,0,.637,.294,straight?3.994:2.386)
 if(straight)head(q)
 if(turn){
  const a=q.at(turn*.236,0,.026,turn*PI/2)
  stripe(a,0,-.357,.292,1.417)
  head(a.at(0,0,.443),.64)
 }
}
function zebra(q,span){
 const n=round((span-.62)/.837)
 for(let i=0;i<n;i++)stripe(q,(i+.5-n/2)*.837,0,.426,3.451,paint,.291)
}
function markings(at){
 // Join each pair of existing split zebra crossings across the median.
 for(const z of [1591.22,1801.74,1815.53]){
  const a=z<1702?.107:.149
  const w=(ycEast(z)-ycWest(z))*cos(a)-6.931
  zebra(at(middle(z),z,a),w)
 }
 for(const [x,z]of [[-1271.1,1577.97],[-1243.37,1578.5]])zebra(at(x,z,PI/2+.013),3.449)
 for(const z of [1949.32,1976.61]){
  zebra(at(middle(z),z,.1489),21.093)
  stripe(at(ycEast(z),z,.149),0,2.677,7.633,.254)
  stripe(at(ycWest(z),z,.149),0,-2.677,7.633,.254)
 }
 zebra(at(-1290.73,1949.72,PI/2+.112),6.548)
 zebra(at(-1328.84,1976.713,PI/2+.224),4.574)
 // The two east-side lanes terminate at the T. Arrows on the incoming
 // approach turn left or right. Other intersections also allow through traffic.
 for(const z of [1602.84,1633.02,1829.24,1962.61]){
  const start=at(ycEast(z),z,z<1702?.107:.1488)
  arrow(start.at(-1.91,0,0),z<1702?-1:0,z>1702)
  arrow(start.at(1.91,0,0),z<1702||z>1810?1:0,z>1702)
 }
 for(const s of [1789.16,1933.44]){
  const a=at(ycWest(s),s,PI+.1489)
  arrow(a.at(1.934,0,0))
  arrow(a.at(-1.934,0,0),-1)
 }
 for(const x of [-1310.17,-1291.2]){
  const q=at(x,linghu(x),PI/2+.011)
  arrow(q.at(-1.927,0,0))
  arrow(q.at(1.927,0,0),1)
 }
 const q=at(-1228.45,north(-1228.45),-PI/2+.019)
 arrow(q.at(-1.88,0,0),-1)
 arrow(q.at(1.88,0,0))
 for(const z of [1768.42,1849.24,1913.43]){
  const a=at(z===1849.24?ycEast(z):ycWest(z),z,.149)
  for(const k of [-1,1])for(const s of [-1,1])stripe(a.at(.351*s,0,.757*k,s*k*.434),0,0,.101,1.731)
 }
}
// These scalloped rails are in the photographed medians. Open the ends
// before every crossing. Keep the two panels of a loop independent of
// the pole spacing, so the thin top rail follows the street grade.
function guard(q,l,base=.316){
 const n=ceil(l/2.733),w=l/n
 const white=0xe1e0d7
 for(let i=0;i<=n;i++){
  const x=l*(i/n-.5),y=q.hill(x)+base
  const t=q.at(x,y,0)
  t.box(0,.418,0,.071,.865,.096,white)
  t.box(0,.077,0,.245,.167,.369,coal)
  t.box(0,.859,0,.108,.097,.119,metal)
  if(i%3===0)t.box(0,.613,0,.083,.162,.111,0xd5aa4d)
  if(i===n)continue
  const slope=(q.hill(x+w)-q.hill(x))/w
  for(const z of [-.036,.036]){
   const a=z>0?1:-1
   const segment=(u,v,U,V)=>{
    const len=hypot(U-u,V-v),dx=(V-v)*.021/len,dy=(u-U)*.021/len
    const p=(x,y)=>[x,y+slope*x,z]
    const arr=[p(u+dx,v+dy),p(U+dx,V+dy),p(U-dx,V-dy),p(u-dx,v-dy)]
    t.face(a>0?arr:arr.reverse(),white)
   }
   const m=round(w/.49),d=w/m
   for(let j=0;j<m;j++){
    const x=d*(j+.5),r=d*.401
    segment(x-r,.117,x-r,.606)
    segment(x-r,.606,x-r*.56,.776)
    segment(x-r*.56,.776,x+r*.56,.776)
    segment(x+r*.56,.776,x+r,.606)
    segment(x+r,.606,x+r,.117)
   }
  }
  t.bar([0,.143,0],[w,.143+w*slope,0],.088,.061,white)
 }
}
function divide(at){
 for(const [a,b] of [[1595.83,1629.67],[1633,1662.31],[1666.22,1681.04]]){
  const x=middle(a),X=middle(b),w=hypot(b-a,X-x)
  const q=at((x+X)/2,(a+b)/2,Math.atan2(b-a,X-x))
  groundTile(q,0,0,w,4.771,0x737574,.326,1)
  for(const s of [-1,1])stripe(q,0,.546*s,w,.138,yellow,.356)
  guard(q,w-.18,.336)
 }
 for(const [a,b]of [[-1379,-1321.53],[-1313.7,-1276.7],[-1238.3,-1150.1]]){
  const mid=x=>(linghu(x)+north(x))*.5,z=mid(a),Z=mid(b)
  const f=at((a+b)/2,(z+Z)/2,Math.atan2(Z-z,b-a))
  const w=hypot(b-a,Z-z)
  groundTile(f,0,0,w,2.101,0x777875,.32,1)
  for(const s of [-1,1])stripe(f,0,.391*s,w,.136,yellow,.355)
  guard(f,w-.269,.322)
 }
}
export function northGround(groups){
 const at=(x,z,a=0)=>{
  const cell=groups.get(round(x/624)*624+','+round(z/624)*624)
  if(!cell)throw Error('北口缺少地面网格')
  return new Frame({mesh:cell.m,lod:2},x,H(x,z),z,a).set(9,46)
 }
 pavement(at)
 forecourt(at)
 markings(at)
 divide(at)
 sevenFigures(at(-1286.61,1605.03))
 northDetails(at,groundTile)
 westGround({at,tile:groundTile,arrow,strip,guard,zebra})
}
