import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sheet text-center font-semibold transition-[transform,background-color] duration-150 ease-firm active:translate-y-px active:scale-[0.985]";

const variants = {
  primary: "border-2 border-action-edge bg-action text-on-action hover:bg-action-hover",
  secondary: "border-2 border-ink text-ink hover:bg-ink hover:text-bg",
};

const sizes = { regular: "min-h-12 px-6 py-2.5", compact: "min-h-11 px-4 py-1.5 whitespace-nowrap" };

type Props = {
  href: string;
  variant?: keyof typeof variants;
  /** `compact` is for the header */
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", size = "regular", className = "", children }: Props) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </Link>
  );
}
