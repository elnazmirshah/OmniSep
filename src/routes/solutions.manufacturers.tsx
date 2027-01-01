import { createFileRoute } from "@tanstack/react-router";

import refineryFacility from "@/assets/refinery-facility.webp";
import { VesselCrossSection } from "@/components/diagrams/VesselCrossSection";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Separator design for equipment manufacturers | OmniSEP";
const DESCRIPTION =
  "OmniSEP helps separator and vessel manufacturers evaluate configurations and vessel weight while a design is still open.";

export const Route = createFileRoute("/solutions/manufacturers")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/solutions/manufacturers" }),
  component: Page,
});

const OPTIONS = [
  {
    variant: "LV" as const,
    label: "Option A",
    duty: "Gas/Liquid",
    body: "A two-phase arrangement sized from the stated duty, with one liquid interface considered in the geometry.",
  },
  {
    variant: "LL" as const,
    label: "Option B",
    duty: "Liquid/Liquid",
    body: "A two-phase liquid arrangement, where the interface between the liquid phases governs the geometry.",
  },
  {
    variant: "LLV" as const,
    label: "Option C",
    duty: "Gas/Liquid/Liquid",
    body: "A three-phase arrangement handling gas and two liquid phases within a single vessel.",
  },
];

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions · Equipment Manufacturers"
        title="Evaluate configurations while the design is still open"
        intro="For manufacturers, separator geometry and vessel weight are commercial as well as technical. The useful moment to compare arrangements is early, while the design can still change."
      />

      <section className="relative isolate overflow-hidden bg-navy py-20 text-navy-foreground lg:py-28">
        <img
          src={refineryFacility}
          alt="Horizontal vessels and process equipment at an industrial facility"
          loading="lazy"
          width={2048}
          height={1152}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <Container>
          <div className="max-w-2xl">
            <SectionLabel index="01" onDark>
              Where the decision is made
            </SectionLabel>
            <SectionHeading className="mt-5">
              Geometry decided on paper is steel cut in the workshop
            </SectionHeading>
            <p className="mt-6 text-base leading-relaxed text-navy-muted">
              When each alternative arrangement means repeating a sizing calculation by hand, fewer
              options get examined. Automatic sizing changes what is practical: several
              configurations can be produced from the same process data and set against each other
              before anything is committed.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <SectionLabel index="02">Option comparison</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            The same duty, arranged three ways
          </SectionHeading>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
            {OPTIONS.map((o) => (
              <article key={o.label} className="flex flex-col bg-background p-7 lg:p-8">
                <p className="label-mono text-accent">{o.label}</p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{o.duty}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
                <div className="mt-auto pt-8">
                <VesselCrossSection variant={o.variant} uniform />
              </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Cross-sections illustrate the phase arrangement only. The comparison an engineer makes
            in OmniSEP is between designs sized from the same stated duty and criteria.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            {[
              {
                title: "Configuration comparison",
                body: "Alternative arrangements are generated from the same defined duty, so differences come from the configuration rather than from inconsistent inputs.",
              },
              {
                title: "Weight visibility",
                body: "Vessel weight is analysed for the design under development, making the consequence of a geometry decision visible before it is fixed.",
              },
              {
                title: "Consistent output",
                body: "The engineering datasheet is generated from the accepted design, giving a consistent technical description of what is being offered.",
              },
            ].map((c) => (
              <div key={c.title} className="border-t border-border pt-5">
                <h3 className="text-base font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <DemoCta title="See configuration comparison in OmniSEP." />

      <NextPages
        items={[
          {
            to: "/product/weight-optimisation",
            label: "Weight Optimisation",
            body: "Comparing configurations before a design is fixed.",
          },
          {
            to: "/product/separator-design",
            label: "Separator Design",
            body: "LV, LL and LLV duties and how each is configured.",
          },
          { to: "/contact", label: "Contact", body: "Speak to the engineering team." },
        ]}
      />
    </>
  );
}
