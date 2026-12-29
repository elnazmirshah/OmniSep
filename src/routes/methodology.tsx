import { createFileRoute } from "@tanstack/react-router";

import { InputCriteriaPanel } from "@/components/diagrams/InputCriteriaPanel";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  ParameterTable,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Engineering Methodology | how OmniSEP stays transparent";
const DESCRIPTION =
  "How OmniSEP keeps separator design transparent: an explicit design basis, visible inputs, traceable results, repeatable iteration and documentation generated from the same model.";

export const Route = createFileRoute("/methodology")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/methodology" }),
  component: MethodologyPage,
});

const PRINCIPLES = [
  {
    n: "01",
    title: "The design basis is stated, not assumed",
    body: "Design criteria and sizing practice are entered as parameters you can see and edit. OmniSEP applies the basis you provide; it does not substitute one silently.",
  },
  {
    n: "02",
    title: "Inputs stay visible next to results",
    body: "Process data, design conditions and separator configuration remain on screen alongside the geometry they produce, so a result is never separated from its cause.",
  },
  {
    n: "03",
    title: "Changes propagate predictably",
    body: "Adjusting an input updates the dependent results. The same inputs and the same criteria produce the same design, which is what makes a calculation reviewable.",
  },
  {
    n: "04",
    title: "Optimisation is a comparison, not a verdict",
    body: "Weight analysis lets configurations be compared against each other. Selecting the configuration to take forward remains an engineering decision.",
  },
  {
    n: "05",
    title: "Documentation comes from the model",
    body: "Engineering datasheets are generated from the design in the workspace, so the issued document reflects the calculation rather than a manual transcription of it.",
  },
];

function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources · Methodology"
        title="Transparent by construction, not by claim"
        intro="Engineering software earns trust when its reasoning can be followed. This page sets out how OmniSEP handles the design basis, how inputs relate to results, and where the boundary sits between automation and engineering judgement."
        aside={
          <div className="rounded-lg border border-navy-line p-6">
            <p className="label-mono text-accent">Scope note</p>
            <p className="mt-4 text-sm leading-relaxed text-navy-muted">
              OmniSEP is separator design software. It does not certify a design, and it does not
              claim compliance with any standard on your behalf. The engineering criteria applied
              to a design are the ones you set.
            </p>
          </div>
        }
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <SectionLabel index="01">Principles</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            Five rules the workflow follows
          </SectionHeading>

          <div className="mt-12 border-t border-border">
            {PRINCIPLES.map((p) => (
              <div
                key={p.n}
                className="grid gap-x-8 gap-y-2 border-b border-border py-7 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.3fr)] sm:items-baseline"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{p.n}</span>
                <h3 className="text-base font-semibold text-foreground">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>

          <InputCriteriaPanel className="mt-14" />
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionLabel index="02">Traceability</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            Following a design from input to deliverable
          </SectionHeading>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <ParameterTable
              caption="Defined by the engineer"
              head={["Item", "Role in the design"]}
              rows={[
                ["Process data", "Establishes the duty the vessel must handle"],
                ["Design criteria", "Sets the sizing basis to be applied"],
                ["Separator configuration", "Fixes which phases the design addresses"],
                ["Acceptance", "Confirms the design to be documented"],
              ]}
            />
            <ParameterTable
              caption="Produced by OmniSEP"
              head={["Item", "Derived from"]}
              rows={[
                ["Vessel geometry", "Process data and design criteria"],
                ["Weight analysis", "Geometry and selected configuration"],
                ["Design comparison", "Alternative configurations evaluated"],
                ["Engineering datasheet", "The accepted design in the workspace"],
              ]}
            />
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Read across the two tables and the audit trail is visible: every produced item names
            the defined items it depends on. If a reviewer questions a dimension, the criteria that
            generated it can be inspected directly rather than reconstructed.
          </p>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel index="03" onDark>
                Boundary
              </SectionLabel>
              <SectionHeading className="mt-5">
                Automation without loss of control
              </SectionHeading>
            </div>
            <div className="self-end">
              <p className="text-base leading-relaxed text-navy-muted">
                The work OmniSEP automates is the work that does not benefit from being done by
                hand: recalculating dimensions, re-checking weight, re-typing results into a
                datasheet. The work it deliberately leaves alone is the work that requires an
                engineer: choosing the criteria, interpreting the outcome and accepting the design.
              </p>
              <p className="mt-6 border-l-2 border-accent pl-6 text-base leading-relaxed text-navy-foreground">
                A calculator gives an answer. An engineering tool shows the basis for one.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <DemoCta title="Interrogate the methodology with an engineer." />

      <NextPages
        items={[
          {
            to: "/product/how-it-works",
            label: "Engineering Workflow",
            body: "The seven stages of a separator design in OmniSEP.",
          },
          {
            to: "/resources",
            label: "Resource Library",
            body: "Guides for evaluating and adopting OmniSEP.",
          },
          { to: "/faq", label: "FAQ", body: "Technical and access questions answered." },
        ]}
      />
    </>
  );
}
