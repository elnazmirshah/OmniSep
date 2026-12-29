import { createFileRoute } from "@tanstack/react-router";

import omnisep1 from "@/assets/omnisep1.png.asset.json";
import { HeroSchematic } from "@/components/diagrams/HeroSchematic";

import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "How It Works | from process data to datasheet | OmniSEP";
const DESCRIPTION =
  "The OmniSEP separator design workflow stage by stage: process data, design criteria, configuration, automatic sizing, design evaluation, weight optimisation and engineering datasheet.";

export const Route = createFileRoute("/product/how-it-works")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/product/how-it-works" }),
  component: WorkflowPage,
});

const FLOW = [
  "Inputs",
  "Criteria",
  "Configuration",
  "Calculation",
  "Evaluation",
  "Optimisation",
  "Output",
];

const STAGES = [

  {
    n: "01",
    title: "Process Data",
    body: "The duty the separator must handle is entered explicitly: flow conditions, operating pressure and temperature, and the fluid phases present.",
    input: "Entered by the engineer",
    output: "A defined separation duty",
  },
  {
    n: "02",
    title: "Design Criteria",
    body: "The sizing practice to be applied is set as an editable basis rather than fixed inside the calculation, so project or company practice can be reflected.",
    input: "Selected and adjusted by the engineer",
    output: "A stated, reviewable design basis",
  },
  {
    n: "03",
    title: "Separator Configuration",
    body: "The separation duty, LV, LL or LLV, and the vessel arrangement are chosen for the design being developed.",
    input: "Chosen by the engineer",
    output: "The configuration the design follows",
  },
  {
    n: "04",
    title: "Automatic Sizing",
    body: "Vessel dimensions are derived from the process data and criteria already defined. This is the repetitive step OmniSEP removes.",
    input: "Derived from stages 01 to 03",
    output: "Vessel geometry consistent with the basis",
  },
  {
    n: "05",
    title: "Design Evaluation",
    body: "The resulting geometry is reviewed against the inputs that produced it. Any parameter can be changed and the design re-evaluated immediately.",
    input: "Reviewed by the engineer",
    output: "An accepted or revised design",
  },
  {
    n: "06",
    title: "Weight Optimisation",
    body: "Vessel weight is analysed for the design and alternative configurations can be compared before a design is fixed.",
    input: "Geometry and configuration",
    output: "A comparison between design options",
  },
  {
    n: "07",
    title: "Engineering Datasheet",
    body: "Structured documentation is generated from the accepted design, so the deliverable and the calculation stay in step.",
    input: "The accepted design",
    output: "An engineering datasheet",
  },
];

function WorkflowPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product · Workflow"
        title="Designed around the way engineers actually work"
        intro="Separator design usually spans several spreadsheets, repeated calculations and a separate documentation step. OmniSEP keeps the same engineering sequence but holds it in one workflow, with each stage's inputs and outputs visible."
        aside={<HeroSchematic className="hidden w-full lg:block" />}
      />

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <figure className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
              <img
                src={omnisep1.url}
                alt="OmniSEP projects screen with the New Project and New Sizing controls and the recent projects panel"
                loading="lazy"
                className="block w-full"
              />
              <figcaption className="border-t border-border bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                Starting point: create or open a project
              </figcaption>
            </figure>
            <div>
              <SectionLabel index="01">Getting started</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Work begins with a project
              </SectionHeading>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                A separator case belongs to a project. You create a new project or open an existing
                one, then start a sizing from it. Everything that follows, the criteria, the
                geometry, the weight analysis and the datasheet, stays attached to that case.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <SectionLabel index="02">The workflow</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            One connected sequence, with iteration built in
          </SectionHeading>

          <ol className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-3">
            {FLOW.map((f, i) => (
              <li key={f} className="flex items-center gap-3">
                <span className="rounded-md border border-border bg-surface px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] text-foreground uppercase">
                  {f}
                </span>
                {i < FLOW.length - 1 && <span aria-hidden className="text-accent">&rsaquo;</span>}
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden className="text-accent">&#8635;</span>
            Evaluation and optimisation feed back into the criteria and configuration, so a design
            can be re-run without starting again.
          </p>

          <ol className="mt-12 border-t border-border">

            {STAGES.map((s) => (
              <li
                key={s.n}
                className="grid gap-x-8 gap-y-4 border-b border-border py-8 lg:grid-cols-[4rem_minmax(0,1.2fr)_minmax(0,1fr)]"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{s.n}</span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-4 self-start rounded-md border border-border bg-surface p-4 lg:grid-cols-1">
                  <div>
                    <dt className="label-mono text-muted-foreground">Input</dt>
                    <dd className="mt-1.5 text-sm text-foreground">{s.input}</dd>
                  </div>
                  <div>
                    <dt className="label-mono text-accent">Output</dt>
                    <dd className="mt-1.5 text-sm text-foreground">{s.output}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel index="03" onDark>
                Iteration
              </SectionLabel>
              <SectionHeading className="mt-5">Iteration is the point, not the cost</SectionHeading>
            </div>
            <div className="self-end">
              <p className="text-base leading-relaxed text-navy-muted">
                Because sizing, evaluation and weight analysis sit in the same workflow, changing a
                design criterion is a small action rather than a rebuild. Engineers can test
                alternatives on their own terms and keep the reasoning attached to the design.
              </p>
              <p className="mt-5 border-l-2 border-accent pl-5 text-base leading-relaxed text-navy-foreground">
                Automation applies to the repetitive calculation work. The design basis, the
                acceptance of a result and the engineering judgement remain with the engineer.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <DemoCta title="Walk the full workflow with an engineer." />

      <NextPages
        items={[
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How the design basis is exposed and kept reviewable.",
          },
          {
            to: "/solutions/workflow-comparison",
            label: "Workflow Comparison",
            body: "Conventional separator calculations alongside OmniSEP.",
          },
          {
            to: "/product/separator-design",
            label: "Separator Configurations",
            body: "LV, LL and LLV separation duties.",
          },
        ]}
      />
    </>
  );
}
