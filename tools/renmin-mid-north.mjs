import {retailBay} from './renmin-shops.mjs'
// Three contiguous shops backed by a shared court, Renmin N between Jianshe and Yicheng.
// Keep every base ring, picking ID, and provisional storey count independently.
import {max,min,round,tint} from './architecture.mjs'
const shadow=0x4b4440,glass=0x495456,frame=0xaaa191
const profiles=[
 {wall:0xb6ab9a,roof:0x81786c,cap:0xcac6b7,recess:1.20,room:[-.20,-.23,.40,.54], rhythm:4.22},
 {wall:0xbab3a5,roof:0x716c63,cap:0xcac5b7,recess:.18,room:null,rhythm:3.58},
 {wall:0xb1a392,roof:0x7e756b,cap:0xcac3b2,recess:1.57,room:[-.23,-.17,.39,.57],rhythm:4.05}
]
function recess(q,{x,y0,y1,lo,hi,span,bay,s,glassTint,main,ground}){
 // Tessellate the opaque wall around apertures; nothing lies in front of the glass.
 // Quarter-metre returns are molded geometry, not color printed on a solid prism.
 const thickness=main?.42:.33
 const outward=main?.031:.014
 const z=(outward-thickness)*.5, d=outward+thickness
 const flank=(bay-span)*.5
 const face=(u,w,a,b,c)=>{
  if(w>.02&&b-a>.02)q.block(u,z,w,d,a,b,c)
 }
 const rand=glassTint-1
 const spandrel=tint(s.wall,1+rand*.36)
 face(x,bay,y0,lo,spandrel)
 face(x,bay,hi,y1,s.wall)
 for(const k of [-1,1])face(x+k*(span+flank)*.5,flank,lo,hi,tint(s.wall,1+k*rand*.31))
 const cavity=-thickness+.065
 q.block(x,cavity,span,.046,lo,hi,tint(glass,glassTint))
 const sill=main?.118:.084, jamb=main?.074:.062
 for(const k of [-1,1]){
  // Continuous wraps around the cheeks, sitting just within the opening.
  q.block(x+k*(span-jamb)*.5,-.019,jamb,main?.23:.19,lo+ .06,hi-.028,tint(s.cap,1-k*.055))
 }
 q.block(x,.040,span+.105,main?.27:.20,lo-.043,lo+.043,s.cap)
 q.block(x,.031,span+.086,main?.20:.16,hi-.032,hi+.057,tint(s.cap,.94))
 if(main){
  q.block(x,cavity+.037,ground?.068:.048,.095,lo+.052,hi-.052,frame)
  if(ground)q.block(x,cavity+.035,span-.15,.076,hi-.49,hi-.431,frame)
  // Thin separately modeled sill return below the stone lip; spaced surfaces avoid z-fighting.
  q.block(x,.078,span+.11,sill,lo-.116,lo-.069,tint(s.cap,.72))
 }
}
function bays(q,bottom,eave,levels,s,main){
 const w=q.width,n=max(1,round(w/(main?s.rhythm:4.35)))
 const widths=main?Array.from({length:n},(_,i)=>1+(i%4===0?-.075:i%3===2?.085:0)):Array(n).fill(1)
 const total=widths.reduce((a,b)=>a+b,0)
 const ground=main?3.89:3.46, step=(eave-ground)/max(1,levels-1)
 let left=-w*.5
 for(let i=0;i<n;i++){
  const bay=widths[i]/total*w,x=left+bay*.5
  left+=bay
  if(main&&w>16){
   recess(q,{x,y0:.02,y1:ground,lo:.21,hi:3.20+(i%3===1?.17:0),span:bay*(i%3===1?.68:.79),bay,s,glassTint:.85+.051*(i%5),main,ground:true})
   q.block(x, .078, bay*.83,.20, 3.36,3.49,tint(s.cap,.9))
   const shop=q.at(x,0,.063)
   retailBay(shop,bay-.068,shop.hill(0,.517)+.209,ground-.237,Math.abs(Math.round(q.x))+23*i,{awning:i%4===0,blade:i===2})
  }else{
   q.block(x,-.18,bay,.37,.02,ground,s.wall)
  }
  for(let j=0;j<levels-1;j++){
   const y=ground+j*step
   const span=bay*(main?(i%4===0?.66:.75):.48),mid=y+step*.58+(i%4===2?.035:0),hh=max(.55,step*(i===0?.46:.52))
   recess(q,{x,y0:y,y1:y+step,lo:mid-hh*.5,hi:mid+hh*.5,span,bay,s,glassTint:.91+.042*((i+j*2)%4),main,ground:false})
  }
 }
 if(!main)return
 q.block(0,.142,w,.33,ground-.25,ground+.065,shadow)
 for(let j=0;j<levels-1;j++){
  const y=ground+j*step
  q.block(0,.112,w,.31,y-.084,y+.105,s.cap)
  q.block(0,.191,w,.113,y+.061,y+.11,tint(s.cap,1.04))
 }
 q.block(0,.113,w,.32,eave-.27,eave-.07,s.cap)
}
export function renminMidNorth({f,rings,base,h,lv,opts}){
 const s=profiles[opts.profile], ring=rings[0].map(p=>f.inv(...p)),eave=h-s.recess
 const w=Math.max(...ring.map(p=>p[0]))-Math.min(...ring.map(p=>p[0])),d=Math.max(...ring.map(p=>p[1]))-Math.min(...ring.map(p=>p[1]))
 f.m.prism(rings,f.y+base,f.y+.04,tint(s.wall,.74),s.wall)
 f.m.prism(rings,f.y+eave-.185,f.y+eave,s.wall,s.roof)
 for(let i=0;i<ring.length;i++){
  const p=ring[i],v=ring[(i+1)%ring.length],q=f.edge(p,v)
  if(q.width<.5)continue
  const main=q.width>w*.65&&(p[1]+v[1])/2>d*.20
  bays(q,base,eave,lv,s,main)
  q.block(0,-.012,q.width,.29,eave-.125,eave+.237,tint(s.wall,.83))
  q.block(0,-.026,q.width,.41,eave+.22,eave+.31,s.cap)
 }
 if(s.room){
  // Pale rectangular edge enclosing a darker surface is legible in the oblique reference.
  // Low enclosure is a volumetric interpretation, not a count of enclosed rooms.
  const [u,v,wf,df]=s.room,x=w*u,z=d*v,span=w*wf,depth=d*df
  f.block(x,z,span,depth,eave,h-.24,tint(s.wall,.92),s.roof)
  for(const k of [-1,1]){
   f.block(x,z+k*depth*.49,span,.24,h-.34,h,s.cap)
   f.block(x+k*span*.49,z,.24,depth-.25,h-.34,h,s.cap)
  }
 }
 if(opts.profile===1){
  // Keep the middle deck lower and its rear service pieces discrete.
  for(const [x,z,span,depth] of [[-.32,-.33,.15,.13],[.12,-.30,.17,.14],[.31,-.28,.08,.105]])
   f.block(w*x,d*z,w*span,d*depth,eave,eave+.26,tint(s.roof,.81),tint(s.roof,1.20))
 }
}
