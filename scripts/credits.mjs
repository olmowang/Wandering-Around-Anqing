import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
const heights={manual:'人工估算',checked:'逐项复核估算',paired:'两源匹配估算',rule:'按规则调整',gba:'GlobalBuildingAtlas',cbmf:'CBMF',cmab:'CMAB',cnbh:'CNBH-10 m',floors:'按层数折算',type:'同类建筑估算',reported:'公开记载（约数）'}
const plans={hand:'人工绘制',gb:'GlobalBuildingAtlas',cb:'CBMF',cm:'CMAB',osm:'OpenStreetMap',go:'GBA 开放轮廓'}
const files={oldtown:'精细区边界','transport-osm':'道路和铁路等','areas-osm':'水域、用地与区界','structures-osm':'OSM 与 GBA 开放轮廓','piers-osm':'码头','water-s2':'影像补充水面','water-model':'显示水面与来源'}
const format=n=>n.toLocaleString('en-US')
export function credits(stage){
 const base=join(stage,'anqing-river/dist')
 const read=f=>JSON.parse(readFileSync(f))
 const units=read(join(base,'data/units.json')),core=units.filter(r=>r[7])
 const estimate=core.filter(r=>['manual','checked','paired','rule','floors','type'].includes(r[2])).length
 const size=read(join(base,'data/oldtown.json')).area
 function table(i,source){
  if(!units.every(row=>Object.hasOwn(source,row[i])))throw Error('来源缺失')
  const rows=Object.entries(source).map(([key,label])=>{
   const cells=[core,units].map(group=>{
    const n=group.filter(q=>q[i]===key).length,v=100*n/group.length
    return '<td><span class="inkbar" style="--w:'+v.toFixed(3)+'%"></span><span>'+format(n)+'</span><em>'+v.toFixed(2)+'%</em></td>'
   })
   return '<tr><th scope="row">'+label+'</th>'+cells.join('')+'</tr>'
  })
  return '<table class="stats"><thead><tr><th scope="col">来源</th><th scope="col">精细建模单元</th><th scope="col">全场景</th></tr></thead><tbody>'+rows.join('')+'</tbody><tfoot><tr><th scope="row">合计</th><td>'+format(core.length)+'</td><td>'+format(units.length)+'</td></tr></tfoot></table>'
 }
 const layers=read(join(stage,'checks/open-layers.json')).layers
 const links=Object.entries(files).map(([name,title])=>{
  const {count,bytes}=layers[name]
  return '<li><a href="../data/'+name+'.geojson.gz" download><span>'+title+'</span><span>'+format(count)+' 条 · '+(bytes/1000).toFixed(1)+' kB</span></a></li>'
 }).join('')
 const values={links,size:size.toFixed(2),height:table(2,heights),outline:table(3,plans),core:format(core.length),total:format(units.length),estimated:format(estimate),ratio:(estimate*100/core.length).toFixed(1)}
 const file=join(base,'credits/index.html')
 writeFileSync(file,readFileSync(file,'utf8').replace(/\$([a-z]+)/g,(_,k)=>{
  if(!Object.hasOwn(values,k))throw Error('未知统计项 '+k)
  return values[k]
 }))
}
