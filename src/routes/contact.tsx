import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

import { Field, FormError, Select, SubmitButton, TextArea, TextInput } from "@/components/site/form";
import {
  ButtonLink,
  Container,
  NextPages,
  PageHeader,
  SectionHeading,
  SectionLabel,
  meta,
} from "@/components/site/ui";
import { submitContactMessage } from "@/lib/inquiries.functions";

const TITLE = "Contact the OmniSEP engineering team";
const DESCRIPTION =
  "Contact Cumulus Engineering LTD about OmniSEP: technical questions, team access, demo requests and support. Send a message to the engineering team directly from this page.";

export const Route = createFileRoute("/contact")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/contact" }),
  component: ContactPage,
});

const ENQUIRIES = [
  "Technical question",
  "Team and organisational access",
  "Demo request",
  "Existing user support",
  "Other",
];

const ROUTES = [
  {
    title: "Technical questions",
    body: "Questions about separator configurations, design criteria, sizing or datasheet output.",
  },
  {
    title: "Team and organisational access",
    body: "Arranging OmniSEP access for a group of engineers within your organisation.",
  },
  {
    title: "Demo requests",
    body: "Arranging a technical walkthrough against a separator design of your choosing.",
  },
  {
    title: "Existing users",
    body: "Support for engineers already working in OmniSEP.",
  },
];

function ContactForm() {
  const send = useServerFn(submitContactMessage);
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  if (status === "done") {
    return (
      <div className="rounded-lg border border-border bg-background p-8">
        <p className="label-mono text-accent">Message sent</p>
        <h2 className="mt-4 text-2xl font-semibold text-foreground">
          Thank you. Your message has reached the engineering team.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          We reply to the work email you provided, with a technical answer rather than a sales
          reply.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[12px] text-accent hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="rounded-lg border border-border bg-background p-6 lg:p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setStatus("pending");
        setError(null);
        try {
          await send({
            data: {
              fullName: String(fd.get("fullName") ?? ""),
              workEmail: String(fd.get("workEmail") ?? ""),
              company: String(fd.get("company") ?? ""),
              enquiryType: String(fd.get("enquiryType") ?? ""),
              message: String(fd.get("message") ?? ""),
            },
          });
          setStatus("done");
        } catch {
          setStatus("idle");
          setError("Please check the details and try again.");
        }
      }}
    >
      <p className="label-mono text-muted-foreground">Send a message</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="c-name" required>
          <TextInput id="c-name" name="fullName" required autoComplete="name" maxLength={120} />
        </Field>
        <Field label="Work email" htmlFor="c-email" required>
          <TextInput
            id="c-email"
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            maxLength={255}
          />
        </Field>
        <Field label="Company" htmlFor="c-company">
          <TextInput id="c-company" name="company" autoComplete="organization" maxLength={160} />
        </Field>
        <Field label="Enquiry type" htmlFor="c-type">
          <Select id="c-type" name="enquiryType" defaultValue="">
            <option value="">Select an option</option>
            {ENQUIRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          label="Message"
          htmlFor="c-message"
          required
          className="sm:col-span-2"
          hint="The more technical detail you include, the more precise the answer can be."
        >
          <TextArea id="c-message" name="message" rows={6} required maxLength={2000} />
        </Field>
      </div>

      {error && (
        <div className="mt-5">
          <FormError>{error}</FormError>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <SubmitButton pending={status === "pending"}>Send Message</SubmitButton>
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          Prefer email? Write to{" "}
          <a href="mailto:info@omnisep.co.uk" className="text-accent hover:underline">
            info@omnisep.co.uk
          </a>
          .
        </p>
      </div>
    </form>
  );
}

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak to the engineering team"
        intro="Enquiries about OmniSEP are handled by Cumulus Engineering LTD. Send us the detail of your question and we will respond with a technical answer rather than a sales reply."
        aside={
          <div className="rounded-lg border border-navy-line p-6">
            <p className="label-mono text-accent">Direct contact</p>
            <p className="mt-4 text-sm leading-relaxed text-navy-muted">
              The form on this page reaches the same engineering team. Email remains available if
              you prefer it.
            </p>
            <a
              href="mailto:info@omnisep.co.uk"
              className="mt-4 block font-mono text-base text-navy-foreground hover:underline"
            >
              info@omnisep.co.uk
            </a>
            <p className="mt-4 text-sm leading-relaxed text-navy-muted">
              OmniSEP is a product of Cumulus Engineering LTD.
            </p>
          </div>
        }
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <ContactForm />

            <div>
              <SectionLabel index="01">Where your message goes</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                Four kinds of enquiry, one engineering team
              </SectionHeading>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {ROUTES.map((r) => (
                  <article key={r.title} className="py-5">
                    <h2 className="text-base font-semibold text-foreground">{r.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <SectionLabel index="02">Making an enquiry useful</SectionLabel>
              <SectionHeading className="mt-5 text-foreground">
                What to include in your message
              </SectionHeading>
              <ul className="mt-6 space-y-3">
                {[
                  "The separation duty you are working with (LV, LL or LLV)",
                  "Whether you are evaluating, buying for a team, or already using OmniSEP",
                  "Any design criteria or practice the software would need to reflect",
                  "A preferred time window if you are requesting a demo",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-start rounded-lg border border-border bg-background p-7">
              <p className="label-mono text-muted-foreground">Prefer a walkthrough?</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                A technical demo is usually the fastest way to answer detailed questions, because
                they can be answered against a real separator design rather than in the abstract.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/demo">Book a Technical Demo</ButtonLink>
                <ButtonLink to="/pricing" variant="outline">
                  View Pricing
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <NextPages
        items={[
          { to: "/company", label: "About", body: "Who builds OmniSEP and why." },
          { to: "/faq", label: "FAQ", body: "Answers to common questions." },
          { to: "/resources", label: "Resource Library", body: "Evaluation guidance and terminology." },
        ]}
      />
    </>
  );
}
