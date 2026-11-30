import Image from "next/image";
import RouteLink from "../RouteLink";
import type { Work } from "../../data/works";
import { ArrowRightIcon } from "lucide-react";
import WorkGrid from "./WorkGrid";

export default function RecentWorks({ works } : { works: Work[] }) {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="selected-work-heading" className="w-full scroll-mt-24 text-foreground">
      <div className="px-8 py-15 md:py-20 border-t border-black/10 dark:border-white/10">
        <div className="mb-6 md:mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 id="selected-work-heading" className="text-2xl md:text-3xl font-semibold tracking-tight">My Recent Works</h2>
          <RouteLink
            href="/work"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-black/10 dark:border-white/10 bg-foreground/5 hover:bg-foreground/10 transition whitespace-nowrap"
          >
            View all
            <ArrowRightIcon className="h-4 w-4" aria-hidden />
          </RouteLink>
        </div>

        <WorkGrid>
          {works.map((w, index) => (
            <li key={w.slug} style={{ animationDelay: `${(index % 2) * 55}ms` }}>
              <RouteLink
                href={`/work/${w.slug}`}
                className="group block overflow-hidden rounded-2xl bg-foreground/5 ring-1 ring-foreground/10
                           hover:ring-foreground/30 hover:shadow-lg focus-visible:ring-foreground/30
                           motion-safe:transition-shadow motion-safe:duration-400 ease-out"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={w.cover}
                    alt=""
                    fill
                    className="object-cover motion-safe:transition-transform motion-safe:duration-600 ease-out
                               motion-safe:group-hover:scale-[1.05] motion-safe:group-focus-visible:scale-[1.05]"
                    sizes="(min-width: 1184px) 464px, (min-width: 768px) calc(50vw - 128px), calc(100vw - 64px)"
                  />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_-40px_80px_-40px_rgba(0,0,0,.35)]"></div>
                </div>

                <div className="p-4 md:p-5">
                  <h3 className="text-xl lg:text-2xl font-semibold tracking-tight">{w.title}</h3>
                  {w.summary && <p className="mt-2 text-foreground/80">{w.summary}</p>}
                  {w.tags?.length ? (
                    <p className="mt-2 text-sm text-foreground/70">{w.tags.slice(0,4).join(" · ")}</p>
                  ) : null}
                </div>
              </RouteLink>
            </li>
          ))}
        </WorkGrid>
      </div>
    </section>
  );
}
