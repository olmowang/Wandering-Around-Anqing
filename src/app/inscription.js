import * as T from '../lib/three.js'
import {uniform} from './model.js'
export function inscription(p,env){
 const [word,x,y,z,a,w,h,ink,bg,opt={}]=p
 const canvas=document.createElement('canvas')
 const wide=opt.vertical?1:Math.min(50,Math.max(1,w/h))
 canvas.height=opt.vertical?Math.max(256,word.length*104):128
 canvas.width=opt.vertical?128:Math.min(2048,Math.round(128*wide))
 const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height,chars=Array.from(word)
 if(opt.rtl)chars.reverse()
 const css=n=>'#'+Number(n).toString(16).padStart(6,'0')
 if(bg){c.fillStyle=css(bg);c.fillRect(0,0,W,H)}
 c.fillStyle=css(ink)
 c.font=(opt.bold===false?'500 ':'bold ')+Math.floor(Math.min(opt.vertical?W:H,(opt.vertical?H:W)/chars.length*(opt.numerals?1.48:1))*.93)+'px '+(opt.modern?'"PingFang SC","Microsoft YaHei",system-ui':'"Kaiti SC","STKaiti","KaiTi","Songti SC",serif')
 c.textAlign='center';c.textBaseline='middle'
 for(let j=0;j<chars.length;j++){
  const t=(j+.5)/chars.length
  const X=opt.vertical?W*.5:W*t,Y=opt.vertical?H*t:H*.54
  if(opt.outline){
   // Trace surviving edges of the lettering, leaving the wall visible through the centre.
   c.strokeStyle=c.fillStyle;c.lineWidth=2.15;c.lineJoin='round'
   c.strokeText(chars[j],X,Y)
  }else{
   if(opt.edge){
    c.strokeStyle='rgba(46,27,18,.79)'
    c.lineWidth=7.5;c.lineJoin='round'
    c.strokeText(chars[j],X+1.5,Y+1.7)
   }
   c.fillText(chars[j],X,Y)
  }
 }
 if(opt.faded){
  const a=c.getImageData(0,0,W,H),d=a.data,prev=d.slice()
  const hash=(x,y)=>{let v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v)}
  for(let i=0;i<H;i++)for(let j=0;j<W;j++){
   const m=4*(i*W+j)+3
   if(!d[m])continue
   const grain=hash(j,i)*.56+hash(j>>2,i>>2)*.44
   const edge=(i>3&&j>3&&i<H-3&&j<W-3)&&(!prev[m-4*4]||!prev[m+4*4]||!prev[m-12*W]||!prev[m+12*W])
   const faint=typeof opt.faded==='number'?opt.faded:1
   d[m]=Math.round(d[m]*(1-faint+faint*(edge?.51:.091)*Math.max(0,grain*1.68-.32)))
  }
  c.putImageData(a,0,0)
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 m.onBeforeCompile=s=>{
  s.uniforms.uNight=uniform(env,'night',0)
  s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=1.-uNight*'+(opt.neon?'0.06':'0.34')+';')
 }
 m.customProgramCacheKey=()=>opt.neon?'inscription-lit':'inscription'
 const geom=new T.PlaneGeometry(w,h,opt.curvature?16:1,1)
 if(opt.curvature){
  const p=geom.attributes.position,r=opt.curvature
  for(let j=0;j<p.count;j++){
   const a=p.getX(j)/r
   p.setX(j,r*Math.sin(a));p.setZ(j,r*(Math.cos(a)-1))
  }
  p.needsUpdate=true;geom.computeBoundingSphere()
 }
 const face=new T.Mesh(geom,m)
 face.position.set(x,y,z);face.rotation.y=-a
 if(opt.pitch)face.rotateX(opt.pitch)
 face.name=word;face.renderOrder=8;face.userData.text=true
 if(opt.landing)face.userData.landing=opt.landing
 return face
}
