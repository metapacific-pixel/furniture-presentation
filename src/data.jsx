// Content for the three spaces. Text rules: short, factual, no em dash.
const M = 56.6; // entrance plan px per metre

export function Arc({ cx, cy, r, a1, a2 }) {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x1, y1] = p(a1), [x2, y2] = p(a2);
  const d = `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`;
  return (<><path d={d} fill="none" stroke="#b07a4f" strokeWidth={0.85 * M} strokeLinecap="round" /><path d={d} fill="none" stroke="#e8d3b5" strokeWidth={0.5 * M} strokeLinecap="round" /></>);
}

const EQ = {
  janus: {
    name: "PIE Janus Pro Sunlike", maker: "PIE, Korea", img: "img/eq/janus.jpg",
    what: "Skin analyser. It photographs the face under SunLike and UV light and maps pores, wrinkles, pigmentation, elasticity and sebum.",
    src: ["pie.co.kr", "https://www.pie.co.kr/eng/product/sunlike.php"],
  },
  neoskin: {
    name: "Ulfine NeoSkin", maker: "HIFU, RF, ultrasonic", img: "img/eq/neoskin.jpg",
    what: "Face platform with HIFU, RF and ultrasonic handpieces, for lifting and firming treatments. Comes with HIFU cartridges rated for 200,000 shots.",
    src: ["K-Club machine list", null],
  },
  bodysculpt: {
    name: "VA Body Sculpt", maker: "Vacu Activ", img: "img/eq/bodysculpt.jpg",
    what: "Body contouring machine. HIFEM handpieces make the muscles contract and RF pads warm the skin. Used on the waist, belly, buttocks, arms and thighs.",
    src: ["vacuactiv.com", "https://vacuactiv.com/products/fitness-devices/va-body-sculpt/"],
  },
  rsona: {
    name: "R-Sona Beauty", maker: "Q.sona", img: "img/eq/rsona.jpg",
    what: "Face treatment in three steps: 4 MHz bipolar RF with a low frequency massage, ultrasonic infusion of the serum, then 3, 10 and 17 MHz ultrasound with cooling.",
    src: ["R-Sona treatment guide", null],
  },
  pemf: {
    name: "PEMF bed", maker: "Vacu Activ", img: "img/eq/pemf.jpg",
    what: "Lounger that combines a pulsed electromagnetic field (PEMF) with sound vibration, far infrared heat and red light. Sessions for relaxation, sleep and muscle recovery.",
    src: ["vacuactiv.com", "https://vacuactiv.com/products/wellness-spa-devices/pemf-bed/"],
  },
  redcouch: {
    name: "Red Couch 360", maker: "Vacu Activ", img: "img/eq/redcouch.jpg",
    what: "Full body red light couch: 660 nm red and 850 nm near infrared LEDs, with adjustable warmth. A session lasts about 30 minutes.",
    src: ["vacuactiv.com", "https://vacuactiv.com/products/wellness-spa-devices/red-couch-360/"],
  },
};

const BENCH_VARIANTS = [
  ["a-alt1", "Version 2", "Same bench, central bench seat and podium"],
  ["a-alt7", "Long curve", "Long terrazzo curve, ochre cushions, brass tables"],
  ["a-alt2", "Frangipani end", "Tree at the right end, teak tables"],
  ["a-alt3", "Stone & teak", "Natural stone, teak seat, LED under the seat"],
  ["a-alt4", "Rattan pendants", "Woven pendants, rattan poufs, round bench"],
  ["a-alt5", "Microcement", "Olive cushions, fern planter behind"],
  ["a-alt6", "Evening", "LED glow, lanterns, lit ceiling"],
];

