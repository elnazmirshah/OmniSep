import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";

type To = NonNullable<LinkProps["to"]>;
import { useEffect, useRef, useState } from "react";

import { Logo } from "./Logo";

type NavItem = {
  label: string;
  to?: To;
  children?: { to: To; label: string; body: string }[];
};

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "Product",
    children: [
      { to: "/product/separator-design", label: "Separator Design", body: "LV, LL and LLV duties, configuration and sizing." },
      { to: "/product/weight-optimisation", label: "Weight Optimisation", body: "Comparing configurations against vessel weight." },
      { to: "/product/datasheets", label: "Engineering Datasheets", body: "Structured output generated from the accepted design." },
      { to: "/product/how-it-works", label: "How It Works", body: "Inputs, criteria, configuration, calculation, optimisation, output." },
      { to: "/product", label: "Product Overview", body: "What OmniSEP is and where it sits in engineering work." },
    ],
  },
  {
    label: "Solutions",
    children: [
      { to: "/solutions/epc-engineering", label: "EPC & Engineering", body: "Separator sizing through project revisions." },
      { to: "/solutions/consultancies", label: "Process Consultancies", body: "Consistent method and deliverables across clients." },
      { to: "/solutions/manufacturers", label: "Equipment Manufacturers", body: "Configuration comparison during equipment design." },
      { to: "/solutions/operators", label: "Operators", body: "Separator evaluation and engineering studies." },
      { to: "/solutions/workflow-comparison", label: "Workflow Comparison", body: "Conventional separator calculations against OmniSEP." },
    ],
  },
  {
    label: "Resources",
    children: [
      { to: "/methodology", label: "Engineering Methodology", body: "How inputs, criteria and results are connected." },
      { to: "/resources", label: "Resource Library", body: "Guides to working with OmniSEP." },
      { to: "/faq", label: "FAQ", body: "Answers to common technical and access questions." },
    ],
  },
  { label: "Pricing", to: "/pricing" },
  {
    label: "Company",
    children: [
      { to: "/company", label: "About OmniSEP", body: "Cumulus Engineering LTD and the product's purpose." },
      { to: "/contact", label: "Contact", body: "Speak to the engineering team." },
    ],
  },
];

function matches(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (item: NavItem) =>
    item.to
      ? matches(pathname, item.to)
      : Boolean(item.children?.some((c) => matches(pathname, c.to)));
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-navy/95 backdrop-blur-sm transition-colors ${
        scrolled ? "border-b border-navy-line" : "border-b border-transparent"
      }`}
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(null);
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center" aria-label="OmniSEP home">
          <Logo className="h-[22px]" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => openMenu(item.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={menu === item.label}
                  aria-current={isActive(item) ? "page" : undefined}
                  onClick={() => setMenu(menu === item.label ? null : item.label)}
                  onFocus={() => openMenu(item.label)}
                  className={`relative flex items-center gap-1.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors hover:text-navy-foreground ${
                    isActive(item) ? "text-navy-foreground" : "text-navy-muted"
                  }`}
                >
                  {item.label}
                  <svg viewBox="0 0 10 6" className="h-[6px] w-[10px]" fill="none" stroke="currentColor">
                    <path d="M1 1l4 4 4-4" strokeWidth="1.4" />
                  </svg>
                  {isActive(item) && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                  )}
                </button>
                {menu === item.label && (
                  <div className="absolute top-full left-0 w-[22rem] pt-2">
                    <div className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
                      {item.children.map((child) => (
                        <Link
                          key={String(child.to)}
                          to={child.to}
                          onClick={() => setMenu(null)}
                          aria-current={matches(pathname, child.to) ? "page" : undefined}
                          className={`block border-b border-l-2 border-border p-4 last:border-b-0 transition-colors hover:bg-muted ${
                            matches(pathname, child.to)
                              ? "border-l-accent bg-muted"
                              : "border-l-transparent"
                          }`}
                        >
                          <span className="text-sm font-semibold text-foreground">{child.label}</span>
                          <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">
                            {child.body}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to!}
                onMouseEnter={() => setMenu(null)}
                aria-current={isActive(item) ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 text-[13px] font-medium transition-colors hover:text-navy-foreground ${
                  isActive(item) ? "text-navy-foreground" : "text-navy-muted"
                }`}
              >
                {item.label}
                {isActive(item) && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://panel.omnisep.co.uk/login"
            className="text-[13px] font-medium text-navy-muted transition-colors hover:text-navy-foreground"
          >
            Log In
          </a>

          <Link
            to="/demo"
            className="rounded-md bg-accent px-4 py-2 text-[13px] font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Book a Technical Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-navy-line text-navy-foreground lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor">
            {open ? (
              <path d="M4 4l12 12M16 4L4 16" strokeWidth="1.5" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-navy-line bg-navy px-5 pt-2 pb-6 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-navy-line">
                  <button
                    type="button"
                    aria-expanded={mobileGroup === item.label}
                    onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)}
                    className={`flex w-full items-center justify-between py-3 text-sm ${
                      isActive(item)
                        ? "font-semibold text-accent"
                        : "text-navy-foreground"
                    }`}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 10 6"
                      className={`h-[6px] w-[10px] transition-transform ${mobileGroup === item.label ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M1 1l4 4 4-4" strokeWidth="1.4" />
                    </svg>
                  </button>
                  {mobileGroup === item.label && (
                    <div className="pb-3">
                      {item.children.map((child) => (
                        <Link
                          key={String(child.to)}
                          to={child.to}
                          onClick={() => setOpen(false)}
                          aria-current={matches(pathname, child.to) ? "page" : undefined}
                          className={`block border-l-2 py-2.5 pl-4 text-sm ${
                            matches(pathname, child.to)
                              ? "border-accent font-medium text-accent"
                              : "border-transparent text-navy-muted"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.to!}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item) ? "page" : undefined}
                  className={`border-b border-navy-line py-3 text-sm ${
                    isActive(item) ? "font-semibold text-accent" : "text-navy-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
            <a
              href="https://panel.omnisep.co.uk/login"
              onClick={() => setOpen(false)}
              className="border-b border-navy-line py-3 text-sm text-navy-muted"
            >
              Log In
            </a>

          </nav>
          <Link
            to="/demo"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-md bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground"
          >
            Book a Technical Demo
          </Link>
        </div>
      )}
    </header>
  );
}
