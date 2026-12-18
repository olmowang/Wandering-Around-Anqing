// Existing roofs in the north street-wall east of the lane. No inferred use or address.
import {max,min,polyArea,tint,triangles} from './architecture.mjs'
import {split} from './geometry.mjs'
const profiles=[
 {wall:0xa5a5a1,roof:0xb1b3ae,lip:0xc6c8c4,gl:0x455563,
  bands:[[-.48,-.34,0xc5c7c3],[-.31,-.17,0xb7bbb9],[-.14,.02,0xc8cac5],[.05,.21,0xb9bdbb],[.24,.40,0xc9cbc6]]},
 {wall:0xaba79d,roof:0xaca89e,lip:0xc6c4ba,gl:0x4c5960,
  bands:[[-.52,-.20,0x9c9a93],[-.14,.17,0xb4b0a6],[.19,.52,0xc1c0b9]]}
]
function strip(f,tris,axis,lo,hi,y,color, z0=null,z1=null){
 for(let p of tris){
   let q=split(p,v=>v[axis]-lo,true)
   if(q.length<3)continue
   q=split(q,v=>v[axis]-hi,false)
   if(q.length<3)continue
   if(z0!==null)q=split(q,v=>v[1]-z0,true)
   if(q.length<3)continue
   if(z1!==null)q=split(q,v=>v[1]-z1,false)
   if(q.length>2&&Math.abs(polyArea(q))>.006)f.flat(q,y,color)
 }
}
export function renminQingEastTerrace({f,rings,base,h,lv,opts}){
 const p=profiles[opts.profile], ring=rings[0].map(a=>f.inv(...a)), eave=h-.31
 const xs=ring.map(a=>a[0]), zs=ring.map(a=>a[1]), mid=(min(...xs)+max(...xs))/2, w=max(...xs)-min(...xs)
 const zm=(min(...zs)+max(...zs))/2, dep=max(...zs)-min(...zs)
 f.m.prism(rings,f.y+base,f.y+eave,p.wall,p.roof)
 const tris=triangles([ring])
 for(const [a,b,c] of p.bands){
   if(opts.profile===0)strip(f,tris,1,zm+a*dep,zm+b*dep,eave+.044,c)
   else strip(f,tris,0,mid+a*w,mid+b*w,eave+.044,c)
 }
 if(opts.profile===1)strip(f,tris,0,mid+.08*w,mid+.22*w,eave+.079,0x577195,zm+.18*dep,zm+.52*dep)
 const ground=min(3.88,h*.34), level=(eave-ground-.18)/max(1,lv-1)
 for(let k=0;k<ring.length;k++){
   const q=f.edge(ring[k],ring[(k+1)%ring.length]), v=q.width, face=opts.faces.includes(k)
   if(v<.6)continue
   q.block(0,-.058,v,.168,eave-.085,eave+.15,p.lip)
   q.block(0,-.032,v,.204,eave+.13,eave+.242,tint(p.lip,.98))
   if(v<2.7)continue
   const n=Math.max(1,Math.round(v/(face?3.9:5.3))), slot=v/n
   if(face){
     q.block(0,.065,v,.16,ground-.29,ground-.02,tint(p.gl,.79))
     q.block(0,.077,v,.18,ground+.10,ground+.23,tint(p.lip,.86))
   }
   for(let j=0;j<n;j++){
     const x=slot*(j+.5)-v/2
     if(face){
       const ww=slot*(j%3===1?.76:.82)
       q.panel(x,ground*.46,.035,ww,ground*.81,tint(p.gl,.76+.08*(j%3)))
       q.panel(x,ground*.46,.062,.053,ground*.78,tint(p.lip,.78))
       q.box(x,ground*.83,.07,ww,.08,.08,tint(p.lip,.86))
     }
     for(let l=0;l<lv-1;l++){
       const y=ground+level*(l+.57), ww=slot*(face?.70:.49), hh=level*(face?.56:.51)
       q.panel(x,y,.035,ww+.10,hh+.095,tint(p.lip,.87))
       q.panel(x,y,.053,ww,hh,tint(p.gl,.91+.035*((l+j)%4)))
       if(face){
         q.box(x,y-hh*.50,.069,ww+.24,.09,.12,p.lip)
         q.panel(x,y,.074,.055,hh,tint(p.lip,.8))
       }
     }
   }
 }
}
