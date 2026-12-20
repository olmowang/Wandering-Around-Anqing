# 数据、媒体与署名

[MITNC-1.0](LICENSE) 只覆盖项目有权在该许可下授权的原创软件、着色器、合成配乐程序、构建脚本和配套软件说明。此前按 [MIT](https://github.com/olmowang/Wandering-Around-Anqing/blob/23452b375bf80dd3e03617234a6a652d3a384da3/LICENSE) 发布的版本仍按当时的许可使用；第三方和权利未厘清的既有贡献不因本次变更改许可。数据、贴图和渲染图另按以下来源区分。若一个文件混合多个来源，复用者需逐层检查。保留所有适用的署名、许可链接和修改说明。

## 项目原创内容

安庆江城漫游贡献者独立创作且有权授权的手绘几何、纹理和图形，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。署名建议为「安庆江城漫游贡献者，https://anqing.54gov.com/ ，已作修改」。未修改时省略末句。由其他数据集改绘、配准或渲染而来的内容仍受上游许可约束。场景截图和卡片缩略图包含多个图层，不按纯原创纹理处理。

投稿照片应具备明确的公开许可和署名方式，见[照片规范](photos/README.md)。仅供内部校对的参考照、照片定位、私人图集、航拍画面和卫星影像切片未包含在本仓库中。

## 地图与建筑

| 来源 | 使用范围和处理 | 许可及署名 |
| --- | --- | --- |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | 道路、铁路、水系、用地、区界、码头、部分建筑和细化边界。经裁剪、简化、定位校核和坐标变换 | © OpenStreetMap contributors，数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 使用与分享 |
| [GBA.ODbLPolygon](https://huggingface.co/datasets/zhu-xlab/GBA.ODbLPolygon) | `go.jsonl` 仅保存开放轮廓，相关上游包括 OSM 和 [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints) | Zhu et al., 2025，ODbL 1.0。对应高度须单独查看来源 |
| [GBA.LoD1](https://doi.org/10.14459/2025mp1782307) | [分区镜像](https://source.coop/tge-labs/globalbuildingatlas-lod1)，`gb.jsonl`、`style.jsonl` 中相应高度及生成的模型。裁切、对齐、匹配、修形和网格化 | [项目许可说明](https://github.com/zhu-xlab/GlobalBuildingAtlas#license-notice)和 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)，限非商业使用 |
| [CBMF v2](https://zenodo.org/records/18595960) | `cb.jsonl` 及部分属性与高度。上游含 [3D-GloBFP](https://doi.org/10.5281/zenodo.11397014) | Yue Zheng、Xucai Zhang、Geng Liu、Yangzi Che、Youli Zeng、Yan Yi、Caigang Zhuang、Xiaoping Liu，CC BY 4.0 |
| [CMAB v5](https://data.mendeley.com/datasets/b4t2wxhn2y/5) 和 [处理版 v2](https://doi.org/10.6084/m9.figshare.27992417.v2) | `cm.jsonl`、建筑属性和高度，按街区拆分 | Yecheng Zhang、Huimin Zhao、Ying Long，[v2 的 DOI 许可登记](https://api.datacite.org/dois/10.6084/m9.figshare.27992417.v2)为 CC BY 4.0 |
| [CNBH-10 m](https://zenodo.org/records/7064268) | 2020 年建筑高度栅格采样，单个像元可能覆盖多栋楼 | Wanben Wu，CC BY 4.0 |

GlobalBuildingAtlas 的论文署名为 Zhu, X. X., Chen, S., Zhang, F., Shi, Y. & Wang, Y. (2025). [GlobalBuildingAtlas: an open global and complete dataset of building polygons, heights and LoD1 3D models](https://doi.org/10.5194/essd-17-6647-2025). Earth System Science Data, 17, 6647–6668.

[独立地理归档](data/landscape/odbl/geographic/)含分层的来源元数据。[下载页](https://anqing.54gov.com/credits/#download)提供七个 gzip 压缩的 GeoJSON 文件。涉及 OSM 的派生数据库按 ODbL 1.0 分享。OSM 的 `osm.jsonl`、`go.jsonl` 和 `structures-osm.geojson` 与高度记录分开存放，后一个归档只有高度来源标签。不得把受限高度数值附加到 ODbL 下载中。发布使用 OSM 数据的作品时，需在可见位置保留地图署名和许可入口，并按 ODbL 履行派生数据库共享义务。

`hand.jsonl` 表示绘制方法。由既有图层修订的轮廓仍需保留原始许可。`style.jsonl` 中的人工估算、规则校正和两源匹配可能依赖原始数据。若想商业使用，需自行排除受限图层及其衍生结果，并核对替换来源的授权。

## 地形与地表

使用 [Copernicus DEM GLO-30](https://doi.org/10.5270/ESA-c5d3d65)，经平滑、重采样和局部高程调整。[产品许可](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf)要求保留相关声明。

> produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
>
> The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30

[Sentinel-2 L2A](https://registry.opendata.aws/sentinel-2/) 用于提取和校验水域、地表分色。[Sentinel 数据条款](https://ewds.climate.copernicus.eu/licences/ec-sentinel)适用于相应的上游数据。

> Contains modified Copernicus Sentinel data 2026

Esri World Imagery 和 Wayback 影像用于位置和轮廓校核，提供方包括 Esri、Maxar、Earthstar Geographics 和 GIS 社区等。仓库未分发影像。CLSM 东亚建筑轮廓和 Overture Maps Buildings 仅作候选比较。各地标的实拍角度、视频或俯视替代资料、推算部分及建筑高度比例列在[数据与精度](https://anqing.54gov.com/credits/)中。
