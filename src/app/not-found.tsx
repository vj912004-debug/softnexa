import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell relative isolate grid min-h-svh content-center overflow-clip pt-(--header-h)">
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="absolute top-1/2 right-[-6rem] -z-10 w-[min(90vw,46rem)] -translate-y-1/2 opacity-60"
        fill="none"
        strokeWidth="3.5"
      >
        <path d="M26 6 19.5 12.5M12.5 19.5 6 26" stroke="var(--blue)" strokeDasharray="2.5 1.5" />
        <path d="M6 28V6l7 7M19 19l7 7V4" stroke="var(--raised)" />
      </svg>
      <h1 className="max-w-[12ch] text-[clamp(2.75rem,8vw,7rem)] leading-[0.98] tracking-[-0.05em]">
        This page does not connect
      </h1>
      <p className="mt-6 max-w-[40ch] text-lg text-muted">
        The address may have changed, or the link may be wrong.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/#contact" variant="secondary">
          Contact us
        </ButtonLink>
      </div>
    </section>
  );
}
