const fs=require('fs'),z=require('node:zlib'),path=require('node:path')
const root='anqing-river/dist/'
const json=p=>JSON.parse(fs.readFileSync(root+'data/'+p+'.json'))
const all=fs.readdirSync(root,{recursive:true}).filter(f=>!f.includes('.DS_Store')&&fs.statSync(root+f).isFile())
function list(){
 const index=json('street-index')
 const wanted=new Set(['_routes.json','data/map/bulk.glb','data/map/lighter.glb','data/map/freight.glb'])
 for(let row of json('vehicles'))if(row)wanted.add('data/map/'+row[0])
 for(let r of Object.values(index))for(let a of r)wanted.add('data/map/'+a[2])
 for(let item of json('landmarks'))for(let i of [0,1,2])wanted.add('data/marks/'+item.id+'-'+i+'.glb')
 json('blocks').forEach((p,i)=>{if(p[4])wanted.add('data/block/'+i+'.glb')})
 const data='bank-kit blocks channel chart dividers fixture garden grades landmarks oldtown paths paving river-grade roads street-index terrain units vehicles water'.split(' ')
 const bin='canopy-line clearance distance shore skyline terrain vehicles woods'.split(' ')
 const image='apron land-small metro focus'.split(' ')
 for(let q of data)wanted.add('data/'+q+'.json')
 for(let q of bin)wanted.add('data/'+q+'.bin')
 for(let q of image)wanted.add('data/'+q+'.webp')
 for(let p of all){
  if(/^(index\.html|app\/[^/]+\.(css|js)|lib\/(meshopt|three)\.js|assets\/(?:[^/]+\.(?:webp|svg)|cover\.jpg)|credits\/[^/]+\.(js|html|css|txt|svg))$/.test(p)&&!p.includes('river-show.webp'))wanted.add(p)
  if(['data/water-s2.geojson.gz','data/water-model.geojson.gz','data/oldtown.geojson.gz'].includes(p)||/^data\/[^/]+-osm\.geojson\.gz$/.test(p))wanted.add(p)
 }
 for(let p of wanted)if(!all.includes(p))throw Error(p)
 return [...wanted].sort()
}
module.exports={root,list}
if(require.main===module){
 const stats={},files=list()
 for(let p of files){
  const b=fs.readFileSync(root+p),k=p.startsWith('data/')?p.endsWith('.glb')?p.split('/')[1]:p.split('.').pop():p.split('/')[0]
  const size=b.length
  const item=stats[k]??={count:0,raw:0,out:0}
  const compressed=/\.(glb|bin|json)$/.test(p)?z.gzipSync(b,{level:9}).length:size
  item.count++;item.raw+=size;item.out+=compressed
 }
 console.table(stats);console.log(files.length,Object.values(stats).reduce((s,r)=>s+r.out,0))
}
