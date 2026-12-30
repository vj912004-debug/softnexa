export type ProjectPreview = "rental" | "route" | "service";

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Sample work is labelled on every page. Set to false only for real projects. */
  sample: boolean;
  summary: string;
  stack: string[];
  preview: ProjectPreview;
  problem: string;
  solution: string[];
  /** For sample work this describes the aim, never a measured result. */
  outcome: string;
};

/** TODO: replace with real projects, with each client's permission. */
export const projects: Project[] = [
  {
    slug: "rental-planner",
    title: "Rental planner",
    category: "Custom software",
    sample: true,
    summary:
      "One calendar for every machine, booking and service day, so nothing is promised twice.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    preview: "rental",
    problem:
      "A rental company keeps bookings in a notebook and a shared sheet. Two people promise the same machine, and service days get forgotten.",
    solution: [
      "One timeline shows every machine, with bookings and service days side by side",
      "The system blocks a second booking for the same dates",
      "Each booking creates its own agreement and invoice draft",
    ],
    outcome: "The aim: anyone in the office can answer “is it free on Friday?” in a few seconds.",
  },
  {
    slug: "delivery-board",
    title: "Delivery board",
    category: "Web and mobile",
    sample: true,
    summary: "Live routes for the office, and a simple stop-by-stop app for each driver.",
    stack: ["React", "Node.js", "Flutter", "AWS"],
    preview: "route",
    problem:
      "The office calls drivers all day to ask where they are. Customers call the office with the same question.",
    solution: [
      "Drivers see their stops in order and confirm each delivery with a photo",
      "The office sees all routes on one board",
      "Customers get a link that shows the status of their delivery",
    ],
    outcome: "The aim: fewer phone calls, and proof of delivery saved with every order.",
  },
  {
    slug: "service-assistant",
    title: "Service assistant",
    category: "AI and automation",
    sample: true,
    summary:
      "Technicians ask a question and get the answer from the manual, with the page it came from.",
    stack: ["Python", "AI", "PostgreSQL"],
    preview: "service",
    problem:
      "Technicians search long manuals on site, or wait for a senior colleague to pick up the phone.",
    solution: [
      "The assistant searches approved manuals and past service notes",
      "Every answer links to its source page",
      "If the answer is not in the documents, it says so and passes the question to a person",
    ],
    outcome: "The aim: faster repairs, and knowledge that stays when people move on.",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
