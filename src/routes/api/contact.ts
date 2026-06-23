import { createAPIFileRoute } from "@tanstack/react-start/api";
import { Resend } from "resend";
import { z } from "zod";

// Instantiated once at module scope — reused across all requests.
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.string().max(60).optional().or(z.literal("")),
  projectType: z.string().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(1500),
});

export const APIRoute = createAPIFileRoute("/api/contact")({
  POST: async ({ request }) => {
    const body = await request.json().catch(() => null);
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ error: "Invalid payload" }, { status: 400 });
    }

    const { name, email, company, budget, projectType, message } = parsed.data;

    if (!resend) {
      // Dev fallback — log to console when RESEND_API_KEY is not configured.
      console.log("[contact form]", parsed.data);
      return Response.json({ ok: true });
    }

    const { error } = await resend.emails.send({
      from: "Alex Nebo Studio <no-reply@maillab.live>",
      to: "stormofelysium@gmail.com",
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` · ${company}` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        budget ? `Budget: ${budget}` : null,
        projectType ? `Project type: ${projectType}` : null,
        `\nMessage:\n${message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("[resend error]", error);
      return Response.json({ error: "Failed to send" }, { status: 500 });
    }

    return Response.json({ ok: true });
  },
});
