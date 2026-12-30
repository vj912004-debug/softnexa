import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/mockups/project-preview";
import { CheckList, PageCTA } from "@/components/marketing/shared";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export async function generateMetadata({params}:PageProps<"/work/[slug]">):Promise<Metadata>{
 const project=getProject((await params).slug);
 if(!project)return {};
 const title=project.sample?`${project.title} (sample project)`:project.title;
 return {title,description:project.summary,alternates:{canonical:`/work/${project.slug}`},openGraph:{title,description:project.summary}};
}
export default async function ProjectPage({params}:PageProps<"/work/[slug]">){
 const project=getProject((await params).slug);
 if(!project)notFound();
 const next=projects[(projects.indexOf(project)+1)%projects.length];
 return <>
  <article className="shell sn-detail">
   <Link href="/work" className="sn-text-link">All work</Link>
   <div className="sn-detail-top"><div><p className="sn-kicker">{project.category}{project.sample?" · Sample project":""}</p><h1>{project.title}</h1><p className="sn-lead">{project.summary}</p>{project.sample&&<p className="sn-meta">Illustrative project, not client work.</p>}</div><ProjectPreview kind={project.preview} className="min-h-[20rem] rounded-card"/></div>
   <section className="sn-detail-section"><h2>The challenge</h2><p>{project.problem}</p></section>
   <section className="sn-detail-section"><h2>Our approach</h2><CheckList items={project.solution}/></section>
   <section className="sn-detail-section"><h2>{project.sample?"Intended outcome":"The result"}</h2><div><p>{project.outcome.replace(/^The aim: (.)/,(_,first:string)=>first.toUpperCase())}</p><h3 className="mt-7 mb-4 text-xl">Technology</h3><ul className="flex flex-wrap gap-2">{project.stack.map(name=><li className="rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-sm" key={name}>{name}</li>)}</ul></div></section>
   <div className="sn-detail-next"><Link href={`/work/${next.slug}`} className="sn-text-link">Next project: {next.title}</Link><Link href="/work" className="sn-button sn-button-secondary">All work</Link></div>
  </article>
  <PageCTA title="Have a similar challenge?"/>
 </>;
}
