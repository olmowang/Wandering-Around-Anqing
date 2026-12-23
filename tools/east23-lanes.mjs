// Historical side-street details. No moving stallholders or vendor names.
import {PI,sin,cos,round,rand} from './architecture.mjs'
const cream=0xc9c5b7,iron=0x424844,steel=0x868a86,paint=0xd9d7c8
function truss(q){
 const half=5.656
 for(const k of [-1,1]){
  const x=half*k
  q.pole(x,0,-.36,5.826,.153,steel,8)
  q.pole(x,0,-.08,.617,.228,iron,8)
  q.pole(x,0,5.683,5.939,.216,0x9a9787,8,1,.066)
 }
 const p=(i,h)=>[(i/8-1)*half,h+4.473+1.317*(1-(i/8-1)**2),0]
 for(let j=0;j<16;j++){
  for(const y of [0,.493,.989])q.bar(p(j,y),p(j+1,y),.078,.068,steel)
  q.bar(p(j,j%2),p(j+1,(j+1)%2),.042,.047,steel)
  q.box(p(j,0)[0],p(j,.49)[1],0,.052,1.021,.064,steel)
 }
}
function stall(q,w,n,paint){
 const s=w/n
 for(let j=0;j<n;j++){
  const x=s*(j+.5-n/2),b=q.at(x,q.hill(x,.71)+.142,0)
  const c=j%3===2?0x74848d:paint
  b.block(0,-.365,s-.041,1.692,-.16,2.481,0x565449)
  b.panel(0,1.378,.507,s-.19,1.963,j%3?0x45473d:0x777569)
  b.face([[-s*.5,2.822,-1.317],[-s*.5,2.546,1.897],[s*.5,2.546,1.897],[s*.5,2.822,-1.317]],c)
  b.box(0,2.421,1.865,s-.01,.241,.077,c)
  b.box(-s*.48,1.284,1.596,.077,2.601,.079,steel)
  b.box(0,.413,1.137,s-.341,.886,.792,j%2?0x746755:0x516c5d)
  for(let k=-2;k<=2;k++){
   const u=k*s*.164
   b.box(u,.923,1.137,s*.148,.183,.656,0x9c7f55)
   const a=[0x9e5335,0xbd9145,0x70833c,0x526c38,0xb28253]
   for(const z of [.984,1.295])b.pole(u,z,.984,1.144+.132*rand(k+4+j*31),s*.064,a[(2+j+k)%5],5,1,s*.044)
  }
 }
}
function yellowGate(q){
 const yellow=0xd1a337,red=0x914034
 for(const k of [-1,1]){
  q.box(k*3.715,1.617,0,4.474,3.591,.475,yellow)
  q.box(k*1.597,1.783,.101,.283,3.902,.622,yellow)
  for(let j=0;j<2;j++){
   const x=k*(2.719+j*2.174)
   q.panel(x,2.261,.273,1.397,1.368,0x566064,5)
   q.panel(x,2.417,.296,1.377,.069,cream)
   q.face([[x-1.134,3.353,.236],[x+1.134,3.353,.236],[x,4.252,.236]],yellow)
   for(const m of [-1,1])q.bar([x,4.287,.15],[x+1.127*m,3.4,.15],.676,.156,red)
  }
 }
 for(let i=0;i<12;i++){
  function pt(j,r){return [sin(PI*(j/12-.5))*r,3.142+cos(PI*(j/12-.5))*r,.234]}
  q.face([pt(i,1.402),pt(i+1,1.402),pt(i+1,1.739),pt(i,1.739)],yellow)
 }
 q.box(0,3.139,.342,3.561,.371,.672,red)
 q.box(0,1.472,-.074,2.948,3.006,.115,0x373d37)
 q.box(0,3.612,.148,3.053,.66,.211,yellow)
 for(let k=-2;k<=2;k++)q.box(.483*k,4.004,.099,.035,.692,.053,iron)
 q.box(12.841,1.185,-.094,13.634,2.733,.294,0xc6bda4)
 q.box(12.841,2.577,-.094,13.712,.166,.406,0x8a8275)
 q.panel(12.869,1.442,.074,6.615,.917,0x8b4335)
}
function courtWall(q,w,n){
 const s=w/n
 for(let j=0;j<n;j++){
  const x=s*(j+.5-n/2),p=q.at(x,q.hill(x,0)+.14,0)
  p.block(0,0,s+.004,.27,-.402,2.526,0xc3bba4)
  p.box(0,2.574,0,s+.03,.148,.431,0x887965)
  p.box(-s*.492,1.32,0,.286,3.012,.365,0xb4aa91)
  p.panel(0,1.756,.159,s*.406,.491,0x525951)
  for(let l=-2;l<=2;l++)p.panel(l*s*.071,1.756,.174,.041,.504,steel)
 }
}
export function east23Lanes(at,{tile,road,crossing,diamond,grate,litter,walkingSign}){
 const qipan=road('w303897683',1),shao=road('w396640246',1),yi=road('w621238422',0),cheng=road('w621238421',0)
 // Chengdun Road. Keep the clear opening of the former market truss,
 // with a short canopy on either side, away from the existing crossings.
 truss(at(-391.437,1921.421,-PI/2))
 stall(at(-404.854,1914.7),22.164,5,0x446982)
 stall(at(-400.286,1927.94,PI),18.083,4,0x536e7b)
 for(const [x,z,a] of [[-390.68,1927.41,PI],[-395.344,1914.812,0],[-405.206,1927.313,PI]]){
  const q=at(x,z,a)
  q.pole(0,1.971,-.26,2.381,.044,iron,6)
  q.pole(0,1.971,2.098,2.537,1.16,x<-401?0x9c5053:0x547c78,8,1,.104)
 }
 tile(at(-401.521,1915.121),0,0,25.39,3.11,.139,0xa69d8b,9)
 tile(at(-400,1927.67),0,0,24.22,3.752,.144,0xaba090,9)
 // A wall with vent lights bounds the eastern edge of the school.
 courtWall(at(-365.347,1712.43,PI*.5+.013),116.12,24)
 const n=at(...shao(1682.442))
 crossing(n,8.022)
 for(const z of [1660,1756,1848,2010,2121,2206]){
  const p=at(...shao(z))
  diamond(p.at(0,0,1.749))
  grate(p,-3.552,-3.834)
 }
 for(const z of [1811,1909,1953,2013,2048,2133,2224]){
  const p=at(...shao(z))
  tile(p,0,-8.707,23.71,6.149,.146,0x9d978d,9)
  tile(p,0,-6.413,23.68,.238,.173,0xc3aa83,9)
 }
 yellowGate(at(-81.923,1867.732,-.065))
 for(let x=-351.78;x<96;x+=7.21){
  if([[-305,-287],[-111,-102]].some(([a,b])=>x>a&&x<b))continue
  tile(at(...yi(x)),0,0,3.16,.123,.187,0xca9c56)
 }
 for(let x=-860;x<-408;x+=7.47){
  if(x>-793&&x<-775)continue
  tile(at(...cheng(x)),0,0,3.317,.122,.181,0xc09a61)
 }
 for(const x of [-321,-288,-252,-202,-143,-83,-37,20,68]){
  const u=at(...yi(x))
  grate(u,0,2.927)
  tile(u,0,6.041,15.421,5.296,.143,0xaaa390,9)
 }
 for(const z of [1739,1798,1914,2068,2189]){
  const q=at(...qipan(z))
  diamond(q.at(0,0,1.784))
  grate(q,-2.631,-3.791)
 }
 for(const [a,b] of [[1929,1970],[1994,2026],[2049,2102],[2108,2163],[2168,2222]]){
  const q=at(...qipan((a+b)*.5))
  tile(q,0,-10.832,b-a,7.153,.158,0xa39788,9)
  tile(q,0,-8.933,b-a,.298,.185,0xbda37e,9)
  const n=round((b-a)/6.02)
  for(let j=0;j<n;j++){
   const x=(b-a)*((j+.5)/n-.5)
   tile(q,x,-3.425,(b-a)/n-.19,.088,.228,paint)
   tile(q,x-(b-a)/(2*n),-3.71,.089,.596,.228,paint)
  }
 }
 const gate=at(103.581,2040.1,-PI/2)
 tile(gate,-3.31,-2.82,11.858,10.798,.169,0xa89885,9)
 tile(gate,0,2.817,5.22,2.613,.185,0x9b9185,9)
 litter(at(105.646,2051.535,-PI/2))
 walkingSign(at(-370.712,1678.229,PI))
}
