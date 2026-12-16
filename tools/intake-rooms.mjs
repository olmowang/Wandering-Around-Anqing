// East bank before the large LED cladding. Two continuous belts of steel sash and exposed ribs.
// Advertising sheets on the roof rim are omitted.
import {sin,cos,PI,TAU,clamp,tint,circle,quadUV} from './architecture.mjs'
const ivory=0xede7d9,gray=0x928c7a,iron=0x555a59,window=0x5a6a73
export function intakeRoom(f){
 const r=10.938
 const cylinder=(r,y,h,c,flag=1)=>f.pole(0,0,y,y+h,r,c,f.hi?80:40,flag)
 cylinder(11.38,18.787,.482,0x726c5f,1)
 cylinder(11.15,19.231,.723,0x9c917c)
 cylinder(r,19.816,15.941,ivory)
 cylinder(11.108,34.873,.717,0xe8dfcc)
 cylinder(11.217,35.575,.203,0x817968)
 cylinder(10.372,35.78,.057,0x919289)
 cylinder(9.921,35.808,.086,0x6f797a)
 cylinder(11.111,26.051,1.513,0xd2cab8)
 cylinder(11.065,31.972,2.92,0xe9e6dd)
 cylinder(11.676,19.21,.213,0x858070)
 const n=20,w=2*r*Math.tan(PI/n)
 for(let i=0;i<n;i++){
  const g=f.radial(i*TAU/n,r)
  // Both upper strips include broad solid wall panels. In the eastward
  // sixth-gallery picture the nearest face is mostly plaster, with paired sash.
  const closed=[2,4,6,8,10,11,14,16,17].includes(i)
  const trim=i%2===0?0xdad2bd:0xd3cbb9
  if(!closed){
   for(let [u,h] of [[23.76,2.842],[29.533,3.051]]){
    const b=g.at(0,u,.036)
    b.panel(0,0,0,w-.152,h,0x393f3e)
    b.panel(0,.013,.017,w-.302,h-.194,i%3!==0?0x606f75:0x707c7b,5)
    if(f.med){
     b.box(0,h*.5,.067,w-.08,.198,.166,0xbbbaa8)
     b.box(0,-h*.5,.077,w-.042,.213,.223,0xd8d2bf)
     b.box(.013,0,.066,.075,h-.228,.066,0x6a706b)
     b.box(0,h*.198,.067,w-.179,.081,.082,0x6b7472)
    }
    if(f.hi){
     for(let s of [-1,1]){
      b.box(s*w*.25,0,.077,.045,h-.216,.064,0x6a706b)
      b.box(0,-h*(s===1?.174:.361),.07,w-.179,.052,.068,0x696c65)
     }
     if(i%7===2)b.box(.385,.462,.092,.684,.525,.033,0x697f8c,0,5)
    }
   }
  }else g.box(0,26.102,.017,w-.06,12.382,.289,0xe8e4d8)
  g.box(-w*.5,26.86,-.019,.25,13.741,.563,trim)
  if(f.med){
   g.box(-w*.5,20.269,.181,.217,1.38,.223,0x89877b)
   g.box(-w*.5,32.02,.171,.287,.774,.186,gray)
   const u=g.at(0,0,.662)
   for(let h of [19.65,20.455])u.box(0,h,0,w+.28,.056,.055,iron)
   for(let k of [0,1])u.box((k-.5)*(w+.166)/2,19.902,0,.062,1.047,.073,iron)
   if(f.hi){
    g.pole(-w*.463,.347,19.82,33.806,.048,0x8c8172,6)
    g.box(-w*.463,29.937,.341,.158,.314,.194,0x948b7b)
    g.box(0,34.758,.091,w,.139,.161,0xada895)
    g.box(0,33.057,.091,w,.091,.168,0xf2e6d2)
    g.box(0,35.263,.149,w,.076,.12,0xeee6dc)
   }
  }
 }
 // Open roof crown and mast visible in the 2010 high-angle photograph.
 if(f.med){
  const n=29
  for(let i=0;i<n;i++){
   const g=f.radial(TAU*i/n,10.63),d=21.26*Math.tan(PI/n)
   g.box(-d/2,36.344,0,.051,1.195,.061,iron)
   g.box(0,36.921,0,d+.051,.068,.069,iron)
   if(f.hi)g.box(0,36.301,0,d+.03,.035,.033,iron)
  }
  for(let k of [-1,1])f.box(k*1.58,36.19,-.222,2.168,.617,8.607,0xa99f91)
  for(let k of [-1,1])for(let s of [-1,1])f.beam([k*.933,36,s*.728],[0,42.436,0],.078,iron,5)
  f.box(0,38.165,0,2.11,.2,1.42,0x635a4f)
  f.pole(0,0,36.28,44.882,.136,0x525456,6,1,.055)
  f.pole(0,0,42.76,43.514,.312,0x566066,6,1,.252)
  f.box(.14,41.923,0,2.14,.122,.127,0x6b706d)
  for(let s of [-1,1])for(let d of [-1,1])f.beam([d*6.141,35.928,s*6.313],[0,42.624,0],.018,0x55504c,4)
  for(let s of [-1,1]){
   f.pole(s*1.469,-13.095,19.726,23.168,.065,0x556a76,7)
   f.pole(s*1.469,-21.513,19.726,23.168,.065,0x556a76,7)
  }
  for(let j of [-1,1]){
   f.face([[0,23.476,-22.621],[j*1.714,23.197,-22.621],[j*1.714,23.197,-10.75],[0,23.476,-10.75]],0x527e96,4,[[0,0],[1.81,0],[1.81,11.87],[0,11.87]])
   f.box(j*1.664,23.115,-16.67,.137,.184,11.921,0x486880)
  }
 }
}
