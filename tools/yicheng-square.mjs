// Glass stair cover on the southeast corner of the intersection. The road
// and pavement stay intact. Model only the portion above ground.
import {shrubbery} from './planting.mjs'
const bronze=0x46504c,steel=0x9eaaa4,al=0xb8c2bd,tyre=0x313635
function stairCover(f){
 const n=10,run=12.89,w=4.103
 const x=i=>(i/n-.5)*run
 const roof=i=>.682+2.294*(1-(1-i/n)**1.825)
 f.box(0,.004,0,run,.117,w,0x343837)
 for(let i=0;i<n;i++){
  const a=x(i),b=x(i+1),u=roof(i),v=roof(i+1)
  for(const d of [-1,1]){
   const z=d*w*.5
   f.bar([a,u,z],[b,v,z],.153,.132,al)
   f.bar([a,.395,z],[b,.395,z],.144,.087,steel)
   f.block((a+b)*.5,z,b-a,.233,-.327,.359,0x898984)
   f.pane((a+b)/2,(u+.402)/2,z,b-a-.031,u-.402)
   f.box(a,u*.5,z,.083,u,.12,steel)
   f.bar([a,.455,z],[b,v-.105,z],.037,.042,al)
   f.bar([a,u-.186,z],[b,v-.152,z],.059,.064,bronze)
   if(i<9)f.box((a+b)/2,.132,z*.697,.977,.103,.958,0x434944)
  }
  f.bar([a,u,-w/2],[a,u,w/2],.111,.125,steel)
  for(let k=0;k<3;k++){
   const z=w*(k/3-.5),Z=z+w/3
   f.face([[a,u,z],[a,u,Z],[b,v,Z],[b,v,z]],0x50716e,5)
   f.face([[a,u-.028,z],[b,v-.028,z],[b,v-.028,Z],[a,u-.028,Z]],0x344446,5)
   f.bar([a,u,z],[b,v,z],.087,.069,al)
  }
 }
 for(let k of [-1,1]){
  const z=(w*.5-.064)*k
  f.box(run/2,roof(n)*.5,z,.156,roof(n),.181,bronze)
  f.bar([run/2-4.4,.574,z*.67],[run/2,1.041,z*.67],.081,.085,steel)
  f.pole(run/2,z*.67,.021,1.021,.053,steel,7)
 }
 f.box(run/2,roof(n),0,.247,.222,w+.219,bronze)
 f.box(run/2,roof(n)-.228,0,.219,.074,w*.491,0xc7e6d9,0,7)
 f.box(-run/2,.331,0,.238,.691,w+.189,0x7d817b)
 for(let i=0;i<5;i++)f.box(run/2-.087-i*.297,.14-.019*i,0,.281,.128,2.425,0x908978)
}
function cycle(p,j){
 const green=j%3===0?0x358955:0x528b5c
 for(const x of [-.537,.537]){
  const at=k=>[x+.318*Math.sin(k*Math.PI/8),.337+.318*Math.cos(k*Math.PI/8),0]
  for(let k=0;k<16;k++){
   p.beam(at(k),at(k+1),.024,tyre,4)
   if(k%4===0)p.beam([x,.337,0],at(k),.009,steel,3)
  }
  p.beam([x,.33,-.08],[x,.33,.08],.057,green,6)
 }
 for(const [x,y,X,Y] of [[-.537,.34,-.042,.315],[-.537,.34,-.221,.746],[-.197,.788,-.042,.315],[-.042,.315,.383,.672],[-.126,.51,.372,.815],[.537,.335,.317,.978]]){
  p.beam([x,y,0],[X,Y,0],.033,green,5)
 }
 p.box(-.21,.803,0,.247,.079,.178,tyre)
 p.beam([.322,.98,-.237],[.322,.98,.237],.027,bronze,5)
 p.box(.59,.764,0,.235,.215,.354,0x667262)
 p.box(.59,.881,0,.251,.029,.364,0xb0bbb2)
}
function stands(f,count,seed){
 f.box(0,.105,0,(count-1)*.908+.393,.13,.136,steel)
 for(let i=0;i<count;i++){
  const x=(i-(count-1)*.5)*.908,y=f.hill(x,0)+.231
  f.box(x,y+.397,0,.237,.818,.257,0x527b69)
  f.box(x,y+.834,0,.226,.088,.265,0xe1e0c8)
  if(i===count-2||i===3)continue
  cycle(f.at(x,y,.793,Math.PI*-.47+.041*(i%3)),i+seed)
 }
}
export function yichengSquare(at){
 // Two independent street entrances. Neither cuts a pedestrian path or
 // purports to reconstruct the underground shopping arcade.
 stairCover(at(-1400.5,2612.52,-.378))
 stairCover(at(-1387.67,2576.77,-2.762))
 const booth=at(-1396.993,2573.63,.348)
 booth.block(0,0,2.745,2.207,-.274,2.496,0xafa796)
 for(let k=0;k<4;k++){
  const w=k%2?2.154:2.673,q=booth.radial(k*Math.PI*.5,k%2?1.388:1.128)
  q.panel(0,1.683,.024,w-.262,1.201,0x495d66,5)
  for(let j=-1;j<=1;j++)q.box(j*(w-.294)*.5,1.683,.054,.051,1.244,.066,steel)
  q.box(0,2.34,.053,w-.064,.157,.165,bronze)
 }
 booth.box(0,2.58,0,3.025,.202,2.513,0x6c7b81)
 stands(at(-1394.74,2605.223,-.102),9,17)
 stands(at(-1410.633,2611.97,-.493),7,23)
 for(const [x,z] of [[-1420.82,2626.14],[-1424.8,2637.52],[-1428.76,2649.051]]){
  const f=at(x,z,-1.246)
  f.box(0,.126,0,3.531,.339,1.375,0x96988f)
  shrubbery(f,3.372,1.237,.246,.716,167+x,0x5b793c)
 }
 // White tubular barriers leave a gap at the zebra crossing. The west
 // boundary follows Yicheng Road instead of the building's oblique front.
 for(const [x,z,a,n] of [[-1439.834,2622.28,-1.255,8],[-1449.167,2651.122,-1.2567,13]]){
  const q=at(x,z,a)
  for(let j=0;j<n;j++){
   const t=(j+.5-n/2)*1.927,y=q.hill(t,0)+.14
   const p=q.at(t,y,0)
   p.box(0,.08,0,1.976,.111,.185,0x575b59)
   for(let r=0;r<4;r++){
    const u=(r-1.5)*.478
    const pt=i=>[u-.193*Math.cos(i*Math.PI/6),.653+.247*Math.sin(i*Math.PI/6),0]
    for(let i=0;i<6;i++)p.beam(pt(i),pt(i+1),.028,0xe1e1d4,5)
    for(let k of [-1,1])p.pole(u+.193*k,0,.054,.654,.028,0xd6d7d2,5)
   }
   p.box(.851,.329,0,.067,.186,.068,0xaa4631)
  }
 }
}
