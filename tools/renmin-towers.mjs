// Residential fronts between the east-side paper mill site and Qipanshan.
// The two low commercial courses, light piers and split crown are distinct
// parts in the 2018 ground views. Store names and unit numbers are omitted.
import {ac,sash,windows,rand,tint} from './street-walls.mjs'
import {grille} from './market-fronts.mjs'
const {min,max,round}=Math
const iron=0x53483f,coal=0x483934,bronze=0x867463,gold=0xd7a856,stone=0xc9a17e
function shop(a,w,g,sign,top,i,v){
 const wide=w-.524,light=i%5!==2
 const color=light?(i%3===1?0xe2b44e:0xd4b24d):0xb83e31
 a.box(0,(top+g)*.5,-.071,w-.01,top-g,.572,0x534137)
 const width=(wide-.073)/4
 for(let k=0;k<4;k++){
  const x=(k-1.5)*width
  a.panel(x,g+1.451,.254,width-.041,2.712,tint(0x344244,.63+.52*rand(v+k)),5)
  a.box(x-width*.5,g+1.495,.314,.049,2.991,.077,bronze)
 }
 for(let j of [-1,1]){
  a.box(j*.122,g+1.277,.357,.042,.854,.079,0xd4c4a2)
  a.panel(j*.255*wide,g+1.016,.359,wide*.447,.053,0xb5a689)
 }
 a.box(0,g+2.492,.299,wide,.078,.114,bronze)
 a.box(0,g+.112,.331,wide,.194,.476,0x8f8571)
 a.box(-w*.48,(top+g)/2,.188,.249,top-g,.357,0x68534a)
 for(let k=1;k<8;k++)a.panel(-w*.478,g+(top-g)*k/8,.381,.244,.024,0x42312b)
 const blank=(i+v)%7===3
 a.box(0,sign-.159,.292,w-.367,1.491,.227,blank?0x3e3c37:color)
 if(i%3===1||blank){
  a.text(['茶 饮','便民店','家 居','餐 饮','眼 镜'][(v+i)%5],0,sign-.077,.433,w*.601,.611,
   light&&!blank?0x973c24:0xf5e0b6,0,{modern:true})
  a.panel(0,sign-.548,.428,w*.497,.046,light&&!blank?0x9a613a:0xd6c09e)
 }else{
  // Poster-sized colour fields with geometric accents instead of old offers.
  const c=light?0xb36332:0xe7c89d
  a.panel(0,sign+.201,.421,w*.478,.122,c)
  for(let j=-4;j<=4;j++)a.panel(w*.067*j,sign-.161,.43,w*.048,.197+.084*rand(v+j),c)
  a.panel(0,sign-.531,.437,w*.656,.062,c)
 }
 a.box(0,sign-.974,.374,wide,.053,.156,0xf0d89c,0,7)
 const b=sign+.746
 windows(a,0,b,top-.692,.233,wide-.564,3,1,0x405055)
 for(let k=-1;k<=1;k++)a.box(k*(wide-.565)*.483,(b+top-.692)*.5,.295,.074,top-.692-b,.086,0x86837a)
 a.box(0,b+.531,.373,wide-.437,.052,.058,0x847a6b)
 for(let k=-5;k<=5;k++)a.panel(k*(wide-.474)/11,b+.251,.382,.033,.532,0x958a77)
 a.box(0,top-.153,.309,w,.212,.431,0x6a5245)
 a.box(0,top-.037,.313,w,.085,.768,0x8d7261)
}
function crest(q,w,top,v){
 const n=max(1,round(w/13.3)),p=w/n
 for(let i=0;i<n;i++){
  const a=q.at(p*(i+.5-n/2),top-.18,-1.441)
  const W=p*.617,H=2.473+(i%3)*.143
  a.block(0,0,W,2.775,0,H,0x9d7356,0x695953)
  a.box(0,H,0,W+.284,.159,2.958,0xc39773)
  a.box(0,H+.126,0,W+.111,.098,2.829,0x765949)
  windows(a,0,.246,H-.25,1.417,W-.864,5,2,0x66767e)
  for(const s of [-1,1]){
   a.box(s*(W/2-.241),H*.533,1.484,.392,H+.462,.293,stone)
   a.box(s*(W/2-.241),H+.349,1.486,.572,.156,.432,0xbf9879)
   a.bar([s*(W/2-.593),H+.1,1.385],[0,H+.593,1.385],.192,.169,stone)
  }
 }
 if(q.x< -80&&q.x> -130&&w>30){
  const shelf=q.at(0,top+3.857,-1.232)
  for(let i=0;i<4;i++){
   const a=shelf.at((i-1.5)*5.21,0,0)
   for(const k of [-1,1]){
    a.box(k*.72,-.436,0,.077,3.997,.077,0x685952)
    a.bar([k*.72,1.097,0],[k*.72,-3.463,-2.34],.079,.074,iron)
   }
   a.box(0,-.783,.036,2.469,.063,.062,iron)
   a.text('滨江至尊'[i],0,0,.153,2.353,2.563,0xa04836,0,{edge:true})
  }
 }
}
export function brownShops(q,first,top,n,seed){
 const w=q.width,count=max(2,round(w/3.577)),span=w/count
 const plinth=first+3.162,rise=(top-plinth)/max(1,n-2)
 for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*span
  shop(q.at(x,0,.303),span,q.hill(x,.38)+.135,first,plinth,i,seed+23*i)
 }
 if(n<=2||rise<1.35)return
 for(let j=0;j<count;j++){
  const x=(j+.5-count/2)*span,unit=(j+seed)%6
  const beige=unit===0||unit===3||unit===4
  q.box(x-span/2,(plinth+top)*.5,.292,beige?.439:.242,top-plinth,beige?.815:.684,beige?stone:0x805642)
  if(beige)q.box(x-span/2+.147,(plinth+top)*.5,.736,.058,top-plinth,.115,0xe0ba95)
  for(let k=0;k<n-2;k++){
   const y=plinth+rise*k,t=k*37+j*7+seed
   const balcony=unit===1||unit===4,recess=unit===0&&k>0
   const bay=span-(beige?.607:.492)
   const a=q.at(x,0,balcony?.364:.207)
   const col=tint(0x50606a,.746+.391*rand(t))
   a.box(0,y+.247,.036,span,.498,.394,0x946345)
   const height=rise-(recess?1.149:.783)
   if(k<6){
    sash(a,0,y+rise*.56,.039,bay-.129,height,balcony?4:3,0x5c534d,col,{sill:.104,flat:true})
   }else{
    windows(a,0,y+.532,y+rise-.262,.066,bay-.056,4,2,col)
    a.panel(0,y+rise*.54,.115,.062,height,iron)
    a.panel(0,y+rise*.706,.115,bay,.068,0x7a7167)
   }
   if(recess){
    a.box(-bay*.313,y+rise*.52,.114,bay*.338,rise-.065,.284,0x704c3f)
    for(let i=0;i<9;i++)a.panel(-bay*.313,y+.281+i*(rise-.52)/8,.281,bay*.337,.107,0x4b4741)
   }else if(balcony){
    a.box(0,y+.441,.13,bay+.171,.153,.414,iron)
    a.box(0,y+rise-.08,.118,bay+.164,.174,.322,0x734e3c)
    if(k<5&&(t%5===1||t%11===3))grille(a,0,y+rise*.55,bay-.071,height+.141,.371)
    else{
     a.box(0,y+.987,.247,bay,.059,.056,coal)
     for(let i=-3;i<=3;i++)a.panel(i*bay*.132,y+.746,.257,.03,.532,0x554c44)
     if(t%7===1||t%13===9){
      a.bar([-.542,y+1.805,.411],[1.091,y+1.805,.411],.031,.033,iron)
      const colors=[0x9e635c,0xa7b6be,0xb18572,0xb2ab95,0x605460]
      a.panel(.218,y+1.378,.427,.796,.856,colors[t%5])
      a.panel(.754,y+1.441,.432,.209,.715,colors[(t+3)%5])
     }
    }
   }else if(t%8===1)ac(a,min(.804,bay*.266),y+.478,.137)
  }
 }
 q.box(0,top-.231,.365,w+.047,.269,.953,0x8c654a)
 q.box(0,top-.029,.332,w+.128,.126,1.017,stone)
 crest(q,w,top,seed)
}
