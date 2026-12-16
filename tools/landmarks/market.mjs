import {PI,read,cos,sin,rand,atan2,tint,Frame,H,hypot} from '../architecture.mjs'
import {entryX,entryZ,stair,entryAngle,marketAt} from '../../anqing-river/dist/app/steps.js'
import {bunting} from '../bunting.mjs'
import {westFacades} from '../verandas.mjs'
import {portal,landing} from '../market-portal.mjs'
const road=read('anqing-river/dist/data/roads.json').find(r=>r[0]==='w1450146018')[7].map(([x,y])=>[x,-y])
const axis=(s,u,y)=>{let [x,z]=marketAt(s,u);return [x,y,z].map(i=>+i.toFixed(3))}
const base=[entryX,stair.top,entryZ],angle=entryAngle+PI/2
export const gate={id:'daopashi',title:'倒扒狮牌坊',area:'龙山路',category:'街巷',keywords:'倒扒狮步行街 古街 龙山路 石坊 西口',origin:base,a:angle,focus:axis(14.49,0,35.1),pose:[...axis(1.78,-.45,32.38),...axis(14.49,0,34.644),49],range:11,near:96,medium:410,priority:1,
 story:'从龙山路拾级而上，两根石色立柱上的狮子头朝下，前爪抵在柱脚。街西口如今这座牌坊是 1986 年仿建的。',dimensions:'按照片估计，柱心距约 4.2 米，通高约 6.5 米',detail:'根据街口正面、斜侧和上方影像估计台阶与铺面高差。狮雕与纹样为手绘轮廓建模。',build:f=>{westFacades(f);landing(f);portal(f.at(0,0,-14.49))}}
function along(s){
 for(let j=1;j<road.length;j++){
  const [x,z]=road[j-1],[X,Z]=road[j],l=hypot(X-x,Z-z)
  if(s<=l){
   let u=x+s*(X-x)/l,v=z+s*(Z-z)/l
   return [u,s>=0&&j===1&&s<34?stair.top:H(u,v)+.126,v,atan2(Z-z,X-x)+PI/2]
  }
  s-=l
 }
 throw Error('Outside route')
}
function festoon(f){
 // Position derived from the fr003 sign band. Kept in the landmark layer
 // to use same vector lettering as the street gate without a second atlas.
 if(f.hi){
  const shop=new Frame(f.job,-2496.138,34.957,2399.464,.6052)
  shop.text('童年大风车',.45,.0,.023,2.614,.402,0xfffaf4,0,{modern:true,neon:true})
  shop.text('童年 记忆',-1.631,0,.021,1.247,.197,0xace8e2,0,{modern:true,neon:true})
 }
 f.set(9,45)
 bunting(f,along)
 const lamps=f.job.lamps=[],rust=0x9d2722,cable=0x463d37
 const place=(g,x,y,z,k,r)=>lamps.push([...g.P(x,y,z).map(n=>+n.toFixed(3)),+r.toFixed(3),k])
 for(let [start,end,n,wide,height] of [[16.43,26.94,11,4.21,3.82],[36.91,82.02,47,4.896,4.263],[85,123.73,30,5.04,4.21],[134.28,179.46,29,5.32,4.12]]){
  if(!f.med&&start>28)continue
  const first=start<18
  let earlier=null
  for(let i=0;i<=n;i++){
   const mile=start+(end-start)*i/n,g=new Frame(f.job,...along(mile))
   let top=height+sin(i*.53)*.067,half=wide/2
   if(first&&(i===0||i===n)){
    for(let s of [-1,1])g.box(half*s,top*.5-.027,0,.1,top+.24,.1,rust)
    g.box(0,top+.124,0,wide+.15,.093,.084,rust)
   }
   if(f.med){
    for(let s of [-1,1]){
     const p=[s*half,top+.12,0],q=[s*(first?half:3.499),top+.144,0]
     if(!first)g.beam(p,q,.012,cable,4)
     if(earlier)f.m.beam(earlier.P(...p),g.P(...p),first?.025:.013,first?rust:cable,4,1)
     g.beam([0,top-.032,0],p,first?.009:.0045,cable,4)
    }
    const across=start>34&&start<84?8:7
    for(let j=0;j<across;j++){
     const seed=103*i+871*j+Math.round(700*start)
     const x=((j+.5)/across-.5)*wide+(rand(seed+461)-.5)*.042
     let w=first?1.111+.101*rand(seed+72):.931+.267*rand(seed+72)
     let k=Math.floor(rand(seed)*15)
     if(across===8&&i<=4){
      k=[[3,5,4,12,9,12,0,7],[7,1,5,6,11,0,0,1],[7,2,10,1,2,5,6,3],[6,13,1,6,0,12,2,1],[2,10,0,12,10,0,2,6]][i][j]
      if(i===2&&j===3)w=1.246
     }
     const y=top-.032+.152*Math.abs(x/half)-.39*w
     if(k===7&&first)k=0
     if(f.hi||i%2===0)place(g,x,y,0,k,w)
    }
   }
   earlier=g
  }
 }
}
const street={id:'lanterns',title:'倒扒狮步行街',area:'倒扒狮街',category:'街巷',keywords:'国货街 四牌楼 老街 灯笼 灯阵 步行 石板路',origin:along(67).slice(0,3),focus:along(54).slice(0,3).map((v,k)=>k===1?v+3:v),pose:[...axis(34.857,.454,33.64),...axis(56.38,-.364,35.881),61],range:28,priority:1,near:86,medium:276,maxDistance:618,
 story:'从西口穿过牌坊，石板路在两排商铺之间转折，再接上国货街。檐下与街心悬挂的彩灯，选取了节庆时的布置。',dimensions:'倒扒狮段道路中心线约 234 米',detail:'沿用开放地图街巷走向。用俯视图分隔屋顶单元，按实拍估计檐高、窗格和挑檐。花灯色彩与数量随时令而变。',build:festoon}
export default [gate,street]
