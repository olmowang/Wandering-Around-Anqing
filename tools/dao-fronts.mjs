// Ordinary house front replacements within existing WGS84 footprints.
// Storefront order is an estimate based on pedestrian photographs and
// video frames. Do not interpret these as a POI layer.
import {Frame,PI,sin,cos,H,rand,tint,mix,round,ceil,max,min,quadUV} from './architecture.mjs'
const wood=0x573a30,brown=0x462e25,ash=0x494348,slate=0x4d4b48
const granite=0x908982,plinth=0x9a958a,jade=0x325550
function sill(f,w,y,d,n,c=granite){
 for(let j=0;j<n;j++){
  const z=d+(n-1-j)*.249,rise=y/n
  f.box(0,(j+.5)*rise-.209,z*.5-.038,w,rise+.418,z+.079,tint(c,1-.073*(n-j)),0,1,false,tint(c,1.174))
  f.box(0,(j+1)*rise-.032,z+.013,w+.01,.064,.066,tint(c,1.219))
  if(w>3)for(let q=1;q<3;q++)f.box(w*(q/3-.5),(j+1)*rise-.068,z+.049,.024,.092,.026,tint(c,.612))
 }
}
function trade(f,n,x,y,z,w,h=.493,vertical=false){
 ;(f.m.trades??=[]).push([...f.P(x,y,z).map(v=>+v.toFixed(3)),+f.a.toFixed(5),+w.toFixed(2),n,f.m.id,h,vertical?1:0])
}
function tablet(f,x,y,z,id,shade=wood,w=2.71){
 f.box(x,y,z,w+.088,.612,.146,shade)
 f.box(x,y-.329,z,w+.185,.056,.21,tint(shade,1.141))
 trade(f,id,x,y,z+.091,w)
}
function projecting(f,u,h,n,c=0x48302b){
 f.box(u,h+.736,.511,.052,.064,1.047,c)
 f.box(u,h+.668,.646,.086,.125,.641,c)
 f.box(u,h,.638,.097,1.255,.581,c)
 f.box(u,h-.654,.638,.117,.065,.652,c)
 for(let side of [-1,1])trade(f.at(u+side*.067,0,.638,-PI*.5*side),n,0,h,0,.512,1.172,true)
}
function lattice(f,w,b,t,z,n,c,g,solid=false,ornate=false){
 const step=w/n,cap=t-.447,u=(t+b)*.5
 f.box(0,u,z-.101,w,t-b,.152,tint(c,.74))
 for(let k=0;k<n;k++){
  let x=step*(k+.5)-w/2
  f.panel(x,u,z,step-.038,t-b-.047,tint(g,.869+.262*rand(k*103+n*71)),5)
  if(solid){
   f.box(x,b+.343,z+.023,step-.021,.732,.069,c)
   f.box(x,b+.372,z+.069,step-.148,.471,.047,tint(c,.769))
  }
  if(ornate){
   for(let j of [-1,1]){
    f.box(x+j*step*.178,u,z+.041,.034,t-b-.076,.045,c)
    f.box(x+j*step*.285,t-.222,z+.04,.038,.317,.067,c)
   }
  }
 }
 for(let i=0;i<=n;i++)f.box((i/n-.5)*w,u,z+.031,i%2?.053:.087,t-b,.119,c)
 for(let s of [b+.041,t-.041,cap])f.box(0,s,z+.033,w,.082,.133,c)
 if(solid)f.box(0,b+.738,z+.077,w,.071,.108,tint(c,1.136))
 if(ornate){
  f.box(0,t-.267,z+.057,w,.041,.08,c)
  f.box(0,b+(solid?.971:.264),z+.057,w,.055,.08,c)
 }
}
function tallDoor(f,w,b,t,z,c,g,wooden=true){
 const cap=wooden?b+.713:b+.251
 lattice(f,w,b,t,z,4,c,g,wooden,wooden)
 for(let side of [-1,1]){
  let x=.13*side,y=cap+(wooden?.343:.889)
  f.pole(x,z+.177,y-.197,y+.197,.025,0xb29264,5)
  for(let s of [-1,1])f.box(x,y+s*.169,z+.124,.043,.044,.142,0xa18353)
 }
}
function roofLine(f,w,h,light=false){
 // Real overhang, return and soffit. Roof barrel pattern fades with distance.
 const z=light?.414:.642
 f.box(0,h-.126,z*.447,w+.079,.207,z+.17,light?0x9a9184:brown)
 f.box(0,h-.052,z+.079,w+.081,.125,.131,light?0x726c68:ash)
 f.box(0,h+.044,z+.075,w+.167,.071,.19,0x69696a)
 const p=[[w/2+.056,h+.046,z+.179],[w/2+.056,h+.296,-.268],[-w/2-.056,h+.296,-.268],[-w/2-.056,h+.046,z+.179]]
 f.face([p[3],p[0],p[1],p[2]],0x535359,3,quadUV(w+.112,z+.47))
 for(let t=.172;t<w;t+=light?.802:.409){
  const x=t-w/2
  f.box(x,h-.234,z*.498,.093,.098,z-.015,brown)
  if(!light&&t>.214&&t<w-.193)f.bar([x,h-.479,.016],[x,h-.217,z-.073],.082,.082,0x624336)
 }
}
function upper(f,w,top,z,kind,n=3){
 let bot=kind===3?3.861:3.436
 let short=top<5.594,lo=bot+(short?.303:.467),hi=top-.355
 if(hi-lo<.61)return
 const sw=w/n,c=[brown,0x482d26,0x5d4844,0x484037,0x523831][kind]
 for(let k=0;k<n;k++){
  const u=w*((k+.5)/n-.5),q=sw*(kind===0?.434:kind===1?.935:kind===2?.574:kind===3?.71:.851)
  const a=f.at(u,0,z)
  if(kind===0&&k===n-1)continue
  const lintel=k===1&&kind===2?hi-.205:hi
  a.box(0,lintel+.026,.095,q+.198,.102,.281,c)
  a.box(0,lo-.069,.141,q+.27,.113,.297,tint(c,1.357))
  lattice(a,q,lo,lintel,.095,kind===0?2:kind===1?6:4,c,0x394a48,false,kind===1||kind===4)
  if(kind===4){
   a.box(0,lo-.044,.268,q+.265,.132,.583,wood)
   a.box(0,lo+.395,.522,q+.135,.079,.088,brown)
   for(let j=0;j<=11;j++)a.box((j/11-.5)*(q+.052),lo+.195,.521,.044,.403,.056,wood)
  }
 }
}
function pipe(f,x,top,col=0xb0aaa5,z=.127){
 f.pole(x,z,-.017,top,.048,col,7)
 for(let h=.085;h<top;h+=1.6)f.pole(x,z,h,h+.086,.067,tint(col,.721),6)
 f.beam([x,top-.04,z],[x,top+.087,.416],.046,col,6)
}
function pier(f,u,y,h,d,w,c){
 f.box(u,(h+y)*.5,d*.5,w,h-y,d,c)
 f.box(u,y+.302,d*.53,w+.07,.619,d+.047,tint(granite,.851))
 f.box(u,h-.083,d*.5,w+.081,.187,d+.091,tint(c,.812))
}
function setLamp(f,u,y,z){
 f.box(u,y+.316,z*.5,.066,.053,z+.199,brown)
 f.pole(u,z,y+.164,y+.327,.02,brown,5)
 f.lathe(u,z,[[y-.172,.086],[y-.113,.101,0xffdeb1,7],[y+.114,.141],[y+.146,.153],[y+.237,.016]],0x3a3331,6,1,true)
 for(let i=0;i<6;i++){
  let a=i*PI/3
  f.beam([u+.102*sin(a),y-.115,z+.102*cos(a)],[u+.143*sin(a),y+.132,z+.143*cos(a)],.013,0x4c3d34,4)
 }
}
function redCorner(f,w,lo,top){
 const sign=3.474,mid=3.019,C=0x985245,vermilion=0x642922
 const u=w/2
 const begin=f.m.data.length
 // Left jamb shares the deep grey folding casement. The brick return
 // encloses a low green-painted display window on the other side.
 f.box(0,mid*.5,.002,w-.086,mid,.331,C,0,10)
 f.box(0,mid+.047,.37,w+.074,.214,.847,vermilion)
 f.box(0,mid-.082,.393,w-.001,.059,.926,0x782d2d)
 f.box(0,mid-.201,.217,w-.08,.219,.578,0x704035)
 f.box(-u+.101,1.471,.423,.193,3.172,.864,0x786f64)
 f.box(u-.048,1.471,.393,.082,3.158,.814,C,0,10)
 // The additional oblique night photo shows a recessed centre door,
 // a green window on either side and an exposed return at right.
 const doorWidth=1.644,inner=doorWidth*.5
 sill(f,w-.136,lo,1.053,1,0xb6b5b1)
 f.box(0,1.492,.019,doorWidth+.029,2.62,.266,0x372626)
 tallDoor(f,doorWidth-.068,lo+.024,2.846,.181,0x543229,0x4a5051,false)
 for(let side of [-1,1]){
  const span=u-.077-inner
  const wing=f.at(side*(inner+span*.5),0,0)
  const q=span-.473
  wing.box(0,.403,.421,span,.71,.843,C,0,10)
  wing.box(0,2.594,.421,span,.783,.843,C,0,10)
  for(let k of [-1,1])wing.box(k*(span*.5-.129),1.471,.421,.262,1.533,.843,C,0,10)
  wing.box(0,.782,.679,q+.165,.106,.408,0x884536)
  wing.box(0,2.261,.644,q+.141,.167,.49,0x753c31)
  lattice(wing,q,.815,2.212,.671,3,jade,0x4d615d,false,false)
  for(let t of [1.117,1.445])wing.box(0,t,.731,q,.046,.164,tint(jade,1.217))
  const jamb=wing.at(-span*.5*side,0,.511,side*PI*.5)
  jamb.box(0,1.465,.024,.462,1.548,.048,0x7d634c)
  jamb.box(0,1.465,.058,.396,1.421,.044,0x483e35,0,5)
  for(let j=0;j<4;j++)jamb.box(0,.761+j*.452,.119,.428,.044,.121,0x806341)
 }
 f.box(0,sign,.443,w-.024,.829,.983,0x743731)
 f.box(0,sign,.942,w-.147,.729,.049,0x9c402f)
 for(let dx of [-1,1])f.box(dx*(u-.081),sign,.979,.079,.811,.091,0xc29662)
 for(let dy of [-1,1]){
  f.box(0,sign+dy*.362,.962,w-.072,.068,.085,0x784526)
  for(let i=0;i<29;i++){
   let u=w*(i/29-.48)
   f.beam([u,sign+dy*.315,.982],[u,sign+dy*.315,1.044],.038,0xffebbc,6,7,.029,true)
  }
 }
 for(let dx of [-1,1])for(let j=-2;j<=2;j++){
  const u=(w*.5-.115)*dx
  f.beam([u,sign+j*.115,.991],[u,sign+j*.115,1.037],.034,0xffefce,6,7,.028,true)
 }

 for(let i=0;i<6;i++)f.box(-u+.018+i*.039,1.606,.901,.024,3.313,.097,i%2?0x797b76:0xb5b1a9)
 setLamp(f,-u+.535,2.493,.993)
 // Height ratio obtained from the vanishing point of the stone edge bands.
 const level=y=>lo+f.y+(y-f.y-lo)*.866
 for(let i=begin+1;i<f.m.data.length;i+=11)f.m.data[i]=level(f.m.data[i])

 upper(f,w,top,.015,3,2)
}

