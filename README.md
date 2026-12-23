# 安庆 · 江城漫游

[打开老城](https://anqing.54gov.com/) · [四分钟空中巡航](https://anqing.54gov.com/?tour=air) · [走进倒扒狮](https://anqing.54gov.com/?walk=dao) · [数据与精度](https://anqing.54gov.com/credits/) · [构建检查](https://github.com/olmowang/Wandering-Around-Anqing/actions/workflows/check.yml)

![从迎江寺上空看振风塔与长江大桥的场景渲染](src/assets/entrance.webp)

从江边起飞，跟着龙山路向北看校舍和街巷，折回人民路，最后在振风塔前看江。也可以走上江堤的半圆露台，切换丰水与枯水，观察旧水塔下方的台座和滩地。

精细范围约 4.47 平方公里，西至四方城一带，北至菱湖南路，东至棋盘山路，南抵长江。边界参考现有道路和江岸线，部分以折线连接。外围用于交代山、水、桥和城市轮廓。模型综合不同年代的资料，楼高、屋面、材质、岸坡和水位含估算，只适合非商业文化展示。

[走近劝业场右巷](https://anqing.54gov.com/?walk=xinhuali&step=4.239,0,-53.521,10&time=sun) · [从近圣街上坡](https://anqing.54gov.com/?walk=jinsheng&time=sun) · [清节堂内街](https://anqing.54gov.com/?walk=qingnei&time=sun) · [滨江桥上望江](https://anqing.54gov.com/?walk=binjiang&time=sun) · [人民路 528 号](https://anqing.54gov.com/?walk=bank528&time=sun) · [人民路东段](https://anqing.54gov.com/?walk=renmindong&time=sun)

搜索“高琦小学”“墨子巷口”“天桥”或“劝业场”，选择带“街景视角”的结果，可直接进入相应路段。沿街细化的依据、年代和未核实范围见[街景核对记录](docs/longshan-qingjie-renmin-field-review.md)及[早期补丁索引](docs/street-patch-index.md)。

从[四中校门](https://anqing.54gov.com/?walk=longshan&step=575,0,116.564,4&time=sun)看龙山路的坡口，或到[后操场看明伦堂](https://anqing.54gov.com/?walk=minglun&time=sun)。江边可以从[花木铺前拾级上堤](https://anqing.54gov.com/?walk=huajie&time=sun)，也可走近[堤外的十六幅彩绘](https://anqing.54gov.com/?walk=huabi&time=sun)、[柳树下的健身场](https://anqing.54gov.com/?walk=hepan&time=sun)和[八号、九号码头对街](https://anqing.54gov.com/?walk=matou&time=sun)。

分区核对记录可查阅[四中和沿江路](docs/river-fourth-review.md)、[江花小区至棋盘山路口](docs/east23-river-review.md)、[孝肃路东段](docs/xiaosu23-review.md)、[玉虹街和四方城](docs/west23-review.md)、[菱湖南路和宜城路](docs/north23-review.md)、[华中西路和湖心南路](docs/east23-review.md)。各段取自不同年代的影像，步行线用于浏览模型。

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
| 查看和写留言 | 右键单击，触屏长按后松开，或点介绍卡上的「留言」。右键拖动仍然平移 |
| 从空中看街区 | 按 `F` 启动「航拍」，空格暂停，可调速和拖动进度，拖动画面接管镜头 |
| 逐站看地标 | 菜单里的「地标巡游」依次介绍可观察的地标 |
| 走到街上 | 「步行」选择路线，用播放键或 W / S 移动，西段江堤可走入近处露台 |
| 切换天色和水位 | 默认是丰水期的黄昏。点右上角的「黄昏 · 丰水」切换，或按 `1`、`2`、`3` 选晴天、黄昏、夜景，按 `R` 切换江水丰枯 |
| 路网和注记 | `M` 切换路网，`L` 切换注记，`H` 回到初始视角，`?` 查看说明 |
| 截图 | 按 `U` 或在菜单里选「隐藏界面」收起全部按钮，仍可拖动取景，点一下画面或按 Esc 恢复 |
| 分享 | 点右上角的分享按钮。链接带有当前视角、天色和水位，手机打开系统分享面板，电脑复制链接 |
| 动态车流 | 在「更多」里暂停或恢复。沿江中路、沿江东路、人民路（宜城路以东）和菱湖南路采用固定车道循环，未模拟信号灯和转弯让行。开启系统减少动态效果时默认暂停 |
| 听音乐 | 默认开启，第一次点击或拖动画面时开始播放。点音符静音，网页会记住选择。用 Web Audio 合成原创五声音阶旋律和风声，切到后台暂停 |

网页使用 Three.js 和 WebGL 2，按视口载入压缩网格。不能启动三维渲染时，仍可搜索与浏览二维路网。

## 留言审核和访客统计

静态场景可独立运行。留言与访客总数使用同源的可选接口。接口不可用时不显示虚构的访客数，留言会提示服务不可用。

- **本机检查**　运行 `pnpm run preview` 后打开[本机地图](http://127.0.0.1:4173/)和[本地测试审核页](http://127.0.0.1:4173/review)。测试数据仅存于忽略提交的 `.cache/community.sqlite`，不进入网站构建。提交后在审核页刷新，选择通过或驳回。重新打开原处的留言簿查看结果。已通过的留言可撤下。
- **上线准备**　在单独的 D1 数据库执行 [community.sql](scripts/community.sql)，将库以 `COMMUNITY` 绑定给 Pages 生产环境，随后按原有 Git 集成构建。预览分支不要共用生产数据库。仓库根目录的 `functions/api` 提供公开接口，`dist/_routes.json` 将调用限制为 `/api/*`、`/admin` 和 `/admin/*`。无需把登录凭据写进网站。详见 [Pages 绑定](https://developers.cloudflare.com/pages/functions/bindings/)与[路由说明](https://developers.cloudflare.com/pages/functions/routing/)。
- **线上审核**　打开[审核后台](https://anqing.54gov.com/admin)，使用授权邮箱的验证码或对应的 Cloudflare 账号登录。可在手机上通过、驳回、撤下和翻页，使用完毕可点「退出登录」。不依赖本机服务。
- **管理员配置**　将站点的 `/admin` 和 `/admin/*` 绑定到同一 Cloudflare Access 自托管应用，仅允许指定的单个邮箱。生产环境配置 `REVIEW_HOST`（站点主机名）、`REVIEW_ISSUER`（含 HTTPS 的 Access 团队域名，无尾斜杠）、`REVIEW_AUD`（该应用的 AUD）和 `REVIEW_OWNER_SHA256`（去除首尾空白、转小写后的邮箱的 UTF-8 SHA-256 小写十六进制摘要）。[服务端验证](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/)使用团队公钥；更换管理员需同步更新 Access 策略和环境配置并重新部署。配置缺失时禁止访问。勿将个人邮箱、会话凭据或生产数据库绑定放入仓库和预览环境。
- **统计口径**　从启用统计起，每个浏览器在当前域名的本地存储中生成随机编号，数据库仅保存其摘要。更换浏览器、域名、设备或清除存储可能重复计数，禁用存储则仅读总数。该值为近似累计访客，无法追溯启用前的访问，也无法完全排除自动请求。
- **数据范围**　普通楼房按稳定编号、地标按 ID、道路按路段编号归组，其余位置按 30 米网格归组。正文最多 280 字符，署名可不填。留言、审核状态和提交时间保存在数据库。对同一来源作短时限频，记录按小时变化的地址摘要，一小时以上的限频记录在后续提交时清理。驳回或撤下仅改变状态。

## 如何参与

熟悉安庆哪条街，就可以把它做得更细。不会写代码也行，照片由你提供，建模交给你的 AI 编程助手。

1. 选一个街区，拍几张照片，尽量包括正面、转角和屋顶。只用自己拍的或许可明确的照片。
2. 复制下面的模板，粘贴给能操作本机文件和 GitHub 的 AI 编程助手，比如 Claude Code 或 Codex。
3. 按它的提问说明街区、提供照片，看过前后对比图再让它提交。
4. 它会替你发起 PR。检查通过并经维护者确认后，改动就会出现在网站上。

<!-- contribute-prompt:start 由 docs/contribute-prompt.md 生成，请勿直接修改 -->
```text
请帮我参与「安庆 · 江城漫游」，用我提供的照片把老城的一个街区做得更细。仓库在 https://github.com/olmowang/Wandering-Around-Anqing 。请按下面的顺序做，一步做完再做下一步。

1. 准备仓库。用我的 GitHub 账号 fork 仓库并克隆到本机，从最新的 main 新建分支。如果缺 Node.js、pnpm、C++ 编译器，或者还没登录 GitHub，告诉我怎么装、怎么登录。不要让我把密码或令牌发给你。
2. 读约定。完整阅读 AGENTS.md、.agents/skills/anqing-block/SKILL.md、CONTRIBUTING.md 和 photos/README.md，后面都照着做。
3. 问我想细化哪个街区。我说出街名或大概位置后，在 data/blocks/roads-odbl.jsonl 里查到格号，跟我确认范围。再看看仓库的 Issue 和 PR 里有没有人在做同一处。
4. 请我提供照片。告诉我还缺哪些角度，比如街道正面、转角、屋顶和门窗细部，并问清拍摄年月和朝向。只用我自己拍的或许可明确的照片，不要从网上找图。没有照片就停下来等我。
5. 处理照片。先问我哪些照片愿意公开。不愿公开的只在本机参考，不要提交。要放进仓库的，去掉定位等元数据，遮住人脸、车牌和私人门牌，每张不超过 300,000 字节，再让我逐张看过，并确认同意按 CC BY 4.0 公开。
6. 细化街区。先告诉我打算改哪些建筑、依据哪张照片，我同意后再改。只改这个街区，照片只用来核对，不要贴到模型上。看不清的地方标明是估算，不要编造尺寸。
7. 检查。运行 pnpm install --frozen-lockfile --ignore-scripts 和 pnpm run check，没通过就找出原因改好，不要跳过或放宽检查。再运行 pnpm run preview，在桌面和手机尺寸下，用相同视角给我看修改前后的截图。
8. 提交。给我看改动的文件清单，我确认后再 commit，邮箱用 GitHub 提供的隐私邮箱。推送到我的 fork，向原仓库的 main 分支发起 PR，写清街区、照片来源和拍摄年月、哪些是估算、检查结果，并附上前后截图。最后把 PR 链接发给我。
```
<!-- contribute-prompt:end -->

模板只在 [docs/contribute-prompt.md](docs/contribute-prompt.md) 里修改，改完运行 `pnpm run sync:prompt` 更新本节。网站面板在构建时读取同一份文件。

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

**项目有权授权的原创代码采用 [MITNC-1.0](LICENSE)。** 此前按 [MIT](https://github.com/olmowang/Wandering-Around-Anqing/blob/23452b375bf80dd3e03617234a6a652d3a384da3/LICENSE) 发布的版本仍按当时的许可使用。 独立原创的手绘几何与纹理由安庆江城漫游贡献者按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。使用、改编时保留署名，注明改动。完整场景含限非商业使用的数据。请按 [各图层的许可与出处](DATA-LICENSE.md) 使用。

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
