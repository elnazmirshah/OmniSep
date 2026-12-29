import { createFileRoute } from "@tanstack/react-router";

import engineeringReview from "@/assets/engineering-review.jpg";
import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Separator design for process consultancies | OmniSEP";
const DESCRIPTION =
  "OmniSEP gives process engineering consultancies a consistent separator design method and a defensible basis behind every result issued to a client.";

export const Route = createFileRoute("/solutions/consultancies")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/solutions/consultancies" }),
  component: Page,
});

const QUESTIONS: [string, string][] = [
  [
    "Which criteria were applied?",
    "The design criteria are entered as an editable basis and stay attached to the design, so they can be shown rather than described.",
  ],
  [
    "What happens if a condition changes?",
    "The input is edited and the design re-evaluated in the same workspace, which makes sensitivity work part of the study rather than an extra exercise.",
  ],
  [
    "Could another engineer reproduce this?",
    "The workflow is the same regardless of who runs it, so review and handover inside the practice do not depend on one person's spreadsheet.",
  ],
  [
    "Why this configuration?",
    "Alternatives can be produced from the same duty and compared on vessel weight before a recommendation is made.",
  ],
];

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions · Process Consultancies"
        title="One method, applied consistently across clients"
        intro="Consultancy work moves between clients, studies and design bases. The credibility of the advice depends on the method being consistent and on being able to show a client exactly how a result was reached."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <figure className="overflow-hidden rounded-lg border border-border">
            <img
              src={engineeringReview}
              alt="Two process engineers reviewing separator drawings and a process diagram on a laptop"
              loading="lazy"
              width={1600}
              height={1200}
              className="block aspect-[21/9] w-full object-cover"
            />
            <figcaption className="border-t border-border bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
              A separator result is reviewed against the basis behind it
            </figcaption>
          </figure>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <SectionLabel index="01">The client conversation</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                The basis matters as much as the answer
              </SectionHeading>
            </div>
            <p className="self-end text-base leading-relaxed text-muted-foreground">
              A client reviewing a separator size will ask which criteria were applied and what
              happens if a condition changes. Answering that from a personal spreadsheet is slow,
              and it puts the method in one engineer's hands rather than the practice's.
            </p>
          </div>

          <dl className="mt-12 border-t border-border">
            {QUESTIONS.map(([q, a]) => (
              <div
                key={q}
                className="grid gap-x-12 gap-y-2 border-b border-border py-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
              >
                <dt className="text-base font-semibold text-foreground">{q}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel index="02" onDark>
                In practice
              </SectionLabel>
              <SectionHeading className="mt-5">How a study is prepared</SectionHeading>
            </div>
            <ul className="space-y-4 self-end border-l border-navy-line pl-6">
              {[
                "Preparing separator sizing studies across two- and three-phase duties.",
                "Showing a client the inputs, the criteria and the resulting geometry side by side.",
                "Testing alternative configurations and their weight before making a recommendation.",
                "Issuing a datasheet generated from the design presented in the study.",
              ].map((f) => (
                <li key={f} className="text-[15px] leading-relaxed text-navy-foreground">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <DemoCta title="See how a study is prepared in OmniSEP." />

      <NextPages
        items={[
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How inputs, criteria and results stay connected.",
          },
          {
            to: "/product/datasheets",
            label: "Engineering Datasheets",
            body: "Documentation produced from the accepted design.",
          },
          { to: "/pricing", label: "Pricing", body: "Access for individual engineers and for teams." },
        ]}
      />
    </>
  );
}
