// Longshan Road 68 is not the Huishang Bank building on Renmin Road.
// Survey envelope and approximate storeys unchanged. Baidu's two street angles
// establish the west face only; the unobserved rear retains generic windows.
import {max,round,tint,ordinary,windows} from './street-walls.mjs'
export function longshanBranch({f,w,h,base,lv,wall,roof,rings}){
 const ring=rings[0].map(([x,z])=>f.inv(x,z)), top=h-.27
 const frame=0x96999a,glass=0x465a58,upperGlass=0x526564,light=0xded6bd
 f.prism(ring,base,top,wall,roof)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length]
  if(Math.abs(a[1])+Math.abs(b[1])<.17)continue // handled in the road-facing frame
  const q=f.edge(a,b)
  if(q.width>3.7)ordinary(q,0,.28,top-.27,.018,q.width-.41,max(1,round(q.width/3.8)),lv,wall)
  q.box(0,top+.061,.014,q.width,.197,.122,wall)
 }
 const L=-w/2+.19,R=w/2-.19,strip=3.74,stud=L+strip,W=R-stud
 const q=f.at((stud+R)/2,0,0),rows=max(1,lv-1),doors=4.05
 // One pale stone lateral pier and tall reflective grid above the commercial base.
 f.block(L+strip/2,.023,strip,.152,base,top-.07,light)
 for(let j=1;j<rows;j++){
  const y=doors+(top-doors)*(j+.36)/rows
  windows(f,L+strip*.64,y-.51,y+.64,.112,1.05,2,1,glass)
 }
 q.panel(0,(doors+top)*.5,.038,W,top-doors,upperGlass)
 const cols=9
 for(let j=0;j<rows;j++){
  const a=doors+(top-doors)*j/rows,b=doors+(top-doors)*(j+1)/rows
  for(let i=0;i<cols;i++){
   const u=(i+.5-cols*.5)*W/cols,col=tint(upperGlass,.91+((i*11+j*5)%7)*.027)
   windows(q,u,a+.109,b-.108,.077,W/cols-.061,1,2,col)
  }
  q.box(0,b-.04,.117,W+.022,.086,.133,frame)
 }
 for(let i=0;i<=cols;i++)q.box((i/cols-.5)*W,(doors+top)*.5,.123,.079,top-doors,.151,frame)
 q.box(0,top+.049,.091,W+.13,.168,.198,wall)
 // Ground-level glazing, double doors, fascia and the lower red display band.
 q.panel(0,1.573,.058,W,3.29,0x353e3f)
 for(let i=0;i<8;i++){
  const u=(i-3.5)*W/8
  windows(q,u,.21,3.08,.101,W/8-.114,2,2,glass)
  q.box(u-W/16,1.64,.172,.099,3.12,.168,frame)
 }
 q.box(0,3.554,.224,W+.167,.991,.462,0xdfded5)
 q.box(0,3.033,.26,W+.21,.102,.533,0x992e32)
 q.text('中国银行',-5.884,3.54,.501,5.897,.826,0x282d2c,0,{edge:true})
 q.text('BANK OF CHINA',3.51,3.568,.501,10.642,.735,0x333a3c,0,{modern:true,numerals:true})
 for(const [r,z,c]of [[.439,.491,0xa02f2c],[.321,.543,0xebe7d8]])q.beam([-9.781,3.53,z-.061],[-9.781,3.53,z],r,c,20,1,r,true)
 q.box(-9.781,3.53,.565,.081,.67,.039,0xa02f2c)
 q.box(-9.781,3.53,.588,.355,.361,.049,0xa02f2c)
 q.panel(-9.781,3.53,.617,.169,.162,light)
 q.box(0,2.738,.253,10.867,.444,.352,0x342d29)
 for(let i=-10;i<=10;i++)for(let k=0;k<3;k++)q.box(i*.49,2.629+k*.091,.447,.15+.182*Number((i+18+k)%2),.049,.038,0xd84c31,0,6)
 for(const k of [-1,1]){
  q.box(k*.978,1.258,.219,1.921,2.493,.145,0x3b5355,0,5)
  q.box(k*.11,1.171,.433,.047,.839,.076,frame)
  q.box(k*.987,1.253,.311,1.94,.078,.028,0xcf6349)
 }
 q.box(0,4.092,.231,W+.108,.132,.546,0xbebcb4)
 q.box(0,.118,.14,W,.218,.3,0xa5a29b)
}
