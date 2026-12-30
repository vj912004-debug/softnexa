export const sections = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "solutions", label: "Solutions" },
  { id: "industries", label: "Industries" },
  { id: "work", label: "Our Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
export const sectionHref = (id: SectionId) => (id === "home" ? "/" : `/${id}`);
