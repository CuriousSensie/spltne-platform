"use server";

import { postRequest, type SubmitPayload, type SubmitResult } from "@spletne/next-steps";
import { nextStepsOptions } from "@/lib/next-steps";

/**
 * Forwards the client's Delete / order request (the order carries attachments as FormData) to the control plane. Runs on the server so the site token never
 * reaches the browser; the gate already refuses anyone who is not logged in. Do not edit (shared across all previews).
 */
export async function submitRequest(input: SubmitPayload): Promise<SubmitResult> {
  return postRequest(nextStepsOptions, input);
}
