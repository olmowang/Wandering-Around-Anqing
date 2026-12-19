// Street equipment around the Longshan T junction. This frame is shared
// with the approach road. Keep the east sidewalk clear of the turning lane.
import {Frame,H} from './architecture.mjs'
import {bridgeAngle,bridgeOrigin} from '../anqing-river/dist/app/longshan.js'
const iron=0x686d6b,cream=0xcccabf,top=0x45494a
function pole(q,side){
 q.pole(0,0,-.21,.46,.246,iron,10)
 q.pole(0,0,.389,6.88,.129,0xa9aba5,9,1,.101)
 q.pole(0,0,.38,1.311,.134,0x325d89,10)
 q.box(side*4.022,6.518,0,8.232,.184,.192,iron)
 q.bar([0,5.42,0],[side*1.93,6.474,0],.093,.123,iron)
 for(let j=0;j<3;j++){
  const x=side*(2.914+2.221*j)
  q.box(x,6.765,0,.089,.467,.091,iron)
  q.box(x,6.97,.018,.278,.279,.524,cream)
  q.box(x,6.954,.291*side,.237,.216,.065,top)
  q.box(x,7.122,.071*side,.311,.052,.663,0xb0b4ad)
  q.box(x+.462,6.81,0,.066,.455,.071,iron)
  q.box(x+.462,7.073,0,.348,.331,.163,top)
  q.box(x+.462,7.073,.094*side,.285,.26,.033,0xa6a295)
 }
}
function cabinet(q){
 q.box(0,.124,0,2.086,.306,.944,0x77756e)
 q.box(0,.912,0,1.973,1.446,.777,0x748a7d)
 q.box(0,1.682,0,2.105,.116,.879,0x516861)
 for(const s of [-1,1]){
  const f=q.at(0,0,0,s<0?Math.PI:0)
  for(const j of [-1,1]){
   f.panel(j*.476,.954,.407,.927,1.23,0x8caaad)
   f.panel(j*.476,.85,.419,.875,.776,0x839491)
   f.panel(j*.476,1.423,.434,.609,.1,0x8e4336)
   for(let n=0;n<4;n++)f.panel(j*.476,1.105-.116*n,.441,.657-.063*n,.047,0xc4cabc)
  }
 }
}
function bin(q,c){
 q.box(0,.495,0,.503,.943,.512,c)
 q.box(0,.981,0,.562,.088,.571,0x373f40)
 q.box(0,1.048,0,.309,.049,.163,0xb6baaf)
 for(const k of [-1,1]){
  q.panel(0,.636,k*.261,.186,.151,0xbfc3b3)
  q.beam([k*.196,.121,-.199],[k*.276,.121,-.199],.111,0x313330,7,1,.111,true)
 }
}
export function riverJunction(m){
 const f=new Frame({mesh:m,lod:2},bridgeOrigin[0],0,bridgeOrigin[1],bridgeAngle)
 const at=(x,z,a=0)=>f.at(x,H(...f.xz(x,z))+.207,z,a)
 pole(at(-10.939,207.34),1)
 pole(at(12.038,209.66),-1)
 cabinet(at(-10.754,197.937,-Math.PI/2))
 for(let i=0;i<4;i++)bin(at(-10.107,132.919+.656*i,Math.PI/2),[0x275286,0x41894d,0x343937,0x3b7b4c][i])
 for(const [x,z] of [[-11.67,227.41],[-11.86,228.91],[12.84,220.21]])bin(at(x,z,Math.sign(x)*Math.PI/2),0x37634a)
 // Round stone barriers on the wider apron beside the glass corner.
 for(let j=0;j<6;j++){
  const s=221.83+1.846*j,u=-9.836-.062*j
  at(u,s).lathe(0,0,[[-.19,.31],[.103,.317],[.207,.247],[.30,.326],[.43,.297],[.561,.214],[.64,.111],[.669,.018]],0x888989,10,1,true)
 }
}
