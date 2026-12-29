import { OPERATORS_ENABLED } from "@/lib/site-features";
import { Link, type LinkProps } from "@tanstack/react-router";

import { Logo } from "./Logo";

type To = NonNullable<LinkProps["to"]>;

const GROUPS: { title: string; links: { label: string; to?: To; href?: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Separator Design", to: "/product/separator-design" },
      { label: "Weight Optimisation", to: "/product/weight-optimisation" },
      { label: "Engineering Datasheets", to: "/product/datasheets" },
      { label: "How It Works", to: "/product/how-it-works" },
      { label: "Product Overview", to: "/product" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "EPC & Engineering Consultancies", to: "/solutions/epc-engineering" },
      { label: "Equipment Manufacturers", to: "/solutions/manufacturers" },
      ...(OPERATORS_ENABLED ? [{ label: "Operators", to: "/solutions/operators" as const }] : []),
      { label: "Workflow Comparison", to: "/solutions/workflow-comparison" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Engineering Methodology", to: "/methodology" },
      { label: "Resource Library", to: "/resources" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/company" },
      { label: "Contact", to: "/contact" },
      { label: "Book a Technical Demo", to: "/demo" },
      { label: "Log In", href: "https://panel.omnisep.co.uk/login" },

    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-navy-line bg-navy">
      <div className="mx-auto max-w-[1240px] px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(5,minmax(0,1fr))]">
          <div>
            <Logo className="h-5" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-muted">
              Engineering software for the design and optimisation of two- and three-phase
              separators.
            </p>
            <a
              href="mailto:info@omnisep.co.uk"
              className="mt-4 inline-block font-mono text-[12px] text-accent hover:underline"
            >
              info@omnisep.co.uk
            </a>
          </div>

          {GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="label-mono text-navy-foreground">{group.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="text-sm text-navy-muted transition-colors hover:text-navy-foreground"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-navy-muted transition-colors hover:text-navy-foreground"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-navy-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-navy-muted">
            OmniSEP is a product of Cumulus Engineering LTD.
          </p>
          <p className="font-mono text-[11px] text-navy-muted">
            &copy; {new Date().getFullYear()} Cumulus Engineering LTD
          </p>
        </div>
      </div>
    </footer>
  );
}
