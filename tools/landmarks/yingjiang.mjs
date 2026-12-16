import {TAU,PI,TAU8,cos,sin,tan,D,rect,step,abs,min,max,ceil,mix,rand,clamp,atan2,hypot,quadUV,circle,stairs,railing,arch,lattice,lantern,sites,local,H,blend,tint,Frame,color} from '../architecture.mjs'
import {crown} from '../temple-glazed.mjs'
import {monasteries} from '../cloister.mjs'
import {chant,upperGallery} from '../temple-wings.mjs'
import {roof,hall,horseHead} from '../traditional.mjs'
// a1081233987. Normal to the southern temple ridge inferred from four roofs.

const x0=-1024.38,z0=2928.42,bearing=.202,datum=21.88
const slate=0x37424c,gray=0x868a8e,cream=0xfffcf6,ash=0xbab3a4,ochre=0xe4a346,yellow=0xeab656,edge=0x303440,tile=0xc26642,vine=0x803a2b,ground=0xb5afa2
const ap=cos(PI/8),q=tan(PI/8),degree=TAU/8
const oct=r=>circle(0,0,r/ap,8,-PI/8)
function octPad(f,r,h,h1,c,flag=1,t=0){
 let k=oct(r)
 if(t)f.loft(k,oct(r+t),h,h1,c,flag,true)
 else f.prism(k,h,h1,c,c,flag,true)
}
function awning(f,r,end,h,rise,up,c,cap=false,base=false){
 const levels=f.hi?6:f.med?4:2,n=f.hi?10:f.med?6:2
 const pt=(k,t)=>{
  const radius=mix(r,end,t)
  let y=h+rise*t*(cap?.81+.19*t:.54+.46*t)+up*(1-t*.83)*abs(k)**5
  return [k*radius*q,y,radius]
 }
 for(let side=0;side<8;side++){
  let b=f.at(0,0,0,side*degree)
  const offset=p=>[p[0],p[1]-(cap?.15:.11),p[2]]
  const rolls=Math.round(2*q*r/(cap?.234:base?.231:.203))
  const uv=(k,t)=>[(k+1)*.5*rolls,t*hypot(r-end,rise)*3.69]
  for(let i=0;i<n;i++){
   let u=i*2/n-1,U=(i+1)*2/n-1,a=pt(u,0),z=pt(U,0)
   b.face([offset(a),offset(z),z,a],gray,11)
   if(f.med)b.bar(offset(a),offset(z),.131,.102,edge,11)
   if(f.hi)b.beam(a,z,base?.085:.061,0x707982,5,11)
   for(let j=0;j<levels;j++){
    let t=j/levels,T=(j+1)/levels
    const P=[pt(u,t),pt(U,t),pt(U,T),pt(u,T)]
    b.face(P,c,14,[uv(u,t),uv(U,t),uv(U,T),uv(u,T)])
    if(!cap||!j)b.face(P.map(offset).reverse(),tint(c,.79),11)
   }
  }
  if(f.hi&&!base&&!cap){
   // Full round roll ends are visible where the shadowed soffit meets each
   // shallow pitched apron. The roll continues as a filtered relief above.
   const count=Math.round(2*q*r/.203)
   for(let j=1;j<count;j++){
    const u=2*j/count-1,a=pt(u,0),b0=pt(u,.46)
    a[2]+=.051;a[1]+=.011;b0[1]+=.025
    b.beam(a,b0,.056,j%3?0x716f61:0x888173,4,1,.046,true)
   }
  }
  if(f.med){
   for(let j=1;j<=levels;j++){
    const a=pt(-1,(j-1)/levels),z=pt(-1,j/levels),r=cap?.142:.104
    b.beam(a,z,r,gray,6,11,r*.96,true)
    if(f.hi)b.beam([a[0],a[1]+r,a[2]],[z[0],z[1]+r,z[2]],r*.27,0x847b69,6)
   }
   const a=pt(-1,0),X=a[0]-.022,Y=a[1]+.056,Z=a[2]+.044
   b.beam([X+.04,Y-.09,Z-.11],[X-.113,Y+.274,Z+.149],.136,slate,6,11,.086)
   b.beam([X-.113,Y+.274,Z+.149],[X-.141,Y+.475,Z+.162],.085,0x5e615e,6,11,.039)
   if(f.hi){
    b.beam([X-.141,Y+.474,Z+.162],[X-.13,Y+.524,Z+.108],.048,0x4a4d4e,4)
    b.beam([X-.13,Y+.524,Z+.108],[X-.085,Y+.518,Z+.043],.041,gray,4,11,.012)
   }
   if(f.hi){
    let p=b.at(X,Y,Z)
    p.pole(0,0,-.37,-.044,.014,edge,4)
    p.lathe(0,0,[[-.674,.046],[-.585,.021],[-.573,.119],[-.442,.067],[-.417,.017]],0x554431,7)
    p.pole(0,0,-.785,-.66,.046,0x524531,4,1,.011)
    if(cap||base){
     const count=ceil(r*2*q/(cap?.175:.233))
     for(let idx=1;idx<count;idx++){
      let t=idx*2/count-1
      for(let j=0;j<(cap?4:2);j++){
       let a=pt(t,j/(cap?4:2)),z=pt(t,(j+1)/(cap?4:2))
       b.beam(a,z,base?.064:.046,idx%3===0?0x4f5557:0x45494f,4,1,base?.061:.038,!j)
      }
     }
    }
   }
  }
 }
}
function supports(f,r,y,out,h,stop=1,strip=0){
 const r2=r+out
 octPad(f,r+.056,y-h-.105,y-h+.067,gray,11,.107)
 octPad(f,r+.108,y-h+.038,y-.097,0xdfdcd1,11,out*.38)
 if(f.med){
  octPad(f,r+.132,y-h-.052,y-h+.035,0x313339,11,.026)
  octPad(f,r+.134,y-h+.061,y-h+.104,0x878990,11)
  octPad(f,r2+.026,y-.198,y-.154,0x848788,11)
 }
 octPad(f,r2-.079,y-.19,y-.074,edge,11,.15)
 if(f.med)octPad(f,r2+.013,y-.075,y+.022,0xbbc1be,11)
 if(!f.med)return
 for(let j=0;j<8;j++){
  let n=stop,b=f.radial(j*degree,r,y),w=(r2-.05)*2*q
  for(let i=0;i<n;i++){
   let k=(i+.5)/n-.5,s=strip?.153:Math.min(.245,w/n*.44)
   // Dark paired arms on a paler corbel face. The visible height of the
   // upper and lower courses differs, even when seen straight on.
   b.box(w*k,-h*.469,out*.51,s*.766,h*.826,out*.722,0x1a2026,0,11)
   for(let l of [-.349,-.73]){
    const Z=l===-.349?.934:.769
    b.box(w*k,h*l,Z*out-.083,s*1.314,h*.224,.303,0x1c232a,0,11)
    if(f.hi){
     b.box(w*k,h*(l+.129),Z*out-.021,s*1.541,h*.069,.19,0x989999,0,11)
     b.panel(w*k,h*l,out*Z+.073,s*.712,h*.122,0x4e4d49,11)
    }
   }
   if(f.hi){
    b.box(w*k,-.544*h,out*.822,s*.81,.194,.202,0x363c42,0,11)
    b.panel(w*k,-.556*h,out*.822+.102,s*.453,.071,0xc6c2b6,11)
   }
  }
 }
}
function niches(f,b,x,y,width,h,large=false){
 const n=large?6:4
 arch(b,x,y,.014,width,h,large?0x8f7557:0x8f806a,0xc6b798,large?.069:.027,11,width*.492,large?.043:.019,n)
 if(!large)return
 b.pole(x,.042,y+.106,y+h*.65,.123,0xb69866,6,11,.091)
 b.pole(x,.047,y+h*.649,y+h*.812,.098,0xc7aa79,7,11,.052)
 b.panel(x,y+.149,.093,width*.72,.125,0xd7c6a6,11)
}
function vault(b,r,level,y,w,h,limit,c){
 // Masonry is cut to the opening. The back surface sits inside the drum.
 const W=r*q,depth=level?.695:1.13,R=w*.5,steps=b.hi?16:8,Y=y+h-R
 for(let k of [-1,1]){
  b.panel(k*(W+R)/2,limit/2,0,W-R,limit,c,12)
  b.face([[k*R,y,0],[k*R,Y,0],[k*R,Y,-depth],[k*R,y,-depth]],0x85776a,10)
  if(b.hi)b.box(k*(R+.036),Y*.5+y*.5,.018,.07,Y-y,.055,0xd5c8b7)
 }
 if(y>0)b.panel(0,y/2,0,w,y,c,12)
 b.panel(0,(Y+y)/2,-depth,w,Y-y,level?0x795e48:0x483830)
 b.face([[-R,y,0],[R,y,0],[R,y,-depth],[-R,y,-depth]],0x898275)
 let p=(i,u,z)=>[cos(i*PI/steps)*(R+u),Y+sin(i*PI/steps)*(R+u),z]
 for(let j=0;j<steps;j++){
  let a=p(j,0,0),C=p(j+1,0,0),t=p(j,0,-depth),T=p(j+1,0,-depth),keystone=j===steps/2
  b.face([C,a,[a[0],limit,0],[C[0],limit,0]],c,12)
  b.face([a,C,T,t],j%3?0x81756a:0x796c63,10)
  b.face([[0,Y,-depth],t,T],level?0x795e48:0x483830)
  if(b.hi){
   let v=keystone?.119:.091
   b.face([p(j,0,.022),p(j,v,.022),p(j+1,v,.022),p(j+1,0,.022)],j%3?0xddcfbe:0xd7c9b7,12)
  }
 }
}
function drum(f,r,lo,hi,level){
 const opening=max(.68,1.119-level*.063),width=r*2*q,wall=level===0?0xe6dfcd:cream,cap=hi-lo
 if(!f.med){octPad(f,r,lo,hi,wall,12);return}
 octPad(f,r+.029,hi-.167,hi-.076,0x9a9586,12,.048)
 octPad(f,r+.084,hi-.085,hi,0xc8bdab,11)
 for(let j=0;j<8;j++){
  let b=f.radial(j*degree,r,lo)
  let y=level?.305:1.046,dh=level?min(cap-.589,2.71-level*.112):3.38
  if(level===0&&j!==1){b.panel(0,cap/2,0,width,cap,wall,12);continue}
  vault(b,r,level,y,opening,dh,cap,wall)
  if(f.hi){
   for(let s of [-1,1]){
    b.box(s*(width/2-.089),cap*.5,.046,.143,cap,.105,0xdfd7c5,0,12)
    b.panel(s*(width/2-.15),cap*.5,.106,.023,cap,0xb7a898)
    if(!level)continue
    if(level===2){
     niches(f,b,s*width*.25,.84,.506,1.515,true)
     for(let k=0;k<2;k++)niches(f,b,s*width*(.353+.042*k),1.58-k*.496,.154,.252)
    }else{
     let n=level===1?1:level===3?3:level===6?1:2
     for(let k=0;k<n;k++)niches(f,b,s*width*(.217+k*.082),n===1?1.65:(k%2===0?1.532:1.984)-.047*level,.177,.282)
    }
   }
   if(level===2||level===3){
    for(let k=0;k<17;k++)b.panel((k-8)*width/19,cap-.265,.018,.108,.139,0x978873,11)
   }
  }
 }
}
function spire(f){
 // Profile measured in the high resolution 2025 south elevation. Arris cables terminate at the eight corners.
 const bronze=0x812226,ox=0x481820,copper=0x972d2a,gold=0xefad12
 octPad(f,1.521,47.18,47.67,0x4c4140,11,-.114)
 octPad(f,1.437,47.58,49.08,gold,6,-.053)
 octPad(f,1.416,49.04,49.26,0xe5a533,6,-.22)
 if(f.med){
  octPad(f,1.531,47.582,47.725,0x836239,1,-.025)
  octPad(f,1.433,49.069,49.155,0xa5691e,1,.077)
  for(let s=0;s<8;s++){
   let p=f.radial(s*degree,1.425,47.61)
   p.bar([-.59,-.011,.016],[-.572,1.484,-.054],.049,.038,0xb87219,1)
  }
 }
 f.lathe(0,0,[[49.21,1.246],[49.56,.965],[50.045,.849],[50.32,1.117],[50.61,.948],[51.29,.75],[52.68,.672],[54.73,.49],[56.23,.381],[57.73,.23],[59.71,.09],[60.86,.02]],ox,f.hi?18:10,6)
 const hoops=[[50.36,1.276,1.74],[52.99,1.043,1.43],[55.15,.835,1.104],[56.79,.661,.911],[58.16,.495,.677],[59.16,.332,.415]]
 for(let [y,r,h] of hoops){
  let form=[[-.06,.514,ox],[.0,.77,ox],[.121,.841,ox],[.214,.743,ox],[.283,.699,bronze],[.52,.806,copper],[.758,.714,bronze],[.914,.529,ox],[1,.351,ox]]
  f.lathe(0,0,form.map(([t,k,c])=>[y+t*h,r*k,c]),bronze,f.hi?20:f.med?12:8,6)
  if(f.hi&&r>.45){
   // Pierced iron hoops, with a shadow gap to the solid vase below.
   const n=r>1.1?26:r>.78?22:18
   const at=(i,w,v)=>[r*w*sin(TAU*i/n),y+v*h,r*w*cos(TAU*i/n)]
   const upper=1.008,lower=1.129,z=.354,b=.107
   const metal=0x703435
   for(let j=0;j<n;j++){
    let a=at(j,lower,b),c=at(j+1,lower,b),l=at(j,upper,z),p=at(j+1,upper,z)
    f.beam(a,c,.039*r,metal,4,1)
    f.beam(l,p,.026*r,0x9f544b,4,1)
    f.beam(l,c,.026*r,0x6f2928,4,1)
    f.beam(p,a,.025*r,0x9b403b,4,1)
    if(j%2===0)f.beam(at(j,.67,b),a,.021*r,0x3f2928,4)
   }
  }
 }
 f.lathe(0,0,[[59.53,.194],[59.87,.29],[60.12,.132],[60.39,.103],[60.625,.183],[60.86,.031]],bronze,10,6)
 if(f.med)for(let j=0;j<8;j++){
  const b=f.at(0,0,0,j*degree+PI/8)
  let path=[[0,56.97,.684],[0,54.15,1.42],[0,50.63,2.893],[0,43.912,5.631]]
  for(let k=1;k<path.length;k++)b.beam(path[k-1],path[k],.019,0x51463a,4)
 }
}
function pagoda(f){
 f.set(8,75)
 const floorY=[0,8.15,15.68,22.47,28.677,34.528,39.86]
 const widths=[6.21,5.573,5.241,4.957,4.682,4.438,4.156]
 // Plinth, ambulatory and its 24 exposed columns.
 octPad(f,9.625,-.184,.21,0x827b6f,10)
 octPad(f,9.405,.192,.79,0xa49e92,10,-.073)
 octPad(f,9.518,.785,.95,0xc2b9a7)
 if(f.med){
  octPad(f,9.485,.263,.391,0xb7af9f)
  octPad(f,9.492,.684,.774,ash)
 }
 for(let s=0;s<8;s++){
  const b=f.radial(s*degree,8.822,0)
  for(let j=0;j<3;j++){
   let x=8.822*q*(j/1.5-1)
   b.pole(x,0,.95,4.083,.174,0x792b25,f.hi?10:6,1,.164)
   if(f.hi){
    b.lathe(x,0,[[.95,.296],[1.15,.209],[1.243,.235],[1.35,.181]],0x968c77,7)
    b.box(x,3.872,0,.538,.182,.505,0x633626)
    b.box(x,4.01,0,.752,.153,.531,0xc08d62)
   }
  }
  b.box(0,3.985,0,8.822*q*2+.15,.325,.433,0x7b352b)
  if(s<2&&f.med)stairs(b.at(0,0,2.578),3.313,.971,1.863,{n:6,c:0xb3aba1})
 }
 awning(f,10.602,6.283,4.227,1.187,.581,0x494e4d,false,true)
 for(let k=0;k<7;k++){
  const r=widths[k],y=floorY[k],Y=floorY[k+1]||44.054,H=Y-y
  const top=k===6,spread=1.116-.061*k,ledge=top?43.386:k===0?5.522:y+H*(k===1?.675:.603)
  const bodyEnd=top?1.361:k===0?H*.181:k===1?H*.2:H*.214
  drum(f,r,y-.07,ledge-bodyEnd+.142,k)
  supports(f,r,ledge-.014,spread,bodyEnd,Math.max(8,12-Math.floor(k/2)))
  if(top){
   awning(f,r+spread+.163,1.26,ledge,4.269,.439,0x393937,true)
   if(f.hi)for(let s=0;s<8;s+=2){
    const b=f.radial(s*degree,2.619,0)
    b.box(0,46.159,0,1.132,1.313,.707,0xf6eee3)
    arch(b,0,45.53,.404,.638,1.011,0x25211e,0xe9dfce,.08)
    b.box(0,46.758,0,1.361,.128,1.057,0x4a4b47,0,11)
    b.pole(0,0,46.788,47.038,.742,slate,4,11,.36)
   }
   continue
  }
  // Waist eave and the separate cantilever carrying the parapet.
  if(k>0)awning(f,r+spread+.374,r-.198,ledge,.73,.443-.014*k,0x4c4e49)
  octPad(f,r-.128,ledge-.155,Y+.058,0x30343b,11)
  if(f.med){
   octPad(f,r+.035,ledge+.571,ledge+.68,0x7a7c75,11,.07)
   octPad(f,r+.124,ledge+.689,ledge+.874,0x494e51,11,.052)
   octPad(f,r+.213,ledge+.866,ledge+.953,0x989890,11)
  }
  let upper=widths[k+1],ledgeR=upper+1.404-k*.046
  supports(f,r-.151,Y-.273,ledgeR-r+.151,k?H*.209:1.17,11-Math.floor(k/2))
  octPad(f,ledgeR+.035,Y-.34,Y-.203,0x3c454f,11)
  octPad(f,ledgeR+.077,Y-.205,Y-.021,0xb3b1a8,11,-.046)
  octPad(f,ledgeR-.08,Y-.024,Y+.619,0xccb8a2,12)
  if(f.med){
   octPad(f,ledgeR-.021,Y+.611,Y+.686,0xccb48d,12)
   for(let s=0;s<8;s++){
    let b=f.radial(s*degree,ledgeR-.047,Y)
    const w=ledgeR*2*q
    for(let t of f.hi?[-.49,-.248,0,.248]:[-.49]){
     b.box(w*t,.37,0,.108,.759,.157,0xb09272,0,12)
     if(f.hi&&t===-.49)b.pole(w*t,0,.754,.961,.087,0xd6bf92,5,11,.021)
    }
   }
  }
 }
 spire(f)
}

