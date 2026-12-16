import {Frame,rand,mix,tint,Mesh,read} from './architecture.mjs'
import {out} from './geometry.mjs'
const ships=read('work/models.json').freight
const {abs,min,max,round}=Math
const white=0xdfdcd4,soot=0x263237,glass=0x273943,orange=0xe46a3c,windowTrim=0xb7b2a4
function bridge(f,lk,tug,steel,mid,main){
 const wide=tug?9.73:10.91
 const storeys=tug?2:3
 const h=2.622
 for(let i=0;i<storeys;i++){
  const pilot=i===storeys-1,y=i*h
  const w=pilot?wide+.072:wide-.44,d=pilot?5:8.91
  const p=f.at(pilot?1.1:0,y,0)
  p.block(0,0,d,w,0,h-.135,i===0&&tug?mid:white)
  p.box(0,h-.103,0,d+.723,.206,w+.761,pilot?main:steel)
  p.box(0,h-.213,0,d+.595,.113,w+.61,0x888b83)
  for(let s of [-1,1]){
   const n=pilot?4:6
   for(let k=0;k<n;k++){
    let x=d*((k+.5)/n-.5)
    if(!pilot&&k===0){p.box(x,1.16,s*w*.504,.907,2.11,.122,0x525b56);continue}
    p.box(x,1.485,s*(w*.5+.051),pilot?1.117:.817,pilot?1.306:.926,.138,glass,0,5)
   }
   p.box(0,.402,w*.521*s,d+.49,.101,.112,mid)
   if(i===0||pilot){
    for(let k of [-1,1])p.box((d*.5+.219)*k,1.256,(w*.5+.221)*s,.084,2.451,.084,windowTrim)
    p.box(0,.908,(w*.5+.315)*s,d+.714,.081,.088,steel)
   }
  }
  if(pilot){
   for(let j=-4;j<=4;j++){
    let z=j*w*.1083
    p.box(d*.5,1.462,z,.156,1.447,w*.093,glass,0,5)
    p.box(d*.5+.49,2.24,z,.713,.126,w*.114,mid)
   }
   for(let j of [-1,0,1])p.box(-d*.5,1.46,j*w*.273,.157,1.241,w*.19,glass,0,5)
  }
 }
 const deck=storeys*h
 f.pole(.64,0,deck,deck+4.38,.107,steel,8,1,.061)
 for(let k=0;k<2;k++){
  f.box(.64,deck+1.984+k*1.397,0,.12,.126,5.196-k*2.31,steel)
  f.pole(.64,0,deck+3.37+k*.913,deck+3.638+k*.937,.146,0xfff8da,6,7)
 }
 for(let s of [-1,1]){
  f.pole(-.5,s*3.91,deck,deck+1.372,.047,steel,5)
  f.pole(-.5,s*3.91,deck+1.362,deck+1.693,.227,s<0?0x71dcc8:0xff7556,6,7)
  f.box(-3.413,deck-.829,3.13*s,1.232,3.929,.981,mid)
  f.box(-3.413,deck+.913,3.13*s,1.283,.415,1.019,soot)
  f.pole(1.44,s*1.94,deck,deck+.347,.486,white,8)
 }
}
function boat(f,type){
 const short=type===1,load=type===0,L=short?41:89,B=short?11.1:14.8
 const body=[0x263539,0x244b64,0x4a4238][type],accent=[0x234453,0x2887a4,0x365c59][type],deck=[0x675b4c,0x496557,0x595954][type]
 const rim=short?2.18:load?2.331:3.46
 const cross=[[-.5,.654,.45],[-.474,.895,.241],[-.415,1,0],[.301,1,0],[.359,.969,.17],[.426,.837,.81],[.478,.534,1.43],[.5,.107,1.774]]
 for(let j=1;j<cross.length;j++){
  const [x,w,y]=cross[j-1],[X,W,Y]=cross[j]
  for(let s of [-1,1]){
   const P=(a,h,ext=0,skirt=1)=>[(a?X:x)*L,h+((a?Y:y)*(h>1?1:.033)),((a?W:w)*B*.5*skirt+ext)*s]
   f.face([P(0,-2.29,0,.874),P(1,-2.29,0,.874),P(1,.291),P(0,.291)],0x853f32)
   f.face([P(0,.289),P(1,.289),P(1,rim+.135),P(0,rim+.135)],tint(body,1+.047*rand(j)))
   f.bar(P(0,rim-.368,.061),P(1,rim-.368,.061),.242,.217,soot)
   f.bar(P(0,rim+.147,.01),P(1,rim+.147,.01),.184,.201,accent)
   if(j===3){
    let n=short?6:10
    for(let k=0;k<n;k++){
     let u=mix(x,X,k/n)*L
     f.box(u,rim-.886,s*(B*.5+.025),.261,1.284,.136,k%2?0x454545:0x343838)
     if((short||k===0||k===3||k===9)&&s!==0)f.beam([u,rim-.245,s*(B*.5+.092)],[u,rim-.245,s*(B*.5+.408)],.672,0x202729,10,1,.672,true)
    }
   }
  }
  f.face([[x*L,rim+y,-B*.5*w],[x*L,rim+y,B*.5*w],[X*L,rim+Y,B*.5*W],[X*L,rim+Y,-B*.5*W]],deck)
 }
 for(let [x,w,y] of [cross[0],cross.at(-1)])f.box(x*L,rim*.5-.56+y*.5,0,.182,rim+1.18+y,w*B,body)
 const cabinX=short?5.916:type===2?-L*.353:L*.322
 bridge(f.at(cabinX,rim+.197,0),L,short,soot,accent,type===1?0x8e4638:accent)
 const head=f.at(.447*L,rim+1.44,0)
 head.box(0,.27,0,1.011,.538,B*.434,accent)
 head.pole(.123,0,.391,4.146,.072,white,6)
 head.pole(.123,0,4.137,4.439,.14,0xe8dcc4,6,7)
 for(let s of [-1,1])head.pole(-.648,s*B*.298,0,1.019,.256,0x3c3631,6)
 if(short){
  f.block(-8.201,0,12.391,8.816,rim,rim+.98,accent,0x9d8264)
  for(let s of [-1,1])f.box(-9.269,rim+1.37,s*4.638,14.43,.126,.124,white)
 }else{
  const a=load?-.393:-.288,b=load?.244:.34
  const x=(a+b)*L*.5,w=(b-a)*L
  f.block(x,0,w,B*.901,rim-.092,rim+.854,0x57544c,0x29292b)
  for(let s of [-1,1]){
   f.block(x,s*B*.439,w+.021,.378,rim,rim+1.169,accent,deck)
   f.bar([a*L,rim+1.314,B*.461*s],[b*L,rim+1.314,B*.461*s],.127,.102,white)
  }
  for(let i=0;i<7;i++){
   const k=7,X=a*L+(i+.5)*w/k,d=w/k-.169
   if(load||i>4){
    const material=tint(load?0x464c49:0x426974,.838+.226*rand(i+131))
    f.box(X,rim+1.11,.0,d,.79,B*.813,material)
    for(let s of [-1,1]){
     f.face([[X-d/2,rim+1.43,s*B*.411],[X+d/2,rim+1.43,s*B*.411],[X+d/2,rim+2.21,0],[X-d/2,rim+2.21,0]],material)
     f.bar([X+d/2,rim+1.48,s*B*.411],[X+d/2,rim+2.287,0],.148,.154,0x838477)
    }
   }else f.box(X,rim+1.143,.0,.222,.189,B*.842,0x877668)
  }
 }
 return [L,B]
}
for(let [i,id] of ships.entries()){
 let mesh=new Mesh();mesh.name='长江内河船'
 let frame=new Frame({mesh,lod:2}),size=boat(frame,i)
 if(!/^[a-z0-9-]+$/.test(id))throw Error('invalid vessel id')
 let bytes=mesh.write(out+'map/'+id+'.glb',0,0,.003,{size})
 console.log(id,mesh.idx.length/3,bytes)
}
