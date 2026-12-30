import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { services, type Service } from "@/data/services";
import { projects, type Project } from "@/data/projects";
import { ProjectPreview } from "@/components/mockups/project-preview";

export function PageIntro({ label, title, description, children }: {label: string; title: ReactNode; description: string; children?: ReactNode}) {
  return <section className="sn-page-intro"><div className="shell"><p className="sn-kicker">{label}</p><h1>{title}</h1><p className="sn-lead">{description}</p>{children}</div></section>;
}
export function SectionHeading({label, title, description, action}: {label?:string; title:ReactNode; description?:string; action?:ReactNode}) {
  return <div className="sn-section-heading"><div>{label && <p className="sn-kicker">{label}</p>}<h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>;
}
export function PageCTA({title="Ready to build something better?", description="Tell us about your goals. We'll help you work out the right solution."}: {title?:string;description?:string}) {
  return <section className="shell sn-cta-section"><div className="sn-cta"><div><h2>{title}</h2><p>{description}</p></div><Link href="/contact" className="sn-button sn-button-primary">Start a project</Link></div></section>;
}
const shortNames: Record<string, string> = {
  "custom-software": "Custom software · ERP & CRM",
  "website-development": "Website development",
  "mobile-apps": "Mobile apps",
  "ai-machine-learning": "AI & machine learning",
  "business-automation": "Business automation",
  "ui-ux-design": "UI/UX design",
  "cloud-backend": "Cloud & backend",
  "digital-transformation": "Digital transformation",
};
export function ServiceCards({items=services}: {items?: Service[]}) {
  return <div className="sn-service-grid">{items.map((service) => <Link className="sn-service-card" key={service.slug} href={`/services/${service.slug}`}>
    <span className="sn-service-icon"><service.icon size={26} strokeWidth={1.7} aria-hidden="true"/></span>
    <h3>{shortNames[service.slug] ?? service.title}</h3>
    <p>{service.summary}</p>
    <span className="sn-card-link">Explore service <ChevronRight size={17} aria-hidden="true"/></span>
  </Link>)}</div>;
}
export function ProjectCards({items=projects}: {items?:Project[]}) {
  return <div className="sn-project-grid">{items.map((project) => <Link href={`/work/${project.slug}`} key={project.slug} className="sn-project-card">
    <ProjectPreview kind={project.preview} className="sn-project-preview" />
    <div className="sn-project-info"><p className="sn-meta">{project.category}{project.sample ? " · Sample project" : ""}</p><h3>{project.title}</h3><p>{project.summary}</p><span className="sn-card-link">View project <ChevronRight size={17} aria-hidden="true"/></span></div>
  </Link>)}</div>;
}
export function CheckList({items}: {items:string[]}) {
  return <ul className="sn-checklist">{items.map((item) => <li key={item}><Check size={19} aria-hidden="true"/><span>{item}</span></li>)}</ul>;
}
