import {
  Blocks,
  Compass,
  Gauge,
  Handshake,
  Layers3,
  Lightbulb,
  MousePointerClick,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { BrandName } from "@/components/brand/brand-paths";

export const technologies: { name: string; brand?: BrandName }[] = [
  { name: "React", brand: "React" },
  { name: "Next.js", brand: "Next.js" },
  { name: "Node.js", brand: "Node.js" },
  { name: "Python", brand: "Python" },
  { name: "TypeScript", brand: "TypeScript" },
  { name: "AI" },
  { name: "AWS" },
  { name: "PostgreSQL", brand: "PostgreSQL" },
  { name: "MongoDB", brand: "MongoDB" },
  { name: "Flutter", brand: "Flutter" },
];

export const aboutStatement =
  "SoftNxa Technology is a technology partner for companies with ambitious plans. We build intelligent, scalable software, and we judge it by the work it takes off your hands.";

export const principles: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Our mission",
    text: "Turn everyday business problems into software that people are glad to use.",
    icon: Target,
  },
  {
    title: "Our vision",
    text: "Good technology within reach of every growing business, not only the largest ones.",
    icon: Compass,
  },
  {
    title: "How we innovate",
    text: "We start with the problem. A new tool earns its place only when it solves that problem better.",
    icon: Lightbulb,
  },
  {
    title: "Quality and reliability",
    text: "Tested before release, documented for the next developer and supported after launch.",
    icon: ShieldCheck,
  },
];

export const strengths: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Innovation-first approach",
    text: "We look for the better way to do a task before we write code for the current one.",
    icon: Lightbulb,
  },
  {
    title: "Custom-built solutions",
    text: "Your process decides the software. You do not pay for features nobody opens.",
    icon: Blocks,
  },
  {
    title: "Scalable architecture",
    text: "Built in modules, so you can add users, branches and features without starting again.",
    icon: Layers3,
  },
  {
    title: "Modern technology",
    text: "Widely used, well-supported tools, so your system stays easy to maintain.",
    icon: Gauge,
  },
  {
    title: "User-focused design",
    text: "We test screens with the people who will use them every day, not only with managers.",
    icon: MousePointerClick,
  },
  {
    title: "Long-term technical support",
    text: "We stay after launch to fix, improve and extend what we built.",
    icon: Handshake,
  },
];

export const processSteps: { title: string; text: string; output: string }[] = [
  {
    title: "Discover",
    text: "Understand your business goals and requirements.",
    output: "Written requirements",
  },
  {
    title: "Strategize",
    text: "Create the technical roadmap and architecture.",
    output: "Roadmap and estimate",
  },
  {
    title: "Design",
    text: "Shape clear, impressive screens you can click through.",
    output: "Clickable prototype",
  },
  {
    title: "Develop",
    text: "Build secure, scalable and reliable software in stages.",
    output: "Working releases",
  },
  {
    title: "Test",
    text: "Check, optimize and assure quality on real devices.",
    output: "Test report",
  },
  {
    title: "Launch",
    text: "Deploy the solution and train your team.",
    output: "Live system and guides",
  },
  {
    title: "Evolve",
    text: "Maintain, improve and scale the product with you.",
    output: "Support and updates",
  },
];

/**
 * TODO: replace with real quotes, used with the client's permission, and set
 * `placeholder` to false. Placeholders are labelled as such on the page.
 */
export type Testimonial = { quote: string; name: string; company: string; placeholder: boolean };

export const testimonials: Testimonial[] = [
  {
    quote: "A client's words about the result of their project will appear here.",
    name: "Client name",
    company: "Company name",
    placeholder: true,
  },
  {
    quote: "A client's words about working with our team will appear here.",
    name: "Client name",
    company: "Company name",
    placeholder: true,
  },
  {
    quote: "A client's words about support after launch will appear here.",
    name: "Client name",
    company: "Company name",
    placeholder: true,
  },
];
