// Four ordinary footprints around one through-lane. Roof hues and light
// continuous balcony bands follow two separate aerials; no tenancy claims.
import {ac,rails,sash,shops} from './street-walls.mjs'
import {min,max,round,polyArea,tint} from './architecture.mjs'
const directed=p=>polyArea(p)<0?p:[...p].reverse()
export function dujiangRow({f,h,lv,base,wall,roof,rings,opts}){
 const p=directed(rings[0].map(p=>f.inv(...p)))
 const frontRow=opts.front,cap=h-.25,levels=max(1,lv)
 const y0=max(0,base),rise=(cap-y0)/levels
 const main=frontRow?0xbfa995:wall,metal=frontRow?0xb8aa98:0xafa79a
 const fascia=0xd1c1a5,shadow=0x615e57,glass=0x596463
 const top=frontRow?0x766255:roof
 f.prism(p,base,cap,main,top)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  const street=e.c>.65
  e.box(0,cap+.025,0,e.width+.04,.20,.19,metal,0,1,true,top)
  const n=max(1,round(e.width/(street?5.4:5.8))),span=e.width/n
  if(street&&frontRow){
   const list=[0x9e402c,0x2a537b,0xa33d24,0x376856,0x2b5075,0x813326]
   shops(e,-e.width*.5+.131,e.width*.5-.153,n,rise+.205,list,i)
   for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*span
    e.text(['餐 馆','面 店','五 金','日 杂','修 理','茶 叶'][(i+j)%6],x,rise-.349,.563,min(2.975,span*.583),.449,0xf2e8d2,0,{bold:true})
   }
  }
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*span
   for(let l=street&&frontRow?1:0;l<levels;l++){
    const y=y0+(l+.58)*rise
    const width=min(2.55,span*.66),tall=rise*.47
    if(street&&frontRow&&(j+i)%4!==0){
     const w=span-.712
     const q=e.at(x,y,.051)
     q.box(0,-.323,.438,w,2.448,.937,metal)
     q.box(0,-1.034,.483,w+.191,.866,1.026,0xb8ad99)
     sash(q,0,.104,.91,w-.142,1.823,5,0x9c9d93,0x565650,{sill:.141,shade:l%2?0x65605b:0})
     rails(q,0,1.219,-.858,w+.073,1.702,.237,0x505251)
     if((j+l)%3===1)ac(q,w*.274,-1.252,1.013)
     if(l===levels-1)q.box(0,1.497,-.017,w+.411,.229,2.47,0xd2c5a5)
     continue
    }
    e.panel(x,y,.065,width,tall,glass)
    e.panel(x,y,.105,.075,tall,metal)
    const balcony=street&&l>0&&(j+(opts.east?1:0))%3!==2
    if(balcony){
     const bh=y-tall*.5-.13
     e.box(x,bh,.30,width+.23,.13,.71,fascia)
     e.panel(x,bh+.32,.64,width+.18,.42,0xa39b87)
     e.panel(x,bh+.56,.66,width+.23,.075,fascia)
     if(j%3===0)e.box(x-width*.55,y+.08,.24,.20,rise-.22,.47,tint(main,.88))
    }else if(l>0)e.box(x,y-tall*.50-.11,.05,width+.09,.11,.16,shadow)
   }
  }
 }
 // Local roof variation is deliberately understated and never a new story.
 const c=p.map(v=>[v[0]*.94,v[1]*.86])
 f.prism(c,cap+.002,cap+.055,metal,top)
}
