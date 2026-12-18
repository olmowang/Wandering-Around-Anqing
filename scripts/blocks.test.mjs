import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {footprint,signature} from './footprint.mjs'
import {hydrateBlocks} from './blocks.mjs'
import {toWGS84} from './structure-layer.mjs'
import {streamSubset} from '../tools/block-envelope.mjs'

const rectangle = (x,z,w,d)=>[[x,z],[x,z+d],[x+w,z+d],[x+w,z]]
const read = file => JSON.parse(readFileSync(file))
const lines = (file,...records) => writeFileSync(file,records.map(x=>JSON.stringify(x)).join('\n')+'\n')
test('polygon winding, courtyards and intersections',()=>{
  const outer=rectangle(0,0,40,28)
  const inner=rectangle(6,6,28,16).reverse()
  const {box,roof:[x,z,r]}=footprint({id:'yard',rings:[outer,inner]})
  assert.deepEqual(box,[20,14,40,28,0])
  assert(x>0 && x<40 && z>0 && z<28 && r>2)
  assert(!(x>6 && x<34 && z>6 && z<22))
  for(const rings of [[inner],[outer,outer],[outer,[...inner,inner[0]]],
    [outer,rectangle(37,2,6,9).reverse()],[[[0,0],[0,7],[8,0],[8,9],[10,0]]]]){
    assert.throws(()=>footprint({id:'bad',rings}),/bad/)
  }
})
test('editing one street building updates the model, picker, map and ODbL geometry',async t=>{
  const root=mkdtempSync(join(process.cwd(),'.block-test-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const stage=join(root,'stage')
  const dir=join(root,'data','blocks','old-00'),data=join(stage,'anqing-river','dist','data')
  for(const folder of [dir,data,join(stage,'checks')])mkdirSync(folder,{recursive:true})
  lines(join(dir,'..','index.jsonl'),{key:'old-00',x:0,z:0,size:360})
  const id='house',survey={hash:signature([rectangle(0,0,5,4)]),box:[2.5,2,5,4,0],roof:[2.5,2,2],chart:1}
  lines(join(dir,'osm.jsonl'),{id,survey,rings:[rectangle(20,10,18,6)]})
  lines(join(dir,'hand.jsonl'),{id:'added',rings:[rectangle(-16,-18,12,9)]})
  const style={id,h:18.5,source:'manual',levels:6,kind:'block',seed:1234}
  lines(join(dir,'style.jsonl'),{...style,id:'added'},style)
  lines(join(dir,'details.jsonl'),{id,kind:'route',order:0,values:{
    group:'test',name:id,frame:[2.5,2,Math.PI/2],w:4,d:5,form:'service',opts:{}
  }})
  const layerFile=join(data,'structures-osm.geojson.gz')
  writeFileSync(layerFile,gzipSync(JSON.stringify({features:[{
    type:'Feature',id,geometry:null,properties:{footprint_source:'osm',height_source:'gba'}
  }]})))
  const report=join(stage,'checks','open-layers.json')
  writeFileSync(report,JSON.stringify({layers:{'structures-osm':{}}}))
  writeFileSync(join(data,'chart.json'),JSON.stringify({blocks:[[1,[]]]}))
  const stats=await hydrateBlocks(root,stage)
  assert.equal(stats.changedPlans,2)
  const pick=read(join(data,'units.json'))[1]
  const row=read(join(stage,'work','oldrows.json'))[0][2][1]
  assert.deepEqual(pick,[id,18.5,'manual','osm','block',6,'',1])
  assert.equal(row[0],2)
  assert.equal(row[3],pick[1])
  assert.deepEqual(row[2],[29,13,18,6,0])
  assert.deepEqual(row[8],[29,13,3])
  const facade=read(join(stage,'work','along-route.json'))[id]
  assert.deepEqual([facade.frame,facade.w,facade.d],[[29,13,Math.PI/2],6,18])
  const chart=read(join(data,'chart.json'))
  assert.deepEqual(chart.blocks[0],[2,[[200,100,200,160,380,160,380,100]]])
  const packed=readFileSync(layerFile)
  assert.equal(read(report).layers['structures-osm'].bytes,packed.length)
  const output=JSON.parse(gunzipSync(packed))
  assert.equal(output.features.length,1)
  const f=output.features[0]
  assert.deepEqual(f.properties,{footprint_source:'osm',height_source:'manual'})
  const ring=f.geometry.coordinates[0]
  assert.deepEqual(ring[0],ring.at(-1))
  assert.deepEqual(ring[0],toWGS84([20,10]))
  assert(ring[0][0]>117.06 && ring[0][1]<30.53)
  lines(join(dir,'style.jsonl'),style,style)
  await assert.rejects(hydrateBlocks(root,stage),/重复/)
  lines(join(dir,'hand.jsonl'),{id:'Invalid_ID',rings:[rectangle(-16,-18,12,9)]})
  await assert.rejects(hydrateBlocks(root,stage),/新建筑 ID/)
})

test('a reviewed route facade can be streamed without refining the whole far block',async t=>{
  const root=mkdtempSync(join(process.cwd(),'.block-test-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const stage=join(root,'stage')
  const dir=join(root,'data','blocks','far-042'),data=join(stage,'anqing-river','dist','data')
  for(const folder of [dir,data,join(stage,'checks')])mkdirSync(folder,{recursive:true})
  lines(join(dir,'..','index.jsonl'),{key:'far-042',x:0,z:0,size:1680})
  const reviewed='reviewed',ordinary='ordinary'
  lines(join(dir,'hand.jsonl'),
    {id:reviewed,rings:[rectangle(20,10,18,6)]},
    {id:ordinary,rings:[rectangle(40,10,18,6)]})
  const style={h:18.5,source:'manual',levels:6,kind:'block',seed:1234}
  lines(join(dir,'style.jsonl'),{id:reviewed,...style},{id:ordinary,...style})
  lines(join(dir,'details.jsonl'),{id:reviewed,kind:'route',order:0,values:{
    frame:[29,13,0],w:18,d:6,form:'service',opts:{}
  }})
  writeFileSync(join(stage,'checks','open-layers.json'),JSON.stringify({layers:{}}))
  const stats=await hydrateBlocks(root,stage)
  assert.equal(stats.core,1)
  assert.deepEqual(read(join(data,'units.json')).map(r=>r[7]),[1,0])
  assert.deepEqual(read(join(stage,'work','oldrows.json'))[0][2].map(r=>r[7]),[1,0])
})


test('mixed tile metadata keeps coarse offsets and centers culling on the actual mesh',()=>{
  const fine=[1,[],[],10,3,'block',1,1],coarse=[2,[],[],5,1,'block',2,0]
  const vertex=(x,y,z)=>[x,y,z,0,0,0,0,0,0,0,0]
  const mesh=[...vertex(100,12,200),...vertex(140,48,220)]
  const meta=streamSubset([coarse,fine,coarse,fine],mesh)
  assert.deepEqual(meta.slice(0,3),[120,30,210])
  assert(meta[3]>Math.hypot(20,18,10))
  assert.deepEqual(meta[4],[1,3])
  assert.equal(streamSubset([fine,fine],mesh),undefined)
  assert.equal(streamSubset([coarse],[]),undefined)
})
