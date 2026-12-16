# 安庆 · 江城漫游

[打开老城](https://anqing.54gov.com/) · [四分钟空中巡航](https://anqing.54gov.com/?tour=air) · [走进倒扒狮](https://anqing.54gov.com/?walk=dao) · [数据与精度](https://anqing.54gov.com/credits/) · [构建检查](https://github.com/olmowang/Wandering-Around-Anqing/actions/workflows/check.yml)

![从迎江寺上空看振风塔与长江大桥的场景渲染](src/assets/entrance.webp)

从江边起飞，跟着龙山路向北看校舍和街巷，折回人民路，最后在振风塔前看江。也可以走上江堤的半圆露台，切换丰水与枯水，观察旧水塔下方的台座和滩地。

精细范围约 4.47 平方公里，西至四方城一带，北至菱湖南路，东至棋盘山路，南抵长江。边界参考现有道路和江岸线，部分以折线连接。外围用于交代山、水、桥和城市轮廓。模型综合不同年代的资料，楼高、屋面、材质、岸坡和水位含估算，只适合非商业文化展示。

## 在本机打开

使用 Node.js 24、pnpm 11.25.0 和能以 `c++` 命令运行的 C++17 编译器（Linux 的 GCC 或 macOS 的 Clang）。版本见 [Node 版本文件](.node-version)和 [package.json](package.json)。原生程序仅在构建时计算建筑遮蔽，浏览器无需安装插件。Windows 可在 WSL 中构建。

在克隆下来的仓库根目录执行以下命令。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run build
pnpm run preview
```

访问 [本机预览](http://127.0.0.1:4173/)。更换端口可执行 `PORT=8080 pnpm run preview`。关闭预览用 Ctrl+C。修改后重新构建再刷新。提交前执行 `pnpm run check`，它会先跑测试再完整构建和验收。

依赖安装后，构建从校正过的文本和材质起步，不再请求地理数据、私人照片或任何 API 密钥。`dist/` 可整目录托管。请用 HTTP 服务访问，保留文件名及目录层级。`.bin` 由应用自行还原，主机不应额外给这些文件设置 `Content-Encoding: gzip`。

## 漫游

| 操作 | 方式 |
| --- | --- |
| 旋转、平移、拉近 | 单指或左键拖动，双指或右键移动，捏合或滚轮缩放，点击地面 |
| 识别建筑和街道 | 点普通建筑查高度来源，点路面看名称，按 `/` 搜索 |
| 从空中看街区 | 按 `F` 启动「航拍」，空格暂停，可调速和拖动进度，拖动画面接管镜头 |
| 逐站看地标 | 「巡游」依次介绍可观察的地标 |
| 走到街上 | 「步行」选择路线，用播放键或 W / S 移动，西段江堤可走入近处露台 |
| 切换天色和水位 | `1`、`2`、`3` 分别为晴天、黄昏、夜景，`R` 切换江水丰枯 |
| 路网和注记 | `M` 切换路网，`L` 切换注记，`H` 回到初始视角，`?` 查看说明 |
| 听音乐 | 默认静音，点击音符开启。用 Web Audio 合成原创五声音阶旋律和风声，切到后台暂停 |

网页使用 Three.js 和 WebGL 2，按视口载入压缩网格。不能启动三维渲染时，仍可搜索与浏览二维路网。

## 改一个街区

先从 [道路索引](data/blocks/roads-odbl.jsonl) 找街名，再看 [街区索引](data/blocks/index.jsonl)。例如倒扒狮在 [old-27](data/blocks/old-27/) 一带。一行代表一条记录。只改一栋楼的高度通常只需改所在街区的 `style.jsonl` 一行，保留稳定 ID。地图和点选编号由构建程序生成。

| 路径 | 用途 |
| --- | --- |
| [data/blocks](data/blocks/README.md) | 42 个老城格、96 个外围格。按来源分开保存轮廓，另存高度、样式与街景参数 |
| [data/landscape](data/landscape/README.md) | 道路、水岸、地形、植被、车辆、地表纹理和可下载地理图层 |
| [data/geometry](data/geometry/) | 重点建筑参数、寺院与校园平面 |
| [tools](tools/) | 建筑、地标、江堤、步道生成器，光照计算及静态打包 |
| [src](src/) | 浏览器界面、漫游相机、合成音乐、材质、模型缩略图和署名页 |
| [scripts](scripts/) | 从文本还原、测试、构建、隐私审查与本地预览 |
| [photos](photos/README.md) | 只接收经 PR 提交且可以公开的参考照片，不会随网页构建发布 |
| `.build/`、`dist/` | 本地临时文件、校验清单和最终站点，不进 Git |

请先阅读 [贡献指南](CONTRIBUTING.md)。使用 AI 协作时一并阅读 [代理规范](AGENTS.md)和 [街区建模 Skill](.agents/skills/anqing-block/SKILL.md)。

## 数据和许可

**原创代码采用 [MIT](LICENSE)。** 独立原创的手绘几何与纹理由安庆江城漫游贡献者按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。使用、改编时保留署名，注明改动。完整场景含限非商业使用的数据。请按 [各图层的许可与出处](DATA-LICENSE.md) 使用。

- 地图和派生矢量数据库使用 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，依 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 开放。见 [WGS 84 数据](data/landscape/odbl/geographic/)和[站内下载](https://anqing.54gov.com/credits/#download)。
- [GlobalBuildingAtlas](https://github.com/zhu-xlab/GlobalBuildingAtlas#license-notice) 完整数据采用 CC BY-NC 4.0。其开放轮廓子集单列为 ODbL。补充来源包括 [CBMF](https://zenodo.org/records/18595960)、[CMAB](https://data.mendeley.com/datasets/b4t2wxhn2y/5)、[CNBH](https://zenodo.org/records/7064268)。
- 地形使用 [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/)，水域和地表分色参考 [Sentinel-2](https://registry.opendata.aws/sentinel-2/)。完整署名及修改说明见 [DATA-LICENSE.md](DATA-LICENSE.md)。
- 渲染库 [Three.js](src/credits/three.txt) 和网格编解码库 [meshoptimizer](src/credits/meshopt.txt) 各按其 MIT 许可使用。

## 发布与验收

Cloudflare Pages 项目使用 GitHub Git 集成，生产分支为 `main`，根目录为仓库根目录，构建命令为 `pnpm run build`，输出目录为 `dist`。Node.js 版本由 `.node-version` 指定，构建环境的 `PNPM_VERSION` 设为 `11.25.0`。GitHub Actions 检查每个 PR 和主分支，不存放部署凭据。为节省构建次数，Pages 只在推送到 `main` 时自动部署生产版本，其他分支请在本机预览。合并前请确认 PR 的检查通过。

本项目自定预算为整站 28 MiB、单文件 2.5 MiB、最多 512 个发布文件。预算由 [budget.mjs](scripts/budget.mjs) 执行，超过任一项的 70% 会输出提示。[Pages 平台上限](https://developers.cloudflare.com/pages/platform/limits/)另计。

### 怎么复查发布结果

1. 对照 `main` 最新提交和 Pages 生产部署的提交号。两项构建独立运行，需分别检查结果。不要手工上传 `dist`。
2. 在无缓存的浏览器中分别打开[西段江堤](https://anqing.54gov.com/?walk=west)、[枯水期的老水塔](https://anqing.54gov.com/?place=greywater&water=low)和[丰水期的老水塔](https://anqing.54gov.com/?place=greywater&water=high)。从[数据页](https://anqing.54gov.com/credits/#download)试下载一份地图归档。
3. 构建会在 `.build/manifest.json` 写入文件大小和 SHA-256。比较体积时使用同一 Node.js 主版本，压缩实现可能随版本变化。整站体积看清单中的 `stats.bytes`，首屏流量另用浏览器网络面板，在禁用缓存、未移动镜头时测量。
