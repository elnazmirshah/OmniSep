import { createFileRoute } from "@tanstack/react-router";

import omnisep2 from "@/assets/omnisep2.png.asset.json";
import {
  ButtonLink,
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  ParameterTable,
  SectionHeading,
  SectionLabel,
  TechCell,
  TechGrid,
  meta,
} from "@/components/site/ui";

const TITLE = "Product Overview | OmniSEP separator design software";
const DESCRIPTION =
  "OmniSEP is specialised software for two- and three-phase separator design: visible inputs, engineer-controlled criteria, automatic sizing, weight analysis and datasheet generation.";

export const Route = createFileRoute("/product/")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/product" }),
  component: ProductPage,
});

const REGIONS = [
  {
    label: "Design Inputs",
    title: "Process data entered by the engineer",
    body: "Flow conditions and fluid phase information are entered explicitly. Nothing is assumed silently on your behalf.",
  },
  {
    label: "Design Conditions",
    title: "Design criteria remain editable",
    body: "Sizing practices and design conditions are set as visible parameters, so the basis of a design can be reviewed and adjusted.",
  },
  {
    label: "Separator Configuration",
    title: "Choose the separation duty",
    body: "Select an LV, LL or LLV configuration and the vessel arrangement the design should follow.",
  },
  {
    label: "Vessel Geometry",
    title: "Geometry derived from the stated basis",
    body: "Vessel dimensions follow from the entered process data and design criteria, and update when those inputs change.",
  },
  {
    label: "Weight Analysis",
    title: "Weight evaluated with the design",
    body: "Vessel weight is analysed alongside the geometry so configurations can be compared rather than checked afterwards.",
  },
  {
    label: "Design Results",
    title: "Results tied to their inputs",
    body: "Results are presented in the same workspace as the inputs that produced them, so a change can always be traced.",
  },
  {
    label: "Datasheet Generation",
    title: "Documentation from the same model",
    body: "Structured engineering datasheets are generated from the design in the workspace, not re-typed into a separate document.",
  },
];

function ProductPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product"
        title="Separator design software built around engineering judgement"
        intro="OmniSEP brings separator sizing, weight analysis and design documentation into one specialised workflow. The engineer defines the basis; the software carries out the repetitive work and shows how the result was reached."
        aside={
          <div className="rounded-lg border border-navy-line p-6">
            <p className="label-mono text-accent">At a glance</p>
            <ul className="mt-4 space-y-3 text-sm text-navy-muted">
              <li>Two- and three-phase separator design (LV, LL, LLV)</li>
              <li>Automatic sizing from defined engineering criteria</li>
              <li>Integrated vessel weight analysis and optimisation</li>
              <li>Structured engineering datasheet generation</li>
              <li>Browser-based, no local installation</li>
            </ul>
          </div>
        }
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel index="01">Not a black box</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Every result stays connected to its inputs
              </SectionHeading>
            </div>
            <p className="self-end text-base leading-relaxed text-muted-foreground">
              A separator design is only useful if it can be explained. In OmniSEP the process
              data, the design criteria and the resulting geometry are held together in one model,
              so a reviewer can see what was assumed, what was calculated and what changed between
              iterations.
            </p>
          </div>

          <ParameterTable
            caption="Input → result relationship"
            head={["What you define", "What follows from it"]}
            rows={[
              ["Process data", "The duty the separator must handle"],
              ["Design criteria", "The sizing basis applied to the calculation"],
              ["Separator configuration", "The vessel arrangement and phases considered"],
              ["Sizing outcome", "Vessel geometry consistent with the stated basis"],
              ["Geometry and configuration", "Vessel weight used for comparison and optimisation"],
              ["Accepted design", "The engineering datasheet issued from the workspace"],
            ]}
          />
          <p className="mt-4 text-sm text-muted-foreground">
            Change an input and the dependent results follow, the design basis is never hidden
            behind a single answer.
          </p>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel index="02" onDark>
              The workspace
            </SectionLabel>
            <SectionHeading className="mt-5">
              Engineering decisions, visible in one workspace.
            </SectionHeading>
            <p className="mt-6 text-base leading-relaxed text-navy-muted">
              Projects hold the separator cases you are working on, with sizing runs and weight
              analyses kept alongside the design they belong to.
            </p>
          </div>
          <figure className="mt-12 overflow-hidden rounded-lg border border-navy-line bg-background shadow-lg">
            <img
              src={omnisep2.url}
              alt="OmniSEP projects workspace showing separator sizing cases, weight analyses and recent project activity"
              loading="lazy"
              className="block w-full"
            />
            <figcaption className="border-t border-navy-line bg-navy px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-navy-muted uppercase">
              Projects view in OmniSEP
            </figcaption>
          </figure>
        </Container>
      </section>


      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionLabel index="03">Workspace regions</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            What each part of the workspace is for
          </SectionHeading>
          <div className="mt-12">
            <TechGrid>
              {REGIONS.map((r) => (
                <TechCell key={r.label} label={r.label} title={r.title}>
                  {r.body}
                </TechCell>
              ))}
              <div className="flex flex-col justify-center bg-background p-7 lg:p-8">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Want to see these regions with a live separator design?
                </p>
                <ButtonLink to="/demo" className="mt-4 self-start">
                  Book a Technical Demo
                </ButtonLink>
              </div>
            </TechGrid>
          </div>
        </Container>
      </section>

      <DemoCta />

      <NextPages
        items={[
          {
            to: "/product/separator-design",
            label: "Separator Design",
            body: "The full set of separator engineering functions in OmniSEP.",
          },
          {
            to: "/product/how-it-works",
            label: "Engineering Workflow",
            body: "Stage by stage, from process data to issued datasheet.",
          },
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How the design basis stays visible and reviewable.",
          },
        ]}
      />
    </>
  );
}
