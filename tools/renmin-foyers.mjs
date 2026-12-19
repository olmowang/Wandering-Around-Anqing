import {facesInClear} from './frontage-space.mjs'
// Canopies and shallow glazed covers seen among the light bands in the
// pavement. They do not represent accessible underground interiors.
import {faces,sash,ordinary,ac,tint} from './street-walls.mjs'
import {retailBay} from './renmin-shops.mjs'
const iron=0x4c5455,steel=0x969c9c,pale=0xccc6b9,glass=0x47636b
export function entryPavilion({f,w,d,h,base,opts}){
 const q=w>=d?f:f.at(0,0,0,Math.PI/2)
 const W=Math.max(w,d),D=Math.min(w,d),top=h-.19
 const open=opts.section==='metro'
 const low=q.hill()+.238
 q.block(0,0,W,D,Math.min(base,low-.42),low+.16,0x86827b,0xb5b2ab)
 q.box(0,low+.181,0,W-.393,.041,D-.37,0x313537)
 const n=Math.max(3,Math.round(W/1.35))
 if(!open){
  const h0=top-.237
  for(const k of [-1,1]){
   const p=q.at(0,0,0,k===1?0:Math.PI)
   p.block(0,D*.5-.056,W,.116,low+.11,h0,steel)
   for(let j=0;j<n;j++){
    const x=W*(j+.5)/n-.5*W
    p.face([[x-W/(2*n),top,0],[x-W/(2*n),h0,D*.5],[x+W/(2*n),h0,D*.5],[x+W/(2*n),top,0]],tint(glass,1+.077*(j%3)),5)
    p.bar([x,top+.021,0],[x,h0+.027,D/2],.055,.082,steel)
   }
   p.box(0,h0,D/2,W+.134,.105,.152,0xb6b8b0)
   const end=p.at(W/2,0,0,-Math.PI/2)
   end.block(0,0,D,.113,low+.092,h0,steel)
   end.face([[-D/2,h0,0],[D/2,h0,0],[0,top,0]],0x737679)
   for(let j=0;j<5;j++)end.panel(0,low+.167+.064*j,.079,D-.419,.029,iron)
  }
  q.box(0,top+.024,0,W+.082,.106,.147,pale)
  return
 }
 for(const [i,p]of faces(q,W,D).entries()){
  const span=p.width
  if(i%2===0){
   for(let k=0;k<n;k++){
    const s=span/n,x=(k+.5-n/2)*s
    p.panel(x,(top+low)/2,.068,s-.03,top-low,glass,5)
    p.box(x-.5*s,(top+low)/2,.067,.104,top-low,.197,steel)
    p.box(x,top-.533,.093,s,.083,.126,pale)
   }
   p.box(0,low+.39,.067,span,.54,.177,0x999992)
  }else{
   for(const u of [-1,1])p.block(u*span*.467,.014,.235,.353,base,top,steel)
   p.box(0,top-.379,.013,span,.641,.218,0xbeb9aa)
   p.text('地下商业街',0,top-.353,.168,span*.822,.484,0xac3a31,0,{modern:true})
   p.box(0,top-.74,-.228,span-.53,.043,.091,0xefdac4,0,7)
  }
 }
 q.box(0,top-.055,0,W+.316,.183,D+.275,iron)
 for(let i=0;i<n;i++)q.box(W*((i+.5)/n-.5),top+.078,0,W/n-.045,.083,D-.053,0x9ba6a4,0,5)
}
// Rounded corner of the low, pale block in front of the hospital tower.
// A single continuous lintel follows the break between its two street faces.
export function hospitalCorner({f,rings,h,base,lv,seed}){
 const r=rings[0],ground=4.062,cap=h-.387,wall=0xcabe9f
 f.m.prism(rings,f.y+base,f.y+cap,wall,0x888177)
 for(let j=0;j<r.length;j++){
  const face=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length]))
  for(const q of facesInClear(face,1.95)){
   const w=q.width
   if(w<.3)continue
   q.box(0,cap,.062,w+.22,.273,.49,pale)
   q.box(0,cap-.339,.036,w+.225,.119,.37,0x887863)
   if(q.c<.35){
    if(w>1.49)ordinary(q,0,.156,cap-.43,.036,w-.164,Math.max(1,Math.round(w/2.79)),lv,wall)
    continue
   }
   const lo=q.hill(0,.42)+.201,n=Math.max(1,Math.round(w/3.06))
   const step=(cap-ground-.27)/(lv-1)
   q.box(0,(cap+ground)/2,.076,w-.03,cap-ground,.193,0xd9ca9e)
   for(let k=0;k<n;k++){
    const x=(k+.5-n*.5)*w/n
    for(let l=0;l<lv-1;l++){
     const a=q.at(x,ground+l*step,.123)
     if(w/n<1.2)continue
     sash(a,0,step*.51,.084,w/n*.614,step*.613,2,pale,0x536465,{sill:.12,flat:true})
     if(k%4===1&&l===1)ac(a,.334,.513,.132)
    }
   }
   q.box(0,ground-.739,.533,w+.12,1.512,1.277,0xe2dfd5)
   q.box(0,ground+.027,.572,w+.139,.134,1.327,0xaaa698)
   q.box(0,ground-1.471,.52,w+.16,.123,1.335,0x812f27)
   const count=Math.max(1,Math.round(w/5.13))
   for(let k=0;k<count;k++){
    const x=(k+.5-count*.5)*w/count
    retailBay(q.at(x,0,0),w/count,lo,ground-1.5,seed+43*j+k,{sign:'',color:0x78382e,stock:false})
   }
   if(w>11.4&&j===1){
    // The eastern frontage in the May 2022 Yicheng Road crossing image.
    q.text('中国工商银行',1.93,ground-.682,1.217,Math.min(8.187,w*.452),.902,0x343634,0,{modern:true})
    q.text('ICBC',-4.21,ground-.687,1.217,2.269,.756,0x343634,0,{modern:true})
    const seal=q.at(-2.722,ground-.689,1.207)
    for(let k=0;k<20;k++){
     const at=i=>[.486*Math.cos(i*Math.PI/10),.486*Math.sin(i*Math.PI/10),0]
     seal.bar(at(k),at(k+1),.098,.082,0xab302d)
    }
    for(const s of [-1,1])seal.box(0,s*.262,0,.52,.097,.064,0xab302d)
    seal.box(0,0,0,.108,.562,.074,0xab302d)
    q.box(0,ground-1.43,1.216,w-.271,.086,.093,0xa72a27)
   }else if(w>8){
    q.text('ICBC',0,ground-.681,1.219,3.157,.788,0x4a4541,0,{modern:true})
   }
  }
 }
}
