"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function WorkGrid({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 32px 0px", threshold: 0.05 });

    for (const card of list.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={listRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 motion-safe:[&>li[data-revealed]]:animate-detail-in">
      {children}
    </ul>
  );
}
