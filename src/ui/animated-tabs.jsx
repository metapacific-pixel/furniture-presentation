// Ported from 21st.dev "Animated Tabs" (smoothui, @educalvolpz/animated-tabs), pill variant
// https://21st.dev/@educalvolpz/components/animated-tabs
import { motion, useReducedMotion } from "motion/react";
import { useCallback } from "react";
import { cn } from "./cn";

const SPRING = { bounce: 0.05, duration: 0.25, type: "spring" };

export default function AnimatedTabs({ tabs, activeTab, onChange, layoutId = "tabs", className }) {
  const reduce = useReducedMotion();
  const onKey = useCallback((e, i) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    onChange(tabs[n].id);
    document.getElementById(`${layoutId}-tab-${tabs[n].id}`)?.focus();
  }, [tabs, onChange, layoutId]);

  return (
    <div role="tablist" aria-label="Options" className={cn("relative inline-flex flex-wrap gap-1 rounded-full bg-muted p-1", className)}>
      {tabs.map((t, i) => {
        const active = activeTab === t.id;
        return (
          <button
            key={t.id} id={`${layoutId}-tab-${t.id}`} role="tab" type="button"
            aria-selected={active} tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "relative z-10 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active ? "text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span layout layoutId={layoutId} className="absolute inset-0 rounded-full bg-brand shadow-sm"
                transition={reduce ? { duration: 0 } : SPRING} />
            )}
            <span className="relative z-10 grid size-6 place-items-center rounded-full bg-black/25 text-[13px]">{t.letter}</span>
            <span className="relative z-10">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
