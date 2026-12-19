import {laneEdges} from './market-fronts.mjs'
// Two existing street-neighborhood roof envelopes. Trim depths and roof tones are aerial-based estimates.
import {split,polyArea,tint} from './geometry.mjs'
const profiles=[
 {wall:0xaaa397,roof:0x45484f,lip:0xaaa9a1,depth:.45,edge:3},
 {wall:0xa39b91,roof:0x4c5159,lip:0x637e9a,depth:1.05,edge:0}
]
export function qingEastLane({f,rings,h,base,opts,seed}){
 const p=profiles[opts.profile],r=rings[0]
 if(!p||rings.length!==1||r.length!==4||!Number.isFinite(h)||!Number.isFinite(base)||h<=base+.4)throw Error('qingEastLane requires fitted quad and height')
 const i=p.edge,j=(i+1)%r.length,q=f.edge(f.inv(...r[i]),f.inv(...r[j])),local=r.map(a=>q.inv(...a)),y=h-.155
 if(local.some(a=>a[1]>.002))throw Error('qingEastLane expected outward rear edge')
 const band=split(local,a=>a[1]+p.depth,true)
 if(band.length<3||Math.abs(polyArea(band))<=.01)throw Error('qingEastLane missing rear lip')
 f.m.prism(rings,f.y+base,f.y+y,p.wall,p.roof)
 q.prism(band,y-.012,h,tint(p.lip,.85),p.lip)
 laneEdges(f,r,h,seed,'shops')
}

// Notched ridge-edge envelope, independent of the previously reviewed rectangular pair.
export function qingNotchedRoof({f,rings,h,base,seed}){
 const r=rings[0]
 if(rings.length!==1||r.length!==7||!(h>base+.4))throw Error('qingNotchedRoof requires original fitted ring')
 const yaw=.60028, sx=Math.cos(yaw), sz=Math.sin(yaw), S=([x,z])=>(x+2281.42)*sx+(z-2505.63)*sz
 const west=split(r,p=>S(p)+5.8,false), red=split(split(r,p=>S(p)+5.8),p=>S(p)-1.1,false)
 const silver=split(split(r,p=>S(p)-1.1),p=>S(p)-10.55,false), dark=split(r,p=>S(p)-10.55)
 const bands=[west,red,silver,dark]
 if(bands.some(b=>b.length<3||Math.abs(polyArea(b))<1)||Math.abs(bands.reduce((a,b)=>a+Math.abs(polyArea(b)),0)-Math.abs(polyArea(r)))>.002)throw Error('qingNotchedRoof panels must exactly cover ring')
 const y=f.y+h
 f.m.prism(rings,f.y+base,y-.23,0xa59d91,0x6a6057)
 laneEdges(f,r,h,seed,'rear')
 const colors=[0x847d72,0x745953,0xa0a09a,0x535865]
 bands.forEach((b,i)=>f.m.prism([b],y-.24,y-[.115,.06,0,.13][i],tint(colors[i],.86),colors[i]))
}
