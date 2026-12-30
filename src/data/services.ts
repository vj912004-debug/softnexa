import {
  AppWindow,
  BrainCircuit,
  Cloud,
  Code2,
  PenTool,
  RefreshCw,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  /** One line for the card */
  summary: string;
  /** Opening paragraph on the service page */
  intro: string;
  /** Signs that this service fits */
  goodFor: string[];
  /** What the client receives */
  deliverables: { title: string; text: string }[];
};

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom Software Development",
    icon: Code2,
    summary: "Systems shaped around how your team already works, from orders to accounts.",
    intro:
      "Ready-made software asks you to change how you work. We build the system around your process, one module at a time, so each part is useful as soon as it goes live.",
    goodFor: [
      "Your team keeps the same data in several spreadsheets",
      "Your current software covers half of what you need",
      "Approvals and updates get lost in calls and messages",
    ],
    deliverables: [
      {
        title: "Process map",
        text: "How work moves today, and how it will move in the new system.",
      },
      {
        title: "Working modules",
        text: "Released in stages, each one tested with the people who will use it.",
      },
      {
        title: "Roles and permissions",
        text: "Everyone sees what they need, and nothing they should not.",
      },
      { title: "Training and handover", text: "Sessions for your team, plus written guides." },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    icon: AppWindow,
    summary: "Fast, clear websites that explain what you do and bring in enquiries.",
    intro:
      "A business website has one job: help the right person understand you and get in touch. We design and build sites that load fast, read well on a phone and are simple to update.",
    goodFor: [
      "Your site is slow or hard to use on a phone",
      "Visitors leave without contacting you",
      "Every small text change needs a developer",
    ],
    deliverables: [
      {
        title: "Page plan and content structure",
        text: "What each page says, and what it asks the visitor to do.",
      },
      { title: "Custom design", text: "Made for your company, not adapted from a theme." },
      {
        title: "Fast, accessible build",
        text: "Tested on phones, slow connections and with a keyboard.",
      },
      {
        title: "Search basics",
        text: "Titles, descriptions, sitemap and structured data in place at launch.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Application Development",
    icon: Smartphone,
    summary: "Android and iOS apps for your customers, or for your team in the field.",
    intro:
      "Some work happens away from a desk. We build apps that stay quick, keep working when the signal drops and connect to the systems you already run.",
    goodFor: [
      "Field staff report back on paper or by phone",
      "Customers ask for updates you could show them",
      "You need the camera, location or notifications",
    ],
    deliverables: [
      {
        title: "Clickable prototype",
        text: "Try the main screens on your own phone before we build.",
      },
      {
        title: "Android and iOS apps",
        text: "Built from one shared codebase where that suits the project.",
      },
      {
        title: "Offline support",
        text: "Work is saved on the phone and sent when the signal returns.",
      },
      {
        title: "Store release",
        text: "We prepare the listings and handle the submission steps with you.",
      },
    ],
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning Solutions",
    icon: BrainCircuit,
    summary: "Assistants that answer from your own data and show where the answer came from.",
    intro:
      "AI is useful when it is connected to your information and kept inside clear limits. We build assistants and models for specific tasks, and keep a person in charge of decisions that matter.",
    goodFor: [
      "Staff spend hours searching through documents",
      "The same customer questions come in every day",
      "You have data, but no quick way to ask it a question",
    ],
    deliverables: [
      {
        title: "Use-case review",
        text: "Where AI helps, where it does not, and what it needs to work.",
      },
      {
        title: "Connected assistant or model",
        text: "Linked to your documents or systems, with access rules.",
      },
      { title: "Accuracy checks", text: "Tested on real questions from your team before launch." },
      {
        title: "Human approval steps",
        text: "People confirm anything that is sent, paid or changed.",
      },
    ],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    icon: Workflow,
    summary: "Repeat work handled for you: documents, reminders, reports and data entry.",
    intro:
      "If someone does the same steps every day, software can probably do them. We connect your tools so that one action starts the next, and your team only handles the exceptions.",
    goodFor: [
      "Quotations and invoices are typed by hand",
      "Reports take a full day at month end",
      "Follow-ups depend on someone remembering",
    ],
    deliverables: [
      { title: "Task audit", text: "A list of repeat work, sorted by the time it takes." },
      { title: "Automated flows", text: "Each one with a clear trigger, result and owner." },
      {
        title: "Document templates",
        text: "Quotations, invoices and letters filled from your data.",
      },
      { title: "Error alerts", text: "You hear about a failed step before your customer does." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: PenTool,
    summary: "Interfaces people understand the first time, designed and tested before code.",
    intro:
      "Good design removes training, mistakes and support calls. We start from the tasks people need to finish, then design screens that make those tasks quick.",
    goodFor: [
      "Users keep asking where things are",
      "New staff need weeks to learn your software",
      "Your product works, but looks out of date",
    ],
    deliverables: [
      { title: "User flows", text: "The shortest sensible path through each main task." },
      { title: "Screen designs", text: "Desktop and mobile, including empty and error states." },
      { title: "Clickable prototype", text: "Tested with real users before development begins." },
      { title: "Design system", text: "Reusable parts, so new screens stay consistent." },
    ],
  },
  {
    slug: "cloud-backend",
    title: "Cloud & Backend Development",
    icon: Cloud,
    summary: "APIs, databases and hosting that stay dependable as your use grows.",
    intro:
      "The backend is what your customers notice only when it fails. We build and host the services behind your software, with backups, monitoring and room to grow.",
    goodFor: [
      "Your software slows down at busy times",
      "Your systems cannot share data",
      "Nobody is sure when the last backup ran",
    ],
    deliverables: [
      { title: "Architecture plan", text: "What runs where, what it costs to host, and why." },
      { title: "Documented APIs", text: "Clear enough for another developer to pick up." },
      { title: "Backups and monitoring", text: "Restores tested, not just scheduled." },
      { title: "Repeatable releases", text: "Updates go out safely, and can be rolled back." },
    ],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    icon: RefreshCw,
    summary: "A step-by-step move from paper and spreadsheets to connected systems.",
    intro:
      "Changing everything at once rarely works. We plan the move in stages, bring your existing data across and keep the business running throughout.",
    goodFor: [
      "Important records exist only on paper",
      "Every department uses a different tool",
      "Earlier software projects were never adopted",
    ],
    deliverables: [
      {
        title: "Current-state review",
        text: "Which tools, data and habits to keep, and which to replace.",
      },
      {
        title: "Staged roadmap",
        text: "Small releases in a sensible order, each with a clear benefit.",
      },
      { title: "Data migration", text: "Cleaned, checked and signed off by your team." },
      { title: "Adoption support", text: "Training and help while people get used to the change." },
    ],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
