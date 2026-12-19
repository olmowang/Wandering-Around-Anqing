// The open stair at the Mozi end of Qingjie Street. Coordinates follow the
// surveyed shop edge. Widths, riser count and the hidden return are estimates.
import {Frame,tint,rand} from './architecture.mjs'
import {sash,ac,fascia} from './street-walls.mjs'
import {grille,shopWindow} from './market-fronts.mjs'
import {facesInClear} from './frontage-space.mjs'
const iron=0x3d3530,washed=0xc4bdb1,slate=0x565654,stone=0x8b8781
const blue=0x324f78
import {moziOrigin,returns} from './mozi-layout.mjs'
function bend(f){
 const n=19,rise=3.42/n
 // A quarter-circle flight. Both handrails follow the same angular
 // stations as the tread noses. The top opens directly onto the porch.
 const pt=(i,r)=>[11.76+Math.sin(i*Math.PI/(2*n))*r,4.96-Math.cos(i*Math.PI/(2*n))*r]
 const post=(i,r,y)=>{const [u,v]=pt(i,r);return [u,i*rise+y,v]}
 for(let i=0;i<n;i++){
  const y=rise*(i+1),wedge=[pt(i,2.36),pt(i,4.04),pt(i+1,4.04),pt(i+1,2.36)]
  f.prism(wedge,Math.max(-.31,y-.424),y,0x736858,tint(0xafaa9d,.93+rand(i)*.1),1,true)
  const [a,b]=wedge
  f.bar([a[0],y,a[1]],[b[0],y,b[1]],.054,.032,0xddd2be)
  for(const r of [2.397,3.999]){
   const u=post(i,r,.082),v=post(i,r,1.071)
   f.beam(u,v,i%4===0?.041:.024,iron,6)
   for(const h of [.11,.658,1.06])f.beam(post(i,r,h),post(i+1,r,h),h>1?.054:.027,iron,7)
   f.bar(post(i,r,-.151),post(i+1,r,-.151),.104,.233,iron)
  }
 }
 for(const r of [2.397,3.999])f.beam(post(n,r,-.02),post(n,r,1.067),.036,iron)
 for(const i of [3,9,15])for(const r of [2.45,3.938]){
  const [u,v]=pt(i,r)
  f.pole(u,v,-.34,i*rise-.067,.087,iron,6)
 }
}
function porch(f){
 f.block(14.723,5.613,3.233,1.323,-.399,3.42,stone,0xb4ac9e)
 const entry=f.at(14.97,3.42,6.16,Math.PI)
 entry.panel(0,1.198,.03,1.785,2.4,0x262721)
 for(const k of [-1,1]){
  entry.panel(k*.402,1.127,.072,.771,2.255,0x4a423a)
  entry.panel(k*.402,1.41,.094,.654,1.468,0x475658,5)
  entry.box(k*.098,1.03,.154,.036,.42,.064,0xc5b38a)
 }
 for(const x of [13.39,16.133]){
  f.block(x,4.973,.237,.24,-.33,5.997,washed)
  f.block(x,4.973,.39,.394,5.776,6.05,0x948878)
  f.box(x,4.84,5.61,.135,2.19,1.32,washed)
  f.box(x,3.892,5.61,.222,.955,1.32,stone)
 }
 f.box(13.736,3.875,5.02,.724,.917,.12,stone)
 f.box(13.736,4.377,5.02,.774,.103,.167,0xb7ac9a)
 f.box(14.756,6.059,5.267,3.375,.196,2.23,washed)
 f.box(14.756,6.174,5.267,3.711,.099,2.602,iron)
 f.box(14.756,5.915,5.352,.792,.069,.221,0xf7cf92,0,7)
 // Hipped tile canopy and raised ribs over the landing.
 const a=[12.84,6.24,3.846],b=[16.67,6.24,3.846],c=[16.67,6.24,6.68],d=[12.84,6.24,6.68]
 const p=[14.028,7.163,5.263],q=[15.482,7.163,5.263]
 for(const face of [[a,p,q,b],[b,q,c],[c,q,p,d],[d,p,a]])f.face(face,slate)
 for(const [l,r] of [[a,p],[b,q],[c,q],[d,p],[p,q]])f.beam(l,r,.088,0x393c3c,7)
 for(let i=0;i<=24;i++){
  const x=12.85+i*.159
  for(const z of [3.85,6.68])f.beam([x,6.263,z],[x+(14.756-x)*.622,7.179,5.263],.041,0x74706b,6)
 }
}
export function moziLanding({f,rings,base,h}){
 const [X,Z,a]=moziOrigin,q=new Frame(f.job,X,f.y,Z,a)
 const [l,r,t,b]=rings[0].map(p=>q.inv(...p)),s=q.hill(11.76,1.76)+.161
 const back=u=>l[1]+(r[1]-l[1])*(u-l[0])/(r[0]-l[0])
 const right=v=>r[0]+(t[0]-r[0])*(r[1]-v)/(r[1]-t[1])
 // The recess is carved out of this parcel. No wall behind the treads,
 // no cantilever over the alley and no changes to the neighbouring parcel.
 const shell=[l,r,t,[16.94,t[1]],[16.94,2.819],[16.53,3.771],[16.53,6.16],[11.657,6.16],[11.657,4.915],[9.886,4.915],[9.886,.667],b]
 if(back(11.657)<6.16||right(6.16)<16.53)throw Error('Mozi stair return beyond the shop')
 q.prism(shell,base,h-.138,0xb5b0a6,slate)
 const unit=q.at(0,s,0)
 bend(unit);porch(unit)
 // A clear bottom landing, accessible from the street and from the
 // return door. The low display panel sits outside the first tread.
 const side=unit.at(9.886,0,2.991,-Math.PI/2)
 side.panel(0,1.42,.04,2.904,2.816,0x54544f)
 for(const k of [-1,1]){
  side.panel(.679*k,1.343,.063,1.294,2.621,0x3b4e51,5)
  side.box(.144*k,1.19,.112,.047,.471,.049,0xd6c3a1)
 }
 side.box(0,2.95,.342,3.128,.151,.764,0x435947)
 side.box(0,2.772,.265,.619,.09,.151,0xe4c990,0,7)
 sash(side,0,4.863,.04,3.145,1.654,3,washed,0x4f5956)
 grille(side,0,4.866,3.15,1.727,.277)
 const board=unit.at(16.94,0,.529,Math.PI/2)
 board.box(1.203,2.19,.084,2.059,2.987,.177,0x5b5447)
 board.panel(1.203,2.19,.198,1.898,2.819,0xd5c6a8)
 board.panel(1.203,3.182,.231,1.823,.468,0x873f36)
 board.text('公 示 栏',1.203,3.164,.256,1.105,.312,0xe2d5ba)
 for(let j=0;j<2;j++){
  const x=.734+j*.931
  board.panel(x,1.924,.228,.813,1.731,0xd6d4c7)
  for(let i=0;i<13;i++)board.panel(x,2.594-i*.109,.26,.487+rand(i+j*5)*.197,.037,0x807965)
 }
 const shop=unit.at(5.067,0,.666,Math.PI)
 for(let j=0;j<3;j++){
  const x=(j-1)*3.197,bay=shop.at(x,0,0)
  shopWindow(bay,3.171,2.731,41+3*j)
  bay.block(1.544,.131,.136,.266,-.14,3.44,washed)
  sash(bay,0,4.97,.053,2.871,1.747,4,washed,0x44565d)
  grille(bay,0,4.97,2.902,1.877,.373)
  if(j===1)ac(bay,.91,3.837,.133)
  bay.box(0,6.066,.119,3.197,.221,.367,washed)
  bay.box(0,.017,.253,3.173,.126,.533,stone)
 }
 fascia(shop,-3.197,.025,3.211,3.131,.855,blue,.382)
 shop.text('美 术',-3.197,3.194,.46,1.71,.586,0xe7e2ce)
 for(const [i,c] of [0xa2443e,0xa79540,0x497754].entries())shop.box(1.598,2.947+i*.218,.321,6.352,.192,.56,c)
 shop.box(1.598,3.598,.199,6.354,.477,.422,0xe0ddce)
 shop.text('便 利 店',1.598,3.598,.45,2.023,.421,0xb04b34)
 const end=unit.at(17.511,0,.652,Math.PI)
 end.panel(0,2.821,.031,1.12,5.655,0x87857f)
 end.panel(0,4.952,.054,.848,1.691,0xc8beaa)
 for(let j=0;j<3;j++)end.text('墨子巷'[j],0,5.459-j*.524,.096,.426,.428,0x443d31)
 // Return facing the parking court.
 const g=q.edge(r,t)
 for(let j=0;j<2;j++){
  const x=(j-.5)*3.425
  sash(g,x,4.821,.051,2.521,1.56,3,washed,0x455157)
  grille(g,x,4.821,2.557,1.62,.304)
  g.panel(x,1.752,.035,2.683,2.383,0x847f76)
  g.panel(x,1.752,.077,2.55,2.252,j?0xb6ad97:0xabbaa9)
  for(let i=0;i<5;i++)g.panel(x,2.192-i*.18,.1,1.624-j*.46,.065,0x736f5d)
 }
}
export function moziReturn(m,key,ring,g,top,seed,neighbours){
 const f=new Frame({mesh:m,lod:2,neighbours,inscriptions:m.inscriptions??=[]},0,g,0)
 // Only the ends turned towards the court. Preserve the existing historic
 // façades on Guohuo and Daobashi as well as the original clipped ridges.
 for(const j of returns[key])for(const q of facesInClear(f.edge(ring[j],ring[(j+1)%ring.length]),1.294,2.91)){
  const y=q.hill(0,.21)+.18,w=q.width-.216,N=Math.max(1,Math.round(w/3.956)),b=w/N
  const panel=q.at(0,y,.028),upper=top-y-3.633
  panel.panel(0,(top-y-.23)*.5,0,w,top-y+.23,key==='fr021'?0xd7caaf:0xbfb8ad)
  for(let i=0;i<N;i++){
   const x=(i-(N-1)/2)*b,p=panel.at(x,0,0),mode=(seed+i*13)%5
   p.box(0,-.036,.118,b-.015,.189,.415,0xa9a090)
   if(mode===2||mode===3){
    p.panel(0,1.319,.085,b-.273,2.652,mode===2?0x857968:0xb19d72)
    for(let k=1;k<23;k++)p.panel(0,.115*k,.118,b-.288,.032,0x726452)
   }else shopWindow(p,b,2.625,mode+23)
   const c=[0x415460,0x633b2d,0x887865,0x444c47,0x7c4837][mode]
   fascia(p,0,.032,3.014,b-.06,.724,c,.329)
   p.box(-b/2+.013,1.674,.161,.199,3.489,.34,0x766351)
   if(b>3.165&&mode!==3)p.text(['茶 叶','杂 货','布 艺','衣 饰','点 心'][mode],0,2.99,.401,b*.47,.455,0xe9d3a3)
   if(upper>1.2){
    const Y=3.564+upper*.49,W=b*.717,H=Math.min(upper*.759,1.735)
    sash(p,0,Y,.042,W,H,3,0x70513e,0x494d4d)
    if(key.startsWith('oc-c2'))grille(p,0,Y,W+.06,H+.207,.365)
    else for(let k=-3;k<=3;k++)p.box(k*W/8,Y,.125,.034,H,.051,0x685340)
    p.box(0,Y-H/2-.126,.13,W+.216,.12,.302,0xaa9676)
   }
   p.box(0,3.453,.218,b-.04,.091,.544,0x585046)
  }
 }
}
