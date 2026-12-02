import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Inquiry } from "@/components/Inquiry";
import { Method } from "@/components/Method";
import { ProofStrip } from "@/components/ProofStrip";
import { ServiceLedger } from "@/components/ServiceLedger";
import { Team } from "@/components/Team";
import { Trust } from "@/components/Trust";
import { getContent } from "@/lib/content";

export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero hero={t.hero} contact={t.contact} />
      <ProofStrip proof={t.proof} />
      <ServiceLedger services={t.services} />
      <Method method={t.method} />
      <Trust trust={t.trust} />
      <Team team={t.team} />
      <Faq faq={t.faq} />
      <Inquiry t={t.inquiry} contact={t.contact} />
      <CtaBand cta={t.cta} phoneTel={t.contact.phoneTel} />
    </>
  );
}
