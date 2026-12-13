export type MadnessLevel = 'editorial' | 'high-contrast' | 'absurd';
export type AspectRatio = '3:4' | '2:3' | '1:1' | '16:9';
export type SlotKey = 'engine' | 'prop' | 'mutation' | 'camera' | 'pose' | 'palette';
export type CameraScope = 'full' | 'closeup' | 'still';
export type StyleFamily = 'industrial' | 'playful' | 'cinematic' | 'craft';
export type BlindBoxMode = 'same-prop' | 'full-random';

export interface VocabItem {
  id: string;
  label: string;
  sublabel?: string;
  category?: string;
  prompt: string;
  madness?: MadnessLevel[];
  scope?: CameraScope;
  compatibleScopes?: CameraScope[];
  swatches?: string[];
  styleFamily?: StyleFamily;
  compatibleFamilies?: StyleFamily[];
  backdropPrompt?: string;
  accent?: string;
}

export interface SlotSelection {
  engine: string;
  prop: string;
  mutation: string;
  camera: string;
  pose: string;
  palette: string;
  customProp: string;
  aspect: AspectRatio;
  madness: MadnessLevel;
}

export interface PromptCardData {
  id: string;
  titleZh: string;
  engineLabel: string;
  engineAccent?: string;
  propLabel: string;
  prompt: string;
  selection: SlotSelection;
  tags: string[];
}

export const SLOT_META: { key: SlotKey; title: string; badge: string }[] = [
  { key: 'engine', title: '视觉引擎', badge: '12 跨界画风' },
  { key: 'prop', title: '原型物件', badge: '100 脑洞池' },
  { key: 'mutation', title: '奇观改法', badge: '12 创意重构' },
  { key: 'camera', title: '极端镜头', badge: '11 透视张力' },
  { key: 'pose', title: '戏剧姿态', badge: '14 自动防冲突' },
  { key: 'palette', title: '材质色盘', badge: '12 色彩对撞' },
];

export const QUICK_PROP_IDS: string[] = [
  'astro-cat',
  'boba-reactor',
  'mahjong-hovertable',
  'jellyfish-lantern',
  'robovac-hover',
  'tanghulu-staff',
  'claw-machine-pack',
  'dimsum-tower',
];

const WHITE_STUDIO_GUARD =
  'Stark nearly-white seamless neutral studio backdrop with zero background clutter and a crisp directional gray cast shadow grounding the subject. Polished 2D editorial illustration with subtle print finish, not 3D CGI rendering, not photorealistic photography, no text, no brand logo, no watermark.';

export const ENGINES: VocabItem[] = [
  // 4 套经典白棚工业王牌（与预装样片保持 100% 兼容）
  {
    id: 'cold-chrome',
    label: '韩漫冷冽银铬',
    sublabel: '柔肤 × 拉丝铝 × 碳纤维',
    category: '冷冽工业',
    styleFamily: 'industrial',
    accent: '#00A896',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Modern Korean manhwa semi-painterly illustration fused with razor-sharp cold industrial concept art, porcelain-smooth airbrushed skin with delicate peach blush and minimal fine tinted linework (no heavy black outlines), stark tactile contrast against brushed aluminum, woven matte carbon fiber, and liquid mirror chrome, crisp cool rim lighting',
    backdropPrompt: WHITE_STUDIO_GUARD,
  },
  {
    id: 'cable-relic',
    label: '神经接口三原色线缆',
    sublabel: 'CNC 灰铝 × 高压彩色软管',
    category: '冷冽工业',
    styleFamily: 'industrial',
    accent: '#1F5EFF',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'High-fashion Korean manhwa editorial painting merged with experimental cybernetic industrial design, CNC-machined anodized matte gray aluminum mounts with hex bolts, thick glossy primary-colored rubber conduits looping cleanly across the frame, sculptural matte fabric folds, clean graphic studio shadows',
    backdropPrompt: WHITE_STUDIO_GUARD,
  },
  {
    id: 'luxury-cutaway',
    label: '潮奢剖切暴力美学',
    sublabel: '奢皮/糖果壳 × 精密金属剖切',
    category: '冷冽工业',
    styleFamily: 'industrial',
    accent: '#D97706',
    madness: ['high-contrast', 'absurd'],
    prompt:
      'High-impact avant-garde luxury editorial illustration combining modern Korean manhwa airbrush rendering with hyper-detailed mechanical product design, dramatic material clash between supple leather or glossy translucent candy plastic and precision-milled metal hardware, bold specular cores and crisp directional cast shadows',
    backdropPrompt: WHITE_STUDIO_GUARD,
  },
  {
    id: 'ova-airbrush',
    label: '90s OVA 喷枪透明机械',
    sublabel: '复古赛璐璐 × 彩色墨线 × 透明壳',
    category: '冷冽工业',
    styleFamily: 'industrial',
    accent: '#0EA5E9',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Premium hand-drawn 2D 1990s OVA commercial illustration combined with polished airbrush fashion artwork, crisp colored ink contours tinted to local object colors, rich continuous tonal gradients, separate material speculars for clear acrylic transparency, brushed chrome, lacquered armor, and matte cloth',
    backdropPrompt: WHITE_STUDIO_GUARD,
  },

  // 8 套跨界新画风（真正拉开 6 风格同抽的视觉反差）
  {
    id: 'blindbox-vinyl',
    label: '透明潮玩盲盒手办',
    sublabel: '果冻树脂 × 哑光 PVC 涂装',
    category: '潮玩涂装',
    styleFamily: 'playful',
    accent: '#EC4899',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Collectible designer art-toy blind-box illustration in stylized chibi-meets-streetwear proportions, glossy translucent jelly resin shells layered over satin-matte painted vinyl surfaces, chunky rounded tactile bevels, crisp studio rim speculars, vibrant designer-toy packaging aesthetic',
    backdropPrompt:
      'Clean pastel cyclorama showcase backdrop with soft floating color reflections and a crisp studio floor shadow, polished stylized illustration finish, no text, no brand logo, no watermark.',
  },
  {
    id: 'clay-stopmotion',
    label: '定格黏土微缩世界',
    sublabel: '手工捏塑质感 × 暖光移轴微缩',
    category: '手工微缩',
    styleFamily: 'craft',
    accent: '#EA580C',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Charming handmade stop-motion polymer-clay miniature illustration, tactile matte clay surfaces with subtle handcrafted sculpting marks, tiny stitched felt trims, miniature painted wood and glossy glass beads, warm cozy tabletop spotlighting with dreamy shallow tilt-shift depth of field',
    backdropPrompt:
      'Cozy miniature tabletop diorama set with soft bokeh studio falloff, warm handcrafted storybook lighting, stylized animated film aesthetic, no text, no brand logo, no watermark.',
  },
  {
    id: 'ghibli-watercolor',
    label: '暖光水彩绘本世界',
    sublabel: '日系水彩手绘 × 柔焦日光云影',
    category: '手绘绘本',
    styleFamily: 'craft',
    accent: '#10B981',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Luminous hand-painted Japanese storybook gouache and watercolor anime illustration, expressive delicate brown-ink linework, rich layered brushwork, warm golden afternoon sunlight filtering through translucent details, poetic everyday wonder and gentle textured watercolor washes',
    backdropPrompt:
      'Airy sunlit pastel sky and soft painterly environmental hints framing the centerpiece without clutter, authentic hand-painted storybook aesthetic, no text, no brand logo, no watermark.',
  },
  {
    id: 'neon-wongkarwai',
    label: '霓虹雨夜胶片电影',
    sublabel: '潮湿反光 × 翡翠洋红电影光晕',
    category: '电影氛围',
    styleFamily: 'cinematic',
    accent: '#8B5CF6',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Atmospheric cinematic anime film still set in a rain-slicked midnight East Asian street, drenched emerald-cyan and neon-magenta light reflections dancing across wet glass and chrome, dreamy halation bloom, subtle 35mm film grain, dramatic chiaroscuro rim lighting',
    backdropPrompt:
      'Moody rain-streaked nocturnal alley bokeh glowing softly with out-of-focus storefront reflections behind the crisp foreground subject, high-budget anime cinema frame, no text, no readable signs, no brand logo, no watermark.',
  },
  {
    id: 'y2k-liquid-glass',
    label: 'Y2K 酸性液态玻璃',
    sublabel: '千禧镜面 × 全息彩虹折射',
    category: '先锋视觉',
    styleFamily: 'playful',
    accent: '#06B6D4',
    madness: ['high-contrast', 'absurd'],
    prompt:
      'Hyper-glossy Y2K acid-graphics anime editorial illustration, iridescent holographic liquid-glass refraction, chrome star glints, translucent prism curves, electric cyan, acid lime, and pearlescent lavender reflections, bold millennium avant-garde fashion magazine energy',
    backdropPrompt:
      'Luminous pearlescent silver-white holographic void with crisp geometric prism light flares and zero background clutter, ultra-clean 2D graphic editorial finish, no text, no brand logo, no watermark.',
  },
  {
    id: 'ukiyoe-pop',
    label: '浮世绘 × 昭和波普版画',
    sublabel: '粗墨线 × 矿物朱砂靛青撞色',
    category: '平面版画',
    styleFamily: 'craft',
    accent: '#E11D48',
    madness: ['high-contrast', 'absurd'],
    prompt:
      'Bold neo-ukiyo-e woodblock print fused with retro Showa pop-art anime poster illustration, confident brush-ink linework, rich flat mineral vermilion, Prussian indigo, warm ochre, and turquoise color blocking, subtle washi paper grain and dynamic swirling graphic framing',
    backdropPrompt:
      'Warm ivory archival print backdrop with minimal stylized graphic clouds or wave motifs framing the silhouette cleanly, museum-grade modern Japanese print illustration, no text, no calligraphy, no seal stamp, no watermark.',
  },
  {
    id: 'plush-surreal',
    label: '充气毛绒超现实软雕',
    sublabel: '蓬松绒毛 × 气囊软糖反差质感',
    category: '潮玩涂装',
    styleFamily: 'playful',
    accent: '#F472B6',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Whimsical surreal plush-craft anime editorial illustration, ultra-fluffy mohair fleece, oversized puffed glossy inflatable cushions, thick contrast blanket stitching, irresistibly squishy tactile softness clashing with crisp glossy accents and airy studio lighting',
    backdropPrompt:
      'Soft warm-ivory seamless studio backdrop with diffused marshmallow-soft cast shadows, refined stylized illustration polish, no text, no brand logo, no watermark.',
  },
  {
    id: 'pixel-diorama',
    label: '赛博微缩箱庭剖面',
    sublabel: '立体剖面 × 发光微缩细节控',
    category: '手工微缩',
    styleFamily: 'cinematic',
    accent: '#14B8A6',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Ultra-detailed isometric anime architectural cutaway diorama illustration, intricate miniature rooms and glowing micro-LED consoles packed inside a sculptural cross-section, razor-clean colored ink contours, rich jewel-tone ambient bounce light and irresistible hidden micro-details',
    backdropPrompt:
      'Clean deep-twilight or soft slate studio void letting the warmly lit cutaway diorama glow like a floating jewel box, crisp 2D concept-art illustration, no text, no brand logo, no watermark.',
  },
];

