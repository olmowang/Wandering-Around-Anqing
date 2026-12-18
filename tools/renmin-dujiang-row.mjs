// Four ordinary footprints around one through-lane. Roof hues and light
// continuous balcony bands follow two separate aerials; no tenancy claims.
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
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*span
   for(let l=0;l<levels;l++){
    const y=y0+(l+.58)*rise
    const width=min(2.55,span*.66),tall=rise*.47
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
