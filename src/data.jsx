// Content for the three spaces. Text rules: short, factual, no em dash.
const M = 56.6; // entrance plan px per metre

export function Arc({ cx, cy, r, a1, a2 }) {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x1, y1] = p(a1), [x2, y2] = p(a2);
  const d = `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`;
  return (<><path d={d} fill="none" stroke="#b07a4f" strokeWidth={0.85 * M} strokeLinecap="round" /><path d={d} fill="none" stroke="#e8d3b5" strokeWidth={0.5 * M} strokeLinecap="round" /></>);
}



// FEEL lobby under the bamboo canopy: counter at the back in the middle, two curved sofas in a V around a root coffee table, four small stools
const feelPlan = (styled) => [
  ...(styled ? [{ id: "rug", label: "Round jute rug, about 3.2 m across, under the sofas", d: () => <circle cx={712} cy={345} r={92} fill="#d9c4a0" fillOpacity={0.35} stroke="#d9c4a0" strokeWidth={3} strokeDasharray="7 5" /> }] : []),
  { id: "desk", label: "FEEL reception counter, 1.2 m, at the back in the middle", d: () => (
    <g transform="rotate(-10 715 203)"><rect x={681} y={185} width={68} height={37} rx={14} fill="#6b5240" stroke="#fff" strokeWidth={2} /></g>) },
  ...(styled ? [{ id: "statues", label: "2 carved Balinese dancer statues, one on each side of the counter", d: () => (<>{[[655, 218], [778, 200]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={9} fill="#efe7dc" stroke="#b07a4f" strokeWidth={3} />)}</>) }] : []),
  { id: "sofas", label: "2 curved boucle sofas in a V, 2.4 m each, movable", d: () => (
    <>{["M565,290 Q572,365 645,402", "M862,298 Q848,370 776,398"].map((d) => <g key={d}><path d={d} fill="none" stroke="#b07a4f" strokeWidth={52} strokeLinecap="round" /><path d={d} fill="none" stroke="#e8d3b5" strokeWidth={44} strokeLinecap="round" /></g>)}</>) },
  { id: "table", label: "Teak root coffee table with a round glass top, about 1 m", d: () => <circle cx={712} cy={340} r={28} fill="#c9a77a" fillOpacity={0.55} stroke="#efe7dc" strokeWidth={3} /> },
  { id: "stools", label: "4 small round teak stools, also used as side tables", d: () => (<>{[[618, 262], [808, 272], [690, 432], [735, 430]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={11} fill="#c9a77a" stroke="#fff" strokeWidth={2} />)}</>) },
];