export const PROPS: VocabItem[] = [
  // ================= 萌宠共生（12） =================
  {
    id: 'astro-cat',
    label: '透明太空舱宇航猫包',
    category: '萌宠共生',
    sublabel: '淡定橘猫 × 半球视窗 × 维生仪表',
    prompt:
      'a colossal sculptural transparent bubble-dome astronaut cat carrier backpack with a calm chubby ginger cat peering seriously out through the crystal porthole, machined ventilation rings, glowing micro oxygen gauges, and padded astronaut straps',
  },
  {
    id: 'jellyfish-lantern',
    label: '便携水母发光生态提灯',
    category: '萌宠共生',
    sublabel: '发光水母 × 玻璃气密舱 × 金属提手',
    prompt:
      'an oversized crystal-clear pressurized glass bio-lantern tank carried by a heavy machined handle, glowing translucent moon jellyfish drifting lazily inside with trailing luminous tentacles and miniature bubble valves',
  },
  {
    id: 'hamster-turbine',
    label: '透明仓鼠滚轮发电舱',
    category: '萌宠共生',
    sublabel: '冲刺金丝熊 × 透明跑轮 × 发电线圈',
    prompt:
      'a giant transparent acrylic hamster-wheel power generator backpack where a determined fluffy golden hamster sprints enthusiastically inside a spinning chrome wheel wired to glowing copper dynamo coils and a tiny volt meter',
  },
  {
    id: 'goldfish-pack',
    label: '金鱼游泳双肩水箱包',
    category: '萌宠共生',
    sublabel: '透明流苏金鱼 × 增氧水泵 × 气泡柱',
    prompt:
      'a monumental transparent sculpted aquarium backpack brimming with crystal-clear water, luminous flowing-tail calico goldfish swimming past shimmering air-stone bubble columns, brass pressure dials, and coiled oxygen tubes',
  },
  {
    id: 'corgi-mech-cart',
    label: '机械外骨骼柯基代步车',
    category: '萌宠共生',
    sublabel: '墨镜柯基 × 悬浮减震轮 × 尾翼',
    prompt:
      'an oversized futuristic open-cockpit mechanical rover cart piloted proudly by a fluffy Pembroke Welsh corgi wearing tiny tinted pilot goggles, complete with articulated chrome suspension struts and candy-colored fenders',
  },
  {
    id: 'shiba-sidecar',
    label: '复古边三轮柴犬机车',
    category: '萌宠共生',
    sublabel: '飞行员围巾柴犬 × 流线边斗',
    prompt:
      'a gleaming oversized retro-futuristic motorcycle sidecar pod with a cheerful Shiba Inu wearing a fluttering scarf and aviator helmet, sculpted chrome fender fairings, and glowing twin headlights',
  },
  {
    id: 'penguin-igloo',
    label: '企鹅便携制冷冰屋舱',
    category: '萌宠共生',
    sublabel: '呆萌帝企鹅 × 透明冷雾穹顶',
    prompt:
      'a portable transparent frost-rimmed cryo-igloo travel capsule housing a curious baby emperor penguin peeking out from crystalline ice ledges, cooled by gleaming brass radiator fins and wispy cold vapor vents',
  },
  {
    id: 'frog-rain-pod',
    label: '荷叶雨蛙透明声呐伞舱',
    category: '萌宠共生',
    sublabel: '发光雨滴 × 树蛙观察球 × 伞骨',
    prompt:
      'an oversized crystal-clear lotus-leaf dome umbrella rig with a tiny emerald tree frog perched inside a miniature glass terrarium hub at the apex, surrounded by glistening iridescent rain droplets and articulated chrome ribs',
  },
  {
    id: 'bunny-sub',
    label: '双耳潜水艇兔子观察舱',
    category: '萌宠共生',
    sublabel: '垂耳兔舰长 × 潜望镜 × 推进螺旋桨',
    prompt:
      'a playful oversized yellow-and-clear mini exploration submarine shaped with sculpted bunny-ear hydrofoils, a fluffy lop-eared rabbit gazing calmly from the round glass nose dome, brass propeller, and sonar rings',
  },
  {
    id: 'duck-hoverboat',
    label: '巨型透明小黄鸭悬浮艇',
    category: '萌宠共生',
    sublabel: '果冻黄透明鸭身 × 内部喷射涡轮',
    prompt:
      'a colossal glossy translucent canary-yellow rubber-duck hovercraft exposing gleaming internal jet turbines, copper piping, and glowing cyan thruster rings beneath its unmistakably cute duck silhouette',
  },
  {
    id: 'owl-clock-cage',
    label: '发条猫头鹰星象提笼',
    category: '萌宠共生',
    sublabel: '机械羽翼 × 黄铜浑天仪环',
    prompt:
      'a sculptural open-frame brass armillary lantern cage housing an expressive wide-eyed snowy owl perched atop rotating gilded astronomical rings and translucent crystal astrolabe lenses',
  },
  {
    id: 'capybara-onsen',
    label: '便携温泉水豚柚子泡澡舱',
    category: '萌宠共生',
    sublabel: '头顶柚子水豚 × 透明木桶热泉',
    prompt:
      'a whimsical oversized transparent cedar-trimmed portable hot-spring tub pod with a blissfully zen capybara balancing a bright golden yuzu citrus on its head amid curling steam clouds and miniature brass temperature gauges',
  },

  // ================= 烟火美食（14） =================
  {
    id: 'boba-reactor',
    label: '巨型珍珠奶茶加压反应釜',
    category: '烟火美食',
    sublabel: '巨型透明吸管 × 悬浮黑糖波霸',
    prompt:
      'a colossal sealed transparent boba milk-tea reactor backpack swirling with amber caramel-milk waves, glossy dark tapioca pearls, floating crystal ice cubes, a massive angled neon straw, and twin brass pressure valves',
  },
  {
    id: 'tanghulu-staff',
    label: '液态琉璃冰糖葫芦光杖',
    category: '烟火美食',
    sublabel: '晶莹琥珀糖壳 × 发光山楂晶球',
    prompt:
      'a monumental sculptural skewered candied hawthorn tanghulu scepter coated in jewel-like crackling translucent amber sugar glaze with glowing ruby fruit spheres, golden filigree collars, and dripping liquid-glass sugar ribbons',
  },
  {
    id: 'dimsum-tower',
    label: '蒸汽小笼包浮空笼屉塔',
    category: '烟火美食',
    sublabel: '多层透明竹编笼 × 升腾白雾引擎',
    prompt:
      'a towering stacked multi-tier bamboo-and-clear-acrylic dim sum steamer reactor levitating on twin steam-vent thrusters, revealing plump pleated soup dumplings glowing warmly inside translucent tiers with brass latch clamps',
  },
  {
    id: 'skewer-hoverboard',
    label: '夜市炭火烧烤喷气滑板',
    category: '烟火美食',
    sublabel: '发光红炭涡轮 × 滋滋霓虹烤架',
    prompt:
      'an outrageous oversized stainless-steel night-market charcoal grill transformed into a sleek hovering streetboard with glowing ember jet exhausts, sizzling glazed skewers, spice canisters, and chrome heat vents',
  },
  {
    id: 'soda-jetpack',
    label: '复古玻璃汽水火箭背包',
    category: '烟火美食',
    sublabel: '双联汽水瓶 × 弹珠气阀 × 气泡喷射',
    prompt:
      'a twin-cylinder retro glass ramune soda bottle jetpack fizzing violently with luminous cyan-and-lime carbonation bubbles, sealed glass marbles rattling inside the necks, and chrome fizz-nozzle boosters',
  },
  {
    id: 'oden-cart',
    label: '便携透明关东煮热能推车',
    category: '烟火美食',
    sublabel: '热气白萝卜鱼饼 × 暖黄玻璃格栅',
    prompt:
      'a compact oversized crystal-walled Japanese oden broth cooker rig divided into glowing golden compartments with translucent daikon, konjac skewers, rising aromatic steam, and polished steel ladle racks',
  },
  {
    id: 'hotpot-cruiser',
    label: '九宫格鸳鸯火锅悬浮舱',
    category: '烟火美食',
    sublabel: '红白沸腾汤池 × 雕花铜锅推进器',
    prompt:
      'a sculptural double-chamber yuan-yang hotpot hovering crucible framed in ornate polished copper and glass, swirling contrasting fiery crimson chili broth and creamy white bone broth with rising steam rings',
  },
  {
    id: 'taiyaki-engine',
    label: '酥脆鲷鱼烧热能发射器',
    category: '烟火美食',
    sublabel: '铸铁鱼形模具 × 发光红豆核心',
    prompt:
      'an oversized articulated cast-iron-and-chrome taiyaki waffle press cannon opening slightly to reveal a golden crisp fish-shaped pastry glowing with warm sweet red-bean energy and precision temperature dials',
  },
  {
    id: 'matcha-whisk-rig',
    label: '抹茶茶筅涡轮搅拌塔',
    category: '烟火美食',
    sublabel: '透明茶碗旋涡 × 翡翠泡沫光影',
    prompt:
      'a monumental translucent jade-green glass matcha tea bowl paired with an oversized mechanical bamboo-tine chasen turbine whisk whipping luminous emerald froth into a crisp swirling vortex',
  },
  {
    id: 'shaved-ice-dome',
    label: '透明刨冰机极地冰山舱',
    category: '烟火美食',
    sublabel: '复古手摇冰刨 × 草莓炼乳彩虹山',
    prompt:
      'a giant retro crank-wheel shaved-ice machine rebuilt in crystal acrylic with exposed gleaming ice-shaving blades, showering sparkling snow flakes onto a towering ruby-strawberry and blue-curaçao ice peak',
  },
  {
    id: 'bento-briefcase',
    label: '双层赛博便当手提箱',
    category: '烟火美食',
    sublabel: '透明分层食盒 × 玉子烧饭团精密排布',
    prompt:
      'an oversized gleaming lacquer-and-clear-acrylic double-decker bento briefcase popped open at an angle, displaying jewel-like neatly packed sushi, golden tamagoyaki, and miniature chrome sauce vials with locking clasps',
  },
  {
    id: 'melon-soda-float',
    label: '发光哈密瓜苏打冰淇淋塔',
    category: '烟火美食',
    sublabel: '霓虹翠绿气泡 × 樱桃冰激凌穹顶',
    prompt:
      'a towering faceted retro diner glass overflowing with glowing neon-emerald melon soda bubbles, a colossal scoop of velvety vanilla ice cream crowned with a glossy ruby cherry, and a spiraling chrome straw',
  },
  {
    id: 'takoyaki-foundry',
    label: '章鱼烧旋转热熔炉台',
    category: '烟火美食',
    sublabel: '半圆铸铁烤穴 × 飘动木鱼花',
    prompt:
      'a kinetic oversized circular takoyaki griddle station floating on articulated chrome legs, golden crispy spheres sizzling in glowing hemispherical wells topped with dancing translucent bonito flakes and gleaming sauce nozzles',
  },
  {
    id: 'popsicle-blade',
    label: '半透明水果冰棒冷气盾',
    category: '烟火美食',
    sublabel: '冰晶果肉切片 × 霜雾冷流',
    prompt:
      'a colossal crystalline layered fruit popsicle sculpted like an avant-garde frosted-glass board with suspended kiwi, citrus, and berry slices gleaming inside icy refraction rims and trailing cool frost mist',
  },

  // ================= 童年市井（14） =================
  {
    id: 'mahjong-hovertable',
    label: '透明自动洗牌悬浮麻将桌',
    category: '童年市井',
    sublabel: '翡翠透视牌阵 × 内部链条齿轮',
    prompt:
      'a colossal floating transparent acrylic automatic mahjong table revealing spinning internal conveyor tracks, brass gears, and a dramatic arc of jade-green and ivory carved mahjong tiles rising mid-shuffle',
  },
  {
    id: 'famicom-case',
    label: '透明红白机手提战斗箱',
    category: '童年市井',
    sublabel: '酒红象牙白 × 巨型卡带插槽',
    prompt:
      'an oversized iconic crimson-and-cream retro Famicom game console rebuilt with crystal-clear upper casing exposing gold circuit traces, twin tethered controllers whipping through the air, and a gleaming translucent cartridge',
  },
  {
    id: 'pinball-pack',
    label: '巨型霓虹弹珠台双肩包',
    category: '童年市井',
    sublabel: '透明玻璃面板 × 飞驰银珠与光环',
    prompt:
      'a monumental wearable retro arcade pinball machine backpack under a sloped glass playfield packed with glowing neon bumpers, spring-loaded chrome flippers, and mirror-steel pinballs streaking in light trails',
  },
  {
    id: 'vintage-bike',
    label: '二八大杠涡轮增压单车',
    category: '童年市井',
    sublabel: '经典车铃车篮 × 透明齿轮链盒',
    prompt:
      'an oversized reimagined classic vintage double-bar steel bicycle with gleaming chrome handlebars, classic woven basket, transparent chain-guard housing intricate glowing gears, and oversized spoke wheels',
  },
  {
    id: 'enamel-mug-core',
    label: '复古双喜搪瓷缸反应堆',
    category: '童年市井',
    sublabel: '红边白搪瓷 × 透明能量沸腾核心',
    prompt:
      'a monumental classic white-and-crimson-rimmed vintage enamel mug split open vertically with crystal glass panels revealing a glowing golden-amber energy core, rising steam coils, and riveted steel collar',
  },
  {
    id: 'claw-machine-pack',
    label: '透明抓娃娃机双肩舱',
    category: '童年市井',
    sublabel: '三爪机械抓手 × 满舱可爱玩偶球',
    prompt:
      'a colossal wearable crystal-glass arcade claw machine backpack stuffed with pastel plushies and shimmering capsules, an oversized chrome three-prong gantry claw descending inside, and a glowing candy joystick module',
  },
  {
    id: 'tin-frog-mech',
    label: '发条铁皮青蛙跳跃机甲',
    category: '童年市井',
    sublabel: '复古彩绘铁皮 × 巨型黄铜发条钥匙',
    prompt:
      'a giant nostalgic painted tinplate wind-up hopping frog enlarged to sculptural scale with a monumental gleaming brass winding key protruding from its side, exposed mainspring coils, and glossy litho-printed patterns',
  },
  {
    id: 'cassette-boombox',
    label: '巨型透明双卡磁带录音机',
    category: '童年市井',
    sublabel: '旋转透明磁带轮 × 律动声波灯条',
    prompt:
      'a colossal crystal-clear retro dual-deck stereo boombox shoulder rig showcasing spinning chrome cassette reels, glowing amber VU equalizer bars, twin oversized bass woofer cones, and knotted colorful ribbon tape',
  },
  {
    id: 'lantern-drone',
    label: '发光红灯笼折纸无人机',
    category: '童年市井',
    sublabel: '褶皱丝绸暖光 × 隐蔽四翼旋翼',
    prompt:
      'a sculptural oversized pleated crimson silk-and-translucent-acrylic festival lantern fused with sleek folding carbon quad-rotor arms, gilded tassels streaming beneath, and warm amber core luminescence',
  },
  {
    id: 'kaleidoscope-cannon',
    label: '万花筒折射光学炮筒',
    category: '童年市井',
    sublabel: '旋转彩玻镜筒 × 棱镜花瓣散射',
    prompt:
      'a monumental brass-and-transparent-acrylic optical kaleidoscope barrel overflowing with floating stained-glass shards, precision focusing rings, and radiant geometric rainbow light projections',
  },
  {
    id: 'tamagotchi-watch',
    label: '透明电子宠物手腕终端',
    category: '童年市井',
    sublabel: '果冻蛋壳机身 × 像素宠物屏',
    prompt:
      'an oversized candy-translucent egg-shaped virtual pet gadget on a chunky ball-chain strap, displaying a luminous pixel creature on its recessed monochrome screen with exposed gold circuit traces and three jelly buttons',
  },
  {
    id: 'kite-glider',
    label: '机械骨架沙燕风筝滑翔翼',
    category: '童年市井',
    sublabel: '半透明彩绘翼面 × 碳纤竹节骨架',
    prompt:
      'a sweeping monumental traditional swallow kite reimagined as a translucent iridescent sailcloth glider wing stretched over precision bamboo-and-chrome articulated ribs with long fluttering ribbon tails',
  },
  {
    id: 'arcade-cockpit',
    label: '便携街机摇杆座舱背包',
    category: '童年市井',
    sublabel: '发光水晶摇杆 × 彩色拍击大按键',
    prompt:
      'an oversized sculptural retro arcade fight-stick control deck fitted with a glowing translucent ball-top joystick, vivid candy-colored micro-switch buttons visible through a clear casing, and coiled cables',
  },
  {
    id: 'thermos-rocket',
    label: '复古碎花暖水瓶火箭筒',
    category: '童年市井',
    sublabel: '红蓝搪瓷外壳 × 镜面玻璃内胆',
    prompt:
      'a colossal vintage floral-painted metal thermos flask re-engineered as a chrome-finned rocket booster with cutaway clear sections showing its mirror-silver vacuum glass liner and popping cork thruster cap',
  },

  // ================= 宅家奇观（12） =================
  {
    id: 'robovac-hover',
    label: '透明涡轮扫地机悬浮座驾',
    category: '宅家奇观',
    sublabel: '激光雷达圆盘 × 旋转边刷推进',
    prompt:
      'a giant disk-shaped transparent robot vacuum cleaner enlarged into a hovering personal platform with a glowing spinning LiDAR turret, oversized sweeping bristle brushes, clear cyclone dust vortex, and chrome bumper ring',
  },
  {
    id: 'massage-mech',
    label: '太空舱按摩椅外骨骼',
    category: '宅家奇观',
    sublabel: '零重力皮质座舱 × 气囊机械臂',
    prompt:
      'a monumental zero-gravity ergonomic massage-chair cockpit pod wrapped in sculpted glossy shells, quilted leather cushions, glowing cyan shiatsu rollers visible through clear panels, and articulated chrome leg rests',
  },
  {
    id: 'cloud-humidifier',
    label: '云朵制造机透明加湿球',
    category: '宅家奇观',
    sublabel: '球形微缩雨云 × 虹彩喷雾光柱',
    prompt:
      'an oversized crystal-clear orb humidifier housing a fluffy illuminated miniature thundercloud drifting inside, emitting silky rainbow-lit mist plumes through machined brass ultrasonic rings',
  },
  {
    id: 'polaroid-cannon',
    label: '复古拍立得胶片大炮',
    category: '宅家奇观',
    sublabel: '彩虹条纹机身 × 正在吐出的相纸',
    prompt:
      'a colossal iconic rainbow-striped instant Polaroid camera built with crystal translucent side plates exposing chrome film rollers, ejecting a cascade of vivid glowing instant photo frames straight toward the viewer',
  },
  {
    id: 'bonsai-greenhouse',
    label: '微缩盆景生态温室球',
    category: '宅家奇观',
    sublabel: '苍劲微缩松柏 × 悬空玻璃球舱',
    prompt:
      'a floating geodesic crystal glass greenhouse sphere encasing a sculpted miniature Japanese pine bonsai over mossy stone cliffs, delicate mist sprinklers, and gleaming brass climate gauges',
  },
  {
    id: 'flipclock-timemachine',
    label: '复古翻页钟便携时光机',
    category: '宅家奇观',
    sublabel: '机械翻动数字页 × 内部齿轮传动',
    prompt:
      'an oversized mid-century mechanical flip-clock console with transparent acrylic housing exposing gleaming brass escapement gears and crisp matte-black number plates flipping mid-motion',
  },
  {
    id: 'airfryer-reactor',
    label: '透明空气炸锅热旋风炉',
    category: '宅家奇观',
    sublabel: '玻璃炸篮视窗 × 琥珀热流涡旋',
    prompt:
      'a colossal glossy capsule-shaped air fryer rebuilt with a crystal-clear panoramic basket window revealing golden swirling convection heat ribbons, glowing orange heating coils, and precision tactile rotary knobs',
  },
  {
    id: 'washer-portal',
    label: '滚筒洗衣机星门观察舱',
    category: '宅家奇观',
    sublabel: '巨型圆玻璃舱门 × 彩虹泡沫旋涡',
    prompt:
      'a monumental front-loading drum washing machine transformed into a gleaming space-hatch portal with an oversized beveled chrome porthole swirling with iridescent soap bubbles and tumbling colorful techwear',
  },
  {
    id: 'desk-lamp-crane',
    label: '巨型折叠护眼台灯机械臂',
    category: '宅家奇观',
    sublabel: '弹簧连杆悬臂 × 暖光聚光灯罩',
    prompt:
      'a colossal articulated vintage architect desk lamp with exposed tension springs, gleaming machined pivot joints, and an oversized translucent dome shade casting a crisp dramatic cone of warm light',
  },
  {
    id: 'aurora-hourglass',
    label: '极光液态水银悬浮沙漏',
    category: '宅家奇观',
    sublabel: '双锥玻璃瓶 × 发光极光流沙',
    prompt:
      'a monumental sculptural hourglass framed in slender chrome rods and brass collars, where luminous iridescent aurora sand and droplets of liquid mercury cascade in slow motion between twin blown-glass bulbs',
  },
  {
    id: 'terrarium-coffee',
    label: '苔藓雨林手冲咖啡屋',
    category: '宅家奇观',
    sublabel: '玻璃滴滤壶 × 微缩蕨类生态层',
    prompt:
      'an oversized crystal pour-over coffee dripper tower cradling a lush miniature moss-and-fern terrarium around its base, gleaming gooseneck copper kettle pouring a ribbon of shimmering amber brew',
  },
  {
    id: 'fan-turbine',
    label: '复古铁网电风扇推进器',
    category: '宅家奇观',
    sublabel: '透明薄荷扇叶 × 复古镀铬护网',
    prompt:
      'a colossal retro tabletop electric fan with gleaming chrome wire safety cage, vivid translucent mint-green blades spinning in crisp motion blur, exposed copper motor windings, and chunky piano-key speed buttons',
  },

  // ================= 奇幻星象（12） =================
  {
    id: 'lightning-jar',
    label: '闪电捕捉玻璃瓶提灯',
    category: '奇幻星象',
    sublabel: '密封玻璃罐 × 跳跃电弧光柱',
    prompt:
      'an oversized heavy-walled glass mason lantern sealed with machined copper induction rings, trapping a crackling forked bolt of vivid electric-cyan lightning arcing cleanly inside the jar',
  },
  {
    id: 'moon-projector',
    label: '便携满月光影放映舱',
    category: '奇幻星象',
    sublabel: '发光月球仪 × 光学镜头组',
    prompt:
      'a sculptural portable planetarium projector housing a luminous cratered full moon orb suspended inside rotating chrome gimbal rings and faceted optical glass lenses',
  },
  {
    id: 'prism-compass',
    label: '多面体棱镜星盘罗盘',
    category: '奇幻星象',
    sublabel: '悬浮磁针 × 七彩折射星轨',
    prompt:
      'a colossal faceted crystal-and-brass celestial compass whose floating glowing magnetic needle hovers inside concentric rotating engraved star-chart rings casting subtle rainbow caustics',
  },
  {
    id: 'cloud-suitcase',
    label: '装满积雨云的透明行李箱',
    category: '奇幻星象',
    sublabel: '透明硬壳箱 × 蓬松晚霞云团',
    prompt:
      'a monumental transparent ribbed polycarbonate travel suitcase overflowing with billowing sunset-lit cumulus clouds, tiny glowing paper airplanes, and shimmering silver corner latches',
  },
  {
    id: 'coral-phonograph',
    label: '深海珊瑚透明留声机',
    category: '奇幻星象',
    sublabel: '贝壳琉璃大喇叭 × 发光珍珠唱针',
    prompt:
      'an oversized sculptural phonograph with a translucent iridescent sea-shell horn blooming with pastel coral branches, spinning a glowing aquamarine glass record beneath a delicate brass tonearm',
  },
  {
    id: 'meteor-skateboard',
    label: '陨石晶体悬浮长板',
    category: '奇幻星象',
    sublabel: '发光矿晶滑板面 × 磁悬浮底轮',
    prompt:
      'a sleek futuristic street longboard inlaid with glowing translucent amethyst meteorite crystals, mirrored chrome truck brackets, and four hovering magnetic light-ring wheels',
  },
  {
    id: 'paperplane-jet',
    label: '巨型透明折纸喷气机',
    category: '奇幻星象',
    sublabel: '棱角折纸机翼 × 尾端双涡喷',
    prompt:
      'a monumental crisp-creased origami paper airplane constructed from iridescent frosted glass and gleaming aluminum fold seams, fitted with twin glowing micro-jet afterburners along its tail',
  },
  {
    id: 'snowglobe-helmet',
    label: '飘雪水晶球宇航头盔',
    category: '奇幻星象',
    sublabel: '透明球形头盔 × 飞舞雪花微缩松林',
    prompt:
      'a colossal spherical glass astronaut snow-globe helmet filled with swirling iridescent snowflakes, miniature glowing pine peaks around the rim, and a machined anodized neck ring',
  },
  {
    id: 'butterfly-clock',
    label: '机械蝴蝶玻璃钟表盒',
    category: '奇幻星象',
    sublabel: '透明展翅机翼 × 精密蓝钢表芯',
    prompt:
      'a crystal-domed mechanical curio box releasing a shimmering swarm of translucent stained-glass clockwork butterflies with gleaming gold gear abdomens and delicate filigree wings',
  },
  {
    id: 'origami-crane-wing',
    label: '透明千纸鹤光翼背包',
    category: '奇幻星象',
    sublabel: '多面折纸羽翼 × 虹彩边缘折光',
    prompt:
      'an extravagant wearable sculptural backpack formed like a giant crystalline origami crane spreading sharp faceted translucent acrylic wings with glowing rainbow refraction rims and silver harness straps',
  },
  {
    id: 'submarine-bath',
    label: '微型黄色深海潜艇浴缸',
    category: '奇幻星象',
    sublabel: '复古猫脚浴缸 × 透明潜望穹顶',
    prompt:
      'a whimsical oversized retro clawfoot bathtub fused with a bright canary-yellow deep-sea submersible dome, overflowing with pearlescent soap foam, brass portholes, and a twin-blade rudder',
  },
  {
    id: 'starlight-vending',
    label: '星光瓶自动贩卖机',
    category: '奇幻星象',
    sublabel: '发光玻璃星瓶 × 霓虹取货口',
    prompt:
      'a sculptural sleek transparent vending kiosk stacked with rows of glowing glass bottles holding miniature galaxies, crescent moons, and pastel nebulae behind crisp chrome display rails',
  },

  // ================= 穿搭鞋包（保留原有 9） =================
  { id: 'tote-bag', label: '经典托特皮包', category: '穿搭鞋包', prompt: 'a colossal structured luxury leather tote bag with heavy brass clasp and stitched handles' },
  { id: 'stiletto', label: '尖头漆皮高跟鞋', category: '穿搭鞋包', prompt: 'an oversized sculptural pointed-toe stiletto heel with exposed mechanical heel struts' },
  { id: 'chunky-sneaker', label: '厚底老爹球鞋', category: '穿搭鞋包', prompt: 'a gigantic chunky futuristic sneaker with sculpted oversized mechanical outsole and tread ribs' },
  { id: 'roller-skate', label: '复古轮滑旱冰鞋', category: '穿搭鞋包', prompt: 'oversized candy-toned retro quad roller skates with giant translucent urethane wheels and chrome trucks' },
  { id: 'racing-helmet', label: '流线赛车头盔', category: '穿搭鞋包', prompt: 'a ribbed aero-sculpted silver racing helmet with tinted teal glass visor and machined side vents' },
  { id: 'giant-zipper', label: '巨型金属拉链衣领', category: '穿搭鞋包', prompt: 'a monumental oversized heavy-gauge brass zipper collar parting dramatically across the frame' },
  { id: 'ski-goggles', label: '镀膜滑雪护目镜', category: '穿搭鞋包', prompt: 'oversized iridescent green-tinted mechanical ski goggles with machined aluminum hinges' },
  { id: 'hard-suitcase', label: '硬壳登机行李箱', category: '穿搭鞋包', prompt: 'an oversized ribbed polycarbonate hardshell carry-on suitcase with reinforced corner bumpers and telescoping rods' },
  { id: 'puffer-backpack', label: '充气机能双肩包', category: '穿搭鞋包', prompt: 'a massive quilted expedition backpack packed with pressure dials, locking clasps, and coiled tubing' },

  // ================= 生活饮食（保留原有 9） =================
  { id: 'espresso-rig', label: '意式咖啡萃取手柄', category: '生活饮食', prompt: 'an unmistakable mechanical espresso portafilter and graduated glass carafe with twin pressure gauges' },
  { id: 'toaster', label: '复古双槽烤吐司机', category: '生活饮食', prompt: 'an oversized retro chrome two-slice pop-up toaster with glowing orange heating coils and precision lever dials' },
  { id: 'hair-dryer', label: '工业涡轮吹风机', category: '生活饮食', prompt: 'a colossal cylindrical turbine hair dryer with exposed copper heating coils and translucent intake fan blades' },
  { id: 'vending-board', label: '自动贩卖机悬浮板', category: '生活饮食', prompt: 'a full-sized transparent beverage vending machine turned sideways into a hovering streetboard filled with cans and push-coils' },
  { id: 'perfume-atomizer', label: '雕花玻璃香水喷雾', category: '生活饮食', prompt: 'a monumental faceted crystal perfume atomizer with pressurized brass bulb pump and luminous golden liquid reservoir' },
  { id: 'clear-umbrella', label: '透明伞骨机能雨伞', category: '生活饮食', prompt: 'an oversized crystal-clear dome umbrella with iridescent rain droplets, articulated chrome ribs, and hydraulic handle' },
  { id: 'rice-cooker', label: '胶囊智能电饭煲', category: '生活饮食', prompt: 'a sculptural futuristic pressurized rice cooker pod with glowing steam release valves, stainless latch, and glass lid' },
  { id: 'sewing-machine', label: '重型红色工业缝纫机', category: '生活饮食', prompt: 'a massive gleaming vintage-industrial mechanical sewing machine with gold flywheels, tension springs, and pleated fabric stream' },
  { id: 'ramen-pod', label: '隔热金属拉面碗舱', category: '生活饮食', prompt: 'an oversized cybernetic thermal ramen bowl reactor with spring-loaded chopsticks, broth level gauge, and rising steam vents' },

  // ================= 数码玩具（保留原有 12） =================
  { id: 'water-blaster', label: '糖果透明机械水枪', category: '数码玩具', prompt: 'a colossal transparent candy-colored acrylic mechanical water blaster with pressure chamber and hanging toy charms' },
  { id: 'yoyo', label: '巨型双轮金属溜溜球', category: '数码玩具', prompt: 'a gigantic anodized-metal bearing yo-yo whipping forward on a taut glowing crimson string' },
  { id: 'vinyl-turntable', label: '巨型黑胶唱机台', category: '数码玩具', prompt: 'an unmistakable colossal DJ vinyl turntable rig with mirrored platter, counterweighted tonearm, and glowing fader console' },
  { id: 'slr-camera', label: '复古胶片单反相机', category: '数码玩具', prompt: 'a colossal 35mm SLR film camera with gigantic multi-coated glass lens, exposed brass aperture blades, and whipping iridescent film strips' },
  { id: 'handheld-console', label: '透明复古掌机终端', category: '数码玩具', prompt: 'a giant translucent retro handheld game console with glossy coral D-pad, gold circuit board layers, and spinning mini-cassette bay' },
  { id: 'gachapon', label: '巨型透明扭蛋胶囊机', category: '数码玩具', prompt: 'a colossal clear-globe gachapon capsule dispenser overflowing with gleaming chrome spheres and a heavy crank dial' },
  { id: 'mech-keyboard', label: '悬浮机械键盘阵列', category: '数码玩具', prompt: 'an unmistakable colossal transparent mechanical keyboard rig with candy-colored keycaps, chrome switch springs, and mini retro CRT' },
  { id: 'over-ear-hp', label: '倒U头梁巨型耳机', category: '数码玩具', prompt: 'an unmistakable colossal pair of over-ear studio headphones with complete padded headband arch, plush ear cushions, and glowing copper voice coils' },
  { id: 'electric-guitar', label: '透明合成器电吉他', category: '数码玩具', prompt: 'a giant hollow transparent acrylic electric guitar synthesizer revealing gleaming copper pickups, brass tuning pegs, and coiled patch cables' },
  { id: 'typewriter', label: '机械连杆打字机', category: '数码玩具', prompt: 'an oversized exposed-linkage mechanical typewriter with fanned chrome typebars, glass roller platen, and vivid round keycaps' },
  { id: 'quad-drone', label: '潮流四旋翼无人机', category: '数码玩具', prompt: 'a sleek oversized designer quadcopter drone with shrouded matte-cyan rotors, gimbal glass eye, and braided telemetry cables' },
  { id: 'chainsaw', label: '高定镶珠电锯装置', category: '数码玩具', prompt: 'an extravagant sculptural industrial chainsaw inlaid with chrome rivets, glossy lacquer casing, and pearl-beaded handle guard' },

  // ================= 先锋装置（保留原有 6） =================
  { id: 'cranial-halo', label: '脑机接口金属头箍', category: '先锋装置', prompt: 'an intricate CNC-machined matte brushed-aluminum cranial interface halo studded with hex bolts and stainless pipe sockets' },
  { id: 'stitched-mask', label: '粗缝线金属半面具', category: '先锋装置', prompt: 'a sculpted curved brushed-aluminum ergonomic half-mask laced tightly with bold contrast leather and rubber industrial stitches' },
  { id: 'piston-collar', label: '碳纤维涡轮高领护颈', category: '先锋装置', prompt: 'a sculpted futuristic racing jacket with a stiff matte woven carbon-fiber flaring high collar and riveted liquid-silver shoulders' },
  { id: 'glass-terrarium', label: '玻璃生态罩机械底座', category: '先锋装置', prompt: 'a crystal bell-jar terrarium housing a vivid blooming rose and miniature handbag mounted on a blooming six-legged chrome mechanical pedestal' },
  { id: 'mech-gauntlet', label: '重型关节机械巨拳', category: '先锋装置', prompt: 'a colossal articulated matte gunmetal-steel mechanical gauntlet arm with machined knuckle plates, hydraulic pistons, and vivid power cables' },
  { id: 'piston-crown', label: '悬浮引擎活塞环阵', category: '先锋装置', prompt: 'a hovering circular ring of mirror-chrome V12 engine pistons and connecting rods rotating cleanly like a mechanical halo' },
];

