import { createFileRoute } from "@tanstack/react-router";

import { Container, NextPages, PageHeader, meta } from "@/components/site/ui";

const TITLE = "Privacy Policy | OmniSEP by Cumulus Engineering LTD";
const DESCRIPTION =
  "How Cumulus Engineering LTD handles the details you submit through the OmniSEP website, including demo requests and contact messages.";

export const Route = createFileRoute("/privacy")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/privacy" }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    n: "01",
    title: "What this notice covers",
    body: "This notice covers the details you choose to send us through this website: demo requests, contact messages and any email you send to the engineering team.",
  },
  {
    n: "02",
    title: "What we collect",
    body: "Only what you enter in a form: your name, work email, company, and optionally your role, country, project context and message. We do not ask for personal information beyond what is needed to reply.",
  },
  {
    n: "03",
    title: "Why we hold it",
    body: "To answer your enquiry, to arrange a technical demo, and to follow up on the discussion that results. We do not sell your details or pass them to third parties for marketing.",
  },
  {
    n: "04",
    title: "How long we keep it",
    body: "Enquiry records are kept for as long as they remain relevant to the discussion with you, and are removed on request.",
  },
  {
    n: "05",
    title: "Design data in OmniSEP",
    body: "Separator cases and design inputs entered into the OmniSEP application belong to the engineer and organisation that created them, and are not used for any purpose other than running the software for you.",
  },
  {
    n: "06",
    title: "Requests and questions",
    body: "To ask what we hold, to correct it or to have it removed, write to info@omnisep.co.uk. Requests are handled by Cumulus Engineering LTD.",
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        intro="A plain description of what happens to the details you send us through this website. OmniSEP is a product of Cumulus Engineering LTD."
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
          { to: "/terms", label: "Terms of Service", body: "The basis on which OmniSEP is provided." },
          { to: "/contact", label: "Contact", body: "Ask about the details we hold." },
          { to: "/company", label: "About", body: "Cumulus Engineering LTD." },
        ]}
      />
    </>
  );
}
