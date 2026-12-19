import {retailBay} from './renmin-shops.mjs'
// Renmin Road / Jianshe Road, Hanting hotel wing of Yunzhu Square.
// Reference: https://hotels.ctrip.com/hotels/133326338.html
// Photos determine facade rhythm, not plan/precise dimensions. Requires verified oriented ring.
import {max,min,round,tint} from './architecture.mjs'
const sand=0xb09a86, trim=0xc0a183, jamb=0x4a4440
const crown=0x685d50, glass=0x435158, shadow=0x303a3f
function ribbon(q,span,y0,y1,bays,rows,show=true){
 const cols=max(3,bays), step=span/cols, viewZ=.085
 const ar=span*.006
 q.block(0,.016,span,.16,y0,y1,glass)
 if(show)for(let j=0;j<rows;j++){
  const high=(y1-y0)/rows, start=y0+j*high
  for(let i=0;i<cols;i++){
   const X=(i+.5)*step-span/2
   const upper=tint((i+2*j)%7===3?0x586970:glass,.92+.045*((3*i+j)%5))
   q.block(X,viewZ,step*.82,.062,start+high*.10,start+high*.88,upper)
   q.box(X,start+high*.06,viewZ+.012,step*.94,high*.044,.065,shadow)
  }
 }
 for(let i=0;i<=cols;i++){
  const X=(i/cols-.5)*span
  q.block(X,viewZ+.12,max(.10,ar),i%2===0?.28:.15,y0,y1,i%2===0?trim:jamb)
 }
}
function shell(q,span,y0,y1){
 const bays=max(4,round(span/3.1)), floorN=max(5,round((y1-y0)/3.25))
 const stageHeights=[.05,.345,.409,.68,.736,.965,1]
 let prev=0
 for(let j=0;j<stageHeights.length;j++){
  const k=stageHeights[j], lower=y0+prev*(y1-y0), upper=y0+k*(y1-y0)
  if(j%2===1)ribbon(q,span,lower,upper,bays,round(floorN*(k-prev)),true)
  else {
   q.block(0,.11,span+.025,.29,lower,upper,j===0?shadow:crown)
   ribbon(q,span,lower+.02,upper-.025,bays,1,false)
  }
  prev=k
 }
}
function podium(q,span,base,height){
 const n=max(3,round(span/5.4)),w=span/n
 q.block(0,.04,span+.08,.22,base,height,sand)
 for(let j=0;j<n;j++){
  const x=(j+.5)*w-span/2
  const lower=q.at(x,0,.165)
  retailBay(lower,w,lower.hill(0,.814)+.192,height*.45,11*j+1,{tone:1,stock:j%2===0,sign:j%3===0?'':undefined})
  for(let k=-1;k<=1;k++)lower.box(k*w*.166,height*.571,.155,.068,height*.223,.092,trim)
  lower.box(0,height*.661,.191,w*.626,.067,.111,trim)
  const c=q.at(x,0,.23), r=min(w*.33,height*.21), spring=height*.68
  c.block(0,0,r*2,.09,height*.49,spring,glass)
  for(let k=0;k<8;k++){
   const a=Math.PI*k/8,b=Math.PI*(k+1)/8
   const x0=r*Math.cos(a),x1=r*Math.cos(b)
   const y0=spring+r*Math.sin(a),y1=spring+r*Math.sin(b)
   c.face([[x0,spring,.05],[x1,spring,.05],[x1,y1,.05],[x0,y0,.05]].reverse(),glass)
   c.bar([x0,y0,.085],[x1,y1,.085],.11,.12,trim)
  }
 }
 q.box(0,height*.46,.17,span+.1,.245,.42,trim)
 q.box(0,height,.19,span+.17,.31,.54,trim)
}
export function yunzhuHotel({f,rings,base,h,opts}){
 const {tower,streetEdges,podiumShare=.24}=opts
 if(!tower||tower.length!==4||!tower.every(Number.isFinite)||!Array.isArray(streetEdges))throw Error('Yunzhu needs surveyed massing and street-facing edges')
 const [x,z,w,d]=tower, lid=h*podiumShare, r=f.at(x,0,z)
 if(!(w>5&&d>5&&h>20&&lid>4))throw Error('invalid massing')
 const ring=rings[0]
 // The linked shopping wing and any road-spanning bridge are separately surveyed structures.
 f.m.prism(rings,f.y+base,f.y+lid,sand,0x817871)
 for(const [i,j] of streetEdges){
  if(!ring[i]||!ring[j]||!(Math.abs(j-i)===1||Math.abs(j-i)===ring.length-1))throw Error('invalid front edge')
  const q=f.edge(...[i,j].map(k=>f.inv(...ring[k])))
  if(q.width>6)podium(q,q.width,base,lid)
 }
 r.block(0,0,w,d,lid-.01,h,glass,0x74716c)
 for(const [q,span] of [[r.at(0,0,d/2),w],[r.at(w/2,0,0,-Math.PI/2),d],[r.at(0,0,-d/2,Math.PI),w],[r.at(-w/2,0,0,Math.PI/2),d]]){
  shell(q,span,lid,h)
  q.box(0,h-.15,.065,span+.09,.31,.276,trim)
 }
}
