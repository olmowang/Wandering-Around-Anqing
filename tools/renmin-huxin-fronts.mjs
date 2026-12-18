// Four road-edge buildings west of Huxin Nanlu. All footprints and recorded levels remain as-is.
import {max,min,round,tint,polyArea} from './architecture.mjs'
import {split} from './geometry.mjs'
const profiles=[
 {wall:0xaea497,trim:0xbeb4a6,roof:0x5a5051,bay:4.36,glass:0x4d5358,shape:'hip'},
 {wall:0xb0a08d,trim:0xc1b5a4,roof:0x6c605b,bay:4.36,glass:0x525655,shape:'rib'},
 {wall:0xaab0ad,trim:0xbbbbb1,roof:0x5e6d82,bay:3.72,glass:0x505c65,shape:'split'},
 {wall:0xa09487,trim:0xb5aba0,roof:0x655c58,bay:4.43,glass:0x4c5153,shape:'corner'}
]
function facade(q,h,lv,profile,front){
 const w=q.width,n=max(1,round(w/(front?profile.bay:4.9))),bay=w/n,
 ground=front?3.47:3.10,step=(h-ground-.34)/max(1,lv-1)
 for(let j=0;j<lv;j++)for(let i=0;i<n;i++){
  const x=(i+.5)*bay-w*.50
  const start=j===0?.12:ground+step*(j-1),tall=j===0?ground-.45:step
  const glazed=bay*(front?(j===0?.77:(i%4===2?.45:.56)):.37)
  const hh=tall*(j===0?.71:.53), y=start+tall*.53
  q.panel(x,y,.040,glazed,hh,tint(profile.glass,.91+.026*((i*3+j)%5)))
  if(front){
   q.box(x,y-hh*.5,.082,glazed+.14,.095,.155,profile.trim)
   if(j&&i%3!==1&&w>13){
    const span=bay*(i%4===0?.65:.75)
    q.box(x,start+.221,.188,span,.125,.356,tint(profile.trim,.92))
    q.panel(x,start+.459,.384,span,.241,tint(profile.trim,1.04))
    q.box(x,start+.583,.363,span+.036,.055,.083,tint(profile.trim,.96))
   }
   if(j===0||i%3===2)q.panel(x,y,.054,.056,hh,tint(profile.trim,.9))
  }
 }
 if(front){
  q.block(0,.035,w,.14,ground-.33,ground-.13,tint(profile.wall,.77))
  q.block(0,.044,w,.168,h-.27,h-.15,profile.trim)
 }
}
function caps(f,ring,w,d,y,h,p){
 const xs=ring.map(x=>x[0]),x0=min(...xs),x1=max(...xs),c=(x0+x1)/2
 if(p.shape==='hip'){
  const l=c-.315*w,r=c+.39*w
  const crest=[[l,h-.057,0],[r,h-.057,0]],a=ring.map(([u,v])=>[u,y,v])
  for(const [face,color] of [
   [[a[0],a[1],crest[0]],0x865b48],
   [[a[1],a[2],crest[1],crest[0]],p.roof],
   [[a[2],a[3],crest[1]],tint(p.roof,.9)],
   [[a[3],a[0],crest[0],crest[1]],tint(p.roof,1.09)]
  ])f.face(face,color,2)
  f.bar(crest[0],crest[1],.155,.105,tint(p.roof,.89))
 }else{
  const segments=p.shape==='split'?[[-.51,.14,0x647da2],[.14,.51,0x624342]]
    :p.shape==='corner'?[[-.51,.30,0x675b56],[.30,.51,0x92867c]]:[[-.51,.51,p.roof]]
  for(const [a,b,col] of segments){
   const first=split(ring,x=>x[0]-c-a*w,true);if(first.length<3)continue
   const poly=split(first,x=>x[0]-c-b*w,false)
   if(poly.length<3||Math.abs(polyArea(poly))<.001)continue
   f.prism(poly,y-.013,y+.147,col,col)
  }
  // Narrow, muted ridges are clipped rather than drawing a repeated projected texture.
  if(p.shape==='rib'||p.shape==='corner'){
   const n=round(w/3.2)
   for(let j=1;j<n;j++){
    const a=x0+j*w/n,seg=split(ring,v=>v[0]-a+.036,true)
    if(seg.length<3)continue
    const band=split(seg,v=>v[0]-a-.036,false)
    if(band.length>=3&&Math.abs(polyArea(band))>.001)f.prism(band,y+.146,y+.195,tint(p.roof,.92))
   }
  }
  if(p.shape==='rib')for(let j=0;j<4;j++)f.block(w*(-.32+j*.19),-.07*d,1.25,1.02,y+.15,y+.32,tint(p.trim,.65))
  if(p.shape==='corner')f.block(w*.17,-.14*d,w*.26,d*.27,y+.15,y+.315,tint(p.trim,.84))
 }
}
export function renminHuxinFront({f,rings,base,h,lv,opts}){
 const p=profiles[opts.profile],ring=rings[0].map(v=>f.inv(...v))
 const a=ring.map(v=>v[0]),b=ring.map(v=>v[1]),w=max(...a)-min(...a),d=max(...b)-min(...b)
 const deck=h-(p.shape==='hip'?1.13:.35)
 f.m.prism(rings,f.y+base,f.y+deck,p.wall,p.roof)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],q=f.edge(a,b)
  if(q.width<3)continue
  const south=(b[0]-a[0]>3)&&(a[1]+b[1]>.13*d)
  facade(q,deck,lv,p,south)
  q.block(0,-.04,q.width,.173,deck-.115,deck+.095,tint(p.trim,.77))
 }
 caps(f,ring,w,d,deck,h,p)
}
