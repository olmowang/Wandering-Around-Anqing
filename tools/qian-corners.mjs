// Surveyed in the frame of the arch looking back towards Tianhougong Jie.
// Street elevations use two oblique photos and one video still. The roofs,
// back elevations, light-wells and materials away from the camera are estimates.
import {Frame,polyArea,PI,tint,rand,H,cos,sin} from './architecture.mjs'
const {max,min,round}=Math
const weathered=0xada79b,metal=0x565750,soot=0x4c4238,milk=0xd4cec1
const direction=-1.19233648
export const returnWalls={
 'oc-jscorner-1118':[0xc5b9a8,0x8a8781,0xb28c43],
 'oc-jscorner-1119':[0xc9b9a7,0x8d8b89,0x8b463c],
 'oc-qian-1018':[0xe0d1bb,0x85807a,0x72352d],
 'oc-qian-1016':[0xc4b9a7,0x887974,0x526346]
}
function windows(g,y,w,h,k,open,guard){
 const frame=k===1?0x7d7464:0x837f73
 g.box(0,y,.041,w+.12,h+.113,.123,frame)
 g.panel(0,y,.107,w,h,k?0x4c5556:0x3b444a,5)
 g.box(0,y-h*.5-.04,.153,w+.289,.101,.376,tint(milk,.921))
 g.box(0,y+h*.5+.085,.129,w+.347,.123,.34,tint(milk,.986))
 const n=w>2.8?5:w>1.51?3:2
 if(open)g.panel((open-.5)*w/n-w*.5,y,.121,w/n,h,0x242720,5)
 for(let i=0;i<=n;i++)g.box((i/n-.5)*w,y,.133,.044,h+.044,.053,weathered)
 g.box(0,y+h*.215,.146,w,.039,.062,weathered)
 if(guard){
  const bars=Math.round(w/.174)
  for(let j=0;j<=bars;j++)g.box((j/bars-.5)*w,y-.119,.26,.014,h-.237,.017,metal)
  for(let s of [.36,-.442])g.box(0,y+s*h-.042,.257,w+.092,.032,.05,metal)
 }
}
function compressor(b,x,y){
 b.box(x,y,.192,.766,.526,.407,0xbcb9ad)
 b.box(x+.013,y-.19,.225,.879,.056,.48,0x807869)
 b.beam([x-.119,y,.372],[x-.119,y,.401],.186,0x545658,12,1,.189,true)
 for(let a=-2;a<=2;a++)b.box(x-.117,y+a*.063,.406,.322,.015,.013,0x98978f)
}
function storefront(b,y,h,w,c,tag){
 const n=max(1,round(w/4.66)),piece=w/n,base=y+h
 const p=b.at(0,y,.029)
 p.box(0,.083,.15,w,.163,.46,weathered)
 p.box(0,h-.428,.114,w,.877,.308,c)
 p.box(0,h+.094,.209,w+.06,.151,.675,metal)
 p.box(0,h-.884,.144,w,.083,.517,soot)
 const H=h-.993
 for(let i=0;i<n;i++){
  const q=p.at((i+.5)*piece-w*.5,0,.017)
  q.panel(0,H*.5+.108,.093,piece-.091,H,0x273034,5)
  for(let j=0;j<4;j++){
   const u=(j+.5)*piece/4-piece*.5
   q.panel(u,H*.5+.104,.117,piece*.25-.069,H-.166,(i+j+tag)%3?0x344043:0x444844,5)
   q.box(u,H*.739,.146,piece*.25,.046,.057,weathered)
   q.box(u,.32,.124,piece*.25-.045,.412,.046,0x564e42)
  }
  for(let j=0;j<=4;j++)q.box(piece*(j/4-.5),H*.5+.112,.158,j===0||j===4?.131:.042,H+.081,.107,metal)
  if(i)q.box(-piece*.5,.5*h-.415,.189,.258,h-.851,.338,weathered)
  if(tag&&n<4){
   // No real tenant or business names. Raised edge around the old fascia.
   const L=piece-.372
   for(let s of [-1,1])q.box(0,h-.457+s*.306,.268,L,.02,.014,0xd5c796)
  }
 }
}
function medallion(b,h,w){
 const r=min(.621,w*.113),start=.149
 b.beam([0,h,start-.082],[0,h,start],r,milk,22,1,r,true)
 b.beam([0,h,start],[0,h,start+.039],r*.801,0x30302c,22,1,r*.801,true)
 for(let j=-1;j<=1;j++)for(let side=0;side<2;side++){
  const d=2*r*(j?.672:.808)
  b.box(side?0:j*r*.33,h+(side?j*r*.33:0),start+.067,side?d:.045,side?.045:d,.049,0xbab1a2)
 }
}
export function cornerReturn(mesh,id,key,rings,g,floor,h,n){
 const [wall,roof,board]=returnWalls[key]
 const f=new Frame({mesh,lod:2},0,g,0,0).set(2,212,id)
 const points=rings[0].slice()
 if(polyArea(points)>0)points.reverse()
 const slim=key.endsWith('1018'),central=key.endsWith('1118')
 const ground=min(3.727,h*.49),top=h-.458,rise=(top-ground)/(n-1)
 f.prism(points,floor-g,top,wall,roof)
 const x=points.reduce((s,p)=>s+p[0],0)/points.length,z=points.reduce((s,p)=>s+p[1],0)/points.length
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length],e=f.edge(a,b),w=e.width
  if(w<.27)continue
  const forward=cos(e.a-direction-PI)
  const face=forward>.591||-sin(e.a-direction)*(slim?1:-1)>.844
  const cap=face?milk:weathered
  e.box(0,h-.262,-.062,w,.517,.145,wall)
  e.box(0,h-.021,-.058,w+.064,.099,.247,cap)
  e.box(0,top-.058,.078,w+.06,.127,.282,weathered)
  if(w<1.21)continue
  if(face){
   const y=H(e.x,e.z)-g+.129
   storefront(e,y,ground-y,w-.119,board,id%3)
   e.box(0,ground+.268,.062,w,.174,.182,tint(wall,.81))
  }
  let count=max(1,round(w/(face?3.557:4.315))),pitch=(w-.375)/count
  for(let j=1;j<n;j++){
   const y=ground+rise*(j-.5)
   if(!face&&w<2.5)continue
   for(let k=0;k<count;k++){
    const u=(k-(count-1)*.5)*pitch,rnd=rand(id*13+i*391+j*19+39*k),q=e.at(u,0,0)
    if(central&&j===n-1&&forward>.665&&k===0){
     q.box(0,y-.145,.105,pitch-.018,rise-.278,.109,0xc5bba8)
     medallion(q,y+.171,pitch+.115);continue
    }
    const full=face&&((slim&&j===1)||key.endsWith('1119')&&j===2)
    const span=full?pitch-.194:min(pitch*.624,2.17)
    windows(q,y,span,rise*(full?.645:.525),rnd>.591?0:1,rnd>.756?2:0,face&&(full||j===1||rnd<.211))
    if(pitch>2.99&&face&&rnd<.371)compressor(e,u+.25,y-.5*rise*.533-.376)
    if(full)q.box(0,y-.383*rise,.126,pitch-.053,.276,.34,weathered)
   }
  }
  if(face&&w>3.25){
   const d=w*.5-.09
   e.pole(-d,.099,.175,top-.1,.055,0x887e6a,6)
   for(let j=.8;j<top;j+=2.05)e.pole(-d,.099,j,j+.047,.073,0x706c5f,6)
  }
 }
 const a=f.at(x,top,z,direction)
 a.box(0,.684,0,2.577,1.383,2.896,tint(wall,.843))
 a.box(0,1.421,0,2.902,.128,3.173,roof)
 a.box(-.188,.684,1.479,.943,1.348,.077,soot)
}
