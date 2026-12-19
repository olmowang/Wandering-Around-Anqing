import {binjiang} from './longshan.js'
import {roadDistance} from './geo.js'
const heights={reported:'公开资料记载的约数',gba:'GlobalBuildingAtlas',cmab:'CMAB 建筑高度',cbmf:'CBMF 建筑高度',cnbh:'CNBH 10 米栅格',manual:'人工估算',review:'复核估算',checked:'逐项复核估算',paired:'轮廓预测与 CNBH 栅格匹配估算',rule:'按面积和建筑类型调整的估算',type:'同类建筑估算',floors:'按楼层折算'}
const forms={gb:'GlobalBuildingAtlas',go:'GBA 开放轮廓（ODbL）',cm:'CMAB',cb:'CBMF',hand:'手工修绘',osm:'OpenStreetMap'}
const usage={lane:'低层民居',courtyard:'传统院落',arcade:'街坊商住建筑',block:'多层住宅',tower:'高层住宅',office:'商业与办公',factory:'大跨度建筑'}
const streetType={tertiary:'城区道路',residential:'街巷',service:'支路',rail:'铁路',ramp:'匝道',walk:'步行道',secondary:'次干路',primary:'主干路',trunk:'快速路',motorway:'高速公路',unclassified:'街道'}
export function describeUnit(unit,id){
 const [uid,h,via,src,kind,floors,name,fine]=unit
 const title=name||usage[kind]||'普通建筑'
 return {kind:'building',id,title,area:fine?'街坊建筑':'外围概略模型',story:'约 '+Number(h).toFixed(1)+' 米'+(floors?'  ·  约 '+floors+' 层':''),
  more:uid.startsWith('oc-mint-')?'原造币厂办公楼，2022 年迁至南侧地块。层数含阁楼，轮廓和高度依据规划面积、平移实拍与建成照片估算。':uid.startsWith('oc-chun-')?'参考总平面图、楼层资料和交付实景手工绘制。层数按楼群资料分配，单栋位置与高度为估算。':'高度来自'+(heights[via]||'分类推算')+'，轮廓来自'+(forms[src]||'多源校对')+'。层数与用途为建模参考。',code:uid}
}
export function describeRoad(row){
 const [id,name,type,width,lanes]=row
 if(id==='w435734098')return {kind:'road',title:'近圣街 · 杨家塘街',area:'大观区',story:'从龙山路向西北上坡，路旁的高琦巷通往高琦小学。',code:id}
 if(id===binjiang)return {kind:'road',title:'滨江桥',area:'龙山路',story:'西接黄甲坡巷，东通任家坡街。龙山路从桥下穿过。',code:id}
 const kind=streetType[type]||'道路'
 return {kind:'road',title:name||'未标名'+kind,area:'OpenStreetMap',story:kind+'  ·  '+(type==='rail'?'轨道线路':'图示宽约 '+width+' 米'),code:id}
}
export function roadBook(rows,scope){
 const entries=new Map(),nearby=[]
 rows.forEach((row,id)=>{
  const [code,title,type,w,,,,line]=row
  if(!line.some(([x,n])=>x>-4200&&x<1520&&n< -370&&n> -4360))return
  nearby.push(id)
  if(!title||type==='rail')return
  let top=null
  for(let j=1;j<line.length;j++){
   const [a,b]=line[j-1],[u,v]=line[j],dx=u-a,dz=b-v,step=Math.max(1,Math.ceil(Math.hypot(dx,dz)/68))
   for(let k=0;k<step;k++){
    const t=(k+.5)/step,x=a+dx*t,z=-b+dz*t,dist=scope.test(x,z).distance
    if(dist>50)continue
    const nearSquare=code==='w303897681'?Math.hypot(x+2100,z-2446)*.36:0
    const score=Math.min(-dist,130)-Math.hypot(x+1590,z-2360)*.064-nearSquare
    if(!top||score>top.score)top={score,x,z,angle:Math.atan2(dx,-dz)}
   }
  }
  if(!top)return
  if(!entries.has(title)||entries.get(title).score<top.score)entries.set(title,{...top,kind:'road',title,find:title.toLowerCase()+(title==='沿江中路'?' 沿江路 江堤':'')+(code==='w303897681'?' 人民路步行街 renminlu rml':''),row,id})
 })
 const roads=Array.from(entries.values()).sort((a,b)=>b.row[3]-a.row[3])
 const nearest=(x,z,extra=0)=>{
  let found,dist=1e8
  for(const id of nearby){
   const row=rows[id],d=roadDistance(x,z,row[7])-row[3]*.5
   if(d<=extra&&d<dist){dist=d;found=id}
  }
  return found
 }
 return {nearby,roads,nearest,byName:entries}
}
