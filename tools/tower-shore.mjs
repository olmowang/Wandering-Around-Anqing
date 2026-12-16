// Cross-section inferred from the tower, apron and low-water oblique photograph.
// Same slope is used for both rendering and the stone planting elevations.
import {mix,clamp,sin,cos,PI,rand,tint} from './architecture.mjs'
import {profile} from './bank-shape.mjs'
import {cameraOrigin} from './wenming.mjs'
const [cx,,cz,ang]=cameraOrigin
const C=cos(ang),S=sin(ang),{abs,min,max}=Math
export const T=[0,.042,.119,.218,.303,.332,.474,.614,.723,.837,.918,1]
const sd=(q,v)=>cz-q.road+(v+(q.x-cx)*S)/C
const uz=(q,v)=>(q.x-cx+v*S)/C
const crest=q=>(q.road+q.head+.178-cz)*C-(q.x-cx)*S
function dry(u){
 return 14.881+.412*sin(u*.33)+.69*cos(u*.083)+4.85*clamp(1-abs(u-34)/13,0,1)
}
function shoreXZ(q,k){
 const a=crest(q),r=uz(q,14.9),d=dry(r)
 return [a,mix(a,-.58,.138),mix(a,-.58,.393),mix(a,-.58,.714),-.58,.23,4.86,8.85,d-3.58,d,d+1.8,d+4.1][k]
}
export function shoreY(q,v,k){
 const u=uz(q,v)
 const a=crest(q),rise=q.revet
 const x=clamp((v-a)/(-.58-a),0,1)
 const d=dry(uz(q,14.9))
 const edge=11.263+.139*sin(.09*u)+.22*clamp(1-abs(u+33)/8,0,1)
 const ramp=clamp(min((u-8)/6,(47-u)/10),0,1)
 const y=[rise,mix(rise,edge,x),mix(rise,edge,x),mix(rise,edge,x),edge,edge-.102,10.372,9.672,8.981,8.15,7.383,6.105][k]
 const tread=[rise,min(rise-.04,14.318),14.246,13.982,12.906,12.505,10.95,9.716,8.981,8.15,7.383,6.105][k]
 return mix(y,tread,ramp)
}
function grade(q,v){
 for(let i=1;i<T.length;i++){
  let a=shoreXZ(q,i-1),b=shoreXZ(q,i)
  if(v<=b)return mix(shoreY(q,a,i-1),shoreY(q,b,i),clamp((v-a)/(b-a),0,1))
 }
 return 6.105
}
export function crossProfile(q,k,dist,Y){
 if(!q.bankFit)return [dist,Y]
 const v=shoreXZ(q,k)
 return [mix(dist,sd(q,v),q.bankFit),mix(Y,shoreY(q,v,k),q.bankFit)]
}
export function boulders(anchor){
 const f=anchor(cx,cz,0,ang,1),g=anchor(cx,cz,0,ang,2)
 function loc(u,v){const q=profile(cx+C*u-S*v);return grade(q,v)}
 // OSM landing west of the intake. Concrete steps sit close to the bank grade.
 const u0=-57.98,start=-12.315,stop=7.973
 const shape=(u,v)=>v< -11.067?mix(16.879,loc(u,-11.067),clamp((v-start)/1.248,0,1)):loc(u,v)
 for(let k=0;k<43;k++){
  const z=mix(start,stop,k/43),Z=mix(start,stop,(k+1)/43),y=shape(u0,z)
  f.box(u0,y-.215,(z+Z)/2,2.71,.498,Z-z+.023,0xa19584,0,9)
  for(let s of [-1,1])f.bar([u0+s*1.355,y+.042,z],[u0+s*1.355,shape(u0,Z)+.041,Z],.146,.327,0x918775)
 }
 // The two adjacent descending flights (not the pale, flatter surveyed
 // landing) meet both changes of grade. Old vertical strips could overhang
 // the pitch by metres. Set each run in the frame of the slope instead.
 for(let [X,width] of [[-2524.3,2.83],[-2504.8,2.79]]){
  const A=profile(X),toe=12.18
  const v0=crest(A)-.291,u=uz(A,v0),rise=A.benchLevel
  const v1=-.59
  const stairs=[v0,v1,toe],heights=[rise+.089,loc(u,v1)+.143,loc(u,toe)+.19]
  const ramp=(a,b,H0,H1,v)=>mix(H0,H1,(v-a)/(b-a))
  const Q=anchor(cx,cz,0,ang,1)
  for(let k=1;k<=2;k++){
   const from=stairs[k-1],to=stairs[k],top=heights[k-1],bot=heights[k]
   const count=Math.ceil((top-bot)/.169)
   const y=v=>ramp(from,to,top,bot,v)
   for(let j=0;j<count;j++){
    let a=mix(from,to,j/count),b=mix(from,to,(j+1)/count),h=y(a)
    Q.box(u,h-.319,(a+b)/2,width,.638,b-a+.022,tint(0xb3987e,.943+.123*rand(j+X)),0,9)
    if(!j&&k===1){
     Q.box(u,h-.984,(a+b)/2,width,1.843,b-a+.049,0x9e8370,0,9)
    }
   }
   for(let s of [-1,1]){
    const x=u+s*width*.5
    Q.bar([x,top-.857,from],[x,bot-.857,to],.23,2.043,0xb19983,10)
    Q.bar([x,top+.202,from],[x,bot+.202,to],.264,.094,0xc5ad96,10)
   }
  }
 }
 // Geometry is limited to the riprap band. Other slopes use a triplanar stone relief.
 for(let row=0;row<8;row++){
  let col=0
  for(let u=-52;u<46;){
   const i=row*8231+col*11+3187,r=n=>rand(i+n)
   const width=.186+r(1)*.272
   const x=u+width+row%2*.185,v=dry(x)-4.126+row*.642+.53*r(3)
   let z=loc(x,v),j=f
   if(z<7.991){u+=width*1.718;col++;continue}
   const h=width*(.615+.456*r(4))
   const angle=r(2)*PI*2
   const color=tint([0x9a846e,0x786b5d,0x978b7c,0xbea580,0x9e8f78,0x8f7963,0xc0a785][i%7],.86+.31*r(8))
   const p0=[],p1=[],N=4+Math.floor(r(7)*2)
   for(let t=0;t<N;t++){
    const a=angle+t*PI*2/N,rx=width*(.84+.46*r(t+9)),dx=cos(a)*rx,dz=sin(a)*rx*(.774+.4*r(t+26))
    p0.push([x+dx,z-.182+r(t+17)*.145,v+dz])
    p1.push([x+dx*.676+.053,z+h*(.33+.553*r(t+33)),v+dz*.715])
   }
   j.set(14,1)
   for(let t=0;t<N;t++){const l=(t+1)%N
    j.face([p0[l],p0[t],p1[t],p1[l]],tint(color,.819+.246*r(t+42)))
   }
   j.face(p1.reverse(),color)
   u+=width*1.766;col++
  }
 }
 // Flush slab and dry tufts at the concrete / pitching seam. No grass on the service apron.
 for(let i=0;i<617;i++){
  const u=-32.47+rand(i*73+90)*28.912,v=.248+rand(i*7+11)*.685
  const x=loc(u,v)
  const d=.064+rand(i*407)*.157,h=(.147+.298*rand(i*13))*(.629+.46*sin(1.433*u))
  if(rand(i+6)>.72+.211*cos(u*.993))continue
  const c=tint(0x9a7b49,.56+.84*rand(i+44))
  g.set()
  for(let j=0;j<4;j++){
   let p=u+sin(i*j*4)*.16,q=v+cos(i*j)*.16,dh=h*(.729+.501*rand(i+j))
   g.face([[p-d*.26,x-.086,q-.034],[p+d*.26,x-.07,q+.037],[p+d*cos(i+j),x+dh,q+d*sin(j*3+i)]],c)
  }
 }
}
