// Start binary packets early. Some WebKit builds download an as=fetch
// preload twice. Pass the actual fetch promise to the reader instead.
;(()=>{
 const pending=new Map(),key=Symbol.for('anqing.packets')
 globalThis[key]=pending
 function warm(src){
  const request=fetch(src).then(r=>r.ok?r:null,()=>null)
  pending.set(src,request)
 }
 // Drop unclaimed responses after startup, e.g. if the camera moved immediately.
 setTimeout(()=>{pending.clear();if(globalThis[key]===pending)delete globalThis[key]},45000)
 warm('data/names.pack.bin')
 const q=new URLSearchParams(location.search)
 if((location.hostname==='127.0.0.1'||location.hostname==='localhost')&&q.has('flat'))return
 const canvas=document.getElementById('city')
 if(!canvas?.getContext('webgl2',{antialias:false,powerPreference:'high-performance',alpha:false}))return
 function link(src,js=false){
  const el=document.createElement('link')
  el.rel=js?'modulepreload':'preload'
  if(!js){el.as='image';el.crossOrigin='anonymous'}
  el.href=src;document.head.appendChild(el)
 }
 link('lib/three.js',true)
 link('lib/meshopt.js',true)
 for(const f of ['terrain.pack','terrain.bin','shore.bin','skyline.bin'])warm('data/'+f+'.bin')
 link('data/land-small.webp')
 link('assets/cloud.webp')
 link('assets/currents.webp')
 if(!q.has('view')&&!q.has('place')&&!q.has('walk')&&!q.has('map')&&q.get('tour')!=='air'){
  warm('data/marks/zhenfeng-2.glb.bin');warm('data/marks/yingjiang-2.glb.bin')
  warm('data/marks/roadbridge-0.glb.bin');warm('data/marks/intake-1.glb.bin');warm('data/marks/riverside-0.glb.bin')
  warm('data/block/21.glb.bin');warm('data/block/10.glb.bin')
 }
})()
