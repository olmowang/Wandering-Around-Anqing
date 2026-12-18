// Read one contributor-sized block at a time. Published GLBs and picking
// tables are generated downstream, never used to infer the building shapes.
import {existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {footprint} from './footprint.mjs'
import {syncStructures} from './structure-layer.mjs'

const layers=['gb','cb','cm','hand','osm','go']
const kinds=['lane','courtyard','arcade','block','tower','office','factory']
const sources=['gba','cbmf','cmab','cnbh','manual','rule','checked','paired','floors','reported','type']
const identifier=/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/
function check(ok, message){ if (!ok) throw Error(message) }

function lines(file){
  return readFileSync(file,'utf8').split(/\r?\n/).flatMap((line,i)=>{
    if (!line.trim()) return []
    try {
      const value=JSON.parse(line)
      check(value && typeof value==='object' && !Array.isArray(value),'每行应为一个对象')
      return [value]
    } catch(e){ throw Error(file+' 第 '+(i+1)+' 行 · '+e.message) }
  })
}

function save(file, obj){
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,JSON.stringify(obj))
}

function readPlans(dir){
  const plans=new Map()
  for (const file of readdirSync(dir)){
    if (file==='style.jsonl' || file==='details.jsonl' || file.startsWith('.'))continue
    const layer=file.replace(/\.jsonl$/,'')
    check(layers.includes(layer) && file===layer+'.jsonl','未知的建筑来源文件 '+file)
    for (const plan of lines(join(dir,file))){
      const {id,name=''}=plan
      check(typeof id==='string' && identifier.test(id) && !plans.has(id),'重复或无效的轮廓 ID '+id)
      if(!plan.survey)check(/^[a-z0-9][a-z0-9-]{0,63}$/.test(id),'新建筑 ID 只接受小写字母、数字和短横线 '+id)
      check(typeof name==='string' && name.length<128,'建筑名称异常 '+id)
      plans.set(id,{...plan,layer,name})
    }
  }
  return plans
}

function style({id,h,source,levels,kind,seed}){
  check(kinds.includes(kind) && sources.includes(source),id+' · 请检查建筑分类及高度来源')
  check(Number.isFinite(h) && h>0 && h<6553.5,id+' · 楼高需以米填写')
  check(Number.isInteger(levels) && levels>=1 && levels<=255,id+' · 层数需为正整数，不能超过 255')
  check(Number.isSafeInteger(seed) && seed>=0,id+' · seed 需为非负整数')
}

function readDetails(file, plans, details, archive=false){
  if (!existsSync(file)) return
  for (const entry of lines(file)){
    const {id,kind,order,values}=entry
    check(identifier.test(id) && (archive || plans.has(id)),id+' · 立面与轮廓需位于同一分块')
    check(Object.hasOwn(details,kind) && Number.isInteger(order) && order>=0 && values,id+' · 请检查 details.jsonl')
    if (kind==='route'){
      check(Array.isArray(values.frame) && values.frame.length===3 && values.frame.every(Number.isFinite) &&
        Number.isFinite(values.w) && values.w>0 && Number.isFinite(values.d) && values.d>0 && values.form && values.opts,id+' · 街景楼体坐标或样式不完整')
    }
    details[kind].push(entry)
  }
}

// Street-specific models can face any one of the four sides of the minimum
// rectangle. Keep the nearest facade direction after a footprint edit.
function fitRoute(entry, box){
  if (!entry) return
  const [x,z,w,d,angle]=box
  const turn=Math.round((entry.frame[2]-angle)/(Math.PI/2))
  entry.frame=[x,z,angle+turn*Math.PI/2]
  entry.w=turn%2 ? d : w
  entry.d=turn%2 ? w : d
}

function saveDetails(stage,details){
  for (const records of Object.values(details)){
    const all=new Set()
    records.sort((a,b)=>a.order-b.order || (a.id<b.id ? -1 : 1))
    for (const {id} of records){
      check(!all.has(id),id+' · 立面定义重复')
      all.add(id)
    }
  }
  const keyed=rows=>Object.fromEntries(rows.map(r=>[r.id,r.values]))
  save(join(stage,'work','along-route.json'),keyed(details.route))
  save(join(stage,'work','arcades.json'),keyed(details.arcade))
  save(join(stage,'tools','shopfronts.json'),details.shop.map(r=>({id:r.id,...r.values})))
}

