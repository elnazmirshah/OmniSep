import { createFileRoute } from "@tanstack/react-router";

import omnisep5 from "@/assets/omnisep5.png.asset.json";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Weight Optimisation | separator design | OmniSEP";
const DESCRIPTION =
  "OmniSEP analyses vessel weight for a separator design and lets engineers compare configurations before a design is fixed.";

export const Route = createFileRoute("/product/weight-optimisation")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/product/weight-optimisation" }),
  component: WeightOptimisationPage,
});

const POINTS = [
  {
    n: "01",
    title: "Weight follows the design you defined",
    body: "Weight analysis is carried out on the geometry produced from your process data and design criteria. It is not a separate estimate prepared outside the calculation, so the figures always correspond to a design you can inspect.",
  },
  {
    n: "02",
    title: "Configurations can be compared",
    body: "Because sizing is automatic, alternative configurations can be produced and set alongside each other. The comparison is made before a design is fixed rather than after the deliverable has been issued.",
  },
  {
    n: "03",
    title: "The engineer decides what is acceptable",
    body: "OmniSEP presents the analysis. Selecting the design to carry forward remains an engineering judgement, informed by the criteria you stated and by project requirements OmniSEP does not hold.",
  },
];

function WeightOptimisationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product · Weight Optimisation"
        title="Understand the weight consequence of a design decision"
        intro="Separator geometry and vessel weight are linked. OmniSEP analyses weight for the design under development and allows configurations to be compared, so the trade-off is visible while the design is still open."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <ol className="border-t border-border">
            {POINTS.map((p) => (
              <li
                key={p.n}
                className="grid gap-x-8 gap-y-3 border-b border-border py-8 lg:grid-cols-[4rem_minmax(0,1fr)]"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{p.n}</span>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">{p.title}</h2>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel index="04" onDark>
              Comparison
            </SectionLabel>
            <SectionHeading className="mt-5">
              Weight analysis alongside the separator design
            </SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-navy-muted">
              Candidate designs are evaluated from the same process data and the same stated
              criteria, then reviewed on vessel weight in the same screen as the specification that
              produced them.
            </p>
          </div>
          <figure className="mt-12 overflow-hidden rounded-lg border border-navy-line bg-background shadow-lg">
            <img
              src={omnisep5.url}
              alt="OmniSEP weight analysis screen with design specification inputs, separator schematic and a weight comparison chart"
              loading="lazy"
              className="block w-full"
            />
            <figcaption className="border-t border-navy-line bg-navy px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-navy-muted uppercase">
              Weight analysis in OmniSEP
            </figcaption>
          </figure>
        </Container>
      </section>



      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel>Why it sits inside the workflow</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Optimisation is only useful while the design can still change
              </SectionHeading>
            </div>
            <p className="self-end text-base leading-relaxed text-muted-foreground">
              In a conventional workflow, weight is often established late, once sizing has been
              agreed and documented. Repeating the exercise for an alternative arrangement means
              repeating the calculation. OmniSEP keeps sizing, weight analysis and documentation in
              one workflow, so revisiting a configuration is a normal part of the design rather
              than a rework task.
            </p>
          </div>
        </Container>
      </section>

      <DemoCta title="See weight analysis on a live separator design." />

      <NextPages
        items={[
          {
            to: "/product/separator-design",
            label: "Separator Design",
            body: "LV, LL and LLV duties and how each is configured.",
          },
          {
            to: "/product/datasheets",
            label: "Engineering Datasheets",
            body: "The documentation produced from an accepted design.",
          },
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How inputs, criteria and results stay connected.",
          },
        ]}
      />
    </>
  );
}