export default [
 {id:'yingjiang',title:'迎江寺',area:'沿江老城',category:'古城',keywords:'山门 大雄宝殿 迎江禅寺',origin:[x0,datum,z0],a:bearing,
  focus:[-1022,36,2918],pose:[-1118,146,3073,-1020,36,2906],range:177,priority:4,
  story:'寺院面向长江，天王殿、大雄宝殿、振风塔及后殿沿轴线依次展开。山门前的一对铁锚，寄托着江城如船、古塔如桅的民间想象。',
  dimensions:'天王殿 10.4 米 · 大雄宝殿 17.72 米',detail:'参考正俯与斜视航拍、山门视频和院内照片。主殿比例据资料换算，廊屋开间及偏院为估读。',build:compound},
 {id:'zhenfeng',title:'振风塔',category:'古城',area:'迎江寺',keywords:'万佛塔 迎江寺 古塔',origin:[x0,datum,z0],a:bearing,
  focus:[x0,52.31,z0],pose:[-1080,67,3030,x0,51.78,z0],range:62,priority:5,
  story:'明隆庆四年（1570 年）落成，旧称万佛塔。八角七层的砖石塔立在迎江寺轴线上，飞檐与平座随塔身逐层向上收分。',
  dimensions:'净高 60.86 米 · 八角七层',detail:'塔台、回廊、腰檐、平座和塔刹分别建模。高位实拍校正层高比例，局部纹样概括。',build:pagoda,
  control:({bounds})=>{if(abs(bounds[4]-82.74)>.02)throw Error('核对塔刹高度')}},
]

