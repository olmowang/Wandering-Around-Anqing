// Instanced street vehicles in the historic centre. Unbranded bodies, local +X forward.
// The glass and the shoulder are separate lofts so that the fenders never become
// part of the reflected sky. Tyres meet the road plane along y=0.
const {sin,cos,PI,abs,sqrt,max,min}=Math
const glass=0x37444e,alloy=0xafb1b2,chrome=0xd2d4d4,coal=0x22252a,black=0x16181b
// Keep winding consistent across both reflected halves. Duplicating every
// triangle as a second, inward facing windshield also duplicates its highlights.
function shown(m,points,colour,flag,reverse=false){
 m.face(reverse?points.reverse():points,colour,flag)
}
const ring=(m,x,w,r,g)=>{
 const p=t=>[x+r*cos(t),r+r*sin(t),w],outer=t=>[x+r*.932*cos(t),r+r*.932*sin(t),w+g*.019]
 for(let i=0;i<16;i++){
  const a=i*PI/8,b=(i+1)*PI/8
  shown(m,[p(a),p(b),outer(b),outer(a)],0x282829,2,g<0)
 }
}
function wheel(m,x,s,w,r,high){
 const z=s*(w-.12),a=z+.103*s,out=a+.026*s,tyre=0x222328
 m.beam([x,r,z-.093*s],[x,r,a],r,tyre,16,2,r,false)
 ring(m,x,a,r,s)
 m.beam([x,r,a+.016*s],[x,r,out],r*.943,tyre,16,2,r*.733)
 m.beam([x,r,out],[x,r,out+.004*s],r*.693,alloy,14,3,r*.693)
 m.beam([x,r,out+.005*s],[x,r,out+.006*s],r*.564,coal,12,2,r*.563)
 const pt=(a,b)=>[x+cos(a)*r*b,r+sin(a)*r*b,out+s*.009]
 for(let j=0;j<5;j++){
  const a=(j+.064)*2*PI/5
  shown(m,[pt(a-.52,.188),pt(a-.162,.603),pt(a+.027,.6),pt(a+.113,.266),pt(a+.303,.606),pt(a+.391,.593),pt(a+.498,.186)],alloy,3,s<0)
 }
 m.beam([x,r,out+.008*s],[x,r,out+.018*s],r*.239,0x808284,8,3,r*.178)
}
export function passenger(m,v,paint){
 m.set(0,10,111+v)
 const tall=v===1||v===2,taxi=v===5
 const L=tall?2.335:2.268,W=tall?.921:.897,top=tall?(v===2?1.592:1.669):1.468
 const front=1.381,back=-1.347,r=tall?.336:.317,bonnet=tall?.947:.806
 const chromeTone=v===1?0x878989:alloy
 // Body narrows over the sill and wraps the wheels. A subtle rising side crease
 // extends the fenders through both doors.
 const wheelW=tall?.415:.394,mid=bonnet+.081
 const outline=x=>{
  const aft=x<0,k=abs(x/L),edge=k**7
  const width=W-.127*edge-.028*k*k,crown=mid+.048*(1-k*k)-.14*edge+(aft?.048:-.025)*k
  const dx=min(abs(x-front),abs(x-back))
  const low=dx<wheelW?r+sqrt(wheelW*wheelW-dx*dx):.181+edge*.094
  return {x,k,width,crown,low}
 }
 const strips=[-L,-L+.071,-L+.123,0,L-.167,L-.051,L]
 for(let c of [back,front]){
  strips.push(c-wheelW-.029,c+wheelW+.029)
  for(let j=0;j<=9;j++)strips.push(c+wheelW*cos(PI*j/9))
 }
 strips.sort((a,b)=>a-b)
 const mesh=dedup(strips,.011)
 function dedup(a,h){return a.filter((x,i)=>!i||x-a[i-1]>h)}
 const line=(a,b,t,c,fl=2,n=5)=>m.beam(a,b,t,c,n,fl,t,false)
 function shell(x,s){
  let {width:w,crown:h,low:y}=outline(x)
  const sill=max(y+.012,.414),crease=max(sill+.011,h-.133)
  return [[x,y,s*(w-.042)],[x,sill,s*(w-.012)],[x,crease,s*w],[x,h-.035,s*(w-.031)],[x,h,s*(w-.126)],[x,h+.029,s*(w-.233)],[x,h+.047,0]]
 }
 const roofX=[-1.491,-1.358,-1.128,-.737,-.081,.256,.418,.56]
 const rear=tall?-1.995:-1.76
 for(let s of [-1,1]){
  let last
  for(let x of mesh){
   const a=shell(x,s)
   if(last){
    for(let k=0;k<a.length-1;k++)shown(m,[last[k],a[k],a[k+1],last[k+1]],paint,1,s<0)
    if(a[0][1]>.31&&last[0][1]>.31){
     const pt=t=>[t[0],t[1]+.018,t[2]+s*.021]
     shown(m,[last[0],a[0],pt(a[0]),pt(last[0])],tall?0x393b3c:paint,1,s<0)
    }
   }
   last=a
  }
  for(const x of [front,back]){
   wheel(m,x,s,W-.018,r,tall)
   const path=(a,offset,q)=>[x+(wheelW+offset)*cos(a),r+(wheelW+offset)*sin(a),(W-.029+q)*s]
   let a=0
   for(let j=1;j<=12;j++){
    let b=PI*j/12
    shown(m,[path(a,0,.012),path(a,.035,.012),path(b,.035,.012),path(b,0,.012)],tall?0x484849:paint,1,s<0)
    shown(m,[path(a,0,.012),path(a,-.011,-.18),path(b,-.011,-.18),path(b,0,.012)],coal,2,s>0)
    a=b
   }
  }
  m.box(0,.234,(W-.021)*s,1.911,.104,.054,tall?0x303336:paint,0,1)
  const trim=s=>[[rear,mid+.061,s*.761],[-1.428,mid+.062,s*.82],[-.177,mid+.032,s*.851],[.813,mid+.007,s*.839],[1.246,mid-.019,s*.813]]
  const waist=trim(s)
  const hat=roofX.map(x=>[x,top-.094-.148*(abs((x+.51)/1.131)**6),s*(.676-.047*abs(x+.53)**2)])
  const roof0=hat[0],roof1=hat[hat.length-1]
  const sills=[waist[0],waist[1],[-1.112,mid+.051,s*.84],[-.741,mid+.046,s*.845],waist[2],[.611,mid+.019,s*.842],waist[3],waist[4]]
  for(let j=1;j<hat.length;j++){
   let p=hat[j-1],q=hat[j],P=sills[j-1],Q=sills[j]
   shown(m,[P,p,q,Q],glass,5,s>0)
   line(p,q,.027,paint,1)
   line(P,Q,.016,chromeTone,3)
   let v=([x,y,z])=>[x,y+.069,z*.663]
   let b=([x,y,z])=>[x,y+.099,0]
   shown(m,[p,q,v(q),v(p)],paint,1,s<0)
   shown(m,[v(p),v(q),b(q),b(p)],paint,1,s<0)
  }
  // A-, B- and rear pillars.
  line(sills.at(-1),roof1,.045,paint,1)
  line(sills[4],hat[4],.044,black,2)
  line(sills[1],hat[2],.029,coal,2)
  line(sills[0],hat[0],tall?.076:.062,paint,1)
  shown(m,[sills[0],hat[0],hat[1],sills[1]],paint,1,s>0)
  for(const [a,b,X] of [[sills[0],roof0,rear-.01],[sills.at(-1),roof1,1.349]]){
   const x=X<0?-.039:.075
   let top=[b[0]+x,b[1]+.099,0],bottom=[X,a[1]+.105,0]
   shown(m,[a,b,top,bottom],glass,5,X*s>0)
   shown(m,[[a[0],a[1]-.051,a[2]],a,bottom,[X,a[1]-.12,0]],paint,1,X*s>0)
   shown(m,[b,top,[b[0],b[1]+.099,0]],paint,1,X*s>0)
   line(a,bottom,.019,coal)
   line(b,top,.029,paint,1)
   let edge=X>0?1:-1
   const pt=(B,A,t,dx)=>[A[0]*(1-t)+B[0]*t+dx*edge,A[1]*(1-t)+B[1]*t,A[2]*(1-t)+B[2]*t]
   let p=pt(top,b,.856,.005),q=pt(bottom,a,.87,.008)
   if(X>0){
    line(pt(a,bottom,.073,.017),pt(a,bottom,.792,.023),.016,coal,2,4)
    line(pt(a,bottom,.36,.021),pt(a,bottom,.245,.047),.013,coal,2,4)
   }
  }
  const p=(x,dy,z=.004)=>[x,dy,(outline(x).width+z)*s]
  for(let u of [-1.109,-.134,1.014]){
   let t=u===-1.109?.311:u>.85?-.161:-.019
   const h1=outline(u).crown,h2=outline(u+t).crown
   const seam=[p(u,h1-.027,-.029),p(u,h1-.124),p(u+t*.69,.621),p(u+t,.385,-.012),p(u+t,.241,-.032)]
   for(let j=1;j<seam.length;j++)line(seam[j-1],seam[j],.0065,0x484a50,2,4)
  }
  for(let u of [-.951,.027]){
   m.box(u,outline(u).crown-.148,s*(outline(u).width+.009),.179,.033,.025,chrome,0,3)
   m.box(u,outline(u).crown-.165,s*(outline(u).width+.006),.127,.018,.014,coal,0,2)
  }
  line([.814,mid+.046,s*.856],[-1.361,mid+.065,s*.824],.009,0xb9b9b9,3,4)
  m.beam([.816,mid+.055,s*.806],[.785,mid+.116,s*.978],.035,black,5)
  m.box(.771,mid+.126,s*.999,.118,.092,.214,paint,-.199*s,1)
  m.box(.728,mid+.112,s*.998,.077,.067,.179,glass,-.199*s,5)
  if(tall){
   m.bar([-1.241,top+.045,s*.519],[.354,top+.045,s*.519],.052,.046,chromeTone,3,true)
   for(let x of [-1.175,.271])m.box(x,top+.006,s*.519,.19,.077,.062,coal,0,2)
  }
 }
 m.box(0,.195,0,4.172,.071,1.489,coal,0,2)
 for(let s of [-1,1]){
  const x=s*L
  const p=shell(x,1),q=shell(x,-1)
  for(let j=1;j<p.length;j++)shown(m,[p[j-1],p[j],q[j],q[j-1]],paint,1,s>0)
  const w=outline(x).width
  for(let side of [-1,1]){
   m.face([[s*L,.246,side*w],[s*L,.511,side*w],[s*L,.417,side*.788],[s*(L-.106),.22,side*.786]],paint,1)
  }
 }
 // Recessed grille with a narrow bright upper rail and separate low intake.
 const grille=(y,h,w,W,c,x=L+.028)=>{
  const P=[[x,y,-w],[x,y,w],[x,y+h,W],[x,y+h,-W]]
  shown(m,P,c,2,true)
  for(let j=0;j<4;j++)line(P[j],P[(j+1)%4],.012,j===2?chrome:tall?chromeTone:coal,3)
 }
 grille(.396,tall?.301:.242,.411,tall?.519:.541,0x171a1f)
 grille(.215,.11,.552,.485,0x25272a,L+.011)
 for(let i=1;i<=5;i++){
  const w=.426+.015*i
  m.box(L+.033,.394+i*(tall?.049:.039),0,.009,.012,w*2,0x58595a,0,2)
 }
 m.beam([L+.032,tall?.649:.559,0],[L+.069,tall?.649:.559,0],.052,chrome,10,3,.043)
 m.box(-L-.019,.712,0,.032,.046,1.251,chromeTone,0,3)
 for(let s of [-1,1]){
  let lamps=(direction,y,w,h,c,light)=>{
   let x=direction*L
   const p=(d,r,k)=>[x+direction*d,y+r,s*k]
   let A=p(.044,-.023,w),B=p(.019,-.044,.713),C=p(-.192,.016,.849),D=p(-.198,h+.046,.846),E=p(.026,h,.713),F=p(.055,h-.038,w-.065)
   shown(m,[A,B,E,F],c,2,s*direction>0);shown(m,[B,C,D,E],c,2,s*direction>0)
   for(let [a,b] of [[A,B],[B,C],[C,D],[D,E],[E,F],[F,A]])line(a,b,.008,0x3f4144,2,4)
   line(p(.061,h*.67,w-.016),p(.038,h*.89,.713),.017,light,6)
   line(p(.038,h*.89,.713),p(-.163,h+.03,.827),.016,light,6)
   if(direction===1)m.beam(p(.039,.031,.633),p(.055,.032,.633),.041,0xb2bac3,8,3,.038)
  }
  lamps(1,tall?.632:.581,.519,.127,0x555e6a,0xdde4e8)
  lamps(-1,.635,.354,.145,0x9b2428,0xd24737)
  m.box(L+.021,.378,s*.662,.044,.132,.202,0x252933,0,2)
  m.box(L+.046,.354,s*.666,.022,.021,.159,alloy,0,3)
  m.box(s*(L+.068),s<0?.538:.459,0,.036,.14,.433,0x22262a,0,2)
  m.box(s*(L+.09),s<0?.538:.459,0,.015,.118,.417,v===3?0x608e7e:0x335280,0,2)
 }
 if(taxi){
  m.box(-.117,top+.207,0,.362,.212,.69,0x43a584,0,6)
  m.box(-.119,top+.269,0,.366,.064,.693,0xd7dfde,0,6)
 }
}
