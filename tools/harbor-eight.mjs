// OSM footway 880881036 and the left shore building on the 2024 boat view.
// This is part of the bank mesh. The name plate cannot be read, so none is added.
// Three bands, light wall projecting at the narrower window bays, and a shallow
// segmental arch under a small gable. Fascias and windows use estimated dimensions.
import {PI} from './architecture.mjs'
import {segmental,pitch,sash} from './masonry.mjs'
export function portEight(g,near){
 const stone=0xc9c2b6,pilaster=0xdad4c8,cornice=0xa48874,band=0x84554c
 const span=6.1,w=21.924,d=7.998,rise=10.878
 g.set(13)
 const offset=(w+span)*.25,wing=(w-span)*.5
 for(let s of [-1,1]){
  g.box(s*offset,rise*.5-.142,0,wing,rise+.286,d,stone,0,10,false)
  g.box(s*offset,.257,0,wing+.079,.527,d+.126,0x8f8174,0,10)
 }
 segmental(g,span,d,5.103,5.707,6.218,stone,0x978c81,0xab9b89,.167,12,10)
 g.box(0,(6.21+rise)*.5,0,span+.006,rise-6.21,d,stone,0,10)
 g.box(0,rise-.111,0,w+.402,.261,d+.301,cornice,0,1,true)
 g.box(0,rise+.019,0,w+.623,.104,d+.577,0xd7c7b2)
 pitch(g.at(0,rise+.067,0),w+.654,d+.683,1.841,0x994332,0,false,3.963)
 pitch(g.at(0,rise+.068,0),6.336,d+.687,1.961,0x944636,0,true)
 let glass=0x4b5b5f,frame=0x9e9383,wood=0xbdb9ad
 for(let sign of [-1,1]){
  const face=g.at(0,0,sign*d*.5,sign===1?0:PI)
  const f=near.at(0,0,sign*d*.5,sign===1?0:PI)
  face.face([[-3.4,10.621,.341],[3.4,10.621,.341],[0,12.924,.341]],stone,10)
  sash(face,0,8.248,.054,2.291,1.392,{glass,frame,wood,divs:3})
  sash(f,0,11.642,.414,.742,.573,{glass,frame,wood})
  for(let i of [-1,1]){
   for(let y of [3.27,6.278,9.756])face.box(i*offset,y,.034,wing,.165,.117,band)
   face.box(i*(span+.194)*.5,2.512,.054,.203,5.25,.124,0xac9c8d,0,10)
   f.box(i*3.536,3.012,.059,.716,6.185,.357,0xaa9c8e,0,10)
   f.box(i*3.532,5.024,.219,.736,.17,.148,cornice)
   face.bar([0,12.979,.363],[i*3.437,10.72,.363],.257,.208,cornice)
   f.bar([0,12.962,.475],[i*3.43,10.722,.475],.13,.116,0xd9cbb8)
   for(let x of [5.271,8.758]){
    face.box(i*x,5.083,.059,1.997,9.431,.181,pilaster,0,10)
    for(let k of [-1,1])f.box(i*x+k*.891,5.066,.123,.109,9.324,.145,0xc3bcae,0,10)
    for(let j=0;j<3;j++){
     const y=[1.808,4.812,8.245][j]
     face.panel(i*x,y,.154,1.281,1.85,glass,5)
     sash(f,i*x,y,.164,1.304,1.868,{glass:j===2?0x647681:glass,frame,wood,rows:2,head:true})
    }
   }
  }
  const side=near.at(sign*w*.5,0,0,-sign*PI/2)
  for(let y of [3.27,6.278,9.756])side.box(0,y,.037,d,.155,.117,band)
  for(let y of [1.8,4.84,8.24])sash(side,.255,y,.021,1.39,1.827,{glass,frame,wood,divs:2,head:true})
  const inside=near.at(-sign*span*.5,0,0,-sign*PI/2)
  inside.box(0,.388,.027,d,.636,.093,0x82796b,0,10)
  inside.box(0,1.418,.05,1.761,2.847,.148,0x625449)
  for(let i of [-1,1])sash(inside,i*.41,1.748,.142,.69,1.586,{glass,frame,wood,divs:1})
  inside.box(-2.283,1.604,.032,1.305,1.68,.071,0x676f73)
 }
}
