/**
 * 追獾者 · 4K 多层 2.5D 视差长卷与八色腊肠狗博物典藏展交互引擎
 * 特性：
 * 1. 可扩展多语言体系（当前内置简体中文 zh-CN 与英文 en），支持 ?lang= 参数、localStorage 记忆与全站即时切换
 * 2. 纯可逆滚动状态机 p in [0, 1]，活跃 4K 纹理严格控制在 <= 6 层并即时剔除离屏层
 * 3. 四段物理转场遮罩（冷杉树干、胡桃木双开门、松木画案、胡桃木窗柱）零预闪与零重影
 * 4. 八色腊肠狗全毛色博物展（支持同台切换、被毛与花纹筛选、键盘左右切换与基因科普）
 * 5. 确定性 QA 钩子：支持 ?p=0..1、?lang=en|zh-CN、?screenshot=1、?reducedMotion=1
 */

(() => {
  'use strict';

  /* ========================================================================
     一、可扩展多语言词典（I18N）与八色腊肠狗博物数据
     未来扩展新语言（如 de / ja）只需在此对象下新增语言键值并添加一个单选项即可
     ======================================================================== */
  const SUPPORTED_LANGS = ['zh-CN', 'en'];
  const LANG_STORAGE_KEY = 'dachshund-exhibition-lang';

  const I18N = {
    'zh-CN': {
      meta: {
        title: '追獾者 · 腊肠狗的六百年起源与毛色典藏展',
        description:
          '以 4K 多层 2.5D 视差长卷回望腊肠狗从 15 世纪德意志密林到当代人类客厅的六百年陪伴史，并呈现八种代表性毛色与被毛博物典藏展。',
      },
      lang: {
        legend: '切换界面语言',
      },
      brand: {
        title: '追獾者',
      },
      nav: {
        backToTopAria: '返回顶部开篇封面',
        gallery: '八色毛色展',
        chronicle: '六百年编年',
      },
      common: {
        close: '关闭',
      },
      stage: {
        ariaLabel: '腊肠狗历史 2.5D 视差叙事长卷',
      },
      scenes: {
        s1Aria: '开篇封面：巴伐利亚晨雾',
        s2Aria: '十五世纪德意志密林起源',
        s3Aria: '十九世纪欧洲宫廷沙龙',
        s4Aria: '二十世纪艺术画室与文化符号',
        s5Aria: '当代客厅与八色腊肠狗典藏展',
      },
      alts: {
        s1Scene: '巴伐利亚清晨薄雾笼罩的针叶林山谷与远山',
        s1Mid: '站立在青苔花岗岩脊上的标准红棕短毛腊肠狗',
        s1Near: '近景湿润林间蕨草与云杉枝叶',
        s2Scene: '秋日德意志密林中长满青苔树根的天然獾洞',
        s2Mid: '站在林间落叶坡上警惕凝望獾洞的黑棕四眼腊肠狗',
        s2Near: '近景秋日铜色橡树枝叶',
        s3Scene: '深松石绿护墙板与大理石壁炉构成的十九世纪欧洲宫廷沙龙',
        s3Mid: '优雅伏卧在雕花酒红天鹅绒脚凳上的奶油金长毛腊肠狗',
        s3Near: '近景深墨绿丝绒窗帘与古铜挂穗',
        s4Scene: '阳光通透的南法艺术画室与画架陶器',
        s4Mid: '端坐在亚麻画布与松木画凳上的黑棕腊肠狗',
        s4Near: '近景陶罐画笔、橄榄枝与调色盘',
        s5Scene: '午后金色阳光斜照的胡桃木墙板客厅与编织羊毛地毯',
        s5Mid: '肩并肩蜷卧在森林绿针织毯上的银灰陨石花斑与野猪刚毛腊肠狗',
        s5Near: '近景室内龟背竹深绿叶片与暖色黄铜灯罩',
      },
      cover: {
        title: '追獾者',
        subtitle: '从十五世纪巴伐利亚密林到当代客厅，腊肠狗与人相伴的六百年',
      },
      beats: {
        b2Title: '天生为地下洞穴塑形的猎手',
        b2Body:
          '德语 Dachshund 直译便是“獾犬”。早在十五世纪的德意志密林中，猎人培育出它低伏修长的身躯、宽厚如桨的前爪与松弛耐磨的皮肤，好让它能独自钻入幽暗獾洞，以洪亮吠声向地面传回方位。',
        b3Title: '从林间猎手到宫廷挚友',
        b3Body:
          '十九世纪中叶，维多利亚女王与阿尔伯特亲王将腊肠狗带入温莎宫廷，使它从冷峻猎场走进欧洲客厅。德国育种俱乐部随后确立了短毛、长毛与刚毛三种经典被毛，沉稳忠实的伴侣气质由此传遍世界。',
        b4Title: '画室里的缪斯与现代剪影',
        b4Body:
          '一九五七年，小腊肠狗 Lump 闯入毕加索的南法庄园，成为他重构《宫娥》系列时唯一能随意跃上餐桌的座上宾。从毕加索的单线素描到安迪·沃霍尔的爱犬 Archie，这抹低长身影成了二十世纪艺术与设计中最具辨识度的符号。',
        b5Title: '六百年后，依旧钻进人类最暖的角落',
        b5Body:
          '当年用来探入地下洞穴的勇敢与好奇，如今化作钻进毛毯与臂弯的温柔依赖。点击下方走进八色腊肠狗博物典藏展，细看短毛、长毛、刚毛与稀有稀释基因交织出的完整毛色光谱。',
        b5Cta: '进入八色腊肠狗典藏展',
        swatchBarAria: '八种代表性腊肠狗毛色快速入口',
      },
      swatches: {
        red: '经典红棕',
        'black-tan': '黑棕四眼',
        chocolate: '巧克力棕',
        cream: '奶油长毛',
        dapple: '银灰陨石',
        isabella: '伊莎贝拉',
        wildboar: '野猪刚毛',
        piebald: '红白派斑',
      },
      gallery: {
        title: '腊肠狗全毛色与被毛博物典藏展',
        lead: '同一展台与侧光之下，并置呈现八种极具代表性的毛色、花纹基因与三种经典被毛质感。',
        closeAria: '关闭典藏展',
        filterAria: '按被毛与花纹筛选腊肠狗',
        spotlightAria: '当前聚焦展品',
        paletteAria: '毛色色谱',
        gridAria: '全部毛色展品列表',
        filters: {
          all: '全部八色',
          smooth: '短毛 Smooth',
          longhaired: '长毛 Longhaired',
          wirehaired: '刚毛 Wirehaired',
          patterned: '陨石与派斑花纹',
        },
        labels: {
          gene: '遗传位点',
          history: '历史角色',
          care: '被毛护理',
        },
      },
      chronicle: {
        title: '六百年人与腊肠狗编年史',
        lead: '从德国文献中的低腿猎獾犬，到跨越大西洋与现代艺术史的长伴伙伴。',
        closeAria: '关闭编年史',
        entries: [
          {
            year: '15 世纪',
            title: '德意志林地的早期猎獾犬',
            body: '巴伐利亚与黑森林地区开始定向选育身躯低矮、胸腔深阔的“Dachshund”，用于追踪与钻洞猎捕欧洲獾、狐狸与野兔。低重心与洪亮吠声让它在地下洞道中进退自如。',
          },
          {
            year: '1840 年代',
            title: '维多利亚宫廷与欧洲风尚',
            body: '阿尔伯特亲王将腊肠狗引入英国温莎城堡，维多利亚女王对它们的聪慧与温顺赞誉有加，使腊肠狗迅速从德意志乡村猎犬转变为欧洲家庭最钟爱的伴侣犬之一。',
          },
          {
            year: '1888 年',
            title: '德国腊肠犬俱乐部成立与三毛型确立',
            body: 'Deutscher Teckelklub 正式创立，确立了短毛（融合古老猎犬）、长毛（融入西班牙猎犬柔顺毛质）与刚毛（融入丹迪丁蒙梗抗荆棘刚毛）三大被毛品系与标准、迷你、兔型三种体型。',
          },
          {
            year: '1957 年',
            title: '毕加索与挚友 Lump',
            body: '摄影师大卫·道格拉斯·邓肯携黑棕腊肠狗 Lump 拜访毕加索。毕加索当场在餐盘上为 Lump 绘像，此后六年 Lump 几乎寸步不离，出现在他四十余幅《宫娥》变体画作中。',
          },
          {
            year: '1972 年',
            title: '慕尼黑奥运吉祥物 Waldi',
            body: '德国设计师奥托·艾舍以巴伐利亚最受喜爱的腊肠狗为原型，创作出奥运会史上首个官方吉祥物 Waldi，甚至将马拉松赛道地图直接绘成一只奔跑的腊肠狗轮廓。',
          },
          {
            year: '当代',
            title: '跨越都市与四季的日常陪伴',
            body: '在现代公寓与公园草坪之间，腊肠狗保留着猎犬的敏锐与执着，也以黏人的温情赢得全球家庭的青睐。多样的毛色与花纹基因，让每一只小长条都拥有独一无二的皮毛印记。',
          },
        ],
      },
      specimens: {
        red: {
          name: '经典红棕 · Classic Red',
          shortName: '经典红棕',
          coatLabel: '短毛 Smooth',
          meta: '短毛 Smooth · 显性红棕单色 · 腊肠狗最具代表性的经典毛色',
          alt: '站立在胡桃木展台上的经典红棕短毛腊肠狗',
          description:
            '从浅蜜糖金到深烤栗红皆属红棕谱系。短而紧贴的被毛在侧光下呈现缎面般光泽，部分个体在耳缘与背脊夹杂少量深色毛尖，被称为阴影红（Shaded Red）。',
          gene: 'A 位点显性黄红基因（Ay）配 E 位点正常色素表达，能覆盖底层的黑棕花纹。',
          history: '十九世纪末至二十世纪最为普及的伴侣毛色，也是大众记忆中最经典的腊肠狗形象。',
          care: '每周用麂皮擦毛布或软胶刷顺毛梳理一次，即可保持皮毛亮泽与皮肤透气。',
          palette: ['深栗红', '暖琥珀', '耳缘深棕'],
        },
        'black-tan': {
          name: '黑棕四眼 · Black & Tan',
          shortName: '黑棕四眼',
          coatLabel: '短毛 Smooth',
          meta: '短毛 Smooth · 传统双色铁锈斑 · 毕加索爱犬 Lump 同款经典毛色',
          alt: '站立在胡桃木展台上的黑棕四眼短毛腊肠狗',
          description:
            '乌亮如漆的纯黑主色，搭配眉弓上方两枚醒目的铁锈棕斑点（俗称“四眼”），吻部两侧、胸前双三角与四肢脚爪同样点缀着温润棕褐斑块，神态分外机敏精神。',
          gene: '由隐性黑棕位点（at/at）决定，黑色真黑素与眉胸铁锈色褐黑素边界清晰分明。',
          history: '德意志古籍中最早记录的猎獾犬毛色之一，在幽暗林地与洞口兼具辨识度与威严感。',
          care: '日常保持低频率温和洗护，补充不饱和脂肪酸可令黑色被毛如丝缎般反光。',
          palette: ['乌木黑', '铁锈棕', '暖棕点'],
        },
        chocolate: {
          name: '巧克力棕 · Chocolate & Tan',
          shortName: '巧克力棕',
          coatLabel: '短毛 Smooth',
          meta: '短毛 Smooth · 可可隐性基因 · 配琥珀色眼眸与肝色鼻镜',
          alt: '站立在胡桃木展台上的巧克力棕短毛腊肠狗',
          description:
            '深烘焙黑巧克力的天鹅绒色调铺满全身，眉点、胸斑与脚爪处过渡为暖焦糖褐。与黑棕犬不同，巧克力腊肠狗拥有温润的褐色鼻镜、爪垫与清澈的琥珀榛果色双眸。',
          gene: 'B 位点隐性棕色纯合（b/b）将原本的黑色真黑素转化为深沉饱满的可可棕色。',
          history: '二十世纪中后期在英美展犬界迅速走红，因柔和优雅的暖调气质备受都市家庭偏爱。',
          care: '短毛贴身且换毛温和，秋冬季节出门可适度注意腹胸保暖与皮肤保湿。',
          palette: ['烘焙可可', '焦糖棕', '琥珀虹膜'],
        },
        cream: {
          name: '英系奶油金 · English Cream',
          shortName: '奶油长毛',
          coatLabel: '长毛 Longhaired',
          meta: '长毛 Longhaired · 柔和香槟奶白 · 丝绸般飘逸羽状耳毛与尾饰',
          alt: '站立在胡桃木展台上的英系奶油金长毛腊肠狗',
          description:
            '介于浅香槟金与暖燕麦奶白之间的细腻色泽，耳廓、胸前、四肢后缘与尾羽垂落着如丝绸般柔滑的长毛，配以深黑鼻镜与黑亮眼眸，举手投足尽显沙龙贵气。',
          gene: '长毛由 FGF5 隐性基因控制，英系真奶油色则源自 I 位点强稀释与红黄色素协同作用。',
          history: '长毛腊肠狗早年引入西班牙猎犬血统培育而成，在维多利亚时期的英国沙龙广受欢迎。',
          care: '每隔两到三天用针梳轻柔梳通耳后、腋下与胸前羽状毛，预防打结并保持蓬松光泽。',
          palette: ['香槟奶金', '浅燕麦白', '焦糖耳尖'],
        },
        dapple: {
          name: '银灰陨石 · Silver Dapple',
          shortName: '银灰陨石',
          coatLabel: '短毛 Smooth',
          meta: '短毛 Smooth · M 位点大理石云纹 · 每只花纹独一无二',
          alt: '站立在胡桃木展台上的银灰陨石花斑短毛腊肠狗',
          description:
            '深炭黑与铁锈棕底色上随机绽放出银灰、青石与雾蓝般的大理石云斑，如同泼墨画卷般没有两只完全相同，部分陨石个体还会呈现局部冰蓝或异色虹膜。',
          gene: '由显性陨石基因（M/m）局部淡化深色色素形成；专业繁育必须严格避免两只陨石犬交配（杜绝双陨石 M/M 听力视力风险）。',
          history: '德语称为 Tigerteckel（虎斑腊肠），早在十九世纪德国犬谱中便有珍贵记载。',
          care: '日常打理与短毛犬一致，若带有浅色蓝眼在强日光下可适当避免长时间直射。',
          palette: ['陨石银灰', '炭黑斑块', '铁锈胸斑'],
        },
        isabella: {
          name: '伊莎贝拉浅灰 · Isabella & Tan',
          shortName: '伊莎贝拉',
          coatLabel: '短毛 Smooth',
          meta: '短毛 Smooth · 双重隐性稀释色 · 稀有的浅紫灰银调',
          alt: '站立在胡桃木展台上的伊莎贝拉浅灰短毛腊肠狗',
          description:
            '又称丁香灰或浅驼银色，仿佛在可可棕中调入了一层清晨薄雾，在自然光下泛着柔和的冷灰与淡藕荷光泽，配以浅奶油棕眉点、同色系浅褐鼻镜与浅榛果色眼眸。',
          gene: '同时纯合巧克力基因（b/b）与蓝色稀释基因（d/d）的双重隐性稀有组合。',
          history: '现代犬类遗传学普及后逐渐被收藏级爱好者珍视，常被誉为腊肠狗毛色中的低饱和度艺术品。',
          care: '稀释基因毛质相对细腻，建议使用低敏温和洗护产品并避免过度频繁沐浴。',
          palette: ['浅驼紫灰', '雾银高光', '浅奶油斑'],
        },
        wildboar: {
          name: '德意志野猪刚毛 · Wild Boar Wirehaired',
          shortName: '野猪刚毛',
          coatLabel: '刚毛 Wirehaired',
          meta: '刚毛 Wirehaired · 原生丛林伪装色 · 标志性浓眉与蓬松胡须',
          alt: '站立在胡桃木展台上的德意志野猪色刚毛腊肠狗',
          description:
            '外层覆盖着紧实抗水的铁灰、深褐与麦黄交错刚毛，贴身藏着柔软绒毛。眉骨处支棱着浓密粗眉，吻部蓄着俏皮的小老头胡须，眼神里带着梗犬般的机警与幽默感。',
          gene: '由 RSPO2 显性刚毛胡须基因与野狼/野猪毛色位点（aw）共同塑造的经典工作毛型。',
          history: '十九世纪融合丹迪丁蒙梗与雪纳瑞血统改良，专为穿越德国密林荆棘与寒冷冻土而生，至今在欧洲本土最受欢迎。',
          care: '定期手拔（Hand-stripping）去除老化死毛能保持外层刚毛的硬挺防水特性与饱满色泽。',
          palette: ['林地铁灰', '野猪枯褐', '麦穗胡须'],
        },
        piebald: {
          name: '红白派斑 · Red & White Piebald',
          shortName: '红白派斑',
          coatLabel: '短毛 Smooth',
          meta: '短毛 Smooth · S 位点白底色斑 · 清爽明快的奶牛花纹',
          alt: '站立在胡桃木展台上的红白派斑短毛腊肠狗',
          description:
            '清透的雪白被毛作为底色，头部、双耳、背鞍与尾根覆盖着饱满明快的栗红色色块，前爪与白毛边缘常点缀着细碎俏皮的红色雀斑（Ticking），走动时格外灵动醒目。',
          gene: '由 S 位点隐性派斑基因（sp/sp）控制白色分布面积，健康稳定，可与红、黑棕、巧克力等多种底色叠加。',
          history: '白色斑块在茂密林下植被中极具视觉追踪价值，方便猎人在远距离一眼辨识猎犬位置。',
          care: '白色脚爪与胸腹毛在雨后散步归来时及时擦拭，即可长久保持洁净明丽的色块对比。',
          palette: ['纯净雪白', '暖栗马鞍', '耳根深红'],
        },
      },
    },

    en: {
      meta: {
        title: 'Dachshund · Six Centuries of Heritage and Coat Exhibition',
        description:
          'A 4K multi-plane 2.5D parallax story tracing the Dachshund from 15th-century Bavarian forests to modern living rooms, paired with an eight-coat museum exhibition.',
      },
      lang: {
        legend: 'Choose display language',
      },
      brand: {
        title: 'Dachshund',
      },
      nav: {
        backToTopAria: 'Return to opening cover',
        gallery: 'Coat gallery',
        chronicle: 'Chronicle',
      },
      common: {
        close: 'Close',
      },
      stage: {
        ariaLabel: 'Interactive 2.5D parallax story of Dachshund history',
      },
      scenes: {
        s1Aria: 'Opening cover: Bavarian dawn mist',
        s2Aria: '15th-century German forest origins',
        s3Aria: '19th-century European royal salon',
        s4Aria: '20th-century artist studio and cultural icon',
        s5Aria: 'Modern living room and eight-coat exhibition',
      },
      alts: {
        s1Scene: 'Bavarian alpine conifer valley layered in pale morning mist',
        s1Mid: 'Standard smooth red Dachshund standing alert on a mossy granite ridge',
        s1Near: 'Close-up wet woodland ferns and alpine spruce boughs',
        s2Scene: 'Natural badger burrow beneath mossy oak roots in an autumn German forest',
        s2Mid: 'Black and tan Dachshund watching a woodland burrow from fallen oak leaves',
        s2Near: 'Close-up copper autumn oak branches in the upper right',
        s3Scene: '19th-century European salon with deep teal wood paneling and a marble fireplace',
        s3Mid: 'Longhaired English cream Dachshund resting on a burgundy velvet footstool',
        s3Near: 'Heavy dark green velvet drapery with a braided brass tassel',
        s4Scene: 'Sunlit Southern France artist studio with wooden easel and stoneware pottery',
        s4Mid: 'Black and tan Dachshund seated on raw linen over a weathered pine stool',
        s4Near: 'Ceramic jar of wooden paintbrushes, olive twigs, and a timber palette',
        s5Scene: 'Contemporary walnut-paneled living room lit by golden late-afternoon window light',
        s5Mid: 'Silver dapple and wild boar wirehaired Dachshunds resting together on a knitted throw',
        s5Near: 'Indoor monstera leaves and the warm edge of a brushed brass lamp',
      },
      cover: {
        title: 'DACHSHUND',
        subtitle: 'Six hundred years from Bavarian forests to the warmth of human homes.',
      },
      beats: {
        b2Title: 'Shaped for the underground hunt',
        b2Body:
          'In German, Dachshund literally translates to badger hound. By the 15th century, foresters bred its low, elongated frame, paddle-broad paws, and loose resilient skin so it could enter dark burrows alone and sound a resonant bark back to the surface.',
        b3Title: 'From forest earth to royal velvet',
        b3Body:
          'During the mid-19th century, Queen Victoria and Prince Albert welcomed Dachshunds into Windsor Castle, carrying the breed into European drawing rooms. German kennel clubs soon codified smooth, longhaired, and wirehaired coats as devoted household companions.',
        b4Title: 'Studio muse and modern silhouette',
        b4Body:
          "In 1957, a black-and-tan Dachshund named Lump walked into Pablo Picasso's Mediterranean villa and claimed a place across forty studies of Las Meninas. From Picasso's single-line ink drawings to Andy Warhol's Archie, the long profile became an enduring icon of modern design.",
        b5Title: 'Six centuries later, curled beside us',
        b5Body:
          'The nerve that once carried these hounds underground now draws them under wool blankets and into family armchairs. Open the eight-coat museum gallery below to compare smooth, longhaired, wirehaired, and rare dilution genetics side by side.',
        b5Cta: 'Explore the eight-coat gallery',
        swatchBarAria: 'Quick jump to eight Dachshund coat varieties',
      },
      swatches: {
        red: 'Classic Red',
        'black-tan': 'Black & Tan',
        chocolate: 'Chocolate',
        cream: 'English Cream',
        dapple: 'Silver Dapple',
        isabella: 'Isabella',
        wildboar: 'Wild Boar',
        piebald: 'Piebald',
      },
      gallery: {
        title: 'Dachshund Coat & Color Exhibition',
        lead: 'Photographed on one walnut plinth under matched gallery side light to compare eight coats, patterns, and three classic textures.',
        closeAria: 'Close coat exhibition',
        filterAria: 'Filter Dachshunds by coat type or pattern',
        spotlightAria: 'Selected coat specimen',
        paletteAria: 'Coat color palette',
        gridAria: 'All eight coat specimens',
        filters: {
          all: 'All eight coats',
          smooth: 'Smooth',
          longhaired: 'Longhaired',
          wirehaired: 'Wirehaired',
          patterned: 'Dapple & Piebald',
        },
        labels: {
          gene: 'Genetic locus',
          history: 'Historical role',
          care: 'Coat care',
        },
      },
      chronicle: {
        title: 'Six Centuries with Humans',
        lead: 'From early German forest records of badger hounds to royal courts, artist studios, and city homes.',
        closeAria: 'Close chronicle',
        entries: [
          {
            year: '15th Century',
            title: 'Early badger hounds of the German woods',
            body: 'Foresters across Bavaria and the Black Forest selectively bred low-slung, deep-chested hounds to track European badgers, foxes, and rabbits underground. A sturdy frame and booming voice let them work safely inside tight earth tunnels.',
          },
          {
            year: '1840s',
            title: 'Victorian courts and European salons',
            body: 'Prince Albert brought Dachshunds to Windsor Castle, where Queen Victoria praised their wit and loyalty. Within decades, the working forest hound became a prized companion across Britain and continental Europe.',
          },
          {
            year: '1888',
            title: 'Founding of the German Teckel Club',
            body: 'Deutscher Teckelklub formalized the three recognized coat types: smooth from ancient scent hounds, longhaired refined with spaniel bloodlines, and wirehaired fortified with terrier lineage across standard, miniature, and kaninchen sizes.',
          },
          {
            year: '1957',
            title: 'Picasso and his inseparable Lump',
            body: "Photojournalist David Douglas Duncan brought his Dachshund Lump to Pablo Picasso's studio in Cannes. Picasso painted Lump onto a ceramic plate that very afternoon, and the dog stayed for six years, appearing in over forty variations of Las Meninas.",
          },
          {
            year: '1972',
            title: 'Waldi, the first Olympic mascot',
            body: "Designer Otl Aicher modeled Waldi, the first official Olympic mascot in history, after Bavaria's beloved Dachshund for the Munich Games. Even the official marathon route map was laid out in the unmistakable outline of a running Dachshund.",
          },
          {
            year: 'Today',
            title: 'Everyday companions across cities and seasons',
            body: 'Between city apartments and autumn parks, modern Dachshunds carry the boldness of a scent hound alongside deep affection for their people. Diverse pigment and pattern genes ensure every individual wears a distinct coat.',
          },
        ],
      },
      specimens: {
        red: {
          name: 'Classic Red',
          shortName: 'Classic Red',
          coatLabel: 'Smooth',
          meta: 'Smooth · Dominant clear red · Most iconic Dachshund coat',
          alt: 'Classic smooth red Dachshund standing on a walnut museum plinth',
          description:
            'Ranging from warm honey gold to deep roasted chestnut, the short close-lying coat catches crisp satin highlights under natural side light. Individuals with dark hair tips along the ears and spine are known as shaded red.',
          gene: 'Dominant fawn/red at the A locus (Ay) paired with normal E-locus pigment expression, masking underlying tan points.',
          history: 'Became the signature companion color from the late 19th century onward and remains the most recognizable silhouette worldwide.',
          care: 'Weekly buffing with a chamois cloth or soft rubber curry brush keeps the short coat glossy and healthy.',
          palette: ['Roasted Chestnut', 'Warm Amber', 'Deep Ear Trim'],
        },
        'black-tan': {
          name: 'Black & Tan',
          shortName: 'Black & Tan',
          coatLabel: 'Smooth',
          meta: "Smooth · Traditional bicolor points · Same coat as Picasso's Lump",
          alt: 'Smooth black and tan Dachshund standing on a walnut museum plinth',
          description:
            'A jet-black coat accented by crisp rust-tan eyebrow spots, muzzle cheeks, twin chest triangles, and lower legs. The clean contrast around the brows gives the breed its famously expressive gaze.',
          gene: 'Recessive tan-point allele (at/at) creating sharply defined boundaries between black eumelanin and rich rust phaeomelanin.',
          history: 'Among the earliest documented working coats in German hunting texts, prized for clear visibility at woodland burrow mouths.',
          care: 'Gentle occasional bathing and omega-rich nutrition maintain a mirror-like sheen on dark short fur.',
          palette: ['Jet Ebony', 'Rust Tan', 'Warm Brow Point'],
        },
        chocolate: {
          name: 'Chocolate & Tan',
          shortName: 'Chocolate & Tan',
          coatLabel: 'Smooth',
          meta: 'Smooth · Recessive liver brown · Amber eyes and cocoa nose',
          alt: 'Smooth chocolate and tan Dachshund standing on a walnut museum plinth',
          description:
            'Velvety dark cocoa covers the back and flanks, softening into caramel-tan points on the chest, brows, and paws. Unlike black-and-tan dogs, chocolates carry self-colored brown noses, pads, and luminous hazel-amber eyes.',
          gene: 'Homozygous recessive brown at the B locus (b/b) modifies black pigment into deep, rich chocolate.',
          history: 'Gained broad acclaim in mid-20th-century British and American rings for its warm, refined monochrome harmony.',
          care: 'Low-shedding smooth coat; a light knit sweater in brisk winter winds keeps the close belly fur comfortable.',
          palette: ['Dark Cocoa', 'Caramel Point', 'Amber Iris'],
        },
        cream: {
          name: 'English Cream',
          shortName: 'English Cream',
          coatLabel: 'Longhaired',
          meta: 'Longhaired · Pale champagne silk · Feathered ears and plumed tail',
          alt: 'Longhaired English cream Dachshund standing on a walnut museum plinth',
          description:
            'Delicate champagne and warm oat tones flow across silky feathered ears, chest ruff, leg furnishings, and a plumed tail, anchored by jet-black nose leather and dark expressive eyes.',
          gene: 'Long hair stems from recessive FGF5 variants, while true English cream reflects strong intensity dilution of red pigment.',
          history: 'Developed by crossing early Dachshunds with spaniels, quickly winning hearts in Victorian drawing rooms for their calm grace.',
          care: 'Comb gently behind the ears, elbows, and tail plume every two to three days with a pin brush to prevent tangles.',
          palette: ['Champagne Cream', 'Pale Oat', 'Toasted Tip'],
        },
        dapple: {
          name: 'Silver Dapple',
          shortName: 'Silver Dapple',
          coatLabel: 'Smooth',
          meta: 'Smooth · M-locus merle marbling · Every pattern one of a kind',
          alt: 'Smooth silver dapple Dachshund standing on a walnut museum plinth',
          description:
            'Patches of misty silver, slate grey, and charcoal swirl unpredictably over a black-and-tan base. No two dapples share identical markings, and some carry striking partial ice-blue flecks in one or both eyes.',
          gene: 'Dominant merle gene (M/m) selectively dilutes random areas of dark pigment; responsible breeders never pair two dapples to prevent M/M vision or hearing risks.',
          history: 'Known in Germany as Tigerteckel, treasured in 19th-century breed registries for its vivid marbled appearance.',
          care: 'Standard smooth-coat brushing; dogs with pale blue irises appreciate shade during intense midday sun.',
          palette: ['Silver Merle', 'Charcoal Patch', 'Rust Chest'],
        },
        isabella: {
          name: 'Isabella & Tan',
          shortName: 'Isabella & Tan',
          coatLabel: 'Smooth',
          meta: 'Smooth · Double recessive dilution · Rare cool lilac-taupe sheen',
          alt: 'Smooth Isabella and tan Dachshund standing on a walnut museum plinth',
          description:
            'Often described as fawn or muted lilac-silver, this rare coat looks like dark cocoa veiled in morning mist, reflecting cool taupe-silver highlights paired with pale cream points and soft hazel eyes.',
          gene: 'Requires inheriting both recessive chocolate (b/b) and blue dilution (d/d) alleles from each parent.',
          history: 'Recognized widely with the rise of modern canine genetics and admired as a subtle, low-saturation collector variety.',
          care: 'Dilute coats can be fine-textured; opt for mild, fragrance-free grooming washes and balanced skin oils.',
          palette: ['Muted Lilac-Taupe', 'Mist Silver', 'Pale Cream Point'],
        },
        wildboar: {
          name: 'Wild Boar Wirehaired',
          shortName: 'Wild Boar',
          coatLabel: 'Wirehaired',
          meta: 'Wirehaired · Forest camouflage · Expressive brows and beard',
          alt: 'German wild boar wirehaired Dachshund standing on a walnut museum plinth',
          description:
            'A dense, weatherproof jacket of grizzled iron-grey, bark brown, and wheat-gold wire hides a soft insulating undercoat. Bushy eyebrows and a jaunty beard lend unmistakable terrier spirit.',
          gene: 'Dominant RSPO2 furnishing gene for wiry beard and brows combined with agouti wild-boar banding (aw).',
          history: 'Refined in the 19th century with Dandie Dinmont Terrier and Schnauzer bloodlines to brave thorny German undergrowth, still the most popular variety in Europe.',
          care: 'Periodic hand-stripping removes dead outer hairs so the jacket retains its crisp waterproof texture and rich banding.',
          palette: ['Forest Iron', 'Bark Brown', 'Wheat Beard'],
        },
        piebald: {
          name: 'Red & White Piebald',
          shortName: 'Red & White Piebald',
          coatLabel: 'Smooth',
          meta: 'Smooth · S-locus white spotting · Crisp chestnut saddle patches',
          alt: 'Red and white piebald Dachshund standing on a walnut museum plinth',
          description:
            'Clean snow-white fur frames bold chestnut-red patches across the head, ears, saddle, and tail base, often sprinkled with lively red ticking freckles along the paws and muzzle.',
          gene: 'Recessive piebald spotting (sp/sp) at the S locus governs white coverage cleanly without health links to merle dilution.',
          history: 'High-contrast white fields helped hunters spot low-slung hounds instantly amid dense autumn bracken and woodland shadows.',
          care: 'A quick towel wipe across white paws and chest after rainy walks keeps the color contrast bright and clean.',
          palette: ['Crisp Snow White', 'Chestnut Saddle', 'Deep Russet'],
        },
      },
    },
  };

  /* 展品静态元数据（图片路径、被毛分类、花纹组、色票十六进制值） */
  const COAT_BASE = [
    { id: 'red', coatType: 'smooth', patternGroup: 'solid', image: 'assets/gallery/coat-red.webp', hexes: ['#8b3a1c', '#b8622f', '#522616'] },
    { id: 'black-tan', coatType: 'smooth', patternGroup: 'bicolor', image: 'assets/gallery/coat-black-tan.webp', hexes: ['#1c1d1f', '#a4572c', '#c47a44'] },
    { id: 'chocolate', coatType: 'smooth', patternGroup: 'bicolor', image: 'assets/gallery/coat-chocolate.webp', hexes: ['#4a2b1e', '#995b34', '#7f5029'] },
    { id: 'cream', coatType: 'longhaired', patternGroup: 'solid', image: 'assets/gallery/coat-cream.webp', hexes: ['#d8bc8e', '#ebe0cb', '#b68c57'] },
    { id: 'dapple', coatType: 'smooth', patternGroup: 'patterned', image: 'assets/gallery/coat-dapple.webp', hexes: ['#767d82', '#26282a', '#a15830'] },
    { id: 'isabella', coatType: 'smooth', patternGroup: 'bicolor', image: 'assets/gallery/coat-isabella.webp', hexes: ['#8f7d6e', '#b6a596', '#c9a67d'] },
    { id: 'wildboar', coatType: 'wirehaired', patternGroup: 'solid', image: 'assets/gallery/coat-wildboar.webp', hexes: ['#4a453f', '#775a3e', '#b48a59'] },
    { id: 'piebald', coatType: 'smooth', patternGroup: 'patterned', image: 'assets/gallery/coat-piebald.webp', hexes: ['#e7e2d9', '#9e4a23', '#6d3118'] },
  ];

  /* ========================================================================
     二、工具函数、语言解析与 URL QA 参数解析
     ======================================================================== */
  const params = new URLSearchParams(window.location.search);
  const IS_SCREENSHOT = params.get('screenshot') === '1';
  const PARAM_P = params.has('p') ? parseFloat(params.get('p')) : null;
  const REDUCED_MOTION_QUERY = window.matchMedia('(prefers-reduced-motion: reduce)');
  const COARSE_POINTER_QUERY = window.matchMedia('(pointer: coarse)');
  let isReducedMotion = params.get('reducedMotion') === '1' || REDUCED_MOTION_QUERY.matches;

  function normalizeLang(raw) {
    if (!raw) return null;
    const lower = String(raw).trim().toLowerCase();
    if (lower === 'en' || lower.startsWith('en-')) return 'en';
    if (lower === 'zh' || lower.startsWith('zh-')) return 'zh-CN';
    return null;
  }

  function resolveInitialLang() {
    const fromUrl = normalizeLang(params.get('lang'));
    if (fromUrl) return fromUrl;
    try {
      const saved = normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
      if (saved) return saved;
    } catch {
      // 隐私模式下忽略 localStorage 读取异常
    }
    return 'zh-CN';
  }

  let currentLang = resolveInitialLang();

  function getNested(obj, keyPath) {
    return keyPath.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(keyPath) {
    const primary = getNested(I18N[currentLang], keyPath);
    if (primary !== undefined) return primary;
    return getNested(I18N['zh-CN'], keyPath) ?? keyPath;
  }

  if (IS_SCREENSHOT) {
    document.body.classList.add('screenshot-mode');
  }

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const mapRange = (val, inMin, inMax) => clamp((val - inMin) / (inMax - inMin), 0, 1);
  const lerp = (a, b, tVal) => a + (b - a) * tVal;
  const smoothstep = (tVal) => tVal * tVal * (3 - 2 * tVal);

  /* ========================================================================
     三、DOM 引用缓存
     ======================================================================== */
  const dom = {
    metaDescription: document.querySelector('meta[name="description"]'),
    loader: document.getElementById('stage-loader'),
    loaderFill: document.getElementById('loader-fill'),
    header: document.getElementById('corner-header'),
    brandHome: document.getElementById('brand-home'),
    progressBar: document.getElementById('progress-bar'),
    langRadios: Array.from(document.querySelectorAll('.lang-switch input[type="radio"]')),

    scenes: {
      1: {
        root: document.getElementById('scene-1'),
        scene: document.getElementById('s1-scene'),
        title: document.getElementById('cover-title-plane'),
        mid: document.getElementById('s1-mid'),
        near: document.getElementById('s1-near'),
      },
      2: {
        root: document.getElementById('scene-2'),
        scene: document.getElementById('s2-scene'),
        mid: document.getElementById('s2-mid'),
        near: document.getElementById('s2-near'),
      },
      3: {
        root: document.getElementById('scene-3'),
        scene: document.getElementById('s3-scene'),
        mid: document.getElementById('s3-mid'),
        near: document.getElementById('s3-near'),
      },
      4: {
        root: document.getElementById('scene-4'),
        scene: document.getElementById('s4-scene'),
        mid: document.getElementById('s4-mid'),
        near: document.getElementById('s4-near'),
      },
      5: {
        root: document.getElementById('scene-5'),
        scene: document.getElementById('s5-scene'),
        mid: document.getElementById('s5-mid'),
        near: document.getElementById('s5-near'),
      },
    },

    wipes: {
      w1: document.getElementById('wipe-1'),
      w2Wrap: document.getElementById('wipe-2'),
      w2Left: document.getElementById('wipe-2-left'),
      w2Right: document.getElementById('wipe-2-right'),
      w3: document.getElementById('wipe-3'),
      w4: document.getElementById('wipe-4'),
    },

    beats: {
      2: document.getElementById('beat-2'),
      3: document.getElementById('beat-3'),
      4: document.getElementById('beat-4'),
      5: document.getElementById('beat-5'),
    },

    galleryDialog: document.getElementById('gallery-dialog'),
    chronicleDialog: document.getElementById('chronicle-dialog'),
    chronicleList: document.getElementById('chronicle-list'),
    openGalleryNav: document.getElementById('open-gallery-nav'),
    openGalleryFinale: document.getElementById('open-gallery-finale'),
    openChronicleNav: document.getElementById('open-chronicle-nav'),
    filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
    specimenGrid: document.getElementById('specimen-grid'),
    spotlightImg: document.getElementById('spotlight-img'),
    spotlightName: document.getElementById('spotlight-name'),
    spotlightMeta: document.getElementById('spotlight-meta'),
    spotlightDesc: document.getElementById('spotlight-desc'),
    spotlightGene: document.getElementById('spotlight-gene'),
    spotlightHistory: document.getElementById('spotlight-history'),
    spotlightCare: document.getElementById('spotlight-care'),
    spotlightPalette: document.getElementById('spotlight-palette'),
  };

  /* ========================================================================
     四、视差与转场核心纯函数状态机 renderStage(p, px, py)
     ======================================================================== */
  function setVisible(el, visible) {
    if (!el) return;
    if (visible) {
      el.style.visibility = 'visible';
    } else {
      el.style.visibility = 'hidden';
      el.style.willChange = 'auto';
      el.style.filter = 'none';
    }
  }

  function applyBeat(el, opacity, tyPx) {
    if (!el) return;
    const active = opacity > 0.01;
    el.style.opacity = opacity.toFixed(4);
    el.style.visibility = active ? 'visible' : 'hidden';
    el.setAttribute('aria-hidden', active ? 'false' : 'true');
    el.classList.toggle('is-active', opacity > 0.35);
    if (el.classList.contains('beat-finale')) {
      const mobile = window.innerWidth <= 680;
      el.style.transform = mobile
        ? `translate3d(0, ${tyPx.toFixed(2)}px, 0)`
        : `translate3d(-50%, ${tyPx.toFixed(2)}px, 0)`;
    } else {
      el.style.transform = `translate3d(0, ${tyPx.toFixed(2)}px, 0)`;
    }
  }

  function renderStage(pRaw, pointerX, pointerY) {
    const p = clamp(pRaw, 0, 1);
    const motion = isReducedMotion ? 0 : 1;
    const px = motion && !COARSE_POINTER_QUERY.matches ? pointerX : 0;
    const py = motion && !COARSE_POINTER_QUERY.matches ? pointerY : 0;

    dom.progressBar.style.width = `${(p * 100).toFixed(2)}%`;

    const showHeader = p > 0.025;
    dom.header.classList.toggle('is-visible', showHeader);
    dom.header.inert = !showHeader;
    dom.header.classList.toggle('is-dark-ink', p < 0.18 || (p >= 0.605 && p < 0.815));

    const inW1 = p >= 0.15 && p <= 0.22;
    const t1 = inW1 ? mapRange(p, 0.15, 0.22) : 0;
    const w1Tx = lerp(74, -74, t1);

    const inW2 = p >= 0.36 && p <= 0.43;
    const t2 = inW2 ? mapRange(p, 0.36, 0.43) : 0;

    const inW3 = p >= 0.57 && p <= 0.64;
    const t3 = inW3 ? mapRange(p, 0.57, 0.64) : 0;
    const w3Ty = lerp(72, -74, t3);

    const inW4 = p >= 0.78 && p <= 0.85;
    const t4 = inW4 ? mapRange(p, 0.78, 0.85) : 0;
    const w4Tx = lerp(75, -75, t4);

    // 场景一：开篇封面
    const s1Active = p <= 0.22;
    setVisible(dom.scenes[1].root, s1Active);
    if (s1Active) {
      const u1 = mapRange(p, 0, 0.16);
      const s1Scale = lerp(1.03, 1.1, u1 * motion);
      dom.scenes[1].scene.style.transform = `translate3d(${(-px * 0.55).toFixed(3)}%, ${(lerp(0, -1.6, u1 * motion) - py * 0.35).toFixed(3)}%, 0) scale(${s1Scale.toFixed(4)})`;

      const titleFade = 1 - smoothstep(mapRange(p, 0.015, 0.105));
      const titleTy = lerp(0, -42, mapRange(p, 0, 0.11) * motion);
      dom.scenes[1].title.style.opacity = titleFade.toFixed(4);
      dom.scenes[1].title.style.visibility = titleFade > 0.01 ? 'visible' : 'hidden';
      dom.scenes[1].title.style.transform = `translate3d(${(px * 0.15).toFixed(3)}%, ${titleTy.toFixed(2)}px, 0)`;

      const midScale = lerp(1.0, 1.08, u1 * motion);
      const midTx = clamp(lerp(0, 2.2, u1 * motion) + px * 0.85, -0.6, 8);
      const midTy = clamp(lerp(0.8, 3.2, u1 * motion) + py * 0.5, 0, 10);
      dom.scenes[1].mid.style.transform = `translate3d(${midTx.toFixed(3)}%, ${midTy.toFixed(3)}%, 0) scale(${midScale.toFixed(4)})`;

      const nearScale = lerp(1.01, 1.16, u1 * motion);
      const nearTy = clamp(lerp(0.5, 7.5, u1 * motion) + py * 1.1, 0, 16);
      dom.scenes[1].near.style.transform = `translate3d(${(px * 1.65).toFixed(3)}%, ${nearTy.toFixed(3)}%, 0) scale(${nearScale.toFixed(4)})`;
    }

    // 转场一：冷杉树干
    setVisible(dom.wipes.w1, inW1);
    if (inW1) {
      dom.wipes.w1.style.transform = `translate3d(${w1Tx.toFixed(3)}%, 0, 0) scale(1.04)`;
    }

    // 场景二：15 世纪德意志密林
    const s2Active = p >= 0.15 && p < 0.395;
    setVisible(dom.scenes[2].root, s2Active);
    if (s2Active) {
      if (inW1) {
        const revealLeft = clamp(50 + w1Tx, 0, 100);
        dom.scenes[2].root.style.clipPath = `inset(0 0 0 ${revealLeft.toFixed(3)}%)`;
      } else {
        dom.scenes[2].root.style.clipPath = 'none';
      }

      const u2 = mapRange(p, 0.21, 0.37);
      dom.scenes[2].scene.style.transform = `translate3d(${(lerp(-1.4, 1.4, u2 * motion) - px * 0.5).toFixed(3)}%, ${(-py * 0.35).toFixed(3)}%, 0) scale(${lerp(1.04, 1.1, u2 * motion).toFixed(4)})`;

      const midTx2 = lerp(-2.2, 2.4, u2 * motion) + px * 0.9;
      const midTy2 = clamp(lerp(2.6, 1.2, u2 * motion) + py * 0.45, 0.5, 8);
      dom.scenes[2].mid.style.transform = `translate3d(${midTx2.toFixed(3)}%, ${midTy2.toFixed(3)}%, 0) scale(${lerp(0.98, 1.04, u2 * motion).toFixed(4)})`;

      const nearTx2 = clamp(lerp(0.4, 7.2, u2 * motion) + px * 1.7, 0, 14);
      const nearTy2 = clamp(lerp(-0.4, -4.6, u2 * motion) + py * 0.9, -12, 0);
      dom.scenes[2].near.style.transform = `translate3d(${nearTx2.toFixed(3)}%, ${nearTy2.toFixed(3)}%, 0) scale(${lerp(1.01, 1.13, u2 * motion).toFixed(4)})`;
    }

    // 转场二：对称胡桃木双开门
    setVisible(dom.wipes.w2Wrap, inW2);
    if (inW2) {
      let openRatio;
      if (t2 < 0.46) {
        openRatio = 1 - smoothstep(t2 / 0.46);
      } else if (t2 <= 0.54) {
        openRatio = 0;
      } else {
        openRatio = smoothstep((t2 - 0.54) / 0.46);
      }
      const shiftPct = openRatio * 104;
      dom.wipes.w2Left.style.transform = `translate3d(${(-shiftPct).toFixed(3)}%, 0, 0)`;
      dom.wipes.w2Right.style.transform = `translate3d(${shiftPct.toFixed(3)}%, 0, 0)`;
    }

    // 场景三：19 世纪宫廷沙龙
    const s3Active = p >= 0.395 && p <= 0.64;
    setVisible(dom.scenes[3].root, s3Active);
    if (s3Active) {
      const u3 = mapRange(p, 0.42, 0.58);
      dom.scenes[3].scene.style.transform = `translate3d(${(lerp(-1.2, 1.5, u3 * motion) - px * 0.45).toFixed(3)}%, ${(-py * 0.3).toFixed(3)}%, 0) scale(${lerp(1.04, 1.1, u3 * motion).toFixed(4)})`;

      const midTx3 = lerp(-1.2, 2.2, u3 * motion) + px * 0.85;
      const midTy3 = lerp(1.6, 2.8, u3 * motion) + py * 0.45;
      dom.scenes[3].mid.style.transform = `translate3d(${midTx3.toFixed(3)}%, ${midTy3.toFixed(3)}%, 0) scale(${lerp(0.96, 1.02, u3 * motion).toFixed(4)})`;

      const nearTx3 = clamp(lerp(-0.5, -7.8, u3 * motion) + px * 1.55, -14, 0);
      dom.scenes[3].near.style.transform = `translate3d(${nearTx3.toFixed(3)}%, ${(py * 0.6).toFixed(3)}%, 0) scale(${lerp(1.02, 1.12, u3 * motion).toFixed(4)})`;
    }

    // 转场三：松木画案纵向推镜
    setVisible(dom.wipes.w3, inW3);
    if (inW3) {
      dom.wipes.w3.style.transform = `translate3d(0, ${w3Ty.toFixed(3)}%, 0) scale(1.04)`;
    }

    // 场景四：20 世纪南法艺术画室
    const s4Active = p >= 0.57 && p <= 0.85;
    setVisible(dom.scenes[4].root, s4Active);
    if (s4Active) {
      if (inW3) {
        const revealTop = clamp(51 + w3Ty, 0, 100);
        dom.scenes[4].root.style.clipPath = `inset(${revealTop.toFixed(3)}% 0 0 0)`;
      } else {
        dom.scenes[4].root.style.clipPath = 'none';
      }

      const u4 = mapRange(p, 0.63, 0.79);
      dom.scenes[4].scene.style.transform = `translate3d(${(lerp(1.2, -1.4, u4 * motion) - px * 0.45).toFixed(3)}%, ${(-py * 0.3).toFixed(3)}%, 0) scale(${lerp(1.04, 1.09, u4 * motion).toFixed(4)})`;

      const midTx4 = lerp(-1.2, 2.2, u4 * motion) + px * 0.85;
      const midTy4 = lerp(11.0, 9.2, u4 * motion) + py * 0.45;
      dom.scenes[4].mid.style.transform = `translate3d(${midTx4.toFixed(3)}%, ${midTy4.toFixed(3)}%, 0) scale(${lerp(0.84, 0.89, u4 * motion).toFixed(4)})`;

      const nearTx4 = clamp(lerp(1.5, 9.2, u4 * motion) + px * 1.6, 0, 16);
      const nearTy4 = clamp(lerp(2.5, 8.6, u4 * motion) + py * 0.85, 0, 16);
      dom.scenes[4].near.style.transform = `translate3d(${nearTx4.toFixed(3)}%, ${nearTy4.toFixed(3)}%, 0) scale(${lerp(0.98, 1.1, u4 * motion).toFixed(4)})`;
    }

    // 转场四：胡桃木窗棂木柱
    setVisible(dom.wipes.w4, inW4);
    if (inW4) {
      dom.wipes.w4.style.transform = `translate3d(${w4Tx.toFixed(3)}%, 0, 0) scale(1.04)`;
    }

    // 场景五：终幕当代窗畔客厅
    const s5Active = p >= 0.78;
    setVisible(dom.scenes[5].root, s5Active);
    if (s5Active) {
      if (inW4) {
        const revealLeft5 = clamp(50 + w4Tx, 0, 100);
        dom.scenes[5].root.style.clipPath = `inset(0 0 0 ${revealLeft5.toFixed(3)}%)`;
      } else {
        dom.scenes[5].root.style.clipPath = 'none';
      }

      const u5 = mapRange(p, 0.84, 1.0);
      dom.scenes[5].scene.style.transform = `translate3d(${(-px * 0.45).toFixed(3)}%, ${(-py * 0.3).toFixed(3)}%, 0) scale(${lerp(1.03, 1.08, u5 * motion).toFixed(4)})`;

      const midTx5 = px * 0.85;
      const midTy5 = lerp(6.2, 4.2, u5 * motion) + py * 0.45;
      dom.scenes[5].mid.style.transform = `translate3d(${midTx5.toFixed(3)}%, ${midTy5.toFixed(3)}%, 0) scale(${lerp(0.94, 1.0, u5 * motion).toFixed(4)})`;

      const nearScale5 = lerp(1.01, 1.1, u5 * motion);
      dom.scenes[5].near.style.transform = `translate3d(${(px * 1.55).toFixed(3)}%, ${(py * 0.9).toFixed(3)}%, 0) scale(${nearScale5.toFixed(4)})`;
    }

    // 叙事文字节拍淡入淡出
    const b2In = smoothstep(mapRange(p, 0.215, 0.24));
    const b2Out = 1 - smoothstep(mapRange(p, 0.335, 0.36));
    applyBeat(dom.beats[2], b2In * b2Out, lerp(14, 0, b2In) * motion);

    const b3In = smoothstep(mapRange(p, 0.425, 0.45));
    const b3Out = 1 - smoothstep(mapRange(p, 0.545, 0.57));
    applyBeat(dom.beats[3], b3In * b3Out, lerp(14, 0, b3In) * motion);

    const b4In = smoothstep(mapRange(p, 0.635, 0.66));
    const b4Out = 1 - smoothstep(mapRange(p, 0.755, 0.78));
    applyBeat(dom.beats[4], b4In * b4Out, lerp(14, 0, b4In) * motion);

    const b5In = smoothstep(mapRange(p, 0.845, 0.875));
    applyBeat(dom.beats[5], b5In, lerp(16, 0, b5In) * motion);
  }

  /* ========================================================================
     五、滚动驱动、指针微视差与平滑插值循环
     ======================================================================== */
  let targetP = 0;
  let currentP = 0;
  let targetPx = 0;
  let targetPy = 0;
  let currentPx = 0;
  let currentPy = 0;
  let rafId = null;

  function getScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / maxScroll, 0, 1);
  }

  function scheduleRender() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(tick);
  }

  function tick() {
    rafId = null;
    if (IS_SCREENSHOT || isReducedMotion) {
      currentP = targetP;
      currentPx = 0;
      currentPy = 0;
      renderStage(currentP, 0, 0);
      return;
    }

    const dp = targetP - currentP;
    const dpx = targetPx - currentPx;
    const dpy = targetPy - currentPy;

    currentP += dp * 0.16;
    currentPx += dpx * 0.08;
    currentPy += dpy * 0.08;

    if (Math.abs(dp) < 0.00015) currentP = targetP;
    if (Math.abs(dpx) < 0.0005) currentPx = targetPx;
    if (Math.abs(dpy) < 0.0005) currentPy = targetPy;

    renderStage(currentP, currentPx, currentPy);

    if (currentP !== targetP || currentPx !== targetPx || currentPy !== targetPy) {
      scheduleRender();
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (IS_SCREENSHOT && PARAM_P !== null) return;
      targetP = getScrollProgress();
      scheduleRender();
    },
    { passive: true }
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (IS_SCREENSHOT || isReducedMotion || COARSE_POINTER_QUERY.matches) return;
      targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPy = (e.clientY / window.innerHeight - 0.5) * 2;
      scheduleRender();
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    renderStage(currentP, currentPx, currentPy);
  });

  REDUCED_MOTION_QUERY.addEventListener('change', (e) => {
    isReducedMotion = params.get('reducedMotion') === '1' || e.matches;
    renderStage(currentP, 0, 0);
  });

  /* ========================================================================
     六、八色腊肠狗博物展、六百年编年史与多语言实时渲染引擎
     ======================================================================== */
  let activeFilter = 'all';
  let activeCoatId = COAT_BASE[0].id;

  function getLocalizedSpecimens() {
    const dict = I18N[currentLang].specimens;
    return COAT_BASE.map((base) => {
      const copy = dict[base.id];
      return {
        ...base,
        ...copy,
        palette: base.hexes.map((hex, i) => ({
          hex,
          name: copy.palette[i] || '',
        })),
      };
    });
  }

  function renderSpotlight(coatId) {
    const specimens = getLocalizedSpecimens();
    const item = specimens.find((c) => c.id === coatId) || specimens[0];
    activeCoatId = item.id;

    dom.spotlightImg.src = item.image;
    dom.spotlightImg.alt = item.alt;
    dom.spotlightName.textContent = item.name;
    dom.spotlightMeta.textContent = item.meta;
    dom.spotlightDesc.textContent = item.description;
    dom.spotlightGene.textContent = item.gene;
    dom.spotlightHistory.textContent = item.history;
    dom.spotlightCare.textContent = item.care;

    dom.spotlightPalette.innerHTML = item.palette
      .map(
        (swatch) =>
          `<span class="palette-chip"><span class="palette-swatch" style="background:${swatch.hex}"></span>${swatch.name}</span>`
      )
      .join('');

    for (const card of dom.specimenGrid.querySelectorAll('.specimen-card')) {
      card.setAttribute('aria-pressed', card.dataset.coatId === activeCoatId ? 'true' : 'false');
    }
  }

  function renderSpecimenGrid(filter) {
    activeFilter = filter;
    const specimens = getLocalizedSpecimens();
    const list = specimens.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'patterned') return item.patternGroup === 'patterned';
      return item.coatType === filter;
    });

    if (!list.some((item) => item.id === activeCoatId) && list.length > 0) {
      activeCoatId = list[0].id;
    }

    dom.specimenGrid.innerHTML = '';
    for (const item of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'specimen-card';
      btn.dataset.coatId = item.id;
      btn.setAttribute('aria-pressed', item.id === activeCoatId ? 'true' : 'false');
      btn.innerHTML = `
        <img class="specimen-thumb" src="${item.image}" alt="${item.alt}">
        <span class="specimen-card-body">
          <span class="specimen-card-title">${item.shortName}</span>
          <span class="specimen-card-sub">${item.coatLabel}</span>
        </span>
      `;
      btn.addEventListener('click', () => {
        renderSpotlight(item.id);
      });
      dom.specimenGrid.appendChild(btn);
    }

    renderSpotlight(activeCoatId);
  }

  function renderChronicle() {
    const entries = I18N[currentLang].chronicle.entries;
    dom.chronicleList.innerHTML = entries
      .map(
        (entry) => `
          <li>
            <span class="chronicle-year">${entry.year}</span>
            <div class="chronicle-body">
              <h2>${entry.title}</h2>
              <p>${entry.body}</p>
            </div>
          </li>
        `
      )
      .join('');
  }

  function applyLanguage(lang, { persist = true } = {}) {
    const normalized = SUPPORTED_LANGS.includes(lang) ? lang : 'zh-CN';
    currentLang = normalized;

    // 同步文档 lang 与页面元数据（遵循 WCAG 3.1.1 与 2.4.2）
    document.documentElement.lang = currentLang;
    document.title = t('meta.title');
    if (dom.metaDescription) {
      dom.metaDescription.setAttribute('content', t('meta.description'));
    }

    // 同步语言分段单选框选中态
    for (const radio of dom.langRadios) {
      radio.checked = radio.value === currentLang;
    }

    // 更新所有声明了 data-i18n 的文本、aria-label 与图片 alt
    for (const el of document.querySelectorAll('[data-i18n]')) {
      el.textContent = t(el.dataset.i18n);
    }
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) {
      el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
    }
    for (const el of document.querySelectorAll('[data-i18n-alt]')) {
      el.setAttribute('alt', t(el.dataset.i18nAlt));
    }

    // 重新渲染动态模块（保持当前筛选与选中展品状态不变）
    renderSpecimenGrid(activeFilter);
    renderChronicle();

    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      } catch {
        // 隐私模式下忽略写入异常
      }
      // 同步更新 URL 查询参数，便于分享当前语言链接（截图模式除外）
      if (!IS_SCREENSHOT && window.history && typeof window.history.replaceState === 'function') {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set('lang', currentLang);
        window.history.replaceState(null, '', nextUrl.toString());
      }
    }
  }

  // 监听右上角语言分段切换单选框
  for (const radio of dom.langRadios) {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        applyLanguage(radio.value);
      }
    });
  }

  function selectFilterTab(selectedTab) {
    for (const tab of dom.filterTabs) {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.tabIndex = isSelected ? 0 : -1;
    }
    selectedTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    renderSpecimenGrid(selectedTab.dataset.filter || 'all');
  }

  dom.filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectFilterTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % dom.filterTabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + dom.filterTabs.length) % dom.filterTabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = dom.filterTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        dom.filterTabs[nextIdx].focus();
        selectFilterTab(dom.filterTabs[nextIdx]);
      }
    });
  });

  function openGallery(initialCoatId) {
    if (initialCoatId) {
      selectFilterTab(dom.filterTabs[0]);
      renderSpotlight(initialCoatId);
    }
    if (!dom.galleryDialog.open) {
      dom.galleryDialog.showModal();
    }
  }

  dom.openGalleryNav.addEventListener('click', () => openGallery());
  dom.openGalleryFinale.addEventListener('click', () => openGallery());
  dom.openChronicleNav.addEventListener('click', () => {
    if (!dom.chronicleDialog.open) {
      dom.chronicleDialog.showModal();
    }
  });
  dom.brandHome.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' });
  });

  document.querySelectorAll('.swatch-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openGallery(btn.dataset.coat));
  });

  for (const dialog of [dom.galleryDialog, dom.chronicleDialog]) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    }
  }

  // 应用初始语言并渲染初始展馆与编年史
  applyLanguage(currentLang, { persist: false });

  /* ========================================================================
     七、首屏 4K 图层加载门控、离屏预解码与确定性 QA 钩子
     ======================================================================== */
  function waitImageReady(img, timeoutMs = 10000) {
    return new Promise((resolve) => {
      if (!img || (img.complete && img.naturalWidth > 0)) {
        resolve();
        return;
      }
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        img.removeEventListener('load', done);
        img.removeEventListener('error', done);
        resolve();
      };
      const timer = setTimeout(done, timeoutMs);
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  function warmDecodeOffscreenImages() {
    const allImgs = Array.from(document.querySelectorAll('.stage-frame img, .doors-wipe img'));
    const decodeNext = (i) => {
      if (i >= allImgs.length) return;
      const img = allImgs[i];
      const proceed = () => setTimeout(() => decodeNext(i + 1), 30);
      if (typeof img.decode === 'function') {
        img.decode().then(proceed).catch(proceed);
      } else {
        proceed();
      }
    };
    setTimeout(() => decodeNext(0), 250);
  }

  async function boot() {
    if (PARAM_P !== null && Number.isFinite(PARAM_P)) {
      const clampedP = clamp(PARAM_P, 0, 1);
      targetP = clampedP;
      currentP = clampedP;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.round(clampedP * maxScroll));
    } else {
      targetP = getScrollProgress();
      currentP = targetP;
    }

    renderStage(currentP, 0, 0);

    let gateImages;
    if (IS_SCREENSHOT) {
      gateImages = Array.from(document.querySelectorAll('img')).filter((img) => {
        if (img.closest('dialog:not([open])')) return false;
        let cur = img;
        while (cur && cur.nodeType === 1) {
          const cs = getComputedStyle(cur);
          if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) {
            return false;
          }
          cur = cur.parentElement;
        }
        return true;
      });
    } else {
      gateImages = [dom.scenes[1].scene, dom.scenes[1].mid, dom.scenes[1].near];
    }

    let loadedCount = 0;
    const total = Math.max(1, gateImages.length);
    await Promise.all([
      Promise.all(
        gateImages.map((img) =>
          waitImageReady(img).then(() => {
            loadedCount += 1;
            if (dom.loaderFill) {
              dom.loaderFill.style.width = `${Math.round(35 + (loadedCount / total) * 65)}%`;
            }
          })
        )
      ),
      document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve(),
    ]);

    renderStage(currentP, 0, 0);
    dom.loader.classList.add('is-ready');

    if (IS_SCREENSHOT) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.body.id = 'screenshot-ready';
        });
      });
    } else {
      warmDecodeOffscreenImages();
    }
  }

  boot();
})();
