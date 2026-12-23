import {rand,tint} from './street-walls.mjs'
const {min,max,round}=Math
const metal=0xa5a49c
const signs={
 local:[0x9d382d,0x2d5779,0x705445,0x38483f,0x88463c,0x345d4c,0x8d2c2c,0x353840,0xb3782f],
 cool:[0x1e507d,0x2e608c,0x3b4245,0x883f33,0x1f4881],
 earth:[0x3a3734,0x85402e,0x875141,0x443838,0x394440],
 green:[0x346949,0x3f625c,0x676966,0x49453f],
 red:[0x882819,0x9f332b,0x385782,0x9b3432,0x8a5d2c],
 navy:[0x244379,0x2c4875,0x334268],
 charcoal:[0x48413e,0x343d41,0x393739,0x58483d]
}
// A single rail and glass strip cover a whole bay. The project's procedural
// window finish handles the far walls, including their evening lighting.
export function glazing(q,x,y,z,w,h,n,c,bar=metal){
 q.panel(x,y,z,w,h,c,5)
 for(let i=1;i<n;i++)q.panel(x+w*(i/n-.5),y,z+.021,.054,h,bar)
 q.panel(x,y+h*.241,z+.024,w,.062,bar)
}
// Louvred rolling shutters, glazed doors and a few fabric awnings. Text
// describes examples of goods visible along the row, not named tenants.
export function shops(q,loose,top,opts,seed,signsKey=opts.fascia,span=5.41){
 const w=q.width,n=max(1,round(w/span)),palette=signs[signsKey]||signs.local
 const parts=Array.from({length:n},(_,j)=>.82+.37*rand(seed+j*593))
 const unit=w/parts.reduce((s,v)=>s+v,0)
 let left=-w/2
 for(let j=0;j<n;j++){
  const width=unit*parts[j],x=left+width*.5
  left+=width
  const t=seed+83*j,low=q.hill(x,.365)+.242,tall=top-low
  if(tall<1.55||width<1.08)continue
  const b=q.at(x,low,0),band=min(1.17,tall*.281),h=tall-band
  const tone=palette[(seed+j)%palette.length],shut=rand(t+91)<.146
  const depth=loose?.362:.227
  b.block(0,depth*.49,width-.054,depth+.075,-.285,.028,0x8d857d,0xb1a796)
  b.block(-width*.5+.102,.095,.179,.242,-.212,tall,0xc5bfae)
  if(shut){
   b.panel(.082,h*.5,.092,width-.278,h,0x87817a)
   for(let l=1;l<10;l++)b.panel(.082,h*l/10,.112,width-.272,.037,0x685f5a)
  }else{
   const v=width-.286
   glazing(b,.077,h*.504,.073,v,h*.984,max(2,round(v/1.25)),tint(0x485659,.78+.29*rand(t)),0x8a8277)
   b.panel(.074,h*.396,.115,v,.078,tint(tone,1.38))
   b.panel(.074,.131,.118,v,.196,0x53504b)
   if(v>3.34&&rand(t+103)<.517){
    // Recessed display beside the door: shelves, boxed stock, narrow valance.
    const side=rand(t+11)<.5?-1:1,xx=v*.325*side
    const width=v*.247
    b.panel(xx,h*.462,.146,width,h*.731,0x39372f)
    b.box(xx,h*.811,.187,width+.05,.176,.149,0xb3a894)
    for(let k=0;k<3;k++){
     const y=h*(.157+k*.214)
     b.panel(xx,y,.186,width,.062,0x938579)
     for(let l=-1;l<=1;l++){
      const v1=.128+rand(t+113*k+11*l)*.234
      b.panel(xx+width*l*.301,y+.039+v1*.5,.169,width*.245,v1,[0xae7555,0xbca677,0x777e7e,0xa69680][(k+t+l+1)%4])
     }
    }
   }
   if(v>2.68){
    b.panel(0,h*.466,.145,.065,h*.892,0x988f7d)
    for(const k of [-1,1])b.panel(.102*k,h*.432,.182,.039,.59,0xd1be91)
    if(rand(t+37)<.31&&rand(t+103)>=.517){
     const X=v*.306
     b.panel(X,h*.502,.144,v*.239,h*.51,tone)
     for(let m=-1;m<=1;m++)b.panel(X,h*(.524+.088*m),.177,v*(m?.126:.173),.047,0xd3c9b6)
    }
   }
  }
  b.box(0,h+band*.5,depth*.532,width-.044,band,depth,tone,0,rand(t+2)<.18?11:1)
  b.panel(0,h+.058,depth*1.032+.019,width-.076,.052,tint(tone,1.483))
  if(width>2.43&&opts.labels?.length&&(!shut||j%3===1)){
   const txt=opts.labels[(seed+j)%opts.labels.length]
   b.text(txt,0,h+band*.519,depth*1.032+.046,min(width*.736,txt.length*.813+.45),min(band*.663,.78),
    (seed+j)%5?0xefe8d4:0xf1cb82,0,{modern:j%3!==1,edge:true})
  }
  if(loose&&rand(t+8)<.226&&h>2.423){
   const a=width*.46
   b.face([[-a,h,.15],[-a,h-.225,1.021],[a,h-.225,1.021],[a,h,.15]],tone)
   b.panel(0,h-.317,1.028,2*a,.187,tint(tone,.84))
  }
 }
 q.box(0,top+.056,.185,w,.118,.454,0xc5bdac)
}
