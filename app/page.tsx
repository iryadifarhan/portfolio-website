import { PERSONAL_DATA } from "./data/bio";
import { EDUCATION, EXPERIENCE } from "./data/experience";
import { pageMetadata } from "./data/site";
import { SELECTED_WORK_SLUGS, WORKS } from "./data/works";

import Hero from "./ui/HomePage/Hero";
import Skills from "./ui/HomePage/Skills";
import RecentWorks from "./ui/HomePage/RecentWorks";
import QuickContact from "./ui/HomePage/QuickContact";

export const metadata = pageMetadata(
  "Full Stack Developer",
  `Full-stack development and DevOps portfolio of ${PERSONAL_DATA.name}.`,
  "/",
);

const selectedWorks = SELECTED_WORK_SLUGS.map((slug) =>
  WORKS.find((work) => work.slug === slug),
).filter((work) => work !== undefined);

export default function Home() {
  return (
    <div className="motion-safe:animate-page-in flex w-full flex-col items-center gap-4">
      <Hero
        name={PERSONAL_DATA.name}
        location={PERSONAL_DATA.location}
        education={EDUCATION[0]}
        experiences={EXPERIENCE}
      />
      <Skills />
      <RecentWorks works={selectedWorks} />
      <QuickContact />
    </div>
  );
}
