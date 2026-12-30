import { brandPaths, type BrandName } from "./brand-paths";

export function BrandIcon({ name, className }: { name: BrandName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={brandPaths[name]} />
    </svg>
  );
}

/** Drawn here because Simple Icons no longer carries it. */
export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 9h4v12H3zM5 3a2.200 2.200 0 1 1 0 4.400A2.200 2.200 0 0 1 5 3zM9.500 9h3.800v1.700c.6-1.100 1.900-2 3.800-2 3.300 0 4.400 2 4.400 5.200V21h-4v-6.300c0-1.600-.4-2.700-1.800-2.700-1.500 0-2.200 1.100-2.200 2.700V21h-4z" />
    </svg>
  );
}
