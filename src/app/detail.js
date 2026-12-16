import {apartments} from './residence.js'
import {showInside} from './shop-window.js'
import {oldShop,arcadeTrim,cornerShop,marketBowers} from './veranda.js'
import * as T from '../lib/three.js'
import {Kit,frontFrame,release,tint,potted} from './kit.js'
import {Signs} from './signs.js'
import {rand,clamp,roadDistance} from './geo.js'
const {abs,sin,cos,floor,round,min,max,hypot}=Math
const lanternRed=[0xcd4b2e,0xc73b26,0xb83824,0xcb4225]
export function lantern(k,p,size,seed=0){
 const [x,y,z]=p
 k.sphere(x,y,z,size,.985*size,size,lanternRed[seed&3],'lantern')
 for(const off of [-.46,.46])k.pole(x,y+off*size,z,.204*size,.115*size,0xd09c50)
 k.pole(x,y-.747*size,z,.037*size,.49*size,0xb84521,'lantern')
}
// UV values alone may also straddle two adjacent faces, for example at
// the seam between a gable and a monosloped eave. Verify every corner
// belongs to one rectangular, upright, base-to-lintel wall before trimming.
export function wallQuad(p,style,uv,j){
 const q=j*2,i=j*3
 for(let k=1;k<4;k++)if(style[q+2*k]!==style[q]||style[q+2*k+1]!==style[q+1])return false
 return p[i]===p[i+9]&&p[i+2]===p[i+11]&&p[i+3]===p[i+6]&&p[i+5]===p[i+8]&&
        p[i+4]===p[i+1]&&p[i+10]===p[i+7]&&p[i+7]>p[i+1]&&
        uv[q+2]===uv[q+4]&&uv[q+6]===0&&uv[q+3]===0&&uv[q+5]===uv[q+7]
}
function faces(t,env){
 if(t.faces)return t.faces
 const a=t.model.geometry.attributes,p=a.position.array,style=a.styleId.array,uv=a.bay.array,out=[]
 let prev=0,b
 for(let j=0;j<a.position.count-3;j++){
  const q=j*2,i=j*3,id=style[q],code=style[q+1],mode=(code>>4)&15
  if(id!==prev){b=env.city.envelope(id);prev=id}
  if((b.street&64)||mode>1||uv[q]!==0||uv[q+1]!==0||uv[q+2]===0||uv[q+5]===0)continue
  const left=p[i],front=p[i+2],bot=p[i+1],right=p[i+3],back=p[i+5]
  const dx=right-left,dz=back-front,L=hypot(dx,dz)
  if(L<.45)continue
  let x=(left+right)/2,z=(front+back)/2,top=p[i+7],angle=Math.atan2(dz,dx),eave=b.y+b.h-top>.34
  const styleSeed=(code>>8),tone=styleSeed%5
  if(!wallQuad(p,style,uv,j))continue
  const r={id,b,x,z,L,bot,top,angle,eave,opaque:true,seed:styleSeed,tone,bays:round(uv[q+2]/128),blank:mode===1}
  ;(b.edges??=[]).push([left,front,right,back]);out.push(r);j+=3
 }
 t.faces=out;return out
}
function attachRoof(K,face,frame,nearest,rnd){
 const {b,L,top,eave,blank}=face,{front,bar}=frame
 const roof=b.roof,cap=tint(b.wall,.92)
 if(eave){
  if(b.street&2)return
  const gable=Math.abs(Math.cos(face.angle-b.a))<.56
  if(gable&&b.type===1&&nearest<240){
   if(b.street&1&&b.seed%7!==2&&b.seed%7!==4){
    const peak=b.y+b.h
    for(const side of [-1,1])bar([0,peak+.125,.014],[L*.51*side,top+.045,.014],.144,tint(roof,1.23),'stone','box')
    return
   }
   const peak=b.y+b.h
   const steps=b.seed%3===0?2:3
   for(let j=0;j<steps;j++){
    const h=(peak-top)*(.48+j*.563/(steps-1))+.34,w=(L+.23)*(1-j*.637/(steps-1))
    front(0,top+h/2,0,w,h,.228,b.wall)
    front(0,top+h,.016,w+.18,.136,.37,roof)
    front(0,top+h+.095,0,w+.12,.07,.32,tint(roof,.71))
    for(const e of [-1,1])front(e*w*.484,top+h+.15,0,.16,.21,.34,roof)
   }
  }
  if(!gable){
   const e=b.type===1?.39:.22
   front(0,top-.08,e*.63,L+.08,.145,e*1.45,tint(roof,.73))
   if(b.type===1&&nearest<190){
    front(0,top-.218,e*.43,L+.05,.141,.31,0x614337)
    for(let j=0;j<L-.26;j+=.61)front(j-L/2+.18,top-.242,.26,.118,.167,.59,0x724b39)
   }
  }
  return
 }
 const high=b.type===4||b.type===5
 const height=high?.97:b.type===3?.61:.34
 front(0,top+height*.42,-.115,L+.115,height,.215,cap)
 front(0,top+height-.02,-.095,L+.196,.125,.35,tint(b.roof,1.086))
 if(high){
  front(0,top-.48,.085,L+.11,.27,.27,cap)
  if(nearest<310)front(0,top-.84,.064,L+.058,.129,.201,tint(roof,.88))
 }
}
function onSlab(b,x,z,r){
 let inside=false
 for(const [x0,z0,x1,z1] of b.edges||[]){
  if((z0>z)!==(z1>z)&&x<(x1-x0)*(z-z0)/(z1-z0)+x0)inside=!inside
  const a=x-x0,c=z-z0,u=x1-x0,v=z1-z0
  const t=clamp((a*u+c*v)/(u*u+v*v||1),0,1)
  if((a-u*t)**2+(c-v*t)**2<r*r)return false
 }
 return inside
}
function solar(K,b,nearest){
 const {x,y,z,seed:s,h,type,a,d,w}=b
 if(d<7||h<6||w<10||type===6||type<3)return
 const f=frontFrame(K,x,z,a),{front,world,bar}=f
 const y1=y+h,H=h>26?2.1:1.48
 if(w>16&&d>9){
  const n=clamp(floor(w/15),1,3),off=(s%2?1:-1)*d*.185
  for(let j=0;j<n;j++){
   const p=world((j-(n-1)*.5)*4.15+(w>25?w*.213:w*.249),y1,off)
   const [cx,_,cz]=p
   if(!onSlab(b,cx,cz,type===3&&s%3!==1?.841:1.5))continue
   if(type===3&&s%3!==1){
    K.pole(cx,y1+H*.46,cz,.665,H*.85,0xb6bdbb,'steel')
    K.pole(cx,y1+H*.968,cz,.705,.203,0x889593,'steel')
    if(nearest<250){
     for(const level of [.27,.65])K.pole(cx,y1+H*level,cz,.677,.066,0x646f71,'steel')
     K.pole(cx+.56,y1+H+.14,cz,.038,.49,0x8c938e,'steel')
    }
   }else{
    K.box(cx,y1+.62,cz,2.28,1.27,1.62,0x939996,a,'steel')
    if(nearest<400){
     K.box(cx,y1+1.31,cz,2.38,.116,1.76,0xb5b9b4,a,'steel')
     for(const dx of [-.48,.48])K.pole(cx+dx*cos(a),y1+1.415,cz+dx*sin(a),.43,.148,0x596267,'steel')
    }
   }
  }
 }
 if(type===3&&s%4!==2&&w>17&&nearest<310){
  const N=min(5,Math.floor(w/7))
  for(let j=0;j<N;j++){
   let X=(j-(N-1)*.5)*2.5-w*.15,Z=d*.263
   const [X0,,Z0]=world(X,y1,Z)
   if(!onSlab(b,X0,Z0,1.24))continue
   front(X,y1+.53,Z,1.91,.16,1.34,0x486371,'glaze')
   bar([X-.98,y1+.96,Z-.54],[X+.98,y1+.96,Z-.54],.242,0xd3d3c9,'steel')
   for(const side of [-.72,.72])front(X+side,y1+.39,Z-.32,.066,.85,.08,0x7f8988)
  }
 }
}
function shop(K,signs,face,f,nearest,rnd,base,ground){
 const {b,L,bays,bot,top,id,seed,blank}=face,{front,bar,world}=f
 if(b.type===1){oldShop(K,signs,face,f,nearest,rnd,base,ground);return}
 if(b.type===2)arcadeTrim(K,face,f,nearest,rnd,base)
 const plate=b.type===2
 if(L<2.75||nearest>212)return
 const col=[0x655c4f,0xb8ab97,0x625951,0x7c776e][seed%4]
 const deck=base+min(3.38,max(2.72,(top-base)/(Math.max(b.levels,2))+.01))
 if(deck>top-.09)return
 const ec=0xb1a491
 const scale=.47
 if(!blank){
  front(0,deck+.055,scale*.41,L+.19,.184,scale*1.8,ec)
  front(0,deck+.176,scale*.54,L+.25,.087,scale*1.51,tint(ec,1.11))
 }
 if(plate){
  front(0,top-.090,.10,L+.27,.198,.34,0xd7cbb0)
  front(0,top-.351,.055,L+.1,.118,.18,0xb2a68e)
  if(b.levels>=3)for(let j=2;j<b.levels;j++)front(0,bot+j*(top-bot)/b.levels,.06,L+.1,.162,.184,0xd8ccba)
 }
 if(nearest>135)return
 const shops=clamp(Math.round(L/5.02),1,11),span=L/shops
 if(blank&&L<4.4)return
 const high=deck-base,stone=0xa59d90
 for(let i=0;i<shops;i++){
  const x=(i+.5)*span-L/2,u=span*.5,width=span*.86,idx=16+Math.floor(rnd(i+106)*16)
  const wall=world(x,0,.04),h0=base
  const palette=[0x355b64,0x754330,0x796a55,0x6e4e4c][(seed+i)%4]
  front(x,base+high*.425,.048,span-.13,high*.878,.113,0x344b51,'glaze')
  if(nearest<112)showInside(K,f,x,base+high*.452,.112,span-.243,high*.768,idx,seed+i)
  front(x,base+.18,.132,span,.32,.28,stone)
  front(x,base+.055,.415,span-.068,.12,.75,0xb4a996)
  front(x,base+high*.824,.135,span-.085,.153,.182,col)
  for(const edge of [-1,1])front(x+edge*(u-.114),base+high*.49,.139,.205,high,.30,ec)
  if(nearest<90){
   const cols=4
   for(let j=1;j<cols;j++)front(x+(j/cols-.5)*(span-.24),base+high*.436,.127,.052,high*.82,.109,col)
   if(rnd(i+8)>.47&&top>deck+.9){
    const c=[0x916150,0x455d4e,0x7a4033,0x4f6676][(seed+i)%4]
    // Hinge under the shop fascia. The shallow lip used to hide most of
    // the lettering when viewed by a pedestrian on the opposite side.
    const end=.858+rnd(76+i)*.375,drop=.117+rnd(38+i)*.106
    const ledge=deck-.829
    front(x,ledge-.031,end*.25,span-.18,.073,end*.5,c)
    front(x,ledge-.089,end*.745,span-.18,.073,end*.53,c)
    front(x,ledge-.093-drop*.5,end,span-.17,drop,.059,tint(c,.845))
    if(nearest<34)for(let k of [-1,1])bar([x+k*(u-.251),ledge-.403,.151],[x+k*(u-.251),ledge-.117,end*.89],.016,0x60615d,'steel')
   }
  }
  let sw=Math.min(width,4.4),sh=Math.min(.80,sw*.26)
  let h=deck-.34
  front(x,h,.23,sw+.134,sh+.128,.205,palette)
  signs.add(f,x,h,.345,sw,sh,idx,id)

 }
}
function streetProps(env) {
 const {city}=env,phone=env.portable
 const roads=env.roads.filter(t=>['倒扒狮步行街','人民路步行街','钱牌楼街','大二郎巷','沿江东路','沿江中路','沿江西路','任家坡街','建设路','大南门街','龙山路','孝肃路','墨子巷','国货街','四牌楼街','宜城路','吴越街','棋盘山路'].includes(t[1]))
 const rmax=phone?250:381,twice=phone?9500:17400
 let cached='',root,lastT=-2000
 function update(force=false){
  const c=env.camera.position,now=performance.now()
  if(!force&&now-lastT<138)return
  const cap=phone?565:710,high=c.y>cap
  const span=c.y<78?33:82
  const key=high?'0':[Math.floor(c.x/span),Math.floor(c.z/span),round(c.y/65),city.drawn,city.fetched].join(':')
  if(!force&&key===cached)return
  cached=key;lastT=now
  if(high){release(root);root=null;return}
  const kit=new Kit(env,'屋檐、阳台和沿街店面'),signs=new Signs(env)
  if(hypot(c.x+2696,c.z-2234)<120){
   // Vines at the outer edge of the north arch, also visible in the back view.
   marketBowers(kit,c,[[1,-2695.484,34.304,2234.232,3.20878,1.612,3.013,.202,0],
    [1,-2695.978,34.965,2234.398,3.20878,.79,2.911,.22,0],
    [1,-2695.871,34.172,2234.016,3.20878,1.072,3.025,.218,0],
    [1,-2696.333,33.921,2233.727,3.20878,.55,2.629,.17,0]])
  }
  const collected=[],seen=new Set()
  for(const t of city.current||[]){
   if(t.edge>cap||Math.abs(t.x-c.x)>1020||Math.abs(t.z-c.z)>1020)continue
   if(t.model.geometry.userData.foliage)marketBowers(kit,c,t.model.geometry.userData.foliage)
   for(const [x,y,z,a,w,n,id,h=.493,tall=0] of t.model.geometry.userData.trades||[]){
    if(hypot(c.x-x,c.y-y,c.z-z)>135)continue
    signs[tall?'vertical':'add'](frontFrame(kit,x,z,a),0,y,.011,w,h,n,id)
   }
   for(const f of faces(t,env)){
    const ca=cos(f.angle),sa=sin(f.angle),dx=c.x-f.x,dz=c.z-f.z
    const lateral=clamp(dx*ca+dz*sa,-f.L*.5,f.L*.5)
    const dist=hypot(dx-ca*lateral,dz-sa*lateral,max(0,c.y-f.top))+.048*abs(lateral)
    if(dist<rmax+min(f.L/2,67))collected.push([dist,f])
   }
  }
  collected.sort((a,b)=>a[0]-b[0])
  for(const [dist,F] of collected){
   if(kit.count>twice)break
   const {b,x,z,L,angle,id,top,eave}=F
   kit.id=id
   const frame=frontFrame(kit,x,z,angle),rnd=k=>rand(id*6689+k*11+Math.round(x*5))
   attachRoof(kit,F,frame,dist,rnd)
   if(!seen.has(id)){
    if(!eave)solar(kit,b,dist)
    seen.add(id)
   }
   if(dist>270||(b.street&2))continue
   const frontFacing=(c.x-x)*-frame.si+(c.z-z)*frame.co
   if(frontFacing<-9||L<2)continue
   if(b.street&56){
    cornerShop(kit,signs,F,frame,dist,env.grid.height(x,z)+.145)
    continue
   }
   let isShop=false
   if((b.type===1||b.type===2||b.type===5||b.type===0||b.type===3&&L>5.3)&&dist<214){
    const check=frame.world(0,0,2.4)
    isShop=roads.some(t=>{
     const L=roadDistance(check[0],check[2],t[7])
     if(L>t[3]*.5+(t[1]==='人民路步行街'?7.71:5.9))return false
     return L<roadDistance(x,z,t[7])-.78
    })
    if(isShop)shop(kit,signs,F,frame,dist,rnd,env.grid.height(x,z)+.14,env.grid.height)
   }
   if(b.type===3||b.type===4||b.type===0)apartments(kit,F,frame,dist,rnd,isShop)
   if(b.type===6&&dist<235&&L>9){
    const {front}=frame
    for(let j=-L*.5;j<L*.5;j+=6.4)front(j,(F.top+F.bot)*.5,.052,.174,F.top-F.bot,.18,0x9caaad)
    front(0,F.top-.129,.19,L+.34,.29,.56,0x778996)
    if(L>14){
     front(0,b.y+2.14,.115,4.57,4.29,.241,0x6d838d)
     front(0,b.y+4.5,1.21,5.58,.19,2.65,0x617985)
    }
   }
  }
  const next=kit.close({buildingDetails:true})
  signs.finish(next)
  release(root);env.scene.add(next);env.streetDetails=root=next
 }
 env.updateDetails=update;return update
}
export {streetProps}
