import {rand,clamp} from './geo.js'
import {tint} from './kit.js'
const {min,max,floor,abs,sin,cos,round}=Math
const appliance=0xd1cdc1
const rails=[0x898887,0xb5b3aa,0xaaa89f,0x645b50,0x908e84]
const tiles=[0xa59988,0x877969,0x777a74,0x895948,0x979388,0x9f826b,0x787974]
const shade=[0x4e7775,0x92836b,0x8d4c3c,0x546e80,0x7f7169]
// Sash and sill coordinates use exactly the same headings and bay dimensions as
// the facade shader. A small number of balconies have been enclosed independently.
function security(K,f,x,y,z,w,h,seed,high,detail){
 const {front,world}=f
 const c=rails[seed%rails.length]
 const glass=(seed%4===0||high)&&seed%7!==0
 if(glass){
  const [X,Y,Z]=world(x,y,z-.054)
  K.add('screen',X,Y,Z,w,h,.025,tint(0x65777b,.7+.09*(seed%6)),Math.atan2(f.si,f.co),'glaze')
 }
 const n=glass?4:clamp(round(w/.165),8,17)
 const frame=high?0x4c4d4b:c
 for(const e of [-1,1]){
  front(x,y+e*h*.486,z,w+.061,.055,.061,frame,'steel')
  front(x+e*w*.49,y,z,.054,h,.047,frame,'steel')
 }
 if(detail){
  front(x,y+h*(glass?.231:.064),z,w,.032,.046,frame,'steel')
  if(!glass)front(x,y-h*.264,z,w,.023,.039,c,'steel')
  for(let j=1;j<n;j++)front(x+(j/n-.5)*w,y,z,glass?.039:.016,h,.025,frame,'steel')
 }
}
function casement(K,f,x,cy,w,h,seed,frame,precise,old){
 const {front}=f
 const width=w+.135,depth=.069
 front(x,cy-h*.5-.079,.069,width+.26,.12,.248,tint(frame,.81))
 if(!precise)return
 const c=tint(frame,.928)
 front(x,cy+h*.5+.058,.036,width+.11,.125,.165,frame)
 for(const e of [-1,1]){
  front(x+e*(w/2+.041),cy,.029,.077,h+.129,.128,c)
  if(old&&seed%4===1)front(x+e*(w/2-.026),cy,.071,.035,h+.039,.092,0x595d57,'steel')
 }
 if(old&&seed%3===2)front(x,cy+h*.5+.233,.155,width+.197,.06,.414,shade[seed%5])
}
function conditioner(K,f,x,y,c,seed,fine){
 const {front,world,bar}=f
 const col=seed%4===3?0xc0b7a5:appliance
 front(x,y,.29,.823,.51,.357,col)
 front(x,y+.264,.283,.86,.027,.397,0xb0a992)
 front(x+.267,y+.06,.476,.114,.047,.017,seed%5===3?0x733c34:0x3e666a)
 if(!fine){front(x-.113,y,.478,.425,.397,.016,0x7c807e);return}
 const [X,Y,Z]=world(x-.104,y,.485)
 K.add('disc',X,Y,Z,.413,.413,.031,0x5e6362,Math.atan2(f.si,f.co),'fan')
 for(let s of [-1,1]){
  front(x+s*.301,y-.287,.264,.041,.043,.504,0x74685f,'steel')
  bar([x+s*.306,y-.55,.04],[x+s*.306,y-.294,.4],.019,0x74685f,'steel','box')
 }
 const sign=seed&1?1:-1
 bar([x+sign*.379,y+.101,.19],[x+sign*.519,y+.16,.128],.027,c)
 bar([x+sign*.519,y+.16,.128],[x+sign*.561,y+.488,.032],.028,c)
}
function drain(K,f,x,b,t,frame,c,close){
 const {bar,front}=f
 bar([x,b+.24,.092],[x,t-.16,.092],.068,frame)
 bar([x,t-.16,.092],[x,t+.038,-.022],.07,frame)
 if(close)for(let y=b+.46;y<t-.17;y+=2.23)front(x,y,.092,.164,.064,.167,c,'steel')
}
function entry(K,f,x,y,lo,trim,c,seed,close){
 const {front,bar}=f
 const finish=seed%3===1?0x57594c:0x393e40
 // Door recess, clear lintel, single step, nameplate and letter box.
 front(x,y+1.169,.111,1.893,2.428,.22,0x49443c)
 front(x,y+1.124,.224,1.52,2.059,.064,finish,'glaze')
 front(x,y+.126,.489,2.33,.235,1.131,tint(trim,.68))
 front(x,y+.294,.347,2.026,.093,.762,tint(trim,.87))
 front(x,y+2.543,.752,2.55,.19,1.63,trim)
 for(const e of [-1,1])front(x+e*.921,y+1.27,.242,.213,2.468,.524,c)
 front(x,y+1.259,.27,.051,2.217,.039,tint(trim,.888),'steel')
 if(close){
  front(x,y+2.365,.755,.485,.091,.237,0xffe0b4,'warm')
  front(x+1.31,y+1.76,.089,.372,.266,.115,0x34576c)
  front(x+1.31,y+1.77,.155,.265,.06,.018,0xe1ddc6)
  for(let t of [-.16,.16])front(x+t,y+1.32,.328,.03,.398,.05,0xa4977b,'steel')
  for(let j=0;j<6;j++)front(x-.649+(j%3)*.652,y+.79+floor(j/3)*.669,.263,.566,.58,.043,tint(finish,.813))
  for(let j=0;j<7;j++)front(x+(j-3)*.218,y+2.248,.271,.026,.296,.074,0x232727)
  for(const e of [-1,1])bar([x+e*.978,y+2.55,1.295],[x+e*.978,y+2.82,.079],.024,0x575957,'steel')
 }
}
export function apartments(K,F,f,dist,rnd,shop){
 const {L,top,bot,bays,b,seed,tone,blank}=F,{front,world,bar}=f
 const floors=max(1,b.levels),dh=(top-bot)/floors,step=L/bays
 if(L<3.12||bays<1||step<1.72||dh<1.93||blank)return
 const modern=b.type===4,old=b.type===0,trim=tint(b.wall,.948),rail=rails[seed%5],clad=tiles[seed%7],dark=tint(clad,.648)
 const near=dist<100,close=dist<48,exact=dist<32,medium=dist<159
 const interval=modern?4:3,thick=modern?.91:.848
 const width=step*(old?.492+.05*(seed%3):.582+.05*(seed%3)),h=dh*(old?.47:.504)
 const first=shop?1:0,level=old?.535:.547
 const vertical=top-bot
 const entryCol=clamp(Math.floor(bays*(.35+(seed%3)*.147)),0,bays-1)
 const hasDoor=!shop&&L>5.5&&(F.L>=.59*b.w||F.L>=.62*b.d)
 const stripEnds=!old&&seed%3!==1
 if(!shop){
  const low=old?.365:.498
  front(0,bot+low*.5,.022,L,low,.076,tint(clad,.8))
  front(0,bot+low+.029,.043,L+.054,.064,.116,tint(trim,.895))
 }
 if(stripEnds&&medium){
  for(const side of [-1,1])front(side*(L*.5-.074),bot+vertical*.5,.038,.153,vertical,.113,clad)
 }
 if(near){
  drain(K,f,-L/2+.234,bot,top,seed%4===2?0xa9acaa:0xe1daca,rail,close)
  if(L>24)drain(K,f,L*.5-.31,bot,top,0xaca9a0,rail,close)
 }
 if(!old&&seed%2&&medium)for(let k=1;k<floors;k++){
  front(0,bot+dh*k+.048,.046,L+.034,.137,.148,clad)
 }
 for(let j=0;j<bays;j++){
  const x=(j+.5)*step-L*.5,isEntry=hasDoor&&j===entryCol
  const cage=!old&&(j+seed%interval)%interval===0&&step>2.4
  if(modern&&(j%4===0||j===bays-1)){
   front(x+(j===bays-1?.46:-.46)*step,(top+bot)*.5,.109,.247,top-bot,.346,clad)
  }
  if(isEntry&&near)entry(K,f,x,b.y,b,trim,clad,seed,close)
  for(let k=first;k<floors;k++){
   if(!k&&isEntry)continue
   const floorY=bot+dh*k,cy=floorY+dh*level,p=seed*273+j*53+k*131+17,v=rand(p)
   if(cage&&dist<212&&k>0){
    const wd=step*.899,deck=floorY+.036
    const glassed=modern?v>.3:v>.555
    const lip=modern?.998:.889
    const fill=glassed?0x738587:seed%3===2?0x9a9c99:trim
    front(x,deck,.39,wd,.152,thick+.118,tint(trim,.924))
    front(x,deck+.088+lip*.5,thick-.045,wd-.09,lip,.094,fill,glassed?'glaze':'stone')
    front(x,deck+.105+lip,thick-.029,wd+.086,.067,.147,glassed?dark:clad)
    if(medium){
     for(let side of [-1,1])front(x+side*(wd*.5-.046),deck+lip*.557,thick*.48,.092,lip,thick,tint(fill,.918))
     if(!glassed&&near)front(x,deck+.242,thick+.009,wd-.056,.123,.049,tint(clad,1.146))
     if(glassed||k===1||(!modern&&v<.28)){
      const ct=dh-lip-.223,base=deck+lip+.147
      if(near){
       security(K,f,x,base+ct*.5,thick-.073,wd-.083,ct,p,glassed,close)
       for(const side of [-1,1])front(x+side*wd*.475,base+ct*.5,.418,.067,ct,.855,clad,'steel')
      }else if(glassed)front(x,base+ct*.5,thick-.081,wd-.096,ct,.033,0x6e8082,'glaze')
     }else if(close&&v<.415){
      bar([x-wd*.428,cy+.383,.633],[x+wd*.428,cy+.383,.633],.019,rail,'steel')
      const cloth=[0xc99884,0xc5c0a8,0x728da6,0xddd8c8,0x77827b]
      for(let u=0;u<2;u++){
       const jx=x+.486*u-.33
       front(jx,cy+.12,.637,.418,.539,.038,cloth[(p+u)%cloth.length])
       front(jx,cy+.032,.651,.38,.037,.021,tint(cloth[(p+u)%cloth.length],.763))
      }
     }
    }
   }else if(medium){
    if(near)casement(K,f,x,cy,width,h,p,trim,close,old)
    const hasBars=!modern&&(k<2?v<.75:v<.258)&&dist<(old?42:34)
    if(hasBars&&K.count<10900){
     const frontZ=v<.23?.295:.173
     security(K,f,x,cy,frontZ,width+.134,h+.111,p,false,exact)
     for(let side of [-1,1])front(x,cy+side*(h+.1)*.5,frontZ*.5,width+.168,.044,frontZ+.05,rail,'steel')
    }
    if(k&&((k*13+seed+3*j)%5===0||v>.902)){
     const mx=x+(j%2?1:-1)*step*.295
     conditioner(K,f,mx,cy-dh*.381,rail,p,close&&K.count<14200)
    }
   }
  }
 }
}
