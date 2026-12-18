// Two everyday buildings across the Xinhe bridge. Keep the original rings
// and heights; aerial corroboration supports roof layout, not exact window counts.
import {min,max,round,tint,polyArea} from './architecture.mjs'

export function bridgeEast({f,h,lv,base,wall,roof,rings,opts}){
 const outline=rings[0].map(([x,z])=>f.inv(x,z))
 const p=polyArea(outline)<0?outline:[...outline].reverse()
 const cap=h-.10, floors=min(4,max(3,lv)), pitchY=(cap-max(0,base))/floors
 const reddish=opts.red
 f.prism(p,base,cap,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]), front=e.z<f.z-4&&Math.abs(e.s)<.36
  const n=max(1,round(e.width/(front?4.2:5.4))), span=e.width/n
  const wallTrim=tint(wall,reddish?.77:.92), window=reddish?0x626666:0x6c7572
  e.box(0,cap-.08,0,e.width,.23,.31,wallTrim,0,1,true,roof)
  for(let floor=0;floor<floors;floor++){
   const center=max(0,base)+(floor+.53)*pitchY
   for(let j=0;j<n;j++){
    const x=(j-(n-1)/2)*span, a=min(span*.47,2.12), tall=pitchY*(floor===0&&front?.67:.49)
    e.panel(x,center,.015,a,tall,window)
    e.panel(x,center,.04,.085,tall,tint(wall,1.10))
    if(floor>0&&front){
     e.box(x,center-tall/2-.10,.17,a+.18,.11,.43,wallTrim)
     e.panel(x,center-tall*.30,.39,a+.05,.30,wallTrim)
    }
   }
   if(front&&floor>0)e.box(0,center-pitchY*.43,.028,e.width-.25,.14,.29,wallTrim)
  }
 }
 // Measured visually at the approximate location, not a fully modelled rooftop appliance.
 if(reddish){
  f.block(-13.25,10.70,6.5,6.1,cap+.015,cap+.17,0x817b70,0x9b968c)
  f.block(5.0,-8.6,15.4,4.2,cap+.014,cap+.11,0x8d6a5a,0x9a6a57)
 }else{
  f.block(-5.4,-7.3,12.0,3.0,cap+.01,cap+.24,0x607483,0x5d7f9e)
  f.block(10.5,-.7,6.7,3.7,cap+.015,cap+.25,0x929087,0xaaa89b)
 }
}
