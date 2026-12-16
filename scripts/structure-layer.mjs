// Keep the ODbL download separate. Only geometry, source labels and public
// building tags belong here. In particular, do not copy modelled heights.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {join} from 'node:path'

// Inverse Transverse Mercator, WGS84 / UTM zone 50N. Local x is east and
// local z is south from (117.06 E, 30.53 N), units in metres.
const a=6378137, f=1/298.257223563, e=f*(2-f), ep=e/(1-e)
const n=f/(2-f), deg=180/Math.PI
export function toWGS84([x,z]){
  const mu=(3377517.551894765-z)/(.9996*a*(1-e/4-3*e**2/64-5*e**3/256))
  const phi=mu+(1.5*n-27*n**3/32)*Math.sin(2*mu)+(21*n**2/16-55*n**4/32)*Math.sin(4*mu)
    +151*n**3/96*Math.sin(6*mu)+1097*n**4/512*Math.sin(8*mu)
  const cos=Math.cos(phi), tan=Math.tan(phi)
  const t=tan*tan, c=ep*cos*cos, w=1-e*Math.sin(phi)**2
  const d=(5755.86444114597+x)*Math.sqrt(w)/(a*.9996)
  const lat=phi-w*tan/(1-e)*(d**2/2-(5+3*t+10*c-4*c*c-9*ep)*d**4/24
    +(61+90*t+298*c+45*t*t-252*ep-3*c*c)*d**6/720)
  const lon=(d-(1+2*t+c)*d**3/6+(5-2*c+28*t-3*c*c+8*ep+24*t*t)*d**5/120)/cos
  return [117+lon*deg,lat*deg].map(value=>Math.round(value*1e9)/1e9)
}

export function syncStructures(stage,features){
  const file=join(stage,'anqing-river','dist','data','structures-osm.geojson.gz')
  if (!existsSync(file)) return
  const layer=JSON.parse(gunzipSync(readFileSync(file)))
  const wanted=new Map(features.filter(f=>['osm','go'].includes(f.plan.layer)).map(f=>[f.plan.id,f]))
  const output=[], counts={osm:0,go:0}
  let touched=false
  function add(original, {plan,hs,changed}){
    const {id,rings,name,layer:src}=plan
    const props=original?.properties??{}
    counts[src]++
    if (original && !changed && (props.name??'')===name && props.footprint_source===src && props.height_source===hs){
      output.push(original)
      return
    }
    touched=true
    const properties={...props,footprint_source:src,height_source:hs}
    if (name) properties.name=name
    else delete properties.name
    const geometry=original && !changed ? original.geometry : {
      type:'Polygon',coordinates:rings.map(ring=>[...ring,ring[0]].map(toWGS84))
    }
    output.push({type:'Feature',id,properties,geometry})
  }
  for(const old of layer.features){
    const target=wanted.get(old.id)
    if (target) add(old,target)
    else touched=true
    wanted.delete(old.id)
  }
  for(const target of wanted.values())add(null,target)
  if (!touched) return
  layer.features=output
  const payload=gzipSync(JSON.stringify(layer),{level:9})
  writeFileSync(file,payload)
  const report=join(stage,'checks','open-layers.json')
  if (existsSync(report)){
    const stats=JSON.parse(readFileSync(report))
    Object.assign(stats.layers['structures-osm'],{count:output.length,ids:output.length,bytes:payload.length})
    stats.osm_buildings=counts
    writeFileSync(report,JSON.stringify(stats))
  }
}
