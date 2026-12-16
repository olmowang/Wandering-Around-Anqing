import {Quaternion,Euler} from '../lib/three.js'
import {showInside} from './shop-window.js'
import {tint,potted,frontFrame} from './kit.js'
import {rand,clamp} from './geo.js'
const {floor,min,max,round,sin,cos,PI}=Math
// Local vocabulary seen along Daopashi. Shop function, precise doors and details
// that cannot be resolved in the source views are variations, not an inventory.
const woods=[0x432c24,0x6d3c28,0x493126,0x734632,0x392724,0x704339,0x4e372f]
const glazing=[0x4a3a2b,0x41585b,0x466268,0x40312b,0x635852,0x3d4946,0x445453]
const boards=[0x4d2921,0x62402d,0x834127,0x53372d,0x31564f,0x7e3325,0x453331]
const amber=0xf0b768
function light(K,p,size,choice,close=false){
 const [x,y,z]=p
 const col=[0xc33527,0xce3322,0xd13925,0xb52c25,0xea7942][choice%5]
 K.sphere(x,y,z,size,size*1.19,size,col,'lantern')
 for(const side of [-1,1])K.pole(x,y+size*side*.545,z,.19*size,size*.13,0xc09850)
 K.pole(x,y-.827*size,z,.039*size,.48*size,0xc62718,'lantern')
 if(close){
  for(let j=0;j<2;j++)K.pole(x,y+size*(j-.5)*.63,z,.43*size,.019,0xd59c50)
  K.pole(x,y-.921*size,z,.068*size,.214*size,amber,'lantern')
 }
}
function bloom(K,frame,seed,span,level,away,close){
 const {world}=frame,n=Math.floor(span/(close?.395:.601))
 for(let k=0;k<n;k++){
  const f=rand(seed*119+k),x=((k+.5)/n-.5)*span
  const [X,Y,Z]=world(x,level+f*.045,away-.07)
  const u=.14+f*.185
  K.add('crown',X,Y,Z,.544,u+.16,.394,f<.43?0x5d783f:0x476734,f)
  if(close){
   const [xx,,zz]=world(x,level,away+.06+f*.07)
   const h=f<.3?.16:.21+f*.39
   K.add('petals',xx,Y-h*.36,zz,.18,h,.24,[0xaa83b3,0xb990bd,0x9564a0,0x943936,0xc17895][(seed+k)%5],f)
  }
 }
}
function narrowBanner(K,f,signs,x,deck,index,id,col){
 const {world,front,co,si}=f
 front(x,deck-.19,.668,.058,.062,1.33,tint(col,.68),'steel')
 front(x,deck-1.01,.80,.049,1.34,.556,tint(col,1.11))
 front(x,deck-1.67,.797,.072,.047,.671,0x78552b)
 const [cx,,cz]=world(x,0,.814)
 const rot=Math.atan2(si,co)
 for(const side of [-1,1]){
  const s=frontFrame(K,cx,cz,rot+side*PI*.5)
  signs.vertical(s,0,deck-1.003,.033,.513,1.28,index,id)
 }
}
export function oldShop(K,signs,face,f,nearest,rnd,base,ground){
 const {b,L,top,id,seed,blank}=face,{front,bar,world}=f
 const form=seed%7,gray=form===1,wood=form===0||form===3,modern=form>=5,plaster=form===4||form===2
 if(L<2.72||nearest>180)return
 const close=nearest<48,detail=nearest<84
 const col=tint(woods[form],.91+.15*rnd(2)),granite=gray?0x8a877d:0xa39789
 const deck=base+min(3.46,max(2.76,(top-base)/(max(2,b.levels))+.112)),high=deck-base
 if(top<=deck+.24)return
 if(blank&&L>4.8&&modern){
  front(0,base+.42,.072,L-.07,.74,.143,granite)
  if(detail)for(const side of [-1,1])front(side*L*.439,base+(top-base)*.5,.073,.11,top-base,.135,0x766d5f)
  return
 }
 const color=gray?0x8c867b:modern?0xb6a793:col
 const floorH=top-deck
 // Fascia, rain channel, eave and short consoles. Variants are coupled on one facade.
 front(0,deck+.071,.28,L+.035,.19,.76,color)
 front(0,deck+.194,.36,L+.16,.094,.929,gray?0xa8a293:0x4a4746)
 if(detail){
  for(let t=.165;t<L-.14;t+=.71){
   front(t-L/2,deck-.096,.394,.112,.199,.792,tint(color,.84))
   if(close)bar([t-L/2,deck-.48,.14],[t-L/2,deck-.15,.63],.052,tint(color,.97),'stone','box')
  }
  if(!modern&&close)for(let t=.11;t<L-.11;t+=.227){
   bar([t-L/2,deck+.32,.1],[t-L/2,deck+.19,.866],.059,0x54514d)
  }
 }
 if(nearest>126)return
 if(wood&&floorH>1.6||gray){
  const ext=gray?.64:.902
  front(0,deck+.147,ext*.53,L-.096,.25,ext+.2,gray?0x948d80:tint(col,1.12))
  front(0,deck+.981,ext,L+.021,.11,.163,gray?0x9d9688:col)
  front(0,deck+.346,ext,L,.177,.157,gray?0x928e84:col)
  if(detail){
   let n=clamp(round(L/2.87),2,8)
   for(let j=0;j<=n;j++){
    const u=(j/n-.5)*(L-.219)
    front(u,deck+.665,ext,.134,1.064,.133,gray?0xb4a999:col)
    if(!gray)front(u,deck+floorH*.525,ext-.121,.166,floorH-.041,.17,col)
    if(j<n&&close){
     for(let a=1;a<12;a++)front(u+(L-.219)/n*a/12,deck+.651,ext,.035,.645,.044,gray?0x525855:col)
    }
   }
   if(form===3)bloom(K,f,seed,L*.929,deck+1.04,ext+.076,close)
   if(gray){
    for(const side of [-1,1]){
     const x=(L*.5-.205)*side
     front(x,base+high*.52,.25,.32,high,.47,0xaba89e)
     front(x,deck-.32,.271,.49,.205,.53,0xb7b1a0)
     front(x,base+.28,.25,.465,.44,.504,0x8a877e)
    }
    front(0,deck+.654,ext+.05,min(2.843,L*.5),.691,.21,0x827c70)
    front(0,deck+.691,ext+.16,min(2.623,L*.48),.537,.062,0xaaa493)
   }
  }
 }else if(modern&&detail&&floorH>1.3){
  const side=seed%2===0?1:-1,x=(L*.5-.814)*side
  for(const t of [-.36,.36])front(x+t,deck+.492,.438,.063,.103,.8,0x727574)
  front(x,deck+.84,.48,1.05,.652,.59,0xdbd8cd)
  front(x+.133,deck+.84,.785,.592,.496,.045,0x838581)
  if(close)for(let q=0;q<8;q++)front(x+.133,deck+.64+q*.057,.817,.6,.018,.026,0xc0beb2)
  front(x+.61*side,(base+top)/2,.113,.095,top-base,.102,0xada597)
 }else if(plaster&&detail){
  const cap=deck+floorH*.55
  const n=clamp(Math.round(L/2.69),2,7)
  for(let j=0;j<n;j++){
   const x=L*((j+.5)/n-.5)
   front(x,cap-floorH*.265,.203,L/n*.737,.117,.397,0x635649)
   if(form===4&&close){
    front(x,cap-floorH*.19,.188,L/n*.639,.245,.318,0x76513a)
    const [cx,,cz]=world(x,0,.244)
    bloom(K,frontFrame(K,cx,cz,face.angle),seed+j,L/n*.556,cap-floorH*.123,.044,true)
   }
  }
 }
 const shops=clamp(round(L/(modern?4.81:gray?5.8:4.22)),1,7),span=L/shops
 const sill=gray?.312:modern?.119:form===4?.4:.201
 const rowDatum=base,rowDepth=high
 const graded=ground&&face.x>-2515&&face.x< -2342&&face.z>2374&&face.z<2529&&Math.abs((face.z-2376.7)-.727*(face.x+2533.2))<27
 for(let i=0;i<shops;i++){
  const x=(i+.5)*span-L/2,u=span*.5,idx=floor(rnd(i+139)*16)
  // Sills stay horizontal, but each doorway meets the actual local grade.
  // The downhill end has a deeper riser and the uphill end partly beds in.
  const at=(dx,z)=>{const p=world(x+dx,0,z);return ground(p[0],p[2])+.124}
  const target=graded?at(0,.478):rowDatum
  const base=rowDatum+clamp(target-rowDatum,-.379,.379),high=graded?deck-base:rowDepth
  const bedding=graded?clamp(base-min(at(-u,.63),at(u,.63))+.011,.053,.36):0
  const open=plaster||modern||gray||rnd(i+71)<.26
  const frame=gray?0x78432d:open&&rnd(i+87)<.54?0x54352d:col
  const jamb=modern?0xd8cbb3:gray?0x969180:frame
  // Reinforced jambs surround recessed glazing or wood shutters.
  front(x,base+high*.426,.041,span-.1,high*.855,.12,glazing[form],'glaze')
  if(nearest<100)showInside(K,f,x,base+(high*.784+sill)*.5,.105,span-.224,high*.784-sill,idx,seed+i)
  front(x,base+sill*.53,.128,span-.037,sill,.236,granite)
  const nsteps=sill>.31?3:sill>.169?2:1
  for(let j=0;j<nsteps;j++){
   const y=(j+.53)*sill/nsteps
   const shim=j===0?bedding:0
   front(x,base+y-shim*.5,.172+(nsteps-j)*.121,span-.098,sill/nsteps+.013+shim,.13+(nsteps-j)*.245,gray?0x938c81:form===4?0xab8469:0x9b9488)
  }
  front(x,base+high*.77,.15,span-.092,.105,.18,jamb)
  for(const edge of [-1,1]){
   const xp=x+edge*(u-.095)
   front(xp,base+high*.51,.144,.186,high*1.016,.283,jamb)
   front(xp,base+.356,.151,.231,.56,.327,granite)
  }
  let divider=open?4:8
  const windowW=span-.294
  if(detail){
   for(let j=1;j<divider;j++){
    const xx=x+(j/divider-.5)*windowW
    front(xx,base+high*.436,.127,open?.051:.073,high*.774,.091,frame)
   }
   if(open&&close){
    const cap=base+high*.647
    front(x,cap,.154,span-.15,.068,.082,frame)
    for(const sign of [-1,1]){
     front(x+sign*.133,base+1.2,.249,.032,.503,.049,0xc1aa7b,'steel')
     for(const dy of [-.184,.184])front(x+sign*.133,base+1.2+dy,.196,.034,.036,.106,0xb6905c,'steel')
    }
   }
   if(!open){
    front(x,base+.746,.152,windowW,.726,.069,tint(col,1.034))
    for(const level of [.414,1.087,1.94])front(x,base+level,.193,windowW,.09,.054,tint(col,1.43))
    if(close)for(let j=0;j<divider;j++)front(x+((j+.5)/divider-.5)*windowW,base+.753,.194,windowW/divider-.086,.479,.035,tint(col,.746))
   }else{
    front(x,base+high*.788,.124,windowW,.321,.138,form===4?0xbb512d:0x60554b)
    if(close&&[1,2,4,8,9,10,12,13].includes(idx)&&rnd(i+3)<.54){
     const ex=x+u-.743
     front(ex,base+.62,.499,1.129,.751,.593,0x8b6648)
     front(ex,base+1.01,.503,1.216,.086,.619,0xc6a578)
     for(let q=0;q<4;q++){
      const [cx,cy,cz]=world(ex+(q-1.5)*.245,base+1.142,.544)
      K.sphere(cx,cy,cz,.196,.204,.187,[0xc77846,0xd1ae6e,0xb25938,0xc7955e][(q+seed)%4])
     }
    }
   }
  }
  const sw=min(span*(wood?.58:gray?.68:.85),wood?2.697:3.622),sh=min(wood?.522:.652,sw*.282)
  const signY=deck-.393
  if(gray&&i===0&&shops===1){
   signs.add(f,0,deck+.69,.842,min(2.302,L*.452),.448,idx,id)
  }else{
   const plate=oldPlate(x,signY,sw,sh,form,idx)
   front(...plate)
   signs.add(f,x,signY,.357,sw,sh,idx,id)
  }
  if(detail){
   const lampX=x-u+.261
   if((seed+i)%4!==2){
    const pair=wood||gray||form===4
    const start=pair&&floorH>2.31&&wood?top-.466:deck-.489
    const offset=wood?1.119:.831
    front(lampX,start+.285,offset*.519,.074,.08,offset+.11,col)
    for(let n=0;n<(pair?2:1);n++){
     const wp=world(lampX,start-.508*n,offset)
     light(K,wp,wood?.304:.331,seed%3,close)
     if(close)bar([lampX,start-.508*n+.172,offset],[lampX,start-.508*n+.339,offset],.013,0x3f3120)
    }
   }
   if(close&&rnd(i+106)>.668){
    const [px,,pz]=world(x+u-.35,0,.777+rnd(i+162)*.164)
    potted(K,px,graded?ground(px,pz)+.111:base+.024,pz,.73+rnd(i+186)*.882,seed+i)
   }
   if(rnd(i+57)>.751&&span>3.32)narrowBanner(K,f,signs,x+u-.372,deck,idx,id,boards[form])
  }
 }
}
function oldPlate(x,h,w,d,style,idx){
 return [x,h,.237,w+.133,d+.123,.213,tint(boards[style],.89+.21*((idx%4)/4))]
}
export function arcadeTrim(K,F,f,nearest,rnd,base){
 const {seed,b,bot,top,bays,L}=F,{front,bar}=f
 if(L<4.21||nearest>205||F.blank)return
 const height=top-base,dy=(top-bot)/b.levels,w=L/bays
 if(height<5.1||dy<2||w<2.17)return
 const form=seed%5,close=nearest<70
 const stone=form===3?0xd5c3ab:form===2?0xe4d6bb:0xd7c7b0
 const high=form===0||form===2
 if(!F.eave&&high){
  const n=clamp(Math.round(L/4.82),2,10)
  front(0,top+.199,.079,L+.02,.396,.353,stone)
  for(let j=0;j<=n;j++){
   const x=(j/n-.5)*(L-.149)
   front(x,top+.396,.095,.448,.68,.402,stone)
   front(x,top+.736,.114,.544,.143,.511,tint(stone,.86))
  }
  if(form===2&&L>7.66){
   front(0,top+.72,.056,3.24,.703,.298,stone)
   bar([-1.85,top+1.02,.14],[0,top+1.522,.14],.105,stone,'stone','box')
   bar([1.85,top+1.02,.14],[0,top+1.522,.14],.105,stone,'stone','box')
  }
 }
 if(nearest>130)return
 for(let j=0;j<=bays;j++){
  const x=L*(j/bays-.5)
  const thick=high?.275:.183
  if(high||j===0||j===bays||form===3)front(x,base+.51*height,.067,thick,height*.948,.209,stone)
  for(let k=1;k<b.levels;k++){
   const y=bot+(k+.129)*dy
   if(close&&high)front(x,y+dy*.707,.135,thick*1.66,.176,.27,tint(stone,.888))
   if(j<bays){
    const xx=x+w*.5
    front(xx,y-.056,.133,w*.806,.122,.286,tint(stone,.937))
    if(form===3||form===1)front(xx,bot+(k+.906)*dy,.097,w*.788,.11,.259,stone)
    if(close&&k===1&&form===4){
     front(xx,y+.018,.396,w*.816,.18,.792,stone)
     front(xx,y+.82,.712,w*.817,.065,.068,0x4b5253)
     for(let a=0;a<11;a++)front(xx+(a/10-.5)*w*.786,y+.414,.713,.043,.807,.049,0x4a5050)
    }
   }
  }
 }
}

