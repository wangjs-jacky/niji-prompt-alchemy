import { PAIRS } from './pairs';
import { CATPACKS } from './catpacks';
import { composePrompt, SlotSelection } from './vocab';

export interface GalleryItem {
  id: string;
  batchId: string;
  batchLabel: string;
  multiGroupId?: string;
  multiGroupLabel?: string;
  engineLabel?: string;
  titleZh: string;
  imageUrl: string;
  originalUrl?: string;
  prompt: string;
  selection: SlotSelection;
  tags: string[];
  source: 'sample' | 'generated';
  createdAt: number;
}

export interface UnboxBatch {
  id: string;
  label: string;
  titleZh: string;
  prompt: string;
  selection: SlotSelection;
  images: GalleryItem[];
  source: 'sample' | 'generated';
  kind?: 'single-style' | 'multi-style';
  createdAt: number;
}

const P_NECK =
  'Editorial side-back close-up portrait of a stylish young East Asian man with fluffy tousled matte dark-brown short hair (clean undercut nape, no glossy white hair highlight ring), pale smooth porcelain skin with subtle peach blush on ear and jawline, wearing a tiny brushed-silver capsule earring. He wears a sculpted futuristic racing jacket with a stiff matte woven carbon-fiber flaring high collar over a vivid cyan-teal geometric technical inner collar, and glossy liquid-silver metallic quilted shoulders with recessed black rivets. Modern Korean manhwa semi-painterly illustration fused with razor-sharp cold industrial concept art, minimal fine tinted lines, stark contrast between soft airbrushed skin and brushed aluminum/carbon fiber, crisp cool rim lighting, stark nearly-white seamless studio background, not 3D CGI, not photography, no text, no logo, no watermark --ar 3:4 --niji 8';

const P_BAG =
  'High-impact frontal close-up fashion illustration of a stylized young person with sharp pale-blonde bob hair and cool piercing eyes peering over a massive structured caramel pebble-grain leather tote bag held up by one oversized matte-yellow tactical gloved hand flashing a playful rock gesture. The lower center of the luxury leather bag is cleanly cut away and grafted with a gleaming CNC-machined silver aluminum V8 mechanical engine block, twin hydraulic exhaust ports with cyan-green glowing rings, brass bolts, and brushed metal vents. Behind the bag, an oversized puffed sky-blue quilted down sleeve and teal scarf frame the composition. Modern Korean manhwa semi-painterly rendering fused with hyper-detailed industrial mechanical design, sharp tonal contrast, crisp directional cast shadows, stark off-white seamless studio backdrop, not 3D rendering, no text, no logo, no watermark --ar 3:4 --niji 8';

const P_BLASTER =
  'Dynamic cropped fashion illustration from nose down of a playful young stylist blowing a translucent pink bubblegum bubble, wearing a voluminous glossy slate-blue satin bomber jacket over a crisp red polo collar and mustard pleated skirt, casually aiming a colossal transparent candy-pink acrylic and cobalt-blue molded mechanical water blaster straight toward the lower-left camera lens. Hanging along a gold metal rail under the barrel is a dense cluster of colorful miniature translucent toy charms and keys; crisp glass-like pink refraction rim on the nozzle. Modern Korean manhwa airbrush editorial illustration, soft painterly skin on the hand with chunky turquoise rings, crisp specular highlights on glossy plastic and satin folds, stark nearly-white seamless studio backdrop, not 3D CGI, no text, no logo, no watermark --ar 3:4 --niji 8';

const P_SOLE =
  'Extreme ground-level worm-eye fisheye illustration looking straight up as a stylish young creator leaps mid-air, one colossal oversized chunky sneaker sole lunging violently toward the bottom-right lens and filling half the frame. The sculpted dark metallic-slate and crimson-and-emerald sole reveals embedded gleaming brass hex bolts, glowing ice-blue recessed thruster vents, and transparent rubber tread ribs; the character oversized layered techwear jacket, fluttering bag, and relaxed daring grin recede sharply upward into the distance. Modern Korean manhwa semi-painterly rendering blended with high-voltage 90s OVA kinetic energy, crisp colored-ink edges, sharp metallic reflections, clean directional shadow on a stark pure off-white studio void, not 3D rendering, no text, no logo, no watermark --ar 3:4 --niji 8';

const P_CLAW =
  'Ultra-crisp industrial concept illustration of an iconic everyday object—a classic matte-black mechanical espresso portafilter and glass carafe—reimagined as a high-fashion cybernetic relic suspended mid-air by sleek articulated brushed-aluminum robotic assembly claws. Thin primary-colored calibration wires (signal yellow, cyan, crimson) and anodized metal tags clip neatly onto its dark iridescent metallic casing, with miniature glowing amber pressure gauges embedded inside. High-precision 2D editorial airbrush and semi-painterly industrial illustration, razor-sharp brushed steel highlights and soft cool reflections, floating against a stark nearly-white seamless studio backdrop, not 3D CGI rendering, not photography, no text, no watermark --ar 3:4 --niji 8';

