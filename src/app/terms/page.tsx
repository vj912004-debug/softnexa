import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using this website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <h2>About this website</h2>
      <p>This website is run by {site.legalName}. By using it, you agree to these terms.</p>
      <h2>Information on this site</h2>
      <p>
        The content is general information about our services. It is not a quotation or a contract.
        Work starts only after both sides agree to a written proposal.
      </p>
      <h2>Sample content</h2>
      <p>
        Screens, projects and data marked “Sample” are illustrations. They do not show real clients
        or results.
      </p>
      <h2>Ownership</h2>
      <p>
        The design, text and code of this website belong to {site.legalName}, except third-party
        names and logos, which belong to their owners.
      </p>
      <h2>Governing law</h2>
      <p>To be added: the country and courts that apply.</p>
      <h2>Contact</h2>
      <p>{site.email ?? "To be added: contact email"}</p>
    </LegalPage>
  );
}
