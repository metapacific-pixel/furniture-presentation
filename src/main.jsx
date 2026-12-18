import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import AnimatedTabs from "./ui/animated-tabs";
import { BeforeAfterCard } from "./ui/before-after-card";
import HoverExpand from "./ui/hover-expand";
import { cn } from "./ui/cn";
import { SECTIONS } from "./data";

const M = 56.6;

/* ---------- Entrance: interactive furniture plan ---------- */
function EntrancePlan({ item, hot, setHot }) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-border bg-muted p-2">
        <svg viewBox="360 120 800 560" className="block h-auto w-full" role="img" aria-label={`Plan, option ${item.badge}`}>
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
          {item.plan.map((it) => (
            <motion.g key={item.id + it.id} onMouseEnter={() => setHot(it.id)} onMouseLeave={() => setHot(null)} style={{ cursor: "pointer" }}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: hot && hot !== it.id ? 0.25 : 1, scale: 1 }} transition={{ duration: 0.25 }}>
              {it.d()}
            </motion.g>
          ))}
        </svg>
      </div>
      <div>
        <h3 className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Furniture</h3>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {item.plan.map((it) => (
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
    </div>
  );
}

/* ---------- Floor plan with the active room ---------- */
function WherePlan({ plan, items, active, onPick }) {
  const reduce = useReducedMotion();
  return (
    <figure className="m-0">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-[#e9e6e1]">
        <img src={plan.src} alt={plan.alt} className="block h-auto w-full" draggable={false} />
        {items.map((it) => {
          const on = it.id === active.id;
          return (
            <button key={it.id} type="button" onClick={() => onPick(it.id)} aria-label={`Show ${it.title}`} aria-current={on}
              className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:size-11"
              style={{ left: `${it.marker.x}%`, top: `${it.marker.y}%` }}>
              {on && !reduce && (
                <motion.span aria-hidden className="absolute inset-0 rounded-full border-[3px] border-brand"
                  initial={{ scale: 0.7, opacity: 1 }} animate={{ scale: 1.6, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }} />
              )}
              <span aria-hidden className={cn("size-7 rounded-full border-[3px] sm:size-9 transition-colors", on ? "border-brand bg-brand/25" : "border-transparent")} />
            </button>
          );
        })}
      </div>
      <figcaption className="mt-2 text-[13px] text-muted-foreground">Tap a number on the plan to jump to that room. Plan: K-Club wellness concept design, machine locations.</figcaption>
    </figure>
  );
}

/* ---------- Equipment ---------- */
function Equipment({ item }) {
  return (
    <div className="mt-8">
      <h3 className="m-0 mb-3 text-[13px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Equipment</h3>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-start">
        {item.equipment.map((eq) => (
          <article key={eq.name} className="group overflow-hidden rounded-2xl border border-border bg-muted">
            <div className="aspect-[4/3] overflow-hidden bg-white">
              <img src={eq.img} alt={eq.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
            </div>
            <div className="p-4">
              <p className="m-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-brand">Machine · {eq.maker}</p>
              <h4 className="m-0 mt-1 text-[20px] font-extrabold leading-tight">{eq.name}</h4>
              <p className="m-0 mt-2 text-[15px] text-muted-foreground">{eq.what}</p>
              <p className="m-0 mt-3 text-[12px] text-muted-foreground">Source:{" "}
                {eq.src[1] ? <a href={eq.src[1]} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-2 hover:decoration-brand">{eq.src[0]}</a> : eq.src[0]}
              </p>
            </div>
          </article>
        ))}
        <div className="rounded-2xl border border-border bg-muted p-4">
          <p className="m-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-brand">Furniture and finishes</p>
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
            {item.fitout.map((f, i) => (
              <motion.li key={f} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.25 }}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-[14px]">{f}</motion.li>
            ))}
          </ul>
          <p className="m-0 mt-4 text-[13px] text-muted-foreground">As seen in the render. Quantities and suppliers to confirm.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Version chips (when a room has more than one render) ---------- */
function Versions({ versions, shown, setShown }) {
  if (versions.length < 2) return null;
  return (
    <div role="group" aria-label="Versions" className="mt-3 flex flex-wrap gap-2">
      {versions.map(([src, label]) => (
        <button key={src} type="button" aria-pressed={shown === src} onClick={() => setShown(src)}
          className={cn("min-h-[44px] rounded-full border px-4 text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            shown === src ? "border-brand bg-brand/15 text-foreground" : "border-border bg-muted text-muted-foreground hover:text-foreground")}>
          {label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Routing: #section/item ---------- */
function parseHash() {
  const [s, i] = location.hash.replace("#", "").split("/");
  const sec = SECTIONS.find((x) => x.id === s) || SECTIONS[0];
  const it = sec.items.find((x) => x.id === i) || sec.items[0];
  return [sec.id, it.id];
}

function App() {
  const [[secId, itemId], setRoute] = useState(parseHash);
  const sec = SECTIONS.find((s) => s.id === secId);
  const item = sec.items.find((i) => i.id === itemId);
  const [shown, setShown] = useState(item.versions[0][0]);
  const [showAlts, setShowAlts] = useState(false);
  const [hot, setHot] = useState(null);

  const go = (s, i) => {
    const S = SECTIONS.find((x) => x.id === s);
    setRoute([s, i || S.items[0].id]);
  };
  useEffect(() => {
    setShown(item.versions[0][0]); setShowAlts(false); setHot(null);
    const h = `#${secId}/${itemId}`;
    if (location.hash !== h) history.replaceState(null, "", h);
  }, [secId, itemId]);
  useEffect(() => { const h = () => setRoute(parseHash()); addEventListener("hashchange", h); return () => removeEventListener("hashchange", h); }, []);

  const altImgs = (item.alts || []).map(([id]) => `img/${id}.jpg`);
  const current = item.versions.some(([s]) => s === shown) || altImgs.includes(shown) ? shown : item.versions[0][0];
  const before = item.before || sec.before;
  const versionLabel = item.versions.find(([s]) => s === current)?.[1];
  const afterLabel = sec.id === "entrance" ? `Option ${item.badge}` : "Proposal";
  const altItems = (item.alts || []).map(([id, title, description]) => ({ id: `img/${id}.jpg`, title, description, image: `img/${id}.jpg` }));

  return (
    <main className="mx-auto max-w-[1100px] px-4 pb-16 pt-8 font-sans">
      <header className="mb-6">
        <p className="m-0 text-[14px] font-semibold text-brand">K-Club Ubud · Wellness fit-out</p>
        <h1 className="m-0 mt-1 text-[clamp(30px,5vw,48px)] font-extrabold leading-[1.05]">Before and after, space by space</h1>
        <p className="m-0 mt-3 max-w-[660px] text-[16px] text-muted-foreground">Pick a space, then a room. Drag the slider to compare the space today with the proposal. Each room lists the machine and the furniture it needs.</p>
      </header>

      <nav aria-label="Spaces" className="sticky top-0 z-40 -mx-4 bg-background/90 px-4 pb-3 pt-3 backdrop-blur">
        <AnimatedTabs tabs={SECTIONS} activeTab={secId} onChange={(s) => go(s)} layoutId="sec" label="Spaces" size="lg" />
      </nav>

      <AnimatePresence mode="wait">
        <motion.div key={secId} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
          <p className="m-0 mb-4 mt-2 max-w-[760px] text-[15px] text-muted-foreground">{sec.intro}</p>
          <AnimatedTabs tabs={sec.items} activeTab={itemId} onChange={(i) => go(secId, i)} layoutId={`sub-${secId}`} label={`${sec.label}: rooms`} className="mb-4" />
        </motion.div>
      </AnimatePresence>

      {item.pending ? (
        <div className={cn("grid w-full place-items-center rounded-2xl border border-dashed border-border bg-muted p-6 text-center", sec.ratio)}>
          <div>
            <p className="m-0 text-[18px] font-bold">Renders on the way</p>
            <p className="m-0 mt-1 text-[14px] text-muted-foreground">The before and after images for this room are being added.</p>
          </div>
        </div>
      ) : (
        <BeforeAfterCard
          beforeSrc={before} afterSrc={current} ratio={sec.ratio}
          beforeLabel="Today" afterLabel={versionLabel && item.versions.length > 1 ? `${afterLabel} · ${versionLabel}` : afterLabel}
          beforeAlt={item.beforeAlt || sec.beforeAlt || `${item.title} today`} afterAlt={`AI render, ${item.title}`}
          defaultPosition={sec.id === "entrance" ? 62 : 55}
          caption="AI renders, design proposals only. Drag, click or use the arrow keys."
        />
      )}
      {!item.pending && <Versions versions={item.versions} shown={current} setShown={setShown} />}

      <AnimatePresence mode="wait">
        <motion.section key={secId + itemId} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
          {sec.id === "entrance" ? (
            <>
              <h2 className="m-0 mt-7 text-[28px] font-extrabold leading-tight">{item.badge} · {item.title}</h2>
              <p className="m-0 mb-5 mt-2 max-w-[720px] text-muted-foreground">{item.text}</p>
              <EntrancePlan item={item} hot={hot} setHot={setHot} />
              {altItems.length > 0 && (
                <>
                  <button type="button" aria-expanded={showAlts} onClick={() => setShowAlts((v) => !v)}
                    className="mt-6 min-h-[44px] rounded-full border border-border bg-muted px-5 text-[15px] font-semibold text-foreground hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {showAlts ? "Hide other versions" : `See other versions (${altItems.length})`}
                  </button>
                  <AnimatePresence>
                    {showAlts && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <p className="m-0 mb-3 mt-4 text-[14px] text-muted-foreground">Click a version to load it into the comparison slider above.</p>
                        <HoverExpand items={altItems} selectedId={current} onSelect={(it) => { setShown(it.image); scrollTo({ top: 0, behavior: "smooth" }); }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </>
          ) : (
            <>
              <div className="mt-7 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-start">
                <div>
                  <h2 className="m-0 text-[28px] font-extrabold leading-tight">{item.title}</h2>
                  <p className="m-0 mt-2 text-muted-foreground">{item.text}</p>
                </div>
                <WherePlan plan={sec.plan} items={sec.items} active={item} onPick={(i) => go(secId, i)} />
              </div>
              <Equipment item={item} />
            </>
          )}
        </motion.section>
      </AnimatePresence>

      <footer className="mt-14 border-t border-border pt-5 text-[13px] text-muted-foreground">
        AI renders made for this proposal; they show intent, not final finishes. Machine names follow the K-Club wellness machine list and the Level 3 and Level 4 machine location plans. Final models and suppliers to confirm before ordering.
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