const P_MASK =
  'Front-facing studio portrait illustration of a stylized young anime character with vivid tangerine-orange short hair, one large expressive clear dark eye peeking out while the left half of the face is wrapped in a sculpted curved brushed-aluminum ergonomic half-mask laced together with vivid cobalt-blue and burnt-orange heavy industrial stitches and small machined side vents. Clean cream-white structured high collar. Modern Korean manhwa smooth airbrush skin contrasted sharply against cold satin-finish CNC sheet metal and crisp cast shadows across the cheek, stark nearly-white seamless studio background, polished 2D editorial illustration, not 3D CGI, no text, no logo, no watermark --ar 3:4 --niji 8';

const BASE_TIME = 1796740000000;

function makeSamples(
  batchId: string,
  batchLabel: string,
  titleZh: string,
  prefix: string,
  prompt: string,
  selection: SlotSelection,
  tags: string[],
  offset: number,
  count = 4
): GalleryItem[] {
  return ['01', '02', '03', '04'].slice(0, count).map((num, idx) => ({
    id: `${batchId}-${num}`,
    batchId,
    batchLabel,
    titleZh: `${titleZh} #${idx + 1}`,
    imageUrl: `./samples/${prefix}-${num}.jpg`,
    prompt,
    selection,
    tags,
    source: 'sample',
    createdAt: BASE_TIME + offset + idx * 1000,
  }));
}

const catItems = CATPACKS.flatMap(({ id, label, title, selection, prompt }, index) =>
  makeSamples(
    'sample-cat-' + id, '猫包 · ' + label, '太空舱猫包 · ' + title,
    'cat-' + id, prompt, selection, composePrompt(selection).tags, 100000 - index * 5000
  ).map(item => ({
    ...item,
    originalUrl: item.imageUrl.replace('.jpg', '.png'),
    multiGroupId: 'sample-multi-catpacks',
    multiGroupLabel: '多风 · 太空舱猫包',
    engineLabel: label,
  }))
);

export const PAIR_GROUP = 'sample-multi-pairs';

const pairItems = PAIRS.flatMap(({ id, label, title, selection, prompt }, index) =>
  makeSamples(
    'sample-pair-' + id, label + ' · ' + title, title, 'pair-' + id, prompt,
    selection, composePrompt(selection).tags, 200000 - index * 5000, 2
  ).map(item => ({
    ...item,
    originalUrl: item.imageUrl.replace('.jpg', '.png'),
    multiGroupId: PAIR_GROUP,
    multiGroupLabel: '双图精选',
    engineLabel: label,
  }))
);

