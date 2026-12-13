import type { SlotSelection } from './vocab';

// Original prompts as sent to the generation API. Each row produced a batch of four.
export const CATPACKS: {
  id: string; label: string; title: string; selection: SlotSelection; prompt: string;
}[] = [
  {
    "id": "orbit",
    "label": "冰蓝失重",
    "title": "离地一瞬",
    "selection": {
      "engine": "ova-airbrush",
      "prop": "astro-cat",
      "mutation": "transparent-xray",
      "camera": "dutch-plunge",
      "pose": "airborne-leap",
      "palette": "ova-ice-orange",
      "customProp": "",
      "madness": "high-contrast",
      "aspect": "3:4"
    },
    "prompt": "An astronaut space capsule cat carrier backpack, with a huge crystal clear circular bubble window framing the face of one real kitten inside, small round ventilation holes and padded backpack straps. A smiling adult space courier with windswept dark brown hair, silver glasses, cream flight jacket and orange high-top sneakers leaps weightlessly, turning his back towards the camera. Extreme foreshortened overhead diagonal fisheye. The backpack worn on his shoulders sweeps toward the viewer, his legs recede. An orange and white tabby presses one pink paw against the inside of the bubble. Transparent ice-blue side fairings reveal delicate chrome springs and copper coils. Premium hand-drawn 2D 1990s OVA commercial illustration combined with polished airbrush fashion artwork, crisp colored ink contours tinted to local object colors, rich continuous tonal gradients, separate material speculars for clear acrylic transparency, brushed chrome, lacquered armor, and matte cloth. Color palette featuring crystal ice-blue transparent acrylic, vivid electric orange conduits, glowing mint-green displays, and polished chrome springs. Crisp 2D illustration on a clean off-white seamless studio background. Unobstructed cat face, no text, no logos, no watermark, no CGI --ar 3:4 --niji 8"
  },
  {
    "id": "chrome",
    "label": "银铬侧影",
    "title": "舷窗侧影",
    "selection": {
      "engine": "cold-chrome",
      "prop": "astro-cat",
      "mutation": "puffer-clash",
      "camera": "neck-macro",
      "pose": "silver-undercut",
      "palette": "amg-silver-teal",
      "customProp": "",
      "madness": "high-contrast",
      "aspect": "3:4"
    },
    "prompt": "An astronaut space capsule cat carrier backpack, with a huge crystal clear circular bubble window framing the face of one real kitten inside, small round ventilation holes and padded backpack straps. Intimate rear three-quarter fashion portrait of an adult with silver cropped hair and a capsule stud earring, turning to look back at a fluffy white blue-eyed cat riding in the backpack on their back. Two profiles in quiet eye contact. Clear round window in sharp focus next to the face. A voluminous quilted teal puffer collar meets the brushed silver shell, carbon-fiber side vents and polished articulated metal buckles. Modern Korean manhwa semi-painterly illustration fused with razor-sharp cold industrial concept art, porcelain-smooth airbrushed skin with delicate peach blush and minimal fine tinted linework (no heavy black outlines), stark tactile contrast against brushed aluminum, woven matte carbon fiber, and liquid mirror chrome, crisp cool rim lighting. Color palette anchored in liquid mirror chrome silver, matte woven carbon-fiber charcoal, and razor-sharp Petronas cyan-teal accents. Crisp 2D illustration on a clean off-white seamless studio background. Unobstructed cat face, no text, no logos, no watermark, no CGI --ar 3:4 --niji 8"
  },
  {
    "id": "cables",
    "label": "三色悬吊",
    "title": "轨道检修",
    "selection": {
      "engine": "cable-relic",
      "prop": "astro-cat",
      "mutation": "primary-cables",
      "camera": "still-relic",
      "pose": "no-human",
      "palette": "loewe-primary",
      "customProp": "",
      "madness": "high-contrast",
      "aspect": "3:4"
    },
    "prompt": "An astronaut space capsule cat carrier backpack, with a huge crystal clear circular bubble window framing the face of one real kitten inside, small round ventilation holes and padded backpack straps. Iconic front elevation product illustration, no humans. One floating rounded rectangular cat backpack with two loose webbing shoulder straps hanging below. A curious black tuxedo kitten with gold eyes and white paws looks directly at us from behind the clear round dome. Red, yellow and cobalt blue glossy umbilical hoses clip into the outer machined aluminum brackets and sweep upward off the frame like a mobile. A small oval shadow below. High-fashion Korean manhwa editorial painting merged with experimental cybernetic industrial design, CNC-machined anodized matte gray aluminum mounts with hex bolts, thick glossy primary-colored rubber conduits looping cleanly across the frame, sculptural matte fabric folds, clean graphic studio shadows. Color palette contrasting cold satin-brushed anodized aluminum gray with bold saturated signal yellow, cobalt blue, emerald green, and crimson red industrial tubes. Crisp 2D illustration on a clean off-white seamless studio background. Unobstructed cat face, no text, no logos, no watermark, no CGI --ar 3:4 --niji 8"
  },
  {
    "id": "candy",
    "label": "果冻挂件",
    "title": "舷窗探头",
    "selection": {
      "engine": "luxury-cutaway",
      "prop": "astro-cat",
      "mutation": "candy-charms",
      "camera": "lens-punch",
      "pose": "bubblegum-aim",
      "palette": "miumiu-candy",
      "customProp": "",
      "madness": "high-contrast",
      "aspect": "3:4"
    },
    "prompt": "An astronaut space capsule cat carrier backpack, with a huge crystal clear circular bubble window framing the face of one real kitten inside, small round ventilation holes and padded backpack straps. A playful adult fashion courier in a cobalt bomber blowing pink bubblegum, holding a candy pink transparent cat backpack by its top handle at arms length towards the lens. Ultra wide-angle forced perspective, oversized bag occupies the lower two thirds. A round silver tabby kitten peering out behind the bubble. A swinging chain of tiny translucent golden stars and toy planets clips to the side zip. High-impact avant-garde luxury editorial illustration combining modern Korean manhwa airbrush rendering with hyper-detailed mechanical product design, dramatic material clash between supple leather or glossy translucent candy plastic and precision-milled metal hardware, bold specular cores and crisp directional cast shadows. Color palette combining translucent candy-pink acrylic, cobalt-blue molded casings, glossy slate-blue satin, crimson collar pop, and mustard accents. Crisp 2D illustration on a clean off-white seamless studio background. Unobstructed cat face, no text, no logos, no watermark, no CGI --ar 3:4 --niji 8"
  },
  {
    "id": "saddle",
    "label": "焦糖机械",
    "title": "着陆支架",
    "selection": {
      "engine": "luxury-cutaway",
      "prop": "astro-cat",
      "mutation": "robotic-crane",
      "camera": "still-relic",
      "pose": "no-human",
      "palette": "hermes-caramel",
      "customProp": "",
      "madness": "high-contrast",
      "aspect": "3:4"
    },
    "prompt": "An astronaut space capsule cat carrier backpack, with a huge crystal clear circular bubble window framing the face of one real kitten inside, small round ventilation holes and padded backpack straps. Three-quarter floating product study, no humans. Caramel pebble-grain leather cat carrier backpack with twin curved saddle-stitched leather shoulder straps, chunky brass zipper and top loop. A sleepy calico kitten tucked behind its clear convex window. Two articulated brushed aluminum robotic assembly arms gently suspend the bag by its brass side loops. Delicate machined joints, fluted gold trim, warm raking light revealing leather grain. High-impact avant-garde luxury editorial illustration combining modern Korean manhwa airbrush rendering with hyper-detailed mechanical product design, dramatic material clash between supple leather or glossy translucent candy plastic and precision-milled metal hardware, bold specular cores and crisp directional cast shadows. Color palette pairing warm caramel pebble-grain leather and sky-blue quilted down with gleaming silver-milled aluminum, brushed brass bolts, and glowing cyan rings. Crisp 2D illustration on a clean off-white seamless studio background. Unobstructed cat face, no text, no logos, no watermark, no CGI --ar 3:4 --niji 8"
  }
];
