// 2022 年 11 月公开报道可核实四组、每组四幅，以及大桥、轮渡、
// 江豚和防护林等题材。下面是为模型绘制的原创几何插图，图案和
// 所在柱间均为示意。没有把新闻照片或原作做成贴图。
import {PI,sin,cos,rand,tint} from './architecture.mjs'
import {profile} from './bank-shape.mjs'
import {parkY} from './garden-grade.mjs'
const {hypot,atan2,min,abs}=Math
const ink=0x263f56,ivory=0xf6e0b8,pale=0xb7ddda,ochre=0xd79150,wood=0x964632
const palettes=[
 [0x57869e,0x9bb7b2,0x658493,0x336486,0x77b5bc],
 [0x415f83,0xadc4d3,0x547d9a,0x2d698c,0x70afbe],
 [0x628f93,0xb3c5ac,0x3f796b,0x317975,0x88bcaa],
 [0x6d84aa,0xe7c9af,0x665c7e,0x3a5e84,0x81a1ba]
]
function draw(f,W,H,idx){
 const group=Math.floor(idx/4),pos=idx%4
 const [blue,air,hill,water,spray]=palettes[group]
 const point=(x,y,z)=>[(x-.5)*W,y*H,z]
 const paint=(v,z,c)=>f.face(v.map(([x,y])=>point(x,y,z)),c)
 function rect(x,y,w,h,z,c){
  f.panel((x-.5)*W,y*H,z,w*W,h*H,c)
 }
 function line(x,y,u,v,width,z,c){
  const dx=(u-x)*W,dy=(v-y)*H,k=width*.5/hypot(dx,dy),a=-dy*k/W,b=dx*k/H
  paint([[x-a,y-b],[u-a,v-b],[u+a,v+b],[x+a,y+b]],z,c)
 }
 function disc(x,y,r,h,z,c,n=12){
  paint(Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),y+h*sin(2*PI*i/n)]),z,c)
 }
 function tower(x,y,scale){
  rect(x,y+.182*scale,.089*scale,.37*scale,.134,ink)
  for(let i=0;i<7;i++){
   const b=(.157-i*.011)*scale,t=y+i*.063*scale
   paint([[x-b,t+.039],[x-b*.213,t+.079],[x+b*.218,t+.079],[x+b,t+.039]],.151,i%2?ink:0x384d5c)
   rect(x,t+.031,b*1.77,.013,.163,ochre)
   rect(x,t+.009,.049*scale,.022,.161,0xe4cda1)
  }
  line(x,y+.443*scale,x,y+.559*scale,.039,.158,ink)
 }
 function boat(x,y,r,steam){
  const lo=y-.058*r,w=.306*r
  paint([[x-w,y+.022],[x+w,y+.022],[x+w*.67,lo],[x-w*.769,lo]],.169,ink)
  rect(x,y+.016,w*1.998,.017,.184,ivory)
  if(steam){
   rect(x,y+.066*r,w*1.33,.084*r,.177,ivory)
   rect(x+.066*r,y+.136*r,w*.784,.069*r,.181,0xf0c690)
   for(let i=-3;i<=3;i++)rect(x+.051*r*i,y+.072*r,.028*r,.044*r,.195,ink)
   for(let i=0;i<2;i++)rect(x+(-.092+i*.123)*r,y+.179*r,.057*r,.128*r,.192,wood)
  }else{
   const high=y+.396*r
   line(x,y,x,high,.036,.184,ink)
   paint([[x-.017,high-.023],[x-.017,y+.091*r],[x-.267*r,y+.105*r]],.172,0xf0d6a8)
   paint([[x+.012,high-.067],[x+.012,y+.082*r],[x+.197*r,y+.09*r]],.187,0xc47d4d)
  }
 }
 rect(.5,.5,.999,.985,.011,air)
 rect(.5,.914,1,.159,.029,blue)
 if(pos===0||pos===2)disc(pos?.71:.252,.75,.104,.115,.047,0xf3c585,18)
 for(let j=0;j<5;j++){
  const x=.153+rand(59*j+idx)*.708,y=.676+rand(173+idx*37+j)*.239
  disc(x,y,.083,.026,.056,ivory,8)
  disc(x-.04,y-.019,.103,.018,.061,ivory,7)
 }
 for(let i=0;i<2;i++)for(let j=0;j<8;j++){
  const height=k=>.438+(1-i)*.099+rand(k+pos*8+i*379+group*133)*.107
  paint([[j/8,.31],[(j+1)/8,.31],[(j+1)/8,height(j+1)],[j/8,height(j)]],.073+i*.014,i?hill:tint(hill,1.244))
 }
 rect(.5,.205,1,.408,.106,water)
 for(let j=0;j<21;j++){
  const a=rand(idx*65+j*971),b=rand(idx*66+j*19)
  rect(.153+.693*a,.037+.342*b,.041+.235*rand(idx*3+j),.005+rand(idx*2+j)*.008,.121,j%7?spray:0xe1c187)
 }
 if(group===0){
  for(let j=0;j<9;j++){
   const x=(j+.5)/9,h=.062+.185*rand(173*idx+j)
   rect(x,.408+h/2,.106,h,.124,j%2?0x436174:0x4b6872)
   for(let k=0;k<h*17;k++)rect(x,.42+.052*k,.057,.008,.139,pale)
  }
  if(pos===1)tower(.553,.395,.854)
  if(pos===2||pos===3)boat(pos===3?.391:.564,.191,pos===3?.667:.821,pos===2)
  if(!pos)boat(.43,.303,1.197,true)
 }else if(group===1){
  const x=pos%2===0?.625:.375
  if(pos===1||pos===2){
   for(let s of [-1,1]){
    line(x+s*.063,.281,x+s*.012,.903,.099,.14,ivory)
    for(let m=1;m<=6;m++){
     const u=x+s*(.066+m*.047)
     line(x+s*.023,.681+.031*m,u,.471,.018,.159,pale)
    }
   }
   line(x-.029,.788,x+.029,.788,.086,.178,ivory)
  }else{
   for(let s of [-1,1])rect(.51+s*.256,.381,.035,.209,.148,ivory)
   boat(.484,.184,.671,true)
  }
  rect(.5,.462,1,.057,.176,ivory)
  rect(.5,.428,1,.016,.184,ink)
 }else if(group===2){
  for(let j=0;j<8;j++){
   const x=.074+j*.121,y=.412+.166*rand(49*j+idx)
   line(x,.39,x,y,.035,.133,ink)
   disc(x,y,.065,.132,.142,j%3?0x406857:0x749455,8)
  }
  for(let k=0;k<2;k++){
   const x=k===0?.274:.726,y=.185+((k+pos)%2)*.135
   paint([[x-.183,y],[x-.095,y+.064],[x-.052,y+.102],[x-.008,y+.071],[x+.101,y+.046],[x+.176,y+.068],[x+.152,y+.013],[x+.176,y-.025],[x+.102,y+.004],[x-.035,y-.028],[x-.112,y-.034]],.175,0x88b1c2)
   disc(x-.104,y+.014,.011,.012,.189,ink,6)
  }
 }else{
  for(let i=0;i<5;i++)rect(.1+i*.193,.323,.043,.193,.142,ink)
  rect(.5,.421,1,.039,.158,0x75533c)
  if(pos===0||pos===2){
   for(let j of [-1,1])line(.418+j*.066,.427,.421,.786,.046,.171,ink)
   line(.157,.56,.812,.873,.047,.189,ink)
   line(.794,.866,.794,.613,.021,.192,ink)
  }
  boat(.491,.183,.871,pos!==1)
 }
}
export function riversideArt(anchor,a,b,k){
 // Four painted bays followed by one empty bay at each group boundary.
 if(k<1||k>19||k%5===0)return
 const [x,y,z]=a.P(a.gallery,a.base),[X,Y,Z]=b.P(b.gallery,b.base)
 const w=hypot(X-x,Z-z),h=min(a.crest-y,b.crest-Y)-.438
 const f=anchor((x+X)/2,(z+Z)/2,(y+Y)/2,atan2(Z-z,X-x),2)
 const idx=Math.floor(k/5)*4+k%5-1
 draw(f.at(0,.076,.091),w-.023,h-.061,idx)
 // The floral band runs along the outside face of the arcade, above
 // the grey brick piers. Keep an actual opening below the eaves.
 const g=f.at(0,h+.204,2.43)
 g.box(0,0,0,w-.026,.389,.121,0xd7d5bf)
 for(let j=0;j<12;j++){
  const x=(j-5.5)*w/12,t=rand(idx*231+j)
  g.panel(x,.063*t,.078,w/10,.198+.118*t,j%2?0x537649:0x708647)
  if(t>.38)g.beam([x,.064,0],[x,.064,.097],.078,j%3?0xcd8286:0xebd8ac,6,1,.068,true)
 }
}
export function gardenSigns(anchor){
 // Public park photographs show low rust-coloured boards, willows and
 // a large openwork sign against the embankment. Locations are approximate.
 function board(x,u,a){
  const p=profile(x)
  return anchor(x,p.road+u,parkY(p,u),a,2)
 }
 const q=board(-15.891,42.349,.217),brown=0x704334,gold=0xc99556
 q.block(0,0,5.318,.741,-.38,.161,0xc4bfb1)
 q.block(0,0,5.051,.251,.889,1.593,brown)
 for(const s of [-1,1])q.block(s*2.42,0,.154,.235,.124,2.35,brown)
 q.box(0,2.267,0,4.924,.141,.184,brown)
 q.box(-1.354,1.394,.132,1.817,2.648,.192,gold)
 q.panel(-1.354,1.363,.244,1.549,2.378,0x784533)
 q.text('廉',-1.35,1.371,.264,1.162,2.119,0xe6c287)
 q.text('迎江廉洁文化公园',1.002,1.233,.159,2.358,.33,0xf1e3c1,0,{edge:true})
 q.box(.718,1.929,0,2.132,.538,.126,0x563a2c)
 q.text('清风迎江来',.718,1.917,.083,1.591,.335,0xd8c6a0)
 for(let j=-2;j<=2;j++)q.bar([1.877,1.624,0],[1.877+.199*j,2.171-.068*abs(j),0],.053,.071,gold)
 for(let j=0;j<6;j++){
  const b=board(6.114+3.617*j,49.53+.541*j,.061)
  b.block(0,0,1.284,.257,-.372,2.343,brown)
  b.panel(0,1.416,.144,1.038,1.573,0xe6c4a0)
  b.panel(0,1.976,.172,.494,.117,brown)
  for(let i=0;i<7;i++)b.panel(0,1.674-i*.116,.164,.812-i%3*.073,.027,0x9b795a)
 }
}