// The three visible corner returns at Qianpailou. The camera looks west from
// Jianshe Lu. Keep the southern white end wall and the northern long dark transom.
export function cornerShop(K,signs,F,f,dist,base){
 const {L,b,id,top}=F,{front,world,bar}=f
 const westPost=b.street&32,white=b.street&8,brown=b.street&16
 const east=-f.si*.9292+f.co*.3695,south=f.si*.3695+f.co*.9292
 if(dist>184||L<2||east<.72&&south*(white?-1:1)<.77)return
 const short=westPost&&east>.71
 const profile=white&&east<.78
 const deck=base+min(3.46,(top-base)*.516)
 const grey=0xa19b8e,wood=brown?0x503323:0x694c37,detail=dist<66
 const span=L-.327,tier=max(1,round(span/3.353)),pitch=span/tier
 front(0,base+.226,.058,L-.004,.529,.167,grey)
 for(let j=0;j<tier;j++){
  const x=(j+.5)*pitch-span*.5
  if(!profile){
   const height=deck-base-.538
   front(x,base+height/2,.13,pitch-.168,height,.132,wood)
   for(let i=0;i<4;i++){
    let u=x+pitch*((i+.5)/4-.5)
    front(u,base+height*.547,.21,pitch*.25-.087,height*.81,.046,0x384444,'glaze')
    front(u,deck-.873,.241,pitch*.25-.079,.044,.038,wood)
   }
  }
  const y=white?deck+1.263:deck+(top-deck)*.537
  const width=pitch*(white?(profile?.959:.975):.919),h=white?1.358:top-deck-.834
  if(h>.26){
   const trim=white?0x93694c:brown?0x5a4e46:0x756652
   front(x,y,.077,width,h,.165,trim)
   front(x,y,.17,width-.123,h-.163,.061,brown?0x4b5051:0x3e3b37,'glaze')
   front(x,y-h*.5,.211,width+.068,.083,.313,white?0xd5cdb8:grey)
   const div=detail?(brown?9:12):5
   for(let k=1;k<div;k++){
    const u=x+width*(k/div-.5),knot=k%3===0
    front(u,y,.246,knot?.057:.03,h,.06,knot?0xbc9571:trim)
    if(detail&&k%3===1)for(let s of [-1,1]){
     if(white||!brown){
      bar([u,y+s*h*.366,.265],[u+width/div*.51,y+s*h*.174,.265],.016,0x946c4f)
      bar([u+width/div,y+s*h*.366,.265],[u+width/div*.51,y+s*h*.174,.265],.016,0x946c4f)
     }else bar([u,y+s*h*.28,.274],[u+width/div,y+s*h*.336,.274],.014,0x675344)
    }
   }
   for(let v of [-.369,.369])front(x,y+v*h,.267,width,.044,.047,trim)
   for(let s of [-1,1])front(x+s*width*.484,y,.258,.079,h+.047,.103,trim)
   if(brown)front(x,y-h*.5-.114,.16,pitch,.207,.332,0xd1bd9b)
  }
  if(white&&top>deck+3.129){
   const w=pitch*.425,H=top-1.277
   front(x,H,.068,w,1.367,.157,0x7f4e40)
   front(x,H,.158,w-.125,1.232,.042,0x413e39,'glaze')
   front(x,H+.667,.213,w+.249,.104,.354,0x5d5041)
   front(x,H-.68,.164,w+.075,.089,.238,0xb29e83)
   if(detail)for(let k=0;k<8;k++)front(x+(k-3.5)*(w-.053)/8,H,.196,.051,1.297,.077,0x876046)
  }
  if(j>0&&profile)front(x-pitch*.5,base+1.43,.119,.24,3.16,.285,0xd4c8b2)
 }
 if(white){
  front(0,deck+2.028,.245,L-.113,.092,.418,0xb4a58f)
  front(0,deck+.474,.167,L-.065,.093,.291,0xc5b8a5)
 }
 if(!profile){
  front(0,deck-.226,.216,L,.626,.503,white?0xb5a895:brown?0x927766:short?0x734630:0x806049)
  front(0,deck+.123,.268,L+.132,.089,.682,0x5b534d)
  if(detail)signs.add(f,0,deck-.233,.471,min(2.502,L*.513),.447,(white?5:short?2:7),id)
 }
 if(!white){
  front(0,top-.254,.297,L+.209,.242,.72,0x4b3931)
  front(0,top-.082,.27,L+.246,.16,.92,0x534f48)
  if(detail)for(let k=.2;k<L;k+=.407)front(k-L*.5,top-.382,.256,.118,.128,.689,0x7b543a)
 }else if(!profile){
  front(0,top-.057,.237,L+.303,.174,.733,0x655f56)
  if(detail)for(let k=.081;k<L;k+=.178)bar([k-L*.5,top+.19,.112],[k-L*.5,top-.065,.619],.062,0x545353)
 }
}


