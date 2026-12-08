import { image, list, section, text, title } from "./fields";

/**
 * Shared text schemas for the template track (see `playbook/`).
 *
 * The *data* of a site is standardised: every micro-business site gets the same admin form, with the
 * same field names, so the partner learns it once and the length limits keep the copy short.
 * The *design* is not: each site renders these fields with its own layout.
 *
 * Every factory returns a fresh zod section. Compose the ones the site uses (6 of the menu, 7 at most)
 * inside `defineContent(section("Website", { ... }), defaults)`. Field labels are English (admin is English-only).
 */

/** Browser tab + search snippet. Required on every site. */
export const metaSection = () =>
  section("Search engines & browser tab", {
    title: text("Tab title", { max: 70 }),
    description: text("Description", { multiline: true, max: 200 }),
  });

/** Header: logo and one call button. No navigation menu on template sites. */
export const brandSection = () =>
  section("Header", {
    name: text("Company name", { max: 60 }),
    logoAlt: text("Logo alt text", { max: 80 }),
    callLabel: text("Call button label", { max: 30 }),
    skip: text("Skip-to-content link", { max: 40 }),
  });

/** Facts used by header, contact and footer. Only verified values; leave a field empty when unknown. */
export const contactDetailsSection = () =>
  section("Contact details", {
    phoneDisplay: text("Phone (as shown)", { max: 30 }),
    phoneTel: text("Phone (tel: digits, e.g. +38640808660)", { max: 20 }),
    email: text("E-mail", { max: 80 }),
    street: text("Street", { max: 80 }),
    city: text("Postcode and city", { max: 60 }),
    facebookLabel: text("Facebook label", { max: 30 }),
    facebookUrl: text("Facebook URL", { max: 200 }),
  });

/** Section menu 1: hero. */
export const heroSection = () =>
  section("Hero", {
    eyebrow: text("Small line above the heading", { max: 50 }),
    title: title("Heading"),
    sub: text("Subtitle", { multiline: true, max: 220 }),
    primaryCta: text("Main button (phone)", { max: 40 }),
    secondaryCta: text("Second button (e-mail)", { max: 40 }),
    photoAlt: text("Photo alt text", { max: 160 }),
  });

/** Section menu 2: services, grouped. */
export const servicesSection = () =>
  section("Services", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    intro: text("Intro", { multiline: true, max: 200 }),
    groups: list(
      "Service groups",
      section("Group", {
        name: text("Group name", { max: 40 }),
        lead: text("One-line description", { max: 160 }),
        items: list("Items", section("Item", { name: text("Item", { max: 40 }), body: text("Detail", { max: 140 }) }), 8),
      }),
      4,
    ),
  });

/** Section menu 3: how it works. Default steps are allowed when the company's real process is unknown (mark in HANDOFF). */
export const processSection = () =>
  section("How it works", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    steps: list("Steps", section("Step", { name: text("Step", { max: 40 }), body: text("Detail", { max: 160 }) }), 5),
  });

/** Section menu 4: where we operate / about us. Needed on every site (local SEO). */
export const areaSection = () =>
  section("Where we work & about us", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 420 }),
    areasLabel: text("Label above the places", { max: 40 }),
    areas: list("Places", text("Place", { max: 40 }), 12),
    facts: list("Facts", section("Fact", { label: text("Label", { max: 30 }), value: text("Value", { max: 60 }) }), 4),
  });

/** Section menu 7: references. Only with real names/logos from the company's own material. */
export const referencesSection = () =>
  section("References", {
    label: text("Label above the logos", { max: 60 }),
    items: list("Names (same order as the logo files)", text("Name", { max: 60 }), 12),
  });

/** Section menu 5: FAQ. Cover what the other sections do not say. */
export const faqSection = () =>
  section("FAQ", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    items: list("Questions", section("Question", { q: text("Question", { max: 90 }), a: text("Answer", { multiline: true, max: 320 }) }), 8),
  });

/** Section menu 6: contact + call to action. No form: phone and e-mail links only. */
export const ctaSection = () =>
  section("Contact", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 200 }),
    phoneLabel: text("Label above the phone", { max: 30 }),
    emailLabel: text("Label above the e-mail", { max: 30 }),
    addressLabel: text("Label above the address", { max: 30 }),
  });

/** Section menu 8-9: company-specific or "Claude's pick". Generic cards; use only when there is something real to say. */
export const customSection = () =>
  section("Extra section", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 300 }),
    items: list("Points", section("Point", { name: text("Title", { max: 40 }), body: text("Detail", { max: 160 }) }), 6),
    photo: image("Photo"),
  });

export const footerSection = () =>
  section("Footer", {
    line: text("Footer line", { max: 120 }),
  });
