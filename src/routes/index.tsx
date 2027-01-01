import { OPERATORS_ENABLED } from "@/lib/site-features";
import { createFileRoute, Link } from "@tanstack/react-router";

import { HeroSchematic } from "@/components/diagrams/HeroSchematic";
import { VesselCrossSection } from "@/components/diagrams/VesselCrossSection";
import {
  ButtonLink,
  Container,
  DemoCta,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";
import omnisep2 from "@/assets/omnisep2.png";
import processFacility from "@/assets/process-facility.webp";
import separatorVessel from "@/assets/separator-vessel.webp";


const TITLE = "OmniSEP: engineering-grade separator design software";
const DESCRIPTION =
  "Design and optimise two- and three-phase separators in one engineering workflow. Automatic sizing, weight analysis and datasheet generation for process engineers.";

export const Route = createFileRoute("/")({
  head: () => ({
    ...meta({ title: TITLE, description: DESCRIPTION, path: "/" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "OmniSEP",
          applicationCategory: "EngineeringApplication",
          operatingSystem: "Web browser",
          description: DESCRIPTION,
          url: "https://www.omnisep.co.uk/",
          publisher: {
            "@type": "Organization",
            name: "Cumulus Engineering LTD",
            email: "info@omnisep.co.uk",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <VideoSection />
      <WorkflowRail />
      <Transparency />
      <Capabilities />
      <ProductShowcase />
      <Configurations />
      <Teams />
      <Differentiation />
      <PricingTeaser />
      <DemoCta />
    </>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <Container className="grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20 lg:py-28">
        <div className="rise-in">
          <p className="label-mono text-accent">
            Separator design software for process engineers
          </p>
          <h1 className="mt-6 text-[2.35rem] leading-[1.08] font-semibold tracking-[-0.02em] sm:text-[3.1rem] lg:text-[3.6rem]">
            Engineering-grade separator design.{" "}
            <span className="text-navy-muted">Automated.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-navy-muted sm:text-lg">
            Design and optimise two- and three-phase separators through one streamlined engineering
            workflow. Automate sizing, weight analysis and datasheet generation while maintaining
            control over your design criteria.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/demo" className="px-6 py-3.5 text-[0.95rem]">
              Book a Technical Demo
            </ButtonLink>
            <ButtonLink
              to="/product/separator-design"
              variant="outlineDark"
              className="px-6 py-3.5 text-[0.95rem]"
            >
              Explore Capabilities
            </ButtonLink>
          </div>

          <p className="mt-10 border-t border-navy-line pt-5 font-mono text-[11px] tracking-[0.1em] text-navy-muted uppercase">
            Built for professional process engineering workflows
          </p>
        </div>

        <div className="rise-in">
          <HeroSchematic className="hidden w-full sm:block" />
          <div className="rounded-lg border border-navy-line p-4 sm:hidden">
            <p className="label-mono text-accent">Three-phase separator</p>
            <VesselCrossSection variant="LLV" onDark className="mt-4 w-full" />
            <p className="mt-4 border-t border-navy-line pt-3 font-mono text-[11px] tracking-[0.12em] text-navy-muted uppercase">
              Define / Design / Optimise / Deliver
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------- Video --------------------------------- */

function VideoSection() {
  return (
    <section className="border-b border-border bg-surface py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <div className="rise-in overflow-hidden rounded-lg border border-border bg-navy shadow-sm">
            <div className="relative aspect-video w-full">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/izT-geVbbmQ?rel=0"
                title="OmniSEP product overview"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          <div>
            <SectionLabel>Product overview</SectionLabel>
            <SectionHeading className="mt-5 text-foreground">See OmniSEP in action</SectionHeading>
            <p className="mt-4 text-lg font-medium text-foreground">
              From engineering inputs to an optimised separator design.
            </p>
            <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-muted-foreground">
              See how OmniSEP brings separator sizing, weight analysis and engineering output into
              one focused workflow, helping engineers move faster without losing control of the
              design process.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ Workflow rail ------------------------------ */

const STEPS = [
  { n: "01", title: "Define", body: "Enter process conditions and design criteria." },
  { n: "02", title: "Design", body: "Evaluate separator dimensions and configurations." },
  { n: "03", title: "Optimise", body: "Analyse vessel weight and refine the design." },
  { n: "04", title: "Deliver", body: "Generate structured engineering datasheets." },
];

function WorkflowRail() {
  return (
    <section className="border-b border-border bg-background py-20 lg:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionLabel index="01">Engineering workflow</SectionLabel>
            <SectionHeading className="mt-5 max-w-md text-foreground">
              From engineering inputs to a complete separator design
            </SectionHeading>
          </div>
          <div className="self-end">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
              Separator design often involves repetitive calculations, multiple spreadsheets,
              iterative sizing and manual preparation of engineering documentation. OmniSEP brings
              these steps together into one specialised workflow.
            </p>
            <Link
              to="/product/how-it-works"
              className="mt-6 inline-block text-[0.95rem] font-semibold text-foreground hover:underline"
            >
              See the full seven-stage workflow <span className="text-accent">→</span>
            </Link>
          </div>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-[7px] left-0 hidden h-px w-full bg-border lg:block" />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step) => (
              <li key={step.n} className="relative">
                <div className="flex items-center gap-3 lg:block">
                  <span className="relative z-10 block h-[15px] w-[15px] shrink-0 rounded-full border-2 border-accent bg-background" />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground lg:mt-5 lg:block">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground lg:mt-2">{step.title}</h3>
                <p className="mt-2 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ Transparency ------------------------------ */

const TRANSPARENCY = [
  {
    title: "Inputs stay visible",
    body: "Process data, design conditions and configuration remain on screen next to the design they produce.",
  },
  {
    title: "Criteria stay yours",
    body: "Sizing practice is entered as an editable basis, not fixed inside the calculation.",
  },
  {
    title: "Results stay traceable",
    body: "Change an input and the dependent results follow, so a design can always be explained.",
  },
];

function Transparency() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionLabel index="02">Not a black box</SectionLabel>
            <SectionHeading className="mt-5 text-foreground">
              Automation without losing engineering control
            </SectionHeading>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted-foreground">
              OmniSEP automates the repetitive part of separator design: recalculating dimensions,
              re-checking weight and preparing documentation. Choosing the criteria, interpreting
              the outcome and accepting the design remain engineering decisions.
            </p>
            <ButtonLink to="/methodology" variant="outline" className="mt-8">
              Explore Engineering Methodology
            </ButtonLink>
          </div>
          <div className="grid gap-px self-start overflow-hidden rounded-lg border border-border bg-border">
            {TRANSPARENCY.map((t) => (
              <div key={t.title} className="bg-background p-7">
                <h3 className="text-[1.0625rem] font-semibold text-foreground">{t.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ Capabilities ------------------------------ */

const CAPABILITIES = [
  {
    title: "Automatic Separator Sizing",
    body: "Generate separator designs rapidly from defined process and engineering criteria.",
  },
  {
    title: "Two- & Three-Phase Design",
    body: "Support for LV, LL and LLV separator configurations.",
  },
  {
    title: "Weight Analysis & Optimisation",
    body: "Evaluate vessel weight and explore more efficient design configurations.",
  },
  {
    title: "Engineering Datasheets",
    body: "Generate structured design documentation directly from the engineering workflow.",
  },
  {
    title: "Flexible Design Criteria",
    body: "Adapt calculations to different engineering criteria and sizing practices.",
  },
  {
    title: "Interactive Engineering Workflow",
    body: "Modify parameters and evaluate design changes within one streamlined environment.",
  },
];

function Capabilities() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="03">Core capabilities</SectionLabel>
            <SectionHeading className="mt-5 max-w-xl text-foreground">
              Separator engineering, covered end to end
            </SectionHeading>
          </div>
          <Link
            to="/product/separator-design"
            className="text-[0.95rem] font-semibold text-foreground hover:underline"
          >
            All capabilities <span className="text-accent">→</span>
          </Link>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c, i) => (
            <article key={c.title} className="bg-background p-7 lg:p-8">
              <p className="label-mono text-muted-foreground">
                <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3 className="mt-3 text-[1.0625rem] font-semibold text-foreground">{c.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------- Product showcase ---------------------------- */

const ANNOTATIONS = [
  "Project workspace",
  "Sizing cases",
  "Weight analyses",
  "Separator configuration",
  "Design revisions",
  "Recent activity",
  "Engineering datasheets",
];

function ProductShowcase() {
  return (
    <section className="bg-navy py-20 text-navy-foreground lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel index="04" onDark>
            Product
          </SectionLabel>
          <SectionHeading className="mt-5">
            Engineering decisions, visible in one workspace.
          </SectionHeading>
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-navy-muted">
            Separator cases, sizing runs and weight analyses are held together in one project
            workspace, so the basis of a design stays in front of the engineer.
          </p>
        </div>

        <figure className="mt-14 overflow-hidden rounded-lg border border-navy-line bg-background shadow-lg">
          <img
            src={omnisep2}
            alt="OmniSEP projects workspace listing separator sizing cases and weight analyses with recent project activity"
            loading="lazy"
            className="block w-full"
          />
          <figcaption className="border-t border-navy-line bg-navy px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-navy-muted uppercase">
            The OmniSEP project workspace
          </figcaption>
        </figure>

        <ul className="mt-10 grid gap-x-8 gap-y-3 border-t border-navy-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {ANNOTATIONS.map((a, i) => (
            <li key={a} className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[0.95rem] text-navy-muted">{a}</span>
            </li>
          ))}
        </ul>

        <ButtonLink to="/product" variant="outlineDark" className="mt-10">
          Explore the product
        </ButtonLink>
      </Container>
    </section>
  );
}


/* --------------------------- Configurations --------------------------- */

const CONFIGS = [
  {
    duty: "Gas / Liquid",
    code: "LV Separation",
    body: "Two-phase gas and liquid separator design.",
    variant: "LV" as const,
  },
  {
    duty: "Liquid / Liquid",
    code: "LL Separation",
    body: "Two-phase liquid and liquid separator design.",
    variant: "LL" as const,
  },
  {
    duty: "Gas / Liquid / Liquid",
    code: "LLV Separation",
    body: "Three-phase separator design involving gas and two liquid phases.",
    variant: "LLV" as const,
  },
];

function Configurations() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="05">Separator configurations</SectionLabel>
            <SectionHeading className="mt-5 max-w-xl text-foreground">
              Built for multiple separation duties
            </SectionHeading>
          </div>
          <Link
            to="/product/separator-design"
            className="text-[0.95rem] font-semibold text-foreground hover:underline"
          >
            Configuration guide <span className="text-accent">→</span>
          </Link>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
          {CONFIGS.map((c) => (
            <article key={c.code} className="flex flex-col bg-background p-7 lg:p-8">
              <p className="label-mono text-muted-foreground">{c.duty}</p>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{c.code}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{c.body}</p>
              <div className="mt-auto pt-8">
                <VesselCrossSection variant={c.variant} uniform />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ Teams ------------------------------ */

const AUDIENCES = [
  {
    title: "EPC & Engineering Consultancies",
    body: "Accelerate separator sizing and design iterations while keeping calculations and deliverables consistent across projects and clients.",
  },
  {
    title: "Equipment Manufacturers",
    body: "Evaluate separator configurations efficiently during equipment design.",
  },
  ...(OPERATORS_ENABLED ? [{
    title: "Operators",
    body: "Support separator evaluation and engineering studies across operating facilities.",
  }] : []),
];

function Teams() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="06">Applications</SectionLabel>
            <SectionHeading className="mt-5 max-w-xl text-foreground">
              Built for engineering teams
            </SectionHeading>
          </div>
          <Link
            to="/solutions"
            className="text-[0.95rem] font-semibold text-foreground hover:underline"
          >
            Solutions by team <span className="text-accent">→</span>
          </Link>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <figure className="overflow-hidden rounded-lg border border-border">
            <img
              src={processFacility}
              alt="Horizontal vessel with piping and access platforms in a process facility"
              loading="lazy"
              width={2047}
              height={1365}
              className="block aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-border bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
              Separator design work sits inside wider process engineering delivery
            </figcaption>
          </figure>

          <div className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-1">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="border-t border-border pt-5">
                <h3 className="text-[1.0625rem] font-semibold text-foreground">{a.title}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
                  {a.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------- Differentiation --------------------------- */

function Differentiation() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <figure className="overflow-hidden rounded-lg border border-border">
            <img
              src={separatorVessel}
              alt="Industrial refinery with process equipment at sunset"
              loading="lazy"
              width={2048}
              height={1365}
              className="block aspect-[4/3] w-full object-cover"
            />
          </figure>

          <div>
            <SectionLabel index="07">Differentiation</SectionLabel>
            <SectionHeading className="mt-5 text-foreground">Specialised by design.</SectionHeading>
            <div className="mt-7 border-l-2 border-accent pl-6 lg:pl-8">
              <p className="text-lg leading-relaxed text-foreground lg:text-xl">
                OmniSEP focuses specifically on separator engineering rather than trying to cover
                every process engineering calculation in one platform. This focused approach creates
                a faster and more streamlined environment for separator design, optimisation and
                documentation.
              </p>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                OmniSEP is developed by Cumulus Engineering LTD, which builds online software for
                complex engineering design calculations.
              </p>
              <Link
                to="/company"
                className="mt-5 inline-block text-[0.95rem] font-semibold text-foreground hover:underline"
              >
                About the company <span className="text-accent">→</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------- Pricing ------------------------------- */

function PricingTeaser() {
  return (
    <section className="border-y border-border bg-background py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="08">Pricing</SectionLabel>
            <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-foreground lg:text-3xl">
              Flexible access for engineers and teams
            </h2>
            <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
              Choose the OmniSEP plan that fits your engineering workflow, from individual use to
              organisational access.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/pricing" variant="outline">
              View Pricing
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Discuss Team Access
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
