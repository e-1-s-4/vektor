import Link from "next/link";
import { FOOTER_COPY, FOOTER_LINKS, NAV_WORDMARK, SITE_TAGLINE } from "@/lib/constants";

export function Footer() {
  const sections = [
    FOOTER_LINKS.product,
    FOOTER_LINKS.company,
    FOOTER_LINKS.legal,
  ] as const;

  return (
    <footer id="footer" className="border-t border-border">
      <div className="layout-shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Link
              href="/"
              className="font-mono text-[13px] uppercase tracking-[0.32em] text-text-primary"
            >
              {NAV_WORDMARK}
            </Link>
            <p className="font-serif text-2xl text-text-primary">{SITE_TAGLINE}</p>
            <p className="max-w-xs text-sm leading-6 text-text-secondary">
              {FOOTER_COPY.tagline}
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.heading} className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-text-tertiary">
                {section.heading}
              </p>
              <ul className="space-y-3 text-sm text-text-secondary">
                {section.links.map((link) => (
                  <li key={`${section.heading}-${link.label}`}>
                    <Link className="transition hover:text-text-primary" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-tertiary md:flex-row md:items-center md:justify-between">
          <p>{FOOTER_COPY.copyright}</p>
          <p>{FOOTER_COPY.selfReference}</p>
        </div>
      </div>
    </footer>
  );
}
