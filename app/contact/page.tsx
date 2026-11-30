import { PERSONAL_DATA } from "../data/bio";
import { pageMetadata } from "../data/site";
import Form from "../ui/ContactPage/Form";
import SocialLinks from "../ui/ContactPage/SocialLinks";
import PageHeader from "../ui/PageHeader";

export const metadata = pageMetadata(
  "Contact",
  "Contact Farhan Amanullah Iryadi by email or connect on LinkedIn, GitHub, and Instagram.",
  "/contact",
);

export default function ContactPage() {
  return (
    <section className="motion-safe:animate-page-in mt-10 w-full py-12 md:py-16">
      <PageHeader title="Contact me" />
      <div className="grid gap-10 px-8 lg:grid-cols-[minmax(0,288px)_minmax(0,1fr)]">
        <SocialLinks email={PERSONAL_DATA.email} />
        <Form email={PERSONAL_DATA.email} />
      </div>
    </section>
  );
}
