"use client";

import Image from "next/image";
import * as React from "react";

type Props = {
  images: string[];
  title: string;
};

const EASE_BTN =
  "motion-safe:transition motion-safe:active:scale-[0.98] hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 dark:focus-visible:ring-white/30";

export default function GallerySlider({ images, title }: Props) {
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [idx, setIdx] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const dragStart = React.useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null);

  const scrollToIndex = (next: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const prev = () => idx > 0 && scrollToIndex(idx - 1);
  const next = () => idx < images.length - 1 && scrollToIndex(idx + 1);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (images.length < 2 || event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target instanceof HTMLVideoElement) return;

    const el = event.currentTarget;
    dragStart.current = { pointerId: event.pointerId, x: event.clientX, scrollLeft: el.scrollLeft };
    el.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (start?.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft = start.scrollLeft - (event.clientX - start.x);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current?.pointerId !== event.pointerId) return;
    dragStart.current = null;
    const el = event.currentTarget;
    if (el.clientWidth) scrollToIndex(Math.round(el.scrollLeft / el.clientWidth));
    setIsDragging(false);
  };

  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (el.clientWidth) setIdx(Math.round(el.scrollLeft / el.clientWidth));
      });
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, [images.length]);

  React.useEffect(() => {
    scrollerRef.current?.querySelectorAll("video").forEach((video) => {
      if (video.tabIndex === -1 && !video.paused) video.pause();
    });
  }, [idx]);

  // keyboard support when the slider is focused
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  if (images.length === 0) return null;

  return (
    <div className="relative rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden">
      {/* Scroller */}
      <div
        ref={scrollerRef}
        role="region"
        aria-label={`${title} project gallery`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onLostPointerCapture={finishDrag}
        className={`flex overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          ${isDragging ? "snap-none cursor-grabbing" : "snap-x snap-mandatory"}`}
      >
        {images.map((src, i) => (
          <div key={`${src}-${i}`} className="relative min-w-full snap-center aspect-[16/9]">
            {src.endsWith(".mp4") ?
            (
              <video
                aria-label={`${title} video, slide ${i + 1}`}
                controls
                playsInline
                preload="none"
                tabIndex={i === idx ? 0 : -1}
                className="size-full bg-black object-contain"
              >
              <source src={src} type="video/mp4" />
              </video>
            ) 
            : 
            (
              <Image
              src={src}
              alt={images.length === 1 ? title : `${title} screenshot ${i + 1}`}
              fill
              className="object-contain select-none"
              sizes="(min-width: 1184px) 960px, (min-width: 768px) calc(100vw - 226px), calc(100vw - 66px)"
              preload={i === 0}
              draggable={false}
              />
            )
            }
          </div>
        ))}
      </div>

      {/* Edge gradients */}
      {images.length > 1 && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background/25 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background/25 to-transparent" />
        </>
      )}

      {/* Arrows (hidden when not needed) */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            disabled={idx === 0}
            className={`absolute cursor-pointer select-none left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full backdrop-blur
                        bg-background/40 hover:bg-background/60 border border-black/10 dark:border-white/10
                        grid place-items-center ${EASE_BTN} ${idx === 0 ? "opacity-0 pointer-events-none" : ""}`}
          >
            ‹
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            disabled={idx === images.length - 1}
            className={`absolute cursor-pointer select-none right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full backdrop-blur
                        bg-background/40 hover:bg-background/60 border border-black/10 dark:border-white/10
                        grid place-items-center ${EASE_BTN} ${idx === images.length - 1 ? "opacity-0 pointer-events-none" : ""}`}
          >
            ›
          </button>
        </>
      )}

      {/* Dots */}
      {images.length > 1 && (
        <div className="relative py-2">
          <ul className="flex items-center justify-center gap-4">
            {images.map((_, i) => (
              <li key={i}>
                <button
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === idx ? "true" : undefined}
                  onClick={() => scrollToIndex(i)}
                  className="flex size-6 cursor-pointer items-center justify-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`size-3 rounded-full motion-safe:transition-[scale,background-color] motion-safe:duration-220 ease-out
                      ${i === idx ? "scale-x-150 bg-foreground" : "bg-foreground/40"}`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
