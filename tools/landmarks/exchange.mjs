import {PI,sin,cos,abs,step,tint,sites,arch,stairs,H,rand} from '../architecture.mjs'
import {sash,pitch,segmental} from '../masonry.mjs'
import {archivolt,clock,column} from '../brickwork.mjs'
import {bookFrame} from '../book-spacing.mjs'
import {panelSculpt} from '../ornaments.mjs'
// Xinhua Bookstore. An eleven-bay main wall with a shallow projecting three-light centre.
// Some elevations and dimensions are estimated from street views.
const [ox,oz,A]=bookFrame,Y=25.26
const brick=0x89877f,grey=0x78766e,stone=0x928e83,base=0x827f74,iron=0x49433f,key=0xd9d3c6
const tile=0x4b5050,frame=0x5c2b2d,glass=0x716d6a,edge=0x99978d
const W=37.88,D=22.46,G=6.386,unit=(W-G)/10
function bands(f,w,baseline,depth=.247){
 const y=baseline
 f.box(0,y-.108,depth*.38,w,.197,depth*.84,grey,0,10)
 f.box(0,y+.035,depth*.40,w+.023,.118,depth,stone)
 if(f.med){
  f.box(0,y-.238,depth*.43,w+.013,.063,depth*.932,edge)
  f.box(0,y+.131,depth*.395,w+.043,.053,depth+.071,tint(stone,1.06))
 }
 if(f.hi)f.box(0,y-.083,depth*.819,w-.03,.032,.025,0x867c6c)
}
function splitWindow(f,x,k,w=unit,variety=0,lateral=false){
 // Burgundy facing the square in the later Xinhua photograph. The side
 // frames in the corner view look darker and less saturated.
 const frame=lateral?0x443a38:0x54282a
 const a=f.at(x,0,0)
 const first=k===0,top=k===2,y=[.945,4.981,8.945][k],s=top?y+2.262:y+2.494
 const hue=tint(glass,.923+.517*rand(2017*k+Math.round(32*x)+variety))
 if(f.med){
  a.box(0,s-.897,.032,w-.377,top?2.99:2.433,.091,tint(brick,.95),0,10)
  const offset=top?.306:.957
  if(!top){
   a.box(0,y+offset+.746,.1,1.172,1.561,.061,0x493a33)
   sash(a,0,y+offset+.718,.147,1.016,1.336,{divs:2,rows:1,frame,wood:frame,glass:hue,head:true,recess:.067,trim:.053,rail:.057})
   a.box(0,y+offset-.004,.152,1.256,.074,.263,stone)
   if(f.hi){
    a.box(0,y+offset+1.524,.112,1.341,.062,.148,tint(brick,1.07))
    a.box(0,y+offset+.711,.178,1.024,.048,.071,frame)
    a.box(0,y+offset+1.167,.208,1.033,.074,.087,frame)
    a.box(0,y+offset+.691,.211,.062,1.357,.081,frame)
    // Flat header of radial stretchers below the projecting brick arch.
    for(let j=-4;j<=4;j++){
     const d=j*.148
     a.bar([d,y+offset+1.526,.198],[d*1.11,y+offset+1.702,.198],.139,.115,tint(grey,.86+.22*rand(j+91)),10)
    }
    if(first&&!lateral&&variety===2){
     a.box(0,y+.595,.186,.993,.374,.054,0x6a282c)
     for(let r=-1;r<2;r++){
      a.panel(0,y+.601+r*.069,.222,r? .822:.751,.012,0xd1a89a)
     }
    }
    for(let s of [-1,1])a.box(.577*s,y+offset+.729,.154,.043,1.512,.102,tint(frame,.789))
    a.box(0,y+offset+1.439,.108,1.285,.067,.129,tint(grey,1.05))
   }
  }else{
   const v=w*.683
   sash(a,0,y+1.925,.125,v,1.896,{frame,wood:frame,glass:tint(hue,1.178),divs:4,rows:2,rise:.389,recess:.109,trim:.062})
   a.box(0,y+.524,.143,v+.094,.942,.11,0x544b42)
   if(f.hi){
    for(let i=0;i<10;i++){
     const u=(i-4.5)*v/10,h=tint(0xbca684,.815+.271*rand(i*4571+variety))
     a.box(u,y+.506,.223,.082,.819,.062,h)
     a.box(u,y+.441,.236,.111,.614,.087,h)
    }
    for(let j of [.109,.915])a.box(0,y+j,.229,v+.145,.076,.134,0x8e795d)
   }
  }
  if(top&&f.hi&&!lateral){
   for(let j=-4;j<=4;j++)a.box(j*.235,y+1.026,.189,.085,.119,.136,0xb99c74)
  }
  if(first&&f.hi){
   a.beam([0,.581,.01],[0,.581,.093],.184,tint(stone,.897),13,1,.16,true)
   a.beam([0,.581,.089],[0,.581,.099],.117,0x38322c,13,1,.113,true)
  }
 }else{
  a.panel(0,y+1.524,.102,top?2.17:1.087,top?2.411:1.475,hue,5)
 }
 archivolt(a,0,s,.089,w-.553,top?.609:.539,.246,tint(brick,1.071),{key,depth:.156,lip:.033,stretcher:true,segments:f.hi?19:0})
 if(f.med){
  for(let t of [-1,1]){
   a.box(t*(w/2-.154),(s+y)*.5,.117,.217,s-y+.128,.185,brick,0,10)
   a.box(t*(w/2-.18),s+.054,.193,.337,.086,.292,stone)
   a.box(t*(w/2-.167),s-.077,.124,.3,.098,.21,grey)
   if(f.hi)a.box(t*(w/2-.191),s-.162,.136,.241,.053,.199,edge)
  }
 }
 // Small upward lights at the base of each pilaster, not painted strips across the wall.
 if(f.med){
  a.box(0,y+.061,.191,top?1.768:1.27,.052,.044,0x82786b)
  if(f.hi)a.box(0,y+.092,.189,top?1.762:1.261,.012,.049,0xe1be7f,0,11)
  if(first&&f.hi)for(let t of [-1,1])a.box(t*w*.358,.126,.232,.179,.143,.175,iron)
 }
}
function frontage(f,w,n,wall=true,lateral=false){
 let d=w/n
 if(wall)f.box(0,6.274,-.21,w,14.16,.415,brick,0,10)
 f.box(0,.427,.022,w,1.318,.102,base,0,10)
 for(let h of [1.031,4.784,8.836,12.874])bands(f,w,h,h<2?.115:.21)
 f.box(0,13.057,.067,w+.027,.177,.38,grey)
 f.box(0,13.264,.195,w+.029,.171,.169,0x5d605a)
 if(f.med){
  f.box(0,13.183,.235,w+.029,.05,.126,0xb9b8ac)
  if(f.hi&&!lateral){
   const tiles=Math.round(w/.183)
   for(let j=0;j<tiles;j++){
    const x=w*((j+.5)/tiles-.5)
    f.beam([x,13.327,.097],[x,13.302,.405],.058,tint(0x565851,.749+.493*rand(j+5)),6,1,.063,true)
   }
  }
  if(!lateral)f.box(0,13.242,.284,w+.032,.025,.041,0x86a0a2,0,14)
 }
 if(!lateral||f.med){
  for(let i=0;i<n;i++){
   const x=d*(i+.5-n/2)
   for(let k=0;k<3;k++)splitWindow(f,x,k,d,i,lateral)
  }
 }
 for(let i=0;i<=n;i++){
  let x=(i-n/2)*d
  f.box(x,6.699,.081,.185,12.632,.185,brick,0,10)
  if(f.med){
   f.box(x,.598,.105,.269,1.043,.226,grey,0,10)
   f.box(x,12.708,.119,.294,.208,.246,stone)
   if(((lateral&&(i===2||i===n-1||i===3||i===0))||(!lateral&&((f.x<-2132&&i===2)||(f.x>=-2132&&i===3))))&&f.hi){
    f.pole(x,.344,.44,13.29,.046,0x979b9d,7)
    for(let y of [1.26,3.991,6.653,9.372,12.152])f.pole(x,.344,y,y+.064,.068,iron,7)
    f.beam([x,.443,.334],[x,.261,.674],.057,0x858689,6)
   }
  }
 }
}
const spanForColumn=(h,k)=>h-(k?1.229:1.074)
function triple(f,y,h,k){
 const f1=f.at(0,y,0)
 const centres=[[-2.071,.81,.414],[0,2.195,.509],[2.071,.81,.414]]
 const fanWall=0x837775
 if(k)f1.box(0,h*.5,-.27,G,h,.539,brick,0,10)
 for(let [x,w,r]of centres){
  const s=x===0,span=h-(k?(s?1.318:1.233):(s?1.108:1.128))
  if(!k){
   // Three fully open arches with a recessed glass entry behind.
   const j=f1.at(x,0,-.521)
   segmental(j,w,1.042,span,span+r,h,tint(brick,.883),grey,0,.136,undefined,10)
   const main=f1.at(x,0,-2.026)
   main.box(0,1.831,-.094,w+.039,3.671,.103,0x42362e)
   sash(main,0,1.652,0,w-.096,3.167,{frame,wood:frame,glass:0x61564d,trim:.074,divs:s?4:2,rows:1,rise:r,head:true,cap:s})
   if(s&&f.hi){
    for(let v of [-1,1])main.box(v*.127,1.223,.106,.033,.643,.081,0xbb945d)
    main.box(0,.284,.064,w,.478,.057,0x66342e)
    main.box(0,1.533,.078,.084,3.077,.089,0x492625)
    for(let t of [-1,1]){
     main.box(t*.959,1.43,.129,.115,2.818,.169,0x4b2c23)
     main.box(t*.919,.071,.132,.176,.126,.246,0x997152)
    }
   }
  }else{
   sash(f1,x,.532+(span+r-.532)*.5,.035,w,span+r-.532,{frame,wood:frame,glass:tint(fanWall,s?1.157:.926),trim:.067,divs:s?4:1,rows:k===1?4:3,rise:r,head:false,rail:.05,recess:.11})
   if(f.hi&&s){
    for(let t of [-1,1])f1.box(.584*t,span*.512+.092,.133,.066,span-.251,.069,frame)
    for(let j=-1;j<=1;j++){
     const y=j===0?r-.042:r*.794
     f1.box(j*w/4,span+y*.5,.077,.038,y,.043,frame)
    }
   }
  }
  archivolt(f1,x,span,.022,w+.057,r+.108,s?.248:.172,tint(brick,1.011),{key:s?key:0,ellipse:!s,depth:.208,lip:.034,stretcher:true,segments:f.hi?(s?25:16):0})
 }
 for(let s of [-1,1]){
  if(!k){
   f1.box(s*2.844,h/2,-1.563,.713,h,1.246,tint(brick,.83),0,10)
   f1.box(s*1.382,h/2,-2.056,.563,h,.182,frame)
   if(f.hi){
    f1.box(s*1.372,1.832,-1.125,.294,.698,.051,0x292a2b)
    f1.box(s*2.857,1.479,.182,.348,.537,.068,0x26272a)
    f1.box(s*2.857,1.75,.219,.256,.022,.02,0xc0a064)
    f1.box(s*2.857,1.443,.219,.231,.014,.016,0x968158)
    for(let i of [-1,0,1])f1.box(s*2.857,1.605+i*.054,.219,.147+i*.029,.013,.016,0xa0977f)
   }
   f1.box(s*((G/2+2.476)*.5),h/2,-.53,G/2-2.476,h,1.077,brick,0,10)
   f1.box(s*1.382,h/2,-.529,.571,h,1.062,brick,0,10)
  }
  const wing=f1.at(s*1.38,0,.066)
  column(wing,.391,spanForColumn(h,k),grey,stone)
  if(f.hi)for(let k of [-1,1])wing.box(.125*k,(h-.927)/2,.163,.045,h-1.533,.051,edge)
  f1.box(s*2.864,h/2,.018,.527,h,.248,tint(brick,1.03),0,10)
  if(f.med){
   f1.box(s*2.85,spanForColumn(h,k),.12,.55,.114,.224,stone)
   f1.box(s*2.911,.643,.133,.098,.142,.103,0xc8a777,0,11)
  }
 }
 if(!k){
  f1.box(0,3.862,-.639,G,.218,1.274,brick,0,10)
  f1.box(0,-.046,-1.063,G,.094,2.527,0xb7ae99)
  f1.box(0,3.522,-1.602,G,.22,1.296,0x695447)
  if(f.med){
   for(let q of [-1.98,-.604,.604,1.98])f1.pole(q,-1.38,3.354,3.427,.106,0xffe7ad,9,7)
   f1.box(0,3.238,-.377,.117,.235,.089,0xe1d7c7,0,7)
   f1.box(0,3.395,-.377,.143,.129,.103,0x645743)
  }
 }
}
function pediment(f){
 const profile=[[-3.196,12.87],[3.196,12.87],[3.196,14.105]]
 const n=f.hi?34:f.med?20:10
 for(let j=0;j<=n;j++){
  let x=2.86-j*5.72/n,t=x/2.86,h=14.132+1.545*Math.pow(1-abs(t)**1.81,2.24)
  profile.push([x,h])
 }
 profile.push([-3.196,14.105])
 panelSculpt(f,profile,-.447,.459,0x8c877f,grey,10)
 for(let j=3;j<3+n;j++){
  const [x,y]=profile[j],[X,Y]=profile[j+1]
  f.bar([x,y,.003],[X,Y,.003],.283,.091,0x59544c)
  if(f.hi)f.bar([x,y-.079,.064],[X,Y-.079,.064],.127,.074,0xb6afa0)
  if(f.med)f.bar([x,y+.012,.155],[X,Y+.012,.155],.048,.039,0x91a09d,14)
 }
 for(let s of [-1,1]){
  f.box(3.024*s,13.641,.016,.374,1.299,.399,grey,0,10)
  f.box(3.024*s,14.379,.007,.533,.169,.61,stone)
  if(f.med)f.box(3.024*s,14.463,.007,.449,.058,.485,grey)
 }
 clock(f,0,14.884,.07,.513,{minutes:8,hours:10,face:0xe6d194})
 f.text('新华书店',0,13.794,.18,4.754,1.146,0xc63436,0,{bold:true,neon:true,edge:true})
 if(f.med){
  for(const j of [-1,1]){
   f.box(j*3.032,14.526,.019,.492,.058,.516,0x716759)
   f.box(j*3.023,13.55,.163,.238,1.055,.179,0x8d8574,0,10)
   f.box(j*2.56,13.167,.18,.134,.167,.093,0xc2c1aa)
  }
 }
}
function entry(f){
 triple(f,.892,3.977,0);triple(f,4.869,4.028,1);triple(f,8.897,4.139,2)
 for(let v of [4.841,8.877,13.036])bands(f,G+.204,v,.32)
 for(let s of [-1,1]){
  f.box(s*(G/2-.103),6.522,.102,.257,12.945,.128,brick,0,10)
  f.box(s*3.091,.447,.056,.623,1.115,.424,base,0,10)
  if(f.med){
   f.box(s*3.061,.925,.102,.611,.149,.39,edge)
   // Offset downpipes return to the wall in stages at the projecting cornices.
   const x=s*3.486
   let last=[x,.199,-.361]
   for(let [y,z]of [[.392,-.424],[4.26,-.424],[4.46,-.209],[5.28,-.209],[5.449,-.424],[8.357,-.424],[8.643,-.214],[9.161,-.214],[9.339,-.424],[12.559,-.424],[12.775,-.202],[13.267,-.202]]){
    const p=[x,y,z]
    f.beam(last,p,.067,0x989c98,7);last=p
    if(f.hi&&y>3)f.pole(x,z,y-.067,y,.075,0x7f817d,7)
   }
   f.box(s*2.888,4.936,.399,.233,.106,.181,iron)
  }
 }
 f.block(0,1.142,6.57,2.242,-.517,.883,base,0xb4a997,0,9)
 if(f.hi)for(let k=-2;k<=2;k++)f.box(k*1.224,.893,2.137,1.211,.053,.261,0xbab0a4)
 if(f.hi)for(let s of [-1,1]){
  const p=f.at(s*2.834,1.021,1.026)
  p.box(0,.061,0,.217,.149,.215,0x584735)
  p.box(0,.147,-.036,.135,.036,.107,0xecd2ac,0,7)
 }
 stairs(f.at(0,0,4.227),6.466,.896,2.138,{c:0xb7b1a5,n:5,side:.043})
 for(let s of [-1,1]){
  const r=f.at(s*3.288,0,1.31,s>0?-PI/2:PI/2)
  r.profile([[-.405,6.621],[-.023,6.621],[.886,.113],[-.379,.112]],-.878,.878,0xada99b)
  for(let t of [-1,1])r.bar([t*.823,.913,.108],[t*.823,.025,6.606],.13,.099,0xa9a497)
 }
 if(f.med){
  // Later street videos show individual gold letters rather than the
  // event-era yellow board. Leave the pale brick band visible behind them.
  for(const y of [4.713,5.045])f.box(0,y,.324,2.794,.043,.074,0x714c2c)
  for(let j=-1;j<=1;j++){
   f.box(1.25*j,4.813,.338,.042,.481,.047,0x614f42)
   f.box(1.25*j,5.312,.483,.199,.084,.264,0x443c37)
   f.box(1.25*j,5.267,.511,.156,.022,.169,0xffdfa1,0,7)
  }
  f.text('前言后记',0,4.879,.472,2.924,.744,0xffbb4c,0,{edge:true,modern:true,neon:true})
  f.box(-3.44,2.583,-.251,.452,.641,.105,0xe2dfcb)
  f.box(-3.44,2.742,-.188,.44,.27,.052,0x35416e)
  for(const s of [-1,1]){
   const a=f.at(s*2.158,.902,1.34)
   a.box(0,.576,0,.386,1.116,.156,0x563124)
   a.box(0,.774,.086,.323,.592,.046,0xc8aa7d)
   a.box(0,.107,0,.56,.083,.414,0x493126)
  }
 }
 pediment(f)
}
function interior(f,width,n){
 // Internal windows surround the two lightwells.
 for(let i=0;i<n;i++){
  const u=width*((i+.5)/n-.5)
  for(let j=0;j<3;j++){
   f.panel(u,j*4+2.811,.026,width/n*.585,2.032,0x463633,5)
   if(f.hi){
    f.box(u,j*4+2.811,.052,.062,2.019,.062,frame)
    f.box(u,j*4+1.753,.058,width/n*.666,.093,.13,stone)
   }
  }
 }
}
function roofBody(f){
 let c=0x4e5050
 for(let s of [-1,1]){
  let g=f.at(0,13.214,s*(D/2-3.041),s===1?0:PI)
  pitch(g,W+.414,7.018,1.284,c,grey,false,3.494)
  // Segmental vents set through the tiled pitch, largely hidden in a street view.
  if(f.med&&s===-1)for(let j of [-1,1])for(let i of [5.491,11.133]){
   let q=g.at(j*i,.727,1.194)
   q.box(0,.11,-.237,1.296,.453,1.034,grey)
   q.panel(0,.15,.283,.872,.387,0x312f2a)
   if(f.hi)for(let j=-1;j<2;j++)q.box(0,.15+j*.106,.301,.91,.044,.077,0x866c5c)
   pitch(q.at(0,.348,-.082),1.471,1.261,.279,0x515657,0x888179,false,.046)
  }
  let q=f.at(s*(W/2-2.594),13.173,0,-s*PI/2)
  pitch(q,D-4.817,5.902,1.171,c,grey,false,.03)
 }
 pitch(f.at(0,12.984,0,PI/2),D-5.21,4.573,.983,0x595957,grey)
}
function shell(f){
 f.set(7,12)
 // The two side wings do not close off the entry arcade.
 for(let side of [-1,1]){
  let dx=(W+G)*.25*side,width=(W-G)/2
  let q=f.at(dx,0,D/2)
  q.box(0,6.191,-3.304,width,13.92,6.504,brick,0,10)
  frontage(q,width,5)
  const end=f.at(side*W/2,0,0,-side*PI/2)
  end.box(0,6.154,-2.695,D-.894,14.023,5.37,brick,0,10)
  frontage(end,D,7,true,true)
  const iw=(W-2*5.394-4.436)*.5,x=side*(iw*.5+2.218)
  f.box(x,1.043,0,iw+.109,.147,10.069,0x837f75)
  if(f.med){
   interior(f.at(x,0,D/2-6.583,PI),iw,4)
   interior(f.at(x,0,-D/2+5.944),iw,4)
   interior(f.at(side*(W/2-5.413),0,0,side*PI/2),10.43,4)
   interior(f.at(side*2.24,0,0,-side*PI/2),10.43,4)
  }
 }
 f.box(0,6.16,D/2-4.101,G+.04,13.997,4.964,grey,0,10)
 f.box(0,6.037,0,4.441,13.841,D-4.49,grey,0,10)
 f.box(0,6.193,-D/2+3.067,W-.52,13.86,5.686,brick,0,10)
 frontage(f.at(0,0,-D/2,PI),W,11,true,true)
 entry(f.at(0,0,D/2+.698))
 roofBody(f)
}
function plaza(f){
 const curve=(s)=>15.32+.287*Math.min(13,Math.max(0,s-11.5))
 const left=(s)=>Math.max(-25.23,-33+.59*(s-16))
 // Follows the fall towards Renmin Lu. Every longitudinal strip has a joint.
 const n=f.hi?30:8
 const pp=(u,s)=>[u,Math.max(f.hill(u,s)+.153,.047-.018*(s-12)),s]
 for(let i=0;i<n;i++){
  const a=11.17+22.538*i/n,b=11.17+22.538*(i+1)/n
  const p=[pp(left(a),a),pp(left(b),b),pp(curve(b),b),pp(curve(a),a)]
  f.face(p,tint(0xc4bfb5,i%7===2?.923:1),9)
 }
 // Preserve the open passage on the bookstore's right. A separate strip
 // follows the terrain between the last bay and the set-back apartments.
 const sidePoint=(u,v,dy=0)=>[u,f.hill(u,v)+.127+dy,v]
 for(let j=0;j<34;j++){
  const a=-11.95+j*1.217,b=a+1.211
  const strip=(left,right,tone,dy=0)=>{
   const point=(x,v)=>sidePoint(x,v,dy)
   f.face([point(left,a),point(left,b),point(right,b),point(right,a)],tone,9)
  }
  const low=a>11.17?curve(a)-.14:18.921
  strip(low,19.814,0xaaa79d)
  strip(19.823,20.027,0x716e63,.01)
  strip(20.043,22.033,j%5===0?0xaaa495:0xb4afa3)
  strip(22.041,24.074,j%3===1?0xb7b2a6:0xb3afa3)
  strip(24.081,25.41,0xaaa698)
  if(f.hi&&j%4===1){
   for(let i=0;i<5;i++){
    const z=a+.17+.077*i
    f.box(19.927,f.hill(19.927,z)+.143,z,.152,.021,.022,0x44453e)
   }
  }
 }
 // Tree and low circular stone surround visible at the southern edge of the forecourt.
 const x=-7.906,z=29.511,y=pp(x,z)[1]
 let g=f.at(x,y,z)
 g.lathe(0,0,[[-.329,2.419],[.065,2.424],[.342,2.285],[.395,2.442],[.471,2.426],[.476,2.132]],0x6b6c65,f.med?28:16,1,true)
 g.pole(0,0,.478,.49,1.991,0x68634e,f.med?27:14)
 g.tree(0,0,.459,10.186,5,1.011,.872)
 // The small supported tree at the corner appears in the 2022 side photograph.
 // Keep it south of the last bay and clear of the later façade sightline.
 const t=f.at(-21.15,pp(-21.15,14.11)[1],14.11)
 t.tree(0,0,.012,5.956,2,.824,.719)
 if(f.med){
  t.pole(0,0,-.028,.063,.939,0x7e7d71,16)
  t.pole(0,0,.053,.064,.797,0x685640,16)
  for(let j=0;j<3;j++){
   const a=j*2*PI/3
   t.beam([.804*cos(a),.055,.804*sin(a)],[.083*cos(a),1.86,.083*sin(a)],.039,0x79705a,6)
   g.beam([1.791*cos(a),.426,1.791*sin(a)],[.124*cos(a),3.639,.124*sin(a)],.042,0x9e916b,6)
  }
 }
 // 碑身与金字的比例参见 vlog-164，位置据 front-detail 和正面照反投影。
 const m=f.at(8.053,.029,11.969)
 m.box(0,.141,0,1.462,.298,.752,0x464743)
 m.box(0,.339,0,1.342,.136,.642,0x575751)
 m.box(0,.913,0,1.167,1.066,.344,0x3c3c37)
 if(f.med){
  m.box(0,1.463,0,1.215,.058,.38,0x54504b)
  m.text('安徽省文物保护单位',0,1.281,.181,1.003,.072,0xb19257)
  m.text('安徽劝业场旧址',0,1.022,.181,.859,.103,0xc2a646)
  for(let i of [-1,1])m.box(.656*i,.167,0,.146,.151,.646,0x515048)
 }
 if(f.med){
  // Four narrow stone ribbons and staggered slabs in the entrance apron.
  const band=(l,r,a,b,c,up)=>{
   const pt=(u,v)=>{
    const [x,y,z]=pp(u,v)
    return [x,y+up,z]
   }
   const n=Math.ceil((b-a)/1.32)
   for(let j=0;j<n;j++){
    const start=a+(b-a)*j/n,end=a+(b-a)*(j+1)/n
    f.face([pt(l,start),pt(l,end),pt(r,end),pt(r,start)],c,9)
   }
  }
  for(const s of [-1,1]){
   for(const w of [3.414,3.719,13.647])band(s*w-.058,s*w+.058,16.424,33.69,0x89857d,.022)
   for(let j=0;j<8;j++){
    const u=s*(4.77+j*1.277)
    band(u-.518,u+.518,16.391,16.657,0x847e73,.024)
   }
  }
  for(const v of [19.713,26.349,32.923]){
   band(-16.583,15.29,v,v+.12,0x7d776d,.027)
   band(-16.583,15.29,v+.161,v+.251,0x988f82,.027)
  }
  for(let i=0;i<38;i++){
   const a=i*PI/19,box=g.at(-2.321*sin(a),.485,2.321*cos(a),a)
   box.box(0,0,0,.361,.078,.309,tint(0x999284,.899+.179*rand(i)))
  }
  // Discreet ground uplights at the unoccupied pilaster bases.
  for(let k of [-1,1])for(let i=0;i<3;i++){
   const a=f.at(k*(11.147+i*3.08),.113,11.908)
   a.box(0,.043,0,.426,.085,.221,0x39383a)
   a.box(0,.088,-.029,.322,.031,.145,0xffdca1,0,7)
  }
 }
 if(f.hi)for(let i=0;i<3;i++)m.box(.237,.639-.076*i,.174,.461-i*.055,.014,.013,0x816844)
}
function real(u,y,v){return [ox+cos(A)*u-sin(A)*v,Y+y,oz+sin(A)*u+cos(A)*v].map(x=>+x.toFixed(3))}
export default [{id:'quanye',title:'劝业场旧址',category:'老建筑',area:'人民路步行街',keywords:'新华书店 安庆劝业场 安徽劝业场 近代建筑 书局 人民路',origin:[ox,Y,oz],a:A,focus:real(0,7.5,11.23),
 pose:[-2096.431,29.683,2422.983,-2133.129,32.469,2411.904,42],range:42,priority:3,near:151,medium:525,maxDistance:2570,
 story:'人民路的青砖楼正面排着十一开间，走近能看到三联拱门和钟面。这里曾是安徽劝业场，后来成了许多安庆人熟悉的新华书店。',dimensions:'砖木三层，按轮廓估计面宽约 38 米、进深约 23 米',detail:'以正面、侧面和街拍视频核对拱窗。钟墙约高 16 米，天井、背面和气窗按公开介绍与俯视影像推定。钟面时间固定。',build:f=>{shell(f);plaza(f)}}]
