import {facesInClear} from './frontage-space.mjs'
// Four corners of Longshan / Xiaosu. The banner is the 2024 treatment.
// Painted signs, stone joints, window spacing and heights are visual estimates.
import {windows,ordinary,sash,ac,shops,tint,rand} from './street-walls.mjs'
const stone=0xb5a497,metal=0xcdc9ba,glass=0x426866,frame=0x888e88
const sign={modern:true,edge:true}
function stoneBand(q,w,y,h,z,c){
 q.box(0,y,z-.092,w,h,.184,c)
 const n=Math.round(w/.93)
 for(let j=1;j<n;j++)q.panel((j/n-.5)*w,y,z+.012,.021,h,0x88796f)
 for(let j=1;j<Math.round(h/.82);j++)q.panel(0,y-h/2+h*j/Math.round(h/.82),z+.014,w,.02,0x93877b)
}
function blueBoard(q,w,h){
 const W=w-.55,Y=8.5,H=h-9.78
 q.box(0,Y+H/2,.344,W+.25,H+.25,.48,0x635e56)
 // Fluted enamel, pale sky, horizon and a simplified river silhouette.
 for(let j=0;j<19;j++){
  const c=[0x7398a6,0x83a7b7,0x9abbc6,0xabcace,0xa5c3c1][Math.floor(j/4)]
  q.panel(0,Y+(j+.5)*H/19,.597,W,H/19+.005,c)
 }
 for(let j=0;j<38;j++){
  const x=(j-18.5)*W/38
  q.panel(x,Y+H/2,.611,.024,H,0x678ea2)
  const k=1.54+Math.sin(j*.44)*.36+.24*rand(j)
  q.panel(x,Y+k*.5,.622,W/38+.01,k,0x7b9098)
 }
 for(let j=0;j<5;j++)q.bar([-W*.5,Y+.24+j*.2,.65],[W*.5,Y+.56+j*.18,.65],.034,.073,0xd1e0de)
 const lines=['警惕非法荐股','坚持理性投资','打击养老诈骗','守住“钱袋子”','远离非法集资','建设平安安庆']
 for(const [j,s] of lines.entries()){
  const y=Y+H*(.897-j*.118)
  q.text(s,.04,y-.044,.652,W*.73,1.37,0xdce2d9,0,sign)
  q.text(s,0,y,.676,W*.73,1.37,0x345569,0,sign)
 }
 for(let j=-2;j<=2;j++){
  q.bar([j*W*.21,h-.84,.24],[j*W*.21,h-.84,1.13],.044,.055,0x46453d)
  q.box(j*W*.21,h-.89,1.09,.36,.122,.22,0x434842)
 }
}
function branch(q,i,h,base){
 const w=q.width,front=i===0,visible=front||i===1||i===5||i===6
 if(!visible){
  ordinary(q,0,.3,h-.5,.024,w-.13,Math.max(1,Math.round(w/3)),8,stone)
  return
 }
 const floor=q.hill(0,1)+.7
 q.block(0,.117,w,.28,base,floor,0x837c71)
 windows(q,0,floor,3.62,.172,w-.38,Math.ceil(w/1.28),2,0x334444)
 const n=Math.max(2,Math.round(w/3.34))
 for(let k=0;k<=n;k++)q.block(w*(k/n-.5),.195,.246,.445,base,3.88,0x595653)
 for(let k=0;k<4;k++)q.block(0,.56+.15*k,w-.25,1.04+.306*k,base,floor-k*.146,0x898579,0xb5b0a7)
 q.box(0,3.73,.46,w+.075,.429,.47,0x392d2b)
 q.box(0,4.78,.473,w+.13,1.69,.78,0xe4e2db)
 q.box(0,5.627,.474,w+.16,.11,.85,0x9d3229)
 windows(q,0,5.68,6.92,.16,w-.35,Math.ceil(w/.89),2,glass)
 for(let j=0;j<w/.21;j++)q.panel(-w/2+.13+j*.21,6.32,.202,.022,1.27,frame)
 stoneBand(q,w+.072,7.68,1.57,.55,stone)
 if(front||i===5){
  q.text('徽商银行',.45,5.0,.90,5.14,1.01,0x302e2d,0,sign)
  q.text('HUISHANG BANK',.48,4.28,.905,4.97,.348,0x842b26,0,sign)
  // Simplified red circular sign, independent of the photographed lettering.
  q.beam([-3.04,4.82,.85],[-3.04,4.82,.933],.635,0xa7352c,28,1,.635,true)
  q.beam([-3.04,4.82,.934],[-3.04,4.82,.958],.504,0xe3dfd4,28,1,.504,true)
  q.text('徽',-3.04,4.82,.98,.91,.89,0xa7352c,0,sign)
  for(let j=0;j<67;j++)q.panel((j-33)*w/70,3.73,.716,.079,.093,0xaa291e,11)
 }
 if(front){
  q.text('华安期货',.66,7.94,.596,4.73,.98,0x343332,0,sign)
  q.text('HUAAN FUTURES',.69,7.27,.59,4.67,.336,0x49433d,0,sign)
  q.box(-2.53,7.72,.579,1.34,1.32,.12,0x95362f)
  q.text('华',-2.53,7.73,.658,1.07,1.08,0xf6efe0,0,sign)
  blueBoard(q,w,h)
 }else if(i===1){
  windows(q,-w*.109,8.46,h-3.46,.068,w*.717,9,13,0x5c898b)
  for(let k=0;k<=9;k++)q.box(w*(-.467+k*.0796),(h+5)/2,.147,.056,h-11.82,.079,metal)
  for(let k=0;k<5;k++)q.panel(w*(k%2?.18:-.27),10.5+k*3.09,.208,.82,.69,0x38494b)
  q.block(w*.397,.23,1.79,.53,8.49,h-.21,0xddd4c5)
  q.beam([w*.397,h-2.7,.49],[w*.397,h-2.7,.555],.656,0x514e45,24,1,.656,true)
  q.box(w*.397,(h+5.17)*.5,.53,.117,h-11.6,.094,0x5d5449)
 }else if(i===5){
  for(let j=0;j<6;j++)for(let k=0;k<2;k++){
   const x=(k-.02)*3.46,y=10.11+j*3.16
   sash(q,x,y,.051,2.48,1.63,3,frame,0x495955)
   if((j+k)%3===0)ac(q,x-1.24,y-.89,.08)
  }
  q.block(-w*.315,.568,3.17,1.51,7.88,h+.93,glass)
  windows(q,-w*.315,8.33,h-.1,1.35,3.127,3,12,0x467475)
  q.box(-w*.315,h+.51,.545,3.21,1.29,1.71,metal)
 }else windows(q,0,8.5,h-.8,.024,w-.11,3,14,glass)
}
export function xiaosuCorner({f,rings,base,h,opts,lv}){
 const kind=opts.section,r=rings[0],arc=kind==='arc',bank=kind==='huishang',brick=kind==='brick'
 const color=arc?0xacaeab:brick?0xa45c47:bank?stone:0xa8a398
 f.m.prism(rings,f.y+base,f.y+h-.29,color,0x77776f)
 for(let i=0;i<r.length;i++){
  const face=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length]))
  for(const q of bank||arc?[face]:facesInClear(face,1.93)){
   const w=q.width
   if(w<.4)continue
   q.box(0,h-.36,.19,w+.24,.71,bank?1.71:.72,bank?0xd6cbb5:metal)
   if(bank){branch(q,i,h,base);continue}
   if(arc&&i<6){
    for(let j=0;j<5;j++){
     const y=9.53+j*3.28
     windows(q,0,y,y+1.63,.142,w+.026,Math.round(w/1.12),1,0xada470)
     q.box(0,y-.823,.093,w+.09,1.653,.315,0xc1c2ba)
    }
    windows(q,0,.21,8.49,.185,w,3,4,0x536669)
    q.box(0,8.73,.464,w+.35,.37,1.04,0x82847d)
    if(i===0||i===5){
     const x=(i===0?-1:1)*w*.47
     q.pole(x,.081,.04,h+.47,1.02,0xbbbebc,18)
     q.pole(x,.081,h+.39,h+.76,1.29,metal,20)
     for(let j=3;j<h;j+=2)q.pole(x,.081,j,j+.047,1.036,frame,18)
    }
   }else if(w>2.2){
    const street=brick?(i===1||i===3):kind==='east'?(i<2||i>=7):kind==='wing'&&i===4
    if(!street)ordinary(q,0,.25,h-.77,.035,w-.21,Math.max(1,Math.round(w/3.61)),lv,color)
    else{
     const n=Math.max(1,Math.round(w/4.67))
     shops(q,-w/2+.16,w/2-.16,n,4.41,brick?[0xd4d2c7,0xb7b2a6]:[0xb84e2b,0x46746d,0x914538,0x405678],i+11)
     if(brick&&i===1)q.text('老百姓大药房',w*.21,3.91,.46,8.05,.88,0x9a3329,0,sign)
     for(let k=0;k<lv-1;k++){
      const y=4.42+(k+.48)*(h-4.9)/(lv-1)
      windows(q,0,y-.91,y+.91,.052,w-.37,Math.round(w/1.27),1,0x445659)
      for(let j=0;j<n;j++){
       const x=(j/n-.5)*w
       q.box(x,y,.16,.29,2.31,.41,brick?0xcdbaa1:stone)
       if(j>0&&(j+2*k)%4===1)ac(q,x+.61,y-.93,.09)
      }
     }
    }
   }
  }
 }
}
