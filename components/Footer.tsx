import Link from "next/link";
import {
  footerNavColumnOne,
  footerNavColumnTwo,
  legalLinks,
} from "@/lib/site-links";
import { BUSINESS, HOURS } from "@/lib/site-config";

function FooterNavLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const className =
    "font-display block text-xl leading-tight text-cream transition-opacity hover:opacity-70 md:text-2xl lg:text-[1.75rem]";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark px-6 py-20 lg:px-10 lg:py-28 xl:px-12 xl:py-32">
      <div className="mx-auto max-w-site">
        <div className="flex flex-col gap-14 lg:grid lg:w-full lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-x-24 xl:gap-x-40 2xl:gap-x-56">
          <Link
            href="/"
            className="font-display block shrink-0 text-[clamp(4.5rem,18vw,11rem)] font-bold leading-[0.88] tracking-tight text-cream"
          >
            FUEL
            <br />
            Coworking
          </Link>

          <nav className="grid shrink-0 grid-cols-2 gap-x-16 gap-y-5 sm:gap-x-24 lg:justify-self-end lg:gap-x-28">
            <ul className="space-y-5 md:space-y-6">
              {footerNavColumnOne.map((link) => (
                <li key={link.label}>
                  <FooterNavLink href={link.href} label={link.label} />
                </li>
              ))}
            </ul>
            <ul className="space-y-5 md:space-y-6">
              {footerNavColumnTwo.map((link) => (
                <li key={link.label}>
                  <FooterNavLink
                    href={link.href}
                    label={link.label}
                    external={link.external}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <address className="font-body mt-16 not-italic text-sm leading-relaxed text-cream/60 md:text-[15px] lg:mt-20">
          {BUSINESS.name}: coworking space in downtown Spokane
          <br />
          {BUSINESS.streetAddress}, {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
          <br />
          {HOURS.map((h) => h.label).join(" · ")}
          <br />
          <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-cream">
            {BUSINESS.phone}
          </a>
          {" · "}
          <a href={`mailto:${BUSINESS.email}`} className="hover:text-cream">
            {BUSINESS.email}
          </a>
        </address>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-28">
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-body text-xs text-cream/40 transition-colors hover:text-cream/65 md:text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="font-body text-xs text-cream/40 md:text-sm">
            &copy; {year} FUEL Coworking
          </p>
        </div>
      </div>
    </footer>
  );
}
