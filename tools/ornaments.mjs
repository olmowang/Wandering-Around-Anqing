// Hand-built relief profiles, in wall coordinates facing +Z.
// Relief motifs are original simplified curves. No imagery is included in these assets.
import {PI,TAU,sin,cos,tint,circle,step,rect,triangles,clamp,hypot} from './architecture.mjs'
export function bevel(w,d,r=.035){
 const x=w*.5,z=d*.5
 return [[-x+r,z],[x-r,z],[x,z-r],[x,-z+r],[x-r,-z],[-x+r,-z],[-x,-z+r],[-x,z-r]]
}
export function plinth(f,w,d,y,Y,c,r=.032,flag=1){
 f.prism(bevel(w,d,r),y,Y,c,tint(c,1.034),flag)
}
export function taper(f,y,Y,w,d,W,D,c,r=.034,flag=1){
 f.loft(bevel(w,d,r),bevel(W,D,r),y,Y,c,flag,true)
}
export function oval(f,x,y,z,rx,ry,rz,c,n=8,flag=1,fall=.0){
 const bands=n<=5?3:n<9?4:6
 const pt=(j,i)=>{
  let a=PI*(j/bands-.5),b=TAU*i/n
  return [x+rx*cos(a)*sin(b),y+ry*sin(a),z+rz*cos(a)*cos(b)+fall*sin(a)]
 }
 for(let j=0;j<bands;j++)for(let i=0;i<n;i++){
  const P=[pt(j,i),pt(j,i+1),pt(j+1,i+1),pt(j+1,i)]
  f.face(j==0?[P[0],P[2],P[3]]:j==bands-1?P.slice(0,3):P,c,flag)
 }
}
export function scroll(f,x,y,z,rad,co,r=.021,phase=0,s=1,loops=1.24,n=13,flat=.89){
 let last
 for(let j=0;j<=n;j++){
  const t=j/n,a=phase+t*TAU*loops,R=rad*(1-.857*t)
  const q=[x+s*R*cos(a),y+flat*R*sin(a),z+r*.48*t]
  if(last)f.beam(last,q,r*(1-t*.52),co,4,1,r*(1-t*.52))
  last=q
 }
}
export function stroke(f,pts,c,r=.027,end=r,n=4){
 for(let i=1;i<pts.length;i++){
  let delta=(end-r)/(pts.length-1)
  f.beam(pts[i-1],pts[i],r+(i-1)*delta,c,n,1,r+i*delta)
 }
}
export function panelSculpt(f,p,z,d,c,k=tint(c,.87),flag=1){
 // An arbitrary concave profile in the local XY plane.
 const P=v=>[v[0],v[1],z],Q=v=>[v[0],v[1],z+d]
 for(const t of triangles([p])){f.face(t.map(Q),c,flag);if(d>.18)f.face(t.map(P).reverse(),k,flag)}
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length]
  f.face([P(a),P(b),Q(b),Q(a)], k,flag)
 }
}
export function reliefBird(f,s,c){
 const g=f.at(s*1.354,5.005,.194)
 const edge=(ps,r=.019,end=.007,co=c,z=.042)=>stroke(g,ps.map(([x,y])=>[s*x,y,z]),co,r,end)
 // A pair of outward-turning phoenixes. Wing tips rise to the upper rail.
 panelSculpt(g,[[-.19,-.146],[-.043,-.086],[.018,.058],[-.067,.157],[-.104,.112],[-.254,.146],[-.092,.2],[-.022,.24],[.075,.216],[.134,.1],[.114,-.051],[.052,-.151],[-.104,-.218]].map(([x,y])=>[s*x,y]),0,.036,c)
 for(let k=0;k<4;k++){
  const r=.029*k
  edge([[.034,-.165+r],[.214,-.053+r],[.31,.071+r*.9],[.319+r,.193+r],[.328+r,.241+r]],.025,.008)
  edge([[-.029,-.041+r],[-.178,.019+r],[-.234,.106+r],[-.273-r*.3,.224+r*.5]],.021,.008)
  edge([[-.116,-.158-r*.254],[.072,-.223-r*.51],[.232,-.182-r],[.374,-.132-r],[.439,-.045-r]],.016,.005)
 }
 edge([[-.058,.19],[.087,.28],[.25,.193]],.019,.009)
 oval(g,-s*.02,.184,.049,.017,.019,.012,0x716d61,6)
 scroll(g,s*.407,-.071,.023,.099,c,.022,.12,-s)
 scroll(g,-s*.273,-.222,.026,.085,c,.022,.1,s)
}
export function hangingLion(f,base=0xb2b1aa){
 // Photograph 01. Upside down, rump at head of incised harness, paws meet foot block.
 const ash=tint(base,.87),light=tint(base,1.093),dark=tint(base,.594),shadow=tint(base,.417)
 const h=f.hi,n=h?10:6
 const rings=[[.205,.28,.219,.124],[.397,.274,.253,.154],[.738,.271,.249,.212],[1.014,.236,.228,.163],[1.197,.23,.239,.143],[1.375,.202,.267,.128],[1.638,.197,.232,.119],[1.679,.159,.16,.107]]
 for(let i=1;i<rings.length;i++){
  const a=rings[i-1],b=rings[i],p=([y,x,z,r])=>circle(0,z,x,n,0,r)
  f.loft(p(a),p(b),a[0],b[0],i===5?ash:base)
 }
 // Forelegs and one tilted paw resting on a ball.
 for(const s of [-1,1]){
  f.beam([.188*s,.411,.279],[.213*s,.069,.47],.111,ash,n,1,.077,true)
  oval(f,.197*s,.069,.49,.096,.073,.111,base,n)
  if(h)for(let j=-1;j<=1;j++)oval(f,.199*s+j*.051,.049,.588,.028,.044,.045,light,6)
 }
 oval(f,-.036,.108,.494,.135,.116,.13,ash,n)
 oval(f,.051,.199,.528,.164,.068,.102,base,n,1,-.022)
 if(h)for(let j=0;j<4;j++)oval(f,.051*j-.035,.208,.617,.033,.043,.029,light,6)
 oval(f,0,.582,.396,.277,.267,.238,base,n)
 oval(f,0,.477,.557,.197,.109,.1,ash,n)
 oval(f,0,.49,.632,.176,.064,.026,shadow,n)
 for(let s of [-1,1]){
  oval(f,s*.202,.74,.449,.07,.078,.074,base,7)
  oval(f,s*.095,.655,.601,.086,.036,.051,dark,7)
  oval(f,s*.094,.652,.64,.042,.028,.017,light,6)
  oval(f,s*.11,.566,.627,.12,.059,.062,base,7)
  const line=(a,r=.023,t=r,c=light)=>stroke(f,a.map(([x,y,z])=>[x*s,y,z]),c,r,t,5)
  line([[.01,.694,.613],[.069,.711,.629],[.127,.713,.611],[.171,.702,.606],[.215,.663,.548]],.035,.022,base)
  line([[0,.448,.655],[.137,.446,.633],[.177,.456,.619],[.207,.488,.581]],.028,.017,light)
  if(!h)continue
  line([[.015,.574,.68],[.092,.536,.688],[.158,.538,.674],[.215,.561,.623]],.02,.015,light)
  line([[0,1.348,.408],[.084,1.345,.391],[.191,1.269,.361],[.22,1.23,.297]],.029,.017,ash)
  line([[0,1.31,.408],[.084,1.31,.388],[.191,1.232,.37],[.22,1.196,.297]],.013,.007,light)
  line([[.05,1.57,.357],[.082,1.373,.38],[.112,1.329,.369]],.027,.016,base)
  line([[.114,1.6,.333],[.143,1.429,.35],[.159,1.36,.329]],.023,.017,base)
  for(let j=0;j<5;j++){
   const a=.505*j-.82,x=s*(.254-.045*Math.abs(a)),y=.572+.238*sin(a),z=.39+.082*cos(a)
   oval(f,x,y,z,.083,.072,.111,ash,7)
   scroll(f,x,y,z+.098,.062,light,.018,PI/2,s,1.16,11)
  }
  for(let j=0;j<4;j++){
   let y=.855+.125*j
   line([[.004,y-.042,.411],[.123,y+.009,.389],[.181,y+.04,.327]],.012,.006,tint(base,.964))
  }
  scroll(f,s*.111,1.374,.377,.045,light,.014,.9,s)
  scroll(f,s*.128,.796,.54,.063,base,.016,.36,s)
 }
 oval(f,0,.608,.653,.085,.052,.052,light,8)
 if(h){
  for(let s of [-1,1])oval(f,s*.037,.605,.696,.021,.014,.01,dark,6)
  for(let i=0;i<4;i++)oval(f,0,.86+.12*i,.412,.026,.028,.026,light,6)
  f.beam([0,1.425,.371],[0,1.665,.341],.048,light,7,1,.037,true)
 }
}

