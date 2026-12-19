// Four modest façade families, derived from the ground views of the three
// established campuses. No portrait, contemporary banner or photograph is used.
import {H,PI,abs,min,max,round,cos,sin,rand,tint,jamb,plinth,ink,granite,silver,iron,sides,faces,ordinary,windows,fascia,coping,vent,pent,rails,sash,ac,shops} from './street-walls.mjs'
const paint={
 1:[0xc07a42,0xb05239,0xdd9645,0xe3dbc9,0x788c91,0x527793],
 2:[0xdcdcd3,0xcac8ba,0xb1baaf,0xe5e1d7,0x50796e,0x8e8981],
 4:[0xd48c88,0xcb8481,0xc57978,0xf1e9df,0x667d80,0x858580]
}
// The external gallery has an open back, a recessed opening in each bay
// and a solid guard panel below the rail. It reads clearly in oblique light.
export function classroom({f,h,w,d,base,lv,opts,seed}){
 const {school:k,stair=0,compact=false,whiteGallery=false}=opts
 // 2026 Longshan Road entrance view: pale slabs and nearly continuous recessed
 // openings on the five-storey north hall. Unseen faces retain the existing
 // generic window positions, with their palette inferred from the same shell.
 const [rear,balcony,wall,cream,glass,roof]=whiteGallery
  ?[0xe1e0d8,0xe0e0d8,0xcecec6,0xeeede7,0x4c5b5d,0x858580]
  :paint[k]
 const roofY=h-.47,lo=.341,maxD=compact?1.35:2.043
 const D=d-maxD,pitch=(roofY-lo)/lv
 const F=f.at(0,0,-maxD*.5),[a,left,b,right]=faces(F,w,D)
 F.block(0,0,w,D,base,roofY,rear,roof)
 const stairW=stair?min(5.8,w*.192):0,L=w-stairW,x=-stair*stairW*.5
 const n=max(2,round(L/(compact?4.981:k===1?5.872:5.404))),p=L/n
 const A=a.at(x,0,0)
 A.block(0,maxD*.5,L,maxD,base,.278,plinth,granite)
 for(let j=0;j<lv;j++){
  const Y=lo+j*pitch
  const stripe=j?balcony:wall
  if(whiteGallery&&j>0)A.box(0,Y+.182,maxD-.065,L-.01,.224,.214,tint(cream,.976))
  A.box(0,Y-.039,.548*maxD,L+.121,.23,maxD*1.157,cream)
  A.panel(0,Y+pitch*.487,.029,L,pitch*.919,tint(rear,.701))
  for(let i=0;i<n;i++){
   const u=(i+.5-n*.5)*p
   const subs=!whiteGallery&&i%3===1&&p>4.01
   const w0=p*(whiteGallery ? .91 : subs ? .531 : .765)
   windows(A,u+(subs?-.58:0),Y+(j?.9:.702),Y+pitch-.39,.058,w0,subs?4:5,2,tint(glass,.775+rand(seed+53*i+j)*.156))
   if(subs){
    A.panel(u+p*.346,Y+1.278,.052,.975,2.442,iron)
    A.panel(u+p*.346,Y+1.767,.089,.785,.97,0x667879,5)
   }
   if(i===0||i===n-1||i%2===0)A.panel(u,Y+pitch-.21,.104,p-.034,.203,tint(rear,.8))
  }
  if(j>0){
   A.block(0,maxD-.13,L,.212,Y-.073,Y+1.007,stripe)
   A.box(0,Y+1.029,maxD-.15,L+.082,.107,.278,k===1?0xa15345:cream)
   if(k!==1)A.box(0,Y+.859,maxD,L-.012,.048,.08,tint(cream,.941))
  }
 }
 for(let j=0;j<=n;j++){
  A.block((j-n*.5)*p,maxD-.107,.327,.468,.035,roofY+.217,k===4&&!whiteGallery?0xd98c8b:cream)
  if(k===4)A.block((j-n*.5)*p,maxD+.134,.102,.053,.061,roofY+.227,cream)
 }
 // Window rows on the opposing classroom side remain visible from the next street.
 const cols=max(2,round(w/3.836))
 for(let j=0;j<lv;j++){
  const y=lo+j*pitch
  b.box(0,y+.127,.049,w+.022,.273,.199,k===4?cream:tint(rear,.833))
  for(let i=0;i<cols;i++){
   const X=(i+.5-cols*.5)*w/cols,W=w/cols*.806
   windows(b,X,y+.866,y+pitch-.62,.043,W,4,2,tint(glass,.886+.156*rand(j*97+i+seed)))
   b.box(X,y+.821,.116,W+.188,.103,.381,cream)
  }
 }
 for(const [q,sgn] of [[left,-1],[right,1]]){
  q.box(0,1.38,.057,D,2.667,.181,tint(wall,.838))
  q.block(-sgn*(D+maxD)/2,.005,maxD,.341,base,h-.21,wall)
  q.block(0,.018,D,.12,2.72,roofY,wall)
  const byGate=k===1&&Math.abs(f.x+2600)<2&&sgn===1
  if(byGate){
   q.block(0,.099,D-.29,.153,base,h+.48,0x994d38)
   for(const side of sides)q.block(side*(D*.5-.462),.28,.34,.46,base,h+.41,cream)
   for(let i=1;i<lv;i++)q.box(0,i*pitch+.297,.166,D-.314,.161,.212,0xc67753)
  }
  if(sgn===stair||k===2||byGate)for(let j=0;j<lv;j++){
   const y=j*pitch+.343
   windows(q,sgn*.1*D,y+1.06,y+pitch-.63,byGate?.23:.101,min(3.933,D*.347),3,2,glass)
   if(byGate){
    sash(q,-.204*D,y+1.69,.246,1.284,1.719,2,cream,glass)
    q.box(.1*D,y+1.028,.316,D*.376,.138,.361,cream)
   }
   if(k===1&&j<lv-1)ac(q,sgn*.296*D,y+1.015,.103)
  }
  q.box(0,roofY-.154,.056,D+.16,.189,.197,cream)
 }
 if(stair){
  const u=(w-stairW)*.5*stair
  // Recess the short south stair into the gallery instead of pushing
  // its bottom step into the perpendicular east classroom wing.
  const t=a.at(u,0,maxD+.19-(opts.stairInset??0))
  t.block(0,-maxD*.5,stairW,maxD+.346,base,h+.871,wall)
  t.block(stair*stairW*.389,.18,stairW*.192,.403,.035,h+.965,k===1?0xbe6a38:rear)
  t.block(-stair*stairW*.387,.144,stairW*.063,.361,.035,h+1.033,cream)
  for(let j=1;j<lv;j++){
   windows(t,0,j*pitch-.813,j*pitch+1.48,.199,stairW*.53,3,2,glass)
   t.box(0,j*pitch-.85,.265,stairW*.6,.14,.384,cream)
  }
  t.panel(-stair*.338,1.638,.205,stairW*.56,2.782,iron)
  t.box(0,3.102,.494,stairW*.77,.181,1.082,cream)
  for(let j=0;j<3;j++)t.box(0,.27-j*.123,.62+j*.294,stairW*.762,.168,.34,granite)
  t.box(0,h+.946,-1.814,stairW+.326,.24,4.671,cream)
 }

 f.box(0,roofY-.028,.21,w+.826,.322,d+1.363,cream,0,1,true,roof)
 if(k===1){
  // Long blue-grey sheet caps read on both dates of the aerial sample.
  for(let s of sides){
   const h0=d*.5+.41,z=.185
   const span=[[w*.506*s,roofY+.948,z],[-w*.506*s,roofY+.948,z],[-w*.506*s,roofY+.15,z+h0*s],[w*.506*s,roofY+.15,z+h0*s]]
   f.face(span,roof)
   f.face([[s*w*.506,roofY+.148,z-h0],[s*w*.506,roofY+.148,z+h0],[s*w*.506,roofY+.949,z]],cream)
  }
  f.box(0,roofY+.965,.186,w+.581,.109,.272,0x7a95a7)
 }else{
  coping(f,w+.391,d+.41,roofY+.147,.411,cream)
  if(w>22)pent(f,-w*.312,-d*.124,6.04,3.821,roofY+.182,2.16,wall)
  if(w>50)pent(f,w*.309,-d*.132,5.618,3.931,roofY+.182,2.06,wall)
 }
}
export function porter({f,h,w,d,base}){
 const wall=0xb7a78b,marble=0x614d43
 f.block(0,0,w,d,base,h-.3,wall)
 const [q,b,c,e]=faces(f,w,d)
 for(let t of [b,c,e]){
  windows(t,0,1.173,2.608,.041,t.width*.641,4,2,0x526469)
 }
 q.panel(0,1.349,.053,w-.263,2.52,marble)
 q.text('安徽省',0,1.863,.113,2.002,.443,0xf7cc7c,0,{edge:true})
 q.text('安庆市第四中学',0,1.181,.113,5.345,.595,0xf9cc71,0,{edge:true})
 q.block(0,.413,w-.115,.633,-.295,.416,0x593c37)
 for(let i=-6;i<=6;i++){
  q.box(i*.462,.535,.419,.525,.49+rand(i+131)*.215,.648,tint(0x516530,.829+rand(i)*.422))
 }
 f.box(0,h-.169,0,w+.292,.378,d+.331,0xc2b598)
}
export function languages({f,w,d,h,base,wall,roof}){
 const col=0xd9d7cb,out=0xe8e5d9,green=0x4c726b
 const [a,b,c,e]=faces(f,w,d)
 f.block(0,-.398,w,d-.796,base,h-.495,col,roof)
 f.block(0,.111,w,d+.222,3.98,h-.516,wall,roof)
 for(let j=0;j<2;j++){
  let y=4.34+j*3.254
  for(let i=-11;i<=11;i++){
   const p=w/23,width=(Math.abs(i)>2?p*.764:p*.701)
   sash(a,p*i,y+1.669,.268,width,1.842,3,0xc5c9c3,green,{flat:true,sill:.127})
  }
  a.box(0,y+.055,.236,w+.124,.137,.254,col)
 }
 for(let u of [b,e,c])ordinary(u,0,.167,h-.544,.033,u.width-.156,round(u.width/3.71),3,wall)
 const u=24.391
 const q=a.at(u,0,-.736)
 q.panel(0,1.995,.015,24,3.904,0x9a9b90)
 q.box(0,3.386,.191,23.904,1.138,.431,col)
 q.text('安徽省安庆市外国语学校',0,3.378,.441,14.632,.698,0x302d2a,0,{edge:true})
 for(let j=-2;j<=2;j++){
  q.box(j*4.082,3.916,.672,.359,.324,1.422,out)
  if(j!==0)windows(q,j*4.082,.859,2.714,.113,3.682,4,2,green)
  else q.panel(0,1.461,.124,3.537,2.749,0x40413f)
 }
 q.box(0,4.166,.844,24.68,.226,1.506,out)

 const l=a.at(0,0,-.822)
 shops(l,-w/2,u-12,11,3.758,[0x504a4b,0xa28e72,0x774b47,0x466061,0xc7bbac])
 shops(l,u+12,w/2,2,3.811,[0x7b746f,0x585355])
 for(let j=0;j<16;j++){
  const x=(j/16-.5)*w
  if(abs(x-u)>10.4)l.block(x,.353,.364,.661,-.154,4.092,out)
 }
 for(let k of sides)for(let i of [2.12,10.9])q.block(k*i,.336,.348,.421,-.154,2.812,out)
 coping(f,w+.22,d+.368,h-.498,.438,out)
 pent(f,-w*.312,-1.447,6.78,3.937,h-.49,2.46,wall)
 pent(f,21.24,-1.615,5.621,3.415,h-.49,2.31,wall)
}
