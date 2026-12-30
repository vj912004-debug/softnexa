import "server-only";
import type { ContactInput } from "./contact-schema";

/**
 * The only place that knows about the email provider (Resend). To change
 * provider, change this function. It returns "sent" only when the provider has
 * accepted the message.
 */
export async function sendMessage(
  input: ContactInput,
): Promise<"sent" | "not-configured" | "failed"> {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return "not-configured";

  const text = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone}`,
    `Company: ${input.company || "Not given"}`,
    `Service: ${input.service}`,
    `Budget: ${input.budget}`,
    "",
    input.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: input.email,
        subject: `Website enquiry: ${input.service}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "sent";
    console.error("Contact email was refused by the provider", response.status);
  } catch (error) {
    console.error(
      "Contact email could not be sent",
      error instanceof Error ? error.name : "unknown",
    );
  }
  return "failed";
}