function templeBase(f){
 const side=tint(ash,.83),sand=0xbeb8a5
 // Stepped courts. South gate is separate from the rear precinct in OSM.
 const back=local(sites.yingjiang,x0,z0,bearing)[0].map(([x,z],i)=>[x,(i===2||i===3)?26.5:z])
 f.prism(back,-7.14,-3.08,side,0xa0a28a,10)
 f.prism([[-55,13.83],[-55,-21],[-32,-56],[-28,-89],[17,-89],[25,-67],[24.16,20],[5.34,19.79],[5.21,26],[-25.3,27.2],[-25.55,13.92]],-3.15,-.12,side,sand,10)
 f.prism([[-26.2,26],[-26,13.7],[5,13.6],[5,20],[24.2,20],[22.67,48.9],[7.57,52.5],[-12,49.65],[-26.1,51.89]],-7.16,-4.68,side,ground,10)
 f.block(-.105,31.294,50.6,12.224,-4.713,-3.028,ash,sand,0,9)
 f.prism([[-25,20],[-25,26],[5,26],[5,20]],-3.28,-2.985,ground,sand,9)
 f.block(0,-31.03,31.86,82.05,-2.78,-.028,ash,0xb5ada1,0,9)
 f.block(0,18.79,24.63,19.08,-3.1,.054,0x9d9585,ash,0,9)
 f.block(0,18.77,24.97,19.23,-.171,.188,0xa69c8f,0xd0c9b7)
 f.block(0,18.7,25.137,19.46,.19,.29,0xd0cabc)
 for(let s of [-1,1]){
  f.block(s*4.7,41.56,8.8,15.84,-6.86,-4.635,side,ash,0,9)
  f.block(s*10.51,32.81,14.74,8.85,-3.08,-2.99,side,0xbab3a4,0,9)
 }
 if(!f.med)return
 stairs(f.at(0,-3.014,33.87),5.29,3.304,5.43,{side:.32,n:19,c:0xb4a38e})
 for(let s of [-1,1]){
  const r=f.at(s*7.631,.295,28.413)
  railing(r,9.158,.009,{c:0xe5e0d5,h:1.003,span:1.365,solid:true})
  if(f.hi)for(let j=0;j<6;j++){
   let x=-3.82+j*1.524
   r.box(x,.484,.084,1.219,.426,.048,0xe6e0d7)
   r.pole(x,.142,.425,.57,.101,0xe2dbca,8)
  }
  stairs(f.at(s*14.68,-3.014,31.84),2.078,2.91,5.979,{side:.258,n:17,rails:true,c:0xb6aa99})
  f.box(0,-1.923,28.373,24.392,.212,.139,0x857864)
 }
 f.box(0,-2.446,28.36,24.626,.214,.139,0xb7afa2)
 stairs(f.at(0,-4.65,40.12),5.31,1.629,2.71,{side:.26,c:0xb9b4a8})
 stairs(f.at(0,-5.953,52.555),4.349,1.339,3.013,{side:.194,n:9,c:0xac9985})
 for(let s of [-1,1]){
  f.box(s*11.782,-1.939,28.387,.584,1.78,.218,0xccc2ad)
  for(let i=0;i<4;i++)f.box(s*(3.275+i*2.617),-.31,28.417,.163,.24,.14,0x756e68)
  f.at(-s*12.392,0,17.14,s*PI/2).box(0,-.18,.128,14.9,.19,.17,0x988f82)
 }
 if(!f.hi)return
 // Border, runnels, and long paving stones on the central procession.
 for(let s of [-1,1]){
  f.box(s*2.49,-.012,-16.16,.133,.028,12.15,0x817c69)
  f.box(s*2.79,-.012,-16.16,.132,.028,12.15,0x8e8371)
  f.box(s*12.61,-.012,-21.96,.177,.027,61.74,0x867d69)
  f.box(s*13.12,-.012,-21.96,.357,.027,61.74,0x978b78)
 }
 for(let i=0;i<18;i++)f.box(0,-.008,-10.523-i*.674,4.697,.024,.655,tint(0xb9b09d,.95+rand(i+33)*.113))
}
function anchor(f){
 const iron=0x343638
 f.beam([0,-.045,0],[0,2.064,.283],.071,iron,8,1,.059)
 f.beam([-.919,1.87,.247],[.92,1.87,.247],.064,iron,7,1,.054,true)
 for(let k of [-1,1]){
  let a=[0,.35,.085]
  for(let j=1;j<=6;j++){
   let b=[k*(j/6)*.896,.355+Math.pow(j/6,1.7)*.559,.084+(j/6)*.116]
   f.beam(a,b,.079,iron,6,1,.061);a=b
  }
  f.face([[k*.6,.821,.181],[k*1.12,.799,.211],[k*1.034,1.261,.241]],iron)
 }
 for(let i=0;i<12;i++){
  let pt=t=>[cos(t)*.147,2.13+.147*sin(t),.275]
  f.beam(pt(i*PI/6),pt((i+1)*PI/6),.029,iron,5)
 }
}
function southGate(f){
 const b=f.at(0,-4.603,42.515),golden=0xeeb647,fac=0xfff0d1,wood=0x752e23
 b.box(0,.015,0,16.234,.115,12.955,0xb8aa9b,0,9)
 for(let k of [-1,1]){
  b.box(k*7.561,3.196,0,.58,6.392,12.565,golden)
  b.box(k*4.724,3.127,3.79,6.069,6.24,.59,golden)
  if(b.med){
   b.box(k*5.668,2.874,4.097,2.242,4.444,.072,0xf2e1b5)
   b.box(k*5.668,2.874,4.15,2.116,4.289,.068,0xf7edce)
  }
  b.box(k*5.461,3.046,-4.164,4.385,6.082,.347,golden)
  b.box(k*4.747,.232,3.844,5.91,.487,.625,0x79513f)
  b.box(k*7.489,3.149,5.92,.617,6.304,.680,0xd9c9ad)
  if(b.med){
   b.panel(k*7.49,3.168,6.284,.521,5.705,0xfff0dd)
   b.pole(k*2.997,5.954,0,6.412,.244,0xac2b20,b.hi?12:6,1,.217)
   b.pole(k*2.997,5.954,0,.294,.341,0xc0b3a3,8)
   b.pole(k*2.997,5.954,.295,.411,.297,0x9d907d,8)
   if(b.hi){
    anchor(b.at(k*6.738,.061,5.966,k*.182))
    lantern(b,k*4.893,5.13,5.797,.496)
    b.box(k*2.07,1.79,4.112,.598,.871,.057,0x254136)
    b.box(k*2.1,1.815,4.156,.508,.067,.021,0xd9bd74)
   }
  }
  b.box(k*2.278,1.76,4.006,.088,3.549,.234,0xe5d6ae)
 }
 b.box(0,6.044,5.969,15.914,.337,.424,wood)
 // Round-headed entry, open through to the dark inner vestibule.
 const r=1.693,top=2.399
 for(let j=0;j<18;j++){
  const pt=(i,R,z)=>[cos(i*PI/18)*R,top+sin(i*PI/18)*R,z],A=pt(j,r,4.088),B=pt(j+1,r,4.088)
  b.face([B,A,[A[0],6.217,4.088],[B[0],6.217,4.088]],golden)
  b.face([A,B,pt(j+1,r,3.491),pt(j,r,3.491)],0x998c7a)
  b.face([pt(j,r,4.131),pt(j,r+.168,4.131),pt(j+1,r+.168,4.131),pt(j+1,r,4.131)],fac)
  b.face([[B[0],6.217,3.491],[A[0],6.217,3.491],pt(j,r,3.491),pt(j+1,r,3.491)],ochre)
 }
 for(let k of [-1,1])b.box(k*1.772,top/2,4.104,.162,top,.069,fac)
 b.box(0,4.734,4.128,3.327,1.07,.12,0x672e24)
 b.text('迎江寺',0,4.732,4.197,3.067,.917,0xe6b85e,0,{rtl:true})
 b.box(0,6.23,0,15.42,.271,12.42,0x684834)
 roof(b.at(0,6.525,0),16.02,14.108,3.457,{tile:0xb65b3c,turn:.25,ornament:.59,end:golden,rib:.216,brackets:true})
 for(let s of [-1,1]){
  const w=s===-1?16.336:14.142,x=s*(7.91+w/2)
  if(s<0)chant(b.at(x,0,.856),w)
  else upperGallery(b.at(x,0,.15),w)
  for(let d of [1.861,4.637])if(b.hi){
   b.box(s*4.702,d,-3.939,2.192,.071,.123,0xbd8c4f)
  }
 }
}
function sideHouse(f,w,d,h,variant=false){
 let b=f,wall=variant?0xf0be55:0xebae44,front=1.727,n=Math.max(3,Math.round(w/3.23)),top=h*.775
 b.block(0,-front*.5,w,d-front,-.49,top+.073,wall)
 b.box(0,.204,0,w+.237,.621,d+.127,0x968579)
 roof(b.at(0,top,0),w+.17,d+1.2,h-top,{turn:.087,tile:0x62635e,crest:.173,ornament:.23,end:wall})
 for(let s of [-1,1]){
  let a=b.at(s*(w/2+.25),top-.084,0,-s*PI/2)
  horseHead(a,d+.088,h-top+.697,wall,0x4e5251,3,.244)
  if(f.med){
   a.panel(0,-1.047,.141,.9,1.544,0x5a3828)
   a.panel(0,-1.054,.155,.654,1.337,0x533a32)
   if(d>6){
    const X=s*(d/2-1.26)
    arch(a,X,-top*.399,.144,1.447,top*.326,0x463325,0xe9bd62,.147)
    if(a.hi){
     a.box(X,-top*.389,.252,1.61,.171,.242,0xf3e1b7)
     for(let j=-3;j<=3;j++)a.box(X+j*.206,-top*.343,.222,.036,.645,.053,0x694338)
     a.box(X,-top*.312,.275,1.524,.077,.079,0x754c33)
     for(let k=0;k<3;k++){
      a.panel((k-1)*.195,-.89,.165,.043,1.085,0x956346)
      a.box((k-1)*1.821,-top*.664,.16,1.51,.097,.138,0x9b6e47)
     }
    }
   }
  }
 }
 for(let i=0;i<2;i++){
  const h1=(top-.37)*.5,Y=.295+i*h1
  b.box(0,Y,d/2-.968,w,.181,2.011,0x674033)
  b.box(0,Y+h1-.158,d/2-.142,w,.41,.148,0x59322b)
  if(!b.med){b.panel(0,Y+h1*.47,d/2-front+.064,w-.26,h1*.79,0x704638);continue}
  for(let j=0;j<=n;j++){
   const X=(j/n-.5)*w
   b.box(X,Y+h1*.49,d/2-.246,.199,h1,.215,0x703328)
   if(j===n)break
   const u=X+w/n/2,win=j%4!==1||i===1
   b.panel(u,Y+h1*.458,d*.5-front+.052,w/n-.56,win?h1*.527:h1*.817,0x624033)
   if(b.hi)for(let t of [-1,1])b.panel(u+t*.46,Y+h1*.476,d*.5-front+.076,.737,win?h1*.393:h1*.624,0x403531,5)
  }
  if(i===1)railing(b.at(0,Y+.05,d/2-.22),w,.037,{h:.786,c:0x633328,dense:true,span:2.037})
 }
}

