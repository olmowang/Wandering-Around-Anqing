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
 // Narrow vertical glazed accents are part of the tower composition, not lettered signs.
 for(const u of [w*.105,-w*.44]){
  r.pole(u,d*.50,podiumY,h-2.22,.58,glass,12)
  for(let i=1;i<10;i++){
   const y=podiumY+i*((h-2.15-podiumY)/10)
   r.pole(u,d*.50,y-.12,y+.075,.62,trim,12)
  }
 }
}