export const MUTATIONS: VocabItem[] = [
  // 原有 6 种工业改法
  {
    id: 'cutaway-v8',
    label: '外壳剖切植入 V8 引擎',
    sublabel: '硬核金属缸体嵌入日常外壳',
    category: '机械硬核',
    compatibleFamilies: ['industrial', 'cinematic'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'cleanly cut away in the center and grafted with a gleaming CNC-machined silver aluminum V8 mechanical engine block, twin hydraulic exhaust ports with glowing cyan rings, brass bolts, and brushed intake vents',
  },
  {
    id: 'transparent-xray',
    label: '透明亚克力 X 光透视',
    sublabel: '外壳透明＋铜线圈弹簧毕露',
    category: '机械硬核',
    compatibleFamilies: ['industrial', 'playful', 'cinematic'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'rebuilt with crystal-clear and tinted translucent acrylic shells revealing densely layered copper coils, chrome hydraulic coil springs, analog brass pressure dials, and glowing translucent fluid conduits while keeping its iconic silhouette unmistakable',
  },
  {
    id: 'puffer-clash',
    label: '巨型充气羽绒 × 重金属义肢',
    sublabel: '极致软糯体量对撞冷硬钢铁',
    category: '材质反差',
    compatibleFamilies: ['industrial', 'playful'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'paired with an ultra-inflated oversized quilted puffer silhouette that clashes dramatically against heavy cold-milled CNC steel joints, recessed hex bolts, and articulated mechanical fingers',
  },
  {
    id: 'primary-cables',
    label: '三原色高压线缆穿框阵列',
    sublabel: '红黄蓝绿粗软管直冲画框外',
    category: '机械硬核',
    compatibleFamilies: ['industrial', 'cinematic', 'playful'],
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'wired with thick glossy primary-colored rubber industrial conduits (signal yellow, emerald green, cobalt blue, crimson red) clamped via stainless connectors and arcing cleanly off the edges of the frame',
  },
  {
    id: 'robotic-crane',
    label: '多关节机械臂悬吊组装',
    sublabel: '未来奢侈品实验室悬空陈列',
    category: '机械硬核',
    compatibleFamilies: ['industrial', 'cinematic'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'suspended mid-air by sleek articulated brushed-aluminum robotic assembly claws with thin primary-colored calibration wires, anodized metal inspection tags, and recessed miniature gauges',
  },
  {
    id: 'candy-charms',
    label: '糖果半透明塑料 × 挂饰链',
    sublabel: '高饱和果冻折光＋微缩玩具挂坠',
    category: '潮玩材质',
    compatibleFamilies: ['industrial', 'playful', 'craft'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'molded in glossy candy-tinted translucent plastic with glass-like refraction rims, iridescent chrome accents, and a gleaming gold rail strung with dense colorful miniature translucent toy charms and keys',
  },

  // 新增 6 种跨界奇观改法
  {
    id: 'mini-eco-dome',
    label: '内嵌微缩生态造景舱',
    sublabel: '绿苔小花＋发光萤火微景观',
    category: '奇幻治愈',
    compatibleFamilies: ['craft', 'playful', 'cinematic'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'hollowed into a crystal-clear miniature terrarium chamber filled with lush emerald moss, tiny blooming wildflowers, drifting golden fireflies, and miniature brass watering pipes while preserving its unmistakable outline',
  },
  {
    id: 'plush-cloud-wrap',
    label: '蓬松毛绒云朵 × 粗缝线包裹',
    sublabel: '治愈绒毛＋充气软糖边角',
    category: '材质反差',
    compatibleFamilies: ['playful', 'craft'],
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'reimagined with irresistibly plush puffed mohair-fleece upholstery, oversized glossy inflatable cushions, thick contrast hand-stitched seams, and cute enameled charm pins',
  },
  {
    id: 'prism-liquid-glass',
    label: '液态琉璃 × 全息彩虹折光',
    sublabel: '水波纹透明外壳＋星芒色散',
    category: '潮玩材质',
    compatibleFamilies: ['playful', 'cinematic', 'industrial'],
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'sculpted from flowing iridescent blown glass and holographic liquid-chrome ribbons that bend pastel rainbow caustics and crisp star glints across every curve',
  },
  {
    id: 'clockwork-brass',
    label: '蒸汽黄铜发条 × 暖光表芯',
    sublabel: '复古齿轮发条＋琥珀真空管',
    category: '奇幻治愈',
    compatibleFamilies: ['craft', 'cinematic'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'crafted with intricate antique brass clockwork gears, gleaming copper pressure coils, warm glowing Edison vacuum tubes, and finely engraved enamel measurement dials',
  },
  {
    id: 'cosmic-orbit',
    label: '悬浮星环 × 发光微缩行星',
    sublabel: '失重光轨＋漂浮星尘粒子',
    category: '奇幻治愈',
    compatibleFamilies: ['cinematic', 'playful', 'craft'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'encircled by delicate tilted luminous planetary rings, tiny floating translucent crystal moons, drifting stardust sparkles, and subtle anti-gravity glow halos',
  },
  {
    id: 'neon-sticker-bomb',
    label: '潮酷贴纸涂鸦 × 霓虹灯管镶边',
    sublabel: '街头徽章贴纸＋发光导光条',
    category: '潮玩材质',
    compatibleFamilies: ['playful', 'cinematic', 'industrial'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'customized with layered graphic designer badges, playful enamel pins, bold edge-lit neon tubing, and glossy clear-coat protective shells bursting with street-culture personality',
  },
];

export const CAMERAS: VocabItem[] = [
  {
    id: 'lens-punch',
    label: '暴力怼镜（前景占 60%）',
    sublabel: '巨型主体直刺镜头，强烈纵深',
    scope: 'full',
    madness: ['high-contrast', 'absurd'],
    prompt:
      'Extreme plunging fisheye composition with the colossal foreground centerpiece lunging dramatically straight into the camera lens, filling 60 percent of the frame while the figure recedes sharply behind in exaggerated foreshortening',
  },
  {
    id: 'worm-sole',
    label: '贴地虫眼极低仰拍',
    sublabel: '从地面仰望巨物压迫感',
    scope: 'full',
    madness: ['high-contrast', 'absurd'],
    prompt:
      'Extreme ground-level worm-eye fisheye view looking steeply upward from the floor, making the oversized foreground prop and towering silhouette swell dramatically overhead',
  },
  {
    id: 'dutch-plunge',
    label: '高空大斜角失重俯冲',
    sublabel: '对角线动态失重运镜',
    scope: 'full',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Steep high-angle Dutch-tilt fisheye plunge capturing weightless diagonal motion, flowing layered outerwear and dynamic accessories trailing cleanly across the frame',
  },
  {
    id: 'neck-macro',
    label: '侧颈 / 半脸材质大特写',
    sublabel: '裁切构图·杂志封面级氛围',
    scope: 'closeup',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Intimate editorial side-back macro portrait cropped tightly from ear and jawline to structured shoulders, spotlighting tactile material contrast up close',
  },
  {
    id: 'axial-portrait',
    label: '正中轴对称仪式感肖像',
    sublabel: '居中对称·强烈视觉图腾',
    scope: 'closeup',
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'Perfectly symmetrical front-facing chest-up editorial portrait centered cleanly in frame with dramatic sculptural framing extending boldly toward the borders',
  },
  {
    id: 'micro-climb',
    label: '巨物冲浪 / 微缩维修工',
    sublabel: '人物缩尺 1/5 攀爬或冲浪',
    scope: 'full',
    madness: ['absurd', 'high-contrast'],
    prompt:
      'Wide sculptural composition where tiny stylized figures at 1:5 scale dynamically surf atop, dangle from, or playfully tend the monumental oversized centerpiece',
  },
  {
    id: 'still-relic',
    label: '纯物件概念展台（无人）',
    sublabel: '100% 聚焦物件创意本身',
    scope: 'still',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Ultra-crisp unpeopled sculptural product-art showcase centered dramatically in mid-air with zero human figures, floating cleanly above a crisp directional cast shadow',
  },
  // 新增 4 种镜头视角
  {
    id: 'isometric-toybox',
    label: '45° 上帝微缩盒景视角',
    sublabel: '等轴测箱庭·一眼看清全部细节',
    scope: 'still',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Crisp 45-degree isometric miniature showcase view floating cleanly in center frame, presenting every layered cross-section, tiny compartment, and glowing detail with diorama precision',
  },
  {
    id: 'window-display',
    label: '潮店橱窗级正面展陈',
    sublabel: '艺术展柜·精致主视觉海报',
    scope: 'still',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Curated flagship boutique window-display composition centered with sculptural poise, balanced negative space, and museum-grade directional spotlighting',
  },
  {
    id: 'street-snap-wide',
    label: '超广角街头动态抓拍',
    sublabel: '24mm 贴身跟拍·松弛大片感',
    scope: 'full',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Dynamic 24mm wide-angle candid street-fashion tracking shot capturing lively forward stride, natural candid attitude, and monumental prop scale',
  },
  {
    id: 'cinematic-pan',
    label: '电影感中景横构图',
    sublabel: '故事氛围拉满·电影剧照感',
    scope: 'full',
    madness: ['editorial', 'high-contrast'],
    prompt:
      'Evocative cinematic medium-wide framing with rich foreground-to-background depth, dramatic rim illumination, and poetic storytelling stillness',
  },
];

export const POSES: VocabItem[] = [
  {
    id: 'bubblegum-aim',
    label: '吹粉泡泡糖 · 酷飒举物',
    compatibleScopes: ['full', 'closeup'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'a playful young avant-garde stylist blowing a translucent pink bubblegum bubble, cropped casually with chunky turquoise rings and effortless attitude',
  },
  {
    id: 'gloved-rock',
    label: '黄色战术手套 · 摇滚手势探眼',
    compatibleScopes: ['full', 'closeup'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'a sharp pale-blonde bob-haired model with cool piercing eyes peering over the centerpiece, one oversized matte-yellow tactical gloved hand flashing a playful rock gesture',
  },
  {
    id: 'aloof-bob',
    label: '冷感黑短发 · 疏离凝视',
    compatibleScopes: ['closeup', 'full'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'a cool young East Asian fashion muse with a razor-sharp chin-length black bob, serene aloof gaze, delicate warm peach cheek blush, and subtle glossy coral lips',
  },
  {
    id: 'tangerine-gaze',
    label: '橘色短发 · 单眼清澈凝视',
    compatibleScopes: ['closeup'],
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'a stylized young anime muse with vivid tangerine-orange short hair and one large expressive clear dark eye peeking past the centerpiece, dressed in a crisp cream high collar',
  },
  {
    id: 'silver-undercut',
    label: '深棕蓬松短发 · 胶囊耳钉侧颜',
    compatibleScopes: ['closeup'],
    madness: ['editorial'],
    prompt:
      'a stylish young muse with fluffy tousled matte dark-brown short hair (no glossy white shine ring), smooth porcelain skin with subtle blush on ear and jawline, and a tiny brushed-silver capsule earring',
  },
  {
    id: 'zipper-peek',
    label: '拉开巨型拉链 · 俏皮斜睨',
    compatibleScopes: ['closeup', 'full'],
    madness: ['absurd', 'high-contrast'],
    prompt:
      'an edgy spiky-haired character pulling down a colossal heavy brass zipper with one hand, peering out with a mischievous side-eye and metallic piercing accents',
  },
  {
    id: 'airborne-leap',
    label: '凌空跃起 · 张扬狂笑',
    compatibleScopes: ['full'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'a daring street-fashion jumper leaping weightlessly mid-air in oversized layered techwear and fluttering accessories, flashing a fearless grin',
  },
  {
    id: 'cable-levitate',
    label: '被漂浮光带托起 · 失重悬空',
    compatibleScopes: ['full'],
    madness: ['absurd'],
    prompt:
      'an avant-garde model suspended effortlessly in mid-air amidst a radiating halo of billowing oversized outerwear and floating trails',
  },
  {
    id: 'mini-mechanics',
    label: '微缩机师小队 · 攀爬检修',
    compatibleScopes: ['full'],
    madness: ['absurd', 'high-contrast'],
    prompt:
      'two tiny stylized toy-proportioned explorers in vibrant jumpsuits climbing and playfully tuning the gigantic centerpiece',
  },
  {
    id: 'no-human',
    label: '无人物 · 纯静物雕塑',
    compatibleScopes: ['still'],
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'no human subject—pure sculptural concept-relic presentation emphasizing unmistakable silhouette, material craft, and clean composition',
  },
  // 新增 4 种生动姿态
  {
    id: 'backpack-turnback',
    label: '背着巨型装备 · 潇洒回眸一笑',
    compatibleScopes: ['full', 'closeup'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'a stylish young urban explorer with fluffy matte tousled hair wearing an oversized cream utility jacket, glancing back over one shoulder with a relaxed confident smile while carrying the colossal pack',
  },
  {
    id: 'perched-chill',
    label: '戴耳机慵懒坐在巨物顶上',
    compatibleScopes: ['full'],
    madness: ['editorial', 'high-contrast', 'absurd'],
    prompt:
      'a relaxed anime character wearing chunky over-ear headphones and loose street sneakers sitting casually perched atop the colossal centerpiece, kicking one foot with a chill daydreaming smile',
  },
  {
    id: 'lantern-hold',
    label: '单手提举光源 · 好奇凑近端详',
    compatibleScopes: ['full', 'closeup'],
    madness: ['editorial', 'high-contrast'],
    prompt:
      'an expressive young protagonist leaning in playfully with sparkling eyes to inspect the glowing details up close, hands framing the oversized piece with warm curiosity',
  },
  {
    id: 'rider-dash',
    label: '跨骑巨物冲刺 · 围巾迎风飞扬',
    compatibleScopes: ['full'],
    madness: ['high-contrast', 'absurd'],
    prompt:
      'an energetic stylized rider leaning forward dynamically while piloting the giant contraption at speed, oversized scarf and coat hems whipping dramatically behind in the wind',
  },
];

export const PALETTES: VocabItem[] = [
  {
    id: 'amg-silver-teal',
    label: '液态镜铬 × 碳纤维 × 青绿',
    compatibleFamilies: ['industrial', 'cinematic'],
    swatches: ['#D7DCE2', '#20242B', '#00C4B4', '#F6F6F4'],
    prompt:
      'Color palette anchored in liquid mirror chrome silver, matte woven carbon-fiber charcoal, and razor-sharp cyan-teal accents',
  },
  {
    id: 'loewe-primary',
    label: 'CNC 灰铝 × 三原色高亮点缀',
    compatibleFamilies: ['industrial', 'playful'],
    swatches: ['#8E96A4', '#F7C91E', '#1F5EFF', '#E63946'],
    prompt:
      'Color palette contrasting cold satin-brushed anodized aluminum gray with bold saturated signal yellow, cobalt blue, emerald green, and crimson red accents',
  },
  {
    id: 'hermes-caramel',
    label: '焦糖荔枝皮 × 银铝 × 黄铜',
    compatibleFamilies: ['industrial', 'craft'],
    swatches: ['#C86D2D', '#C5CBD3', '#E3B23C', '#5EA8E6'],
    prompt:
      'Color palette pairing warm caramel leather and sky-blue accents with gleaming silver-milled aluminum, brushed brass bolts, and glowing cyan rings',
  },
  {
    id: 'miumiu-candy',
    label: '果冻粉透明 × 钴蓝 × 芥末黄',
    compatibleFamilies: ['industrial', 'playful'],
    swatches: ['#FF7DB8', '#2C6BFF', '#D9A726', '#95A7C2'],
    prompt:
      'Color palette combining translucent candy-pink acrylic, cobalt-blue molded casings, glossy slate-blue satin, crimson pop, and mustard accents',
  },
  {
    id: 'gucci-crimson',
    label: '樱桃红烤漆 × 墨绿织带 × 暗金',
    compatibleFamilies: ['industrial', 'cinematic', 'craft'],
    swatches: ['#D62828', '#157A4C', '#D4A017', '#2B303A'],
    prompt:
      'Color palette blending glossy cherry-crimson lacquer, deep emerald racing stripes, dark metallic slate, and gleaming burnished gold hardware',
  },
  {
    id: 'ova-ice-orange',
    label: '冰蓝透明 × 电光橙 × 薄荷青',
    compatibleFamilies: ['industrial', 'playful', 'cinematic'],
    swatches: ['#7CD4FF', '#FF6B2B', '#4AE0B5', '#E8ECF2'],
    prompt:
      'Color palette featuring crystal ice-blue transparent acrylic, vivid electric orange conduits, glowing mint-green displays, and polished chrome springs',
  },
  // 新增 6 种高辨识度色盘
  {
    id: 'matcha-peach',
    label: '奶油抹茶 × 蜜桃粉 × 燕麦米白',
    compatibleFamilies: ['playful', 'craft'],
    swatches: ['#88C999', '#FFB5A7', '#FFF1E6', '#F4A261'],
    prompt:
      'Color palette harmonized in soft creamy matcha green, warm peach blush, oat-milk ivory, and honey-apricot highlights',
  },
  {
    id: 'cyber-emerald-magenta',
    label: '午夜翡翠绿 × 霓虹洋红 × 琥珀金',
    compatibleFamilies: ['cinematic', 'playful'],
    swatches: ['#0D3B46', '#00E5C4', '#FF2E93', '#FFB703'],
    prompt:
      'Color palette steeped in deep midnight teal, electric emerald neon, vivid magenta reflections, and warm sodium-amber rim glows',
  },
  {
    id: 'holo-pearl-lime',
    label: '全息珍珠白 × 酸性荧光绿 × 电光紫',
    compatibleFamilies: ['playful', 'industrial'],
    swatches: ['#F0F4FF', '#C4F500', '#7B61FF', '#00D9FF'],
    prompt:
      'Color palette bursting with holographic pearl white, electric acid-lime highlights, ultraviolet iridescence, and crystal cyan prism flares',
  },
  {
    id: 'ukiyo-vermilion',
    label: '矿物朱砂红 × 普鲁士靛青 × 金箔黄',
    compatibleFamilies: ['craft', 'cinematic'],
    swatches: ['#D93829', '#1D3557', '#E9C46A', '#F4EDE1'],
    prompt:
      'Color palette inspired by classic mineral pigments: bold vermilion red, deep Prussian indigo, warm gilded ochre, and archival ivory',
  },
  {
    id: 'terracotta-sage',
    label: '暖陶土橘 × 鼠尾草绿 × 奶油黄',
    compatibleFamilies: ['craft', 'playful'],
    swatches: ['#D96B43', '#84A98C', '#F6D55C', '#FAF3E0'],
    prompt:
      'Color palette built on tactile sun-baked terracotta orange, muted sage green, buttercream yellow, and cozy warm linen tones',
  },
  {
    id: 'obsidian-gold',
    label: '曜石哑光黑 × 锻造金 × 冰川紫蓝',
    compatibleFamilies: ['cinematic', 'industrial'],
    swatches: ['#181A20', '#E0B15A', '#7A8CFF', '#E4E7F0'],
    prompt:
      'Color palette pairing velvet obsidian black and forged antique gold with crisp glacier periwinkle-blue glowing accents',
  },
];

export const VOCAB_MAP: Record<SlotKey, VocabItem[]> = {
  engine: ENGINES,
  prop: PROPS,
  mutation: MUTATIONS,
  camera: CAMERAS,
  pose: POSES,
  palette: PALETTES,
};

export function findItem(key: SlotKey, id: string): VocabItem {
  const list = VOCAB_MAP[key];
  return list.find((x) => x.id === id) || list[0];
}

export function getCompatiblePoses(cameraId: string): VocabItem[] {
  const cam = findItem('camera', cameraId);
  const scope = cam.scope || 'full';
  const matched = POSES.filter((p) => !p.compatibleScopes || p.compatibleScopes.includes(scope));
  return matched.length ? matched : POSES;
}

function getFamilyPreferred(items: VocabItem[], family?: StyleFamily): VocabItem[] {
  if (!family) return items;
  const matched = items.filter((item) => !item.compatibleFamilies || item.compatibleFamilies.includes(family));
  return matched.length ? matched : items;
}

export function pickWeighted(items: VocabItem[], madness: MadnessLevel, avoidIds?: string | Set<string>): VocabItem {
  const avoidSet =
    typeof avoidIds === 'string' ? new Set([avoidIds]) : avoidIds ? avoidIds : new Set<string>();
  const weighted: VocabItem[] = [];
  for (const item of items) {
    const boost = item.madness && item.madness.includes(madness) ? 3 : 1;
    for (let i = 0; i < boost; i++) weighted.push(item);
  }
  const pool = avoidSet.size && items.length > avoidSet.size ? weighted.filter((x) => !avoidSet.has(x.id)) : weighted;
  const arr = pool.length ? pool : items;
  return arr[Math.floor(Math.random() * arr.length)];
}

export function rollSelection(
  current: SlotSelection,
  locks: Record<SlotKey, boolean>,
  madness: MadnessLevel = current.madness,
  forcedEngineId?: string
): SlotSelection {
  const next: SlotSelection = { ...current, madness };

  if (forcedEngineId) {
    next.engine = forcedEngineId;
  } else if (!locks.engine) {
    next.engine = pickWeighted(ENGINES, madness, current.engine).id;
  }

  const engineObj = findItem('engine', next.engine);
  const family = engineObj.styleFamily;

  if (!locks.prop && !current.customProp.trim()) {
    next.prop = pickWeighted(PROPS, madness, current.prop).id;
  }
  if (!locks.mutation) {
    const mutPool = getFamilyPreferred(MUTATIONS, family);
    next.mutation = pickWeighted(mutPool, madness, current.mutation).id;
  }
  if (!locks.camera) {
    next.camera = pickWeighted(CAMERAS, madness, current.camera).id;
  }

  const compatPoses = getCompatiblePoses(next.camera);
  const currentPoseOk = compatPoses.some((p) => p.id === next.pose);
  if (!locks.pose || !currentPoseOk) {
    next.pose = pickWeighted(compatPoses, madness, current.pose).id;
  }

  if (!locks.palette) {
    const palPool = getFamilyPreferred(PALETTES, family);
    next.palette = pickWeighted(palPool, madness, current.palette).id;
  }

  // Smart extra guard: if camera is still-relic, prefer non-puffer mutations
  if (
    (next.camera === 'still-relic' || next.camera === 'isometric-toybox' || next.camera === 'window-display') &&
    next.mutation === 'puffer-clash' &&
    !locks.mutation
  ) {
    next.mutation = pickWeighted(
      MUTATIONS.filter((m) => m.id !== 'puffer-clash'),
      madness
    ).id;
  }

  return next;
}

export function composePrompt(sel: SlotSelection): {
  titleZh: string;
  engineLabel: string;
  engineAccent?: string;
  propLabel: string;
  prompt: string;
  tags: string[];
} {
  const engine = findItem('engine', sel.engine);
  const prop = findItem('prop', sel.prop);
  const mutation = findItem('mutation', sel.mutation);
  const camera = findItem('camera', sel.camera);
  const pose = findItem('pose', sel.pose);
  const palette = findItem('palette', sel.palette);

  const custom = sel.customProp.trim();
  const propZh = custom || prop.label;
  const propEn = custom
    ? `an unmistakable, colossal sculptural reinterpretation of "${custom}" preserving its instantly recognizable everyday silhouette`
    : prop.prompt;

  const isStill = camera.scope === 'still' || pose.id === 'no-human';

  const subjectLine = isStill
    ? `${camera.prompt}, showcasing ${propEn}, ${mutation.prompt}. ${pose.prompt}.`
    : `${camera.prompt}, featuring ${pose.prompt}, dynamically interacting with ${propEn}, ${mutation.prompt}.`;

  const madnessBoost =
    sel.madness === 'absurd'
      ? 'Bold avant-garde surreal scale contrast and daring imaginative tension.'
      : sel.madness === 'editorial'
        ? 'Refined museum-grade campaign restraint and razor-clean composition.'
        : 'High-impact kinetic energy and striking tactile material contrast.';

  const guardSuffix = engine.backdropPrompt || WHITE_STUDIO_GUARD;

  const prompt = `${subjectLine} ${palette.prompt}. ${engine.prompt}. ${madnessBoost} ${guardSuffix} --ar ${sel.aspect} --niji 8`;

  const titleZh = `${propZh} × ${engine.label}`;
  const tags = [engine.label, propZh, mutation.label.split(' ')[0], camera.label.split('（')[0]];

  return {
    titleZh,
    engineLabel: engine.label,
    engineAccent: engine.accent,
    propLabel: propZh,
    prompt,
    tags,
  };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 真正的多风格互斥抽卡：
 * - same-prop（同物撞多风）：保持当前物件（含自定义物件），强制分配 N 种互不重复的视觉引擎，并自动搭配契合改法/色盘；
 * - full-random（多盲盒全随机）：强制分配 N 种互不重复的视觉引擎 × N 个互不重复的脑洞物件（尊重已锁定词槽）。
 */
export function rollMultiStyleBatch(
  base: SlotSelection,
  locks: Record<SlotKey, boolean>,
  mode: BlindBoxMode = 'same-prop',
  count = 6
): PromptCardData[] {
  const targetCount = Math.min(count, ENGINES.length);
  const pickedEngines = shuffle(ENGINES).slice(0, targetCount);

  // If engine is explicitly locked ONLY in full-random, still give diverse styles unless user locked engine intentionally;
  // in same-prop mode the whole goal is multi-style comparison so always spread distinct engines!
  const effectiveLocks: Record<SlotKey, boolean> =
    mode === 'same-prop'
      ? { ...locks, engine: false, prop: true }
      : { ...locks, engine: false };

  const usedProps = new Set<string>();
  const usedMutations = new Set<string>();
  const usedCameras = new Set<string>();
  const usedPalettes = new Set<string>();
  const out: PromptCardData[] = [];

  for (let idx = 0; idx < pickedEngines.length; idx++) {
    const eng = pickedEngines[idx];
    const next: SlotSelection = { ...base, engine: eng.id };
    const family = eng.styleFamily;

    if (mode === 'full-random' && !effectiveLocks.prop && !base.customProp.trim()) {
      const p = pickWeighted(PROPS, base.madness, usedProps);
      next.prop = p.id;
      usedProps.add(p.id);
    }

    if (!effectiveLocks.mutation) {
      const famMuts = getFamilyPreferred(MUTATIONS, family);
      const m = pickWeighted(famMuts, base.madness, usedMutations);
      next.mutation = m.id;
      usedMutations.add(m.id);
    }

    if (!effectiveLocks.camera) {
      const c = pickWeighted(CAMERAS, base.madness, usedCameras);
      next.camera = c.id;
      usedCameras.add(c.id);
    }

    const compatPoses = getCompatiblePoses(next.camera);
    const currentPoseOk = compatPoses.some((p) => p.id === next.pose);
    if (!effectiveLocks.pose || !currentPoseOk) {
      next.pose = pickWeighted(compatPoses, base.madness).id;
    }

    if (!effectiveLocks.palette) {
      const famPals = getFamilyPreferred(PALETTES, family);
      const pal = pickWeighted(famPals, base.madness, usedPalettes);
      next.palette = pal.id;
      usedPalettes.add(pal.id);
    }

    if (
      (next.camera === 'still-relic' || next.camera === 'isometric-toybox' || next.camera === 'window-display') &&
      next.mutation === 'puffer-clash' &&
      !effectiveLocks.mutation
    ) {
      next.mutation = pickWeighted(
        MUTATIONS.filter((m) => m.id !== 'puffer-clash'),
        base.madness
      ).id;
    }

    const built = composePrompt(next);
    out.push({
      id: `blind-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      titleZh: built.titleZh,
      engineLabel: built.engineLabel,
      engineAccent: built.engineAccent,
      propLabel: built.propLabel,
      prompt: built.prompt,
      selection: next,
      tags: built.tags,
    });
  }

  return out;
}

export function rerollCardEngine(
  card: PromptCardData,
  excludeEngineIds: Set<string>,
  locks: Record<SlotKey, boolean>
): PromptCardData {
  const candidates = ENGINES.filter((e) => !excludeEngineIds.has(e.id));
  const pool = candidates.length ? candidates : ENGINES.filter((e) => e.id !== card.selection.engine);
  const picked = pool[Math.floor(Math.random() * pool.length)] || ENGINES[0];

  const nextSel: SlotSelection = { ...card.selection, engine: picked.id };
  const family = picked.styleFamily;
  if (!locks.mutation) {
    nextSel.mutation = pickWeighted(getFamilyPreferred(MUTATIONS, family), nextSel.madness, card.selection.mutation).id;
  }
  if (!locks.palette) {
    nextSel.palette = pickWeighted(getFamilyPreferred(PALETTES, family), nextSel.madness, card.selection.palette).id;
  }

  const built = composePrompt(nextSel);
  return {
    ...card,
    titleZh: built.titleZh,
    engineLabel: built.engineLabel,
    engineAccent: built.engineAccent,
    propLabel: built.propLabel,
    prompt: built.prompt,
    selection: nextSel,
    tags: built.tags,
  };
}

// 兼容旧引用别名
export function rollBatch(
  base: SlotSelection,
  locks: Record<SlotKey, boolean>,
  count = 6
): PromptCardData[] {
  return rollMultiStyleBatch(base, locks, 'same-prop', count);
}
