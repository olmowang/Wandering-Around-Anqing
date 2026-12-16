import {PI,rect,cos,sin,tint,step,bay} from './architecture.mjs'
import {taper,oval,scroll} from './ornaments.mjs'
const stone=0x47433f,ink=0x373331,brass=0xa47b42,grey=0xb5ada0
function pavement(f){
 f.set(15,23)
 // Two shallow terraces follow the surveyed fall toward the lane. Keep the alley clear.
 f.prism([[-13.244,-22.615],[12.48,-22.615],[16.3,-9.52],[13.71,-7.898],[-13.462,-7.899]],-.855,.276,grey,0xa39b90,9)
 f.prism([[-13.614,-7.917],[14.504,-7.917],[14.901,-.41],[-13.601,-.41]],-.859,.197,grey,0xb4aea1,9)
 f.prism([[-11.663,-.444],[14.301,-.444],[14.185,8.752],[-11.663,8.752]],-.914,.061,grey,0xafa99f,9)
 f.prism([[-11.663,8.731],[14.541,8.731],[14.251,21.712],[-11.663,21.712]],-.901,-.098,grey,0xaaa599,9)
 f.prism([[-11.632,21.686],[20.822,21.686],[20.85,34.009],[12.097,36.778],[-4.117,36.725],[-11.631,30.707]],-.981,-.193,grey,0xb7afa3,9)
 f.prism([[14.26,-5.916],[18.4,-4.296],[18.335,17.902],[14.331,17.957]],-1,-.106,grey,0xa0988b,9)
 if(f.med){
  for(let [x,z,size] of [[15.13,8.383,2.864],[10.527,14.965,2.497]]){
   f.block(x,z,1.161,1.214,-.462,.105,grey,0x625136)
   f.tree(x,z,.094,size,4,.971,.84)
  }
  f.tree(15.327,1.611,-.075,7.683,2,1.209,.911)
  f.tree(14.372,26.109,-.291,7.631,2,1.482,.912)
 }
}
import {gate,flagpole} from './church-grille.mjs'
import {sash} from './masonry.mjs'
import {railing,quadUV} from './architecture.mjs'
function annexe(g,w,d,h,pitched=true){
 g.set(7,46)
 g.block(0,0,w,d,-1.065,h,0x9a8d7a,0x9c9184,0,10)
 g.set()
 g.box(0,h-.017,0,w+.236,.207,d+.253,0xc3b4a0)
 if(pitched){
  for(let s of [-1,1]){
   g.set(6,46)
   const t=d*.5*s
   g.face([[-w/2-.282,h+.779,0],[w/2+.282,h+.779,0],[w/2+.282,h-.015,t+s*.597],[-w/2-.282,h-.015,t+s*.597]],0x9c4535,14,quadUV(w/.427,d*.5))
   g.set()
   g.box(0,h-.077,t+s*.597,w+.66,.147,.095,0x6e4335)
   g.face([[w*s*.5,h,-d*.5],[w*s*.5,h,d*.5],[w*s*.5,h+.779,0]],0xad9d8b)
  }
 }else if(g.med)for(let s of [-1,1]){
  g.box(0,h+.179,s*d*.492,w,.339,.145,0xb6a890)
  g.box(s*w*.495,h+.179,0,.146,.339,d,0xb6a890)
 }
 if(g.med){
  for(let k of [0,1,2,3]){
   let p=g.at(0,0,0,k*PI*.5),W=k%2===0?w:d,D=k%2===0?d:w
   for(let x of [-.296,0,.296]){
    if(x===0&&k===0){
     p.box(0,.974,D*.5+.021,1.611,2.527,.065,0x4a443a)
     p.box(0,1.201,D*.5+.087,1.398,1.922,.062,0x6d6254)
     continue
    }
    sash(p,x*W,1.496,D*.5+.013,Math.min(1.551,W*.205),1.385,{trim:.081,grille:false,glass:0x494b4b})
   }
  }
 }
}
function rake(f){
 const pts=[[-11.686,30.691],[-11.687,.434],[-13.719,.402],[-13.714,-8.588],[-11.351,-8.721],[-11.331,-22.847],[17.156,-22.871],[17.761,-7.073]]
 for(let i=1;i<pts.length;i++){
  const g=f.edge(pts[i-1],pts[i]),w=g.width
  g.set(7,46)
  const h=i===1?1.632:i===3?1.968:2.018
  g.block(0,0,w+.092,.242,-.919,h,0x958b7d,grey,0,10)
  g.set()
  g.box(0,h,0,w+.143,.116,.36,0x81796c)
  if(g.med){
   let n=Math.ceil(w/3.723)
   for(let i=0;i<=n;i++)g.box(w*(i/n-.5),.68,0,.403,h+.848,.382,0x8a8173)
   if(i===1)railing(g,w,h+.028,{h:.695,span:2.04,c:ink,pillar:.067,dense:true})
  }
 }
 f.set(15,53)
 // Narrow lane visible south of the transept in the oblique survey. Follow local elevations.
 let s=[-29.171,-22.339,-8.667,-.046,9.323,19.712,30.545,34.351,37.237]
 const pt=(i,k,up=.074)=>{
  let x=(i>5?-16.33+.361*(i-5):-16.561)+k*2.532
  let z=s[i]
  return [x,f.hill(x,z)+up,z]
 }
 for(let j=1;j<s.length;j++){
  f.face([pt(j-1,-1),pt(j-1,1),pt(j,1),pt(j,-1)],0x817d75,1)
  for(let k of [-1,1]){
   f.bar(pt(j-1,k,.116),pt(j,k,.116),.166,.169,grey)
   let v=j>1&&j<6&&k<0?1.617:1.117
   f.face([pt(j-1,k,.166),pt(j-1,k*v,.166),pt(j,k*v,.166),pt(j,k,.166)],0x9d907e,9)
  }
 }
 for(let v of [-17.793,-7.293,6.413,18.244,27.236]){
  f.tree(-20.083,v,f.hill(-20.083,v),v>0?6.33:5.192,2,.874)
 }
 const b=f.at(-20.414,0,-7.181,PI*.5)
 for(let k of [0,1,2])b.box(6.428*k,.084,0,.483,1.094,.332,0x9b9081)
 b.box(6.431,.094,0,13.023,.776,.206,0x857a6e)
}
function north(f){
 const t=f.at(18.253,0,5.924,-PI*.5)
 t.set(15,42)
 t.block(0,0,26.651,5.493,-.913,-.168,grey,0x90887a,0,9)
 t.box(0,-.104,2.792,26.414,.117,.193,paleStone)
 t.block(3.822,5.895,16.151,5.963,-.882,-.162,0xb9ab95,0xb1a591,0,9)
 t.block(-9.098,5.895,9.642,5.963,-.879,-.192,grey,0x788055)
 for(let x of [-11.056,8.088])t.tree(x,5.738,-.255,3.381,1,.814)
 for(let [x,z] of [[7.382,1.513],[-8.01,10.338]]){
  let p=f.at(x,0,z,x<0?PI*.5:-PI*.5)
  p.box(0,.648,0,.731,1.263,.408,0xb4aa9a)
  if(f.hi)for(let y of [.391,.943])p.beam([0,y,.179],[0,y,.242],.238,0x706f68,12,1,.238,true)
 }
 // The pavement in the aerial is unobstructed between the two windows and
 // the low return wall. The small, red-roofed annexes are further north.
 const corner=[16.22,4.771]
 for(const [start,end] of [[[14.649,-6.047],corner],[corner,[23.823,-3.121]]]){
  const w=f.edge(start,end)
  w.set(15,54);w.block(0,0,w.width+.052,.248,-.918,2.293,0x9a9892,0x71685e,0,1)
  w.box(0,2.295,0,w.width+.087,.106,.311,0xa19e97)
  if(w.med)railing(w,w.width,2.34,{h:.72,c:0x5d5549,pillar:.048,dense:true})
 }
 annexe(f.at(16.152,0,-18.049,PI*.5),5.445,2.394,2.551,true)
 annexe(f.at(19.961,0,-16.448),5.146,5.486,2.737,true)
 annexe(f.at(19.425,0,-11.024),6.526,4.647,2.623,false)
 annexe(f.at(23.738,-.357,20.401,PI*.5),6.639,7.641,2.908,true)
}
const paleStone=0xc9c0b3
export function parishCourt(f){
 pavement(f);rake(f);north(f)
 gate(f);flagpole(f)
 // Narrow pale side wall by the corner. Only its east end is visible in the tourist photo.
 // End elevation only. The return disappears behind the lane wall.
 const corner=f.at(0,-.196,0)
 corner.set(11,107)
 const shape=[[-14.329,25.133],[-11.702,25.133],[-11.702,30.649],[-13.114,32.737],[-14.329,32.737]]
 corner.prism(shape,-.862,8.33,0xa7a8a4,0x655f56)
 corner.prism(shape,8.295,8.501,0x6d685e)
 const fa=corner.edge([-14.329,25.133],[-14.329,32.737],.0)
 const en=corner.edge([-13.114,32.737],[-11.702,30.649],.01)
 corner.set()
 for(let j=1;j<7;j++){
   en.box(0,j*1.206,0,en.width,.025,.051,0x706e66)
   corner.box(-13.721,j*1.206,32.756,1.212,.025,.036,0x686563)
  }
 corner.box(-13.721,8.404,32.761,1.292,.117,.116,0x878078)
 fa.box(0,8.401,0,fa.width+.173,.188,.218,0x958d82)
 if(f.med){
  for(let j of [-1.811,1.711]){
   for(let y of [3.959,6.935])sash(fa,j,y,.013,1.248,1.477,{glass:0x4c5557,frame:0xa1988b,trim:.085,grille:true})
   fa.box(j,1.078,.034,1.993,2.806,.069,0x575048)
   fa.box(j,2.562,.17,2.53,.192,.459,0x766e64)
  }
  corner.pole(-13.339,32.797,.244,4.499,.033,0x493e33,6)
  corner.box(-13.339,4.339,32.838,.205,.148,.106,0x786e63)
 }
 annexe(f.at(7.956,-.094,31.073,PI*.5),8.704,11.436,3.834,true)
 annexe(f.at(17.559,-.347,31.428,PI),7.57,7.816,3.608,false)
 const p=f.at(23.429,-.403,29.193,PI*.5)
 p.block(0,0,11.87,4.662,-.492,.098,0x76705d,0x718050)
 p.tree(-.53,0,.112,5.371,2)
}
