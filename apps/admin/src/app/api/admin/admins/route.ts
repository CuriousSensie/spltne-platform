import { z } from "zod";
import { generatePassword, hashPassword, normalizePassword } from "@/lib/crypto";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { DuplicateError } from "@/lib/types";

const Body = z.object({ email: z.email().max(200) });

/** Bootstrap/add a partner account. Returns the generated password once. */
export async function POST(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.ADMIN_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const password = generatePassword();
    await (await getDeps()).store.insertAdmin({
      id: crypto.randomUUID(),
      email: body.data.email.toLowerCase(),
      passwordHash: await hashPassword(normalizePassword(password)),
      createdAt: new Date(),
    });
    return json({ email: body.data.email.toLowerCase(), password }, 201);
  } catch (error) {
    if (error instanceof DuplicateError) return json({ error: "Admin already exists" }, 409);
    return serverError("create-admin", error);
  }
}
