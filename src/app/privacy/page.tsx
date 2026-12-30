import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What this website collects, why, and how to ask for it to be removed.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <h2>What we collect</h2>
      <p>When you send the contact form, we receive the details you enter:</p>
      <ul>
        <li>Your name, email address and phone number (if provided)</li>
        <li>Your company name, if you give it</li>
        <li>The service, budget range and project description</li>
      </ul>
      <h2>Why we collect it</h2>
      <p>We use these details to reply to you and to prepare a proposal if you ask for one.</p>
      <h2>Who handles it</h2>
      <p>The form is delivered by an email service. We do not sell your details.</p>
      <h2>What stays in your browser</h2>
      <p>
        The site does not use advertising or tracking cookies. The interactive demo uses fictional sample data. Project planner selections are used to prepare a project brief; they are not submitted to us until you send the contact form. Brief downloads are saved by your browser.
      </p>
      <p className="mt-3">
        To limit spam, our server briefly keeps the network address that sent a message in its
        memory.
      </p>
      <h2>How long we keep it</h2>
      <p>To be added: how long enquiries are kept.</p>
      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete your details. Contact:{" "}
        {site.email ?? "To be added: contact email for privacy requests"}.
      </p>
    </LegalPage>
  );
}