export const SECTIONS = [
  {
    id: "entrance", badge: "1", label: "Entrance", sub: "Lobby",
    intro: "The FEEL arrival lounge under a bamboo canopy, next to the buggy drop-off. The FEEL counter stands at the back in the middle. Two curved sofas form a V in front of it, around a teak root coffee table, with four small teak stools. The front stays open, and the Kabana door and the stairs on the left stay clear.",
    ratio: "aspect-[4/3]", before: "img/before.webp?v=18", beforeAlt: "The entrance slab today, empty",
    items: [
      { id: "styled", badge: "A", label: "Styled", title: "FEEL lobby · Bamboo pavilion, styled",
        text: "The bamboo pavilion dressed for arrival: a round jute rug under the sofas, a teak root coffee table with a glass top and a bowl of frangipani, brown and cream cushions, two carved Balinese dancer statues on each side of the counter and small objects on the stools. All furniture is movable and nothing sits on the open edge where the rain comes in.",
        versions: [["img/feel/entrance-bamboo-styled.webp?v=18", "Afternoon"]], downloads: [["files/FEEL_reception_counter_order_sheet_EN.pdf?v=18", "FEEL reception counter", "Order sheet, PDF, 4 pages"], ["files/FEEL_curved_sofa_order_sheet_EN.pdf?v=18", "Curved boucle sofa", "Order sheet, PDF, 3 pages"], ["files/FEEL_teak_stool_order_sheet_EN.pdf?v=18", "Round teak stool", "Order sheet, PDF, 2 pages"], ["files/FEEL_order_list_lobby_cocoon.xlsx?v=18", "Order list, lobby and cocoon", "Excel, all items in one file"]], plan: feelPlan(true) },
      { id: "simple", badge: "B", label: "Simple", title: "FEEL lobby · Bamboo pavilion, simple",
        text: "The same bamboo pavilion kept bare: the FEEL counter, the two curved sofas, the root coffee table and the four teak stools. No rug, no statues. All furniture is movable and nothing sits on the open edge where the rain comes in.",
        versions: [["img/feel/entrance-bamboo-simple.webp?v=18", "Afternoon"]], downloads: [["files/FEEL_reception_counter_order_sheet_EN.pdf?v=18", "FEEL reception counter", "Order sheet, PDF, 4 pages"], ["files/FEEL_curved_sofa_order_sheet_EN.pdf?v=18", "Curved boucle sofa", "Order sheet, PDF, 3 pages"], ["files/FEEL_teak_stool_order_sheet_EN.pdf?v=18", "Round teak stool", "Order sheet, PDF, 2 pages"], ["files/FEEL_order_list_lobby_cocoon.xlsx?v=18", "Order list, lobby and cocoon", "Excel, all items in one file"]], plan: feelPlan(false) },
    ],
  },
  {
    id: "treatment", badge: "2", label: "Treatment rooms", sub: "Level 3",
    intro: "Four rooms on Level 3. Room 1 is the doctor's consultation room. Rooms 2 to 4 share mobile machines.",
    ratio: "aspect-[16/9]",
    items: [
      {
        id: "room1", badge: "1", label: "Consultation", title: "Room 1 · Doctor consultation",
        text: "The doctor's consultation room. A long stone desk with light cane chairs that guests can move and the Janus skin analyser on its end, where the guest sits on a small stool or an exam chair with knees under the table, a screen on the wall, and the shelves used as a retail display of the FEEL product collection.",
        before: "img/rooms/room1-before.webp?v=18", versions: [["img/rooms/room1-after.webp?v=18", "Stool"], ["img/rooms/room1-after-c.webp?v=18", "Exam chair"]],
        downloads: [["files/FEEL_exam_chair_production_sheet_EN.pdf?v=18", "FEEL exam chair", "Production sheet, PDF, 4 pages"]],
        marker: { x: 7.6, y: 50, n: "01" },
        fitout: ["Long stone desk with the Janus on its end", "Bentwood cane chairs", "Small upholstered stool or swivel exam chair for the Janus", "FEEL product collection on the shelves", "Wall screen", "Alabaster table lamp", "Relief art panel"],
      },
      {
        id: "room2", badge: "2", label: "NeoSkin", title: "Room 2 · Face treatments",
        text: "A face treatment room: a sculpted lounger in the middle, the NeoSkin on a wood trolley beside it, an armchair on a round rug, and the stone basin kept in its corner.",
        before: "img/rooms/room2-before.webp?v=18", versions: [["img/rooms/room2-after.webp?v=18", "Proposal"]],
        marker: { x: 16.4, y: 48.1, n: "02" },
        fitout: ["Sculpted treatment lounger", "Wood trolley for the machine", "Therapist stool", "Armchair on a round rug", "2 fluted side tables", "Low wood bench", "Wall shelves", "Relief art panel", "Wood wall sculpture", "FEEL by K-Club sign"],
      },
      {
        id: "room3", badge: "3", label: "Body Sculpt", title: "Room 3 · Body treatments",
        text: "A bright body treatment room: the Body Sculpt machine, a sculpted lounger under a wave relief, one rattan armchair with a small table, and the stone basin left clear in its corner.",
        before: "img/rooms/room3-before.webp?v=18",
        versions: [
          ["img/rooms/room3-a.webp?v=18", "Layout A"],
          ["img/rooms/room3-b.webp?v=18", "Layout B", ["Sculpted treatment lounger", "Therapist stool", "Product shelf", "1 rattan armchair", "Fluted side table", "Wave relief panel", "Palm in a stone pot", "FEEL by K-Club sign"]],
        ],
        marker: { x: 25.3, y: 47.4, n: "03" },
        fitout: ["Sculpted treatment lounger", "Therapist stool", "Product trolley", "1 rattan armchair", "Fluted side table", "Round jute rug", "Wave relief panel", "Wood wall sculpture", "FEEL by K-Club sign"],
      },
      {
        id: "room4", badge: "4", label: "R-Sona", title: "Room 4 · Face and beauty",
        text: "A twin room built around the existing stone counter and shelves: two treatment beds side by side, small wood trolleys, towels and products on the shelves.",
        before: "img/rooms/room4-before.webp?v=18", versions: [["img/rooms/room4-after.webp?v=18", "Proposal"]],
        marker: { x: 34.1, y: 48.1, n: "04" },
        fitout: ["2 treatment beds", "3 wood trolleys", "Towels and products on the shelves", "Alabaster lamp", "Plant in a stone vase", "FEEL by K-Club sign"],
      },
    ],
  },
  {
    id: "cocoon", badge: "3", label: "Cocoons", sub: "Level 4",
    intro: "The treatment cocoons on Level 4: round wooden domes, one machine per cocoon.",
    ratio: "aspect-[16/9]", before: "img/cocoon/before.webp?v=18", beforeAlt: "Inside an empty cocoon dome today",
    items: [
      {
        id: "redcouch", badge: "03", label: "Red Couch", title: "Cocoon 03 · Red Couch",
        text: "The Red Couch cocoon with the jungle view, in the same fit-out as the PEMF cocoon: rattan cane on the walls, a warm wood ceiling with a red glow along its edge, a light wood floor and a band of white pebbles along the wall with a red LED line. The Red Couch stands in the middle, facing the window. Three bonsai trees in stone pots on moss, and a teak bench with towels and incense.",
        versions: [["img/cocoon/redcouch-bonsai.webp?v=18", "Bonsai and bench"]],
        marker: { x: 67.5, y: 23.8, n: "03" },
        fitout: ["Rattan cane on the walls", "Wood ceiling with a red glow", "Light wood floor", "White pebbles along the wall", "Red LED line at floor level", "3 bonsai trees in stone pots on moss", "Teak bench with towels and incense", "Jungle window"],
      },
      {
        id: "pemf", badge: "04", label: "PEMF bed", title: "Cocoon 04 · PEMF bed",
        text: "The PEMF cocoon with the jungle view. Kept very simple: rattan cane on the walls, a light wood floor and a band of white pebbles along the wall with a red LED line. Three versions: bonsai trees and a teak bench under the wood ceiling, or two paper floor lamps and a small incense table, with the wood ceiling or with rattan all the way to the top.",
        versions: [
          ["img/cocoon/pemf-bonsai.webp?v=18", "Bonsai and bench", ["Rattan cane on the walls", "Wood ceiling with a red glow", "Light wood floor", "White pebbles along the wall", "Red LED line at floor level", "3 bonsai trees in stone pots on moss", "Teak bench with towels and incense", "Jungle window"]],
          ["img/cocoon/pemf-woodceiling.webp?v=18", "Wood ceiling"],
          ["img/cocoon/pemf-rattan-a.webp?v=18", "Rattan to the top"],
        ],
        marker: { x: 78.1, y: 32.1, n: "04" },
        fitout: ["Rattan cane on the walls", "Light wood floor", "White pebbles along the wall", "Red LED line at floor level", "2 paper floor lamps", "Small wood table with incense", "Jungle window"],
        downloads: [["files/FEEL_PEMF_cocoon_shopping_list_EN.pdf?v=18", "PEMF cocoon fit-out", "Pebble bags, LED, lamps and incense table, PDF, 2 pages"], ["files/FEEL_order_list_lobby_cocoon.xlsx?v=18", "Order list, lobby and cocoon", "Excel, all items in one file"]],
      },
    ],
  },
];
