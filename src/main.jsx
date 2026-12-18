import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import AnimatedTabs from "./ui/animated-tabs";
import { BeforeAfterCard } from "./ui/before-after-card";
import HoverExpand from "./ui/hover-expand";
import { cn } from "./ui/cn";

const M = 56.6; // plan px per metre
const BENCH_VARIANTS = [
  ["a-alt1", "Version 2", "Same bench, central bench seat and podium"],
  ["a-alt7", "Long curve", "Long terrazzo curve, ochre cushions, brass tables"],
  ["a-alt2", "Frangipani end", "Tree at the right end, teak tables"],
  ["a-alt3", "Stone & teak", "Natural stone, teak seat, LED under the seat"],
  ["a-alt4", "Rattan pendants", "Woven pendants, rattan poufs, round bench"],
  ["a-alt5", "Microcement", "Olive cushions, fern planter behind"],
  ["a-alt6", "Evening", "LED glow, lanterns, lit ceiling"],
];

const OPTIONS = [
  {
    id: "a", letter: "A", label: "Terrazzo bench & frangipani",
    text: "A built-in white terrazzo bench follows the back of the slab, ochre cushions, a frangipani tree in a round bench at the centre, small brass side tables.",
    alts: BENCH_VARIANTS,
    items: [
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
    id: "b", letter: "B", label: "Tropical round lounge",
    text: "Two curved rattan sofas face each other around a round teak table, large stone planters with palms, lanterns along the edge.",
    alts: [["b-main", "Main version", "Morning light, lanterns"], ["b-alt1", "Golden hour", "Jute rug, rattan pendants"]],
    items: [
      { id: "sofas", label: "2 curved rattan sofas, 8 to 10 seats", d: () => (
        <>{[[730, 145, 215], [670, -35, 35]].map(([cx, a1, a2]) => <Arc key={cx} cx={cx} cy={300} r={125} a1={a1} a2={a2} />)}</>) },
      { id: "table", label: "Round teak table, Ø 1.2 m", d: () => <circle cx={700} cy={300} r={34} fill="#7a5236" stroke="#fff" strokeWidth={2} /> },
      { id: "palms", label: "2 stone planters with palms", d: () => (<>{[[895, 305], [560, 505]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={26} fill="#2f6b45" /><circle cx={x} cy={y} r={10} fill="#6aa06f" /></g>)}</>) },
    ],
  },
  {
    id: "c", letter: "C", label: "Jungle lounge",
    text: "A long low sofa in off-white linen with sage cushions, two dark wood armchairs, two volcanic stone coffee tables. The entrance on the left stays clear.",
    alts: [["c-main", "Main version", "Daylight, left side clear"], ["c-alt1", "Boucle & cane", "Curved boucle sofa, cane armchairs, jute rug"]],
    items: [
      { id: "sofa", label: "Low linen sofa, 5 seats", d: () => <Arc cx={720} cy={470} r={160} a1={235} a2={305} /> },
      { id: "chairs", label: "2 dark wood armchairs", d: () => (<>{[[590, 330, -30], [860, 355, 30]].map(([x, y, r]) => (
        <g key={x} transform={`rotate(${r} ${x} ${y})`}><rect x={x - 24} y={y - 24} width={48} height={48} rx={12} fill="#5a4535" /><rect x={x - 15} y={y - 12} width={30} height={28} rx={8} fill="#efe7da" /></g>))}</>) },
      { id: "tables", label: "2 volcanic stone tables", d: () => (<>{[[680, 350], [770, 355]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={22} fill="#3b3631" stroke="#fff" strokeWidth={2} />)}</>) },
    ],
  },
];

function Arc({ cx, cy, r, a1, a2 }) {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x1, y1] = p(a1), [x2, y2] = p(a2);
  const d = `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`;
  return (<><path d={d} fill="none" stroke="#b07a4f" strokeWidth={0.85 * M} strokeLinecap="round" /><path d={d} fill="none" stroke="#e8d3b5" strokeWidth={0.5 * M} strokeLinecap="round" /></>);
}

