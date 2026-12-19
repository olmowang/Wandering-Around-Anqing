import {facesInClear} from './frontage-space.mjs'
// The shaded electronics strip and the two-storey row opposite the school
// have different bay widths. Only confirmed signs get specific names.
import {sash,ac,ordinary,rails,windows,rand,tint} from './street-walls.mjs'
import {homes,grille} from './market-fronts.mjs'
import {retailBay} from './renmin-shops.mjs'
import {longshanOffset} from '../anqing-river/dist/app/longshan.js'
const {min,max,round,sin}=Math
const metal=0x9d9d93,ash=0xb4b0a4
const colours={
 silver:[0xbebdb2,0x616a6e],balconies:[0xaba892,0x746e5e],tan:[0xb3a081,0x726755],
 blue:[0x9a9688,0x797268],black:[0x938e83,0x696963],mobile:[0x837c71,0x555557],
 west:[0xbab7aa,0x6b635b],school:[0xad6044,0x645953],'school-red':[0xa79782,0x716a5b],
 rear:[0xb8afa1,0x665c51],plain:[0xb5aa95,0x7d776d]
}
const boards={
 silver:['数码','通讯','手机维修','配 件','手机','通 讯'],
 balconies:['手机卖场','配 件','维修','数 码','手 机'],tan:['通 讯','手机维修','数 码','手 机','配件'],
 mobile:['5G','中国移动','通 讯','5G','手机'],blue:['手 机','通 讯','数码','手机卖场'],
 black:['数 码','5G','配 件','通 讯','维修'],
 school:['书 店','文 具','面 馆','文 印','阅读'], 'school-red':['书画','文 具','书 店','小 吃','饮 品'],
 west:['手机维修','照 相','小 吃','茶 庄','手机','药 房','文具','通信']
}
function stripe(s,i){
 if(s==='mobile')return 0x2557a2
 if(s==='silver')return [0x2b7547,0x255e3d,0x323331,0x375c85,0x345c94,0x646160][i%6]
 if(s.startsWith('school'))return [0x304e74,0x933b35,0xa83327,0xbb803a,0x763c34][i%5]
 return [0x374755,0x30383e,0x365b80,0x375e8b,0x3b4043,0x394d60,0x9c7049,0x26486c][i%8]
}
function deviceShops(q,w,s,seed){
 const names=boards[s],n=max(1,round(w/(s==='west'?4.82:4.32))),span=w/n
 const led=s==='mobile',y=q.hill(0,.26)+.215,head=y+(led?4.287:3.823)
 for(let j=0;j<n;j++){
  const x=span*(j+.5-n*.5),low=q.hill(x,.42)+.229,a=q.at(x,0,0)
  const i=s==='west'?j+seed%7:j
  const sign=names[i%names.length]
  retailBay(a,span,low,head,seed+7*j,{shut:s==='west'&&j%4<=1,sign:led?'':sign,
   stock:!led&&j%4===1,color:stripe(s,i),jamb:ash,awning:s==='school-red'&&j===2})
  if(led){
   a.box(0,head-.558,.601,span+.016,1.148,.157,0x245393)
   if(sign==='中国移动'){
    a.text(sign,0,head-.397,.703,3.042,.523,0xf3ede4,0,{modern:true})
    a.text('China Mobile',0,head-.83,.703,2.811,.276,0xf0eeee,0,{modern:true,numerals:true})
   }else a.text(sign,0,head-.517,.71,sign==='5G'?1.308:2.044,.597,0xf2eee2,0,{modern:true})
   a.box(0,head-1.27,.447,span-.063,.327,.573,0x242b30)
   for(let k=-2;k<=2;k++)a.box(k*.778,head-1.443,.665,.176,.035,.131,0xfbfdfe,0,7)
  }
 }
 q.box(0,head+.051,.196,w,.114,.624,metal)
 return head+.216
}
export function longRow({f,rings,base,h,lv,opts,seed}){
 const s=opts.section,[wall,roof]=colours[s],r=rings[0],cap=h-.289
 f.m.prism(rings,f.y+base,f.y+cap,wall,roof)
 for(let j=0;j<r.length;j++){
  for(const q of facesInClear(f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length])),1.91)){
   const w=q.width
   if(w<.69)continue
   const off=longshanOffset(q.x,q.z)
   const front=sin(q.a)*Math.sign(off)>.742&&Math.abs(off)<24
   q.box(0,h-.284,.116,w+.071,.162,.354,ash)
   q.box(0,h-.171,.213,w+.109,.093,.473,tint(roof,1.18))
   if(w<3.76||!front||s==='plain'){
    ordinary(q,0,.341,cap-.261,.036,w-.112,max(1,round(w/3.248)),lv,wall)
    if(s==='rear'&&w>7&&Math.abs(off)<37)for(let k=1;k<lv;k++)ac(q,-1.26,k*2.934+.284,.062)
    continue
   }
   if(s==='rear'){
    homes(q,w,.521,cap,lv,seed,'flats')
    continue
   }
   const low=deviceShops(q,w,s,seed),dy=(cap-low)/(lv-1)
   if(s==='balconies'||s==='tan'||s==='silver'){
    homes(q,w,low,cap,lv-1,seed,'flats')
    for(let k=0;k<lv-1;k++){
     const y=low+dy*k
     q.box(0,y,.387,w,.201,.956,ash)
     rails(q,0,.822,y,w,.811,.161,metal)
     if(!k)grille(q,0,y+dy*.55,w-.214,dy*.72,1.117)
    }
   }else{
    const n=max(1,round(w/(s==='west'?3.874:3.243))),span=w/n
    for(let k=0;k<lv-1;k++){
     const y=low+k*dy
     q.box(0,y,.167,w,.147,.368,ash)
     for(let i=0;i<n;i++){
      const x=span*(i+.5-n*.5),g=rand(i+seed+97*k)
      if(s==='mobile'){
       windows(q,x,y+.664,y+dy-.412,.043,span-.146,4,2,0x3a4449)
       q.box(x,y+dy-.344,.232,span+.025,.172,.566,0x5a574d)
      }else{
       const W=span*(s==='west'?.881:.798)
       sash(q,x,y+dy*.523,.052,W,dy*.554,4,metal,g>.54?0x4e5d60:0x68777a)
       if((s.startsWith('school')&&i%3!==2)||s==='west'&&k===0)grille(q,x,y+.514*dy,W+.16,.62*dy,.396)
       if(g<.29)ac(q,x+.24,y+.364,.072)
      }
     }
    }
   }
  }
 }
}