function incense(f,k){
 const brass=0x665443,bronze=0x464137,met=0x897147
 f.box(0,.108,0,2.123,.171,1.344,0x9d8f7b)
 for(let x of [-.839,.839])for(let z of [-.388,.388])f.pole(x,z,.193,1.032,.076,brass,6,1,.098)
 f.box(0,.846,0,1.928,.466,1.003,bronze)
 f.box(0,.778,.508,1.767,.039,.032,met)
 f.box(0,1.162,0,2.262,.223,1.179,brass)
 f.box(0,1.273,0,2.057,.031,1.067,0x999184)
 if(!f.hi)return
 for(let x of [-.753,.753])f.box(x,.868,.53,.137,.365,.041,met)
 for(let i=0;i<20;i++){
  let x=(rand(i+28+k)-.5)*1.457,z=(rand(i+112+k)-.5)*.706
  f.pole(x,z,1.276,1.383+.278*rand(89+i),.011,0xa05434,4)
 }
}
function courtyard(f){
 for(let side of [-1,1])incense(f.at(side*5.038,-2.991,30.121),side+2)
 const b=f.at(0,.02,-15.486),c=0x454337
 b.pole(0,0,-.04,.212,1.244,0xa8a193,8)
 b.pole(0,0,.203,.412,1.002,0x766c59,8)
 b.lathe(0,0,[[.409,.471],[.731,.766],[.956,.878],[1.005,.923],[1.16,.844],[1.293,.499],[1.959,.479],[2.089,.866],[2.308,.579],[2.372,.407],[2.904,.391],[3.146,.79],[3.431,.277],[3.565,.143],[3.719,.241],[3.997,.03]],c,8,1,true)
 if(f.hi)for(let k=0;k<6;k++){
  let p=b.radial(k*PI/3,.463,0)
  p.pole(0,0,1.279,2.072,.066,0x554c36,6)
  p.pole(0,-.104,2.396,3.084,.058,c,6)
  p.box(0,1.69,.031,.293,.449,.047,0x232824)
 }
 for(let s of [-1,1]){
  f.at(s*7.089,0,-15.966).box(0,.079,0,3.265,.23,2.77,0x8d8678)
  f.tree(s*9.573,-14.721,0,s===1?13.48:12.781,2,1.088,.732)
  f.tree(s*11.126,-52.058,0,12.4+s*.508,2,1.09,.844)
  f.tree(s*4.317,52.926,-5.89,12.68+s*.224,0,.472,.836)
  f.tree(s*15.616,35.864,-3.031,5.413,2,.85,1.019)
  if(!f.med)continue
  for(let z of [52.926,-14.721,-52.058]){
   const y=z>0?-5.886:0,X=s*(z>0?4.317:z< -40?11.126:9.573),r=z>0?1.45:1.842
   f.pole(X,z,y-.19,y+.181,r,0xb7ab98,16)
   f.pole(X,z,y+.176,y+.204,r-.15,0x8c7351,16)
  }
  const m=f.at(s*8.999,-3.013,31.054)
  m.box(0,.195,0,3.925,.417,1.719,0xb4afa3)
  m.box(0,.863,0,3.587,1.061,1.451,0x7a4b31)
  m.box(0,1.101,0,3.667,.753,1.465,0x372f27)
  if(f.hi)for(let t of [-1,1])m.box(t*1.712,1.693,0,.119,3.24,.129,0x63432d)
  roof(m.at(0,3.084,0),4.103,2.207,.655,{turn:.179,tile:0x656258,ornament:.31,crest:.119})

 }
}
function compound(f){
 f.set(8,84)
 templeBase(f);southGate(f)
 // Daxiong Hall sits on a separate terrace. 17.72 m from lower forecourt to ridge head.
 const b=f.at(0,.305,18.973)
 hall(b,23.497,17.217,12.031,{eaveH:6.731,bays:5,front:2.086,r:.224,plinth:.247,tile:0xbf623e,turn:.112,ornament:.254,body:0xfffcf3,wood:0x683326,panel:0x362723,rib:.304,detail:1,lanterns:true,eaves:.988,sideWall:true,back:true,sign:'大雄宝殿'})
 crown(b)
 b.lathe(0,0,[[12.817,.324],[13.113,.274],[13.199,.332],[13.416,.169],[13.6,.29],[13.811,.122],[14.035,.24],[14.34,.059]],0x864124,8)
 // Long covered passages flank the tower court, a darker blue-grey than the central roofs.
 monasteries(f)
 // The hall behind the pagoda has a tall screened clerestory under a second roof.
 const p=f.at(0,-.026,-35.441)
 hall(p,27.93,19.761,9.425,{bays:7,eaves:.927,eaveH:6.181,hip:4.271,body:0xedd9aa,wood:0x57271b,turn:.547,plinth:.613,tile:0xb85436,detail:1,lanterns:true,sideWall:true,front:2.921,rib:.247,back:true,ornament:1.156,sign:'毗卢殿'})
 p.block(0,0,23.432,14.94,6.962,11.799,0x583024)
 if(f.med)for(let [s,d,W] of [[0,7.49,22.118],[PI,7.49,22.118],[-PI/2,11.751,13.69],[PI/2,11.751,13.69]]){
  let c=p.radial(s,d)
  c.panel(0,9.997,0,W,2.115,0x382522)
  if(f.hi)for(let j=0;j<Math.round(W/.195);j++)c.box(j*.195-W*.5,9.997,.041,.066,2.122,.071,0x845039)
  for(let Y of [8.805,11.14])c.box(0,Y,0,W+.033,.156,.11,0xc78f63)
 }
 roof(p.at(0,11.496,0),24.899,15.861,5.503,{tile:0xc46845,hip:4.091,rib:.245,ornament:1.11,turn:.599})
 stairs(p.at(0,0,11.748),4.947,.639,1.479,{side:.259})
 const book=f.at(0,-.073,-68.013)
 hall(book,23.282,17.866,10.11,{eaves:.79,eaveH:6.815,bays:5,body:0xe6af61,front:1.715,wood:0x623126,tile:0xb45e3d,hip:3.41,lanterns:true,rib:.261,sign:'藏经楼'})
 book.block(0,0,19.551,13.515,7.434,11.533,0x865542)
 if(f.med)for(let side of [-1,1]){
  let t=book.at(0,9.846,6.778*side,side===-1?PI:0)
  for(let k=0;k<7;k++)lattice(t,(k-3)*2.713,0,.01,2.519,2.414,0x5e352b,0x503d34,4)
 }
 roof(book.at(0,11.285,0),20.49,14.234,4.457,{tile:0xbd5c40,hip:3.693,turn:.507,rib:.246,brackets:true})
 // Ancillary roofs are estimated from overhead imagery. Avoid inventing interiors.
 sideHouse(f.at(-50.723,-2.979,-24.299,-PI/2),14.697,7.288,8.11,true)
 sideHouse(f.at(-29.536,-2.982,-72.08,-PI/2),29.085,8.913,9.406)
 hall(f.at(42.63,-2.954,-84.849,-.202),33.037,12.198,8.294,{bays:7,body:0xe4c590,front:1.587,tile:0x68615a,turn:.146,detail:0})
 for(let [X,Z,Y,h,w] of [[-33,-45,-.82,12,.94],[-16,-54,-.08,11,.984],[-28,-54,-.088,12,.861],[27,-67,-3.03,8,.891]]){
  f.tree(X,Z,Y,h,2,w,.89)
 }
 for(let j=0;j<60;j++){
  let x=-54.827-rand(130+j*33)*28.1,z=-39+rand(57+j*45)*51
  if(x< -64&&z< -34)continue
  f.tree(x,z,-3.043,6.4+rand(481+j)*7.4,2,.873+.19*rand(j),.759+.291*rand(j+32))
 }
 detailCourt(f);courtyard(f)
}