function shop(f,w,h,form,shade,serial){
 const pale=form===0||form===3||form===5,modern=form===2||form===5
 const dark=form===4||form===1,sillH=form===0?.127:form===1?.294:form===3?.221:form===2?.153:form===4?.275:.11
 const thick=modern?.173:pale?.386:.256,returnD=modern?.218:pale?.415:.32
 const c=modern?0x5a564e:form===0?0x4b3934:form===3?0x5d3a34:form===4?jade:wood
 const pierColor=pale?shade:dark?c:0x82766b,lintel=form===0?2.585:form===1?2.729:form===5?2.82:2.649
 const bottom=H(...f.xz(0,.311))+.111-f.y
 const u=w/2,L=w-2*thick
 sill(f.at(0,bottom,0),w-.079,sillH,returnD+.135,sillH>.212?2:1,form===1?0x93715c:plinth)
 for(let s of [-1,1])pier(f,s*(u-.5*thick),bottom-.125,3.291,returnD,thick,pierColor)
 const b=bottom+sillH+.031
 f.box(0,lintel-.017,returnD*.488,L+.062,.116,returnD+.089,tint(pierColor,.862))
 if(!dark){
  const door=modern?1.742:1.611,full=L-.059,mirror=form===0||serial%2?1:-1
  const X=(full-door)*.5*mirror
  const doorWidth=door-.02
  tallDoor(f.at(X,0,0),doorWidth,b,lintel-.079,.105,c,modern?0x425254:0x3d3b38,!modern)
  const window=f.at(-mirror*door*.5,0,0)
  const winW=full-door
  if(winW>0){
   const low=modern?b+.141:b+.634
   window.box(0,(low+b)*.5,.138,winW,low-b,.304,pale?shade:0x6f5c54)
   lattice(window,winW,low+.022,lintel-.095,.086,modern?3:4,c,modern?0x617378:0x455752,false,!modern)
   window.box(0,low+.019,.179,winW+.084,.089,.398,0x82756b)
  }
 }else{
  tallDoor(f,L-.09,b,lintel-.067,.081,c,0x374340,true)
  for(let i=-1;i<=1;i++)f.box(i*L*.266,(b+lintel)*.5,.24,.096,lintel-b,.172,c)
 }
 if(pale&&!modern){
  f.box(0,2.973,.132,L,.75,.286,tint(shade,.973))
  f.box(0,lintel,.258,w-.037,.087,.479,0x746f67)
  if(serial===3)projecting(f,-u+.182,2.623,11)
  else if(serial!==0)tablet(f,0,2.967,.401,[10,9,3,6,4,9,2,7,15][serial%9],0x514239,min(2.61,w*.74))
 }else{
  f.box(0,2.974,.169,w-.078,.837,.345,modern?0x63564c:tint(c,1.07))
  tablet(f,0,3.017,.415,[16,1,3,11,9,17,6,20,8,0,7,12][serial%12],modern?0x444449:0x593528,min(3.38,w*.795))
 }
 if(serial===3||serial===1||serial===6)pipe(f,-u+.067,3.339,0x97918c,returnD+.073)
 if(serial===4||serial===7||serial===10)projecting(f,u-.157,2.744,[0,1,9,4][serial%4])
 if(serial===3||serial===4||serial===9)setLamp(f,u-.124,2.235,.705)
 if(dark){
  for(let side of [-1,1]){
   let v=f.at((u-.163)*side,0,0)
   v.pole(0,.376,b-.075,3.385,.123,0x763625,8)
   v.pole(0,.376,b-.114,b+.359,.15,granite,8)
   v.pole(0,.376,b+.326,b+.427,.167,tint(granite,1.19),8)
  }
 }
}
function sideEnd(f,w,top,front){
 const k=front?1:-1
 let t=f.at(k*(w*.5-.137),0,.146)
 t.box(0,top*.511,0,.274,top+.282,.419,front?0xe2dcd2:0xf4ece2)
 t.box(0,.197,.071,.281,.874,.41,0x8e867e)
 t.box(0,top+.247,0,.331,.158,.672,slate)
 t.box(0,top+.374,0,.348,.127,.634,0x616064)
 t.box(0,top+.46,0,.361,.064,.49,0x8c8681)
}
function greenMark(f,type,w,h,d){
 ;(f.m.foliage??=[]).push([type,...f.P(0,0,0).map(v=>+v.toFixed(3)),+f.a.toFixed(5),w,h,d,f.m.id])
}
function bowl(f,x,z,w,h,c,round=true){
 const b=H(...f.xz(x,z))+.103-f.y
 if(round){
  f.pole(x,z,b-.063,b+h-.061,w*.329,c,12,1,w*.461)
  f.pole(x,z,b+h-.067,b+h,w*.524,tint(c,1.09),12)
  f.pole(x,z,b+h,b+h+.023,w*.461,0x3a3322,12)
 }else{
  f.box(x,b+h/2-.046,z,w,h+.093,w*.923,c)
  f.box(x,b+h-.038,z,w+.052,.073,w*.923+.052,tint(c,1.12))
  f.box(x,b+h+.012,z,w-.06,.04,w*.923-.06,0x423f31)
 }
 greenMark(f.at(x,b+h,z),0,w,round?.489:.377,w*.911)
}
function fringe(f,x,lo,hi,z,w){
 f.box(x,hi-.075,z-.078,w+.024,.153,.188,0x514336)
 f.box(x,hi+.027,z-.068,w+.063,.073,.237,0x684c3c)
 greenMark(f.at(x,hi,z),1,w,+(hi-lo).toFixed(3),.246)
}
function planting(f,i,w){
 const u=w/2
 if(i===0){
  bowl(f,u-.071,1.038,.61,.391,0xaba9a3,false)
  fringe(f,u-.831,1.24,4.298,.997,1.837)
  fringe(f,u-3.369,2.43,4.211,.963,1.628)
  fringe(f,u-2.219,3.546,5.129,.369,3.93)
  for(let j of [1,3])f.bar([u-j,3.734,.067],[u-j,4.194,.937],.053,.059,0x533932)
 }else if(i===1){
  bowl(f,-u+1.066,.964,.607,.322,0x956950)
  bowl(f,-u+1.558,1.143,.487,.192,0x736151)
  bowl(f,.085,.878,.482,.26,0x785b41)
  fringe(f,-u+1.319,.294,3.968,.522,.626)
  fringe(f,-u+.889,1.717,4.082,.414,1.34)
 }else if(i===2){
  bowl(f,-u+.711,.774,.681,.402,0xa5957f,false)
  fringe(f,-u+.9,1.535,4.232,.433,1.345)
  bowl(f,u-.776,.994,.602,.643,0x436456)
 }else if(i===3){
  bowl(f,-u+.545,.854,.754,.493,0xb1aba2,false)
  bowl(f,u-.782,.721,.452,.359,0x766144)
  fringe(f,u-1.781,2.277,4.291,.592,1.516)
 }else{
  bowl(f,i===4?u-.577:-u+.636,.769,.699,.402,0x856549,false)
 }
}
export function westMarket(m,id,key,p,q,floorY,height){
 const names=['fr003','fr024','fr004','fr025','fr005','fr026'],i=names.indexOf(key)
 if(i<0)return false
 const d=i%2===0?1:-1
 if(d*(q[0]-p[0])<6.29||d*(q[1]-p[1])<3.12)return false
 const f=new Frame({mesh:m,lod:2}).edge(p,q),w=f.width
 const foot=H(...f.xz(0,.35))+.116
 f.y=foot
 const top=height-foot,shade=[0xebe2d9,0xe7e3db,0xf4eee2,0xe6e3de,0xe2ddd3,0xf1e8da][i]
 m.set(id,7,184+i)
 // No wall on the old window plane. Deep jambs meet an opaque inset return.
 f.box(0,(top+floorY-foot)*.5,-.127,w,top-floorY+foot,.232,shade)
 f.box(0,top-.089,.006,w,.178,.056,shade)
 const head=[3.84,3.382,3.518,3.218,3.33,3.363][i]
 roofLine(f,w,top,i===1||i===2)
 const laws=[[1,6],[0,3],[3,4],[5,3],[2,3],[5,1]]
 const n=[5.062,w*.46,w*.54,w*.459,w*.581,w*.553][i]
 for(let z=0;z<2;z++){
  const s=z?n:w-n
  const x=z?(w-n)*.5:-n*.5
  const a=f.at(x,0,0)
  if(i===0&&z===1){
   redCorner(a,s,.159,top)
   continue
  }
  shop(a,s,top,laws[i][z],shade,i*2+z)
  upper(a,s,top,.02,[[0,3],[2,0],[4,1],[2,0],[1,4],[2,1]][i][z],s>5.8?3:2)
  const cap=i===0?3.48:head
  if(i===1||i===3||i===5&&z===0){
   a.box(0,cap-.032,.139,s,.138,.409,shade)
   a.box(0,cap+.031,.164,s,.092,.462,slate)
  }else roofLine(a,s-.071,cap,i===2)
  if(i===1&&z===1){
   a.box(.233,2.543,.322,s*.78,.073,.316,0x5e534e)
   for(let j of [-1,1]){
    a.bar([.233+s*.346*j,2.543,.43],[.233+s*.346*j,2.719,.051],.052,.057,0x625953)
   }
   for(let j=0;j<4;j++){
    a.pole(s*.5-.209+j*.051,.579,-.139,4.936,.021,0x817c79,5)
    a.box(s*.5-.354,2.658+j*.228,.449,.136,.109,.132,0x6c6764)
   }
  }
 }
 planting(f,i,w)
 sideEnd(f,w,top,d<0)
 if(i>0)pipe(f,w*.5-.395,top+.005,i===1?0x696a6a:0xa49e9b,.54)
 return true
}
