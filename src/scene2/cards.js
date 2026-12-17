// The 15 interactive 3D tool cards in MANIAZHAGU's Creative Universe.
//
// Arranged in two balanced depth-layered flanks around the central silhouette
// (7 left, 8 right), clear of the top-center header/title and bottom dock.

export const SKILLS = [
  // ---- Left Flank (7 cards) ----
  {
    name: 'fcpx',
    badge: 'FCPX',
    label: 'Final Cut Pro X',
    category: 'Primary NLE Editing',
    hex: '#FF9500',
    brandColor: [1.0, 0.584, 0.0],
    rx: 0.135, ry: 0.275, rw: 0.118, aspect: 1.24,
    desc: 'High-speed magnetic timeline assembly for fast-turnaround commercial cuts, promotional reels, and rhythm-driven storytelling.',
    uses: ['Magnetic Timeline', 'Speed Ramping', 'Multicam Sync'],
  },
  {
    name: 'premiere',
    badge: 'Pr',
    label: 'Adobe Premiere Pro',
    category: 'Long-Form & Broadcast NLE',
    hex: '#9999FF',
    brandColor: [0.60, 0.60, 1.0],
    rx: 0.295, ry: 0.245, rw: 0.108, aspect: 1.22,
    desc: 'Core long-form editing, YouTube retention pacing, multi-track broadcast timelines, and seamless Dynamic Link round-tripping.',
    uses: ['Long-Form Storytelling', 'Broadcast Timelines', 'YouTube Pacing'],
  },
  {
    name: 'aftereffects',
    badge: 'Ae',
    label: 'Adobe After Effects',
    category: 'Motion Graphics & VFX',
    hex: '#D291FF',
    brandColor: [0.824, 0.569, 1.0],
    rx: 0.115, ry: 0.495, rw: 0.114, aspect: 1.22,
    desc: 'Title animation, kinetic typography, clean-up compositing, rotoscoping, and stylized transitions built for high-retention reels.',
    uses: ['Kinetic Typography', 'VFX Compositing', 'Motion Transitions'],
  },
  {
    name: 'resolve',
    badge: 'DR',
    label: 'DaVinci Resolve',
    category: 'Color Grading & Finishing',
    hex: '#34C759',
    brandColor: [0.204, 0.780, 0.349],
    rx: 0.275, ry: 0.445, rw: 0.104, aspect: 1.24,
    desc: 'Node-based cinematic color grading, skin-tone balancing, film emulation, and shot matching across commercial and wedding films.',
    uses: ['Node Color Grading', 'Shot Matching', 'Film Emulation'],
  },
  {
    name: 'photoshop',
    badge: 'Ps',
    label: 'Adobe Photoshop',
    category: 'Key Art & Compositing Prep',
    hex: '#31A8FF',
    brandColor: [0.192, 0.659, 1.0],
    rx: 0.155, ry: 0.705, rw: 0.116, aspect: 1.24,
    desc: 'High-CTR YouTube thumbnails, layered matte cutouts, clean plates, and distressed typography textures for motion sequences.',
    uses: ['Thumbnail Design', 'Matte Cutouts', 'Poster Key Art'],
  },
  {
    name: 'express',
    badge: 'AeX',
    label: 'Adobe Express',
    category: 'Rapid Social Deliverables',
    hex: '#FF3366',
    brandColor: [1.0, 0.20, 0.40],
    rx: 0.315, ry: 0.640, rw: 0.098, aspect: 1.22,
    desc: 'Fast multi-aspect social adaptations, brand templates, and campaign promo assets tailored for instant client turnarounds.',
    uses: ['Social Formats', 'Quick Templates', 'Brand Kits'],
  },
  {
    name: 'script',
    badge: 'SCRIPT',
    label: 'Script Writing & Storytelling',
    category: 'Narrative Structure',
    hex: '#D4AF37',
    brandColor: [0.831, 0.686, 0.216],
    rx: 0.255, ry: 0.785, rw: 0.112, aspect: 1.26,
    desc: 'Hook architecture, narrative pacing, cue sheets, and emotional arc structuring before a single frame hits the timeline.',
    uses: ['Hook Writing', 'Story Arcs', 'Editing Cue Sheets'],
  },

  {
    name: 'chatgpt',
    badge: 'GPT',
    label: 'ChatGPT',
    category: 'Cinematography & Prompt Engine',
    hex: '#10A37F',
    brandColor: [0.063, 0.639, 0.498],
    rx: 0.125, ry: 0.855, rw: 0.106, aspect: 1.24,
    desc: 'Custom cinematography prompt architecture, shot-by-shot visual continuity sheets, and structured scene breakdowns for AI video workflows.',
    uses: ['Cinematography Prompts', 'Scene Continuity', 'Shot Lists'],
  },

  // ---- Right Flank (9 cards) ----
  {
    name: 'midjourney',
    badge: 'MJ',
    label: 'Midjourney',
    category: 'AI Concept & Keyframes',
    hex: '#FFFFFF',
    brandColor: [0.92, 0.94, 0.98],
    rx: 0.705, ry: 0.235, rw: 0.106, aspect: 1.22,
    desc: 'Generating cinematic moodboards, hero keyframes, lighting references, and bespoke backdrops for AI-driven video production.',
    uses: ['Styleframes', 'Keyframe Art', 'Moodboards'],
  },
  {
    name: 'runway',
    badge: 'R',
    label: 'Runway',
    category: 'AI Video Generation',
    hex: '#E5E7EB',
    brandColor: [0.90, 0.91, 0.94],
    rx: 0.860, ry: 0.265, rw: 0.116, aspect: 1.24,
    desc: 'Image-to-video motion synthesis, camera-controlled AI shots, and seamless generative extensions for commercial storytelling.',
    uses: ['Image-to-Video', 'Camera Motion', 'Generative B-Roll'],
  },
  {
    name: 'kling',
    badge: 'KLING',
    label: 'Kling AI',
    category: 'AI Motion Synthesis',
    hex: '#38BDF8',
    brandColor: [0.22, 0.74, 0.97],
    rx: 0.715, ry: 0.425, rw: 0.102, aspect: 1.22,
    desc: 'High-coherence human motion, atmospheric smoke/lighting renders, and stylized hero sequences for digital campaigns.',
    uses: ['Character Motion', 'Atmospheric VFX', 'AI Shots'],
  },
  {
    name: 'gemini',
    badge: 'GEMINI',
    label: 'Google Gemini',
    category: 'AI Creative Direction',
    hex: '#4285F4',
    brandColor: [0.259, 0.522, 0.957],
    rx: 0.880, ry: 0.460, rw: 0.112, aspect: 1.22,
    desc: 'Multimodal script ideation, shot-list breakdowns, visual prompt engineering, and rapid research for pre-production.',
    uses: ['Script Ideation', 'Shot Breakdowns', 'Prompt Craft'],
  },
  {
    name: 'claude',
    badge: 'CLAUDE',
    label: 'Claude AI',
    category: 'Editorial & Script Partner',
    hex: '#D97757',
    brandColor: [0.851, 0.467, 0.341],
    rx: 0.690, ry: 0.610, rw: 0.104, aspect: 1.22,
    desc: 'Structuring voiceover scripts, refining narrative beats, and drafting crisp creative treatments and production cue sheets.',
    uses: ['VO Scripting', 'Narrative Beats', 'Cue Sheets'],
  },
  {
    name: 'elevenlabs',
    badge: '||',
    label: 'ElevenLabs',
    category: 'AI Voice Synthesis',
    hex: '#F5F5F5',
    brandColor: [0.96, 0.96, 0.96],
    rx: 0.855, ry: 0.655, rw: 0.110, aspect: 1.24,
    desc: 'Studio-grade multilingual voiceovers, expressive narration pacing, and scratch/final dialogue synthesis for promotional edits.',
    uses: ['AI Voiceovers', 'Multilingual Dubs', 'Narration Timing'],
  },
  {
    name: 'mirelo',
    badge: 'M',
    label: 'Mirelo SFX',
    category: 'AI Sound Design',
    hex: '#38BDF8',
    brandColor: [0.22, 0.74, 0.97],
    rx: 0.725, ry: 0.775, rw: 0.102, aspect: 1.24,
    desc: 'Frame-accurate foley, whooshes, risers, and ambient texture layers matched directly to visual cuts and motion hits.',
    uses: ['Foley Sync', 'Impact Risers', 'Spatial Ambience'],
  },
  {
    name: 'suno',
    badge: 'AUDIO',
    label: 'Suno AI / Pro Tools Audio',
    category: 'Music & Sound Mixing',
    hex: '#A3E635',
    brandColor: [0.639, 0.902, 0.208],
    rx: 0.885, ry: 0.805, rw: 0.106, aspect: 1.24,
    desc: 'Custom AI soundtrack composition paired with clean dialogue EQ, loudness mastering, and beat-locked montage mixing.',
    uses: ['Custom Soundtracks', 'Beat Sync', 'Audio Mastering'],
  },
{
    name: 'higgsfield',
    badge: 'HF',
    label: 'Higgsfield AI',
    category: 'AI Camera Control & Cinema',
    hex: '#A855F7',
    brandColor: [0.659, 0.333, 0.969],
    rx: 0.715, ry: 0.885, rw: 0.104, aspect: 1.24,
    desc: 'Dynamic AI camera movements—crash zooms, crane sweeps, bullet-time orbits, and stylized commercial motion shots.',
    uses: ['Camera Moves', 'Dynamic Orbits', 'AI Cinema Shots'],
  },
];