export const SECTIONS = [
  {
    id: "entrance", badge: "1", label: "Entrance", sub: "Lobby",
    intro: "The arrival lounge under the canopy, next to the buggy drop-off. The Kabana door and the stairs on the left stay clear in every option.",
    ratio: "aspect-[4/3]", before: "img/before.jpg", beforeAlt: "The entrance slab today, empty",
    items: [
      {
        id: "a", badge: "A", label: "Terrazzo bench", title: "Terrazzo bench and frangipani",
        text: "A built-in white terrazzo bench follows the back of the slab, with ochre cushions, a frangipani tree in a round bench at the centre and small brass side tables.",
        versions: [["img/a-main.jpg", "Main version"]],
        alts: [["a-main", "Main version", "Golden hour, lit tree"], ...BENCH_VARIANTS],
        plan: [
          { id: "bench", label: "Terrazzo bench, about 7 m", d: () => (
            <><path d="M545,228 L700,193 L945,295" fill="none" stroke="#d9d2c6" strokeWidth={0.7 * M} strokeLinejoin="round" strokeLinecap="round" />
              <path d="M545,228 L700,193 L945,295" fill="none" stroke="#d6a446" strokeWidth={12} strokeLinecap="round" strokeDasharray="40 10" /></>) },
          { id: "tree", label: "Frangipani in a round bench, Ø 1.8 m", d: () => (
            <><circle cx={735} cy={395} r={0.9 * M} fill="#e8d3b5" stroke="#b07a4f" strokeWidth={6} /><circle cx={735} cy={395} r={30} fill="#2f6b45" />
              <circle cx={725} cy={387} r={7} fill="#f4e2a8" /><circle cx={744} cy={401} r={6} fill="#f4e2a8" /></>) },
          { id: "tables", label: "3 brass side tables", d: () => (<>{[[640, 262], [780, 262], [890, 300]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={14} fill="#c9a24a" stroke="#fff" strokeWidth={2} />)}</>) },
          { id: "desk", label: "Welcome podium by the buggy drop-off", d: () => <rect x={891} y={402} width={28} height={76} rx={6} fill="#6b5240" /> },
        ],
      },
      {
        id: "b", badge: "B", label: "Round lounge", title: "Tropical round lounge",
        text: "Two curved rattan sofas face each other around a round teak table, with large stone planters, palms and lanterns along the edge.",
        versions: [["img/b-main.jpg", "Morning"], ["img/b-alt1.jpg", "Golden hour"]],
        plan: [
          { id: "sofas", label: "2 curved rattan sofas, 8 to 10 seats", d: () => (
            <>{[[730, 145, 215], [670, -35, 35]].map(([cx, a1, a2]) => <Arc key={cx} cx={cx} cy={300} r={125} a1={a1} a2={a2} />)}</>) },
          { id: "table", label: "Round teak table, Ø 1.2 m", d: () => <circle cx={700} cy={300} r={34} fill="#7a5236" stroke="#fff" strokeWidth={2} /> },
          { id: "palms", label: "2 stone planters with palms", d: () => (<>{[[895, 305], [560, 505]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={26} fill="#2f6b45" /><circle cx={x} cy={y} r={10} fill="#6aa06f" /></g>)}</>) },
        ],
      },
      {
        id: "c", badge: "C", label: "Jungle lounge", title: "Jungle lounge",
        text: "A long low sofa in off-white linen with sage cushions, two dark wood armchairs and two volcanic stone coffee tables. The entrance on the left stays clear.",
        versions: [["img/c-main.jpg", "Daylight"], ["img/c-alt1.jpg", "Boucle and cane"]],
        plan: [
          { id: "sofa", label: "Low linen sofa, 5 seats", d: () => <Arc cx={720} cy={470} r={160} a1={235} a2={305} /> },
          { id: "chairs", label: "2 dark wood armchairs", d: () => (<>{[[590, 330, -30], [860, 355, 30]].map(([x, y, r]) => (
            <g key={x} transform={`rotate(${r} ${x} ${y})`}><rect x={x - 24} y={y - 24} width={48} height={48} rx={12} fill="#5a4535" /><rect x={x - 15} y={y - 12} width={30} height={28} rx={8} fill="#efe7da" /></g>))}</>) },
          { id: "tables", label: "2 volcanic stone tables", d: () => (<>{[[680, 350], [770, 355]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={22} fill="#3b3631" stroke="#fff" strokeWidth={2} />)}</>) },
        ],
      },
    ],
  },
  {
    id: "treatment", badge: "2", label: "Treatment rooms", sub: "Level 3",
    intro: "Four rooms on Level 3. Room 1 is the doctor's consultation room. Rooms 2 to 4 share mobile machines, so each can host any of them; the renders show one machine per room.",
    ratio: "aspect-[16/9]",
    plan: { src: "img/plan/level3.jpg", alt: "Level 3 plan with the four treatment rooms numbered 01 to 04" },
    items: [
      {
        id: "room1", badge: "1", label: "Consultation", title: "Room 1 · Doctor consultation",
        text: "The doctor's consultation room. A desk with two chairs, wall shelves, and the skin analyser against the wall.",
        pending: true, before: "img/rooms/room1-before.jpg", versions: [["img/rooms/room1-after.jpg", "Proposal"]],
        marker: { x: 7.6, y: 50, n: "01" },
        equipment: [EQ.janus],
        fitout: ["Consultation desk", "2 armchairs", "Wall shelves", "Screen on the wall", "Plants"],
      },
      {
        id: "room2", badge: "2", label: "NeoSkin", title: "Room 2 · Face treatments",
        text: "A face treatment room built around one reclining treatment bed, with the NeoSkin cart beside it and a sculpted wall panel behind.",
        pending: true, before: "img/rooms/room2-before.jpg", versions: [["img/rooms/room2-after.jpg", "Proposal"]],
        marker: { x: 16.4, y: 48.1, n: "02" },
        equipment: [EQ.neoskin],
        fitout: ["Reclining treatment bed", "Side armchair", "Wall shelves", "Sculpted wall panel", "Round rug"],
      },
      {
        id: "room3", badge: "3", label: "Body Sculpt", title: "Room 3 · Body treatments",
        text: "A body treatment room with the Body Sculpt machine next to a treatment bed, two rattan armchairs for the waiting time and a relief panel on the wall.",
        pending: true, before: "img/rooms/room3-before.jpg", versions: [["img/rooms/room3-after1.jpg", "Version 1"], ["img/rooms/room3-after2.jpg", "Version 2"]],
        marker: { x: 25.3, y: 47.4, n: "03" },
        equipment: [EQ.bodysculpt],
        fitout: ["Treatment bed", "2 rattan armchairs", "Relief wall panel", "Side table"],
      },
      {
        id: "room4", badge: "4", label: "R-Sona", title: "Room 4 · Face and beauty",
        text: "A twin room with two treatment beds side by side, shelves and plants at the back.",
        pending: true, before: "img/rooms/room4-before.jpg", versions: [["img/rooms/room4-after.jpg", "Proposal"]],
        marker: { x: 34.1, y: 48.1, n: "04" },
        equipment: [EQ.rsona],
        fitout: ["2 treatment beds", "Back wall shelves", "Plants", "Bedside trolley"],
      },
    ],
  },
  {
    id: "cocoon", badge: "3", label: "Cocoons", sub: "Level 4",
    intro: "The treatment cocoons on Level 4 are round wooden domes with one window on the jungle. One machine per cocoon, shown large so you can judge the space around it.",
    ratio: "aspect-[16/9]", before: "img/cocoon/before.jpg", beforeAlt: "Inside an empty cocoon dome today",
    plan: { src: "img/plan/level4.jpg", alt: "Level 4 plan with the cocoons, Red Couch 360 in cocoon 03 and PEMF bed in cocoon 04" },
    items: [
      {
        id: "redcouch", badge: "03", label: "Red Couch 360", title: "Cocoon 03 · Red Couch 360",
        text: "A green cocoon: hanging ferns along the ribs, planted beds of lava rock and moss along the wall, and the red light couch in the middle facing the window.",
        versions: [["img/cocoon/redcouch.jpg", "Jungle"]],
        marker: { x: 67.5, y: 23.8, n: "03" },
        equipment: [EQ.redcouch],
        fitout: ["Hanging ferns and pothos", "Lava rock and moss planters", "Stone water bowl", "2 rattan stools", "Round stone floor pads", "Warm LED strip at the base"],
      },
      {
        id: "pemf", badge: "04", label: "PEMF bed", title: "Cocoon 04 · PEMF bed",
        text: "A calm cocoon around the PEMF bed: a ring of black river pebbles, bonsai and bamboo in stone pots, candles, and red LED lines along the ribs.",
        versions: [["img/cocoon/pemf-red.jpg", "Red LED"], ["img/cocoon/pemf-warm.jpg", "Warm light"]],
        marker: { x: 78.1, y: 32.1, n: "04" },
        equipment: [EQ.pemf],
        fitout: ["Ring of black river pebbles", "Bonsai and bamboo in stone pots", "Round jute rug", "Pillar candles", "Red LED lines on the ribs"],
      },
    ],
  },
];
