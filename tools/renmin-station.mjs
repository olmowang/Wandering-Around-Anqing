// The mapped diagonal quadrilateral is a canopy. Preserve its corners and
// let the driveway continue all the way through it. Positions below the
// roof are illustrative, as are the pumps and the lighting grid.
import {PI} from './architecture.mjs'
const red=0xae2926,ivory=0xd9d8cb,grey=0x878888,lead=0x494847
export function fillingStation({f,w,d,h}){
 const bottom=h-1.064
 f.block(0,0,w-.094,d-.107,bottom,h-.08,red,0xc2c0b6,0,1,true)
 f.box(0,h-.187,0,w,.349,d,0xd7d6cd)
 f.box(0,bottom-.024,0,w-.047,.106,d-.049,0xbab9b1)
 for(const a of [0,PI/2,PI,-PI/2]){
  const long=a===0||a===PI,r=long?w:d
  const v=f.radial(a,(long?d:w)*.5)
  v.box(0,h-.353,-.014,r,.056,.077,grey)
  v.box(-r*.5+.961,h-.682,-.031,1.672,.632,.101,ivory)
  for(let j=-1;j<=1;j++)v.panel(-r*.5+.961+.269*j,h-.686,.031,.171,.311-.05*Math.abs(j),red)
  v.text('中国石化',-r*.5+3.884,h-.7,.061,3.121,.582,0xf4f3de,0,{bold:true})
  v.text('SINOPEC',-r*.5+7.322,h-.716,.062,3.322,.461,0xf4f3de,0,{modern:true})
 }
 for(let i=-5;i<=5;i++)f.box(i*1.951,bottom-.093,0,.034,.036,d-.126,grey)
 for(const z of [-6.07,0,6.07])for(let i=-2;i<=2;i++){
  f.box(i*4.047,bottom-.119,z,1.074,.071,.492,0x837e77)
  f.box(i*4.047,bottom-.166,z,.987,.038,.416,0xffedcb,0,7)
 }
 for(const x of [-6.442,6.442])for(const z of [-3.81,3.81]){
  const y=f.hill(x,z)+.122
  f.block(x,z,.678,.673,y,bottom+.058,ivory)
  for(const h of [1.178,3.633])f.box(x,y+h,z,.704,.144,.704,red)
  const g=f.at(x,y,z)
  g.box(0,.071,0,5.2,.207,1.118,0x8d8680)
  for(const k of [-1,1]){
   g.pole(2.596*k,0,-.027,.176,.561,0x8d8680,10)
   const t=g.at(k*1.475,.177,0)
   t.box(0,.517,0,1.026,1.023,.512,red)
   t.box(0,1.429,0,1.029,.811,.518,ivory)
   t.box(0,1.862,0,1.217,.127,.64,grey)
   for(const a of [0,PI]){
    const p=t.radial(a,.268)
    p.panel(0,1.506,0,.769,.341,0x252e33)
    p.panel(0,1.496,.014,.538,.161,0x627779)
    p.panel(0,1.133,.015,.693,.063,red)
    p.box(.526,1.495,.038,.091,.682,.052,lead)
    p.bar([.537,1.824,.051],[.693,.431,.067],.053,.055,lead)
    p.bar([.693,.431,.067],[.43,.186,.066],.052,.054,lead)
   }
   for(const side of [-1,1])g.pole(2.657*k,.266*side,.121,.837,.061,0xefbb54,7)
   g.box(k*2.657,.813,0,.104,.106,.542,0xe5b344)
  }
 }
}
