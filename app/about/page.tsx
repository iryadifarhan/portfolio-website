import { EDUCATION, EXPERIENCE } from "../data/experience";
import { PERSONAL_DATA } from "../data/bio";
import { pageMetadata } from "../data/site";
import { GALLERY } from "../data/snapshot_gallery";

import PageHeader from "../ui/PageHeader";
import Info from "../ui/AboutPage/Info";
import Journey from "../ui/AboutPage/Journey";
import SmallGallery from "../ui/AboutPage/SmallGallery";

export const metadata = pageMetadata(
  "About",
  "Software engineering experience, education, and personal interests of Farhan Amanullah Iryadi.",
  "/about",
);

export default function AboutPage() {
  return (
    <section className="motion-safe:animate-page-in w-full py-12 md:py-16 space-y-12 mt-10">
      <PageHeader title="About me" />
      <Info blurb={PERSONAL_DATA.blurb} hobbies={PERSONAL_DATA.hobbies} motivation={PERSONAL_DATA.motivation} />
      <Journey experience={EXPERIENCE} education={EDUCATION} />
      <SmallGallery gallery={GALLERY} />
    </section>
  );
}
