"use client";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

function animateThemeReveal(root: HTMLElement, radius: number, reverse: boolean) {
  const startScale = 1 / radius;
  const contentFrames: Keyframe[] = [{ offset: 0, transform: `scale(${radius})` }];

  // Counter-scale the captured page so only the round window changes size.
  // Space samples to keep drift below 1/32 of a device pixel at the visible edge.
  const maxDrift = 1 / (32 * window.devicePixelRatio);
  let sampleRadius = 1;
  while (sampleRadius < radius) {
    sampleRadius = Math.min(radius, sampleRadius + 2 * Math.sqrt(maxDrift * sampleRadius));
    contentFrames.push({
      offset: (sampleRadius - 1) / (radius - 1),
      transform: `scale(${radius / sampleRadius})`,
    });
  }

  const timing = {
    duration: Math.min(840, Math.max(460, Math.round(radius / 4.4))),
    easing: "cubic-bezier(0.2, 0.08, 0.8, 0.92)",
    direction: reverse ? "reverse" : "normal",
    fill: "both",
  } satisfies KeyframeAnimationOptions;

  const circle = root.animate([{ transform: `scale(${startScale})` }, { transform: "scale(1)" }], {
    ...timing,
    id: "theme-reveal",
    pseudoElement: "::view-transition-group(theme-dark)",
  });
  const content = root.animate(contentFrames, {
    ...timing,
    pseudoElement: "::view-transition-image-pair(theme-dark)",
  });
  return [circle, content];
}

export function ThemeToggle({ size = 9 }: { size?: 9 | 11 }) {
  
  const SIZE = {
    9: "h-9 w-9",
    11: "h-11 w-11",
  } as const;
  
  const { setTheme } = useTheme();

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (root.dataset.themeTransition) return;

    const nextTheme = root.classList.contains("dark") ? "light" : "dark";
    if (
      !document.startViewTransition ||
      typeof KeyframeEffect === "undefined" ||
      !("pseudoElement" in KeyframeEffect.prototype) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    let { clientX: x, clientY: y } = event;
    if (event.detail === 0) {
      // Keyboard activation has no pointer position.
      const button = event.currentTarget.getBoundingClientRect();
      x = button.left + button.width / 2;
      y = button.top + button.height / 2;
    }

    const { innerWidth: width, innerHeight: height } = window;
    const radius = Math.max(1, Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y))));
    const geometry = {
      "--theme-reveal-x": `${x}px`,
      "--theme-reveal-y": `${y}px`,
      "--theme-reveal-radius": `${radius}px`,
      "--theme-reveal-width": `${width}px`,
      "--theme-reveal-height": `${height}px`,
    };
    for (const [property, value] of Object.entries(geometry)) root.style.setProperty(property, value);
    root.dataset.themeTransition = nextTheme;

    let animations: Animation[] = [];
    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });

      try {
        await transition.ready;
        animations = animateThemeReveal(root, radius, nextTheme === "light");
      } catch {
        transition.skipTransition();
      }
      await transition.finished;
    } catch {
      setTheme(nextTheme);
    } finally {
      for (const animation of animations) animation.cancel();
      delete root.dataset.themeTransition;
      for (const property of Object.keys(geometry)) root.style.removeProperty(property);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`cursor-pointer inline-flex items-center justify-center ${SIZE[size]} rounded-md
                 shadow-sm border border-black/10 dark:border-white/10
                 dark:bg-neutral-200/20
                 hover:bg-black/10 dark:hover:bg-white/15
                 focus-visible:outline-none focus-visible:ring-2
                 focus-visible:ring-black/20 dark:focus-visible:ring-white/30`}
    >
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>

      {/* Sun */}
      <Sun
        aria-hidden
        data-theme-local-motion=""
        className="
          pointer-events-none absolute h-4 w-4
          motion-safe:transition-[opacity,scale,rotate] motion-safe:duration-400 ease-out
          opacity-100 scale-100 rotate-0
          dark:opacity-0 dark:scale-0 dark:-rotate-90
        "
      />

      {/* Moon */}
      <Moon
        aria-hidden
        data-theme-local-motion=""
        className="
          pointer-events-none absolute h-4 w-4
          motion-safe:transition-[opacity,scale,rotate] motion-safe:duration-400 ease-out
          opacity-0 scale-0 rotate-90
          dark:opacity-100 dark:scale-100 dark:rotate-0
        "
      />
    </button>
  );
}
