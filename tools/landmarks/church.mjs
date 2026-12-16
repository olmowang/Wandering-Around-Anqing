import {PI,abs,hypot,rect,step,tint,quadUV} from '../architecture.mjs'
import {panelSculpt,taper} from '../ornaments.mjs'
import {glass} from '../lancet.mjs'
import {bellTower,pinnacle} from '../church-bell.mjs'
import {parishCourt} from '../church-court.mjs'
const origin=[-2170.65,26.973,2696.61],a=-1.19558
const brick=0x918b82,grey=0x817c73,cap=0xded5c7,pale=0xc5bdb2,red=0x953b35,lead=0x67594d
const half=6.892
function seam(g,x,y,X,Y,back,front,c=red){
 // Standing-seam metal roof. The sheet runs down the pitch, from ridge to rain gutter.
 const d=hypot(x-X,y-Y)
 g.set(6,46)
 g.face([[x,y,back],[x,y,front],[X,Y,front],[X,Y,back]],c,14,quadUV((front-back)/.49,d*.24))
 g.set(6,46)
 g.face([[X,Y,back],[X,Y,front],[X,Y-.182,front],[X,Y-.182,back]],0x6b372c)
 if(g.med)g.box(X,Y-.086,(back+front)*.5,.148,.11,front-back+.081,lead)
 if(g.hi){
  let n=Math.round((front-back)/.492)
  for(let i=1;i<n;i++){
   let z=back+(front-back)*i/n
   g.bar([x,y+.012,z],[X,Y+.012,z],.025,.032,tint(c,.916))
  }
  g.box(X,Y-.121,(back+front)*.5,.17,.034,front-back+.152,0x897f71)
 }
}
function slab(f,w,e,h,b,z,c=brick,top=red){
 let d=z-b
 f.set(7,46)
 f.block(0,(b+z)*.5,2*w,d,-.916,e,c,c,0,10)
 for(let s of [-1,1]){
  const X=s*(w+.114)
  let g=f.at(0,0,s===1?z:b,s===1?0:PI)
  g.set(7,46)
  g.face([[-w,e,0],[w,e,0],[0,h-.059,0]],c,10)
  seam(f,0,h,X,e-.022,b-.048,z+.043,top)
  if(f.med){
   f.set()
   for(let z0 of [b+.056,z-.056])f.set(7,46).box(w*s,(e+.109)*.5,z0,.119,e-.023,.138,grey,0,10)
   f.box(w*s,.759,(b+z)*.5,.224,.117,d,pale)
   f.box((w+.008)*s,.132,(b+z)*.5,.229,.324,d,0x665f56)
  }
 }
 f.set()
 f.box(0,h+.016,(b+z)*.5,.181,.092,d+.104,tint(top,1.14))
}
function spur(f,h,w=.559,d=.506,tiers=2,spire=0){
 let u=d,v=w
 for(let i=0;i<tiers;i++){
  const y=(i+1)*h/tiers,lo=i*h/tiers,k=f.at(0,0,u*.5-.052)
  k.set(7,46)
  k.block(0,0,v,u,lo-(i===0?.783:0),y-.202,grey,grey,0,10)
  k.set(15,51)
  if(f.med)k.box(0,y-.239,0,v+.062,.093,u+.032,pale)
  if(i===tiers-1&&spire>0)pinnacle(k,y-.181,y+spire,v+.077)
  else taper(k,y-.18,y+.101,v+.048,u+.083,v-.079,u*.642,cap,.025)
  if(i===0)k.box(0,.319,0,v+.128,.618,u+.092,0x686259)
  u*=.734;v*=.893
 }
}
function front(g,back=false){
 const w=back?4.899:4.685,e=back?9.362:9.473,r=back?14.11:14.165
 g.set(7,46)
 g.block(0,-.084,w*2,.278,-.763,e,brick,brick,0,10)
 panelSculpt(g,[[-w,e-.007],[w,e-.007],[0,r]],-.263,.318,0x8d8880,grey,10)
 g.set()
 g.box(0,e,.129,w*2+.209,.097,.223,0xb3a89a)
 g.box(0,e+1.882,.103,w*1.205,.081,.119,pale)
 g.box(0,.686,.132,w*2,.114,.218,pale)
 for(let s of [-1,1]){
  const k=s*(w+.032)
  g.bar([k,e,.036],[0,r+.038,.036],.368,.207,cap)
  if(g.med){
   g.bar([k,e-.102,.154],[0,r-.057,.154],.139,.062,0x9a8f80)
   g.box(s*w,e-.184,.111,.473,.147,.384,pale)
  }
  spur(g.at(s*(w+.131),0,-.174),e+.303,.712,.754,3,.821)
 }
 if(!back){
  glass(g.at(0,0,.061),3.887,3.995,5.94,8.493,true)
  spur(g.at(0,0,.054),3.552,.533,.786,1)
  if(g.med){
   const k=g.at(0,0,.045)
   k.profile([[3.115,.849],[3.869,.066],[3.735,.052],[3.088,.623]],-.286,.286,pale)
  }
 }else{
  for(let i=-1;i<=1;i++)glass(g.at(2.127*i,0,.061),1.378,5.181,7.671,i===0?9.598:8.827)
 }
 g.set()
 g.box(0,r+.201,.034,.373,.526,.423,grey)
 g.box(0,r+1.055,.038,.146,1.846,.166,0x9d9a93)
 g.box(0,r+1.464,.041,1.032,.156,.169,0x9d9a93)
}
function westAisle(f){
 // Extra shallow pitch at the rear of the south aisle, visible from the river end.
 f.set(7,46)
 f.block(-7.016,-12.502,4.846,8.191,-.612,5.907,grey,grey,0,10)
 for(let z of [-16.614,-8.402])f.face([[-9.441,5.906,z],[-4.59,5.906,z],[-4.59,8.991,z]],brick,10)
 seam(f,-4.603,9.051,-9.51,5.946,-16.627,-8.367)
 for(let z of [-10.45,-14.56])glass(f.at(-9.442,0,z,PI*.5),1.784,2.197,4.09,5.165)
}
function nave(f){
 slab(f,4.891,9.205,14.044,-21.289,-16.567)
 slab(f,half,7.361,14.064,-16.573,19.749)
 slab(f,4.684,9.358,14.059,19.742,21.289)
 const wing=f.at(0,0,-4.257,-PI*.5)
 slab(wing,4.1345,6.202,11.158,-12.8,12.8,brick,0x963d34)
 westAisle(f)
 front(f.at(0,0,21.29))
 front(f.at(0,0,-21.29,PI),true)
 for(let s of [-1,1]){
  let side=f.at(s*half,0,0,-s*PI*.5)
  let n=s===1?4:5,w=s===1?4.142:3.967
  for(let i=0;i<n;i++){
   glass(side.at(-s*((i+.5)*w-.046),0,-.006),2.097,2.039,4.163,5.518)
   if(i)spur(side.at(-s*(i*w-.046),0,.037),6.674,.642,.643,2)
  }
  if(f.med){
   // The darkest courses follow the foot of each aisle.
   side.set(7,46)
   side.box(-s*8.019,.313,.026,16.304,.793,.171,0x615e57,0,10)
   side.box(-s*8.019,.759,.099,16.304,.126,.161,0xcac4b7)
   for(let q of [.261,16.16]){
    side.pole(-s*q,.181,-.082,7.313,.046,0x79766c,7)
    for(let j of [1.22,3.671,6.284])side.box(-s*q,j,.146,.162,.038,.176,0x67645e)
   }
  }
  if(s===1){
   for(let z of [-14.56,-10.465])glass(side.at(-z,0,.064),1.978,2.179,4.173,5.299)
   if(f.med){
    const q=f.at(8.787,.276,-8.697,PI)
    q.set().box(0,.687,0,.906,1.329,.347,0xb9b6ae)
    q.box(.314,.932,.184,.158,.582,.011,0x989993)
    q.box(.314,1.217,.201,.123,.061,.012,0x507198)
    for(let y of [.407,.994]){
     q.beam([-.1,y,.147],[-.1,y,.208],.259,0x77786e,16,1,.248,true)
     if(f.hi){
      for(let i=-5;i<=5;i++){
       const d=.042*i
       q.box(-.1,y+d,.21,2*Math.sqrt(.246**2-d*d),.01,.01,0xacaca1)
      }
      q.beam([-.1,y,.192],[-.1,y,.231],.042,0xb1ada5,9,1,.039,true)
     }
    }
    for(let j of [-1,1])q.box(j*.333,.046,0,.167,.091,.448,0x7d7060)
    side.pole(8.595,.136,.26,7.034,.056,0x655e55)
   }
  }
  // Plain gable end on the north in the restored photograph.
  let p=wing.at(0,0,s*12.8,s===1?0:PI)
  p.box(0,.694,.075,8.357,.132,.154,pale)
  for(let k of [-1,1]){
   p.bar([k*4.241,6.181,0],[0,11.208,0],.386,.274,cap)
   p.box(k*4.099,3.012,.058,.327,6.594,.266,grey)
   p.box(k*4.099,6.282,.052,.422,.142,.418,cap)
  }
 }
 for(let x of [-12.587,-7.003,6.976,12.578])spur(f.at(x,0,-.171),6.05,.516,.478,2)
 let a=f.at(0,0,19.755)
 glass(a.at(-5.808,0,0),.931,2.161,4.039,4.869)
 spur(a.at(-6.852,0,0),7.18,.579,.554,2)
 for(let x of [-5.616,5.424]){
  let side=f.at(x,0,20.346)
  side.set(7,46)
  side.block(x<0?.599:-.418,0,.411,1.531,-.29,8.962,grey,grey,0,10)
 }
}
function build(f){
 parishCourt(f)
 nave(f)
 bellTower(f.at(7.66,0,18.601))
}
export default [{id:'church',title:'圣救主座堂',area:'小二郎巷',category:'古迹',keywords:'圣救主堂 圣救主教堂 救主堂 插竹巷 钟楼',origin,a,priority:6,pose:[-2136.25,34.601,2726.717,-2152.473,37.433,2702.63,59],focus:[-2152.473,37.433,2702.63],near:116,medium:457,range:47,story:'小二郎巷旁的教堂坐西朝东，入口设在东北角的钟楼下。从上空可以看见，红色坡屋顶的主堂和横翼组成十字形。',dimensions:'堂长约 42.6 米，钟楼高约 23 米',detail:'按修复后的俯拍、街巷、院内仰视和北立面实拍校形，短片画面补充窗格与大门。檐高、附房和院墙位置为估算。',build}]
