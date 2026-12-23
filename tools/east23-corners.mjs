// Facades identified independently at the school, the bend into
// Shaoniangong East, the forecourt at North Lane 3 and Qipanshan Road.
import {arch,PI,sin,cos,min,max,round,tint,rand} from './architecture.mjs'
import {split} from './geometry.mjs'
import {ordinary} from './street-walls.mjs'
import {shops,glazing} from './east23-fronts.mjs'
const cream=0xd4c9b1,slate=0x585e5d,iron=0x434844,sash=0xb4b7b1
function part(q,a,b){
 const p=q.at((a+b)*.5,0,0)
 p.width=b-a
 return p
}
const gateX=2.23,halfGate=3.26,gateH=4.47
// The school is visible through a passage below the central windows.
// Cut only the ground storey. The original roof outline and pick ID remain.
export function schoolBase(f,r,base,cap,wall,roof){
 const q=f.edge(r[2],r[3]),polygon=r.map(p=>q.inv(...f.xz(...p)))
 for(const side of [-1,1]){
  const wing=split(polygon,p=>side*(p[0]-gateX)-halfGate)
  q.prism(wing,base,gateH,wall,wall)
 }
 q.prism(polygon,gateH,cap,wall,roof,1,true)
}
function school(q,cap,opts,seed){
 const red=0x985c48,w=q.width,x=gateX,h=gateH
 for(const [a,b] of [[-w*.5,x-halfGate],[x+halfGate,w*.5]]){
  const row=part(q,a,b)
  shops(row,true,h,opts,seed+(a>0?3:0),a>0?'green':'earth',6.44)
  const t=part(q,a<0?a:x+9.11,a<0?x-9.11:b)
  const n=max(2,round(t.width/4.73)),bay=t.width/n,dy=(cap-h)/4
  for(let k=0;k<4;k++){
   t.box(0,h+(k+.057)*dy,.182,t.width,.217,.431,k===0?red:0xb89a72)
   for(let j=0;j<n;j++)
    glazing(t,(j+.5-n*.5)*bay,h+(k+.553)*dy,.085,bay-.53,dy*.665,4,0x5c6466)
  }
  for(let j=0;j<=n;j++)t.box((j-n*.5)*bay,(cap+h)*.5,.241,.261,cap-h,.497,0xb99d7e)
  for(let j=0;j<4;j++)t.box(0,h+(j+.851)*dy,.146,t.width,.061,.213,0x927c65)
 }
 const e=q.at(x,0,0)
 e.box(0,h+1.623,.125,13.98,3.218,.298,0xb9a47a)
 glazing(e,0,h+.722,.31,halfGate*1.918,1.28,7,0x525551)
 e.text('安庆市华中路第一小学',0,h+2.264,.365,12.158,.858,0xffdea4,0,{edge:true})
 const y=h+3.248,dh=cap-y
 glazing(e,0,y+.381*dh,.156,13.58,dh*.754,11,0x738790,sash)
 for(let i=1;i<5;i++)e.box(0,y+i*.149*dh,.243,13.61,.085,.147,sash)
 e.box(0,y+.882*dh,.22,14.055,dh*.246,.563,red)
 for(let j=-2;j<=2;j++)glazing(e,j*2.44,y+.878*dh,.524,1.29,dh*.151,2,0x687679)
 for(const s of [-1,1]){
  const b=e.at(s*8.028,0,0)
  b.box(0,(cap+h)*.5,.286,2.87,cap-h+.417,.59,red)
  b.box(0,cap+.376,.254,3.351,.28,1.319,0x695643)
  glazing(b,0,(cap+h)*.5,.618,1.635,cap-h-.561,2,0x6d8287)
  for(let j=1;j<4;j++)b.box(0,h+(cap-h)*j/4,.648,1.67,.146,.137,cream)
  e.box(s*halfGate,h*.5,.052,.231,h,.238,cream)
 }
 // Set the narrow gate back from the street, beyond the front columns.
 for(let i=-11;i<=11;i++)e.box(i*.269,1.658,-5.918,.045,3.196,.049,iron)
 for(const z of [.254,1.516,3.21])e.box(0,z,-5.918,6.39,.069,.084,iron)
}
// The long rectangular upper panes and red spandrels wrap both edges
// of the clipped corner. Pale piers stand between them and the flats.
function redband(q,top,cap,lv,opts,seed){
 const w=q.width
 shops(q,true,top,opts,seed,'green',7.13)
 const dy=(cap-top)/max(1,lv-1)
 for(let j=0;j<lv-1;j++){
  const y=top+dy*j
  q.box(0,y+.517*dy,.193,w-.04,dy-.012,.412,j<2?0xc9b379:0x94483c)
  glazing(q,0,y+.61*dy,.421,w-.267,dy*.604,max(2,round(w/1.064)),0x59656b,0xc2c0af)
  q.box(0,y+.918*dy,.429,w-.061,.093,.31,j<2?cream:0xccc5b6)
  if(j===1)q.box(0,y+dy,.462,w-.053,.152,.966,0x633a36)
 }
 for(const k of [-1,1])q.box(k*(w/2-.242),(top+cap)*.5,.42,.246,cap-top,.276,0x744639)
 q.box(0,cap,.282,w-.024,.233,.831,cream)
}
function roundFront(q,top,cap,lv,opts,seed){
 const w=q.width,base=top+3.216,step=(cap-base)/(lv-2)
 shops(q,true,top,opts,seed,'navy',7.42)
 q.box(0,(top+base)*.5,.4,w-.043,base-top,.875,0xa19c8e)
 for(let i=0;i<6;i++)q.panel(0,top+.345+i*.489,.851,w-.085,.057,0x7a746b)
 q.box(0,base+.097,.614,w-.032,.247,1.321,0xb7b4a9)
 ordinary(q,0,base,cap,.055,w-.109,round(w/3.08),lv-2,0xc8c6ba)
 // Four columns of curved security screens above the two-level podium.
 for(let i=0;i<4;i++){
  const a=q.at((i-1.5)*w*.226,0,0),u=.845+.041*i
  const arc=(j,s=1)=>[sin((j/8-.5)*PI)*2.13*s,cos((j/8-.5)*PI)*u*1.759*s+.137]
  const rim=Array.from({length:9},(_,j)=>arc(j))
  for(let k=0;k<lv-2;k++){
   const y=base+k*step
   a.prism(rim,y,y+.961,0xc3c0b8,0xa5a398)
   for(let j=0;j<8;j++){
    const b=a.edge(arc(j),arc(j+1))
    b.panel(0,y+(step+.919)*.5,0,b.width+.008,step-.917,tint(0x576063,.837+.197*rand(k*7+j)),5)
    b.panel(-b.width*.478,y+(step+.93)*.5,.024,.076,step-.948,0xb9b9af)
    b.panel(0,y+step*.812,.028,b.width+.046,.055,0x9c9c92)
    b.panel(0,y+step-.048,.034,b.width+.048,.142,0x746b62)
   }
  }
  const roof=Array.from({length:9},(_,j)=>arc(j,1.135))
  a.prism(roof,cap-.089,cap+.212,0xb7b8ac,i===2?0x43566d:0x666b6d)
 }
}
// Buff piers at the recessed forecourt, broad dark panes and an inset
// advertising band. Short side elevations repeat the same mullion spacing.
function hall(q,cap,seed){
 const n=max(2,round(q.width/5.56)),p=q.width/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*p,b=q.at(x,0,0),l=b.hill()+.19
  b.box(0,(cap+l)*.5,.061,p-.044,cap-l,.135,0x525858)
  glazing(b,0,l+1.835,.16,p-.689,3.57,4,0x374347,iron)
  glazing(b,0,l+5.304,.16,p-.724,2.737,4,0x4f636c,iron)
  glazing(b,0,l+8.916,.16,p-.732,2.762,4,0x445967,iron)
  b.box(0,l+3.898,.227,p,.427,.516,0xbda78e)
  b.box(0,l+6.672,.235,p-.4,1.198,.422,j===round(n*.35)?0x823a2c:0x8daaa8)
  if(n>4&&j%3===0)b.text(j?'便民服务':'营业厅',0,l+6.667,.487,p*.682,.614,0xf5eddf,0,{modern:true})
  const c=j===Math.floor(n/2)?0xcab79c:0xbfaa8f
  b.block(-p*.5,.343,j===0?.498:.741,.712,l-.42,cap,c)
  for(let k=1;k<10;k++)b.panel(-p*.5,l+k*1.177,.73,j===0?.492:.732,.037,0xa79076)
 }
 q.box(0,cap-.737,.36,q.width,1.425,.789,0xc1ad95)
 q.box(0,cap+.023,.46,q.width,.16,1.026,cream)
}
// White arches and sage vertical sunbreaks opposite the T-junction.
function arches(q,cap){
 const n=round(q.width/3.988),w=q.width,p=w/n,c=0xd6d4c9,green=0x839063
 q.box(0,4.264,.295,w,.888,.672,c)
 for(let j=0;j<n;j++){
  const u=(j+.5-n*.5)*p,b=q.at(u,0,0)
  const y=b.hill()+.174
  arch(b,0,y,.102,p*.77,3.718-y,0x464d4b,0xc9c7bc,.152,5,1.141,.18,9)
  b.panel(0,1.574,.149,.073,2.853,0x908983)
  b.panel(0,2.386,.151,p*.734,.077,0x908983)
  b.box(-p/2,2.03,.156,.269,4.27,.346,c)
  glazing(b,0,6.541,.113,p*.786,1.821,4,0x4c5952)
  b.box(-p/2,6.438,.288,.264,3.687,.579,green)
 }
 for(const y of [4.81,7.764])q.box(0,y,.331,w-.023,.184,.716,green)
 const end=q.at(.376*w,0,0)
 end.block(0,-1.147,5.74,3.041,cap-.06,cap+2.862,c)
 for(let i=0;i<2;i++)glazing(end,0,cap+.721+i*1.319,.405,4.421,.965,4,0x4c554c)
 for(let i=-1;i<=1;i++)end.box(2.281*i,7.858,.481,.209,6.082,.449,green)
 end.box(0,cap+2.913,-1.117,6.205,.204,3.754,green)
}
export function specialFront(q,kind,top,cap,lv,opts,seed){
 switch(kind){
 case 'school':school(q,cap,opts,seed);break
 case 'round':roundFront(q,top,cap,lv,opts,seed);break
 case 'redband':redband(q,top,cap,lv,opts,seed);break
 case 'hall':hall(q,cap,seed);break
 case 'arches':arches(q,cap);break
 default:return false
 }
 return true
}
