import { Contact } from "@/components/Contact";
import { General } from "@/components/General";
import { House } from "@/components/House";
import { Privacy } from "@/components/Privacy";
import { Where } from "@/components/Where";
import { getContent } from "@/lib/content";

export default async function Page() {
  const { welcome, house, discretion, renovation, radvanje, invitation, enquiry, contact } = await getContent();
  return (
    <>
      <House {...{ welcome, house, enquiry, contact }} />
      <Privacy copy={discretion} />
      <General copy={renovation} />
      <Where copy={radvanje} />
      <Contact {...{ invitation, contact, enquiry }} />
    </>
  );
}