// the largest card in the composition is taken as the near plane
const NEAREST = 0.132;

let seedState = 1;
function rnd() {
  seedState = (seedState * 1664525 + 1013904223) % 4294967296;
  return seedState / 4294967296;
}

export function buildCards() {
  seedState = 7;
  return SKILLS.map((sk, i) => ({
    ...sk,
    i,
    ref: { rx: sk.rx, ry: sk.ry, rw: sk.rw, aspect: sk.aspect },
    home: [0, 0, 0],
    size: [1, 1],
    rest: [
      (0.5 - sk.ry) * 0.30 + (rnd() - 0.5) * 0.06,
      (0.5 - sk.rx) * 0.54 + (rnd() - 0.5) * 0.06,
      (rnd() - 0.5) * 0.08,
    ],
    phase: rnd() * Math.PI * 2,
    speed: 0.55 + rnd() * 0.45,
    bobY: 0.045 + rnd() * 0.045,
    bobX: 0.016 + rnd() * 0.022,
    swing: 0.022 + rnd() * 0.024,
    launch: 0.85 + rnd() * 0.45,
    spin: (rnd() - 0.5) * 0.45,
    hover: 0,
    screen: null,
  }));
}

export function layoutCards(cards, aspect, fovY, camZ, opts = {}) {
  const tanH = Math.tan(fovY / 2);
  const spread = opts.spread ?? 1;
  const lift = opts.lift ?? 1;
  const sizeMul = opts.sizeMul ?? 1;

  for (const c of cards) {
    const { rx, ry, rw } = c.ref;
    const f = rw / NEAREST;
    const dist = camZ / f;
    const z = camZ - dist;

    const ndcX = (rx - 0.5) * 2 * spread;
    const ndcY = -(ry - 0.5) * 2 * lift;

    c.home = [
      ndcX * tanH * aspect * dist,
      ndcY * tanH * dist,
      z,
    ];
    const halfW = rw * sizeMul * tanH * aspect * dist;
    c.size = [halfW * 2, (halfW * 2) / c.ref.aspect];
    c.dist = dist;
  }
  return cards;
}

