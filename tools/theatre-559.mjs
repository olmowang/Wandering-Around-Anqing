// 人民路559号人民剧院，按可辨街景与俯视轮廓区分入口、红顶礼堂、后侧低体量。
import {split,triangles,polyArea} from './geometry.mjs'
const stone=0xb5afa3,zinc=0x58595a
const orient=p=>polyArea(p)<0?p:[...p].reverse()
export function theatre559({f,base,h,opts}){
 const head=opts.head,hall=opts.hall,rear=opts.rear
 if(head?.length!==4||hall?.length!==6||rear?.length!==4)throw Error('559: need reviewed three-part site geometry')
 const m=f.m,e=h-2.9, y=f.y
 // Remove the flush face at the street. Glass and the full opening returns replace it.
 const shell=orient(head)
 for(let i=0;i<shell.length;i++){
  const a=shell[i],b=shell[(i+1)%shell.length]
  if((a===head[0]&&b===head[1])||(a===head[1]&&b===head[0]))continue
  m.wall(a,b,y+base,y+10.85,0xaaaeb0)
 }
 m.flat([shell],y+10.85,0x494d52)
 m.prism([orient(hall)],y+base,y+e,stone,null)
 m.prism([orient(rear)],y+base,y+8.4,0x8e8d88,zinc)
 const center=[-2028.65,2498.2],offset=([x,z])=>.88*(x-center[0])+.475*(z-center[1])
 const H=p=>y+e+(h-e)*Math.max(0,1-Math.abs(offset(p))/12.9)
 for(const half of [true,false]){
  const ring=orient(split(hall,offset,half))
  for(const t of triangles([ring])){
   const a=t.map(p=>[p[0],H(p),p[1]]),[q,r,s]=a
   const ny=(r[2]-q[2])*(s[0]-q[0])-(r[0]-q[0])*(s[2]-q[2])
   m.face(ny>=0?a:a.reverse(),half?0xa65239:0x9d4d35,3)
  }
  for(let i=0;i<ring.length;i++){
   const a=ring[i],b=ring[(i+1)%ring.length]
   if(Math.abs(offset(a))+Math.abs(offset(b))<.001)continue
   const L=y+e,R=H(a),S=H(b)
   if(R+S>L*2+.006)m.panel(a,b,L,R,L,S,stone)
  }
 }
 const q=f.edge(f.inv(...head[1]),f.inv(...head[0]))
 const w=q.width,n=f.med?12:6,s=w/n
 const rail=0x38424a,bright=0xaeb1ae,blue=0x4c6370
 const recessed=(l,r,b,t,d,c)=>{
  q.panel((l+r)/2,(b+t)/2,-d,r-l,t-b,c,5)
  q.face([[l,b,0],[r,b,0],[r,b,-d],[l,b,-d]],0x757c80)
  q.face([[l,t,-d],[r,t,-d],[r,t,0],[l,t,0]],0x373d41)
  q.face([[l,b,0],[l,b,-d],[l,t,-d],[l,t,0]],0x676e70)
  q.face([[r,b,-d],[r,b,0],[r,t,0],[r,t,-d]],0x656b6d)
 }
 // Street photo: ribbed fascia over vertical spandrel seams, deep lower transom and pale square piers.
 q.block(0,-.11,w,.22,7.61,10.12,0xb49f8f)
 for(const y of [8.498,9.314])q.box(0,y,.028,w,.026,.037,0x796d61)
 q.box(0,3.949,.811,w-.317,.342,2.046,0x938474)
 q.box(0,4.164,.877,w-.108,.144,2.132,0xbfaf9a)
 q.box(0,3.791,1.786,w-.367,.074,.208,0x5f574e)
 for(let j=-5;j<=5;j++){
  const x=j*w/12
  q.pole(x,1.352,3.717,3.776,.115,0xffdfac,8,7)
  q.bar([x,5.572,.042],[x,4.229,1.598],.035,.051,0x595d5e)
 }
 q.box(0,.105,.493,w+.028,.219,1.221,0xaaa192)
 for(let j=0;j<3;j++)q.box(0,.06-.077*j,1.208+j*.376,w-.24,.167,.389,0xb2ab9e)
 for(let j=-2;j<=2;j++){
  const a=q.at(j*4.816,0,.088)
  for(const u of [-1,1]){
   a.box(u*1.429,1.951,0,.122,3.549,.23,0xc3b6a6)
   a.box(u*.078,1.396,-.157,.046,.682,.139,0xa8997d)
   a.panel(u*.723,1.406,-.178,1.346,.085,0xb6755c)
  }
  a.box(0,2.942,-.105,2.932,.128,.282,rail)
 }

 q.block(0,-.10,w,.20,10.12,10.85,bright)
 q.box(0,10.83,-.11,w+.06,.05,.27,0x898c88)
 if(f.med)for(let j=0;j<10;j++)for(let k=0;k<5;k++){
  const x=w*((j+.55)/10-.5)+(k-2)*.118
  q.box(x,10.42,.038,.033,.45+.035*(k%2),.07,0x969a96)
 }
 q.block(0,-.056,w,.25,3.67,4.12,rail)
 q.block(0,-.06,w,.17,7.49,7.75,rail)
 q.block(0,-.08,w,.18,base,base+.25,0x898987)
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*w
  q.box(x,5.79,-.11,.11,3.38,.24,rail)
  q.box(x,8.89,.021,.105,2.46,.058,rail)
  if(i%(f.med?3:2)===0)q.block(x,-.215,.26,.43,base+.22,3.69,0xbfc0bb)
  if(i===n)break
  recessed(x+.055,x+s-.055,4.18,7.42,.21,blue)
  recessed(x+.085,x+s-.085,base+.31,3.58,.37,0x344b59)
  if(f.med){
   q.box(x+s*.5,5.80,-.178,.043,3.22,.07,0x8b9698)
   q.box(x+s*.5,7.08,-.179,s-.12,.045,.061,0x899698)
   q.box(x+s*.5,(base+.31+3.58)/2,-.294,.06,3.58-base-.31,.09,0x7e8686)
  }
 }
 if(f.med){
  const title='人民剧院',k=w*.105
  for(let i=0;i<title.length;i++){
   const x=(i-1.5)*k
   q.box(x-.31,11.23,-.34,.039,.73,.045,0x666464)
   q.box(x+.31,11.23,-.34,.039,.73,.045,0x666464)
   q.box(x,11.44,-.34,.66,.041,.045,0x666464)
   q.text(title[i],x,11.39,-.30,1.94,1.267,0xb55936,0,{edge:true,neon:true})
  }
 }
}
