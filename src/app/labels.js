const collide=(a,b,gap=7)=>a[0]<b[2]+gap&&a[2]>b[0]-gap&&a[1]<b[3]+gap&&a[3]>b[1]-gap
const {abs,min,max,hypot,round}=Math
const pads=document.querySelectorAll('[data-avoid]')
// A label never takes the space needed by a directory, a control or the
// current building. Anchor coordinates remain geographic. Only the leader
// orientation changes in a busy view.
export function annotations(guide){
 const {env,scope,places,chart}=guide
 const root=document.getElementById('labels'),p=env?.at.clone()
 let last=-1e4,dirty=true,wasMode='',wasMoving=false
 const markers=places.map(m=>{
  const b=document.createElement('button')
  b.className='poi';b.dataset.place=m.id;b.hidden=true
  const s=document.createElement('span');s.textContent=m.title
  b.append(s);b.addEventListener('click',()=>guide.visit(m));root.append(b)
  b.addEventListener('contextmenu',e=>{e.preventDefault();guide.commentPlace(m)})
  return {m,b,s}
 })
 function position(item,w,h,flat){
  const {m}=item
  if(flat){
   const [x,y]=chart.project(m.focus[0],m.focus[2])
   return {item,x,y,d:hypot(x-w/2,y-h/2)}
  }
  const {x:cx,y:cy,z:cz}=env.camera.position
  const home=env.rig.target==='home'
  if(env.rig.closeUp===m.id||env.rig.closeUp==='daopashi'&&m.id==='lanterns'||env.rig.closeUp==='lanterns'&&m.id==='daopashi')return
  if(home&&!['zhenfeng','roadbridge'].includes(m.id))return
  if(guide.selected?.id===m.id&&!m.approx)return
  if(env.rig.walker&&['daopashi','lanterns'].includes(m.id)&&env.rig.walker.path.id==='dao')return
  if(env.rig.walker&&m.id==='qianpailou'&&env.rig.walker.path.id==='qian')return
  if(m.approx&&guide.selected?.id!==m.id)return
  if(guide.selected?.kind==='place'&&!env.rig.walker&&!m.approx)return
  const [x,yy,z]=m.anchor
  const y=home&&m.id==='zhenfeng'?(w<751?83.15:62.3):yy
  const d=hypot(cx-x,cz-z,cy-y)
  if((d>(m.distant?3650:2080)&&cy<380)||d<min(14,m.range*.29))return
  // A sign on the skyline has no useful attachment point through a tree
  // canopy or at ankle height. Keep street annotations local to the walk.
  if(env.rig.walker&&(m.distant||d>(m.id==='zhenfeng'?350:172)))return
  if(cy<31&&m.distant)return
  p.set(x,y,z).project(env.camera)
  if(p.z>1||p.z<0||p.x<-.992||p.x>.992||p.y<-1||p.y>1)return
  if(!home&&!scope.open(cx,cz,x,y,z,cy,m.id==='yingjiang'?68:8.5))return
  const takeLeft=home&&m.id==='zhenfeng'&&w>750
  return {item,x:w*(p.x+1)*.5-(takeLeft?h*.053:0),y:h*(1-p.y)*.5,d}
 }
 function show(t=performance.now(),force=false){
  const flat=guide.mode==='map',home=!flat&&env?.rig.target==='home'
  const moving=!flat&&(env?.rig.moving||env?.rig.flying)
  if(!force&&!dirty&&wasMode===guide.mode){
   if(!moving&&!wasMoving)return
   if(moving&&t-last<47)return
  }
  dirty=false;wasMoving=moving;wasMode=guide.mode;last=t
  if(!guide.names||guide.panel||guide.tour||guide.menu||env?.rig.flying){
   root.hidden=true;return
  }
  root.hidden=false
  const w=innerWidth,h=innerHeight,small=w<=750
  const pieces=[]
  for(const el of pads){
   if(el.hidden)continue
   const r=el.getBoundingClientRect()
   if(r.width>0&&r.height>0)pieces.push([r.left,r.top,r.right,r.bottom])
  }
  const dots=[]
  for(let m of markers){const pos=position(m,w,h,flat);if(pos)dots.push(pos)}
  const key=guide.selected?.id
  const bias=a=>{
   const m=a.item.m
   if(m.id===key)return -1e6
   const main=['zhenfeng','roadbridge','daopashi','dananmen','greywater','qiaolou'].includes(m.id)
   return a.d*(main?.67:1)+(m.id==='lanterns'?45:0)
  }
  dots.sort((a,b)=>bias(a)-bias(b))
  const kept=new Set()
  const maxItems=env?.rig.walker?2:flat?small?7:14:small?4:8
  for(const {item,x,y} of dots){
   if(env?.rig.walker&&!flat&&x>w*.33&&x<w*.67&&y>h*.27&&y<h*.69)continue
   if(kept.size>=maxItems||x<6||x>w-6||y<8||y>h-6)continue
   const {b,m}=item
   const sw=m.title.length*(small?12.28:12.64)+(small?29:33),sh=small?26:28
   const candidates={above:[x-sw*.5,y-sh-14],leftSide:[x-sw-24,y-sh*.5],rightSide:[x+24,y-sh*.5]}
   let order=['above','leftSide','rightSide']
   if(home&&m.id==='zhenfeng')order=small?['above']:['leftSide']
   if(home&&m.distant){if(small&&w/h<.73)continue;order=['above','rightSide','leftSide']}
   for(const side of order){
    const [a,c]=candidates[side],box=[min(x-5,a),min(y-5,c),max(x+5,a+sw),max(y+5,c+sh)]
    if(box[0]<6||box[1]<7||box[2]>w-6||box[3]>h-6||pieces.some(v=>collide(v,box,9)))continue
    if(flat&&m.id!==key&&chart.letters?.some(v=>collide(v,box,1))&&chart.scale>1.46)continue
    b.hidden=false
    b.className='poi '+side+(m.id===key?' selected':'')
    b.style.transform='translate3d('+round(a)+'px,'+round(c)+'px,0)'
    b.style.width=round(sw)+'px';b.firstChild.style.width='100%'
    pieces.push(box);kept.add(item);break
   }
  }
  for(const m of markers)if(!kept.has(m))m.b.hidden=true
 }
 return {show,refresh(){dirty=true;show(performance.now(),true)}}
}