export function layoutFigure(aspect, fovY, camZ, refH = 0.60, refY = 0.60,
  apparent = 0.62) {
  const tanH = Math.tan(fovY / 2);
  const dist = camZ / apparent;
  return {
    z: camZ - dist,
    y: -(refY - 0.5) * 2 * tanH * dist,
    halfH: refH * tanH * dist,
    dist,
  };
}

export function poseCard(c, t, s, pointer) {
  const [hx, hy, hz] = c.home;

  const lag = 1 - s.rise;
  const drop = c.dist * 0.28 * c.launch;
  const y = hy - drop * lag * lag;

  const over = s.settle * c.dist * 0.030 * c.launch;

  const p = t * c.speed + c.phase;
  const scale = c.dist * 0.085;
  const fy = Math.sin(p) * c.bobY * scale * s.float;
  const fx = Math.cos(p * 0.78 + 1.1) * c.bobX * scale * s.float;
  const fz = Math.sin(p * 0.51 + 2.2) * 0.09 * s.float;

  const near = camNear(c.dist);
  const px = pointer.x * 0.52 * near * s.float;
  const py = -pointer.y * 0.32 * near * s.float;

  const pos = [
    hx + fx + px,
    y + fy + over + py,
    hz + fz + c.hover * 0.24,
  ];

  const rot = [
    c.rest[0] + Math.sin(p * 0.63) * c.swing * s.float
      - pointer.y * 0.07 * near + c.hover * 0.08,
    c.rest[1] + Math.cos(p * 0.55 + 0.7) * c.swing * s.float
      + pointer.x * 0.10 * near - c.hover * 0.09,
    c.rest[2] + c.spin * lag,
  ];

  const grow = (0.88 + 0.12 * s.mat) * (1 + c.hover * 0.06);
  return { pos, rot, scale: [c.size[0] * grow, c.size[1] * grow] };
}

function camNear(dist) {
  return Math.min(1.6, 8.2 / Math.max(dist, 1));
}
