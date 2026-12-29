import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ButtonLink,
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Resource Library | evaluating and adopting OmniSEP";
const DESCRIPTION =
  "Orientation material for engineers evaluating OmniSEP: how to run a technical evaluation, terminology used across the product, and where each part of the workflow is documented.";

export const Route = createFileRoute("/resources")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/resources" }),
  component: ResourcesPage,
});

const EVALUATION = [
  {
    n: "01",
    title: "Bring a design you already know",
    body: "The most informative evaluation uses a separator you have previously sized. A familiar case makes it obvious whether the workflow reflects your practice.",
  },
  {
    n: "02",
    title: "Enter your own design criteria",
    body: "Set the criteria you would normally apply rather than accepting a demonstration basis. The point of the evaluation is to test your practice, not ours.",
  },
  {
    n: "03",
    title: "Change an input deliberately",
    body: "Adjust one parameter and observe which results move. This is the quickest way to confirm the workflow is transparent rather than opaque.",
  },
  {
    n: "04",
    title: "Compare configurations on weight",
    body: "Run the same duty through more than one configuration and review the weight analysis to see how design comparison works in practice.",
  },
  {
    n: "05",
    title: "Generate the datasheet",
    body: "Take the design through to a generated engineering datasheet and check the output against what your projects require.",
  },
];

const GLOSSARY: [string, string][] = [
  ["LV", "Two-phase gas/liquid separation duty."],
  ["LL", "Two-phase liquid/liquid separation duty."],
  ["LLV", "Three-phase duty involving gas and two liquid phases."],
  ["Design criteria", "The sizing practice and engineering basis applied to a calculation."],
  ["Design conditions", "The conditions the separator is designed against."],
  ["Vessel geometry", "The separator dimensions produced by the sizing calculation."],
  ["Weight analysis", "Evaluation of vessel weight used to compare design configurations."],
  ["Engineering datasheet", "Structured design documentation generated from the workspace."],
];

const GUIDES: { to: "/product" | "/product/how-it-works" | "/methodology" | "/product/separator-design" | "/solutions/workflow-comparison" | "/faq"; label: string; body: string }[] = [
  { to: "/product", label: "Product overview", body: "What OmniSEP does and how the workspace is organised." },
  { to: "/product/how-it-works", label: "Workflow reference", body: "Each stage, its inputs and its outputs." },
  { to: "/methodology", label: "Methodology", body: "How the design basis stays visible and traceable." },
  { to: "/product/separator-design", label: "Configuration guide", body: "Choosing between LV, LL and LLV duties." },
  { to: "/solutions/workflow-comparison", label: "Workflow comparison", body: "Where the time is actually saved." },
  { to: "/faq", label: "FAQ", body: "Common technical and access questions." },
];

function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Material for engineers evaluating OmniSEP"
        intro="This library collects the orientation material we are asked for most often: how to structure a technical evaluation, the terminology used across the product, and where each part of the workflow is documented."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <SectionLabel index="01">Technical evaluation</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            How to run a meaningful evaluation
          </SectionHeading>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {EVALUATION.map((e) => (
              <li key={e.n} className="bg-background p-7">
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{e.n}</span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.body}</p>
              </li>
            ))}
            <li className="flex flex-col justify-center bg-surface p-7">
              <p className="text-sm leading-relaxed text-muted-foreground">
                We will walk through these steps with you on a technical demo.
              </p>
              <ButtonLink to="/demo" className="mt-4 self-start">
                Book a Technical Demo
              </ButtonLink>
            </li>
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <SectionLabel index="02">Terminology</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Terms used across OmniSEP
              </SectionHeading>
              <dl className="mt-8 border-t border-border">
                {GLOSSARY.map(([term, definition]) => (
                  <div
                    key={term}
                    className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-border py-4"
                  >
                    <dt className="font-mono text-[12px] tracking-[0.06em] text-foreground">
                      {term}
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{definition}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <SectionLabel index="03">Documentation map</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">Where to read next</SectionHeading>
              <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border">
                {GUIDES.map((g) => (
                  <Link
                    key={g.to}
                    to={g.to}
                    className="group bg-background p-5 transition-colors hover:bg-muted"
                  >
                    <h3 className="text-sm font-semibold text-foreground">
                      {g.label} <span className="text-accent">→</span>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <DemoCta title="Ask the engineering team a technical question." />

      <NextPages
        items={[
          { to: "/faq", label: "FAQ", body: "Access, configurations and support questions." },
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "The reasoning behind the workflow.",
          },
          { to: "/pricing", label: "Pricing", body: "Plans for individuals and teams." },
        ]}
      />
    </>
  );
}
