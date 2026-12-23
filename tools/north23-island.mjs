// Low garden in the fork of Yicheng Road. The negative spaces between
// the ribbons are open at both sides. These are faceted silhouettes based
// on the road views, not scans of the sculpture or exact portraiture.
import {rand,tint} from './architecture.mjs'
const {sin,cos,PI,ceil,hypot}=Math
const marble=0xebe6d7,shade=0xcac4b8,vein=0xd7d0c1,light=0xf2ede0
function contour(q,levels,n,color,flutes=0){
 let prev
 for(let j=0;j<levels.length;j++){
  const [y,x,z,w,d]=levels[j]
  const r=Array.from({length:n},(_,k)=>{
   const a=2*PI*k/n,t=1+flutes*(k%2?1:-1)
   return [x+sin(a)*w*t,z+cos(a)*d*t]
  })
  if(prev)q.loft(prev,r,levels[j-1][0],y,color,1,j===levels.length-1)
  prev=r
 }
}
// Sweep a tapering closed band along the centreline. Local XY describes
// the elevation from the southeast. Vary Z to separate overlapping folds.
function ribbon(q,points,color,depth=.16){
 // Round the sweep without filling the two openings or flattening
 // the front drapery. Use the same interpolation for width and depth.
 if(points.length>=6){
  const path=[points[0]]
  for(let k=0;k<points.length-1;k++){
   const a=points[k-1]||points[k],b=points[k],c=points[k+1],d=points[k+2]||c
   for(let j=1;j<=3;j++){
    const t=j/3
    path.push(b.map((r,i)=>r+.5*t*(c[i]-a[i]+t*(2*a[i]-5*r+4*c[i]-d[i]+t*(3*(r-c[i])+d[i]-a[i])))))
   }
  }
  points=path
 }
 let last
 for(let i=0;i<points.length;i++){
  const [x,y,z,r]=points[i],a=points[i-1]||points[i],b=points[i+1]||points[i]
  const dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy)||1
  const pts=Array.from({length:6},(_,k)=>{
   const t=k*PI/3,m=r*cos(t)/d
   return [x-m*dy,y+m*dx,z+sin(t)*depth]
  })
  if(last)for(let j=0;j<6;j++){
   const k=(j+1)%6
   q.face([last[j],last[k],pts[k],pts[j]],tint(color,j===4?.93:1))
  }
  last=pts
 }
}
function figure(q,scale,gesture){
 const body=[[0,-.163,0,.59,.355],[.42,.023,0,.421,.306],[.943,.01,.034,.255,.237],[1.147,0,.042,.241,.191],[1.544,-.029,.036,.41,.225],[1.677,-.097,.017,.157,.138]]
 const head=[[1.58,-.092,0,.086,.087],[1.718,-.102,.003,.106,.131],[1.799,-.127,.034,.161,.189],[1.957,-.109,.023,.167,.173],[2.064,-.096,-.035,.126,.14],[2.149,-.082,-.068,.052,.054]]
 const size=pts=>pts.map(p=>p.map(v=>v*scale))
 contour(q,size(body),10,marble,.082)
 contour(q,size(head),9,light)
 q.beam(...size([[-.131,1.873,.166],[-.147,1.846,.261]]),.056*scale,marble,5,1,.018*scale,true)
 contour(q,size([[2.015,-.064,-.087,.111,.104],[2.122,-.023,-.127,.143,.128],[2.212,.001,-.152,.058,.049]]),7,vein)
 ribbon(q,size([[-.33,.146,.237,.123],[-.127,.644,.246,.078],[.21,1.069,.146,.044],[-.203,1.527,.192,.068]]),vein,.054*scale)
 for(const s of [-1,1]){
  const high=gesture===s,open=gesture!==0
  const pts=[[s*.248,1.502,.061,.152],[s*.452,1.405,.164,.18],[s*.622,high?1.678:1.216,.202,.146],
   [s*(high?.639:open?.806:.347),high?1.996:1.297,.306,.079]]
  ribbon(q,size(pts),s<0?marble:vein,.137*scale)
  const [x,y,z]=pts.at(-1)
  q.beam([x*scale,y*scale,z*scale],[(x+s*.097)*scale,(y+.188)*scale,(z+.017)*scale],.069*scale,light,6,1,.042*scale,true)
 }
}
function group(q){
 contour(q,[[-.453,0,0,3.363,1.968],[.074,0,0,3.45,2.021],[.417,0,0,3.207,1.912]],18,0x946e57)
 contour(q,[[.403,0,0,3.183,1.88],[.711,.068,0,2.891,1.742],[1.224,.141,0,2.471,1.494],[1.89,.411,0,2.143,1.239],[2.17,.731,0,1.731,1.083],[2.78,1.236,.042,1.366,.865],[3.52,1.481,.051,.917,.815],[4.34,1.523,.032,.721,.647],[4.91,1.676,.05,.489,.447]],18,marble,.039)
 for(const s of [-1,1]){
  const b=q.at(0,0,0,s===1?0:PI)
  const run=(x,y,z,r)=>[x*s,y,z,r]
  for(let i=0;i<3;i++)ribbon(b,[run(-2.33,1.008+i*.223,.513,.118),run(-1.77,1.119+i*.237,.913,.127),run(-1.027,1.632+i*.252,1.071,.086),run(-.137,1.841+i*.254,1.073,.116),run(.667,1.847+i*.22,1.003,.121),run(1.748,1.498+i*.229,.913,.076),run(2.603,.883+i*.181,.404,.085)],i===1?vein:light,.132)
 }
 // The two through openings are the most legible part of the outline
 // from the bank corner, even when the figures are nearly edge-on.
 ribbon(q,[[2.281,1.92,-.13,.41],[1.735,3.42,-.12,.686],[1.117,4.81,.027,.836],[.291,5.462,.079,.545],[-.834,5.414,.007,.295],[-1.881,5.065,-.078,.235],[-2.611,4.162,-.112,.202],[-2.886,3.207,-.13,.207],[-2.779,2.435,-.089,.267],[-2.396,1.894,.105,.39],[-1.51,1.529,.169,.518],[-.284,1.708,.219,.331]],marble,.484)
 ribbon(q,[[-2.784,2.794,-.066,.239],[-2.331,2.935,.052,.195],[-1.63,3.356,.218,.119],[-1.081,3.279,.166,.142],[-.608,2.755,.139,.16],[.313,2.431,.26,.305],[1.026,2.418,.243,.326]],light,.211)
 ribbon(q,[[2.217,2.674,.153,.385],[2.713,3.525,.054,.217],[2.776,4.645,.107,.167],[2.381,5.471,.057,.131],[1.664,5.977,.007,.108]],vein,.279)
 for(const row of [
  [1.698,4.38,-.01,-.683,1.054,1],[.654,4.235,.233,-.653,1.051,-1],[-.296,4.463,-.048,-1.01,.944,0],
  [1.289,3.07,.629,-.524,.931,1],[1.338,2.965,-.61,-2.305,.913,-1],
  [.832,1.958,.981,-.674,.989,-1],[.156,1.995,-.743,-2.021,1.051,1]
 ]){
  const [x,y,z,a,s,g]=row
  figure(q.at(x,y,z,a),s,g)
 }
}
// Subdivide the long top edge to match the gradient under the hedge.
function border(q,a,b){
 const w=hypot(a[0]-b[0],a[1]-b[1]),n=ceil(w/2.13)
 const f=q.edge(a,b),side=0x50612d
 for(let j=0;j<n;j++){
  const x=w*(j/n-.5),u=w*((j+1)/n-.5),h=f.hill(x),k=f.hill(u),seed=roundSeed(f.x+x)
  const c=tint(0x657e32,.928+.143*rand(seed))
  f.bar([x,h+.233,.29],[u,k+.233,.29],.281,.354,0xb2ada0)
  f.bar([x,h+.686,-.286],[u,k+.686,-.286],1.196,.832,side)
  f.bar([x,h+1.068,-.287],[u,k+1.068,-.287],1.213,.128,c)
  for(let t=0;t<3;t++){
   const X=x+(t+.534)*(u-x)/3,H=f.hill(X)
   f.pole(X,-.193,H+.94,H+1.126+.075*rand(seed+131*t),.406,tint(c,.973+rand(t+seed)*.101),6,1,.312)
  }
 }
}
function roundSeed(x){return Math.round(x*39.328)}
export function sevenFigures(f){
 const p=[[-1332.5,1592.31],[-1330.9,1595.74],[-1319.16,1603.24],[-1300.54,1620.72],[-1285.45,1644.28],[-1283.6,1646.56],[-1281.16,1645.98],[-1279.44,1642.53],[-1274.04,1600.21],[-1274.57,1596.7],[-1276.54,1594.2],[-1280.37,1592.1],[-1284.95,1591.36],[-1328.98,1590.91]]
 const ring=p.map(([x,z])=>f.inv(x,z))
 for(let j=0;j<ring.length;j++){
  const a=ring[j],b=ring[(j+1)%ring.length]
  border(f,a,b)
  f.face([[0,.404,0],[a[0],f.hill(...a)+.341,a[1]],[b[0],f.hill(...b)+.341,b[1]]],tint(0x73863d,.942+.079*rand(j)),1)
 }
 for(const [x,z,r,d,h] of [[0,0,10.67,8.72,1.323],[-15.06,-5.864,5.19,4.23,1.029],[1.968,14.39,4.213,4.56,1.29],[-23.41,-8.727,4.078,2.714,1.073]]){
  const y=f.hill(x,z)
  contour(f,[[y+.163,x,z,r,d],[y+.49,x,z,r*.936,d*.921],[y+h*.804,x,z,r*.65,d*.64],[y+h,x,z,r*.22,d*.186]],21,0x697c34,.041)
 }
 for(const [x,z]of [[-6.19,-6.08],[-7.964,4.74],[3.174,8.589],[1.71,-8.834],[-19.76,-8.44],[-1.86,19.264]]){
  const a=f.at(x,f.hill(x,z),z)
  a.lathe(0,0,[[.201,1.114],[.95,1.786],[1.675,1.517],[2.036,.778],[2.118,.173]],0x48622d,14,1,true)
  for(let j=0;j<13;j++){
   const b=j*2.3999,r=1.523-.414*(j%3),u=r*cos(b),v=r*sin(b)
   a.pole(u,v,.696,1.414+.276*(j%3)+rand(j)*.185,.492,tint(0x47642e,.891+.276*rand(j+11)),6,1,.241)
  }
 }
 // Low, interleaved arcs of dark leaves and light foliage surround
 // the plinth. The flowers are schematic, not a seasonal inventory.
 for(const [from,to,r,depth,c] of [[.31,2.57,7.44,.794,0x6a422c],[2.47,4.17,9.22,.68,0x526a2b],[4.26,5.92,6.49,.804,0x78503b]]){
  for(let i=0;i<=25;i++){
   const a=from+(to-from)*i/25,x=cos(a)*r,z=sin(a)*r*.847
   const y=f.hill(x,z)+.727
   f.pole(x,z,y-.393,y+.267+rand(i+51)*.126,depth,tint(c,.869+.271*rand(i+7)),7,1,depth*.608)
   if(i%3===1)f.pole(x-.068,z,y+.211,y+.356,.139,0xc38962,5,1,.083)
  }
 }
 for(let i=0;i<7;i++){
  const a=i*2*PI/7,x=cos(a)*6.2,z=sin(a)*5.13
  const q=f.at(x,f.hill(x,z)+.911,z,a)
  q.box(0,.168,0,.398,.414,.254,0x454942)
  q.box(0,.401,0,.324,.064,.193,0xffedc1,0,7)
 }
 group(f.at(0,1.119,0,-.975))
}
