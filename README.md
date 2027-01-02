# 田野图册 · Blender 课堂工程

[进入三维预览](https://huangyuke914235.github.io/jianmo/) · [来源与使用条件](https://huangyuke914235.github.io/jianmo/sources.html)

## 六片区快速核对

[下载片区核对.blend](https://raw.githubusercontent.com/huangyuke914235/jianmo/classroom-blender/片区核对.blend)（5.4 MiB） · [网页预览](https://huangyuke914235.github.io/jianmo/field.html?view=3d#O-649) · [第十五版来源、许可与局限](https://huangyuke914235.github.io/jianmo/sources.html#fifteen)

Blender 4.5 LTS。顶部场景菜单可切换南小吾村四处、临海镇金海村两处。在 B 集合切换 SinoLC-1 和 PDLC 地面，C 集合可隐藏平面间隙线、待查区和推测通道。分类来自 Li 等的 SinoLC-1 和 Longxu Yan 的 PDLC 2021，经裁切和重投影，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。工程内文本“00 使用说明与数据来源”列有操作方法。保留相交三角面，边缘可能开口或局部越出地面。建筑外观、树冠与院落为推演，用于非商业教学研究。

## 全域工程

| 工程 | 默认相机 | 下载 |
|---|---|---|
| 射阳县临海镇 | 河道与桥头 | [LH.blend](https://raw.githubusercontent.com/huangyuke914235/jianmo/classroom-blender/LH.blend) |
| 晋州市南小吾村 | 主街与院落 | [NX.blend](https://raw.githubusercontent.com/huangyuke914235/jianmo/classroom-blender/NX.blend) |

用 Blender 4.5 LTS 打开单个工程，按 F12 可渲染默认视角。地表材质、相机与光照已设置，工程包含周边环境。米制单位，X 向东，Y 向北。建筑属性关联 BFP_FID 或 overture_row，in_study_area 保存研究范围标记。两份文件已分别重新打开并试渲染。

补建候选和院地门墙可以在大纲视图里分别隐藏。临海镇增加 53 个候选体块和 687 块院地，南小吾村增加 6 个候选体块和 573 块院地。院墙、门洞、附属建筑位置均为推断，新增候选未纳入原建筑数。两地共 1,976 栋屋面按两期 Sentinel-2 影像的稳定像元调色。

只供非商业教学与研究。高度来自遥感估值，立面、院落、桥栏、门窗、屋型与配色均含推演，不能作为现场测量。打包的两种材质数据为 Copernicus Sentinel-2 公开底图及依据树冠高度、红光和近红外数据及地物距离生成的近景地表，不含第三方高清影像或街景文件。在线浏览时，ArcGIS 官方地图在三维场景下方显示，网页会依据当前视角近似配准。

模型依据 Che 等的 3D-GloBFP、CNBH、CBRA、Zhu 等的 GlobalBuildingAtlas、© OpenStreetMap contributors、Overture Maps、Copernicus、Meta / WRI CHMv2 等资料转换与重建。使用 GlobalBuildingAtlas 高度估值的成果适用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。路水与补充轮廓的转换资料适用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)，可从[来源页](https://huangyuke914235.github.io/jianmo/sources.html)单独下载。完整资料出处、研究参考界局限和影像署名见同页。


第六版的两份工程都重做了近景树木与地面材质，推演树体共 6,964 株。临海镇基于新补的 GBA.Height 栅格和原有估高，将 358 个体块按最近两源更新，42 个体块局部延伸墙脚。模型修订.json 保存了改动前后高度与来源组合。三角面属性 estimated_m 为当前估高，prior_height_conf_score 为上一版参考分。南小吾村 R-5、R-6 使用 Zhu 等的 GBA.Polygon 自提取轮廓，经 [Taylor Geospatial](https://source.coop/tge-labs/globalbuildingatlas-lod1) 转换、项目裁切及重建。仅供非商业研究，详见 [GBA 使用条件](https://tubvsig-so2sat-vm1.srv.mwn.de/terms_of_use.html)。

## 第七版 · 逐墙检查与地类约束

两地 20,938 栋共检查 106,050 段墙。Frontage 点颜色数据用于外围墙面的程序材质，按净空选择开口和遮挡，坡屋面细部随法线定向。近景地表以分类数据细分植被与铺装，保留原路网、树冠与建筑的约束。立面、门位、屋型、瓦纹及院界均含推演，没有取得可逐栋配准的新实拍。

新增参考包括 [Qian Shi 等的东亚建筑轮廓](https://zenodo.org/records/8174931) 和 [Longxu Yan 的 PDLC 2021](https://zenodo.org/records/17231974)，原数据均采用 CC BY 4.0。本项目已裁切、投影转换、计算交叠及调整地面材质。轮廓可能同源，不能据此确证形状。

## 第八版 · 院地与近景构件

用 Zhuohong Li 等的 [SinoLC‑1 华东](https://zenodo.org/records/7709370) 和 [华北](https://zenodo.org/records/7709035) 地类数据（CC BY 4.0）与前版 PDLC 交叉检查。两套资料都使用过部分同类影像，地类不能确定宅基地边界。临海镇 127198、135504 的推演地坪前缘分别内收 1.42 米、0.98 米。南小吾村 O-1056、O-672 两处院地降低了硬化地面的色彩比重。查看文本「院地复查记录.json」可按模型编号查原值与当前值。所有变化均为研究假设，未移动主体建筑。

「08 · 近景门窗与檐沟（推演）」集合使用几何节点沿原有开口和檐边布置窗框、门扇与檐沟。两地共关联 794 个建筑编号，均无实拍立面绑定。可关闭该集合查看原有体块。独立 GLB 导出主体与院落，几何节点构件仅在网页和 Blender 内展示。网页还提供历史影像目录和逐栋核对结果，详情见[第八版说明](https://huangyuke914235.github.io/jianmo/sources.html#eighth)。

## 第九版 · 屋面时序复查

新增 2026 年六期 [Copernicus Sentinel-2 L2A](https://registry.opendata.aws/sentinel-2-l2a-cogs/) 真彩色，按楼栋筛选后对临海镇 983 栋、南小吾村 117 栋做了有限调色。「09 · 屋面构件（推演）」可独立隐藏。两地合计 1,046 个体块增加屋脊盖板、压边等推演构件。临海镇 8 个屋面附疑似光伏阵列，组件位置和尺寸仅为示意。可在文本编辑器中打开「屋面调色与推演记录.json」复查各栋用色与屋面命中数。

参考 [Liu 等的 CBRA 2016–2021](https://zenodo.org/records/7861676) 与 [Bin Zhang 的 ChinaPV-10m-2024](https://zenodo.org/records/20179001)，均按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名，已作裁切与交叠统计。10 米色彩样本有混合地物影响。未取得可对应各栋的实拍立面与亚米级影像原片。详见[数据说明及逐栋记录](https://huangyuke914235.github.io/jianmo/sources.html#ninth)。

## 第十版 · 792 处疑点

临海镇 496 处、南小吾村 296 处做了对照检查。758 处按模型空间净空补充了外檐、门窗、墙基或院门细节。「10 · 院门、檐边与立面（推演）」可以整体关闭，编号和构件数收录在文本「疑点构件与观察面.json」中。另有单独的临海镇学校运动场示意和南小吾村 29.2 平方米补建候选。它们不计入既有 20,938 个主体。所有门窗、阵列、院墙及补建位置都可能与当前实景有差异。

本版按非商业科研演示使用。新增 [Zhu 等的 GBA.LoD1](https://huggingface.co/datasets/zhu-xlab/GBA.LoD1)（经 [Taylor Geospatial](https://source.coop/tge-labs/globalbuildingatlas-lod1) 转换，[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)）、[Chen 等的 GBHM](https://zenodo.org/records/13285155)、[Meta 与 WRI 的 CHM](https://registry.opendata.aws/dataforgood-fb-forests/)（后两者按 CC BY 4.0 署名）。按场地裁切、统计及三维示意，位置参考射阳县临海镇镇区及五岸片区详细规划草案与经处理的 Copernicus Sentinel 数据。未打包底图切片或实拍。[复核方法和限制](https://huangyuke914235.github.io/jianmo/sources.html#tenth)

## 第十一版 · 南小吾村 61 院

在南小吾村工程的场景属性中，切换名称以“院落 ”开头的相机可定位全部 61 处。每台相机的自定义属性列出对应的复查说明。新增 3,903 个推演细节。两地共校正 206 组双扇门。未按外部连片轮廓补满院地。

[逐院图册](https://huangyuke914235.github.io/jianmo/courts.html) · [数据来源](https://huangyuke914235.github.io/jianmo/sources.html#eleven)

## 第十二版 · 两院配准对照

场景相机「院落 O-649」与「院落 O-638」已重新构图。第十二版构件可用大纲视图中的 12 号对象单独隐藏。O-649 的门窗是净高约束下的一层示意，O-638 沿用原有开口。周边四株树木按现有树高峰值重建。核查只移动外部对照轮廓，原主体、估高及院界不变。

[复核方法](https://huangyuke914235.github.io/jianmo/sources.html#twelve)

## 第十三版 · 逐坡细化与多尺度核对

按 792 个原编号的网格裁切屋面接缝，窗楣下口细化滴水边。临海镇新增 13,812 件，南小吾村新增 12,781 件。在大纲视图隐藏名称以「13 ·」开头的对象可对照原状。O-732 的六扇窗及入口为按既有檐下净高设计的推演，1753103 与 O-715 沿用原窗位。没有取得可核实单栋的实拍或亚米级原片。

南小吾村新增三档核查结果，选择「院落 O-732」「院落 1753103」「院落 O-715」相机查看。与外部轮廓有重叠的区域仍待查，未据此增建附屋或改变院界。[多尺度对照图册](https://huangyuke914235.github.io/jianmo/courts.html#O-732) · [方法与来源](https://huangyuke914235.github.io/jianmo/sources.html#thirteen)

## 第十四版 · 片区与院墙

临海镇 288 院、南小吾村 187 院的墙顶细化为随原网格起伏的分块及阴线。在大纲中隐藏「14 · 院墙压顶与阴线」可与前版对照。金海两窗按两套既有冠高产品的共同峰值推演 11 株树，未实测树种和数量。院界、主体、既有估高均未调整。

选择相机「14 片区 34319」「14 片区 35265」或金海南窗、北窗的相机查看。片区里的历史建成信号不等于实际新房，照片无法对应具体楼栋。另见[两地片区核对页](https://huangyuke914235.github.io/jianmo/field.html)和[方法](https://huangyuke914235.github.io/jianmo/sources.html#fourteen)。非商业研究演示。
