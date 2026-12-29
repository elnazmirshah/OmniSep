import { createFileRoute } from "@tanstack/react-router";

import { Container, DemoCta, NextPages, PageHeader, SectionLabel, meta } from "@/components/site/ui";

const TITLE = "FAQ | OmniSEP separator design software";
const DESCRIPTION =
  "Answers about separator configurations, design criteria, engineering datasheets, access and support for OmniSEP by Cumulus Engineering LTD.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...meta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: GROUPS.flatMap((g) =>
            g.items.map((i) => ({
              "@type": "Question",
              name: i.q,
              acceptedAnswer: { "@type": "Answer", text: i.a },
            })),
          ),
        }),
      },
    ],
  }),
  component: FaqPage,
});

const GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Product",
    items: [
      {
        q: "What does OmniSEP do?",
        a: "OmniSEP is engineering software for the design and optimisation of two- and three-phase separators. It covers automatic sizing, weight analysis and optimisation, and the generation of engineering datasheets within one workflow.",
      },
      {
        q: "Which separator configurations are supported?",
        a: "LV (gas/liquid), LL (liquid/liquid) and LLV (gas and two liquid phases) configurations are supported.",
      },
      {
        q: "Is OmniSEP a process simulator?",
        a: "No. OmniSEP is specialised in separator engineering rather than general process simulation. That focus is deliberate and is what allows the separator workflow to be as direct as it is.",
      },
      {
        q: "Do I have to install anything?",
        a: "No. OmniSEP is used in a web browser.",
      },
    ],
  },
  {
    title: "Engineering",
    items: [
      {
        q: "Can I apply my own design criteria?",
        a: "Yes. Design criteria and sizing practices are adjustable, so a calculation can follow your company or project practice rather than a fixed internal basis.",
      },
      {
        q: "Can I see how a result was produced?",
        a: "Inputs, design conditions and configuration remain visible alongside the resulting geometry, so a result can be traced back to the basis that produced it and re-examined when an input changes.",
      },
      {
        q: "Does OmniSEP make engineering decisions for me?",
        a: "No. OmniSEP automates repetitive calculation and documentation work. Choosing criteria, interpreting results and accepting a design remain engineering decisions.",
      },
      {
        q: "What form does the output take?",
        a: "Designs can be issued as structured engineering datasheets generated from the workspace, so the document reflects the design as calculated.",
      },
    ],
  },
  {
    title: "Access and support",
    items: [
      {
        q: "How is OmniSEP licensed?",
        a: "OmniSEP is available on subscription plans covering individual use through to organisational access. See the pricing page for the current options.",
      },
      {
        q: "Can a team share access?",
        a: "Team and organisational access is available. Contact the engineering team to discuss the arrangement that suits your organisation.",
      },
      {
        q: "How do I evaluate the software?",
        a: "Book a technical demo and bring a separator design you already know. The resources page sets out how to structure an evaluation.",
      },
      {
        q: "Who develops OmniSEP?",
        a: "OmniSEP is developed by Cumulus Engineering LTD, which builds online software for complex engineering design calculations. Enquiries can be sent to info@omnisep.co.uk.",
      },
    ],
  },
];

function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources · FAQ"
        title="Questions engineers ask before evaluating OmniSEP"
        intro="Answers below cover the product, the engineering approach and how access works. If something is not addressed here, the engineering team will answer it directly."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="FAQ sections" className="lg:sticky lg:top-24 lg:self-start">
              <SectionLabel>Sections</SectionLabel>
              <ul className="mt-5 space-y-2.5">
                {GROUPS.map((g) => (
                  <li key={g.title}>
                    <a
                      href={`#${g.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-14">
              {GROUPS.map((g) => (
                <section key={g.title} id={g.title.toLowerCase().replace(/\s+/g, "-")}>
                  <h2 className="text-2xl font-semibold tracking-[-0.01em] text-foreground">
                    {g.title}
                  </h2>
                  <dl className="mt-6 border-t border-border">
                    {g.items.map((item) => (
                      <div key={item.q} className="border-b border-border py-6">
                        <dt className="text-base font-semibold text-foreground">{item.q}</dt>
                        <dd className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {item.a}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <DemoCta title="Still have a technical question?" body="Book a technical demo or write to the engineering team and we will answer it against a real separator design." />

      <NextPages
        items={[
          { to: "/resources", label: "Resource Library", body: "Evaluation guidance and terminology." },
          { to: "/pricing", label: "Pricing", body: "Plans for individuals and teams." },
          { to: "/contact", label: "Contact", body: "Reach the engineering team directly." },
        ]}
      />
    </>
  );
}
