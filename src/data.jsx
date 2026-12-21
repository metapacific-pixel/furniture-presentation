// Content for the three spaces. Text rules: short, factual, no em dash.
const M = 56.6; // entrance plan px per metre

export function Arc({ cx, cy, r, a1, a2 }) {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x1, y1] = p(a1), [x2, y2] = p(a2);
  const d = `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`;
  return (<><path d={d} fill="none" stroke="#b07a4f" strokeWidth={0.85 * M} strokeLinecap="round" /><path d={d} fill="none" stroke="#e8d3b5" strokeWidth={0.5 * M} strokeLinecap="round" /></>);
}



const feelPlan = (art) => [
  { id: "art", label: art, d: () => <circle cx={735} cy={225} r={26} fill="#b07a4f" stroke="#fff" strokeWidth={2} /> },
  { id: "sofas", label: "2 curved boucle sofas, one on each side, movable", d: () => (
    <>{[[590, 270, -20], [880, 285, 25]].map(([x, y, r]) => <g key={x} transform={`rotate(${r} ${x} ${y})`}><rect x={x - 65} y={y - 25} width={130} height={50} rx={25} fill="#e8d3b5" stroke="#b07a4f" strokeWidth={4} /></g>)}</>) },
  { id: "tables", label: "2 small round side tables", d: () => (<>{[[660, 300], [810, 310]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={13} fill="#c9a77a" stroke="#fff" strokeWidth={2} />)}</>) },
  { id: "desk", label: "FEEL reception desk, 1.2 m, front left by the column", d: () => <rect x={588} y={486} width={64} height={28} rx={8} fill="#6b5240" transform="rotate(-18 620 500)" /> },
];

export const SECTIONS = [
  {
    id: "entrance", badge: "1", label: "Entrance", sub: "Lobby",
    intro: "The FEEL arrival lounge under the canopy, next to the buggy drop-off. Movable furniture at the back, a small reception at the front left, and a sculpture to photograph on arrival. The Kabana door and the stairs on the left stay clear.",
    ratio: "aspect-[4/3]", before: "img/before.jpg", beforeAlt: "The entrance slab today, empty",
    items: [
      { id: "silhouette", badge: "A", label: "Silhouette", title: "FEEL lobby · Silhouette",
        text: "The FEEL by K-Club welcome. A sliced teak human silhouette stands at the centre as the arrival photo spot, with one curved boucle sofa on each side and a small round table beside each. The 1.2 m reception desk sits at the front left, by the column, so the Kabana door stays clear. All furniture is movable and nothing sits on the open edge where the rain comes in.",
        versions: [["img/feel/entrance-silhouette.jpg", "Sunset"]], plan: feelPlan("Sliced teak silhouette, about 2.7 m") },
      { id: "fingerprint", badge: "B", label: "Fingerprint", title: "FEEL lobby · Fingerprint",
        text: "The same layout with a 3 m fingerprint in sliced teak on a plinth engraved THERE IS ONLY ONE YOU.",
        versions: [["img/feel/entrance-fingerprint.jpg", "Sunset"]], plan: feelPlan("Sliced teak fingerprint, about 3 m") },
      { id: "spiral", badge: "C", label: "Spiral column", title: "FEEL lobby · Spiral column",
        text: "The same layout with a 3.5 m twisting column of sliced teak on a small round plinth. Its small footprint leaves plenty of room to walk around.",
        versions: [["img/feel/entrance-spiral.jpg", "Sunset"]], plan: feelPlan("Sliced teak spiral column, about 3.5 m") },
    ],
  },
  {
    id: "treatment", badge: "2", label: "Treatment rooms", sub: "Level 3",
    intro: "Four rooms on Level 3. Room 1 is the doctor's consultation room. Rooms 2 to 4 share mobile machines.",
    ratio: "aspect-[16/9]",
    items: [
      {
        id: "room1", badge: "1", label: "Consultation", title: "Room 1 · Doctor consultation",
        text: "The doctor's consultation room. A stone desk with light cane chairs that guests can move, the Janus skin analyser on a small fluted teak plinth at table height, a screen on the wall, and the shelves used as a retail display of the FEEL product collection.",
        before: "img/rooms/room1-before.jpg", versions: [["img/rooms/room1-after.jpg", "Proposal"]],
        marker: { x: 7.6, y: 50, n: "01" },
        fitout: ["Stone desk", "3 bentwood cane chairs", "Small fluted teak plinth for the Janus, table height", "FEEL product collection on the shelves", "Wall screen", "Alabaster table lamp", "Relief art panel"],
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
    intro: "The treatment cocoons on Level 4: round wooden domes, one machine per cocoon. Only the HBOT cocoon has a window on the jungle.",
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
        text: "The PEMF cocoons have no window. A clean white and red room: white river stones and gravel, dry bamboo, red LED light at floor level around the stones and around the bed, and no plants.",
        versions: [
          ["img/cocoon/pemf-terrazzo.jpg", "Terrazzo floor", ["Light terrazzo floor around the bed", "White pebble beds with black edging", "Split bamboo wall with warm top light", "2 paper floor lamps", "White boulders", "Red LED ring and line at floor level"]],
          ["img/cocoon/pemf-bamboo.jpg", "Bamboo wall", ["Tall dry bamboo wall", "Raked white gravel and white stones", "2 rattan floor lamps", "2 small ferns in white stone pots", "Round tatami mat", "Wide red LED ring at floor level"]],
          ["img/cocoon/pemf-slats.jpg", "Bamboo slats", ["Split bamboo slat wall with warm top light", "White pebbles and white boulders", "2 paper floor lamps", "Round tatami mat", "Red LED ring at floor level"]],
        ],
        marker: { x: 78.1, y: 32.1, n: "04" },
        fitout: ["White river stones and gravel", "Dry bamboo", "Red LED at floor level", "Floor lamps", "No window, no plants"],
      },
    ],
  },
];
