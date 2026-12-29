import { createFileRoute } from "@tanstack/react-router";

import omnisep3 from "@/assets/omnisep3.png.asset.json";
import { VesselCrossSection } from "@/components/diagrams/VesselCrossSection";

import {
  Container,
  DemoCta,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";

const TITLE = "Separator Design | LV, LL and LLV configurations | OmniSEP";
const DESCRIPTION =
  "OmniSEP supports LV gas/liquid, LL liquid/liquid and LLV three-phase separator design, each with its own configuration inputs and design considerations.";

export const Route = createFileRoute("/product/separator-design")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/product/separator-design" }),
  component: ConfigurationsPage,
});

const CONFIGS = [
  {
    duty: "Gas/Liquid",
    code: "LV Separation",
    variant: "LV" as const,
    body: "Two-phase gas/liquid separator design. The design distinguishes a vapour phase from a single liquid phase.",
    considerations: [
      "Vapour and liquid conditions defined separately",
      "Sizing follows the gas/liquid duty",
      "One liquid interface considered in the geometry",
    ],
  },
  {
    duty: "Liquid/Liquid",
    code: "LL Separation",
    variant: "LL" as const,
    body: "Two-phase liquid/liquid separator design. The design addresses two liquid phases rather than a gas/liquid split.",
    considerations: [
      "Both liquid phases described in the inputs",
      "Sizing follows the liquid/liquid duty",
      "Interface between the liquid phases considered",
    ],
  },
  {
    duty: "Gas/Liquid/Liquid",
    code: "LLV Separation",
    variant: "LLV" as const,
    body: "Three-phase separator design involving gas and two liquid phases within a single vessel.",
    considerations: [
      "Gas and two liquid phases defined together",
      "Sizing follows the three-phase duty",
      "Two interfaces considered in the geometry",
    ],
  },
];

function ConfigurationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product · Configurations"
        title="Built for multiple separation duties"
        intro="OmniSEP covers two- and three-phase separator design. The configuration you select determines which phases the design accounts for and which inputs are required, and it is stated explicitly in the workspace."
      />

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <figure className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
              <img
                src={omnisep3.url}
                alt="OmniSEP design criteria screen with separator schematic and vertical and horizontal separator criteria"
                loading="lazy"
                className="block w-full"
              />
              <figcaption className="border-t border-border bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
                Design criteria and sizing setup in OmniSEP
              </figcaption>
            </figure>
            <div>
              <SectionLabel index="01">Design criteria</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                The basis is entered, not assumed
              </SectionHeading>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Criteria for vertical and horizontal separators are set out in the workspace next
                to the separator arrangement they apply to. The values you enter are the values the
                sizing works from, and they stay visible while the design is developed.
              </p>
            </div>
          </div>
        </Container>
      </section>



      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="space-y-px overflow-hidden rounded-lg border border-border bg-border">
            {CONFIGS.map((c) => (
              <article
                key={c.code}
                className="grid gap-8 bg-background p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 lg:p-10"
              >
                <div>
                  <p className="label-mono text-muted-foreground">{c.duty}</p>
                  <h2 className="mt-3 text-xl font-semibold text-foreground lg:text-2xl">
                    {c.code}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
                <ul className="space-y-2.5 border-l border-border pl-6">
                  {c.considerations.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
                <VesselCrossSection variant={c.variant} className="w-full" />
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Cross-sections are schematic representations of the separation duty. They illustrate
            phase arrangement only and carry no sample design values.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel>Choosing a configuration</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                The duty is an engineering decision
              </SectionHeading>
            </div>
            <p className="self-end text-base leading-relaxed text-muted-foreground">
              OmniSEP does not infer the separation duty for you. You select the configuration that
              matches the service, and the workspace then asks for the inputs that configuration
              requires. Because the choice is explicit, a reviewer can see immediately which duty a
              design was prepared for.
            </p>
          </div>
        </Container>
      </section>

      <DemoCta title="See a configuration sized end to end." />

      <NextPages
        items={[
          {
            to: "/product/weight-optimisation",
            label: "Weight Optimisation",
            body: "Comparing configurations before a design is fixed.",
          },

          {
            to: "/solutions",
            label: "Engineering Teams",
            body: "How different teams apply separator design work.",
          },
          {
            to: "/methodology",
            label: "Engineering Methodology",
            body: "How design criteria are stated and reviewed.",
          },
        ]}
      />
    </>
  );
}
