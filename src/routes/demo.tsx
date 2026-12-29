import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

import omnisep5 from "@/assets/omnisep5.png.asset.json";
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
import { submitDemoRequest } from "@/lib/inquiries.functions";

const TITLE = "Book a Technical Demo | OmniSEP separator design software";
const DESCRIPTION =
  "Request a technical walkthrough of OmniSEP and see a separator design move from process data and design criteria through sizing, weight optimisation and engineering datasheet generation.";

export const Route = createFileRoute("/demo")({
  head: () => meta({ title: TITLE, description: DESCRIPTION, path: "/demo" }),
  component: DemoPage,
});

const AGENDA = [
  {
    n: "01",
    title: "Your separator case",
    body: "We start from a duty you recognise, ideally one you have already sized, so the walkthrough is measured against your own expectations.",
  },
  {
    n: "02",
    title: "Design inputs and criteria",
    body: "We enter the process data and set the design criteria explicitly, so you can see exactly what basis the calculation is working from.",
  },
  {
    n: "03",
    title: "Sizing and evaluation",
    body: "The separator is sized from that basis and the resulting geometry is reviewed against the inputs that produced it.",
  },
  {
    n: "04",
    title: "Iteration and weight",
    body: "We change a parameter, re-evaluate the design and compare configurations on vessel weight.",
  },
  {
    n: "05",
    title: "Engineering datasheet",
    body: "The accepted design is taken through to a generated engineering datasheet so you can assess the deliverable.",
  },
  {
    n: "06",
    title: "Your questions",
    body: "Technical questions about criteria, configurations or access are answered directly by the engineering team.",
  },
];

const CONTEXTS = [
  "Evaluating OmniSEP for a project",
  "Evaluating OmniSEP for a team",
  "Separator sizing study",
  "Revalidating an existing design",
  "Equipment design and quotation",
  "Other",
];

function DemoForm() {
  const send = useServerFn(submitDemoRequest);
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  if (status === "done") {
    return (
      <div className="rounded-lg border border-navy-line bg-navy-foreground/[0.03] p-8">
        <p className="label-mono text-accent">Request received</p>
        <h2 className="mt-4 text-2xl font-semibold text-navy-foreground">
          Thank you. Your demo request has been logged.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-navy-muted">
          The engineering team will reply to the work email you provided to arrange a time. If you
          need to add anything before then, write to info@omnisep.co.uk.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[12px] text-accent hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      className="rounded-lg border border-navy-line bg-navy-foreground/[0.03] p-6 lg:p-8"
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
              role: String(fd.get("role") ?? ""),
              country: String(fd.get("country") ?? ""),
              projectContext: String(fd.get("projectContext") ?? ""),
              message: String(fd.get("message") ?? ""),
            },
          });
          setStatus("done");
        } catch (err) {
          setStatus("idle");
          setError(
            err instanceof Error && err.message
              ? "Please check the highlighted details and try again."
              : "Something went wrong. Please try again.",
          );
        }
      }}
    >
      <p className="label-mono text-accent">Request a technical demo</p>
      <h2 className="mt-3 text-xl font-semibold text-navy-foreground">
        Tell us about your separator work
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" required>
          <TextInput id="fullName" name="fullName" required autoComplete="name" maxLength={120} />
        </Field>
        <Field label="Work email" htmlFor="workEmail" required>
          <TextInput
            id="workEmail"
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            maxLength={255}
          />
        </Field>
        <Field label="Company" htmlFor="company" required>
          <TextInput id="company" name="company" required autoComplete="organization" maxLength={160} />
        </Field>
        <Field label="Role" htmlFor="role">
          <TextInput id="role" name="role" placeholder="Process engineer" maxLength={120} />
        </Field>
        <Field label="Country" htmlFor="country">
          <TextInput id="country" name="country" autoComplete="country-name" maxLength={120} />
        </Field>
        <Field label="Project context" htmlFor="projectContext">
          <Select id="projectContext" name="projectContext" defaultValue="">
            <option value="">Select an option</option>
            {CONTEXTS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          label="Message"
          htmlFor="message"
          className="sm:col-span-2"
          hint="Separation duty, design criteria you work to, or a preferred time window."
        >
          <TextArea id="message" name="message" rows={4} maxLength={2000} />
        </Field>
      </div>

      {error && (
        <div className="mt-5">
          <FormError>{error}</FormError>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <SubmitButton pending={status === "pending"}>Request Technical Demo</SubmitButton>
        <p className="text-[12px] leading-relaxed text-navy-muted">
          We use your details only to arrange and follow up the demo.
        </p>
      </div>
    </form>
  );
}

function DemoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book a Technical Demo"
        title="See OmniSEP on a real separator design."
        intro="A technical demo is a working session, not a slide deck. Request a walkthrough and see how OmniSEP moves from design inputs to sizing, optimisation and engineering documentation."
        aside={<DemoForm />}
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <SectionLabel index="01">Agenda</SectionLabel>
          <SectionHeading className="mt-5 max-w-xl text-foreground">
            What the session covers
          </SectionHeading>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {AGENDA.map((a) => (
              <li key={a.n} className="bg-background p-7">
                <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{a.n}</span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-navy py-16 text-navy-foreground lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel index="02" onDark>
              What you will see
            </SectionLabel>
            <SectionHeading className="mt-5">The workspace, not a presentation</SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-navy-muted">
              The session is run in the product. You see the inputs, the design criteria, the
              geometry and the datasheet generation as they are used day to day.
            </p>
          </div>
          <figure className="mt-12 overflow-hidden rounded-lg border border-navy-line bg-background shadow-lg">
            <img
              src={omnisep5.url}
              alt="OmniSEP weight analysis screen with design specification inputs, separator schematic and a weight comparison chart"
              loading="lazy"
              className="block w-full"
            />
            <figcaption className="border-t border-navy-line bg-navy px-5 py-3 font-mono text-[11px] tracking-[0.1em] text-navy-muted uppercase">
              An example of the workspace covered in the session
            </figcaption>
          </figure>

          <div className="mt-10">
            <ButtonLink to="/contact" variant="outlineDark" className="px-6 py-3">
              Other enquiries
            </ButtonLink>
          </div>
        </Container>
      </section>

      <NextPages
        items={[
          { to: "/resources", label: "Prepare for the demo", body: "How to structure a technical evaluation." },
          { to: "/product/how-it-works", label: "Engineering Workflow", body: "The stages the session follows." },
          { to: "/pricing", label: "Pricing", body: "Access options once you have evaluated." },
        ]}
      />
    </>
  );
}
