import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);

const demoSchema = z.object({
  fullName: text(120).min(2, "Please enter your name"),
  workEmail: text(255).email("Please enter a valid work email"),
  company: text(160).min(2, "Please enter your company"),
  role: text(120).optional().default(""),
  country: text(120).optional().default(""),
  projectContext: text(160).optional().default(""),
  message: text(2000).optional().default(""),
});

const contactSchema = z.object({
  fullName: text(120).min(2, "Please enter your name"),
  workEmail: text(255).email("Please enter a valid work email"),
  company: text(160).optional().default(""),
  enquiryType: text(120).optional().default(""),
  message: text(2000).min(10, "Please add a little more detail"),
});

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => demoSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("demo_requests").insert({
      full_name: data.fullName,
      work_email: data.workEmail,
      company: data.company,
      role: data.role || null,
      country: data.country || null,
      project_context: data.projectContext || null,
      message: data.message || null,
    });
    if (error) {
      console.error("demo_requests insert failed", error);
      throw new Error("We could not record your request. Please try again.");
    }
    return { ok: true as const };
  });

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      full_name: data.fullName,
      work_email: data.workEmail,
      company: data.company || null,
      enquiry_type: data.enquiryType || null,
      message: data.message,
    });
    if (error) {
      console.error("contact_messages insert failed", error);
      throw new Error("We could not send your message. Please try again.");
    }
    return { ok: true as const };
  });
