import { OPERATORS_ENABLED } from "@/lib/site-features";
import { createFileRoute, redirect } from "@tanstack/react-router";

import operatingFacility from "@/assets/operating-facility.jpg";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Separator design for operators and technical departments | OmniSEP";
const DESCRIPTION =
  "OmniSEP supports operators and in-house technical departments carrying out separator sizing checks and engineering studies on existing and planned facilities.";

export const Route = createFileRoute("/solutions/operators")({
  beforeLoad: () => {
    if (!OPERATORS_ENABLED) throw redirect({ to: "/solutions", statusCode: 302 });
  },
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/solutions/operators" }),
  component: Page,
});

const CHAIN = [
  {
    step: "Existing conditions",
    body: "The separator as it is operated today, described by process data and the design basis it was sized against.",
  },
  {
    step: "Changed conditions",
    body: "New flow conditions, a modification or a different operating case are entered against the same stated basis.",
  },
  {
    step: "Engineering review",
    body: "The design is re-evaluated and the outcome documented, with the inputs and criteria visible alongside the result.",
  },
];

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions · Operators"
        title="In-house separator studies without rebuilding the calculation"
        intro="Operating and technical departments are asked to check separator duties as conditions change. The engineering question is usually straightforward. Producing a defensible answer quickly is the difficult part."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <figure className="overflow-hidden rounded-lg border border-border">
              <img
                src={operatingFacility}
                alt="Horizontal separator vessels and pipework at an operating gas processing facility at dusk"
                loading="lazy"
                width={1600}
                height={1200}
                className="block aspect-[4/3] w-full object-cover"
              />
            </figure>
            <div>
              <SectionLabel index="01">In-house studies</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Studies are often one-off, the method should not be
              </SectionHeading>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Separator checks tend to arrive between other work, and the calculation is often
                inherited from whoever did it last. A workflow that states its inputs and its design
                criteria makes the answer repeatable by anyone in the department.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <SectionLabel index="02" onDark>
            The review path
          </SectionLabel>
          <SectionHeading className="mt-5 max-w-xl">
            From the conditions you have to the answer you can defend
          </SectionHeading>

          <ol className="mt-12 grid gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-4">
            {CHAIN.map((c, i) => (
              <li key={c.step} className="contents">
                <div className="rounded-lg border border-navy-line p-7">
                  <p className="label-mono text-accent">{c.step}</p>
                  <p className="mt-4 text-sm leading-relaxed text-navy-muted">{c.body}</p>
                </div>
                {i < CHAIN.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden self-center text-2xl text-accent lg:inline"
                  >
                    &rsaquo;
                  </span>
                )}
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
                What technical departments use it for
              </SectionHeading>
            </div>
            <ul className="space-y-4 self-end border-l border-border pl-6">
              {[
                "Checking separator sizing against revised operating conditions.",
                "Carrying out internal studies across LV, LL and LLV duties.",
                "Keeping a consistent, visible design basis across the department.",
                "Producing a datasheet that documents the study result.",
              ].map((f) => (
                <li key={f} className="text-[15px] leading-relaxed text-foreground">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <DemoCta title="See a separator check carried out in OmniSEP." />

      <NextPages
        items={[
          {
            to: "/product/how-it-works",
            label: "How It Works",
            body: "Every stage from process data to engineering datasheet.",
          },
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How inputs, criteria and results stay connected.",
          },
          { to: "/contact", label: "Contact", body: "Speak to the engineering team." },
        ]}
      />
    </>
  );
}
