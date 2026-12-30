import Link from "next/link";
import type { ReactNode } from "react";

export const buttonStyles = {
  base: "sn-button",
  size: { regular: "", compact: "sn-header-cta" },
  variant: { primary: "sn-button-primary", secondary: "sn-button-secondary" },
};

type Props = { href:string; children:ReactNode; variant?:keyof typeof buttonStyles.variant; size?:keyof typeof buttonStyles.size; className?:string };
export function ButtonLink({href, children, variant="primary", size="regular", className=""}:Props) {
  return <Link href={href} className={`${buttonStyles.base} ${buttonStyles.size[size]} ${buttonStyles.variant[variant]} ${className}`}>{children}</Link>;
}
