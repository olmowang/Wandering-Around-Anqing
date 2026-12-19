// The south gate of the former No. 11 school, today's Renmin Road campus.
// An older panorama and the 2026 entrance notice both show a round fan,
// projecting red-stone lintel and a recessed stainless folding gate.
import {sin,cos,PI,tint} from './architecture.mjs'
const stone=0x754645,dark=0x472f2e,trim=0xb9ada0,steel=0x868886,shadow=0x3c3e3d
function roundHead(q){
 // The transom is a fan, not a clock.
 const point=(i,d,r)=>[r*cos(i*PI/20),r*sin(i*PI/20),d]
 for(let i=0;i<20;i++){
  q.face([[0,0,0],point(i,0,.986),point(i+1,0,.986)],0x7e8e8b,5)
  q.bar(point(i,.042,.984),point(i+1,.042,.984),.083,.075,steel)
  if(i%5===0)q.bar([.011,0,.031],point(i,.032,.937),.038,.048,shadow)
 }
 q.box(0,0,.026,2.013,.077,.063,shadow)
}
function doorway(g,w){
 const h=1.856,n=19,p=w/n
 for(let j=0;j<=n;j++){
  const x=p*(j-n*.5)
  g.box(x,h*.5+.081,.012,.065,h,.141,0xa7aaa7)
  g.pole(x,0,h+.063,h+.126,.069,trim,8)
  g.box(x,.193,.011,.233,.093,.343,shadow)
  g.beam([x,.087,-.188],[x,.087,.19],.091,shadow,8,1,.091,true)
  g.box(x,.504,.012,.068,.083,.221,steel)
  g.box(x,1.414,.012,.068,.093,.199,trim)
  if(j===n)continue
  for(const side of [-1,1]){
   const a=side*.103
   g.bar([x,.301,a],[x+p,h-.179,a],.039,.139,0x777977)
   g.bar([x,h-.179,a-.053],[x+p,.301,a-.053],.042,.141,0xb7b9b6)
  }
  g.beam([x+p*.5,.989,.079],[x+p*.5,.989,.166],.056,shadow,8,1,.056,true)
  if(j%4===1)g.box(x,.67,.122,.091,.146,.029,0xbb3c33)
 }
}
function window(q,w,y,n){
 q.panel(0,y,.046,w,1.715,0x3f4949,5)
 for(let i=0;i<=n;i++)q.box((i/n-.5)*w,y,.094,.053,1.754,.117,steel)
 for(const k of [-1,1])q.box(0,y+k*.875,.137,w+.173,.109,.269,0x77504a)
 for(let i=0;i<n*3;i++)q.box(((i+.5)/(n*3)-.5)*w,y,.182,.036,1.73,.036,shadow)
 q.box(0,y-.22,.206,w,.045,.086,trim)
}
export function renminGate({f,h,base,w,d}){
 const y=f.hill(0,d/2)+.142,q=f.at(0,y,d*.5)
 const top=h-y-1.032,beam=top-1.643
 // Keep the drive open below the lintel, with the kiosk on the viewer's left.
 const booth=q.at(-3.932,0,-.34)
 booth.block(0,-2.039,5.436,4.075,base-y,3.227,stone,0x68514a)
 booth.box(0,3.126,-1.884,5.759,.287,4.545,tint(stone,1.087))
 for(let i=-3;i<=3;i++)booth.panel(i*.689,1.738,.013,.018,2.815,0x6b443f)
 for(let i=1;i<=4;i++)booth.panel(0,i*.683,.019,5.415,.022,0x704439)
 window(booth.at(-.437,0,0),1.564,1.432,4)
 window(booth.at(-2.721,0,-2.149,PI/2),2.094,1.588,4)
 booth.box(1.335,1.224,.062,1.344,2.531,.136,0x302e2c)
 for(const s of [-1,1]){
  booth.panel(1.334+s*.318,1.349,.152,.579,2.321,0x374241,5)
  booth.box(1.334+s*.077,1.287,.192,.037,.541,.069,trim)
  booth.box(1.334+s*.647,1.318,.158,.061,2.49,.071,steel)
 }
 for(let i=0;i<=13;i++){
  const x=.689+i*.099
  booth.box(x,1.248,.233,.021,2.412,.023,0x86847e)
 }
 for(const k of [.217,.633,1.765,2.092])booth.box(1.332,k,.231,1.347,.029,.041,0x928b84)
 booth.box(1.334,2.456,.198,1.375,.064,.078,steel)
 booth.box(1.334,2.737,.146,1.724,.352,.126,0x594339)
 booth.text('值班室',1.334,2.74,.231,1.196,.22,0xe5d3a2)
 booth.box(.038,2.678,.117,.718,.428,.104,0x265380)
 booth.text('234',.038,2.682,.196,.528,.289,0xe8ebea,0,{modern:true})
 booth.panel(-.823,2.691,.115,.763,.37,0xc5a337)
 booth.panel(-1.982,1.354,.093,.318,.632,0x294c78)
 for(const x of [-1.24,-.232]){
  const a=booth.at(x,.083,.587,-.074)
  a.box(0,.55,0,.688,1.02,.105,0x574236)
  a.panel(0,.55,.064,.619,.951,0xad3024)
  for(let j=0;j<6;j++)a.panel(0,.322+j*.106,.092,j===5?.312:.486,.023,0xe5b56e)
  for(const k of [-1,1])a.bar([k*.281,.978,0],[k*.281,-.068,-.332],.053,.044,shadow)
 }
 booth.box(-.426,.491,.147,1.64,.08,.421,0xa28778)
 booth.box(-.426,2.376,.146,1.758,.123,.421,0x55392e)
 booth.box(1.315,.037,.331,1.783,.16,.718,0x9c9990)
 const view=booth.at(-2.157,2.852,.318,-.468)
 view.bar([0,0,0],[0,.247,.43],.048,.055,trim)
 view.box(0,.174,.489,.169,.143,.307,0xbcb8ad)
 view.panel(0,.167,.653,.116,.09,0x282e31)
 for(const u of [-2.054,-.831])booth.panel(u,2.727,.197,.148,.113,0x806022)
 q.block(6.328,-2.531,1.092,4.383,base-y,beam+.125,dark)
 for(let j=0;j<7;j++)q.box(6.333,.372+j*.695,-.309,1.077,.671,.116,tint(dark,.854+.041*(3*j%6)))
 q.box(6.335,1.45,-.222,.68,1.891,.063,0x963022)
 for(let i=0;i<5;i++)q.panel(6.322,.838+.308*i,-.176,.231,.153,0xd4a673)
 for(const k of [-1,1]){
  q.pole(6.064,-1.677+k*.953,base-y,beam+.13,.244,0x3f3837,12)
  q.pole(-4.08+k*.781,-1.222,3.158,beam+.116,.209,0x403837,12)
 }
 q.box(0,beam+.083,-2.29,w-.427,.27,4.161,0xbbb9ac)
 q.block(0,-2.275,w-.084,4.56,beam+.099,top,stone,0x6c5248)
 q.box(0,top-.042,-2.287,w+.032,.097,4.658,tint(steel,.82))
 for(const k of [-1,1]){
  for(let i=0;i<3;i++){
   const xx=(w*.5-.059)*k,yy=beam+.124+(i+.5)*(top-beam-.169)/3
   q.box(xx,yy,-2.272,.132,(top-beam-.223)/3,4.477,tint(stone,.878+i*.038))
  }
  q.box(6.751*k,beam+.028,-2.281,.171,.124,4.537,0x7e716c)
 }
 for(const z of [-.33,-2.158,-3.942])q.box(0,beam-.061,z,w-.329,.038,.041,0x797972)
 for(let i=0;i<9;i++)q.box((i-4)*1.517,beam-.063,-2.15,.027,.044,3.651,0x8b8982)
 const n=14
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,(top+beam)/2,.033,w/n-.017,top-beam-.081,.121,tint(stone,.92+.019*((i*7)%8)))
 }
 q.text('安庆市石化第一中学',.039,(top+beam)/2-.052,.164,10.406,.927,0x3a2923,0,{edge:true})
 q.text('安庆市石化第一中学',0,(top+beam)/2,.239,10.406,.927,0xffd291,0,{edge:true})
 roundHead(q.at(-3.859,top,-.506))
 for(const x of [-4.46,-.33,3.716])q.box(x,beam-.071,-1.19,.792,.063,.218,0xf5e5c2,0,7)
 // The drive recedes a little below the public pavement.
 const low=q.hill(2.219,-.825)+.165
 doorway(q.at(2.219,low,-.825),6.947)
 for(const x of [-1.157,5.581]){
  q.box(x,low+1.016,-.818,.186,2.063,.378,steel)
  q.box(x,low+1.469,-.612,.149,.57,.051,shadow)
  q.panel(x,low+1.587,-.576,.107,.077,0xbb4c36)
 }
}
