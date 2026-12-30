/**
 * Company facts. Anything set to `null` is a TODO: replace it with a real value.
 * Until then the site shows a clearly labelled placeholder or hides the item, so
 * visitors never see an invented number or a dead link.
 */
export const site = {
  name: "SoftNxa",
  legalName: "SoftNxa Technology",
  tagline: "Engineering Tomorrow. Building Beyond.",
  description:
    "SoftNxa Technology designs and builds custom software, websites, mobile apps, AI tools and business automation.",
  /** TODO: public email address */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  /** TODO: phone in international format, for example "+91…" */
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
  /** TODO: WhatsApp number, digits only with country code */
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || null,
  /** TODO: office address, on one line */
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || null,
  /** TODO: full profile links */
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null,
  },
} as const;

/** TODO: check these ranges and the currency against how you quote. */
export const budgetOptions = [
  "Not sure yet",
  "Under ₹1 lakh",
  "₹1 lakh to ₹5 lakh",
  "₹5 lakh to ₹15 lakh",
  "Above ₹15 lakh",
] as const;

/**
 * The live domain. Set NEXT_PUBLIC_SITE_URL when you have your own; until then
 * Vercel supplies the project's address. Used on the server only.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");
