// Ported from 21st.dev "Animated Tabs" (smoothui, @educalvolpz/animated-tabs), pill variant
// https://21st.dev/@educalvolpz/components/animated-tabs
import { motion, useReducedMotion } from "motion/react";
import { useCallback } from "react";
import { cn } from "./cn";

const SPRING = { bounce: 0.05, duration: 0.25, type: "spring" };

export default function AnimatedTabs({ tabs, activeTab, onChange, layoutId = "tabs", label = "Options", size = "md", className }) {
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

  const lg = size === "lg";
  return (
    <div role="tablist" aria-label={label}
      className={cn("relative flex gap-1 bg-muted p-1", lg ? "w-full rounded-2xl" : "inline-flex max-w-full flex-wrap rounded-[24px]", className)}>
      {tabs.map((t, i) => {
        const active = activeTab === t.id;
        return (
          <button
            key={t.id} id={`${layoutId}-tab-${t.id}`} role="tab" type="button"
            aria-selected={active} tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "relative z-10 flex min-h-[44px] cursor-pointer items-center gap-2 font-semibold transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              lg ? "min-w-0 flex-1 rounded-xl px-3 py-2.5 text-left sm:px-4" : "rounded-full px-4 py-2 text-[15px]",
              active ? "text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span layout layoutId={layoutId} className={cn("absolute inset-0 bg-brand shadow-sm", lg ? "rounded-xl" : "rounded-full")}
                transition={reduce ? { duration: 0 } : SPRING} />
            )}
            <span className={cn("relative z-10 shrink-0 place-items-center rounded-full bg-black/25 tabular-nums", lg ? "hidden size-8 text-[14px] sm:grid" : "grid h-6 min-w-6 px-1 text-[12px]")}>{t.badge}</span>
            {lg ? (
              <span className="relative z-10 min-w-0">
                <span className="block text-[15px] leading-tight sm:text-[17px]">{t.label}</span>
                <span className={cn("block truncate text-[12px] font-medium sm:text-[13px]", active ? "text-white/80" : "text-muted-foreground")}>{t.sub}</span>
              </span>
            ) : (
              <span className="relative z-10">{t.label}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
