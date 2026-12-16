import * as T from '../lib/three.js'
import {uniform} from './model.js'
// Category signs are illustrative. Names of individual merchants have not been inferred.
const boards=[
 ['黄梅戏','戏曲 · 曲艺'],['茶','舒州茗茶'],['宜城小吃','小吃 · 茶点'],['书画','笔 墨 纸 砚'],
 ['糕点','传统糕点'],['竹器','手工竹器'],['剪纸','民间手艺'],['布庄','棉麻 · 绸缎'],
 ['安庆特产','土产 · 茶食'],['茶馆','茶饮 · 雅座'],['鱼面','安 庆 风 味'],['灯彩','灯笼 · 彩灯'],
 ['小笼汤包','早点 · 面食'],['点心','传统小食'],['文具','纸品 · 文具'],['古玩','文房 · 旧物'],
 ['书店','图书文创'],['服饰','女装 · 男装'],['眼镜','验光配镜'],['日用百货','生活用品'],
 ['钟表','钟表维修'],['茶饮','冷饮 · 鲜果'],['鞋帽','日常鞋履'],['餐厅','本地菜'],
 ['鲜花','花艺 · 盆栽'],['药房','中药 · 西药'],['烘焙','面包 · 甜点'],['美发','理发 · 护理'],
 ['摄影','彩印 · 影像'],['副食','粮油 · 副食'],['箱包','皮具 · 箱包'],['商场','安庆 · 人民路']
]
function sheet(env){
 if(env.boardSheet)return env.boardSheet
 const c=document.createElement('canvas'),scale=env.portable?.625:1;c.width=2048*scale;c.height=1536*scale
 const ctx=c.getContext('2d');ctx.scale(scale,scale)
 const style=['#502e21','#28615a','#833b2b','#3f3230','#48332b','#864431','#32423b','#713d2a']
 const commercial=['#2d4b5b','#85332f','#386367','#b45834','#385273','#92704d','#a24831','#314953']
 boards.forEach(([a,b],i)=>{
  const x=i%4*512,y=Math.floor(i/4)*128,k=i<16
  ctx.save();ctx.translate(x,y)
  ctx.fillStyle=(k?style:commercial)[i%8];ctx.fillRect(0,0,512,128)
  if(k){
   ctx.strokeStyle='#d9b689';ctx.lineWidth=2;ctx.strokeRect(7,7,498,114)
   ctx.strokeStyle='#a07850';ctx.strokeRect(12,12,488,104)
   for(const v of [0,1])for(const h of [0,1]){
    ctx.strokeStyle='#e3c59a';ctx.strokeRect(13+v*465,13+h*81,21,21)
   }
  }else{
   ctx.fillStyle='rgba(255,245,214,.45)';ctx.fillRect(10,111,492,2)
  }
  ctx.font=k?'bold 78px "Kaiti SC","STKaiti","FangSong","Songti SC",serif':'600 72px "PingFang SC","Microsoft YaHei",sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  const step=a.length<3?106:91
  for(let l=0;l<a.length;l++){
   const px=256+(l-(a.length-1)*.5)*step
   ctx.fillStyle='#30221d';ctx.fillText(a[l],px+2,68)
   ctx.fillStyle=k?'#f1d09a':'#fff5dc';ctx.fillText(a[l],px,65)
  }
  if(!k&&a.length<4){
   ctx.fillStyle='#e7dfce';ctx.fillRect(42,60,45,2);ctx.fillRect(425,60,45,2)
  }
  ctx.restore()
 })
 const banner=['#b33529','#dabc7e','#ddd3a6','#a93927','#b68543','#356769','#efd07c','#993126']
 for(let i=0;i<16;i++){
  const word=boards[i][0],tone=banner[i%8]
  ctx.save();ctx.translate(i*128,1024)
  ctx.fillStyle=tone;ctx.fillRect(0,0,128,512)
  ctx.strokeStyle='#ebcd8e';ctx.lineWidth=3;ctx.strokeRect(8,10,112,492)
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold 81px "Kaiti SC","STKaiti","FangSong","Songti SC",serif'
  ctx.fillStyle=[1,2,4,6].includes(i%8)?'#43291c':'#fff0ce'
  const st=Math.min(113,411/word.length)
  for(let j=0;j<word.length;j++)ctx.fillText(word[j],64,256+(j-(word.length-1)*.5)*st)
  ctx.restore()
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const mat=new T.MeshStandardMaterial({roughness:.65,map,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{s.uniforms.uNight=uniform(env,'night',0);s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(.09+uNight*.98);')}
 return env.boardSheet=mat
}
export class Signs{
 constructor(env){this.env=env;this.pos=[];this.indices=[];this.uv=[];this.ids=[]}
 add(frame,u,y,d,w,h,index,id){
  const n=this.pos.length/3
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   this.pos.push(...frame.world(u+a*w/2,y+b*h/2,d))
   this.uv.push((index%4+.5+a*.493)/4,1-(Math.floor(index/4)+.5-b*.483)/12);this.ids.push(id)
  }
  this.indices.push(n,n+1,n+2,n,n+2,n+3)
 }
 vertical(frame,u,y,d,w,h,index,id){
  const n=this.pos.length/3
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   this.pos.push(...frame.world(u+a*w/2,y+b*h/2,d))
   this.uv.push((index%16+.5+a*.476)/16,(.5+b*.489)/3);this.ids.push(id)
  }
  this.indices.push(n,n+1,n+2,n,n+2,n+3)
 }
 finish(group){
  if(!this.indices.length)return
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
  g.setIndex(this.indices);g.computeVertexNormals()
  const m=new T.Mesh(g,sheet(this.env))
  m.userData={ownGeometry:true,signs:this.ids};m.name='临街招牌';m.receiveShadow=true;group.add(m)
 }
}