function detailCourt(f){
 // Lateral galleries and short links to the hall, visible on both sides of the high, frontal view.
 for(const s of [-1,1]){
  const b=f.at(s*18.316,-.136,22.994)
  b.box(0,-1.517,-.907,12.062,3.033,8.386,0xab9b88,0,10)
  b.box(0,-.092,-.907,12.084,.33,8.486,0xaaa290,0,9)
  b.box(0,.056,-.907,12.218,.184,8.628,0xbab5a7)
  b.box(0,2.773,.67,12.043,.204,.231,0x684632)
  b.box(0,1.233,-1.049,12.037,2.856,.22,0xd2c9b1)
  roof(b.at(0,2.974,0),11.817,3.827,.871,{tile:0x6f6c5c,turn:.146,ornament:0,crest:.108,rib:.19,open:true})
  for(let j=0;j<6;j++){
   let x=(j-2.5)*2.227
   b.pole(x,.639,.042,2.885,.097,0x58362b,6)
   if(f.med)b.box(x,.193,.639,.292,.292,.295,0x948b7a)
  }
  if(f.med)for(let i=0;i<3;i++){
   let x=(i-1)*3.113
   b.panel(x,1.473,-.925,2.563,2.414,0x4b3929)
   if(f.hi)lattice(b,x,1.471,-.887,2.487,2.374,0x583227,0x352828,4)
  }
  // Moulded raised apron, dark plinth and white returns at the two corners.
  f.box(s*11.747,3.619,26.568,.718,6.289,1.901,0xeee9dc,0,12)
  f.box(s*11.726,1.099,26.71,.674,1.346,1.684,0x4e4a42)
  f.box(s*9.361,.915,25.661,4.641,.62,.344,0x3e4140)
  f.box(s*9.361,1.26,25.661,4.541,.165,.386,0xf3eee2)
  const r=f.at(s*7.631,.295,28.413)
  if(f.hi)for(let j=0;j<6;j++){
   let x=-3.82+j*1.524
   for(let v of [.28,.68])r.box(x,v,.125,1.334,.042,.065,0xf5eee2)
   for(let k of [-1,1])r.box(x+.623*k,.48,.133,.053,.412,.061,0xf3eee5)
   // Carved panel, in relief rather than painted pattern.
   for(let k=0;k<8;k++){
    let a=TAU*k/8
    const p=r.at(x+.161*cos(a),.48+.125*sin(a),.14)
    p.beam([-.064*cos(a),-.037*sin(a),0],[.067*cos(a),.038*sin(a),0],.035,0xf1e7d7,6,1,.019)
   }
  }
  // Boundary wall, step copings and recessed windows.
  let w=f.at(s*24.633,-3.01,31.48,-s*PI/2)
  w.box(0,1.727,0,10.796,3.37,.326,0xe9b451,0,12)
  w.box(0,.336,0,10.826,.644,.367,0x6e6254,0,10)
  roof(w.at(0,3.36,0),10.821,.847,.454,{turn:.024,ornament:0,crest:.097,tile:0x514f4a})
  // Short footwall between the tree planters and temple shopfronts.
  const p=f.at(s*12.55,-5.963,50.244)
  const len=s>0?5.44:20.134,cx=s>0?-7.312:0
  p.box(cx,.594,0,len,1.285,1.728,0x817669,0,10)
  p.box(cx,1.306,0,len+.17,.18,1.816,0xbeb09e)
  if(s>0){
   p.box(.01,.042,-.31,15.424,.165,2.727,0xb3a893,0,9)
   p.box(.01,.133,-.017,15.451,.099,2.153,0xaaa592,0,9)
  }
  p.box(0,.117,2.912,19.124,.262,4.226,0xb8b2a3,0,9)
 }
 // Carved lintel and deep doors, vestibule screen visible through the arch.
 let b=f.at(0,-4.603,42.515)
 for(let k of [-1,1]){
  b.box(k*2.01,1.709,2.887,.165,3.445,2.091,0x58221a)
  b.box(k*1.908,1.513,2.243,.081,.213,.12,0x986337)
  b.box(k*3.739,2.201,-1.87,4.354,4.286,.145,0x54281d)
  b.box(k*1.754,1.87,-.839,.176,3.747,.324,0x86402a)
  b.box(k*2.791,.456,.489,.877,.953,.82,0xb57b47)
  b.pole(k*1.53,2.096,0,.924,.047,0x948468,6)
  b.pole(k*1.53,2.096,.923,1.058,.081,0xd5b984,6)
  b.box(k*1.601,4.728,4.222,.048,.963,.062,0xd8a866)
  for(let t of [-1,1])b.box(0,4.739+t*.463,4.214,3.251,.052,.068,0xbd8d53)
  if(f.hi){
   b.box(k*.931,.574,1.251,.702,1.151,.383,0x674334)
   b.box(k*.931,.834,1.454,.578,.436,.043,0xe9ddc0)
   b.box(k*.931,.345,1.454,.593,.087,.043,0x9b6a37)
   for(let j=0;j<=8;j++)for(let l=0;l<2;l++)b.pole(k*(2.525+j*.368),1.465-l*3.672,0,4.839,.037,0x9d6646,5)
  }
 }
 b.box(0,3.873,-1.809,4.337,.664,.239,0x461d16)
 b.box(0,2.235,-3.107,3.386,4.382,.387,0x362126)
 for(let k of [-1,1]){
  b.box(k*.986,1.796,-2.838,.106,3.641,.172,0xa45832)
  b.box(k*1.418,1.401,-2.847,.676,2.303,.114,0x632e24)
  b.box(k*.897,1.301,-2.725,.073,2.04,.068,0xbd9052)
  b.box(k*.651,.155,-2.129,1.27,.191,.813,0x71563c)
 }
 b.box(0,3.212,-2.822,1.89,.434,.178,0x8c5930)
 for(let j=0;j<5;j++)b.box(0,.46+j*.113,-2.764,1.772,.045,.128,0x825638)
 b.box(0,1.154,-2.638,1.819,.121,.316,0xb08649)
 if(f.hi){
  const mb=f.at(0,.305,18.973)
  for(let k of [-1,1]){
   mb.box(k*12.156,3.462,9.126,.508,6.501,.617,0xfaf6ee)
   mb.box(k*12.116,.632,9.145,.741,.776,.72,0x454649)
   mb.box(k*12.15,6.337,9.149,.662,.417,.788,0xe4dece)
   mb.box(k*9.384,2.473,6.616,3.344,3.184,.074,0x2e2c28)
   for(let p of [-1,1]){
    mb.box(k*9.384,2.473+p*1.61,6.663,3.602,.119,.104,0xf4f1e8)
    mb.box(k*9.384+p*1.749,2.473,6.663,.141,3.301,.098,0xe8e5d9)
   }
   for(let j=0;j<9;j++)mb.box(k*9.384+(j-4)*.373,2.498,6.665,.038,3.053,.058,0x534236)
   for(let j=0;j<5;j++)mb.box(k*9.384,2.498+(j-2)*.591,6.664,3.262,.04,.069,0x534236)
   mb.box(k*3.282,.641,8.491,.697,.748,.479,0x9c7930)
   mb.box(k*3.282,1.039,8.491,.817,.063,.523,0x5c3624)
  }
  for(let k of [-1,1]){
   mb.box(0,5.757+k*.522,8.789,4.13,.056,.036,0xb28250)
   mb.box(k*2.075,5.757,8.789,.062,1.042,.036,0xac7645)
   mb.box(k*.389,2.191,6.729,.096,.484,.046,0xae8348)
   for(let j=0;j<6;j++){
    let d=mb.at(k*.389,2.146,6.762)
    let pt=i=>[cos(i*PI/3)*.115,.137*sin(i*PI/3),.05]
    d.beam(pt(j),pt(j+1),.021,0xdebb69,5)
   }
  }
 }
 // Smaller courtyard eaves and the white angular garden wall in the west.
 const a=f.at(-39.2,-3.02,-58.93,PI*.51)
 for(let j=0;j<8;j++){
  let u=(j-3.5)*4.101
  a.box(u,1.672,0,4.15,3.458,.336,0xe3b759,0,12)
  for(let k=0;k<6;k++){
   let p=t=>[u+(t/6-.5)*4.12,3.37+.398*(.5+.5*cos(t/6*TAU)),0]
   a.bar(p(k),p(k+1),.416,.166,0x495152)
  }
 }
 f.block(37.819,-69.657,36.9,7.464,-3.072,-2.926,0x99977e,0x83935f)
 // Estimated perimeter plantings from the two vertical surveys. No fictitious named structure.
 const beds=[[-76,3,9,7,8,-3.07],[-66,-32,10,7,9,-3.07],[-46,-49,7,10,8,-2.97],[-41,-63,4,16,10,-2.98],[-43,-86,6,7,6,-3.0],[-8,-87,25,3,15,-.09],[13,-77,2,11,6,-.14],[29,-69,8,6,6,-2.88],[46,-67,11,3,9,-2.888],[59,-80,2,12,6,-3.018],[-51,19,2.7,5.8,5,-3.026],[-29,15,2.5,5.1,4,-3.011],[38,-39,9.2,7,12,-5.353],[38,-27,4.6,5.4,6,-5.506],[-16.441,-63,2.1,9.507,6,-.085],[-27.84,-51.61,2.1,5.03,3,-.091],[-35.684,-39.18,3.148,4.38,5,-2.59]]
 let seed=419,loc=()=>rand(seed++)
 for(const [x,z,w,d,n,y] of beds)for(let i=0;i<n;i++){
  const X=x+(loc()*2-1)*w,Z=z+(loc()*2-1)*d
  f.tree(X,Z,y,6.211+loc()*5.96,2,.78+loc()*.287,.682+loc()*.419)
 }
}
