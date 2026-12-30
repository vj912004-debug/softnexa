import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { CallToAction } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero/hero";
import { TechMarquee } from "@/components/sections/marquee";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Solutions } from "@/components/sections/solutions";
import { Testimonials } from "@/components/sections/testimonials";
import { Why } from "@/components/sections/why";
import { Work } from "@/components/sections/work";
import { site, siteUrl } from "@/config/site";

/** Confirmed facts only. Empty values in site.ts are left out. */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: siteUrl,
  description: site.description,
  logo: `${siteUrl}/icon.svg`,
  ...(site.email && { email: site.email }),
  ...(site.phone && { telephone: site.phone }),
  ...(site.address && { address: site.address }),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TechMarquee />
      <About />
      <Services />
      <Solutions />
      <Why />
      <Process />
      <Work />
      <Testimonials />
      <CallToAction />
      <Contact />
    </>
  );
}
