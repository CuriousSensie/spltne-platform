import { fetchPublishedContent, resolveContent } from "@spletne/content";
import { content as definition } from "@/content";
import { env } from "./env";

/** Published text for this site (defaults until the partner publishes). Cached; tagged with the slug. */
export async function getContent() {
  try {
    const stored = await fetchPublishedContent({
      baseUrl: env.controlPlaneUrl,
      slug: env.slug,
      token: env.apiToken,
      next: { tags: [env.slug], revalidate: 300 },
    });
    return resolveContent(definition, stored);
  } catch (error) {
    // Control plane unreachable: keep the preview up with the defaults, and say so in the logs.
    console.error("[content] falling back to defaults", error);
    return definition.defaults;
  }
}
