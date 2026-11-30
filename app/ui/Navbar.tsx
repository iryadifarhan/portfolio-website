'use client'
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { PERSONAL_DATA } from "../data/bio";
import { NavLink } from "./NavLink";

const items = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath !== null && openPath === pathname;
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  if (openPath !== null && !open) {
    setOpenPath(null);
  }

  const closeMenu = () => setOpenPath(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!headerRef.current || !target) return;

      if (!headerRef.current.contains(target)) {
        setOpenPath(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 w-[100%] z-50 bg-background">
      <nav className="px-8 h-16 flex items-center justify-between relative gap-4 border-b border-black/10 dark:border-white/10 py-10 pt-11">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <NavLink onClick={closeMenu} target="/" text={PERSONAL_DATA.nickname} className="font-semibold tracking-tight text-2xl transition-opacity duration-200 ease-out active:opacity-70 hover:opacity-80"/>

          <div className="hidden lg:contents">
            <ThemeToggle size={9}/>
          </div>
        </div>

        {/* Desktop: Links */}
        <div className="hidden lg:flex items-center gap-6">
          {items.map((it) => (
            <NavLink onClick={closeMenu} key={it.href} target={it.href} text={it.label} className="text-lg tracking-tight font-medium transition-opacity duration-200 ease-out active:opacity-70 hover:opacity-80"/>
          ))}

          <a
            href={PERSONAL_DATA.resume_url}
            target="_blank"
            className="inline-flex items-center gap-2 text-lg font-medium px-4 py-1.5 rounded-2xl shadow-sm border border-black/10 transition-opacity duration-200 ease-out focus:outline-2 focus:outline-offset-2 focus:outline active:opacity-70 dark:bg-neutral-200/20 active:shadow
                       hover:shadow-md hover:bg-black/5 dark:hover:bg-white/10 /* hover */"
          >
            Resume
            <Download size={21} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile: Hamburger */}
        <div className="lg:hidden inline-flex items-center gap-2 pt-1">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpenPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded text-lg font-medium tracking-tight hover:opacity-90"
          >
            Menu
            <span aria-hidden="true" className="relative block size-9 rounded-md border border-black/10 bg-neutral-200/20 shadow-inner">
              <span
                className={`absolute left-1/2 top-1/2 block h-[1.6px] w-4 -translate-x-1/2 rounded bg-black dark:bg-white
                  motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-110
                  ${open ? "-translate-y-1/2 rotate-45" : "-translate-y-[5px]"}`}
              />
              <span
                className={`absolute left-1/2 top-1/2 block h-[1.6px] w-4 -translate-x-1/2 rounded bg-black dark:bg-white
                  motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-110
                  ${open ? "-translate-y-1/2 -rotate-45" : "translate-y-[3px]"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Panel */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`lg:hidden absolute inset-x-0 top-full z-50 origin-top overflow-hidden bg-background
          motion-safe:transition-[opacity,translate,scale,visibility] motion-safe:duration-280 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]
          ${open ? "visible opacity-100" : "invisible opacity-0 motion-safe:-translate-y-2 motion-safe:scale-y-[0.98]"}`}
      >
        <div className="max-w-6xl mx-auto p-4 flex flex-col gap-2 drop-shadow-md/10 border border-black/10 dark:border-white/10 rounded-b-2xl">
          {items.map((it) => (
            <NavLink onClick={closeMenu} key={it.href} target={it.href} text={it.label} className="text-left py-1 tracking-tight px-4 text-lg font-medium rounded-lg hover:bg-black/5 dark:hover:bg-white/10"/>
          ))}

          <div className="inline-flex items-center gap-2 mx-4">
            <a
              href={PERSONAL_DATA.resume_url}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 text-lg font-medium w-full py-2 rounded-2xl shadow-sm border border-black/10 dark:border-white/10 transition-opacity duration-200 ease-out focus:outline-2 focus:outline-offset-2 focus:outline active:opacity-70 dark:bg-neutral-200/20 active:shadow
                         hover:shadow-md hover:bg-black/5 dark:hover:bg-white/10 /* hover */"
            >
              Resume
              <Download size={21} aria-hidden="true" />
            </a>

            <ThemeToggle size={11}/>
          </div>
        </div>
      </div>
    </header>
  );
}
