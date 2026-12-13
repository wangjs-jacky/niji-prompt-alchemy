import type { SlotSelection } from './vocab';

// Two curated images per subject, with the exact original request for remixing.
export const PAIRS: {
  id: string; label: string; title: string; selection: SlotSelection; prompt: string;
}[] = [
  {
    "id": "tide",
    "label": "水彩",
    "title": "海风里的水母灯",
    "selection": {
      "engine": "ghibli-watercolor",
      "prop": "jellyfish-lantern",
      "mutation": "mini-eco-dome",
      "camera": "cinematic-pan",
      "pose": "lantern-hold",
      "palette": "matcha-peach",
      "madness": "high-contrast",
      "aspect": "3:4",
      "customProp": ""
    },
    "prompt": "A luminous jellyfish floating inside a hand-carried glass lantern, its long peach tendrils trailing over miniature sea grass. An adult lighthouse keeper with windblown short hair in an ochre raincoat lifts the brass handle and watches in wonder. Profile at a breezy coastal train platform, distant ultramarine sea, low sun shining right through the lamp, tiny white seabirds. Big foreground lantern, tender face, a diagonal sweep of scarf. Luminous hand-painted Japanese storybook gouache and watercolor anime illustration, expressive delicate brown-ink linework, rich layered brushwork, warm golden afternoon sunlight filtering through translucent details, poetic everyday wonder and gentle textured watercolor washes. Airy sunlit pastel sky and soft painterly environmental hints framing the centerpiece without clutter, authentic hand-painted storybook aesthetic, no text, no brand logo, no watermark. --ar 3:4 --niji 8"
  },
  {
    "id": "yuzu",
    "label": "黏土",
    "title": "柚子温泉开张了",
    "selection": {
      "engine": "clay-stopmotion",
      "prop": "capybara-onsen",
      "mutation": "plush-cloud-wrap",
      "camera": "isometric-toybox",
      "pose": "no-human",
      "palette": "terracotta-sage",
      "madness": "high-contrast",
      "aspect": "3:4",
      "customProp": ""
    },
    "prompt": "A handmade stop motion set: one round brown capybara with closed eyes taking a steaming bath in a tiny cedar soaking tub, a single yellow yuzu balanced on its head. Resting forepaws over the rim, the end of a tiny folded sage-green towel hangs down. Soft white wool steam curls, chunky orange clay citrus fruits float in jade water, mossy stones, woven straw mat. Delightful high three-quarter close view of the whole miniature, no humans. Charming handmade stop-motion polymer-clay miniature illustration, tactile matte clay surfaces with subtle handcrafted sculpting marks, tiny stitched felt trims, miniature painted wood and glossy glass beads, warm cozy tabletop spotlighting with dreamy shallow tilt-shift depth of field. Cozy miniature tabletop diorama set with soft bokeh studio falloff, warm handcrafted storybook lighting, stylized animated film aesthetic, no text, no brand logo, no watermark. --ar 3:4 --niji 8"
  },
  {
    "id": "supper",
    "label": "霓虹",
    "title": "雨停前的关东煮",
    "selection": {
      "engine": "neon-wongkarwai",
      "prop": "oden-cart",
      "mutation": "neon-sticker-bomb",
      "camera": "cinematic-pan",
      "pose": "lantern-hold",
      "palette": "cyber-emerald-magenta",
      "madness": "high-contrast",
      "aspect": "3:4",
      "customProp": ""
    },
    "prompt": "The last oden food cart under a striped awning on a rainy night. A solitary adult street vendor lifts a small amber paper lantern beside the steaming stainless-steel oden tray full of skewered fish cakes, round eggs and daikon. Low eye-level view from across the wet counter. Luminous curls of steam catch the warm light against a dark petrol-green alley. A thin magenta neon border, rain beads, a puddle reflecting the wheels, intimate cinematic composition. Atmospheric cinematic anime film still set in a rain-slicked midnight East Asian street, drenched emerald-cyan and neon-magenta light reflections dancing across wet glass and chrome, dreamy halation bloom, subtle 35mm film grain, dramatic chiaroscuro rim lighting. Moody rain-streaked nocturnal alley bokeh glowing softly with out-of-focus storefront reflections behind the crisp foreground subject, high-budget anime cinema frame, no text, no readable signs, no brand logo, no watermark. --ar 3:4 --niji 8"
  },
  {
    "id": "coast",
    "label": "版画",
    "title": "柴犬的海岸公路",
    "selection": {
      "engine": "ukiyoe-pop",
      "prop": "shiba-sidecar",
      "mutation": "clockwork-brass",
      "camera": "street-snap-wide",
      "pose": "rider-dash",
      "palette": "ukiyo-vermilion",
      "madness": "high-contrast",
      "aspect": "3:4",
      "customProp": ""
    },
    "prompt": "A joyful red Shiba Inu dog wearing round brass aviator goggles in the SIDE CAR of a vermilion vintage motorcycle, tongue in the wind. An adult rider in a navy jacket and flying golden scarf leans into the bend. Both the dog and the human are visible together. Foreshortened front wheel, exposed brass gears, sweeping coastal highway, curling indigo waves breaking behind them and a single rising red sun. Strong diagonal speed, graphic negative space. Bold neo-ukiyo-e woodblock print fused with retro Showa pop-art anime poster illustration, confident brush-ink linework, rich flat mineral vermilion, Prussian indigo, warm ochre, and turquoise color blocking, subtle washi paper grain and dynamic swirling graphic framing. Warm ivory archival print backdrop with minimal stylized graphic clouds or wave motifs framing the silhouette cleanly, museum-grade modern Japanese print illustration, no text, no calligraphy, no seal stamp, no watermark. --ar 3:4 --niji 8"
  },
  {
    "id": "rewind",
    "label": "液态玻璃",
    "title": "倒带到千禧年",
    "selection": {
      "engine": "y2k-liquid-glass",
      "prop": "cassette-boombox",
      "mutation": "prism-liquid-glass",
      "camera": "window-display",
      "pose": "no-human",
      "palette": "holo-pearl-lime",
      "madness": "high-contrast",
      "aspect": "3:4",
      "customProp": ""
    },
    "prompt": "An iconic 1980s portable rectangular twin cassette boombox sculpted from clear lavender and acid-lime glass. Two huge round chrome stereo speakers, a central cassette with two visible tape reels, top handle, raised chunky play keys and a long silver antenna. A single iridescent magnetic tape ribbon unspools in a fluid S-curve wrapping around the floating stereo. Graphic three-quarter product poster with strong silhouette, close-up and no humans. Hyper-glossy Y2K acid-graphics anime editorial illustration, iridescent holographic liquid-glass refraction, chrome star glints, translucent prism curves, electric cyan, acid lime, and pearlescent lavender reflections, bold millennium avant-garde fashion magazine energy. Luminous pearlescent silver-white holographic void with crisp geometric prism light flares and zero background clutter, ultra-clean 2D graphic editorial finish, no text, no brand logo, no watermark. --ar 3:4 --niji 8"
  },
  {
    "id": "steam",
    "label": "箱庭",
    "title": "小笼包夜班厨房",
    "selection": {
      "engine": "pixel-diorama",
      "prop": "dimsum-tower",
      "mutation": "clockwork-brass",
      "camera": "isometric-toybox",
      "pose": "no-human",
      "palette": "hermes-caramel",
      "madness": "high-contrast",
      "aspect": "3:4",
      "customProp": ""
    },
    "prompt": "An isometric cutaway of a tall stack of three round bamboo dim sum steamers transformed into a tiny working dumpling factory. Open top basket with oversized glossy white pleated soup dumplings. A tiny flour mill, brass cog wheels and a dough conveyor on the middle level. Warmly lit copper boiler room below. Tiny curved staircases, jade lamps, winding pipes and plumes of white steam connecting the levels. No people, one complete floating architectural miniature centered in frame. Ultra-detailed isometric anime architectural cutaway diorama illustration, intricate miniature rooms and glowing micro-LED consoles packed inside a sculptural cross-section, razor-clean colored ink contours, rich jewel-tone ambient bounce light and irresistible hidden micro-details. Clean deep-twilight or soft slate studio void letting the warmly lit cutaway diorama glow like a floating jewel box, crisp 2D concept-art illustration, no text, no brand logo, no watermark. --ar 3:4 --niji 8"
  }
];
