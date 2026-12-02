import { About } from "@/components/About";
import { ContactBand } from "@/components/ContactBand";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Inquiry } from "@/components/Inquiry";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Spaces } from "@/components/Spaces";
import { getContent } from "@/lib/content";

export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Services t={t.services} />
      <Spaces t={t.spaces} />
      <About t={t.about} brand={t.brand} />
      <Process t={t.process} />
      <Inquiry t={t.inquiry} email={t.contact.email} />
      <Faq t={t.faq} />
      <ContactBand t={t.contactBand} contact={t.contact} nav={t.nav} logoAlt={t.brand.logoCardAlt} />
    </>
  );
}
