"use client";

import { useTheme } from "next-themes";
import { animate } from "motion/mini";
import Image from "next/image";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { SKILLS, TABS, type Category } from "../../data/skills";
import styles from "./Skills.module.css";

const tabColumns = `repeat(${TABS.length}, minmax(0, 1fr))`;
const cardGridClass = "grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:gap-8";
const exitDurationMs = 180;
const enterPauseMs = 110;
const cardStaggerMs = 45;

export default function Skills() {
  const [selection, setSelection] = useState<{ tab: Category; previousTab: Category | null; animateEntrance: boolean }>({
    tab: "languages",
    previousTab: null,
    animateEntrance: false,
  });
  const { tab, previousTab, animateEntrance } = selection;
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const selectedIndex = TABS.findIndex((item) => item.key === tab);
  const { resolvedTheme } = useTheme();

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const outgoingPanel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!outgoingPanel.current) return;

    const exit = animate(
      outgoingPanel.current,
      { opacity: [1, 0], transform: ["translateY(0px)", "translateY(-6px)"] },
      { duration: exitDurationMs / 1000, ease: "easeInOut" },
    );
    let cancelled = false;

    void exit.then(() => {
      if (!cancelled) {
        setSelection((current) => (
          current.previousTab === previousTab ? { ...current, previousTab: null } : current
        ));
      }
    });

    return () => {
      cancelled = true;
      exit.cancel();
    };
  }, [previousTab]);

  const selectTab = (next: Category) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setSelection((current) => {
      if (current.tab === next) return current;

      const outgoingTab = current.previousTab ?? current.tab;
      const animateEntrance = !reduceMotion && next !== outgoingTab;

      return { tab: next, previousTab: animateEntrance ? outgoingTab : null, animateEntrance };
    });
  };

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;

    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % TABS.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + TABS.length) % TABS.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(TABS[next].key);
    tabRefs.current[next]?.focus();
  };

  const renderCards = (category: Category, entering: boolean) => SKILLS
    .filter((skill) => skill.cat === category)
    .map((skill, index) => (
      <button
        key={skill.name}
        type="button"
        aria-label={skill.name}
        aria-pressed={activeSkill === skill.name}
        className={`${styles.tile} ${entering ? styles.card : ""} group relative isolate inline-flex cursor-pointer items-center justify-center
                   rounded-xl border border-transparent p-3 sm:p-4
                   before:pointer-events-none before:absolute before:-inset-px before:-z-10 before:rounded-[inherit]
                   before:border before:border-black/10 before:bg-foreground/5 before:shadow-sm dark:before:border-white/10
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 dark:focus-visible:ring-white/30`}
        style={entering ? { animationDelay: `${exitDurationMs + enterPauseMs + index * cardStaggerMs}ms` } : undefined}
        title={skill.name}
        onClick={() => setActiveSkill((previous) => previous === skill.name ? null : skill.name)}
      >
        <Image
          src={skill.darkSrc && resolvedTheme === "dark" ? skill.darkSrc : skill.src}
          alt={skill.name}
          width={80}
          height={80}
          loading="lazy"
          className="object-contain h-20 w-20 select-none pointer-events-none
                     motion-safe:transition-[filter,opacity] motion-safe:duration-300 ease-out
                     grayscale contrast-75 opacity-70
                     group-hover:grayscale-0 group-hover:opacity-100 group-hover:contrast-100
                     group-focus-visible:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:contrast-100
                     group-aria-pressed:grayscale-0 group-aria-pressed:opacity-100 group-aria-pressed:contrast-100"
        />
      </button>
    ));

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="text-foreground md:w-[100%] border-t border-black/10 dark:border-white/10"
    >
      <div className="px-8 py-15 md:py-20 lg:flex lg:items-start lg:gap-12 border-t border-black/10 dark:border-white/10">
        {/* Left: intro (fixed-ish width) */}
        <div className="space-y-4 shrink lg:basis-[32ch] lg:flex-none lg:shrink-0">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            What I&apos;ve learned so far
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Over the span of my journey, I&apos;ve explored within a range of
            technologies, from low-level languages to modern web frameworks.
          </p>
          <p className="font-light text-foreground/50">
            Use the filters to see the tech stacks I&apos;ve worked with!
          </p>
        </div>

        {/* Right: filters + grid (takes remaining space) */}
        <div className="mt-8 lg:mt-0 lg:flex-1 lg:min-w-0 space-y-6">
          <div className="mx-auto w-[80vw] overflow-x-auto rounded-2xl border border-black/10 bg-foreground/5 [scrollbar-width:none] md:w-full dark:border-white/10">
            <div
              role="tablist"
              aria-label="Filter skills"
              className="relative grid min-w-60 isolate p-1"
              style={{ gridTemplateColumns: tabColumns }}
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-1 grid" style={{ gridTemplateColumns: tabColumns }}>
                <span
                  className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ translate: `${selectedIndex * 100}%` }}
                >
                  <span className="mx-auto block size-full max-w-28 rounded-xl border border-black/10 bg-background shadow-sm dark:border-white/10" />
                </span>
              </div>
              {TABS.map((t, i) => {
                const selected = tab === t.key;
                return (
                  <button
                    key={t.key}
                    id={`skills-tab-${t.key}`}
                    type="button"
                    role="tab"
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    aria-selected={selected}
                    aria-controls="skills-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(t.key)}
                    onKeyDown={(event) => handleTabKey(event, i)}
                    className="relative cursor-pointer rounded-xl py-1.5 text-sm font-medium whitespace-nowrap text-foreground/75
                               hover:text-foreground focus-visible:-outline-offset-2 aria-selected:text-foreground
                               motion-safe:transition-colors"
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="relative isolate">
            {previousTab !== null && (
              <div
                ref={outgoingPanel}
                aria-hidden="true"
                inert
                className={`${cardGridClass} pointer-events-none absolute inset-0 content-start overflow-clip opacity-0 motion-reduce:hidden`}
              >
                {renderCards(previousTab, false)}
              </div>
            )}
            <div
              key={tab}
              id="skills-panel"
              role="tabpanel"
              aria-labelledby={`skills-tab-${tab}`}
              className={`${cardGridClass} relative`}
            >
              {renderCards(tab, animateEntrance)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
