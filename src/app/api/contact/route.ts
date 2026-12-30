import { contactSchema, type ContactInput, type ContactResult } from "@/lib/contact-schema";
import { allowRequest } from "@/lib/rate-limit";
import { sendMessage } from "@/lib/send-message";

const reply = (result: ContactResult, status: number) => Response.json(result, { status });

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null)
    return reply({ ok: false, reason: "invalid" }, 400);

  // Hidden field that people never see. A filled one is a bot, so nothing is sent.
  if ("website" in body && body.website) return reply({ ok: false, reason: "failed" }, 400);

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof ContactInput;
      errors[field] ??= issue.message;
    }
    return reply({ ok: false, reason: "invalid", errors }, 422);
  }

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowRequest(visitor)) return reply({ ok: false, reason: "rate-limited" }, 429);

  const outcome = await sendMessage(parsed.data);
  if (outcome === "sent") return reply({ ok: true }, 200);
  return reply({ ok: false, reason: outcome }, outcome === "not-configured" ? 503 : 502);
}
