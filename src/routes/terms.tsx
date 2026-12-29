import { createFileRoute } from "@tanstack/react-router";

import { Container, NextPages, PageHeader, meta } from "@/components/site/ui";

const TITLE = "Terms of Service | OmniSEP by Cumulus Engineering LTD";
const DESCRIPTION =
  "Terms covering the use of OmniSEP, the separator design software supplied by Cumulus Engineering LTD, including access, engineering responsibility and support.";

export const Route = createFileRoute("/terms")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/terms" }),
  component: TermsPage,
});

const SECTIONS = [
  {
    n: "01",
    title: "Who provides OmniSEP",
    body: "OmniSEP is supplied by Cumulus Engineering LTD. Any reference to we or us on this website means Cumulus Engineering LTD as the provider of the software and this website.",
  },
  {
    n: "02",
    title: "Access to the software",
    body: "Access to OmniSEP is provided through a subscription arranged either for an individual engineer or for a group of engineers within an organisation. Access is personal to the engineer it is issued to and should not be shared.",
  },
  {
    n: "03",
    title: "Engineering responsibility",
    body: "OmniSEP is an engineering tool. Design criteria are set by the engineer using the software, and the results follow from those inputs. Responsibility for reviewing, approving and applying any design produced with OmniSEP remains with the engineer and their organisation.",
  },
  {
    n: "04",
    title: "Your data",
    body: "Design inputs and cases entered into OmniSEP belong to you. Enquiries submitted through this website are used to respond to the enquiry and are handled as described in the privacy notice.",
  },
  {
    n: "05",
    title: "Changes to the software",
    body: "OmniSEP is developed continuously. Functionality may be improved or extended over time. Where a change affects how a subscription works, subscribers are informed.",
  },
  {
    n: "06",
    title: "Questions about these terms",
    body: "Questions about these terms, about a subscription or about organisational access can be sent to info@omnisep.co.uk and are answered by the engineering team.",
  },
];

function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        intro="A plain summary of the basis on which OmniSEP is provided by Cumulus Engineering LTD. For a contractual document covering a specific organisational arrangement, contact the engineering team."
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="max-w-3xl divide-y divide-border border-y border-border">
            {SECTIONS.map((s) => (
              <article key={s.n} className="grid gap-4 py-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8">
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{s.n}</span>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <NextPages
        items={[
          { to: "/privacy", label: "Privacy Policy", body: "How enquiry details are handled." },
          { to: "/pricing", label: "Pricing", body: "Individual and organisational access." },
          { to: "/contact", label: "Contact", body: "Questions about these terms." },
        ]}
      />
    </>
  );
}
