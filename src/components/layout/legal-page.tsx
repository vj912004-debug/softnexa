import type { ReactNode } from "react";

/** Shared layout for the policy drafts. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="shell pt-[calc(var(--header-h)+4rem)] pb-28">
      <h1 className="text-[clamp(2.5rem,6vw,5rem)]">{title}</h1>
      <p className="mt-6 max-w-[65ch] rounded-panel border border-dashed border-warn p-4">
        Draft. The items marked “To be added” need details from SoftNxa Technology, and the text
        should be checked by a legal adviser before launch.
      </p>
      <div className="mt-10 max-w-[65ch] text-[#c3cad5] [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-ink [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}
