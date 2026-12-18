// Ported from 21st.dev "Image Comparison Slider" (@wensity/before-after-card)
// https://21st.dev/@wensity/components/before-after-card
import * as React from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, animate } from "framer-motion";
import { cn } from "./cn";

const KEY_STEP = 2;
const EASE_OUT = [0.23, 1, 0.32, 1];
const clamp01 = (n) => Math.min(1, Math.max(0, n));

export function BeforeAfterCard({
  afterSrc, beforeSrc, afterAlt = "After", beforeAlt = "Before",
  beforeLabel = "Before", afterLabel = "After", caption,
  defaultPosition = 50, showPercent = true, autoDemo = true, ratio = "aspect-[4/3]", className,
}) {
  const reduceMotion = useReducedMotion();
  const frameRef = React.useRef(null);
  const percentRef = React.useRef(null);
  const dragging = React.useRef(false);
  const demoControls = React.useRef(null);
  const wipe = useMotionValue(clamp01(defaultPosition / 100));
  const [a11yValue, setA11yValue] = React.useState(Math.round(defaultPosition));
  const [pressed, setPressed] = React.useState(false);

  useMotionValueEvent(wipe, "change", (v) => {
    const pct = Math.round(clamp01(v) * 100);
    if (percentRef.current) percentRef.current.textContent = String(pct);
    if (!dragging.current) setA11yValue(pct);
  });

  // Replay the hint scrub each time the "after" image changes (option switch).
  React.useEffect(() => {
    if (!autoDemo || reduceMotion) return;
    const from = clamp01(defaultPosition / 100);
    demoControls.current = animate(wipe, [from, Math.min(1, from + 0.22), from], {
      duration: 1.65, times: [0, 0.55, 1], ease: EASE_OUT, delay: 0.35,
    });
    return () => { demoControls.current?.stop(); demoControls.current = null; };
  }, [afterSrc, beforeSrc, autoDemo, reduceMotion, defaultPosition, wipe]);

  const clipPath = useTransform(wipe, (v) => `inset(0 ${100 - clamp01(v) * 100}% 0 0)`);
  const handleLeft = useTransform(wipe, (v) => `${clamp01(v) * 100}%`);

  const stopDemo = () => { demoControls.current?.stop(); demoControls.current = null; };
  const commit = (n) => wipe.set(clamp01(n));
  const setFromPointer = (x) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (r && r.width > 0) commit((x - r.left) / r.width);
  };
  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    stopDemo(); dragging.current = true; setPressed(true);
    e.currentTarget.setPointerCapture(e.pointerId); setFromPointer(e.clientX);
  };
  const onPointerMove = (e) => { if (dragging.current) setFromPointer(e.clientX); };
  const endDrag = (e) => {
    if (!dragging.current) return;
    dragging.current = false; setPressed(false);
    setA11yValue(Math.round(clamp01(wipe.get()) * 100));
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onKeyDown = (e) => {
    const c = wipe.get(); let n = null;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = c - KEY_STEP / 100;
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") n = c + KEY_STEP / 100;
    else if (e.key === "Home") n = 0; else if (e.key === "End") n = 1;
    if (n === null) return; e.preventDefault(); stopDemo(); commit(n);
  };

  return (
    <figure className={cn("w-full", className)}>
      <div
        ref={frameRef} role="slider" tabIndex={0}
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={a11yValue}
        aria-valuetext={`${a11yValue}% proposal`} aria-label="Compare today and the proposal"
        onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={endDrag} onPointerCancel={endDrag} onKeyDown={onKeyDown}
        className={cn(
          "relative isolate w-full overflow-hidden", ratio, " rounded-2xl bg-[#0a0a0b] outline-none",
          "ring-1 ring-white/10 [box-shadow:0_1px_2px_rgba(0,0,0,.5),0_28px_56px_-28px_rgba(0,0,0,.85)]",
          "focus-visible:ring-2 focus-visible:ring-brand cursor-ew-resize touch-none select-none",
        )}
      >
        <div className="absolute inset-0">
          <img key={beforeSrc} src={beforeSrc} alt={beforeAlt} draggable={false} decoding="async" className="h-full w-full object-cover" />
        </div>
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <motion.img
            key={afterSrc} src={afterSrc} alt={afterAlt} draggable={false} decoding="async"
            className="h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          />
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.35)_0%,transparent_28%,transparent_75%,rgba(0,0,0,.18)_100%)]" />
        <span className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 rounded-full bg-black/60 px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-white">{beforeLabel}</span>
        <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 rounded-full bg-brand px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-white">{afterLabel}</span>
        <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white [box-shadow:0_0_12px_rgba(0,0,0,.35)]" style={{ left: handleLeft, x: "-50%" }} />
        <motion.div className="pointer-events-none absolute z-30" style={{ left: handleLeft, top: "50%", x: "-50%", y: "-50%" }}>
          <motion.div
            animate={{ scale: pressed ? 0.92 : 1 }} transition={{ duration: 0.12, ease: EASE_OUT }}
            className="relative flex size-11 items-center justify-center rounded-full bg-white text-neutral-800 ring-1 ring-black/5 [box-shadow:0_1px_2px_rgba(0,0,0,.22),0_8px_22px_-6px_rgba(0,0,0,.55)]"
          >
            <svg width={16} height={12} viewBox="0 0 16 12" fill="none" aria-hidden>
              <path d="M1.25 6L5.75 1.75V10.25L1.25 6Z" fill="currentColor" />
              <path d="M14.75 6L10.25 1.75V10.25L14.75 6Z" fill="currentColor" />
            </svg>
            {showPercent ? (
              <span ref={percentRef} className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-white">{a11yValue}</span>
            ) : null}
          </motion.div>
        </motion.div>
      </div>
      {caption ? <figcaption className="mt-2 px-1 text-[13px] text-muted-foreground">{caption}</figcaption> : null}
    </figure>
  );
}
