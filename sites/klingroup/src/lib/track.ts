/**
 * Privacy-friendly event hook (form submits, tel: clicks). Deliberately a no-op in the preview:
 * the preview loads no analytics and phones home nowhere. At go-live, forward to a cookieless
 * provider here (see HANDOFF.md) and nothing else needs to change.
 */
export type TrackEvent = "ogled_submit" | "apply_submit" | "tel_click" | "mail_click";

export function track(event: TrackEvent): void {
  if (process.env.NEXT_PUBLIC_TRACKING_ENABLED !== "1") return;
  // Go-live: send `event` to the chosen cookieless analytics endpoint.
}
