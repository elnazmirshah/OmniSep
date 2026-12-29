import { createFileRoute } from "@tanstack/react-router";

import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "About OmniSEP | a product of Cumulus Engineering LTD";
const DESCRIPTION =
  "OmniSEP is developed by Cumulus Engineering LTD, which builds online software for complex engineering design calculations. A specialised approach to separator design.";

export const Route = createFileRoute("/company")({
  head: () => ({
    ...meta({ title: TITLE, description: DESCRIPTION, path: "/company" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Cumulus Engineering LTD",
          url: "https://www.omnisep.co.uk/",
          email: "info@omnisep.co.uk",
          description:
            "Cumulus Engineering LTD builds online software for complex engineering design calculations, including OmniSEP separator design software.",
        }),
      },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="Specialised by design."
        intro="OmniSEP focuses specifically on separator engineering rather than trying to cover every process engineering calculation in one platform. This focused approach creates a faster and more streamlined environment for separator design, optimisation and documentation."
        aside={
          <div className="rounded-lg border border-navy-line p-6">
            <p className="label-mono text-accent">Company</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-navy-muted uppercase">
                  Developed by
                </dt>
                <dd className="mt-1 text-navy-foreground">Cumulus Engineering LTD</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-navy-muted uppercase">
                  Product
                </dt>
                <dd className="mt-1 text-navy-foreground">
                  OmniSEP separator design software
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-navy-muted uppercase">
                  Enquiries
                </dt>
                <dd className="mt-1">
                  <a href="mailto:info@omnisep.co.uk" className="text-accent hover:underline">
                    info@omnisep.co.uk
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionLabel index="01">Who builds OmniSEP</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Engineering software, built by engineers
              </SectionHeading>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                OmniSEP is developed by Cumulus Engineering LTD, which builds online software for
                complex engineering design calculations. Separator design was chosen as the focus
                because it is a well-defined, repeatable engineering task that consumes a
                disproportionate amount of manual effort in project work.
              </p>
              <p>
                The product is built for practising process engineers. That shapes decisions
                throughout: design criteria are exposed rather than hidden, results stay attached
                to their inputs, and the deliverable is an engineering datasheet rather than a
                screenshot of a number.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionLabel index="02">How we build</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            Three commitments behind the product
          </SectionHeading>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Engineering control",
                body: "Engineers remain in control of design criteria and sizing assumptions. Automation is applied to effort, never to judgement.",
              },
              {
                title: "Repeatable workflows",
                body: "A structured process that can be repeated across different separator designs, so results are comparable and reviewable.",
              },
              {
                title: "Professional deliverables",
                body: "Moving from engineering calculations towards documented design outputs that can be issued and reviewed.",
              },
            ].map((c) => (
              <div key={c.title} className="border-t border-border pt-5">
                <h3 className="text-base font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="max-w-3xl">
            <SectionLabel index="03" onDark>
              Working with us
            </SectionLabel>
            <SectionHeading className="mt-5">Technical questions get technical answers</SectionHeading>
            <p className="mt-6 text-base leading-relaxed text-navy-muted">
              Enquiries are handled by the engineering team at Cumulus Engineering LTD. If a
              question about separator design, criteria or the software is not answered on this
              site, ask us directly and we will answer it against a real separator design.
            </p>
          </div>
        </Container>
      </section>


      <DemoCta />

      <NextPages
        items={[
          { to: "/contact", label: "Contact", body: "Reach the engineering team at Cumulus Engineering LTD." },
          { to: "/methodology", label: "Engineering Methodology", body: "How the design basis stays visible." },
          { to: "/product", label: "Product Overview", body: "What OmniSEP does in practice." },
        ]}
      />
    </>
  );
}
