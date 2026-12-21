// Ported from 21st.dev "Hover Expand" (smoothui, @educalvolpz/hover-expand)
// https://21st.dev/@educalvolpz/components/hover-expand
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "./cn";

export default function HoverExpand({ items, selectedId, onSelect, className }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hoverDevice, setHoverDevice] = useState(false);
  const refs = useRef([]);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setHoverDevice(mq.matches);
    const h = (e) => setHoverDevice(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  useEffect(() => setActive(0), [items]);
  const spring = reduce ? { duration: 0 } : { bounce: 0.1, duration: 0.25, type: "spring" };

  return (
    <div role="group" aria-label="Other versions" className={cn("flex h-[300px] w-full flex-row gap-2 sm:h-[380px]", className)}>
      {items.map((it, i) => {
        const isActive = i === active;
        const chosen = it.id === selectedId;
        return (
          <motion.button
            key={it.id} type="button" ref={(el) => (refs.current[i] = el)}
            aria-label={`${it.title}: show in the comparison`} aria-pressed={chosen}
            animate={{ flexGrow: isActive ? 4 : 1 }} initial={false} transition={spring}
            style={{ flexBasis: 0 }}
            onMouseEnter={() => hoverDevice && setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => { setActive(i); onSelect(it); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); const n = Math.min(i + 1, items.length - 1); setActive(n); refs.current[n]?.focus(); }
              if (e.key === "ArrowLeft") { e.preventDefault(); const n = Math.max(i - 1, 0); setActive(n); refs.current[n]?.focus(); }
            }}
            className={cn(
              "relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              chosen ? "border-brand border-2" : "border-white/10",
            )}
          >
            <img src={it.image} alt={it.title} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <motion.div
              className="absolute inset-0 flex items-end p-4" transition={spring}
              animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: !isActive ? -90 : 0 }}
            >
              <div className={cn(!isActive && "origin-left whitespace-nowrap")}>
                <p className="text-sm font-semibold text-white">{it.title}{chosen ? " · shown above" : ""}</p>
                {isActive && it.description ? <p className="mt-1 text-xs text-white/80">{it.description}</p> : null}
              </div>
            </motion.div>
          </motion.button>
        );
      })}
    </div>
  );
}
