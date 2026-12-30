import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { ProjectPreview } from "@/components/mockups/project-preview";
import { SampleTag } from "@/components/ui/sample-tag";
import { projects } from "@/data/projects";

export function Work() {
  const onlySamples = projects.every((project) => project.sample);
  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-title"
      className="shell py-24 outline-none sm:py-32"
    >
      <Reveal className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <h2 id="work-title" className="display">
          Our work
        </h2>
        {onlySamples && (
          <p className="max-w-[48ch] text-lg text-muted lg:pb-2">
            These are sample projects that show how we think through a problem. They were not made
            for real clients.
          </p>
        )}
      </Reveal>
      <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-8 sm:mt-16">
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className="stage:sticky"
            style={{ top: `calc(var(--header-h) + ${1 + i * 1.25}rem)` }}
          >
            <article className="group relative grid overflow-clip rounded-card border border-line-strong bg-surface shadow-[0_-24px_50px_-20px_#000a] lg:h-[min(36rem,74svh)] lg:grid-cols-[1fr_1.55fr]">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="flex flex-wrap items-center gap-3 text-muted">
                  {project.category}
                  {project.sample && <SampleTag>Sample project</SampleTag>}
                </p>
                <h3 className="mt-5 text-4xl sm:text-5xl">
                  <Link
                    href={`/work/${project.slug}`}
                    className="after:absolute after:inset-0 after:z-10 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-cyan"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-4 max-w-[36ch] text-lg text-muted">{project.summary}</p>
                <ul
                  aria-label="Technology"
                  className="mt-6 mb-8 flex flex-wrap gap-2 text-[0.95rem]"
                >
                  {project.stack.map((name) => (
                    <li key={name} className="rounded-full bg-raised px-3 py-1">
                      {name}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="mt-auto inline-flex items-center gap-2 font-medium text-sky group-hover:text-ink"
                >
                  View project
                  <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <ProjectPreview
                kind={project.preview}
                className="min-h-[22rem] pb-14 *:transition-transform *:duration-700 *:ease-soft group-hover:*:scale-[1.03]"
              />
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
