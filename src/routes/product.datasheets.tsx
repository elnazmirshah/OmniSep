import { createFileRoute } from "@tanstack/react-router";

import omnisep4 from "@/assets/omnisep4.png.asset.json";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Engineering Datasheets | separator design output | OmniSEP";
const DESCRIPTION =
  "OmniSEP generates structured separator datasheets directly from the accepted design, so the deliverable and the calculation stay in step.";

export const Route = createFileRoute("/product/datasheets")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/product/datasheets" }),
  component: DatasheetsPage,
});

const FACTS = [
  {
    label: "Generated from",
    value: "The accepted design in the workspace",
    body: "The datasheet is produced from the design you approved, not re-entered by hand into a separate template.",
  },
  {
    label: "Kept in step",
    value: "Design changes, output changes",
    body: "When an input or a design criterion is revised and the design re-evaluated, the generated documentation reflects the revised design.",
  },
  {
    label: "Purpose",
    value: "A reviewable engineering deliverable",
    body: "The output is intended for engineering review and issue, giving a reviewer the design alongside the basis it was prepared on.",
  },
];

function DatasheetsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product · Engineering Datasheets"
        title="Documentation produced from the design, not after it"
        intro="Preparing separator documentation is usually a manual step that happens once the calculation is finished, which is where the deliverable and the calculation start to drift apart. OmniSEP generates the datasheet from the accepted design itself."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
            {FACTS.map((f) => (
              <article key={f.label} className="bg-background p-7 lg:p-8">
                <p className="label-mono text-muted-foreground">{f.label}</p>
                <h2 className="mt-3 text-lg font-semibold text-foreground">{f.value}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-background pb-16 lg:pb-24">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel index="02">The deliverable</SectionLabel>
            <SectionHeading className="mt-5 text-foreground">
              What the generated datasheet contains
            </SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Identification, process data, the design criteria applied and the resulting vessel
              geometry are written into one structured document, so a reviewer reads the result
              next to the basis it came from.
            </p>
          </div>
          <figure className="mt-10 overflow-hidden rounded-lg border border-border bg-background shadow-sm">
            <img
              src={omnisep4.url}
              alt="OmniSEP two-phase separator sizing report showing process data, sizing assumptions, design conditions and vessel dimensions"
              loading="lazy"
              className="block w-full"
            />
            <figcaption className="border-t border-border bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
              A sizing report generated from OmniSEP
            </figcaption>
          </figure>

        </Container>
      </section>


      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel>Transparency</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                A reviewer should see how a result was reached
              </SectionHeading>
            </div>
            <p className="self-end text-base leading-relaxed text-muted-foreground">
              A separator datasheet is only as useful as the basis behind it. Because the process
              data, the design criteria and the selected configuration are stated explicitly in
              OmniSEP, the generated output can be read against the inputs that produced it. That
              is the difference between an engineering deliverable and a number from a black box.
            </p>
          </div>
        </Container>
      </section>

      <DemoCta title="See a datasheet generated from a live design." />

      <NextPages
        items={[
          {
            to: "/product/how-it-works",
            label: "How It Works",
            body: "Every stage from process data to engineering datasheet.",
          },
          {
            to: "/product/weight-optimisation",
            label: "Weight Optimisation",
            body: "Comparing configurations before a design is fixed.",
          },
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How design criteria are stated and reviewed.",
          },
        ]}
      />
    </>
  );
}
