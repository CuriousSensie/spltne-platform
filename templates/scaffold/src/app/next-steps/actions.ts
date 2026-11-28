"use server";

import { postRequest, type SubmitInput, type SubmitResult } from "@spletne/next-steps";
import { nextStepsOptions } from "@/lib/next-steps";

/**
 * Forwards the client's Delete / Reserve request to the control plane. Runs on the server so the site token never
 * reaches the browser; the gate already refuses anyone who is not logged in. Do not edit (shared across all previews).
 */
export async function submitRequest(input: SubmitInput): Promise<SubmitResult> {
  return postRequest(nextStepsOptions, input);
}
