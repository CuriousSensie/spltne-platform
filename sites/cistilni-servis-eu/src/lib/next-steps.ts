import type { NextStepsOptions } from "@spletne/next-steps";
import { env } from "./env";

/** Where the "next steps" block (delete / reserve) talks to. Server only. Do not edit (shared across all previews). */
export const nextStepsOptions: NextStepsOptions = {
  baseUrl: env.controlPlaneUrl,
  slug: env.slug,
  token: env.apiToken,
};
