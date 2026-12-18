// Adjacent anonymous blocks: preserve street depth and roof contrast seen
// in two independent aerials. Wall bays are quiet urban context, not a survey.
import {PI,min,tint} from './architecture.mjs'
export function bridgeYard({f,w,d,h,base,wall,roof,opts}){
 const cap=h-.32, front=!opts.blue
 const neutral=front?wall:0x9e9a8c
 f.block(0,0,w-.12,d-.18,base,cap,neutral,roof)
 f.block(0,0,w+.03,d+.06,cap-.08,cap+.14,tint(neutral,.90),roof)
 const course=0x756f61, glazing=0x666b68
 for(const side of [-1,1]){
  const face=f.at(0,0,0,side===1?0:PI)
  const count=front?6:5,pitch=w/count,zf=d*.5
  for(const y of [3.1,5.35]) face.box(0,y,zf+.02,w-.2,.13,.19,course)
  for(let j=0;j<count;j++){
   const x=(j-(count-1)/2)*pitch
   for(const y of [2,4.23,6.15]){
    face.panel(x,y,zf+.012,min(1.95,pitch*.52),1.21,glazing,1)
    face.panel(x,y,zf+.033,.075,1.22,0xb3ad9e,1)
   }
  }
 }
 if(opts.blue){
  // A discrete blue roof panel is corroborated at the eastern end;
  // don't extend this colour over the rest of the roof or entire street.
  f.block(w*.27,-d*.06,w*.43,d*.78,cap+.12,h+.28,0x596d7e,0x4b6e91)
 }else{
  // Not separate fantasy towers: low light/dark flat roof sections.
  f.block(-w*.27,0,w*.28,d*.78,cap+.12,h+.08,0x8b8175,0x807a6f)
  f.block(w*.17,d*.13,w*.46,d*.49,cap+.12,h+.10,0x746d62,0x5d5b52)
 }
}
