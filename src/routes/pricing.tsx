import { createFileRoute } from "@tanstack/react-router";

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

const TITLE = "Pricing | flexible access for engineers and teams | OmniSEP";
const DESCRIPTION =
  "OmniSEP access options for individual engineers and engineering organisations, with monthly and annual subscriptions and team access arranged directly with the engineering team.";

export const Route = createFileRoute("/pricing")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/pricing" }),
  component: PricingPage,
});

const PLANS = [
  {
    name: "Individual access",
    for: "A single engineer",
    body: "Subscription access to OmniSEP for one engineer, covering the full separator design workflow from process data through to engineering datasheets.",
    points: [
      "LV, LL and LLV separator design",
      "Automatic sizing from your design criteria",
      "Weight analysis and design comparison",
      "Engineering datasheet generation",
    ],
    cta: { label: "Discuss Individual Access", to: "/contact" as const },
    note: "Monthly and annual subscriptions are available.",
  },
  {
    name: "Team & organisational access",
    for: "Engineering teams",
    body: "Access arranged for a group of engineers within an organisation. Terms are agreed directly so the arrangement matches how your team is structured.",
    points: [
      "Everything in individual access",
      "Access for multiple engineers",
      "Arrangement agreed with your organisation",
      "Direct contact with the engineering team",
    ],
    cta: { label: "Discuss Team Access", to: "/contact" as const },
    note: "Contact us to discuss requirements and arrangements.",
    featured: true,
  },
];

function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Flexible access for engineers and teams"
        intro="Choose the OmniSEP plan that fits your engineering workflow, from individual use to organisational access. Current rates are confirmed by the engineering team, and team arrangements are agreed directly."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-2">
            {PLANS.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col p-8 lg:p-10 ${plan.featured ? "bg-surface" : "bg-background"}`}
              >
                <p className="label-mono text-muted-foreground">{plan.for}</p>
                <h2 className="mt-3 text-xl font-semibold text-foreground lg:text-2xl">
                  {plan.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{plan.body}</p>
                <ul className="mt-7 space-y-3 border-t border-border pt-6">
                  {plan.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 pt-2 sm:flex-row">
                  <ButtonLink to={plan.cta.to}>{plan.cta.label}</ButtonLink>
                  <ButtonLink to="/demo" variant="outline">
                    Book a Technical Demo
                  </ButtonLink>
                </div>
                <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-muted-foreground">
                  {plan.note}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel>What every plan includes</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                The same engineering capability, whatever the plan
              </SectionHeading>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              {[
                {
                  title: "The full workflow",
                  body: "Process data, design criteria, configuration, sizing, evaluation, weight optimisation and datasheet generation.",
                },
                {
                  title: "Your design criteria",
                  body: "Design criteria are adjustable on every plan. The basis applied to a calculation is always yours.",
                },
                {
                  title: "Browser-based access",
                  body: "OmniSEP runs in a web browser, with no local installation to maintain.",
                },
                {
                  title: "Engineering support",
                  body: "Technical questions are answered by the engineering team at Cumulus Engineering LTD.",
                },
              ].map((c) => (
                <div key={c.title} className="border-t border-border pt-5">
                  <h3 className="text-base font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <DemoCta title="Evaluate before you subscribe." body="Book a technical demo, bring a separator design you already know and see the workflow applied to it." />

      <NextPages
        items={[
          { to: "/faq", label: "FAQ", body: "Licensing, access and support questions." },
          { to: "/solutions", label: "Engineering Teams", body: "Fit by type of organisation." },
          { to: "/contact", label: "Contact", body: "Discuss team access directly." },
        ]}
      />
    </>
  );
}
