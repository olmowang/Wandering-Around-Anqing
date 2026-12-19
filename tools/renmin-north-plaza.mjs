import {facesInClear} from './frontage-space.mjs'
import {retailBay} from './renmin-shops.mjs'
// 北侧广场后保留既有几何；屋顶分块是航片支持的材质观察，不是产权界。
import {max,min,polyArea,tint} from './architecture.mjs'
import {split} from './geometry.mjs'
const profiles=[
 {wall:0x979093,deck:0x4d4b4c,trim:0xb0a99f,glass:0x39434f,base:0x516178,bays:3},
 {wall:0xa09790,deck:0x535154,trim:0xb9b0a2,glass:0x414b56,base:0x566a82,bays:5},
 {wall:0xa49f9a,deck:0x504e51,trim:0xb5ada6,glass:0x49505a,base:0x5b6470,bays:4}
]
function accent(m,ring,y,x0,x1,z0,z1,color){
 let a=ring
 for(const [axis,limit,keep] of [[0,x0,true],[0,x1,false],[1,z0,true],[1,z1,false]]){
  a=split(a,q=>q[axis]-limit,keep)
  if(a.length<3)return
 }
 if(Math.abs(polyArea(a))>.01)m.prism([a],y-.01,y+.055,color,color)
}
export function renminNorthPlaza({f,rings,base,h,lv,opts}){
 const p=profiles[opts.profile], outer=rings[0], ring=outer.map(q=>f.inv(...q))
 const eave=h-.43, ground=min(3.83,h*.34), rowH=(eave-ground-.18)/max(1,lv-1)
 f.m.prism(rings,f.y+base,f.y+eave,p.wall,p.deck)
 if(opts.profile===0){
   accent(f.m,outer,f.y+eave,-2101.50,-2098.94,2397.28,2399.33,0x887d6c)
 }else if(opts.profile===1){
   accent(f.m,outer,f.y+eave,-2068,-2052,2403.2,2424.3,0x716563)
 }else{
   accent(f.m,outer,f.y+eave,-2047,-2037,2416.5,2430,0x4c6287)
   accent(f.m,outer,f.y+eave,-2031.5,-2017.6,2410.5,2437,0x78716e)
 }
 for(let i=0;i<ring.length;i++){
   for(const q of facesInClear(f.edge(ring[i],ring[(i+1)%ring.length]),1.92)){
    const w=q.width
    if(w<.85)continue
    const front=opts.front.includes(i)
    const count=Math.max(1,Math.round(w/(front?(opts.profile===0?w/p.bays:4.1):5.6)))
    const cell=w/count
    q.block(0,-.044,w,.147,eave-.081,eave+.19,p.trim)
    q.block(0,-.035,w,.19,eave+.146,eave+.251,tint(p.trim,.99))
    if(front){
     for(let k=0;k<count;k++){
      const x=cell*(k+.5)-w/2,t=129*opts.profile+27*k+i
      retailBay(q.at(x,0,0),cell,q.hill(x,.461)+.19,ground,t,{tone:1,awning:!k||k%3===2,blade:k===1})
     }
     q.block(0,.072,w,.184,ground+.098,ground+.234,tint(p.trim,.89))
    }
    if(w<2.35)continue
    for(let k=0;k<count;k++){
      const x=cell*(k+.5)-w/2, wid=cell*(k%3===1?.61:.70)
      for(let j=0;j<lv-1;j++){
        const y=ground+rowH*(j+.59), hh=rowH*(j%2===0?.56:.55), ww=wid*(front?1:.73)
        q.panel(x,y,.028,ww+.13,hh+.12,tint(p.trim,.89))
        q.panel(x,y,.043,ww,hh,tint(p.glass,.86+.05*((j+k)%4)))
        if(front){
          q.box(x,y-hh*.51,.074,ww+.20,.086,.126,p.trim)
          q.panel(x,y,.067,.045,hh,tint(p.trim,.82))
        }
      }
    }
   }
 }
}
