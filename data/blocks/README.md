# 改一栋楼

先查 [道路索引](roads-odbl.jsonl) 找老城分块。例如，搜“倒扒狮步行街”可以定位到 [old-27](old-27/)。同一条路会穿过多个分块。索引记录道路中心线经过的格子，临街楼体也可能在相邻格子里。每栋楼以字符串 `id` 关联各文件。数字拾取编号由构建脚本按顺序生成，不能用它跨版本找楼。

1. 在街区的 `style.jsonl` 搜 `id`。调整高度时改 `h` 和高度依据 `source`，核实层数后再改 `levels`。一行一栋楼，不要重排无关记录。
2. 修改轮廓时，在同一街区对应来源的文件中找相同 `id`，只调整 `rings`。保留原有 `survey`。构建器比对轮廓，发生变化时自动重新计算朝向、包围盒、楼顶点和俯视图。
3. 增补手绘楼体时往 `hand.jsonl` 和 `style.jsonl` 各加一行，ID 在全库唯一，以小写字母或数字开头，只用小写字母、数字和短横线，最多 64 字符。沿用已有记录时保留其原始 ID。新楼无需 `survey`。记录依据及估算范围，并在 PR 中说明。
4. 检查 `details.jsonl` 有无同 ID 的专用外观。修改此类房屋时要核对造型脚本和照片，预览正侧面、屋顶、相邻人行道以及远景。地标另有专用建模脚本。
5. 在仓库根目录执行 `node --test scripts/blocks.test.mjs`，再执行贡献指南规定的全站构建和检查。

## 坐标和几何

[分块索引](index.jsonl) 的 `x,z` 是格心，`size` 为边长。老城 `old-00` 到 `old-41` 为 360 米格，外围 `far-042` 到 `far-137` 为 1,680 米格。同一区域可能同时有两级网格，建筑按其轮廓质心所在格和精细区边界归属。跨格移动时，轮廓、样式和街景附加记录一起移入新格，保留原 ID。

坐标以米计。先将 WGS 84 经度、纬度投影到 EPSG:32650，再按下式转为场景坐标。

```text
x = easting - 505755.86444114597
z = 3377517.551894765 - northing
```

原点为东经 117.06°、北纬 30.53°。x 向东为正，z 向南为正。局部角度用弧度，从正 x 转向正 z 为正。切勿把 GCJ-02 或 BD-09 数值直接填入。厘米级存储精度不代表实测精度。

`rings` 为一个外环及可选的内院环，顶点是 `[x,z]`，首点不要重复。在 x、z 平面按鞋带公式计算，外环有向面积为负、内院为正。下例仅用于说明格式，不能作为新增楼体提交。

```json
{"id":"example-001","rings":[[[0,0],[0,8],[14,8],[14,0]]]}
```

```json
{"id":"example-001","h":9.6,"source":"manual","levels":3,"kind":"lane","seed":12345}
```

`survey` 保存本轮校核使用的几何基线。其 `box` 和 `roof` 来自轮廓取整前的几何计算，`hash` 用于识别轮廓改动，`chart` 关联初始俯视图。请勿改写校核值、手工更新散列或将其复制到新楼。

## 分层和来源

| 文件 | 内容 |
| --- | --- |
| `hand.jsonl` | 人工绘制、修正的轮廓 |
| `cb.jsonl` 与 `cm.jsonl` | CBMF 与 CMAB 轮廓 |
| `gb.jsonl` | GlobalBuildingAtlas 完整数据的轮廓，限非商业使用 |
| `osm.jsonl`、`go.jsonl` | OpenStreetMap 与 GBA.ODbLPolygon 轮廓，按 ODbL 维护 |
| `style.jsonl` | 高度及依据、层数、造型类别、稳定随机种子 |
| `details.jsonl` | 街景造型参数、老街立面及沿街观测记录。仅部分分块有此文件 |

高度和轮廓的数据源可能不同。高度依据 `gba`、`cbmf`、`cmab`、`cnbh` 分别对应 GlobalBuildingAtlas、CBMF、CMAB、CNBH。其余取值为 `manual` 人工估算、`checked` 逐项复核估算、`paired` 两源匹配、`rule` 分类调整、`type` 同类估算、`floors` 楼层折算、`reported` 公开记载的约数。保留上游许可。含 GBA 完整数据及其高度的版本仅用于非商业展示。OSM 下载文件只同步轮廓和来源标签，不包含项目估计的高度值。

`kind` 取 `lane` 低层、`courtyard` 院落、`arcade` 近代街屋、`block` 多层住宅、`tower` 高层住宅、`office` 商办或 `factory` 厂房。`seed` 为非负整数，改单栋楼高度无需改动它。

`details.jsonl` 中 `route` 为巡航沿线普通楼体的专用造型，`frame` 为楼体中心和朝向，`w,d` 为宽深。修改轮廓后，构建器按新包围盒及最接近的原有朝向更新这些数值。大幅修改需同时复核局部造型、台阶与门面。旧记录中 `shop.values.points` 用局部东、北坐标，北向数值等于负 z。其旧轮廓及楼高只作历史依据，实际造型读取现行轮廓和 `style.jsonl`。`archive` 中的旧分段没有对应现行楼体，不参与渲染。

道路索引取自 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。其他层的完整署名与许可见仓库根目录说明。
