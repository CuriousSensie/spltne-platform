/**
 * How forms are delivered. The preview composes a mailto: message and posts nowhere.
 * Go-live: set SITE_FORM_DELIVERY=live plus RESEND_API_KEY and FORM_FROM (see HANDOFF.md).
 */
export type Delivery = "mailto" | "live";

export function formDelivery(): Delivery {
  return process.env.SITE_FORM_DELIVERY === "live" ? "live" : "mailto";
}
