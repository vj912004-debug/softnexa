import Link from "next/link";
import { SoftnxaSymbol, SoftnxaWordmark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { bookCallHref, site } from "@/config/site";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-(--header-h) border-b border-rule bg-bg">
      <div className="shell flex h-full items-center gap-3">
        <Link href="/" className="flex items-center gap-2.5 py-2" aria-label={`${site.name} home`}>
          <SoftnxaSymbol className="size-8" />
          <SoftnxaWordmark className="h-[1.15rem] w-auto" />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center px-2.5 font-medium lg:px-3.5 decoration-2 underline-offset-8 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <ButtonLink href={bookCallHref} size="compact">
              Book a free call
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
