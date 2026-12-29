import { createFileRoute } from "@tanstack/react-router";

import processFacility from "@/assets/process-facility.jpg";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Separator design for EPC and engineering consultancies | OmniSEP";
const DESCRIPTION =
  "OmniSEP supports EPC companies and engineering consultancies with repeatable separator sizing, consistent design criteria and defensible client deliverables.";

export const Route = createFileRoute("/solutions/epc-engineering")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/solutions/epc-engineering" }),
  component: Page,
});

const REVISIONS = [
  {
    tag: "Early design",
    title: "Process data is provisional",
    body: "A first separator size is produced from the data available, with the criteria applied stated on the design rather than held in one engineer's spreadsheet.",
  },
  {
    tag: "Revision",
    title: "Conditions change",
    body: "Flow conditions or operating cases are updated. The inputs are edited in the same workspace and the design re-evaluated, instead of the calculation being rebuilt.",
  },
  {
    tag: "Design freeze",
    title: "A configuration is selected",
    body: "Alternative arrangements are compared on vessel weight before the design is fixed for procurement.",
  },
  {
    tag: "Issue",
    title: "Documentation follows the design",
    body: "The engineering datasheet is generated from the accepted design, so the deliverable corresponds to the revision it came from.",
  },
];

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions · EPC & Engineering Consultancies"
        title="Separator sizing that survives project revisions"
        intro="Across EPC projects and engineering consultancy studies, separator sizing is rarely done once. Process data changes, design criteria are revised, and each change must be reflected in the calculation and the datasheet. A consistent method keeps the design basis visible to project teams and clients."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <SectionLabel index="01">The cost of a revision</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Repetition is the cost, not the calculation
              </SectionHeading>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                The engineering thinking behind a separator design takes a fraction of the time. The
                rest goes into repeating a spreadsheet for a revised case, checking that the
                documentation matches, and demonstrating to a reviewer that the basis has not
                quietly shifted.
              </p>
            </div>
            <figure className="overflow-hidden rounded-lg border border-border">
              <img
                src={processFacility}
                alt="Process plant module with carbon steel piping, valves and structural steelwork"
                loading="lazy"
                width={1600}
                height={1008}
                className="block aspect-[4/3] w-full object-cover"
              />
              <figcaption className="border-t border-border bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                Separator design sits inside wider project delivery
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <SectionLabel index="02" onDark>
            Through the revisions
          </SectionLabel>
          <SectionHeading className="mt-5 max-w-xl">
            The same design, carried through the project
          </SectionHeading>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-navy-line bg-navy-line lg:grid-cols-4">
            {REVISIONS.map((r, i) => (
              <li key={r.tag} className="bg-navy p-7">
                <div className="flex items-center gap-3">
                  <span className="h-[9px] w-[9px] rounded-full bg-accent" />
                  <span className="font-mono text-[11px] tracking-[0.12em] text-navy-muted uppercase">
                    {String(i + 1).padStart(2, "0")} · {r.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-foreground">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-muted">{r.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel index="03">In practice</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                What project engineers and consultants use it for
              </SectionHeading>
            </div>
            <ul className="space-y-4 self-end border-l border-border pl-6">
              {[
                "Sizing LV, LL and LLV separators across the cases a project requires.",
                "Re-running a design when process data or design criteria change, without rebuilding a calculation.",
                "Comparing configurations on weight before a design is fixed for procurement.",
                "Issuing an engineering datasheet that corresponds to the design that produced it.",
                "Showing clients the inputs, design criteria and results side by side for consistent review and handover.",
                "Applying an explicit, adjustable design basis across client studies so another engineer can reproduce the calculation.",
              ].map((f) => (
                <li key={f} className="text-[15px] leading-relaxed text-foreground">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <DemoCta title="See OmniSEP on a live separator revision." />

      <NextPages
        items={[
          {
            to: "/solutions/workflow-comparison",
            label: "Workflow Comparison",
            body: "Conventional separator calculations set against OmniSEP.",
          },
          {
            to: "/product/how-it-works",
            label: "How It Works",
            body: "Every stage from process data to engineering datasheet.",
          },
          { to: "/pricing", label: "Pricing", body: "Access for individual engineers and for teams." },
        ]}
      />
    </>
  );
}
