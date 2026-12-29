import { Link, createFileRoute } from "@tanstack/react-router";

import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Solutions for engineering teams | OmniSEP";
const DESCRIPTION =
  "How EPC companies, process engineering consultancies, equipment manufacturers and operators apply OmniSEP to separator sizing, design iteration and engineering documentation.";

export const Route = createFileRoute("/solutions/")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/solutions" }),
  component: SolutionsPage,
});

const TEAMS = [
  {
    n: "01",
    to: "/solutions/epc-engineering" as const,
    title: "EPC & Engineering Companies",
    lead: "Accelerate separator sizing and design iterations during project engineering.",
    context:
      "Project engineering rarely settles on the first separator design. Process data changes, criteria are revised and each revision demands the same calculation work again.",
    fit: [
      "Repeat a sizing calculation as project data develops",
      "Keep the design basis visible across revisions",
      "Produce documentation from the same model that was calculated",
    ],
  },
  {
    n: "02",
    to: "/solutions/consultancies" as const,
    title: "Process Engineering Consultancies",
    lead: "Create consistent engineering calculations and deliverables across projects.",
    context:
      "Consultancy work moves between clients and project practices, and consistency of method matters as much as the individual result.",
    fit: [
      "Apply an explicit, adjustable design basis per client",
      "Reproduce a calculation for review or audit",
      "Issue deliverables in a consistent structure",
    ],
  },
  {
    n: "03",
    to: "/solutions/manufacturers" as const,
    title: "Equipment Manufacturers",
    lead: "Evaluate separator configurations efficiently during equipment design.",
    context:
      "Manufacturing enquiries often require several configurations to be assessed before a vessel arrangement is proposed.",
    fit: [
      "Compare configurations against vessel weight",
      "Iterate geometry without rebuilding the calculation",
      "Support proposals with structured design output",
    ],
  },
  {
    n: "04",
    to: "/solutions/operators" as const,
    title: "Operators & Technical Departments",
    lead: "Support separator evaluation and engineering studies across operating facilities.",
    context:
      "Technical departments assess existing separators and study modifications, usually against criteria set in-house.",
    fit: [
      "Evaluate a separator against a stated design basis",
      "Run study cases with controlled assumptions",
      "Record the basis alongside the outcome",
    ],
  },
];

function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Built for engineering teams"
        intro="OmniSEP is used in the same way by any engineer sizing a separator, but the pressure on that work differs by organisation. Choose the page that matches your team."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
            {TEAMS.map((team) => (
              <Link
                key={team.title}
                to={team.to}
                className="group bg-background p-8 transition-colors hover:bg-muted lg:p-10"
              >
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent">{team.n}</p>
                <h2 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-foreground">
                  {team.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground">{team.lead}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{team.context}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-accent">
                  Read more <span className="text-accent">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>


      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel>Common ground</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Different organisations, the same requirement
              </SectionHeading>
            </div>
            <p className="self-end text-base leading-relaxed text-muted-foreground">
              Whatever the setting, a separator design has to be defensible. The criteria must be
              stated, the calculation must be repeatable and the deliverable must match the design
              it came from. OmniSEP is built around those three requirements rather than around a
              single industry.
            </p>
          </div>
        </Container>
      </section>

      <DemoCta title="Discuss how OmniSEP fits your team's workflow." />

      <NextPages
        items={[
          {
            to: "/solutions/workflow-comparison",
            label: "Workflow Comparison",
            body: "Conventional separator calculations alongside OmniSEP.",
          },
          {
            to: "/pricing",
            label: "Pricing",
            body: "Individual and organisational access options.",
          },
          {
            to: "/product/separator-design",
            label: "Separator Design",
            body: "The engineering functions available in the product.",
          },
        ]}
      />
    </>
  );
}
