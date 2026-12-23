// East of Yicheng Road. Two pickable records meet at a party wall.
// Both use the same podium datum so the glass drum sits flush against
// the lintels. The slab above it has a smaller, separate skyline box.
import {faces,windows,ordinary,pent,vent,tint,rand,H} from './street-walls.mjs'
const {round,max,min}=Math
const seam=0x8b755e,trim=0xd5c4a4,stone=0xba9f7f,dark=0x534635,blue=0x235584
const glass=0x4e626c,mullion=0x383e40,aluminium=0xbcb9b0
function crown(q,w,h){
 for(const [y,dy,d,c] of [[-.959,.316,.343,seam],[-.672,.168,.564,trim],[-.393,.39,.769,stone],[-.089,.227,.891,trim]]){
  q.box(0,h+y,d*.374,w-.018,dy,d,c)
 }
}
function storefront(q,w,k,major){
 const y=q.hill(0,.571)+.341
 q.block(0,.463,w-.036,1.04,y-.517,y,0x8b877a,0xbdb6a5)
 windows(q,0,y,3.586,.121,w-.382,max(2,round(w/.982)),1,k%3?glass:0x4a504f)
 for(let j=-1;j<=1;j++)q.box(.872*j,y+1.372,.201,.071,2.747,.149,aluminium)
 for(const s of [-1,1])q.box(s*.093,y+1.153,.314,.061,.681,.109,trim)
 const panel=major&&k>=4&&k<=8
 q.box(0,4.08,.374,w-.11,1.278,.817,panel?blue:[0x4f453a,0xab3b2d,0x7b766d,dark][k%4])
 if(major&&[4,6,8,11].includes(k)){
  q.text(k===4?'中国移动':k===6?'营 业 厅':k===8?'通 讯':'茶 饮',0,4.148,.849,min(4.945,w*.841),.782,0xf0edd9,0,{modern:true})
 }
 q.box(0,4.796,.178,w-.032,.131,.631,seam)
 windows(q,0,5.024,6.066,.142,w-.399,3,1,0x454c4c)
}
function podium(q,w,top,front){
 const n=max(1,round(w/(front?6.368:6.74))),b=w/n
 for(let i=0;i<n;i++){
  const p=q.at((i+.5-n*.5)*b,0,0),B=b-1.217
  storefront(p,b,i,front)
  if(B<1.16)continue
  p.panel(0,(top+5.902)*.5,.118,B+.284,top-7.475,dark)
  windows(p,0,7.174,top-1.46,.183,B,5,6,tint(glass,.891+.173*rand(i+71)))
  for(let j=0;j<3;j++){
   const y=7.197+(j+.527)*(top-8.69)/3
   p.panel(0,y,.237,B,.113,mullion)
   p.panel(0,y+1.259,.234,B,.078,mullion)
   if((i+3*j)%5===2)p.box(-B*.19,y+.347,.249,B*.181,.706,.133,0x384248)
  }
  for(const s of [-1,1]){
   p.box(s*(B/2+.184),.5*(top+5.661),.214,.384,top-6.896,.511,stone)
   p.panel(s*(B/2+.103),.5*(top+5.81),.534,.056,top-7.027,trim)
  }
  const u=-b/2+.15
  p.box(u,top*.475,.143,.383,top*.967,.519,0xb3997c)
  for(let j=1;j<10;j++)p.panel(u,j*1.843,.436,.378,.038,seam)
 }
 q.box(0,6.586,.116,w-.037,.722,.419,0xb59c80)
 crown(q,w,top)
 if(front){
  const f=q.at(-w*.107,5.108,.013)
  f.box(0,0,1.226,21.939,.119,2.421,0x667973)
  for(let i=-4;i<=4;i++){
   f.box(2.659*i,.023,1.232,.085,.131,2.475,mullion)
   f.bar([i*2.659,1.367,.195],[i*2.659,.043,2.373],.043,.061,0x848378)
  }
  f.box(0,-.061,2.41,21.949,.156,.116,0x414744)
 }
}
function lobby(q,w,i,top){
 const y=q.hill(0,.365)+.327,n=round(w/1.033)
 q.block(0,.321,w,.736,y-.583,y,0x7a7263,0xaba595)
 windows(q,0,y,3.318,.072,w-.123,n,1,0x353a38)
 q.box(0,4.735,.081,w+.073,2.823,.354,0x4a3c2f)
 for(let k=-1;k<=1;k++){
  const x=w*k*.308,t=q.at(x,4.698,.283),c=[0x7c785b,0x854638,0x394c5e,0x8b7653,0x385454][(i+k+1)%5]
  t.panel(0,0,.048,w*.251,1.673,c)
  t.panel(0,.472,.084,w*.185,.128,0xdecbaa)
  t.panel(0,-.39,.084,w*.2,.06,0xb59c77)
 }
 q.box(0,6.12,.277,w+.198,.37,.754,0x705845)
 windows(q,0,6.212,top-1.461,.183,w+.035,n,11,tint(0x566c76,.897+.153*rand(i)))
 for(let k=0;k<=n;k++)q.box(w*(k/n-.5),.5*(top+4.765),.215,.049,top-7.697,.074,mullion)
 for(let k=1;k<11;k++)q.panel(0,6.219+k*(top-7.666)/11,.251,w,.061,mullion)
 if(i===2||i===3){
  q.box(0,7.332,.358,w+.095,.144,.472,dark)
  q.text(i===2?'影':'城',0,7.993,.569,1.063,1.172,0xad3624,0,{edge:true,modern:true})
 }
 q.box(0,top-.744,.123,w+.184,1.377,.494,0xc2a365)
 q.box(0,top-.067,.152,w+.223,.122,.583,seam)
}
function slab(t,w,d,lo,h,n){
 const top=h-.427,step=(top-lo)/n
 t.block(0,0,w,d,lo-.155,top,0xc2ae89,0x9a9183)
 for(const [side,q]of faces(t,w,d).entries()){
  const width=q.width
  if(side%2){
   const span=width*.379
   q.box(0,(lo+top)/2,.188,span+.779,top-lo,.674,0xb7a183)
   windows(q,0,lo+.362,top-.491,.611,span,6,n,glass)
   for(let k=-1;k<=1;k++)q.panel(k*span/3,(lo+top)/2,.664,.211,top-lo,0xba9f7c)
   for(let j=0;j<n;j++)q.panel(0,lo+j*step+.068,.686,span,.404,seam)
   q.box(0,top-2.896*step,.14,width+.129,.198,.577,0xac9879)
   q.box(0,top+.192,.195,span+1.034,1.251,.805,0xbca784)
   q.box(0,top+.869,.216,span+1.224,.188,.89,trim)
  }else{
   const N=15,b=width/N
   for(let k=0;k<N;k++){
    const x=b*(k+(1-N)*.5),q1=q.at(x,0,0),edge=k===0||k===N-1
    const B=b*(edge?.631:.711)
    q1.panel(0,(lo+top)/2,.121,B+.127,top-lo,dark)
    windows(q1,0,lo+.028,top-.39,.207,B,edge?3:4,n,0x536670)
    for(let j=0;j<n;j++){
     const y=lo+j*step
     q1.box(0,y+.107,.229,B+.029,.599,.246,0x8f7e67)
     q1.panel(0,y+.981,.292,B-.008,.055,mullion)
     if((k*17+13*j)%9===2)q1.panel(-B*.12,y+1.759,.317,B*.232,1.347,0x343e44,5)
     if(!edge&&side===0)q1.panel(B*.129,y+.1,.381,B*.481,.408,0x655d50)
    }
    q1.box(-b*.5+.073,(lo+top)/2,.211,.692,top-lo,.652,0xb9a282)
    q1.panel(-b*.5+.297,(lo+top)/2,.574,.122,top-lo,0xd0b994)
   }
   q.box(-width*.127,top+.072,.208,width*.647,.789,.613,0xb9a079)
   q.box(-width*.127,top+.519,.256,width*.656,.173,.863,trim)
  }
  q.box(0,top-.194,.135,width+.113,.387,.864,seam)
  q.box(0,top+.027,.146,width+.282,.154,.974,trim)
 }
 pent(t,1.433,-1.659,14.3,6.297,top,2.274,0xb2a992)
 for(let j=-1;j<=1;j++)vent(t,j*4.174,3.961,3.712,2.414,top,.984)
}
export function northJade({f,rings,h,base,opts,wall,roof}){
 const top=H(-1301.73,2297.81)+20.86-f.y,r=rings[0]
 f.m.prism(rings,f.y+base,f.y+top,wall,roof)
 for(let j=0;j<r.length;j++){
  const edge=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length]))
  // Fold the projecting frames back short of each party-wall junction.
  const glassFront=opts.pattern==='glass'
  const left=glassFront?j===0:j===3,right=glassFront?j===5:j===0
  const q=edge.at(left?.116:right?-.116:0,0,0),w=edge.width-((left||right)?.232:0)
  if(opts.pattern==='glass'){
   if(j<6)lobby(q,w,j,top)
  }else if(j===0||j===3||j===5)podium(q,w,top,j===3)
  else if(j>5&&w>2.2)ordinary(q,0,.303,top-.743,.055,w-.213,max(1,round(w/4.272)),4,wall)
 }
 if(opts.pattern==='jade'){
  const [u,v,w,d]=opts.tower
  slab(f.at(u,0,v),w,d,top,h,12)
 }
}
