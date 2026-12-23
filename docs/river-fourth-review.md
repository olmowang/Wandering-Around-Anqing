# 四中后操场和沿江路的照片核对

本页区分影像中可见的结构、地块定位和模型估算。日期取自文章、原图信息或全景记录，不能把这些年份合成同一天的安庆。街景点只用来判断观察方向和前后次序。定位先做坐标纠偏，再按 [街区坐标约定](../data/blocks/README.md) 与原地块对照。下列链接指向公开资料，模型运行时不请求地图、照片或全景。搜索楼名可以直接进入街景。

## 龙山路 67 号与四中明伦堂

[安庆博物馆的宋德铭史料](https://m.aqbwg.cn/detail?id=222)记载文庙明伦堂在今安庆四中内。[2026 年中考考点报道](https://finance.sina.com.cn/wm/2026-06-12/doc-inicepti0118426.shtml)列有龙山路 67 号校门。用[明伦堂的原有平面](https://www.openstreetmap.org/way/1081228507)、屋脊方向以及跑道边缘定位，另设[东坡和后廊视角](https://anqing.54gov.com/?walk=minglun&step=6,0,84.784,6&time=sun)。校内入口取[后操场视角](https://anqing.54gov.com/?walk=minglun&time=sun)，沿街另设[校门视角](https://anqing.54gov.com/?walk=longshan&step=575,0,116.564,4&time=sun)。

| 核对位置 | 可辨结构 | 建模尺度与不确定处 |
| --- | --- | --- |
| 龙山路校门 | [2022 年斜看](https://map.baidu.com/?panotype=street&panoid=09009100122205171524185596D&heading=293&pitch=7)及[另一侧](https://map.baidu.com/?panotype=street&panoid=09009100122205171524195916D&heading=324&pitch=6)能分辨红色校名墙、临街门房、收拢式门体、上行坡道和两侧踏步。 | 路缘在车坡前下沉。模型由人行道到门内升高约 1.11 米，坡长约 4.87 米，两侧各七级。门内回坡和踏步数均按可见比例估算。 |
| 明伦堂本体 | [四中公开图册](https://bkso.baidu.com/item/安庆市第四中学/1263897)的[门额近照](https://bkimg.cdn.bcebos.com/pic/5243fbf2b2119313f1b1d16f6c380cd790238d7a)和[前廊斜照](https://bkimg.cdn.bcebos.com/pic/a5c27d1ed21b0ef4ab27b681d4c451da80cb3e25)能辨明间窄格扇、斜格气窗、暗底金字匾、红柱、彩绘斜撑和檐底椽列。两图原始日期字段均指向 2004 年 12 月。 | 正面按五开间、明间八扇处理，中间三间收进，尽端两间伸到廊柱一线。硬山屋顶单独制作瓦垄、滴水、垂脊和檐下木作。正脊相对跑道约 11.1 米，出檐和侧面进深按透视估计。 |
| 台基与山墙 | [东山墙旧照](https://bkimg.cdn.bcebos.com/pic/b17eca8065380cd73cc42e54a244ad34588281b5)的原始日期字段指向 2005 年 11 月。和 2023 年操场照片对照，可见东山墙上、中、下三排孔，石砌高台、白栏、两块深色石牌和坡面。 | 以跑道为基准，模型台面约高 1.73 米，正面宽约 29.5 米。白栏沿正面连续布置 21 格，东端折返。窄梯嵌在东坡中，按约 0.88 米宽、15 级和一段平台表现。西梯有遮挡，西山墙按对侧补形。 |
| 檐后两层背景 | 从球场向北看，东墙右侧先露一条连续的低瓦檐。更远处有浅色楼梯间、铁窗、阳台和屋顶栏杆。对照龙门口街[西北角](https://map.baidu.com/?panotype=street&panoid=09009100122008271656455811J&heading=173&pitch=38)、[东北侧](https://map.baidu.com/?panotype=street&panoid=09009100122008271656549091J&heading=213&pitch=37)和[隔树反看](https://map.baidu.com/?panotype=street&panoid=09009100122008271656536591J&heading=224&pitch=42)，均为 2020 年全景。 | 低廊单独落位并做门扇、瓦檐和椽列。后楼以东侧可辨的六排上部窗为约束，按总高约 23.55 米表现。低廊进深、后楼下部和总层数不确定，未推定楼号或内部用途。 |
| 跑道和球场 | 操场照片可见三根旗杆、绿地坪、红跑道、台基两端的绿植和左侧红柱楼。俯视图能分辨并列的三片球场。 | 用同一机位对齐檐角、台基两端和栏杆透视。球场宽度、篮架、树冠和跑道圆角有估算。横幅、临时陈设和旧照的灯笼没有作为永久构件。 |

建筑编号保存在 `old-27`。主堂为 `a1081228507`，低廊为 `four-rear-gallery`，后楼为 `oc-c1-0405`，左侧楼为 `cb765623`。模型入口见 [明伦堂](../tools/minglun.mjs)、[校门与校舍](../tools/fourth-campus.mjs)和[球场地面](../tools/school-grounds.mjs)。操场照片只用于本地比对，未随模型发布。校内路线仅供浏览模型。

## 沿江西路至迎江寺

- [沿江西路向东北看](https://map.baidu.com/?panotype=street&panoid=09009100122008271704597181J&heading=39&pitch=12)、[向东看成排门面](https://map.baidu.com/?panotype=street&panoid=09009100122008271705055161J&heading=103&pitch=4)和[龙山路以东](https://map.baidu.com/?panotype=street&panoid=09009100122205130754157556D)用于分辨转角红墙、封窗阳台、沿街低铺和堤顶平台。前二者是 2020 年，第三处为 2022 年。可从[西段堤顶](https://anqing.54gov.com/?walk=jiangxi&time=sun)看住宅一侧的立面进退。
- [沿江中路过街楼](https://map.baidu.com/?panotype=street&panoid=0900910012200831090640914HC&heading=22&pitch=12)下方留通道。对照[宜江观邸方向](https://map.baidu.com/?panotype=street&panoid=0900910012200831090524625HC&heading=343&pitch=16)、[九号码头对街](https://map.baidu.com/?panotype=street&panoid=0900910012200831090459011HC&heading=338&pitch=16)和[宜城路口向东北看](https://map.baidu.com/?panotype=street&panoid=0900910012200831090446104HC&heading=38&pitch=13)区分住宅、蓝色横窗办公楼、弧面玻璃楼和低层商铺。楼名及外形另参考[宜江观邸](https://mfang.58.com/anqing/xinfang/xq102038182/)及[滨江花园大厦](https://mfang.58.com/anqing/xinfang/xq102038331/xiangqing/)。街前铺地、花坛、候车设施和车位按图面空隙估放。
- 迎江寺外核对了[西侧树荫](https://map.baidu.com/?panotype=street&panoid=0900910012200831084748249HC&heading=343&pitch=16)、[低墙](https://map.baidu.com/?panotype=street&panoid=0900910012200831084750781HC&heading=20&pitch=12)和[堤门](https://map.baidu.com/?panotype=street&panoid=0900910012200831084756319HC&heading=174&pitch=9)。保留墙前的树列和箱体，不复原看不清的标语。此处及上一段所列全景均为 2020 年 8 月。

## 沿江东路与江滩公园

- [临街卷闸](https://map.baidu.com/?panotype=street&panoid=09009100121804161753516041J&heading=333&pitch=16)、[东端回看](https://map.baidu.com/?panotype=street&panoid=09009100121804161753539761J&heading=10&pitch=12)、[玻璃连廊](https://map.baidu.com/?panotype=street&panoid=09009100121804161753575171J&heading=354&pitch=12)、[东侧门厅](https://map.baidu.com/?panotype=street&panoid=09009100121804161754034761J&heading=343&pitch=9)均为 2018 年 4 月。两处入口分别表现为高处玻璃跨廊和四盏球灯的深色矮门厅。用[阳光花园二期相册](https://mfang.58.com/anqing/xinfang/xq102037711/huxingtu/)交叉辨认，不把单张入口缩略图直接放在小区标点处。
- [迎江花木广场西段](https://map.baidu.com/?panotype=street&panoid=09009100121804161754167671J&heading=232)、[近台阶](https://map.baidu.com/?panotype=street&panoid=09009100121804161754228821J&heading=195)和[亭廊附近](https://map.baidu.com/?panotype=street&panoid=09009100121804161754288421J&heading=335)结合俯视核对。临街做卷闸、花架、盆栽与门牌，沿堤长向留出石阶和上平台。踏步和步行镜头用同一组高程。铺砖尺寸、每间铺宽、亭檐和花盆陈列均有估算。
- [安徽文明网 2022 年 11 月报道](https://ah.wenming.cn/tpjj/202211/t20221108_6508126.shtml)记载防洪墙彩绘共四组十六幅。模型选用轮渡、塔、桥、江豚与水岸植物等题材重新绘制。各画面的构图、顺序和柱跨分配为模型创作，未复制原画。
- [迎江区 2022 年公园开放报道](https://www.aqjjjc.gov.cn/index.php?a=show&c=index&catid=34&id=29514&m=content)用于核对标识及展板。[安徽体彩 2024 年报道](https://www.ahtycp.com/article/article8611.html)同时涉及长江江滩公园和康熙河景观带。结合临江栏杆、柳树和铺地辨认活动场，器械数量、色彩和落位均为示意。
- 水利办公楼、江花小区和谐水湾的照片及楼层判断见[东段记录](east23-river-review.md)。堤顶、道路和临水一侧高程独立。沿江不同位置的江面、台地与防洪墙之间有高差，未取得工程断面图。

模型沿用既有岸线、水位切换和精细区边界。全景链接有时会转至较新版本，照片与地图瓦片仅供核对。街景中的招牌可能随年代变化。
