// 龙山路校门以校名墙中心作原点，+Z 指向街道，+X 指向校名墙北端。
// 正面影像能分辨两排踏步、车坡和银色门体。踏步数、门内回坡均为估值。
import {Frame,H,PI,rand,tint} from './architecture.mjs'
import {faces,windows,ac,ordinary,sash} from './street-walls.mjs'
import {shrubbery} from './planting.mjs'
const origin=[-2595.793,2462.513],angle=.415-PI/2
const silver=0xb2b4ae,clay=0x88463d,stone=0xb8aea1,iron=0x495054,red=0x9d3229
function portal(job){
 const q=new Frame(job,origin[0],0,origin[1],angle)
 return q.at(0,q.hill(-9.2,5.51)+.201,0)
}
const rise=1.113
export function porter({f,w,d,h,base}){
 const q=portal(f.job).at(0,rise,d/2)
 const brown=0x5e3932
 f.block(0,0,w,d,base,h-.29,0xccc0af)
 for(const b of faces(f,w,d).slice(1))windows(b,0,1.51,h-.65,.026,b.width*.67,4,2,0x536062)
 f.box(0,h-.173,0,w+.14,.347,d+.142,0xb7ab98)
 q.block(0,.08,w-.06,.25,-1.36,2.797,brown)
 for(let j=-2;j<=2;j++)q.panel(j*1.251,1.46,.21,.017,2.61,0x4e322e)
 q.box(0,2.805,.098,w+.026,.077,.347,0x482d29)
 q.text('安徽省',-.48,2.038,.239,2.42,.669,0xe9bd66,0,{edge:true})
 q.text('安庆市第四中学',0,1.144,.239,5.974,.654,0xf1c46b,0,{edge:true})
 q.box(-2.698,2.29,.23,.763,.553,.069,0x234475)
 q.text('67',-2.698,2.28,.277,.46,.277,0xe8e6cf)
 q.block(0,.61,w-.19,.849,-1.36,-.622,0x823e32)
 q.box(0,-.62,.61,w-.122,.092,.937,0x984835)
 shrubbery(q.at(0,0,.61),w-.34,.776,-.553,1.082,413,0x465f2f)
}
export function fourGatehouse({f,w,d,base,h}){
 // Narrow porter’s room on the other side, glazed towards the ramp and the road.
 const y=portal(f.job).y+rise-f.y,top=y+3.17
 f.block(0,0,w,d,base,top,0xc9c4b8)
 for(const [i,q] of faces(f,w,d).entries()){
  const n=i===3?5:3
  q.block(0,.037,q.width,.092,base,y+.67,0x814733)
  windows(q,0,y+.843,top-.266,.045,q.width-.368,n,2,0x455454)
  for(let j=0;j<=n;j++)q.box((j/n-.5)*(q.width-.31),y+1.895,.079,.102,2.1,.119,0xe0dfd6)
  q.box(0,y+.808,.106,q.width-.104,.101,.281,stone)
  if(i===3){
   q.panel(-1.07,y+1.32,.126,1.175,2.65,0x485053)
   q.panel(-1.07,y+1.675,.15,1.023,1.642,0x61727a,5)
   for(let j=0;j<2;j++){
    q.panel(1.02+j*1.24,y+1.685,.162,1.1,1.486,0xbbc2bf)
    q.panel(1.02+j*1.24,y+2.302,.185,1.08,.219,0x27517c)
    for(let k=-2;k<=2;k++)q.panel(1.02+j*1.24,y+1.532+.162*k,.19,.793,.058,0x596976)
   }
  }
 }
 f.box(0,top+.022,.051,w+.855,.233,d+.654,0xdcd7ce)
 f.box(0,top+.331,.035,w+.92,.423,d+.69,clay,0,1,true,0x938f83)
 for(let j=0;j<3;j++)f.box(0,top+.18+j*.121,.035,w+.959,.029,d+.712,0xae5e50)
}
export function fourWing({f,w,d,base,h,lv,wall}){
 // The light-coloured street wings are distinct from the rose gallery behind.
 f.block(0,0,w,d,base,h-.27,wall,0x827f77)
 for(const [j,q] of faces(f,w,d).entries()){
  const n=Math.max(1,Math.round(q.width/(j%2?5.3:6.5))),b=q.width/n
  const s=(h-4.01)/(lv-1)
  for(let k=0;k<lv-1;k++){
   for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*b,y=3.754+(k+.52)*s
    sash(q,x,y,.018,b*(j%2?.56:.819),s*.52,Math.max(2,Math.round(b*.74)),0xd3d3ce,0x58696b,{flat:true,sill:.089})
    if(!j&&(i+k)%4===1)ac(q,x+.173,y-1.139,.024)
   }
  }
  q.box(0,h-.351,.034,q.width+.082,.253,.28,tint(wall,.95))
  if(!j){
   for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*b
    windows(q,x,.218,2.878,.041,b-.32,4,2,0x464e4a)
    q.box(x,3.224,.186,b-.034,.937,.45,[0x6d4337,0x8e3933,0x525e62,0x987345][(i+lv)%4])
    q.box(x-b*.5+.117,1.468,.105,.234,3.41,.352,wall)
    if(i===0||i===n-1)q.text(i===0?'文具':'书店',x,3.224,.433,2.15,.59,0xeee1c1,0,{modern:true})
   }
  }else if(j===2)ordinary(q,0,.215,3.514,.02,q.width-.32,n*2,1,wall)
 }
 f.box(0,h-.183,0,w+.262,.34,d+.261,0xc6bdb0,0,1,true,0x86847b)
}
function shutter(q){
 const w=11.34,n=21,b=w/n
 for(let i=0;i<=n;i++){
  const x=b*(i-n/2),a=q.at(x,0,0)
  a.box(0,.917,0,.049,1.663,.16,silver)
  if(i%3===0){
   a.box(0,.928,0,.088,1.76,.313,0x8d9393)
   a.beam([0,.115,-.189],[0,.115,.184],.11,0x3e4241,8,1,.11,true)
  }
  if(i===n)break
  for(let s of [-1,1])a.bar([0,.71-.433*s,.101],[b,.71+.433*s,.13],.027,.04,0x868f92)
  for(let j=1;j<=2;j++)a.box(b*j/3,.989,.093,.022,1.444,.03,0x9c9f9d)
  a.box(b/2,.241,.126,b,.115,.074,i%2?0xb5483b:0xe6e2d5)
 }
 for(let y of [.323,1.583,1.746])q.box(0,y,0,w+.08,.057,.24,silver)
 for(let x of [-w/2,w/2])q.box(x,1,0,.201,1.975,.381,iron)
}
export function fourthApproach(m){
 const q=portal({mesh:m,lod:0}),x=-9.15,w=7.18,end=5.94,start=1.07
 const at=z=>rise*(end-z)/(end-start)
 // Cross-fall stops at the kerb. Wedge, flanking stairs and the sill share
 // exactly the same datum, including where the apron returns into the court.
 function strip(a,b,z,Z,y,Y,c){
  q.face([[a,y,z],[a,Y,Z],[b,Y,Z],[b,y,z]],c,9)
 }
 const left=x-w/2,right=x+w/2
 for(let i=0;i<24;i++){
  const z=start+(end-start)*i/24,Z=start+(end-start)*(i+1)/24
  strip(left,right,z,Z,at(z),at(Z),i%2?0xaba49a:0xa8a196)
  strip(left+.12,right-.12,z,z+.028,at(z)+.012,at(z+.028)+.012,0x8a867e)
  for(let s of [-1,1]){
   const a=x+s*w*.5-.036
   strip(a,a+.072,z,Z,at(z)+.015,at(Z)+.015,0xd8cbb8)
  }
 }
 for(let s of [-1,1]){
  const a=q.at(x+s*(w*.5+1.018),0,0)
  for(let j=0;j<7;j++){
   const z=start+(j+.5)*.423,y=rise*(1-j/7)
   a.block(0,z,2.026,.424,-.392,y,0x77736d,0xc9c0ad)
   a.box(0,y+.012,z+.158,1.989,.022,.061,0xe1d9ca)
   for(let i=-3;i<=3;i++)a.panel(i*.261,y-.068,z+.219,.117,.089,0x49483e)
  }
  a.block(0,5.015,2.036,1.984,-.352,.005,stone)
  const X=x+s*(w/2+.006)
  q.face([[X,-.32,start],[X,rise,start],[X,0,end],[X,-.32,end]],stone)
  q.face([[X,-.32,end],[X,0,end],[X,rise,start],[X,-.32,start]],stone)
 }
 q.block(x,-1.454,11.676,5.047,-.41,rise,0x999289,0xb7afa2)
 strip(x-5.838,x+5.838,-13.9,-3.977,.043,rise,0xb2aba0)
 for(const s of [-1,1]){
  const X=x+s*5.838
  q.face([[X,-.45,-3.977],[X,rise,-3.977],[X,.043,-13.9],[X,-.45,-13.9]],0x897e72)
 }
 shutter(q.at(x,rise,.247))
 for(const s of [-1,1]){
  const X=x+s*5.73
  q.box(X,2.54,.25,.146,3.08,.15,iron)
 }
 // Low cheek at each outer stair. Keep the walking surface uninterrupted.
 for(const side of [-1,1]){
  const X=x+side*(w/2+2.076)
  q.bar([X,1.084,start-.06],[X,.105,4.052],.129,.194,stone)
 }
 q.box(x,4.046,.237,11.635,.592,.212,0x652f2a)
 q.panel(x,4.041,.36,11.531,.506,red)
 // Faint LED cells, without copying a dated or temporary announcement.
 for(let j=0;j<43;j++)for(let k=0;k<2;k++)q.panel(x+(j-21)*.255,3.963+k*.159,.378,.126+.05*rand(j+k),.073,0xc15637,11)
}
