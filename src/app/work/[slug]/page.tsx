import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/mockups/project-preview";
import { ButtonLink } from "@/components/ui/button";
import { SampleTag } from "@/components/ui/sample-tag";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = project.sample ? `${project.title} (sample project)` : project.title;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="shell pt-[calc(var(--header-h)+2rem)] pb-24 sm:pb-32">
      <Link
        href="/#work"
        className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4.5" aria-hidden="true" /> Our work
      </Link>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-muted">
        {project.category}
        {project.sample && <SampleTag>Sample project</SampleTag>}
      </div>
      <h1 className="mt-4 text-[clamp(2.75rem,8vw,7rem)] leading-none tracking-[-0.05em]">
        {project.title}
      </h1>
      <p className="mt-6 max-w-[44ch] text-xl text-muted sm:text-2xl">{project.summary}</p>
      <ProjectPreview
        kind={project.preview}
        className="mt-12 min-h-[26rem] rounded-card pb-16 sm:min-h-[36rem]"
      />
      {project.sample && (
        <p className="mt-5 text-muted">
          This project is an example made to show our approach. It was not built for a client.
        </p>
      )}
      <div className="mt-20 grid gap-x-12 gap-y-14 lg:grid-cols-[1fr_1.4fr_1fr]">
        <section>
          <h2 className="text-2xl">The problem</h2>
          <p className="mt-4 text-muted">{project.problem}</p>
        </section>
        <section>
          <h2 className="text-2xl">The solution</h2>
          <ol className="mt-4 grid gap-4">
            {project.solution.map((step, i) => (
              <li key={step} className="flex gap-4 border-t border-line pt-4">
                <span className="tnum text-cyan" aria-hidden="true">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-2xl">{project.sample ? "The aim" : "The result"}</h2>
          <p className="mt-4 text-muted">
            {project.outcome.replace(/^The aim: (.)/, (_, first: string) => first.toUpperCase())}
          </p>
          <h2 className="mt-10 text-2xl">Technology</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((name) => (
              <li key={name} className="rounded-full bg-raised px-3.5 py-1">
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-line-strong pt-10 sm:flex-row sm:items-center">
        <Link
          href={`/work/${next.slug}`}
          className="group text-2xl font-medium tracking-tight sm:text-3xl"
        >
          <span className="block text-base font-normal tracking-normal text-muted">
            Next project
          </span>
          <span className="flex items-center gap-3">
            {next.title}
            <ArrowRight
              className="size-6 transition-transform group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </span>
        </Link>
        <ButtonLink href="/#contact">Start Your Project</ButtonLink>
      </div>
    </article>
  );
}