// Stone guardian viewed from the front. Body is seated, head tilted towards the entry.
export function guardian(f,s,c=0xbbbab2){
 const light=tint(c,1.114),mid=tint(c,.891),shade=tint(c,.628),low=tint(c,.403)
 const n=f.hi?10:7,b=f.at(0,.476,0)
 plinth(f,1.329,1.523,.004,.142,mid)
 plinth(f,1.194,1.392,.129,.422,c)
 taper(f,.387,.515,1.187,1.387,1.351,1.589,light)
 // Hindquarters and the canted spine.
 oval(b,0,.46,-.155,.538,.529,.572,c,n)
 oval(b,0,.97,-.124,.436,.729,.426,c,n,1,.166)
 oval(b,0,1.298,.056,.513,.445,.45,c,n,1,.082)
 const head=b.at(0,1.686,.256,.139*s)
 oval(head,0,.016,0,.476,.431,.42,c,n)
 oval(head,0,-.068,.377,.322,.196,.143,mid,n)
 oval(head,0,-.046,.409,.273,.105,.138,shade,n)
 oval(head,0,.022,.487,.174,.074,.106,c,n)
 for(let k of [-1,1]){
  const x=k*.337
  oval(b,x,.379,-.291,.269,.324,.439,mid,n)
  oval(b,x*.827,.817,.236,.178,.466,.177,c,n,1,-.092)
  b.beam([x*.812,.817,.246],[x,.188,.501],.162,c,n,1,.119,true)
  oval(b,x,.131,.54,.157,.106,.211,light,7)
  oval(head,k*.177,.146,.362,.133,.077,.075,shade,n)
  oval(head,k*.175,.148,.409,.073,.054,.049,light,6)
  oval(head,k*.124,-.018,.484,.117,.064,.083,c,7)
  oval(head,k*.353,.165,-.01,.153,.181,.143,mid,7)
  if(f.hi){
   stroke(head,[[.024*k,.17,.415],[.139*k,.246,.398],[.254*k,.213,.37],[.319*k,.165,.314]],light,.054,.031)
   stroke(head,[[0,-.198,.477],[k*.123,-.193,.479],[k*.247,-.161,.431],[k*.299,-.108,.365]],light,.029,.022)
   for(let j=-1;j<=1;j++)oval(b,x+.075*j,.09,.685-j*j*.023,.045,.061,.067,light,6)
   for(let j=0;j<7;j++){
    let a=PI*.92*(j+.35)/7,X=k*.413*sin(a),Y=.438*cos(a)
    oval(head,X,Y,.18,.119,.116,.166,c,7)
    scroll(head,X,Y,.334,.086,light,.017,.27,k,1.13,10)
   }
   for(let j=0;j<6;j++){
    let a=(j+.5)*.311
    oval(b,k*.437*sin(a),1.103-.062*cos(a),.062+.381*cos(a),.078,.067,.086,mid,6)
   }
   stroke(b,[[x*1.37,.619,.206],[x*1.379,.894,.268],[x*1.263,1.048,.273],[x*.838,1.192,.331]],light,.033,.042)
  }
 }
 oval(b,0,.908,.49,.119,.146,.079,mid,7)
}
