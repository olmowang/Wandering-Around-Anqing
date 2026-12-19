// Search shortcuts into ordinary streets, not new stops on the landmark tour.
// Derive the bearing and station from the current footway, not a building ID
// assigned during packaging. The normal walk link then preserves the view.
const views=[
 ['longshan','徽商银行 · 龙山路与孝肃路口','华安期货 寿庆支行',[-2323,1980],[-2301,1962],21],
 ['renmin','徽商银行 · 人民路 528 号','徽商银行安庆分行',[-2417,2353],[-2400,2303],18],
 ['renmin','时代广场 · 人民路 520 号','金华联',[-2366,2371],[-2348,2331],15],
 ['renmin','黄梅戏会馆 · 人民路 633 号','黄梅戏',[-2376,2367],[-2398,2396],17],
 ['renmin','人民剧院 · 人民路 559 号','安庆人民剧院',[-2029,2460],[-2042,2490],15],
 ['renmin','新百 · 建设路口','安庆百货大楼 人民路步行街',[-1877,2532],[-1894,2505],19],
 ['renmindong','人民路与宜城路口','医院路口 宜城路',[-1399,2584],[-1434,2578],9],
 ['renmindong','人民路与湖心南路口','湖心南路',[-973,2582],[-907,2587],7],
 ['renmindong','人民路与棋盘山路口','长江悦 棋盘山路', [81,2577],[153,2614],7],
 ['longshan','中国银行 · 龙山路 68 号','倒扒狮北侧',[-2545,2408],[-2536,2414],17],
 ['longshan','安庆四中 · 龙山路校门','安徽省安庆市第四中学',[-2574,2473],[-2598,2460],6],
 ['longshan','滨江桥下 · 龙山路东侧','天桥 人行道',[-2637,2650],[-2626,2614],0],
 ['bank528','徽商银行 · 西侧双拱窗','人民路自助银行 528号',[-2424,2297],[-2414,2298],21],
 ['xinhua','前言后记 · 书店入口','劝业场门前 新华书店入口',[-2114,2419],[-2133,2412],11],
 ['jinsheng','高琦巷 · 校门前','高琦小学 高崎小学',[-2552,1985],[-2578,1984],6],
 ['yangjia','近圣街西段 · 杨家塘','坡顶 住宅巷',[-2620,1891],[-2597,1889],6],
 ['longshan','北极星 KTV · 龙山路南口','北极星夜总会',[-2708,2870],[-2691,2865],28]
]
export function streetViews(paths){
 return views.flatMap(([id,title,terms,eye,target,lift])=>{
  const path=paths.find(p=>p.id===id)
  if(!path)return []
  const {s}=path.nearest(...eye)
  const [x,,z,yaw]=path.frame(s)
  const a=Math.atan2(target[0]-x,z-target[1])-yaw
  return [{id,title,terms,s,step:{turn:Math.atan2(Math.sin(a),Math.cos(a)),lift:lift*Math.PI/180,side:0}}]
 })
}
