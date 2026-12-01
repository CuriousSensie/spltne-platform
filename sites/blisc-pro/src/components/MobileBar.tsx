import { Button } from "@/components/Button";
import { ANCHORS, anchor } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Phones only (below 768 px): the two actions that matter, always within thumb reach. */
export function MobileBar({ nav, contact }: { nav: Content["nav"]; contact: Content["contact"] }) {
  return (
    <nav className="mobile-bar" data-surface="navy-950" aria-label={nav.quickBar}>
      <Button href={`tel:${contact.phoneTel}`} variant="solid">
        {nav.callShort} · {contact.phoneDisplay}
      </Button>
      <Button href={anchor(ANCHORS.inquiry)} variant="onNavy">
        {nav.inquiry}
      </Button>
    </nav>
  );
}