export const SAMPLE_ITEMS: GalleryItem[] = [
  ...pairItems,
  ...catItems,
  ...makeSamples(
    'sample-blaster',
    '糖果水枪 4连',
    '糖果透明水枪 · 玩味怼镜',
    '05-blaster',
    P_BLASTER,
    {
      engine: 'luxury-cutaway',
      prop: 'water-blaster',
      mutation: 'candy-charms',
      camera: 'lens-punch',
      pose: 'bubblegum-aim',
      palette: 'miumiu-candy',
      customProp: '',
      aspect: '3:4',
      madness: 'high-contrast',
    },
    ['潮奢剖切暴力美学', '糖果透明机械水枪', '糖果挂饰链', '暴力怼镜'],
    40000
  ),
  ...makeSamples(
    'sample-bag',
    'V8 皮革包 4连',
    '剖切 V8 引擎 · 焦糖皮包',
    '03-bag',
    P_BAG,
    {
      engine: 'luxury-cutaway',
      prop: 'tote-bag',
      mutation: 'cutaway-v8',
      camera: 'lens-punch',
      pose: 'gloved-rock',
      palette: 'hermes-caramel',
      customProp: '',
      aspect: '3:4',
      madness: 'high-contrast',
    },
    ['潮奢剖切暴力美学', '经典托特皮包', '外壳剖切植入 V8 引擎', '暴力怼镜'],
    30000
  ),
  ...makeSamples(
    'sample-sole',
    '机械鞋底 4连',
    '极低虫眼 · 喷射厚底鞋踩镜',
    '06-sole',
    P_SOLE,
    {
      engine: 'ova-airbrush',
      prop: 'chunky-sneaker',
      mutation: 'cutaway-v8',
      camera: 'worm-sole',
      pose: 'airborne-leap',
      palette: 'gucci-crimson',
      customProp: '',
      aspect: '3:4',
      madness: 'absurd',
    },
    ['90s OVA 喷枪透明机械', '厚底老爹球鞋', '贴地虫眼极低仰拍', '樱桃红烤漆'],
    20000
  ),
  ...makeSamples(
    'sample-claw',
    '机械臂咖啡 4连',
    '机械臂悬吊 · 意式咖啡装置',
    '07-claw',
    P_CLAW,
    {
      engine: 'cable-relic',
      prop: 'espresso-rig',
      mutation: 'robotic-crane',
      camera: 'still-relic',
      pose: 'no-human',
      palette: 'loewe-primary',
      customProp: '',
      aspect: '3:4',
      madness: 'editorial',
    },
    ['神经接口三原色线缆', '意式咖啡萃取手柄', '多关节机械臂悬吊组装', '纯工业静物'],
    10000
  ),
  {
    id: 'sample-neck-01',
    batchId: 'sample-single-editorial',
    batchLabel: '冷冽肖像精选',
    titleZh: '韩漫冷冽银铬 · 碳纤维侧颈',
    imageUrl: './samples/01-neck-01.jpg',
    prompt: P_NECK,
    selection: {
      engine: 'cold-chrome',
      prop: 'piston-collar',
      mutation: 'cutaway-v8',
      camera: 'neck-macro',
      pose: 'silver-undercut',
      palette: 'amg-silver-teal',
      customProp: '',
      aspect: '3:4',
      madness: 'editorial',
    },
    tags: ['韩漫冷冽银铬', '碳纤维涡轮高领护颈', '侧颈材质大特写', '液态镜铬'],
    source: 'sample',
    createdAt: BASE_TIME + 50000,
  },
  {
    id: 'sample-mask-01',
    batchId: 'sample-single-editorial',
    batchLabel: '冷冽肖像精选',
    titleZh: '拉丝金属半面具 · 蓝橙粗缝线 #1',
    imageUrl: './samples/08-mask-01.jpg',
    prompt: P_MASK,
    selection: {
      engine: 'cold-chrome',
      prop: 'stitched-mask',
      mutation: 'primary-cables',
      camera: 'axial-portrait',
      pose: 'tangerine-gaze',
      palette: 'loewe-primary',
      customProp: '',
      aspect: '3:4',
      madness: 'editorial',
    },
    tags: ['韩漫冷冽银铬', '粗缝线金属半面具', '正中轴对称肖像', 'CNC 灰铝'],
    source: 'sample',
    createdAt: BASE_TIME + 49000,
  },
  {
    id: 'sample-mask-02',
    batchId: 'sample-single-editorial',
    batchLabel: '冷冽肖像精选',
    titleZh: '拉丝金属半面具 · 蓝橙粗缝线 #2',
    imageUrl: './samples/08-mask-02.jpg',
    prompt: P_MASK,
    selection: {
      engine: 'cold-chrome',
      prop: 'stitched-mask',
      mutation: 'primary-cables',
      camera: 'axial-portrait',
      pose: 'tangerine-gaze',
      palette: 'loewe-primary',
      customProp: '',
      aspect: '3:4',
      madness: 'editorial',
    },
    tags: ['韩漫冷冽银铬', '粗缝线金属半面具', '正中轴对称肖像', 'CNC 灰铝'],
    source: 'sample',
    createdAt: BASE_TIME + 48000,
  },
];

export function groupUnboxBatches(items: GalleryItem[]): UnboxBatch[] {
  const byBatch = new Map<string, GalleryItem[]>();
  const byMultiGroup = new Map<string, GalleryItem[]>();

  for (const item of items) {
    const arr = byBatch.get(item.batchId) || [];
    arr.push(item);
    byBatch.set(item.batchId, arr);

    if (item.multiGroupId) {
      const mArr = byMultiGroup.get(item.multiGroupId) || [];
      mArr.push(item);
      byMultiGroup.set(item.multiGroupId, mArr);
    }
  }

  const batches: UnboxBatch[] = [];

  // 多风格同时抽合集：每个风格取第 1 张主推封面，最多 6 张同屏扇形对比
  byMultiGroup.forEach((groupImgs, groupId) => {
    const coverByBatch = new Map<string, GalleryItem>();
    for (const img of groupImgs) {
      if (!coverByBatch.has(img.batchId)) {
        coverByBatch.set(img.batchId, img);
      }
    }
    const covers = Array.from(coverByBatch.values()).slice(0, 6);
    if (covers.length < 2) return;
    const first = covers[0];
    const baseLabel = first.multiGroupLabel || `多风对比 (${covers.length}风)`;
    batches.push({
      id: groupId,
      label: `${baseLabel} · ${covers.length}风`,
      titleZh: `${baseLabel}（${covers.length} 种风格封面同屏对比 · 点击封面看大图）`,
      prompt: first.prompt,
      selection: first.selection,
      images: covers,
      source: first.source,
      kind: 'multi-style',
      createdAt: Math.max(...groupImgs.map((i) => i.createdAt)) + 1,
    });
  });

  byBatch.forEach((imgs, id) => {
    if (imgs.length < 2) return;
    const first = imgs[0];
    batches.push({
      id,
      label: first.batchLabel,
      titleZh: first.titleZh.replace(/\s*#\d+$/, ''),
      prompt: first.prompt,
      selection: first.selection,
      images: imgs.slice(0, 4),
      source: first.source,
      kind: 'single-style',
      createdAt: Math.max(...imgs.map((i) => i.createdAt)),
    });
  });

  return batches.sort((a, b) => {
    if (a.source !== b.source) return a.source === 'generated' ? -1 : 1;
    return b.createdAt - a.createdAt;
  });
}
