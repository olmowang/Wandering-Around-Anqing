// The lower chain guard and upper ironwork are built only within walking range.
import {Kit,frontFrame,release,potted} from './kit.js'
import {mix,rand} from './geo.js'
const {sin,cos,hypot,abs,floor,round,ceil,PI,min,max}=Math
const black=0x323634,iron=0x4e524f,bar=0x414340,stone=0x858171
const A=(p,q,k,h=0)=>p.map((v,i)=>mix(v,q[i],k)+(i===1?h:0))
function rail(K,p,q,dist){
 const L=hypot(q[0]-p[0],q[2]-p[2]),a=Math.atan2(q[2]-p[2],q[0]-p[0])
 if(L<.76)return
 const n=dist<31?max(6,2*round(L/.313)):dist<68?max(4,2*round(L/.432)):max(4,2*round(L/.771))
 const w=dist<40?.025:dist<79?.037:.045
 for(let i=1;i<n;i++){
  const t=i/n
  if(i===n/2)continue
  const xyz=A(p,q,t,.646)
  K.box(...xyz,w,.536,w*1.17,bar,a,'steel')
  if(dist<32&&i%3===1)K.box(...xyz,.074,.074,.046,0x5b5851,a+.375,'steel')
 }
 if(dist>48)return
 for(const t of [.25,.75]){
  const pt=A(p,q,t,.63),{bar:link}=frontFrame(K,pt[0],pt[2],a),b=pt[1]-.045
  for(let j of [-1,1]){
   link([-.255,b,.039],[0,b+j*.195,.039],.016,iron,'steel','box')
   link([0,b+j*.195,.039],[.255,b,.039],.016,iron,'steel','box')
  }
 }
}
function chain(K,p,q,dist,i){
 const n=dist>115?3:dist>37?6:11
 let c=A(p,q,0,.815)
 for(let j=1;j<=n;j++){
  const t=j/n,d=A(p,q,t,.815-1.29*t*(1-t))
  K.beam(c,d,dist<26?.022:.03,black,'steel','box')
  if(dist<13){
   for(let k=0;k<4;k++)K.sphere(...A(c,d,(k+.5)*.25),.075,.055,.042,0x4d4945,'steel')
  }
  c=d
 }
 if(dist<33){
  K.box(p[0],p[1]+.072,p[2],.217,.119,.222,stone)
  K.beam(A(p,p,0,.807),A(p,p,0,.847),.123,0x7c7469,'steel')
 }
}
function lamp(K,p,d){
 const [x,y,z,a,kind]=p
 if(kind===2){
  const {front,bar:cross}=frontFrame(K,x,z,a),b=0x4a4846,s=0xc9c9be
  front(0,y+.128,0,.428,.271,.426,0x948979)
  front(0,y+.289,0,.457,.059,.45,0xc4b6a2)
  K.pole(x,y+1.641,z,.087,2.74,b,'steel')
  K.add('cone',x,y+3.057,z,.212,.258,.212,0xcecdc4,0,'steel')
  K.pole(x,y+3.319,z,.041,.421,0xaaa79c,'steel')
  for(let k of [-1,1]){
   const P=(t,h)=>[.617*k*t,y+3.431+.123*(1.-(1.-t)**2)+h,0]
   for(let j=0;j<5;j++)cross(P(j/5,0),P((j+1)/5,0),.064,s,'steel','box',.133)
   cross(P(.55,-.071),P(.98,-.071),.017,0xffe6bd,'warm','box',.098)
  }
  return
 }
 const m=0x393833,cap=0x5d5a50
 const h=kind?3.59:3.33
 K.pole(x,y+.223,z,.147,.437,stone)
 K.pole(x,y+h*.5,z,.064,h,m,'steel')
 K.pole(x,y+h+.043,z,.176,.123,cap,'steel')
 K.add('cone',x,y+h+.22,z,.486,.31,.486,0xffdfa5,0,'warm')
 K.pole(x,y+h+.404,z,.36,.056,bar,'steel')
 if(d<128){
  K.pole(x,y+h-.08,z,.101,.083,0x9c855a,'steel')
  K.add('cone',x,y+h+.493,z,.646,.157,.646,m,0,'steel')
  K.pole(x,y+h+.598,z,.047,.123,bar)
  K.pole(x,y+.346,z,.086,.517,cap,'steel')
 }
}
export function waterfrontProps(env,data){
 const {guard,lamps,ornament}=data
 const root=env.streetRoot,phone=env.portable
 let key='',detail=null,last=0
 return (cam,now)=>{
  if(now-last<125)return
  last=now
  const p=cam.position
  const coarse=p.y>241||p.z<2130||p.x<-3490||p.x>700||p.z>3560
  const token=coarse?'':floor(p.x/18)+','+floor(p.z/18)+','+floor(p.y/36)
  if(key===token)return
  key=token
  if(coarse){release(detail);detail=null;return}
  const K=new Kit(env,'观江台灯柱及栏杆花格'),distance=([x,y,z])=>hypot(p.x-x,p.z-z,p.y-y)
  for(let i=0;i<guard.length;i++){
   const [a,b,k]=guard[i],d=distance(a)
   if(k===0&&d<(phone?77:122))rail(K,a,b,d)
   if(k===1&&d<(phone?110:189))chain(K,a,b,d,i)
  }
  for(let a of lamps){
   const d=distance(a)
   if(d<(phone?320:468))lamp(K,a,d)
  }
  for(let a of ornament){
   const [x,y,z,t,kind,seed]=a
   const d=distance(a)
   if(d>(phone?110:185))continue
   const {front,bar:link}=frontFrame(K,x,z,t)
   if(kind===1){
    for(let s of [-1,1]){
     front(.751*s,y+.156,0,.23,.337,.396,0x807e77)
     front(.751*s,y+.032,0,.284,.079,.475,0x989289)
    }
    front(0,y+.394,0,1.986,.143,.531,0xbfb7a6)
    front(0,y+.462,0,2.002,.041,.542,0xd2c9b5)
   }else if(kind===2)potted(K,x,y,z,.83,seed)
   else if(kind===3){
    const red=0xd84a28
    K.box(x,y+.59,z,.078,1.16,.078,iron)
    for(let j=0;j<16;j++){
     const ang=PI*j/8,v=ang+PI/8
     link([.299*sin(ang),y+1.105+.299*cos(ang),0],[.299*sin(v),y+1.105+.299*cos(v),0],.061,(j+1)%4?red:0xf5e9d2)
    }
   }
  }
  const group=K.close({shore:true})
  release(detail);root.add(group);detail=group
 }
}
