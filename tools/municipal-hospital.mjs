// Renmin Road 352: municipal hospital outpatient building, south campus.
// Massing and palette are reconstructed from reference, not survey dimensions.
import {cos,sin,max,round,PI,polyArea,tint} from './architecture.mjs'
const tile=0xbab09d,trim=0xc3baa6,shadow=0x756c5d,glass=0x4e6980,roof=0x8f8981
const podiumY=19.8
function roundRing(x,z,w,d,r){
 const ends=[[1,1,0],[-1,1,PI/2],[-1,-1,PI],[1,-1,3*PI/2]]
 return ends.flatMap(([u,v,a])=>Array.from({length:5},(_,i)=>{
  const t=a+PI*i/8
  return [x+u*(w/2-r)+r*cos(t),z+v*(d/2-r)+r*sin(t)]
 }))
}
function bands(f,ring,base,top,levels,{tower=false}={}){
 // Edges run clockwise in plan so Frame.edge faces out, including rounded bays.
 const path=polyArea(ring)>0?[...ring].reverse():ring
 for(let i=0;i<path.length;i++){
  const p=path[i],q=path[(i+1)%path.length],face=f.edge(p,q),w=face.width
  if(w<.65)continue
  const bays=max(1,round(w/(tower?1.80:2.85))),pitch=(top-base)/levels
  for(let j=0;j<levels;j++){
   const y=base+j*pitch,windowStart=y+pitch*(tower?.29:.27),windowEnd=y+pitch*(tower?.78:.79)
   face.block(0,.078,w,.157,y+.10,y+.24,j===0&&!tower?shadow:trim)
   face.block(0,.053,w,.110,windowStart,windowEnd,tint(glass,1+.03*((j+i)%3)))
   face.block(0,.078,w,.157,windowEnd,windowEnd+.12,trim)
   if(w>=3.5)for(let b=1;b<bays;b++)
    face.block((b/bays-.5)*w,.12,.062,.054,windowStart,windowEnd,trim)
  }
 }
}
export function municipalHospital({f,rings,base,h,opts}){
 const [x,z,w,d]=opts.tower
 const r=f.at(x,0,z)
 const body=roundRing(0,0,w,d,2.6)
 // Preserve the existing base outline; no inferred additions into the entrance plaza.
 f.m.prism(rings,f.y+base,f.y+podiumY,tile,roof)
 bands(f,rings[0].map(p=>f.inv(...p)),0,podiumY,5)
 r.prism(body,podiumY-.04,h-2.15,tile,roof)
 bands(r,body,podiumY,h-2.15,10,{tower:true})
 // Recessed dark crown behind the projecting slab and its shallow support rhythm.
 r.prism(roundRing(0,0,w-1.5,d-1.5,2.3),h-2.17,h-.66,shadow,roof)
 for(const k of [-1,1])for(let i=1;i<12;i++)
  r.block((i/12-.5)*(w-1.8),k*(d/2-.34),.24,.46,h-2.15,h-.66,trim)
 r.prism(roundRing(0,0,w+1.8,d+1.6,2.7),h-.66,h,trim,roof)
 // The hospital name is legible above the roof in the 2020 view
 // from the Yicheng crossing. Keep the rear and podium unlabelled.
 const sign=r.at(0,h,d*.5-.671)
 for(let j=-5;j<=5;j++)sign.box(j*3.148,1.031,0,.097,2.237,.118,0x6e6863)
 for(const y of [.38,1.752])sign.box(0,y,.113,31.6,.077,.123,0x857a71)
 sign.text('安庆市立医院',1,1.693,.325,26.78,3.249,0x4f575b,0,{edge:true})
 sign.box(-14.63,1.661,.22,.64,2.682,.116,0xa23831)
 sign.box(-14.63,1.661,.231,2.694,.64,.121,0xa23831)
 // A narrow entry canopy on the forecourt elevation.
 // Offset the porch toward Yicheng Road to clear the low west return.
 const wall=rings[0],q=f.edge(f.inv(...wall[2]),f.inv(...wall[3])).at(6.86,0,0)
 const g=q.hill(0,.628)+.194
 q.box(0,g+4.154,.958,19.261,.421,2.482,0xc8c3b4)
 q.box(0,g+3.915,1.027,19.337,.186,2.39,0x506675)
 q.box(0,g+3.726,2.116,18.648,.046,.128,0xf7e2b9,0,7)
 for(let j=-2;j<=2;j++){
  const x=j*3.651
  q.box(x,g+1.873,.252,3.427,3.681,.249,glass,0,5)
  for(const k of [-1,0,1])q.box(x+k*1.662,g+1.862,.381,.074,3.768,.132,trim)
  q.box(x,g+2.84,.427,3.38,.102,.075,trim)
  if(j)q.box(x,g+2.01,1.651,.383,4.09,.467,tile)
 }
 // Narrow vertical glazed accents.
 for(const u of [w*.105,-w*.44]){
  r.pole(u,d*.50,podiumY,h-2.22,.58,glass,12)
  for(let i=1;i<10;i++){
   const y=podiumY+i*((h-2.15-podiumY)/10)
   r.pole(u,d*.50,y-.12,y+.075,.62,trim,12)
  }
 }
}
