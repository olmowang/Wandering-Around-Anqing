// The blue-grey shuttered shops and the pale tiled head frame one
// roofed passage. The visitor can see through to the lane beyond it.
import {shops} from './east23-fronts.mjs'
import {min} from './architecture.mjs'
export function marketPortal(q,base,h){
 const depth=3.03,gate=5.92,side=(q.width-gate)*.5,stone=0xaea99e,green=0x415b47
 const d=min(.854,side*.264)
 const apron=4.044
 for(const k of [-1,1]){
  const a=q.at(k*(gate+side)*.5,0,0)
  a.width=side-.193
  a.block(0,-depth*.5,side,depth,base,apron,stone)
  shops(a,false,3.673,{labels:[k===1?'鲜果':'早点'],fascia:'red'},k===1?53:32)
  q.block(k*(gate*.5+.171),-.77,d,1.92,base,4.67,0x777973)
  for(let i=-1;i<=1;i++)q.panel(k*(gate*.5+.171)+d*.226*i,2.211,.219,.075,4.263,0x989b96)
 }
 q.box(0,(h+apron)*.5,-depth*.5,q.width,h-apron,depth,stone,0,10,true,0x726e67)
 q.box(0,apron+.118,.127,gate+.415,.786,.287,0x864339)
 q.box(0,h-.031,-depth*.5,q.width+.103,.143,depth+.141,0x85857e)
 const span=gate+2.935
 for(let i=0;i<10;i++){
  const p=j=>[span*(j/10-.5),.139+.641*(1-(j/5-1)**2)]
  const t=q.edge(p(i),p(i+1))
  t.box(0,5.66,-.088,t.width+.011,1.933,.177,green)
  if(i>=1&&i<9)t.panel(0,5.742,.019,t.width+.015,1.657,0xd1cfc2)
  for(const y of [4.802,6.523])t.box(0,y,.021,t.width+.026,.058,.072,0x87927c)
  if(i>=1&&i<9){
   const j=i-1,word='棋盘山 农贸市场'[j]
   if(word!==' ')t.text(word,0,5.855,.061,t.width*.939,j<3?.863:.624,j<3?0xa04132:0x414b46,0,{modern:true,edge:true})
  }
 }
 for(let j=0;j<3;j++)q.box(0,apron-.065,-.53-j*.957,gate-.159,.152,.182,0x595852)
}
