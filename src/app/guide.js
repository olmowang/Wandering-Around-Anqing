import {clamp,mix} from './geo.js'
import {deg,readPose} from './scope.js'
export const extraPlaces=[
 {id:'post',title:'墨子巷老邮局',category:'古迹',area:'墨子巷',keywords:'安徽邮务管理局旧址 安徽省邮务管理局 墨子巷邮政所 邮政局 邮局 1928 近代建筑 老邮局 mozixiang youju',
  focus:[-2527.33,38.722,2536.06],pose:[-2536.409,38.756,2546.653,-2529.244,39.073,2535.354,90.84],range:14,
  story:'墨子巷 64 号曾是安徽邮务管理局。1928 年落成时只有两层，1985 年加建了第三层，原来的厚檐仍横贯六根方柱上方。',detail:'据中国邮政与人民网安徽频道，楼高约 20 米。按临街实拍核对门额、柱头与檐线，院落和侧后窗列根据俯视影像估计。'},
 {id:'mint',title:'造币厂旧办公楼',category:'古迹',area:'宜城路',keywords:'造币厂 办公楼 戏界潮楼 近代建筑 人民路近代建筑 春江明月 zaobichang zbc',
  focus:[-1548.45,24.11,2816.33],pose:[-1536.993,29.52,2844.715,-1548.796,23.623,2817.507,37.6],range:13,
  story:'这座灰砖小楼原在人民路，2022 年整体平移到南侧地块。南面有两层敞廊，转角的凸窗一直伸到屋檐下。',detail:'含阁楼约三层，高约 12.5 米。依规划面积、平移实拍和高位照估算，迁址位置可能有数米偏差。'},
 {id:'bankgate',title:'大南门江堤',category:'江岸',area:'大南门',keywords:'大南门 闸口 防洪堤 江堤 门楼 通道 堤顶 石栏杆',
  focus:[-2407.58,21.76,2973.1],pose:[-2415.08,16.66,3000.03,-2408.48,21.35,2974.09,46.55],range:12,
  story:'红顶门楼跨在堤顶步道上，下面的通道连接城区和江滩。水退时，门前的斜坡和石阶才露出全貌。',detail:'按不同时期的堤下正面照、侧面照和高位影像调整方位。柱距、坡度和栏杆为估算。'},
 {id:'kangji',title:'康济门一带',category:'旧址',area:'小南门',keywords:'康济门 小南门 小南门街 康济门炮台旧址 七号码头',
  focus:[-2091.6,21,3022.1],pose:[-2143,84,3127,-2092,19,3019,43],range:47,approx:true,
  story:'康济门俗称小南门，大致在今天沿江中路七号码头附近。图上只标出这一带，具体基址和现存遗迹仍待核实。',detail:'地名参考 OSM 与地方文史记载，未复建旧城门。'}
]
const order=['zhenfeng','yingjiang','daopashi','lanterns','quanye','dananmen','bankgate','greywater','pier9','qianpailou','church','zhao','yingwang','qiaolou','post','mint','riverside','intake','roadbridge','kangji']
const groups={zhenfeng:'古迹',yingjiang:'古迹',daopashi:'街巷',lanterns:'街巷',quanye:'街巷',dananmen:'江岸',qianpailou:'街巷',kangji:'江岸'}
const names={zhenfeng:'zhenfengta zft wanfota',yingjiang:'yingjiangsi yjs',daopashi:'daopashi dps',lanterns:'daopashi dps',quanye:'quanyechang qyc xinhua',greywater:'laoshuita shuita',qianpailou:'qianpailou qpl',dananmen:'dananmen dnm',bankgate:'dananmen jiangdi dnm',church:'shengjiuzhu jiaotang',zhao:'zhaopuchu zpc',yingwang:'yingwangfu ywf',qiaolou:'qiaolou ql',intake:'qushuita shuita',pier9:'jiuhao matou',riverside:'jiangtangongyuan jtgy',roadbridge:'anqing changjiang daqiao aqcjdq',kangji:'kangjimen'}
const heights={post:49.76,mint:30.8,zhenfeng:74,yingjiang:36.5,daopashi:40.2,lanterns:36,quanye:40,dananmen:33.5,bankgate:26.2,greywater:29.1,pier9:29,qianpailou:30.37,church:48,zhao:31,yingwang:33.8,qiaolou:43,riverside:21,intake:38,roadbridge:183,kangji:24}
export function catalogue(marks){
 const items=[...marks,...extraPlaces].map(m=>({...m,group:groups[m.id]||m.category,find:(m.title+' '+m.area+' '+m.keywords+' '+(names[m.id]||'')).toLowerCase().replaceAll(' ',''),anchor:[m.focus[0],heights[m.id],m.focus[2]]}))
 return items.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
}
export const tourOrder=['zhenfeng','yingjiang','intake','roadbridge','riverside','pier9','greywater','bankgate','dananmen','church','yingwang','qianpailou','post','daopashi','lanterns','qiaolou','quanye','zhao','mint']
export const walking={daopashi:'dao',lanterns:'dao',quanye:'renmin',dananmen:'west',bankgate:'west',greywater:'west',pier9:'waterfront',qianpailou:'qian',yingjiang:'temple',zhenfeng:'temple',intake:'waterfront',riverside:'park'}
export const homeWide=[-1142,72,2930,-1005,48,2949,41]
export const homeTall=[-1142,73,2930,-1022,49,2934,51]
export function composeHome(w,h){
 const ratio=w/h,s=clamp((ratio-.52)/.94,0,1)
 const p=homeTall.map((v,i)=>mix(v,homeWide[i],s))
 // Slightly wider frame for shallow landscape screens.
 p[6]+=clamp((500-h)/122,0,1)*7.5
 if(ratio<.43)p[6]+=2.4
 return readPose(p)
}

