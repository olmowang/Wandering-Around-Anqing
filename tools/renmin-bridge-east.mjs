// Two everyday buildings across the Xinhe bridge. Keep the original rings
// and roof layout. The layer count is estimated from opposing street views.
import {ac,rails,sash,shops} from './street-walls.mjs'
import {min,max,round,tint,polyArea} from './architecture.mjs'

export function bridgeEast({f,h,lv,base,wall,roof,rings,opts}){
 const outline=rings[0].map(([x,z])=>f.inv(x,z))
 const p=polyArea(outline)<0?outline:[...outline].reverse()
 const cap=h-.10, floors=max(3,lv), pitchY=(cap-max(0,base))/floors
 const reddish=opts.red,wallTrim=tint(wall,reddish?.77:.92)
 f.prism(p,base,cap,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]), front=e.z<f.z-4&&Math.abs(e.s)<.36
  const n=max(1,round(e.width/(front?4.2:5.4))), span=e.width/n
  const window=reddish?0x626666:0x6c7572
  e.box(0,cap-.08,0,e.width,.23,.31,wallTrim,0,1,true,roof)
  if(front){
   const colors=reddish?[0xae732d,0x9a3c28,0xad7732,0xc28a35]:[0x244a77,0x28567e,0x294571]
   shops(e,-e.width*.5+.083,e.width*.5-.083,n,pitchY+.111,colors,7)
   for(let j=0;j<n;j++){
    const x=(j-(n-1)/2)*span
    e.text((reddish?['修 理','配 件','五 金','水 暖']:['便 利 店','五 金','日 杂','配 件'])[j%4],x,pitchY-.453,.564,min(2.421,span*.627),.468,0xf3edd9,0,{bold:true})
   }
  }
  for(let floor=front?1:0;floor<floors;floor++){
   const center=max(0,base)+(floor+.53)*pitchY
   for(let j=0;j<n;j++){
    const x=(j-(n-1)/2)*span, a=min(span*.47,2.12), tall=pitchY*(floor===0&&front?.67:.49)
    if(front&&(j+(reddish?1:0))%3!==2){
     const q=e.at(x,center,0),W=span*.918
     q.box(0,-.49,.424,W,1.911,.886,wallTrim)
     q.box(0,-1.226,.457,W+.143,.568,.998,wall)
     sash(q,0,.031,.871,W-.22,1.764,4,0xa59e8c,0x4c585d,{sill:.167})
     rails(q,0,1.204,-.779,W,1.553,.189,0x484e4a)
     if((j+floor)%3===2)ac(q,W*.263,-1.069,1.098)
     continue
    }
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
 if(reddish){
  const e=f.at(1.513,0,-16.226)
  for(let j=-2;j<=2;j++){
   const x=j*6.829
   e.face([[x+2.74,cap,-.052],[x-2.74,cap,-.052],[x,cap+1.022,-.052]],wallTrim)
   for(const k of [-1,1])e.bar([x,cap+1.073,-.148],[x+k*2.75,cap-.008,-.148],.337,.246,0xb6ae9e)
  }
 }
 // Roof additions are simplified from the aerials.
 if(reddish){
  f.block(-13.25,10.70,6.5,6.1,cap+.015,cap+.17,0x817b70,0x9b968c)
  f.block(5.0,-8.6,15.4,4.2,cap+.014,cap+.11,0x8d6a5a,0x9a6a57)
 }else{
  f.block(-5.4,-7.3,12.0,3.0,cap+.01,cap+.24,0x607483,0x5d7f9e)
  f.block(10.5,-.7,6.7,3.7,cap+.015,cap+.25,0x929087,0xaaa89b)
 }
}
