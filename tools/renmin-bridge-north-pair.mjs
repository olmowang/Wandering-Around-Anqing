// Two distinct roofs on either side of a 5.5 m alley. The west end has
// dark ribbon windows wrapping the canal corner and a red vertical stack.
// The narrower building to its east has a red shop band and a plainer top.
import {min,max,round,polyArea,tint,rand} from './architecture.mjs'
import {ac,sash,rails,shops} from './street-walls.mjs'
const metal=0x888884,slate=0x686b68,red=0x933a30,cream=0xc4c0b5
function podium(q,east,y0){
 const r=q.width*.5,n=max(1,round(q.width/5.862))
 const pal=east?[0x863525,0x9b3524]:[0xaba79c,0xbbb8a9,0x964331]
 shops(q,-r+.027,r-.027,n,y0-.047,pal,3)
 for(let i=0;i<n;i++){
  const x=q.width*((i+.5)/n-.5)
  if(east){
   q.text(['商  店','食  品','餐  馆','茶  行'][i%4],x,y0-.587,.532,2.477,.487,0xffdbac,0,{bold:true})
  }else if(i===1||i===2){
   q.box(x,y0-.68,.648,q.width/n,1.438,.735,0xbcb5a8)
   for(const k of [-1,1])q.box(x+k*1.37,y0-.667,1.034,2.141,.088,.037,red)
  }
 }
 q.box(0,y0+.015,.162,q.width+.044,.151,.602,cream)
}
export function bridgeNorthPair({f,h,lv,base,rings,opts}){
 let p=rings[0].map(v=>f.inv(...v))
 if(polyArea(p)>0)p=p.reverse()
 const east=opts.east,wall=east?0xbfbeb4:0xb7b4a9,roof=east?0x78746b:0x696259
 const stone=tint(wall,.84),glass=east?0x4a585e:0x334b62
 const y0=east?4.456:4.013,top=h-.22,rows=max(1,lv-1),rise=(top-y0)/rows
 f.prism(p,base,y0,stone,roof)
 f.prism(p,y0,top,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c>.62&&e.z>2555
  const canal=!east&&e.s>.72,show=front||canal
  const g=max(1,round(e.width/(show?4.18:5.05))),pitch=e.width/g
  e.box(0,top-.05,.011,e.width+.027,.18,.19,cream,0,1,true,roof)
  if(front)podium(e,east,y0)
  for(let j=0;j<g;j++){
   const x=(j+.5-g/2)*pitch,w=min(2.73,pitch*.72)
   if(!front)e.panel(x,y0*.497,.073,w,y0*.613,0x5b574d)
   for(let l=0;l<rows;l++){
    const y=y0+(l+.57)*rise
    if(!show){
     e.panel(x,y,.049,w,rise*.49,glass)
     e.panel(x,y,.067,.078,rise*.49,cream)
     continue
    }
    const narrow=east&&(l===0||j===0||j===g-1)
    const width=pitch*(narrow?.552:east?.892:.963)
    const t=78*i+361*l+j,height=(narrow?.433:.507)*rise
    sash(e,x,y,.012,width,height,narrow?2:4,metal,tint(glass,.739+rand(t)*.351),{flat:true,sill:.14})
    if(east)continue
    if(l===0||l===2||l===4||l===6){
     e.box(x,y+height*.5+.127,.364,pitch+.032,.135,.806,slate)
     e.box(x,y+height*.5+.182,.778,pitch+.017,.197,.063,tint(metal,.902))
    }
    if(front&&l>1&&j>=3){
     if(rand(t+11)>.281){
      rails(e,x,.656,y-height*.46,pitch-.068,height*.877,.23,0x555652)
      e.box(x,y-height*.49,.32,pitch-.012,.103,.693,metal)
     }
     if(rand(t+22)>.601)ac(e,x+pitch*.259,y-height*.633,.644)
    }
   }
  }
  if(!east&&front){
   const x=-e.width*.5+8.738,lo=y0+rise*.72
   e.pole(x,.467,lo,top+.105,.462,red,14)
   for(let i=1;i<=rows;i++){
    const y=y0+rise*i
    e.pole(x,.469,y-.355,y-.04,.611,0x683430,14)
    e.pole(x,.469,y-.096,y+.106,.627,0xa65343,14)
   }
   // Narrow parapet frame above the open central section.
   for(let i=-3;i<=3;i++)e.box(i*2.929,top+.49,-.221,.179,1.061,.189,cream)
   e.box(0,top+1.027,-.222,17.716,.181,.223,cream)
  }
 }
 if(!east){
  const [x,z]=f.inv(492.7,2552.6)
  f.block(x,z,11.8,7.8,top+.018,top+.34,0x80796e,0x8c8275)
 }
}
