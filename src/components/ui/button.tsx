import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/animations/magnetic";

export const buttonStyles = {
  base: "group/button inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,scale] duration-200 ease-soft active:scale-[0.97]",
  size: { regular: "min-h-13 px-7 py-3", compact: "min-h-11 px-5 py-2 text-[0.975rem]" },
  variant: {
    primary: "bg-blue text-white shadow-[inset_0_1px_0_#ffffff40] hover:bg-blue-hover",
    secondary: "border border-line-strong bg-bg/40 text-ink hover:border-ink hover:bg-raised",
  },
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles.variant;
  size?: keyof typeof buttonStyles.size;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "regular",
  className = "",
}: Props) {
  return (
    <Magnetic className={`inline-flex ${className}`}>
      <Link
        href={href}
        className={`${buttonStyles.base} ${buttonStyles.size[size]} ${buttonStyles.variant[variant]} w-full`}
      >
        {children}
      </Link>
    </Magnetic>
  );
}
