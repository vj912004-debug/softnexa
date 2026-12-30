import { ArrowRight } from "lucide-react";
import { OffscreenPause } from "@/components/animations/offscreen-pause";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";

/*
 * Scattered lines on the left pass through one point and leave in order on the
 * right: loose ideas in, a clear result out.
 */
const COUNT = 25;
const lines = Array.from({ length: COUNT }, (_, i) => {
  const from = 30 + ((i * 263) % 640);
  const bend = 120 + ((i * 149) % 420);
  const to = 40 + (i / (COUNT - 1)) * 620;
  return `M-20 ${from}C${180 + ((i * 97) % 220)} ${bend} 520 350 720 350S1080 ${to} 1460 ${to}`;
});

export function CallToAction() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-clip border-y border-line bg-[#070b18]"
    >
      <OffscreenPause className="absolute inset-0 -z-10">
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMid slice"
          className="size-full"
          fill="none"
          aria-hidden="true"
        >
          {lines.map((d, i) => (
            <path
              key={d}
              d={d}
              stroke={i % 4 === 0 ? "#2563ff" : "#6f98ff"}
              strokeOpacity={i % 4 === 0 ? 0.75 : 0.24}
              strokeWidth="1.25"
            />
          ))}
          {lines.map(
            (d, i) =>
              i % 3 === 0 && (
                <path
                  key={d}
                  d={d}
                  pathLength="1"
                  stroke="#4fdcff"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  className="travel"
                  style={{ animationDuration: `${5 + (i % 4)}s`, animationDelay: `${-i * 0.55}s` }}
                />
              ),
          )}
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(38rem_20rem_at_50%_50%,#070b18_35%,#070b1800)]" />
      </OffscreenPause>
      <div className="shell grid min-h-[min(44rem,92svh)] place-items-center py-24 text-center">
        <Reveal>
          <h2
            id="cta-title"
            className="mx-auto max-w-[13ch] text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.98] tracking-[-0.05em]"
          >
            Have an Idea? Let&rsquo;s Make It Real.
          </h2>
          <p className="mx-auto mt-6 max-w-[42ch] text-lg text-[#c3cad5] sm:text-xl">
            Your next big idea deserves exceptional technology. Let&rsquo;s build something
            extraordinary together.
          </p>
          <ButtonLink href="/#contact" className="mt-9">
            Start Your Project
            <ArrowRight
              className="size-5 transition-transform group-hover/button:translate-x-1"
              aria-hidden="true"
            />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