// Preserve the cartographic simplification of unchanged features. New or
// edited houses use the new rings, decimetres, and the current pick-table ID.
function syncChart(file, features){
  if (!existsSync(file))return
  const chart=JSON.parse(readFileSync(file,'utf8'))
  const before=new Map(chart.blocks.map(([id,shape],i)=>[id,{i,shape}]))
  const seen=new Set()
  chart.blocks=features.filter(f=>f.near).map(({index,plan,changed})=>{
    const key=plan.survey?.chart
    const saved=before.get(key)
    check(!saved || !seen.has(key),plan.id+' · 不要复制其他建筑的 survey 字段')
    if (saved) seen.add(key)
    const shape=saved && !changed ? saved.shape :
      plan.rings.map(r=>r.flatMap(p=>p.map(n=>Math.round(n*10))))
    return [index,shape,saved?.i??before.size+index]
  }).sort((a,b)=>a[2]-b[2]).map(([index,shape])=>[index,shape])
  save(file,chart)
}

export async function hydrateBlocks(root,stage){
  const source=join(root,'data','blocks')
  const data=join(stage,'anqing-river','dist','data')
  const blockKeys=new Set(), ids=new Set(), blocks=[], units=[], features=[]
  const details={route:[],shop:[],arcade:[]}
  for (const {key,x,z,size} of lines(join(source,'index.jsonl'))){
    const near=Number(size===360)
    check((near ? /^old-\d+$/ : /^far-\d+$/).test(key) &&
      [360,1680].includes(size) && [x,z].every(Number.isFinite) && !blockKeys.has(key),
    key+' · 分块名、大小或中心点异常')
    blockKeys.add(key)
    const dir=join(source,key), plans=readPlans(dir), rows=[]
    const firstRoute=details.route.length
    readDetails(join(dir,'details.jsonl'),plans,details)
    const routes=new Map(details.route.slice(firstRoute).map(r=>[r.id,r.values]))
    for (const item of lines(join(dir,'style.jsonl'))){
      const {id,h,source:hs,levels,kind,seed}=item
      const plan=plans.get(id)
      check(plan && !ids.has(id),key+'/'+id+' · 缺少轮廓或 ID 重复')
      style(item)
      const {rings,layer,name}=plan
      const {box,roof,changed,center:[cx,cz]}=footprint(plan)
      check(Math.max(Math.abs(cx-x),Math.abs(cz-z))<=size/2+.01,id+' · 中心点已移出 '+key)
      const route=routes.get(id)
      if (changed) fitRoute(route,box)
      // A specifically reviewed street facade can be streamed outside a 360 m grid.
      const fine=Number(near || Boolean(route))
      const index=units.length+1
      units.push([id,h,hs,layer,kind,levels,name,fine])
      rows.push([index,rings,box,h,levels,kind,seed,fine,roof])
      features.push({index,plan,near:fine,changed,hs})
      ids.add(id)
      plans.delete(id)
    }
    check(!plans.size,key+' · style.jsonl 中未登记 '+plans.keys().next().value)
    check(rows.length,key+' · 分块为空')
    blocks.push([x,z,rows])
  }
  check(blocks.length && units.length<=65535,'超出建筑索引范围')
  for (const d of readdirSync(source,{withFileTypes:true})){
    if (d.isDirectory() && d.name!=='archive')check(blockKeys.has(d.name),'未登记分块 '+d.name)
  }
  readDetails(join(source,'archive','details.jsonl'),null,details,true)
  saveDetails(stage,details)
  save(join(stage,'work','oldrows.json'),blocks)
  save(join(data,'units.json'),units)
  syncChart(join(data,'chart.json'),features)
  syncStructures(stage,features)
  return {blocks:blocks.length,buildings:units.length,core:features.filter(f=>f.near).length,
    changedPlans:features.filter(f=>f.changed).length}
}
