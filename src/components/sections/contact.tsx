import { Mail, MapPin, Phone } from "lucide-react";
import { BrandIcon } from "@/components/brand/brand-icon";
import { site } from "@/config/site";
import { ContactForm } from "./contact-form";

export function Contact() {
  const details = [
    {
      label: "Email",
      value: site.email,
      href: site.email && `mailto:${site.email}`,
      icon: <Mail className="size-5" aria-hidden="true" />,
    },
    {
      label: "Phone",
      value: site.phone,
      href: site.phone && `tel:${site.phone}`,
      icon: <Phone className="size-5" aria-hidden="true" />,
    },
    {
      label: "WhatsApp",
      value: site.whatsapp && "Send us a message",
      href: site.whatsapp && `https://wa.me/${site.whatsapp}`,
      icon: <BrandIcon name="WhatsApp" className="size-5" />,
    },
    {
      label: "Office",
      value: site.address,
      href: null,
      icon: <MapPin className="size-5" aria-hidden="true" />,
    },
  ];
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="shell grid gap-x-16 gap-y-12 py-24 outline-none sm:py-32 lg:grid-cols-[1fr_1.5fr]"
    >
      <div>
        <h2 id="contact-title" className="display max-w-[10ch]">
          Tell us what you need
        </h2>
        <p className="mt-5 max-w-[38ch] text-lg text-muted">
          A few sentences are enough to start. You do not need a technical document.
        </p>
        <dl className="mt-10 grid gap-1">
          {details.map(({ label, value, href, icon }) => (
            <div
              key={label}
              className="grid grid-cols-[1.25rem_1fr] items-center gap-x-4 border-t border-line py-4"
            >
              <dt className="contents text-sm text-muted">
                <span className="row-span-2 text-cyan">{icon}</span>
                {label}
              </dt>
              <dd className="col-start-2">
                {!value && <span className="text-muted">To be added</span>}
                {value && !href && value}
                {value && href && (
                  <a href={href} className="hover:underline">
                    {value}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="window relative self-start p-5 sm:p-9">
        <ContactForm />
      </div>
    </section>
  );
}
