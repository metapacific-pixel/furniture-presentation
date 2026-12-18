// Content for the three spaces. Text rules: short, factual, no em dash.
const M = 56.6; // entrance plan px per metre

export function Arc({ cx, cy, r, a1, a2 }) {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x1, y1] = p(a1), [x2, y2] = p(a2);
  const d = `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`;
  return (<><path d={d} fill="none" stroke="#b07a4f" strokeWidth={0.85 * M} strokeLinecap="round" /><path d={d} fill="none" stroke="#e8d3b5" strokeWidth={0.5 * M} strokeLinecap="round" /></>);
}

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
    intro: "Four rooms on Level 3. Room 1 is the doctor's consultation room. Rooms 2 to 4 share mobile machines.",
    ratio: "aspect-[16/9]",
    items: [
      {
        id: "room1", badge: "1", label: "Consultation", title: "Room 1 · Doctor consultation",
        text: "The doctor's consultation room. A stone desk with a chair for the doctor and two armchairs for the guest, the skin analyser on a wood plinth, a screen on the wall and open shelves.",
        before: "img/rooms/room1-before.jpg", versions: [["img/rooms/room1-after.jpg", "Proposal"]],
        marker: { x: 7.6, y: 50, n: "01" },
        fitout: ["Stone desk", "Leather desk chair", "2 sage armchairs", "Fluted wood plinth for the analyser", "Wall screen", "Open shelves with decor", "Alabaster table lamp", "Relief art panel"],
      },
      {
        id: "room2", badge: "2", label: "NeoSkin", title: "Room 2 · Face treatments",
        text: "A face treatment room: a sculpted lounger in the middle, the NeoSkin on a wood trolley beside it, an armchair on a round rug, and the stone basin kept in its corner.",
        before: "img/rooms/room2-before.jpg", versions: [["img/rooms/room2-after.jpg", "Proposal"]],
        marker: { x: 16.4, y: 48.1, n: "02" },
        fitout: ["Sculpted treatment lounger", "Wood trolley for the machine", "Therapist stool", "Armchair on a round rug", "2 fluted side tables", "Low wood bench", "Wall shelves", "Relief art panel", "Wood wall sculpture", "FEEL by K-Club sign"],
      },
      {
        id: "room3", badge: "3", label: "Body Sculpt", title: "Room 3 · Body treatments",
        text: "A bright body treatment room: the Body Sculpt machine, a sculpted lounger under a wave relief, one rattan armchair with a small table, and the stone basin left clear in its corner.",
        before: "img/rooms/room3-before.jpg",
        versions: [
          ["img/rooms/room3-a.jpg", "Layout A"],
          ["img/rooms/room3-b.jpg", "Layout B", ["Sculpted treatment lounger", "Therapist stool", "Product shelf", "1 rattan armchair", "Fluted side table", "Wave relief panel", "Palm in a stone pot", "FEEL by K-Club sign"]],
        ],
        marker: { x: 25.3, y: 47.4, n: "03" },
        fitout: ["Sculpted treatment lounger", "Therapist stool", "Product trolley", "1 rattan armchair", "Fluted side table", "Round jute rug", "Wave relief panel", "Wood wall sculpture", "FEEL by K-Club sign"],
      },
      {
        id: "room4", badge: "4", label: "R-Sona", title: "Room 4 · Face and beauty",
        text: "A twin room built around the existing stone counter and shelves: two treatment beds side by side, small wood trolleys, towels and products on the shelves.",
        before: "img/rooms/room4-before.jpg", versions: [["img/rooms/room4-after.jpg", "Proposal"]],
        marker: { x: 34.1, y: 48.1, n: "04" },
        fitout: ["2 treatment beds", "3 wood trolleys", "Towels and products on the shelves", "Alabaster lamp", "Plant in a stone vase", "FEEL by K-Club sign"],
      },
    ],
  },
  {
    id: "cocoon", badge: "3", label: "Cocoons", sub: "Level 4",
    intro: "The treatment cocoons on Level 4: round wooden domes with one window on the jungle, one machine per cocoon.",
    ratio: "aspect-[16/9]", before: "img/cocoon/before.jpg", beforeAlt: "Inside an empty cocoon dome today",
    items: [
      {
        id: "redcouch", badge: "03", label: "Red Couch 360", title: "Cocoon 03 · Red Couch 360",
        text: "A green cocoon with the Red Couch in the middle, facing the window on the jungle, surrounded by plants and a soft red light.",
        versions: [
          ["img/cocoon/redcouch-big.jpg", "Big couch", ["Monstera and palm in clay and stone pots", "Ferns in stone planters", "Hanging pothos", "Round jute rug", "Small wood side table", "Thin red LED line at the base"]],
          ["img/cocoon/redcouch.jpg", "Jungle"],
        ],
        marker: { x: 67.5, y: 23.8, n: "03" },
        fitout: ["Hanging ferns and pothos", "Lava rock and moss planters", "Stone water bowl", "2 rattan stools", "Round stone floor pads", "Warm LED strip at the base"],
      },
      {
        id: "pemf", badge: "04", label: "PEMF bed", title: "Cocoon 04 · PEMF bed",
        text: "A calm cocoon around the PEMF bed: a ring of black river pebbles, bonsai and bamboo in stone pots, candles, and red LED lines along the ribs.",
        versions: [["img/cocoon/pemf-red.jpg", "Red LED"], ["img/cocoon/pemf-warm.jpg", "Warm light"]],
        marker: { x: 78.1, y: 32.1, n: "04" },
        fitout: ["Ring of black river pebbles", "Bonsai and bamboo in stone pots", "Round jute rug", "Pillar candles", "Red LED lines on the ribs"],
      },
    ],
  },
];
