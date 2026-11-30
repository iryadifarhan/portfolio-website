import Image, { type ImageProps } from "next/image";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { PERSONAL_DATA } from "../../data/bio";
import type { Experiences } from "../../data/experience";
import HeroName from "./HeroName";
import portraitStyles from "./HeroPortrait.module.css";

type HeroProps = {
  name: string;
  location: string;
  education: Pick<Experiences, "title" | "org">;
  experiences: Experiences[];
};

const highlightClass = "flex items-start gap-2 motion-safe:animate-detail-in";
const iconClass = "mt-0.5 size-4 shrink-0 opacity-70";
const highlightStagger = 40;

export default function Hero({ name, location, education, experiences }: HeroProps) {
  const portraitProps = {
    fill: true,
    loading: "eager",
    sizes: "(min-width: 1024px) 208px, 176px",
  } satisfies Omit<ImageProps, "src" | "alt">;

  return (
    <section id="hero" aria-label="Intro" className="w-full px-8 py-10 md:py-16">
      <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
        <div
          role="img"
          aria-label={`${name} portrait`}
          className="group relative size-44 shrink-0 overflow-hidden rounded-full ring-2 ring-black/90 dark:ring-white/70 lg:size-52
                     motion-safe:transition-[border-radius,rotate] motion-safe:duration-300 motion-safe:ease-out
                     motion-safe:hover:rounded-3xl motion-safe:hover:rotate-2"
        >
          <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105">
            {/* The night portrait sweeps across the daylight portrait underneath. */}
            <Image
              {...portraitProps}
              src={PERSONAL_DATA.portraits.light}
              alt=""
              className="object-cover contrast-110"
            />
            <Image
              {...portraitProps}
              src={PERSONAL_DATA.portraits.dark}
              alt=""
              data-theme-local-motion=""
              className={`object-cover contrast-110 ${portraitStyles.nightPortrait}`}
            />
          </div>
        </div>

        <div className="min-w-0">
          <h1
            aria-label={`Hello, I'm ${name}`}
            className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl lg:text-5xl md:leading-[1.1]"
          >
            Hello, I&apos;m <br />
            <HeroName name={name} />
          </h1>
          <ul aria-label="Education, experience, and location" className="mt-3 space-y-1.5 text-sm text-foreground/70">
            <li className={highlightClass}>
              <GraduationCap className={iconClass} aria-hidden="true" />
              <span>{education.title}, {education.org}</span>
            </li>
            {experiences.map((experience, index) => (
              <li
                key={`${experience.org}-${experience.title}`}
                className={highlightClass}
                style={{ animationDelay: `${(index + 1) * highlightStagger}ms` }}
              >
                <Briefcase className={iconClass} aria-hidden="true" />
                <span>{experience.still_working ? "" : "Ex "}{experience.title}, {experience.org}</span>
              </li>
            ))}
            <li className={highlightClass} style={{ animationDelay: `${(experiences.length + 1) * highlightStagger}ms` }}>
              <MapPin className={iconClass} aria-hidden="true" />
              <span>{location}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
