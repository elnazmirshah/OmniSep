import { createFileRoute } from "@tanstack/react-router";

import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Workflow comparison | conventional separator calculations vs OmniSEP";
const DESCRIPTION =
  "A side-by-side look at fragmented separator calculation workflows and the integrated OmniSEP workflow, covering iteration, weight checks, documentation and design comparison.";

export const Route = createFileRoute("/solutions/workflow-comparison")({
  head: () =>
    meta({ title: TITLE, description: DESCRIPTION, path: "/solutions/workflow-comparison" }),
  component: ComparisonPage,
});

const ROWS: { area: string; conventional: string; omnisep: string }[] = [
  {
    area: "Calculation environment",
    conventional: "Multiple spreadsheets",
    omnisep: "Integrated separator design",
  },
  {
    area: "Repeat work",
    conventional: "Repeated calculations",
    omnisep: "Automatic calculations",
  },
  {
    area: "Iteration",
    conventional: "Manual design iterations",
    omnisep: "Rapid design iteration",
  },
  {
    area: "Weight",
    conventional: "Manual weight checks",
    omnisep: "Integrated weight analysis",
  },
  {
    area: "Documentation",
    conventional: "Separate documentation workflow",
    omnisep: "Automatic datasheet generation",
  },
  {
    area: "Comparison",
    conventional: "Difficult design comparison",
    omnisep: "Consistent engineering workflow",
  },
];

function ComparisonPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions · Comparison"
        title="Move beyond fragmented separator calculations"
        intro="Spreadsheets are a legitimate engineering tool and this is not an argument against them. The difference is in workflow: how much effort each iteration costs, and how easily a design can be compared, reviewed and documented."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <SectionLabel index="01">Side by side</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            The same engineering, organised differently
          </SectionHeading>

          <div className="mt-12 overflow-hidden rounded-lg border border-border bg-background">
            <div className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-border">
              <div className="px-4 py-4 sm:px-6">
                <p className="label-mono text-muted-foreground">Area</p>
              </div>
              <div className="border-l border-border px-4 py-4 sm:px-6">
                <p className="label-mono text-muted-foreground">Conventional workflow</p>
              </div>
              <div className="border-l border-border bg-navy px-4 py-4 sm:px-6">
                <p className="label-mono text-accent">OmniSEP workflow</p>
              </div>
            </div>
            {ROWS.map((row) => (
              <div
                key={row.area}
                className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-border last:border-b-0"
              >
                <div className="px-4 py-4 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase sm:px-6">
                  {row.area}
                </div>
                <div className="border-l border-border px-4 py-4 text-sm text-muted-foreground sm:px-6">
                  {row.conventional}
                </div>
                <div className="border-l border-border px-4 py-4 text-sm font-medium text-foreground sm:px-6">
                  {row.omnisep}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionLabel index="02">What does not change</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            The engineer still owns the design
          </SectionHeading>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "The design basis",
                body: "Criteria and sizing practice are entered by the engineer, exactly as they would be in a spreadsheet, but stated once and visible throughout.",
              },
              {
                title: "The judgement",
                body: "OmniSEP does not accept a design on your behalf. It presents the outcome of the basis you set and leaves the decision with you.",
              },
              {
                title: "The responsibility",
                body: "Results are engineering outputs to be reviewed. Automation reduces the manual effort, not the review.",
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

      <DemoCta title="Compare OmniSEP against your current workflow." />

      <NextPages
        items={[
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How the design basis is exposed and kept reviewable.",
          },
          { to: "/solutions", label: "Engineering Teams", body: "Fit by type of organisation." },
          { to: "/pricing", label: "Pricing", body: "Access for individuals and teams." },
        ]}
      />
    </>
  );
}
