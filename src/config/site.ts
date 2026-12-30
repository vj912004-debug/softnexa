/**
 * Company facts. Everything set to `null` is a TODO: fill it in with a real
 * value. Until then the site hides that detail or links to the contact page,
 * so visitors never see a made-up number or a dead link.
 */
export const site = {
  /** TODO: confirm the spelling. The brief says "Softnxa", the repository says "softnexa". */
  name: "Softnxa",
  legalName: "Softnxa Technology",
  /** TODO: live domain, for example "https://example.com" */
  url: null as string | null,
  /** TODO: public email address */
  email: null as string | null,
  /** TODO: phone in international format, for example "+91…" */
  phone: null as string | null,
  /** TODO: WhatsApp number, digits only with country code */
  whatsapp: null as string | null,
  /** TODO: link to your booking calendar (Cal.com, Calendly, Google) */
  bookingUrl: null as string | null,
  /** TODO: office address */
  address: null as string | null,
  /** TODO: full profile links */
  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
  },
} as const;

/** Booking link, or the contact page until a calendar is set. */
export const bookCallHref = site.bookingUrl ?? "/contact";