// Vertical views were composed separately so the camera does not have to
// move backwards through the buildings on the other side of a narrow street.
const portrait={
 post:[-2547.223,38.97,2549.308,-2531.803,39.238,2534.504,102.32,-0.069],
 mint:[-1532.229,34.79,2853.123,-1548.79,23.55,2817.55,69,-.064],
 riverside:[-195,65,3027,-123,17,2918,70.463,-0.065],
 church:[-2135.1,39.36,2730.72,-2152.473,37.433,2702.63,84,-0.065],
 roadbridge:[-367,123,2994,1078,84,3437,81,-0.065],
 quanye:[-2089.803,45.26,2417.391,-2132.338,32.58,2410.224,93.2,-0.065],
 intake:[-774,30,3052,-829.4,23.57,3011.23,70.59,-0.065],
 pier9:[-1651,22.6,2989,-1647.5,22.5,3016.53,92,-0.065],
 greywater:[-2466.83,22.8,2971.6,-2439.74,21,2982.82,75,-0.079],
 daopashi:[-2531.48,32.38,2377.341,-2521.277,34.644,2384.935,75.15,-0.065],
 lanterns:[-2504.777,33.64,2396.883,-2486.602,35.753,2408.45,76.241,-0.065],
 dananmen:[-2401.987,22.681,2974.206,-2396.278,24.972,2937.16,84,-0.065],
 qianpailou:[-1924.079,25.428,2640.162,-1936.875,26.804,2636.483,80.1,-0.065],
 qiaolou:[-2698.49,34.365,2277.939,-2699.687,36.644,2247.173,83,-0.065],
 yingjiang:[-1118,146,3073,-1020,36,2906,76,-0.065],
 zhenfeng:[-1074,70,3046,-1024.38,51.78,2928.42,50.6,-0.055],
 yingwang:[-2503,30.6,2669.6,-2498.37,30.98,2661.68,84,-0.065],
 zhao:[-1717.026,22.749,2473.842,-1713.609,24.67,2452.303,84,-0.065],
 bankgate:[-2413.203,16.95,2994.884,-2407.583,21.76,2973.097,77,-0.06],
 kangji:[-2143.766,84.977,3128.623,-2092,19,3019,80.061,-0.065]
}
// Horizontal bounds of the visible subject around the optical axis in the
// 1440 × 900 reference views. Allow for a card on the left and controls on
// the right, without changing the position used to avoid trees and buildings.
const wings={
 post:[.337,.285],
 mint:[.38,.374],
 zhenfeng:[.123,.125],yingjiang:[.278,.261],quanye:[.395,.373],daopashi:[.217,.208],lanterns:[.297,.33],
 dananmen:[.357,.366],qianpailou:[.207,.196],greywater:[.184,.185],bankgate:[.147,.176],
 pier9:[.348,.343],church:[.333,.152],zhao:[.414,.421],yingwang:[.29,.248],qiaolou:[.304,.289],
 roadbridge:[.36,.338],riverside:[.253,.247],intake:[.143,.146],kangji:[.2,.2]
}
export function compose(place,w,h){
 const ratio=w/h,wide=place.pose,tall=portrait[place.id],useTall=tall&&ratio<1.12
 const s=readPose(useTall?tall:wide,place.id)
 const clearance=clamp((h-161)/h,.484,.85),vertical=Math.tan((wide[6]||42)*deg*.5)
 if(useTall){
  const tangent=Math.tan(tall[6]*deg*.5)
  const side=tangent*.462/ratio
  const lo=vertical*1.096*clamp(.72/clearance,1,1.36)
  const tight=clamp((742-h)/142,0,1)
  const minF=tangent*(.842+.194*tight)
  s.fov=2/deg*Math.atan(Math.max(lo,Math.min(1.306,Math.max(side,minF))))
  s.offset=clamp(-43/h-.01,-.115,-.046)-.036*tight
  if(place.id==='greywater')s.offset-=.014
 }else{
  const left=(h<=560?222:w<=900?302:w<=1170?310:clamp(.223*w,278,329)+43)/w
  const right=1-((h<=560?57:w<900?73:92)/w)
  const [l,r]=wings[place.id]||[.285,.285]
  const scale=Math.max(1.075,1.48/ratio,.78/clearance,1.718*(l+r)/ratio/Math.max(.31,right-left))
  s.fov=2/deg*Math.atan(vertical*scale)
  s.offset=clamp((h-820)/5210-.015,-.063,0)
  const low=left-.5+l*1.713/(ratio*scale),high=right-.5-r*1.713/(ratio*scale)
  s.shift=clamp(clamp((left+right-1)*.377,0,.123),low,high)
 }
 return s
}
export function prettyDistance(v){
 return v>=1000?(v/1000).toFixed(1)+' 公里':Math.round(v)+' 米'
}
