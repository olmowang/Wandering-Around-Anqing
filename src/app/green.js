import * as T from '../lib/three.js'
import {channel} from './shipping.js'
import {foliage} from './leaves.js'
import {binary,json} from './map.js'
import {uniform} from './model.js'
import {Kit,release,frontFrame,tint} from './kit.js'
import {rand,clamp,segmentDist} from './geo.js'
const {floor,round,hypot,cos,sin,max,min}=Math
function grove(mat,items,center,radius,local=false){
 const base=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry()
 for(const k of Object.keys(base.attributes))g.setAttribute(k,base.attributes[k])
 g.setIndex(base.index)
 const count=items.length,A=new Float32Array(count*4),B=new Float32Array(count*4)
 for(let i=0;i<count;i++){
  const a=items[i]
  A.set(a.slice(0,4),i*4);B.set(a.slice(4,8),i*4)
  if(a[4]===4)B[i*4]=2
 }
 g.setAttribute('treeCenter',new T.InstancedBufferAttribute(A,4))
 g.setAttribute('form',new T.InstancedBufferAttribute(B,4))
 g.instanceCount=count;g.boundingSphere=new T.Sphere(center,radius)
 const mesh=new T.Mesh(g,mat)
 mesh.name=local?'近景树冠':'行道树与公园';mesh.userData.ownGeometry=true;mesh.userData.vegetation=true
 mesh.castShadow=true;mesh.receiveShadow=local;mesh.customDepthMaterial=mat.userData.depth
 mesh.renderOrder=local?6:5;return mesh
}
// Street trees in the gate photographs have a tall exposed trunk, white
// lower bark and a small number of separately pruned branches. Sparse
// leaf sprays let light and the masonry show through the crown.
function courtyardTree(K,cloud,a){
 const [x,y,z,h,,s,r,g]=a,T=Math.round(189*x+66*z)
 const rn=i=>rand(T+269*i+s*144)
 const book=a[4]===5
 const twist=6.28*s,stem=0x675a48,twig=0x74634e
 const polar=(a,l,t)=>[x+l*h*r*cos(a),y+t*h,z+l*h*r*sin(a)]
 const root=polar(twist,.0,-.017)
 const white=polar(twist,.016,.158)
 const trunk=polar(twist-.387,.022,.326)
 const R=h*((book?.018:.012)+.002*rn(5))
 K.beam(root,white,R*1.096,0xbab4a4)
 K.beam(white,trunk,R,stem)
 const branches=(book?7:4)+floor(2.8*rn(1))
 for(let i=0;i<branches;i++){
  const j=i*61,n=twist+2.39996*i+.53*rn(7+j)
  const start=.278+.104*rn(8+j)
  const P=i?trunk:polar(twist,.02,start)
  const reach=.229+.174*rn(32+j)
  const A=polar(n+.447*(rn(j)-.5),reach*.403,.443+rn(j+22)*.068)
  const B=polar(n,reach*.591,.548+.08*rn(2+j))
  K.beam(P,A,R*(.482+rn(j)*.279),stem)
  K.beam(A,B,R*.421,stem)
  for(let k=0;k<3;k++){
   const a=n+(k-1)*(.39+.335*rn(15+j)),q=j+k*4
   const end=(k===1?.972:.862)-.174*rn(23+q)
   const l=reach*(k===1?.866:1.035)*(.892+.235*rn(30+q))
   const C=polar(.64*a+.36*n,.776*l,.672+.069*rn(3+q)),D=polar(a,l,end)
   K.beam(B,C,R*.246,twig)
   K.beam(C,D,R*.151,twig,'stone','cone')
   if(k===0||rn(32+q)>.20){
    const E=polar(a+.61*rn(q+33)-.315,l*.763,end-.097)
    K.beam(C,E,R*.11,twig,'stone','cone')
    if(rn(q+27)>.25)cloud.push([...E,h*(.073+.047*rn(q+31)),2,rn(q+4),.983,.712*g])
   }
   if(book){
    const C2=polar(a+.281,l*.886,end+.065)
    K.beam(C,C2,R*.104,twig,'stone','cone')
    cloud.push([...C2,.154*h,2,rn(q+233),1.204,.836*g])
   }else if(k===1&&rn(q+40)<.44)continue
   let size=((book?.113:.066)+.091*rn(q+50))*h
   cloud.push([...D,size,2,rn(q+38),1.014,g*(.943+.371*rn(q+33))])
   cloud.push([...C,size*.875,2,rn(q+58),1.136,g*(.672+.363*rn(q+8))])
  }
 }
}
// Keep the trunk in its measured cell. Subdivide only inside the walk radius.
// Tapered branches carry mixed sprays. The low river willows leave space below
// the crown for the rail and, at high water, for reflections between the trunks.
// Streetside trees stand in a bordered opening parallel to the paving. Use
// the same OSM tangents as the curb, including at the pedestrian street bend.
function bedHeading(roads,x,z){
 let angle,dist=11.2
 for(const line of roads)for(let i=1;i<line.length;i++){
  const a=line[i-1],b=line[i],d=segmentDist(x,z,a[0],-a[1],b[0],-b[1])
  if(d>=dist)continue
  dist=d;angle=Math.atan2(a[1]-b[1],b[0]-a[0])
 }
 return angle
}
function treeBed(k,x,y,z,a,s,h,nearby){
 const {front,bar}=frontFrame(k,x,z,a)
 const L=h<6.5?1.063:1.272,D=h<6.5?1.017:1.161
 const edge=tint(0xaba297,.847+.221*s)
 front(0,y+.111,0,L,.131,D,0x625542)
 for(const t of [-1,1]){
  front(0,y+.15,t*(D-.104)/2,L,.169,.104,edge)
  front(t*(L-.104)/2,y+.147,0,.104,.163,D-.217,tint(edge,.906))
 }
 if(!nearby)return
 for(let i=0;i<5;i++){
  const a=i*2.37+s*9.15,d=.285+.088*rand(i+137*s),u=cos(a),v=sin(a)
  bar([.084*u,y+.297,.084*v],[d*u,y+.161,d*v],.034,0x67583e)
 }
}
function nearGreen(env,material,items,center,radius){
 const K=new Kit(env,'近景树干与枝条'),cloud=[]
 const beds=env.bedRoads??=env.roads.filter(o=>['钱牌楼街','人民路步行街','沿江东路','沿江中路','沿江西路','菱湖南路'].includes(o[1])).map(o=>o[7])
 for(const a of items){
  const [x,y,z,h,kind,seed,r,g]=a
  if(hypot(x-center.x,y-center.y,z-center.z)>=radius)continue
  if(kind===4||kind===5){courtyardTree(K,cloud,a);continue}
  if(h<3.12&&x>-1566&&x< -1529&&z>2803&&z<2834){
   // The forecourt hedges spread to meet at their base. Use low leafy
   // sprays here in place of scaled street trees with tall visible trunks.
   const n=h<1.17?4:9
   for(let i=0;i<n;i++){
    const t=i/(n-1),a=i*2.4+seed*11,spread=(.228+.049*seed)*(1-t*t)*h
    cloud.push([x+cos(a)*spread,y+h*(.264+.47*t),z+sin(a)*spread,h*(.642+.157*rand(i+77*seed)),kind,rand(i+134*seed),1.132,g*(.52+.256*t)])
   }
   continue
  }
  const plane=x>-1041&&x< -1029&&z>2978&&z<2983&&r<.534
  const willow=kind===1,thin=willow&&r<.688,pine=kind===3
  const twist=seed*21.56,phase=Math.round(x*918.23+z*572.34)
  const rng=n=>rand(phase+n*7337)
  const bearing=kind===0&&!plane?bedHeading(beds,x,z):undefined
  const street=bearing!==undefined
  const closeFront=street&&Math.abs(x+2036.3)<1&&Math.abs(z-2594.5)<1
  const height=(plane?.492:thin?.502:pine?.235:street?.399:.366)+rng(13)*.068
  const base=[x,y-.23,z],lean=h*(.014+.033*seed)
  const branch=[x+cos(twist)*lean,y+h*(closeFront?.576:height),z+sin(twist)*lean]
  const cross=[x+cos(twist-.37)*lean*.697,y+h*height*.643,z+sin(twist-.37)*lean*.697]
  const bark=kind===0?0x6d6255:willow?0x584c3d:0x5c5143
  const thick=h*(thin?.014:pine?.016:street?.0156:.019)*(.81+.39*rng(61))
  K.beam(base,cross,thick*1.062,bark)
  K.beam(cross,branch,thick*.913,bark)
  const tip=[branch[0]+Math.sin(twist)*h*.033,y+h*.872,branch[2]+Math.cos(twist)*h*.035]
  K.beam(branch,tip,thick*.873,bark,'stone','cone')
  const n=plane?8:thin?7:pine?15:10
  for(let i=0;i<n;i++){
   const t=i/(n-1),ri=rng(i*47),j=twist+i*2.4001+ri*.57
   const ac=cos(j),as=sin(j)
   const reach=h*r*(pine?.222:thin?.361:closeFront?.191:.318)*(1-t*(pine?.797:.605))*(.74+ri*.443)
   const by=y+h*(closeFront?.574+.21*t:height+(.737-height)*t)
   const H=y+h*(thin?.684+t*.238:plane?.604+t*.24:pine?.333+t*.537:closeFront?.668+t*.237:street?.512+t*.363:.482+t*.385)
   const C=[branch[0]+reach*ac,H+h*(ri-.5)*.157,branch[2]+reach*as]
   const A=[branch[0],by,branch[2]]
   const bend=j+(.5-rng(410+i))*.66
   const B=[A[0]+cos(bend)*reach*.638,(C[1]+by)*.5+.014*h,A[2]+sin(bend)*reach*.638]
   K.beam(A,B,thick*.487*(1.-t*.48),bark)
   K.beam(B,C,thick*.319*(1.-t*.407),bark,'stone','cone')
   const color=g*(.742+t*.462)*(.831+.34*ri)
   if(willow){
    const size=h*(thin?.334:.439),o=size*.42
    cloud.push([C[0],C[1]-.264*size,C[2],size*(.78+.42*ri),1,rng(i+72),.54+ri*.188,color])
    cloud.push([C[0]-as*o*.55,C[1]-.36*size,C[2]+ac*o*.55,size*(.81+.55*rng(i+42)),1,rng(i+90),.39+.183*rng(i+17),color*.869])
    cloud.push([C[0]-ac*o*.44,C[1]+.075*size,C[2]-as*o*.44,size*.656,0,rng(i+124),.988,color*.718])
   }else{
    const size=h*(plane?.141:pine?.266:street?.225+seed*.051:.309)*(1.226-(pine?.44:.25)*t)*(.864+.332*ri)
    cloud.push([...C,size,kind,rng(i+63),.941+.158*ri,color])
    const fan=plane?.027:.089
    const D=[C[0]+cos(j+1)*h*fan,C[1]+h*(.025+ri*fan),C[2]+sin(j+1)*h*fan]
    if(plane){
     K.beam(C,D,thick*.102,bark)
     const M=[(C[0]+B[0])*.5,(C[1]+B[1])*.5+h*.061,(C[2]+B[2])*.5]
     K.beam(B,M,thick*.117,bark)
     cloud.push([...M,size*.65,kind,rng(i+111),.964,.835*color])
    }
    cloud.push([...D,size*(.61+rng(i+117)*.281),kind,rng(i+452),1.067,color*1.1])
    cloud.push([(C[0]+B[0])*.5,plane?(C[1]+B[1])*.5:C[1]-h*.042,(C[2]+B[2])*.5,size*.79,kind,rng(i+132),1.16,color*.783])
    if(pine||i%2===0)cloud.push([B[0],B[1]+h*.035,B[2],size*.94,2,rng(i+853),pine?.779:1.034,color*.612])
   }
  }
  if(kind===0&&!plane){
   if(street)treeBed(K,x,y,z,bearing,seed,h,hypot(x-center.x,z-center.z)<19)
   else{
    K.box(x,y+.105,z,1.145,.112,1.145,0x8c857a,seed*.8)
    K.box(x,y+.166,z,.97,.052,.97,0x544c3b,seed*.8)
   }
   const p=[x+(cross[0]-x)*.609,y+Math.min(.765,h*.199),z+(cross[2]-z)*.609]
   K.beam([x,y+.167,z],p,thick*1.081,0xafa999)
  }
 }
 const root=K.close({},true)
 if(cloud.length)root.add(grove(material,cloud,center,radius+20,true))
 return root
}
// The opposite bank is a soft silhouette inside the atmospheric falloff.
// Four coarse bands, sampled at 30 m along the river. Use just one instanced
// mesh, no near geometry or shadows, and keep the bridge approaches clear.
async function distantBank(env,root,mat){
 const [v,rows]=await Promise.all([binary('data/canopy-line.bin').then(b=>new Uint8Array(b)),json('data/channel.json')])
 const groups=[],setbacks=[53,86,144,238]
 for(let i=0;i<v.length;i++){
  if(!v[i])continue
  const band=i%4,a=v[i]/255
  const X=floor(i/4)*30-5400,off=setbacks[band]
  const k=band===0?3:band===3?1:2
  for(let j=0;j<k;j++){
   const r=t=>rand(i*379+j*611+t+7142)
   const x=X+((j+.17+.687*r(5))/k-.5)*30
   const z=channel(rows,x,1)+off+(r(7)-.535)*min(off*.43,44)
   const height=(band===0?10.28:band===3?12.41:15.77)*(.52+.56*a)*(.701+.65*r(4))
   const y=max(10.73,env.grid.height(x,z))
   groups.push([x,y-.944,z,height,r(32)<.25?0:2,r(13),(.78+.44*r(66))*(band===0?1.614:1.843),.517+.297*r(27)])
  }
 }
 const trees=grove(mat,groups,new T.Vector3(0,12,4221),5830)
 trees.name='江心洲树线';trees.castShadow=false;root.add(trees)
}
export async function greenery(env){
 const [buf,tex,garden,leaves]=await Promise.all([binary('data/woods.bin'),new T.TextureLoader().loadAsync('assets/canopy.webp'),json('data/garden.json'),new T.TextureLoader().loadAsync('assets/sprigs.webp')])
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2
 leaves.colorSpace=T.SRGBColorSpace;leaves.anisotropy=2
 const far=foliage(env,tex),close=foliage(env,leaves,true),B=new DataView(buf),clusters=[],root=new T.Group()
 root.name='城市绿化'
 distantBank(env,root,far).catch(e=>console.warn('江心洲树线',e))
 const mob=env.portable
 let last='',bin
 for(let j=0;j<buf.byteLength;j+=8){
  const x=B.getInt16(j,true)/3,z=B.getInt16(j+2,true)/3,h=B.getUint8(j+4)*.1,k=B.getUint8(j+5)%4,b=B.getUint8(j+6)/255,t=B.getUint8(j+7)/255
  if(x>-3066&&x< -3035&&z>2772&&z<2796)continue
  if(x>-3100&&x<540&&z>2590&&z<3300&&env.grid.height(x,z)<13.48)continue
  if(z>2210&&z<3290&&((x>=540&&x<2520)||(x>-3500&&x<-2940))&&env.grid.height(x,z)<15.26)continue
  const ix=floor(x/640),iz=floor(-z/640),key=ix+','+iz
  if(last!==key){last=key;bin={items:[],x:(ix+.5)*640,z:-(iz+.5)*640};clusters.push(bin)}
  bin.items.push([x,env.streetHeight(x,z),z,h,k,b,(k===3?.68:.785)+.261*t,.741+.40*b])
 }
 for(let a of garden){
  const x=(floor(a[0]/640)+.5)*640,z=(floor(a[2]/640)+.5)*640
  let cell=clusters.find(b=>b.x===x&&b.z===z);if(!cell){cell={x,z,items:[]};clusters.push(cell)}
  cell.items.push(a)
 }
 for(const bin of clusters){
  const center=new T.Vector3(bin.x,21,bin.z),r=490
  bin.items.sort((a,b)=>a[5]-b[5])
  bin.mesh=grove(far,bin.items,center,r);root.add(bin.mesh)
 }
 env.scene.add(root)
 const near=uniform(env,'nearTrees',new T.Vector3(0,-1e4,0)),radius=mob?52:70
 let prev='',region=null,at=0
 const update=(force=false)=>{
  const pos=env.camera.position,now=performance.now()
  if(!force&&now-at<123)return
  const step=pos.y>200?92:12
  const hash=[round(pos.x/step),round(pos.z/step),round(pos.y/step),step].join('/')
  if(!force&&prev===hash)return
  at=now;prev=hash
  const roster=[]
  let draw=0
  for(const c of clusters){
   const d=hypot(c.x-pos.x,c.z-pos.z,pos.y-26)
   const den=clamp(1-(d-1360)/(mob?4200:6160),0,1)
   c.mesh.visible=den>0
   c.mesh.geometry.instanceCount=round(c.items.length*den*den)
   draw+=c.mesh.geometry.instanceCount
   if(d<radius+510&&pos.y<190)roster.push(...c.items)
  }
  env.veg.count=draw
  release(region);region=null
  if(roster.length){
   near.value.copy(pos);region=nearGreen(env,close,roster,pos.clone(),radius);root.add(region)
  }else near.value.set(0,-1e4,0)
 }
 env.veg={root,update,clusters};update(true)
}
