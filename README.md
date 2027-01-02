# 田野图册

[三维预览](https://huangyuke914235.github.io/jianmo/)　·　[数据来源与使用条件](https://huangyuke914235.github.io/jianmo/sources.html)

本仓库为非商业研究演示的静态发布站。临海镇参考范围内可见体块 18,923 个，南小吾村 2,015 个。模型包含跨时相遥感估值和推演外观。村居界线仅供研究参考。没有连续街景与现场量测，不能据此认定真实楼高或产权。

首页可下载建筑与院落 GLB 和逐栋复核 CSV。进入预览后可切换卫星时相、ESA WorldCover 2021 和高度提示，按编号定位，并查看轮廓交叠或轴线交叉。请通过 HTTP 服务访问并开启 WebGL 2。

含 GlobalBuildingAtlas 估值的模型按 CC BY-NC 4.0 用于非商业研究。© OpenStreetMap contributors 和 Overture 的独立数据包适用 ODbL 1.0。各来源保留其原始许可和署名，详见 [sources.html](sources.html)。请勿将历史版本中的样区影像用于再分发。

## 课堂版

[临海镇高清三维](https://huangyuke914235.github.io/jianmo/preview/?site=LH&base=hd) · [南小吾村高清三维](https://huangyuke914235.github.io/jianmo/preview/?site=NX&base=hd) · [Blender 4.5 LTS 工程](https://github.com/huangyuke914235/jianmo/tree/classroom-blender)

在线版使用 ArcGIS 官方地图作为三维场景下的地面，按视角近似配准。可通过 base=sentinel 直接使用 Sentinel-2。高清影像不会写入下载的模型。近景地表细节、光照与外墙为示意。完整出处和访问说明见 sources.html。


本次修订对 20,938 个原可见体块做了自动交叉比对。1,976 个屋面采用两期稳定像元调色，3,468 处优先复核。两地累计 59 个候选体块、1,260 块推演院地和 475 处门洞。补建候选可单独隐藏，未并入原统计。GLB 内 inferred_scope 是候选体块，newyard_scope 是推演院地与门墙。

## 第六版

临海镇补采 4 幅 GBA.Height 后，按相近的两源估值修订 358 个体块，修正 42 处墙脚间隙。南小吾村保留原高度，补入两个 GBA.Polygon 自提取轮廓作为候选。近景树冠与地表同步更新。原建筑编号和历史估值可在高程对照表追溯。

[临海估高示例](https://huangyuke914235.github.io/jianmo/preview/?site=LH&building=131443) · [南小吾村候选示例](https://huangyuke914235.github.io/jianmo/preview/?site=NX&building=R-5)


## 第七版

在建筑卡片展开「院地与立面核对」查看实际轮廓与 2021 年地类分类的叠合。可下载全部 20,938 行空间核对结果及对应的历史影像目录。新增 [Shi 等的东亚轮廓](https://zenodo.org/records/8174931) 和 [Yan 的 PDLC](https://zenodo.org/records/17231974) 均采用 CC BY 4.0。进行了空间匹配、分类采样、地面材质约束及程序门窗调整。无新增单栋实拍，影像目录不含原片。GLB 保留原几何，新增材质在网页和 Blender 工程中查看。详见[方法和限制](https://huangyuke914235.github.io/jianmo/sources.html#spatial)。


## 第八版

网页支持按编号切换 SinoLC‑1 与 PDLC 地类，核对原院地、修订院地和历史全色档案。实际核对的是地类与遥感产品，尚无可逐栋绑定的街景。近景门窗和檐沟依据模型开口推演。来源包括 Zhuohong Li 等的 [SinoLC-1 华东](https://zenodo.org/records/7709370) 及 [华北](https://zenodo.org/records/7709035)（CC BY 4.0）、[SinoBF-1](https://zenodo.org/records/17844789)（CC BY-NC 4.0），用于裁切、分类统计与估计用途匹配。仅供非商业研究。见[数据说明](https://huangyuke914235.github.io/jianmo/sources.html#eighth)。

## 第九版 · 六年屋面分类与六期真彩色

[临海镇屋面示例](https://huangyuke914235.github.io/jianmo/preview/?site=LH&building=137164) · [南小吾村屋面示例](https://huangyuke914235.github.io/jianmo/preview/?site=NX&building=1751265) · [筛选规则、来源与时序表](https://huangyuke914235.github.io/jianmo/sources.html#ninth)

按编号复查 20,938 个主体与 59 个补建候选。1,100 个主体有限调色，1,046 个增加推演屋面构件。305 个轮廓和 505 处推演院地列为优先核查。两类疑点可能重复。新增屋面数据在网页加载时叠加，单独下载的 GLB 包含调色与推演屋面网格。第八版及更早的历史表格记录当时的基准值。

本次使用经处理的 2026 年 Copernicus Sentinel-2 数据，以及 Liu 等的 [CBRA](https://zenodo.org/records/7861676) 和 Bin Zhang 的 [ChinaPV](https://zenodo.org/records/20179001)（均已裁切统计，CC BY 4.0）。未取得用于逐栋建模的亚米级原片和实拍立面。

## 第十版 · 复查 792 处疑点

[临海镇运动场示意](https://huangyuke914235.github.io/jianmo/preview/?site=LH&building=132558&focus=place) · [南小吾村补建候选](https://huangyuke914235.github.io/jianmo/preview/?site=NX&building=1751313&focus=place) · [方法、来源和两地疑点表](https://huangyuke914235.github.io/jianmo/sources.html#tenth)

对临海镇 496 处、南小吾村 296 处编号逐一做了自动空间比对。优先核查 61 处多源重叠。758 处增加推演立面、院门或檐边。新增独立场地示意不计入原有建筑数。未取得亚米级原片或可定位至单栋的实拍立面。保留原主体轮廓与估高。

限非商业研究展示。使用 Zhu 等 [GBA.LoD1](https://huggingface.co/datasets/zhu-xlab/GBA.LoD1)（[Taylor Geospatial 转换版](https://source.coop/tge-labs/globalbuildingatlas-lod1)，CC BY-NC 4.0），Chen 等 [GBHM](https://zenodo.org/records/13285155) 和 [WRI、Meta CHM](https://registry.opendata.aws/dataforgood-fb-forests/)（CC BY 4.0），已做局地裁切、配准对照和统计。详见来源页。

## 第十一版

[南小吾村逐院图册](https://huangyuke914235.github.io/jianmo/courts.html) 连到 61 处三维视角与外部影像目录。校正两地共 206 组院门。南小吾村工程增加 61 台按院落编号命名的相机和 3,903 个推演构件。未取得逐栋实景或原片。

## 第十二版 · 院落与轮廓配准

[两院复核](https://huangyuke914235.github.io/jianmo/courts.html#O-649) 支持对比原位和邻域平移试算。未改动房界、院界或估高。O-649 的开口、O-638 的窗侧收边和两院树木均为推演。逐栋匹配了 1∶1 万检索图幅，并以两地各七期 Sentinel-2 数据核对植被变化。

## 第十三版 · 屋面细化与 61 院对照

[三档复核图册](https://huangyuke914235.github.io/jianmo/courts.html#O-732) · [金海村参考](https://huangyuke914235.github.io/jianmo/sources.html#jinhai) · [方法与核对表](https://huangyuke914235.github.io/jianmo/sources.html#thirteen)

两地 792 处按原网格新增 26,593 件可切换推演构件。三种配准范围下，23 处院落持续重叠。对原位和 150 米试算共同范围另做完整像元核对，优先复查 O-732、1753103 和 O-715。O-649、O-638 仍未确认附房。没有新增逐栋实拍或可用于重建的亚米级原片，未据此增建或调整估高。图册五幅近景为 Blender 渲染。

## 第十四版 · 片区对照

[南小吾村相邻院落](https://huangyuke914235.github.io/jianmo/field.html#1753103) · [金海村两窗](https://huangyuke914235.github.io/jianmo/field.html#142423) · [数据、署名及许可](https://huangyuke914235.github.io/jianmo/sources.html#fourteen)

两地 20,938 个已有主体按 JRC 2018 年建成面格值加权对照。新增六个窗口的历史分类和 2026 年七期 Copernicus Sentinel-2 真彩色及 NDVI。475 处推演院墙按现有网格细化。未获得足以确认单栋立面的实拍或新增亚米级原片。图上待查区不属于已证实的漏建房屋。限非商业研究。

## 第十五版 · 片区三维核对

[南小吾村 O-649](https://huangyuke914235.github.io/jianmo/field.html?view=3d#O-649) · [O-638](https://huangyuke914235.github.io/jianmo/field.html?view=3d#O-638) · [临海镇金海村 S2](https://huangyuke914235.github.io/jianmo/field.html?view=3d&mark=S2#142423) · [数据与方法](https://huangyuke914235.github.io/jianmo/sources.html#fifteen)

六个局部模型可在网页直接旋转，叠加七期 Sentinel-2 影像、历史屋面和两种地类，支持平面与三维切换。新增 38 条间隙线、61 处院地和金海村 4 片待查区的道路分类复核。证据不足处保留原有模型，未根据分类图推定院门、补楼或连廊。测得的数值来自模型与分类图，不能当作现场测绘。仅用于非商业教学与研究。