// Furnish the private house-front planting pockets with shared blade fans.
// Each vine hangs from its own ledge and gradually tapers towards the foot.
export function marketBowers(K,c,rows){
 const rotation=new Quaternion(),e=new Euler()
 for(let [i,[type,x,y,z,a,w,h,d,id]] of rows.entries()){
  const dist=Math.hypot(c.x-x,c.y-y,c.z-z)
  if(dist>106)continue
  K.id=id
  const frame=frontFrame(K,x,z,a)
  const next=(k,j)=>rand(id*283+i*209+k*47+j*151)
  if(type===0){
   const n=dist>49?2:6
   for(let j=0;j<n;j++){
    const q=j*2.399,a=.65+next(j,7)*.619
    const point=frame.world(w*.299*sin(q),y+h*.356,d*.306*cos(q))
    K.add('plant',...point,w*a,h*a,d*a,tint(j%3?0x49612a:0x65773a,.84+.447*next(j,8)),q)
   }
   continue
  }
  const near=dist<46,n=Math.ceil(w/(near?.189:.332))
  for(let j=0;j<n;j++){
   const l=h*(.132+.814*next(j,1)),N=Math.ceil(l/(near?.194:.36))
   const u=w*((j+.5)/n-.5)
   for(let k=0;k<N;k++){
    const sinuous=Math.sin(k*.91+j)*.049
    const lift=k*l/N
    const point=frame.world(u+sinuous,y-.041-lift,.065+.09*next(j,k+15))
    const thickness=(1-.642*k/N)*(near?.272:.41)
    const f=next(j,4)*.158
    const green=next(j,k+24)<.11?0x8e773d:j%3===1?0x606635:0x45552a
    rotation.setFromEuler(e.set(Math.PI+.19*Math.sin(k)*.85,3.67*k+j,.233*Math.cos(k+j)))
    K.add('crown',...point,thickness+f,.285+.381*f,d*.696+f,tint(green,.743+.522*next(j+7,k)),a,'leaf',rotation)
   }
  }
 }
}
