import { Link, type LinkProps } from "@tanstack/react-router";

type To = NonNullable<LinkProps["to"]>;
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 lg:px-8 ${className}`}>{children}</div>
  );
}

export function SectionLabel({
  index,
  children,
  onDark = false,
}: {
  index?: string;
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <p className={`label-mono flex items-center gap-3 ${onDark ? "text-navy-muted" : "text-muted-foreground"}`}>
      {index && <span className="text-accent">{index}</span>}
      <span className={`h-px w-8 ${onDark ? "bg-navy-line" : "bg-border"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-3xl leading-tight font-semibold tracking-[-0.02em] lg:text-[2.5rem] ${className}`}
    >
      {children}
    </h2>
  );
}

/** Navy page header used at the top of every interior page. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="border-b border-navy-line bg-navy text-navy-foreground">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <div className="rise-in">
            <p className="label-mono text-accent">{eyebrow}</p>
            <h1 className="mt-5 max-w-2xl text-[2rem] leading-[1.12] font-semibold tracking-[-0.02em] sm:text-[2.6rem] lg:text-[3rem]">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-muted">{intro}</p>
          </div>
          {aside && <div className="rise-in">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}

export function ButtonLink({
  to,
  href,
  variant = "primary",
  children,
  className = "",
}: {
  to?: To;
  href?: string;
  variant?: "primary" | "outline" | "outlineDark";
  children: ReactNode;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors";
  const styles = {
    primary: "bg-accent text-accent-foreground hover:opacity-90",
    outline: "border border-input text-foreground hover:bg-muted",
    outlineDark: "border border-navy-line text-navy-foreground hover:bg-navy-foreground/5",
  }[variant];
  const cls = `${base} ${styles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

/** Thin-bordered technical grid of items. */
export function TechGrid({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 }) {
  return (
    <div
      className={`grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 ${
        cols === 3 ? "lg:grid-cols-3" : ""
      }`}
    >
      {children}
    </div>
  );
}

export function TechCell({
  title,
  children,
  label,
}: {
  title: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <article className="bg-background p-7 lg:p-8">
      {label && <p className="label-mono text-muted-foreground">{label}</p>}
      <h3 className={`text-base font-semibold text-foreground ${label ? "mt-3" : ""}`}>{title}</h3>
      <div className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </article>
  );
}

/** Parameter/value style technical table used to expose inputs and outputs. */
export function ParameterTable({
  caption,
  head,
  rows,
}: {
  caption?: string;
  head: [string, string];
  rows: [string, string][];
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background">
      {caption && (
        <div className="border-b border-border bg-surface px-5 py-3">
          <p className="label-mono text-muted-foreground">{caption}</p>
        </div>
      )}
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="px-5 py-3 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              {head[0]}
            </th>
            <th scope="col" className="px-5 py-3 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-b border-border last:border-b-0 align-top">
              <td className="px-5 py-3.5 text-sm font-medium text-foreground">{a}</td>
              <td className="px-5 py-3.5 text-sm leading-relaxed text-muted-foreground">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Shared closing call to action, used on every page. */
export function DemoCta({
  title = "See OmniSEP on a real separator design.",
  body = "Book a technical walkthrough and see how OmniSEP moves from design inputs to sizing, optimisation and engineering documentation.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-navy py-16 text-navy-foreground lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="label-mono text-accent">Technical demo</p>
          <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-[-0.02em] lg:text-[2.5rem]">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-muted">{body}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/demo" className="px-6 py-3">
              Book a Technical Demo
            </ButtonLink>
            <ButtonLink to="/contact" variant="outlineDark" className="px-6 py-3">
              Contact Engineering Team
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Cross links so no page is a dead end. */
export function NextPages({ items }: { items: { to: To; label: string; body: string }[] }) {
  return (
    <section className="border-t border-border bg-surface py-14">
      <Container>
        <p className="label-mono text-muted-foreground">Continue</p>
        <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {items.map((item) => (
            <Link key={String(item.to)} to={item.to} className="group bg-background p-6 transition-colors hover:bg-muted">
              <h3 className="text-sm font-semibold text-foreground">
                {item.label}{" "}
                <span className="text-accent transition-transform group-hover:translate-x-0.5 inline-block">
                  →
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function meta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