function Plan({ option, hot, setHot }) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-border bg-muted p-2">
        <svg viewBox="360 120 800 560" className="block h-auto w-full" role="img" aria-label={`Plan, option ${option.letter}`}>
          <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#c8562e" /></marker></defs>
          <path d="M510,180 C600,130 820,130 965,245 C1040,320 1015,450 940,545 C850,625 720,650 620,625 C520,595 420,545 380,480 C360,380 420,230 510,180Z" fill="none" stroke="#b3a596" strokeDasharray="8 7" opacity=".6" />
          <path d="M600,700 Q700,560 1120,395" fill="none" stroke="#6b6158" strokeWidth={80} opacity=".55" />
          <text x={950} y={505} transform="rotate(-24 950 505)" className="fill-muted-foreground text-[13px] font-semibold">buggy drop-off</text>
          <path d="M517,197 L700,157 L981,276 Q800,470 560,545 L495,545 L495,375 L533,308Z" fill="#1c1713" stroke="#efe7dc" strokeWidth={2.5} />
          <text x={560} y={150} className="fill-[#6aa06f] text-[13px] font-semibold">jungle view ↑</text>
          <text x={905} y={190} className="fill-muted-foreground text-[13px] font-semibold">canopy</text>
          <rect x={395} y={400} width={80} height={120} rx={6} fill="#5b3b2b" />
          <text x={403} y={465} fill="#fff" fontWeight={700} fontSize={14}>KABANA</text>
          <path d="M478,465 L520,465" stroke="#c8562e" strokeWidth={4} markerEnd="url(#ar)" />
          <text x={402} y={540} className="fill-muted-foreground text-[13px] font-semibold">main entrance</text>
          <g transform="translate(468 235) rotate(-62)"><rect x={-26} y={-14} width={52} height={28} fill="none" stroke="#efe7dc" />
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-26 + i * 10.4} y1={-14} x2={-26 + i * 10.4} y2={14} stroke="#efe7dc" />)}</g>
          <text x={380} y={200} className="fill-muted-foreground text-[13px] font-semibold">stairs ↓</text>
          <path d="M520,330 L470,385 L505,540 L560,540 Q520,450 560,330Z" fill="#6aa06f" opacity=".12" />
          <text x={510} y={600} className="fill-[#6aa06f] text-[12px] font-semibold">kept clear</text>
          <line x1={1000} y1={640} x2={1000 + 2 * M} y2={640} stroke="#efe7dc" strokeWidth={3} />
          <text x={1000} y={630} className="fill-muted-foreground text-[13px] font-semibold">2 m</text>
          {[643, 737].map((x, i) => <circle key={x} cx={x} cy={i ? 250 : 245} r={11} fill="none" stroke="#c8562e" strokeWidth={3} />)}
          {option.items.map((it) => (
            <motion.g key={option.id + it.id} onMouseEnter={() => setHot(it.id)} onMouseLeave={() => setHot(null)} style={{ cursor: "pointer" }}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: hot && hot !== it.id ? 0.25 : 1, scale: 1 }}
              transition={{ duration: 0.25 }}>
              {it.d()}
            </motion.g>
          ))}
        </svg>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {option.items.map((it) => (
          <li key={it.id}>
            <button type="button" onMouseEnter={() => setHot(it.id)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(it.id)} onBlur={() => setHot(null)}
              onClick={() => setHot(hot === it.id ? null : it.id)}
              className={cn("min-h-[44px] w-full rounded-xl border px-4 py-2 text-left text-[15px] transition-colors",
                hot === it.id ? "border-brand bg-brand/15 text-foreground" : "border-border bg-muted text-muted-foreground hover:text-foreground")}>
              {it.label}
            </button>
          </li>
        ))}
        <li className="px-1 pt-1 text-[13px] text-muted-foreground">Hover or tap an item to find it on the plan. Red circles: the two pendant lights from the electrical plan.</li>
      </ul>
    </div>
  );
}

function App() {
  const fromHash = () => (OPTIONS.find((o) => "#" + o.id === location.hash) || OPTIONS[0]).id;
  const [tab, setTab] = useState(fromHash);
  const option = OPTIONS.find((o) => o.id === tab);
  const [shown, setShown] = useState(`img/${tab}-main.jpg`);
  const [showAlts, setShowAlts] = useState(false);
  const [hot, setHot] = useState(null);

  useEffect(() => {
    setShown(`img/${tab}-main.jpg`); setShowAlts(false); setHot(null);
    if (location.hash !== "#" + tab) history.replaceState(null, "", "#" + tab);
  }, [tab]);
  useEffect(() => { const h = () => setTab(fromHash()); addEventListener("hashchange", h); return () => removeEventListener("hashchange", h); }, []);

  const altItems = option.alts.map(([id, title, description]) => ({ id: `img/${id}.jpg`, title, description, image: `img/${id}.jpg` }));
  if (tab === "a") altItems.unshift({ id: "img/a-main.jpg", title: "Main version", description: "Golden hour, lit tree", image: "img/a-main.jpg" });

  return (
    <main className="mx-auto max-w-[1100px] px-4 pb-16 pt-8 font-sans">
      <header className="mb-6">
        <p className="m-0 text-[14px] font-semibold text-brand">K-Club Ubud · Kabana entrance</p>
        <h1 className="m-0 mt-1 text-[clamp(30px,5vw,48px)] font-extrabold leading-[1.05]">Three ways to furnish the arrival lounge</h1>
        <p className="m-0 mt-3 max-w-[640px] text-[16px] text-muted-foreground">Drag the slider to compare today's entrance with each proposal. The buggy drop-off, the Kabana door and the stairs on the left stay clear in every option.</p>
      </header>

      <AnimatedTabs tabs={OPTIONS} activeTab={tab} onChange={setTab} className="mb-5" />

      <BeforeAfterCard
        beforeSrc="img/before.jpg" afterSrc={shown}
        beforeLabel="Today" afterLabel={`Option ${option.letter}`}
        beforeAlt="The entrance slab today, empty" afterAlt={`AI render, option ${option.letter}`}
        defaultPosition={62}
        caption="AI renders (Higgsfield), design proposals only. Drag, click or use the arrow keys."
      />

      <AnimatePresence mode="wait">
        <motion.section key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
          <h2 className="m-0 mt-7 text-[28px] font-extrabold leading-tight">{option.letter} · {option.label}</h2>
          <p className="m-0 mb-5 mt-2 max-w-[720px] text-muted-foreground">{option.text}</p>
          <Plan option={option} hot={hot} setHot={setHot} />

          <button type="button" aria-expanded={showAlts} onClick={() => setShowAlts((v) => !v)}
            className="mt-6 min-h-[44px] rounded-full border border-border bg-muted px-5 text-[15px] font-semibold text-foreground hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {showAlts ? "Hide other versions" : `See other versions (${altItems.length})`}
          </button>
          <AnimatePresence>
            {showAlts && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <p className="m-0 mb-3 mt-4 text-[14px] text-muted-foreground">Click a version to load it into the comparison slider above.</p>
                <HoverExpand items={altItems} selectedId={shown} onSelect={(it) => { setShown(it.image); scrollTo({ top: 0, behavior: "smooth" }); }} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
