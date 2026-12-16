// Rebuilding the ordinary units can replace a raw geometry export. Refuse
// public packaging until the derived attribution and labels agree again.
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {strict as assert} from 'node:assert'
export function verifyLayers(root,plan){
 const layers=JSON.parse(fs.readFileSync('checks/open-layers.json')).layers
 const units=JSON.parse(fs.readFileSync(root+'data/units.json'))
 const lookup=new Map(units.filter(q=>['osm','go'].includes(q[3])).map(v=>[v[0],v]))
 const files=plan.filter(k=>k.endsWith('.geojson.gz'))
 const text=fs.readFileSync(root+'credits/index.html','utf8')
 assert.equal(files.length,7)
 const got={}
 for(let file of files){
  const d=fs.readFileSync(root+file)
  const name=file.slice(5,-11),x=JSON.parse(gunzipSync(d))
  assert.equal(name,x.name,'stale attribution in '+file)
  assert.equal(x.features.length,layers[name].count)
  assert.equal(d.length,layers[name].bytes)
  assert(text.includes('../'+file))
  assert(x.attribution.includes('© OpenStreetMap contributors')&&x.license_scope&&x.source_licenses.OSM.terms===x.license)
  if(name.startsWith('water-')){
   assert(x.attribution.includes('Contains modified Copernicus Sentinel data 2026'))
   assert(x.source_licenses.S2.terms===x.upstream_terms&&x.upstream_terms.endsWith('/ec-sentinel'))
   for(const f of x.features){
    let p=f.properties,ids=name==='water-model'?p.source_ids:[f.id]
    const s=[...new Set(ids.map(k=>k.startsWith('S2-')?'S2':'OSM'))].sort().join('+')
    assert(x.geometry_sources[s]&&s===p.geometry_source)
   }
  }
  if(name==='structures-osm'){
   assert(x.source_licenses['GBA.ODbLPolygon']&&x.footprint_sources.go==='GBA.ODbLPolygon')
   assert(x.attribution.includes('Microsoft Global ML Building Footprints'))
   for(let f of x.features){
    const v=lookup.get(f.id),p=f.properties
    assert(v&&p.height_source===v[2]&&p.footprint_source===v[3]&&!('h' in p||'height' in p))
    lookup.delete(f.id)
   }
  }
  got[name]=x.features.length
 }
 assert.equal(lookup.size,0)
 console.log('Verified source layers, features',got)
}
