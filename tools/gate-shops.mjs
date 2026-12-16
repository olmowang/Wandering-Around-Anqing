// 两翼临街商场 · Ordinary queryable units, not props inside the gateway.
// The two photographs used to register the narrow gable are dn-2025-04
// and gate-2026-22. The camera intersections near (-23,-3.6) and (-33,-4)
// in the local frame describe stepped ridges. Neither is a surveyed parcel.
import {Frame,PI,tint,ceil,round,min,max,abs,rand} from './architecture.mjs'
const frame=0x403933,trim=0x776855,glass=0x354345,ink=0x34343a,shade=0x353237
const stone=0xd3cbb5,terrace=4.548
function glasswall(f,width,lo,hi,n,col,entry=-1){
 const w=width/n,rim=.076,h=hi-lo
 f.box(0,lo+h*.5,-.045,width,h,.119,0x413833)
 for(let k=0;k<n;k++){
  const x=w*(k+.5)-width*.5
  f.panel(x,lo+h*.5,.061,w-rim,h-.076,tint(col,.872+.18*rand(n*527+13*k)),5)
  f.box(x-w*.5,lo+h*.5,.069,rim,h,.141,frame)
  if(entry===k){
   const y=Math.min(2.731,h-.19)
   f.box(x,lo+.5*y,.128,w-.094,y,.148,0x342c25)
   f.box(x,lo+y+.011,.136,w-.089,.112,.183,0x866d52)
   for(let t of [-1,1]){
    f.panel(x+t*(w-.138)*.25,lo+.493*y,.214,w*.5-.161,y-.187,glass,5)
    f.box(x+t*.136,lo+y*.448,.272,.053,y*.311,.057,0xba9c72)
   }
  }
 }
 f.box(width*.5,lo+h*.5,.069,rim,h,.141,frame)
 f.box(0,hi-.049,.089,width,.091,.151,trim)
 f.box(0,lo+.049,.086,width,.091,.139,trim)
 f.box(0,hi-.736,.087,width,.079,.112,0x494344)
}
function screen(f,w,y0,y1,d=.23,c=0x393735,spacing=.161){
 const h=y1-y0
 f.panel(0,(y0+y1)*.5,d,w,h,c,14,[[0,0],[w/spacing,0],[w/spacing,h],[0,h]])
}
function balcony(f,w,z=.083,depth=1.35,c=0x403a36,flowers=false,opening=null){
 const d=terrace,p=(-depth*.5)+z
 f.box(0,d-.296,p,w,.589,depth,c,0,1,true,0xa39a8d)
 screen(f,w-.031,d-.548,d-.042,z+.016,c,.157)
 f.box(0,d-.551,z+.037,w,.07,.082,0xad8b5a,0,7)
 f.box(0,d-.008,z,w,.066,.119,0x5a5552)
 const spans=opening===null?[[-w/2,w/2]]:[[-w/2,opening-1.484],[opening+1.484,w/2]]
 for(let [a,b] of spans){
  const seg=f.at((a+b)/2,0,0),size=b-a
  parapet(seg,size,d,z,flowers)
 }
}
function parapet(f,w,d,z,flowers){
 f.box(0,d+1.068,z,w,.071,.109,0x423b32)
 f.box(0,d+1.11,z,w,.045,.106,0x88795f)
 const n=ceil(w/1.455)
 for(let i=0;i<=n;i++){
  const u=w*(i/n-.5)
  f.box(u,d+.527,z,.055,1.044,.079,i%3===1?trim:0x625e53)
  if(i===n)break
  const x=u+w/(2*n)
  f.pane(x,d+.552,z,w/n-.021,1.019)
  // Top metal cap, narrow edge glints and low band. Above this the panes
  // stay clear, with the windows and posts behind still visible through them.
  f.box(u+.036,d+.721,z-.013,.027,.605,.036,0x9ca6a0)
  if(flowers&&i%3!==2){
   let q=f.at(x,d+.324,z-.159)
   q.box(0,0,0,w/n-.21,.294,.29,0x64483a)
   q.box(0,.134,.003,w/n-.152,.047,.327,0x776556)
   for(let j=-2;j<=2;j++){
    const k=i*7+j,X=j*(w/n-.349)*.191,h=.292+.151*rand(k)
    const col=tint(j%2?0x597635:0x40532b,.919+.179*rand(7*k+3))
    q.pole(X,.0,.122,h,.102,col,5,1,.139+.036*rand(k*3))
    q.pole(X,.0,h,h+.093+.062*rand(k+4),.147,tint(col,1.22),5,1,.052)
    for(let l=0;l<3;l++){
     const x=X+.167*(rand(k*7+l)-.5),z=.043+.053*l
     q.beam([x,h*.849,z],[x+.076*rand(k+l),h+.19*rand(k*3+l)+.061,z+.064],.083,tint(col,1.18+.19*rand(j*32+l)),4,1,.013)
    }
   }
  }
 }
}
// Sloped folded metal sheet directed along local x. Depth follows the face
// so the folded ends and projecting eave terminate exactly at the gutter.
function sheet(f,x0,x1,a,b,light,metal=0x42454a){
 const [z,y]=a,[Z,Y]=b
 let A=[x0,y,z],B=[x1,y,z],C=[x1,Y,Z],D=[x0,Y,Z]
 if(z<Z){[A,B,C,D]=[D,C,B,A]}
 const L=Math.hypot(y-Y,z-Z),W=x1-x0
 const low=([x,h,v])=>[x,h-.213,v]
 f.face([A,B,C,D],metal,14,[[0,0],[W/.406,0],[W/.406,L],[0,L]])
 f.face([low(A),low(D),low(C),low(B)],0x383336)
 for(const [p,q] of [[A,B],[B,C],[C,D],[D,A]])f.face([low(p),low(q),q,p],0x444142)
 for(const [p,q] of [[A,D],[B,C]]){
  f.bar(p,q,.144,.145,0x4c4845)
  if(light)f.bar([p[0],p[1]+.086,p[2]],[q[0],q[1]+.086,q[2]],.101,.055,0xae8554,7)
 }
}
function edge(f,w,y,z){
 f.box(0,y-.077,z,w,.181,.221,0x4a4340)
 f.box(0,y-.181,z+.036,w,.057,.144,0xc8a163,0,7)
}
// Offset wing and its inner facade. The lower street is sheltered by
// the cantilevered upper deck. No subdivision here implies a specific tenant.
function shop(f,width,glassHigh,ground,n,awning=false,col=0x48504f,upper=-1){
 glasswall(f,width,ground,3.617,n,glass,Math.floor(n*.5))
 f.box(0,3.76,.101,width,.383,.204,frame)
 f.box(0,4.212,-.011,width,.79,.221,frame)
 glasswall(f,width,terrace+.037,glassHigh,n,col,upper)
 f.box(0,glassHigh+.065,.146,width+.056,.097,.288,0x695d4d)
 f.box(0,glassHigh-.048,.174,width,.058,.319,0xded3bb)
 const count=Math.max(2,round(n/3))
 for(let j=0;j<=count;j++){
  const x=width*(j/count-.5)
  f.box(x,1.932,.184,.244,4.262,.283,frame)
  f.box(x,.21,.209,.328,.521,.336,0x736d63)
  f.box(x,(terrace+glassHigh)*.5,.126,.152,glassHigh-terrace,.166,0x57504a)
  if(!awning||j===count)continue
  let X=x+width/count*.5,w=width/count-.25
  const L=[X-w/2,3.611,.108],R=[X+w/2,3.611,.108],A=[X-w/2,3.162,1.165],B=[X+w/2,3.162,1.165]
  f.face([A,B,R,L],0xb8996b)
  f.face([B,A,L,R],0x8a7355)
  f.bar(A,B,.061,.172,0xba945d)
  f.bar(L,A,.065,.115,trim);f.bar(R,B,.065,.115,trim)
 }
}
function gable(f,h,ridge,width,l,r,c){
 const dense=.137
 const q=[[-l,h,.143],[r,h,.143],[0,ridge,.143]]
 f.face(q,c,14,[[0,0],[(l+r)/dense,0],[l/dense,ridge-h]])
 f.bar([0,ridge,.194],[-l,h,.194],.215,.167,ink)
 f.bar([0,ridge,.194],[r,h,.194],.215,.167,ink)
 f.box((r-l)/2,h,.098,l+r,.185,.384,0x393635)
}
function west(f,H,lo){
 const x0=-39.701,x1=-21.64,v0=-15.3,v1=6.356
 const mid=-4.255,wall=-24.389
 // Ground floor fills the plan, apart from the sheltered east return.
 f.block((x0+wall)*.5,(-11.694+v1)*.5,wall-x0,v1+11.694,lo,3.954,0x51463f)
 f.block((x0+wall)*.5,(-11.694+v1)*.5,wall-x0,v1+11.694,3.876,9.164,0x403a33)
 f.box(-23.837,6.534,5.715,1.143,5.276,1.335,0x51443a)
 f.box(-23.915,8.713,-2.653,1.131,1.065,18.169,0x463934)
 f.box(-31.776,9.082,-2.691,15.746,.312,18.403,0x3d3737)
 f.box(-31.861,9.036,6.487,15.771,.226,.138,0x59504a)
 // The soffit is carried by two runs of posts on the recessed corner.
 for(let x of [-38.932,-31.944,-24.129]){
  f.box(x,2.093,-14.811,.307,4.049,.316,0x665345)
  f.box(x,.265,-14.811,.417,.657,.433,0x827967)
 }
 const deck=f.at(x1+.107,0,mid,-PI/2)
 shop(f.at(wall,0,-2.59,-PI/2),17.686,7.837,.134,10,true,0x47525a,3)
 balcony(deck,21.706,0,3.193,0x403936,true,mid)
 balcony(f.at(-30.614,0,v0,PI),18.223,0,4.825,0x493f35,true)
 shop(f.at(-31.99,0,-11.713,PI),15.27,7.894,.199,9,true)
 // River-side curtain wall continues down to the individual piers.
 const street=f.at(-31.245,0,v1)
 shop(street,15.842,8.894,.01,10)
 street.box(0,4.232,.197,16.267,.505,.45,0x4c4742)
 screen(street,16.267,4.038,4.421,.43,0x4c4742)
 street.box(0,4.002,.412,16.243,.058,.12,0xd29d64,0,7)
 for(let s=0;s<=4;s++){
  let x=-39.428+s*3.792
  f.box(x,4.548,6.694,.22,9.136,.211,0x443e38)
 }
 const westR=-39.847,joint=-33.222,eastR=-23.003
 for(const [l,r,rise,centre] of [[westR,joint,H,-4.055],[joint+.012,eastR,H-.351,-3.675]]){
  const y=9.273
  sheet(f,l,r,[6.98,y],[centre,rise],true)
  sheet(f,l,r,[centre,rise],[-12.109,y],true)
  edge(f.at((l+r)*.5,0,0),r-l,y,6.98)
  edge(f.at((l+r)*.5,0,0,PI),r-l,y,12.109)
  const p=f.at(r-.824,0,centre,-PI/2)
  gable(p,y,rise-.108,18.21,6.611-centre,centre+11.882,0x404044)
  // The small step between the two ridge lines needs two end faces.
  const close=f.at(l+.397,0,centre,PI/2)
  gable(close,y-.221,rise-.079,18.21,centre+11.908,6.562-centre,0x46423f)
  if(l!==westR)gable(f.at(joint-.104,0,-4.055,-PI/2),9.026,H-.19,18.21,10.673,7.933,0x393535)
  screen(p.at(2.591+centre,0,0),18.151,7.956,y,.219,0x343237,.152)
  p.box((11.78-6.559)/2+centre,7.899,.145,18.245,.131,.247,0xb0a893)
  p.box((11.78-6.559)/2+centre,7.806,.131,18.245,.055,.284,0xb99056,0,7)
 }
 f.block(-22.626,5.687,1.885,1.23,-.143,4.249,0x4c4439)
 // Additional lap and narrow louvred backing above the pavement.
 screen(f.at(-31.983,0,-11.806,PI),15.118,7.861,9.246,.143,0x483d39)
}
function east(f,H,lo){
 // The crease in the roof can be seen looking across the road. It is
 // not a single triangular pediment, and the west edge rests on open piers.
 const L=21.637,R=38.925,a=-15.51,b=6.347
 const x=24.116,C=(R+x)/2,W=R-x
 f.block(C,(a+b)/2,W,b-a,lo,4.067,0x61594b)
 f.block(C,(a+b)/2,W,b-a,3.967,9.587,0x56493f)
 const south=f.at(C,0,b),west=f.at(x,0,-4.673,PI*.5)
 shop(south,W,9.299,.02,9,false,0x556369)
 shop(west,21.631,8.142,.166,12,false,0x465054,8)
 shop(f.at(C,0,a,PI),W,9.011,.18,8,true)
 balcony(f.at(L,0,-4.115,PI*.5),20.8,.039,2.91,0x443e39,false,4.115)
 f.box(C,4.474,b+.133,W+.12,.433,.463,0x4d4339)
 f.box(C,4.268,b+.38,W+.21,.053,.114,0xb18b5b,0,7)
 for(let j=0;j<=3;j++){
  let v=-14.962+j*6.697
  f.box(21.917,4.309,v,.78,9.373,.879,stone,0,10)
  f.box(21.917,.289,v,.891,.632,.908,0x968e7d,0,10)
  f.box(21.917,8.367,v,1.094,.396,1.134,0xb5ad94)
 }
 // A side-lit white return and glass band mark the corner.
 f.box(22.001,8.616,-4.605,1.1,.946,21.402,stone)
 f.box(22.22,8.974,-4.202,1.489,.335,21.169,0xb5a891)
 f.box(22.907,8.643,5.824,2.53,1.077,.595,0xc5c2af)
 f.box(22.936,4.387,5.718,2.763,.426,.649,0xc5c2af)
 const q=f.at(0,0,0,-PI/2),a0=15.996,a1=-6.96
 // q spans along negative z, so its cross coordinate increases east.
 for(let [x1,x2,y1,y2] of [[20.19,24.21,H,10.208],[24.21,29.674,10.208,10.208],[29.674,33.506,10.208,H+.031],[33.506,39.506,H+.031,9.762]]){
  sheet(q,a1,a0,[x1,y1],[x2,y2],true,0x545659)
  // Ends of the roof folds on the north pavement are in deep shade.
  // Close the cavity with timber boards stepped behind the fascia.
  f.face([[x2,8.994,a-.073],[x1,8.994,a-.073],[x1,y1-.181,a-.073],[x2,y2-.181,a-.073]],0x534940,14,[[0,0],[(x2-x1)/.142,0],[(x2-x1)/.142,y1-9.17],[0,y2-9.17]])
  f.bar([x1,y1-.145,a-.258],[x2,y2-.145,a-.258],.184,.182,0x403c39)
  f.bar([x1,y1-.102,6.842],[x2,y2-.102,6.842],.233,.266,0x594f49)
 }
 sheet(q,a1,a0,[19.011,H-.714],[20.19,H],true)
 // Timber-clad ends of the two folded planes and the inset glazing.
 const facet=f.at(0,0,b+.044)
 facet.face([[20.253,9.019,.07],[24.344,9.019,.07],[24.344,10.053,.07],[20.253,H-.189,.07]],0x4e4541,14,[[0,0],[29,0],[29,1.03],[0,H-9.2]])
 screen(f.at(27.01,0,b+.097),5.682,9.218,10.132,.041,0x4d4643)
 facet.face([[29.587,9.245,.069],[39.079,9.245,.069],[39.079,9.77,.069],[33.534,H-.122,.069],[29.587,10.134,.069]],0x48504f,5)
 for(const [x,y] of [[30.67,10.576],[33.503,H-.112],[36.173,H-1.179]])f.box(x,(y+9.218)*.5,6.534,.149,y-9.218,.169,0x3e3936)
 const side=f.at(20.34,0,-4.732,PI/2)
 screen(side,22.383,9.008,H-.158,.077,0x453b33,.174)
 f.box(20.741,8.991,-4.759,.788,.328,22.267,0x817366)
 f.box(22.234,9.124,-4.594,4.009,.204,22.033,0x504537)
 f.box(C,9.593,-4.585,W,.333,21.894,0x464341)
 f.box(C,4.231,a-.287,W,.551,.306,0x574536)
 f.box(C,4.019,a-.452,W,.057,.068,0xc1a570,0,7)
 f.box(22.57,8.627,a-.055,3.134,.86,.328,0xb6ac9a)
 f.box(22.64,4.208,-14.954,3.264,.524,1.61,0x52493c)
 f.box(22.636,4.218,5.979,3.256,.541,.76,0x514334)
 // Round forest-green shopfront emblem in the reference. No logo artwork.
 const disc=f.at(33.53,8.927,6.588)
 disc.beam([0,0,0],[0,0,.197],.84,0x303833,24,1,.84,true)
 disc.beam([0,0,.183],[0,0,.264],.779,0x23634d,24,1,.779,true)
 for(let j=-1;j<=1;j++)disc.box(j*.284,0,.277,.094,.653-.148*abs(j),.039,0xdddbcd)
}
export function flankingGallery(m,id,base,low,h){
 if(id!=='oc-dn-1019'&&id!=='oc-dn-1023')return false
 if(m.id<1)throw Error('missing street identification')
 const f=new Frame({mesh:m,lod:1},-2395.8,16.701,2934.32,.16659)
 m.set(m.id,5,46)
 const d=base-16.701
 if(id==='oc-dn-1019')west(f,h+d,low-16.701)
 else east(f,h+d,low-16.701)
 return true
}
