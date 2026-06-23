import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MessageCircle, Linkedin, Instagram } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Alex Nebo — Architectural Designer & Visualizer, Madeira Portugal" },
      {
        name: "description",
        content:
          "Contact Alex Nebo — architectural designer and 3D visualizer based in Madeira, Portugal. Enquire about architectural visualization, 3D rendering, BIM, walkthrough video, or brand design projects.",
      },
      { property: "og:title", content: "Contact Alex Nebo — Architectural Designer, Madeira Portugal" },
      { property: "og:description", content: "Get in touch with Alex Nebo for architectural visualization, 3D rendering, interior & exterior design, and AI creative services. Based in Madeira, available worldwide." },
    ],
    links: [{ rel: "canonical", href: `${site.url}/contact` }],
  }),
  component: Contact,
});

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  budget: z.string().max(60).optional().or(z.literal("")),
  projectType: z.string().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Tell me about your project").max(1500),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const budgets = ["< €2k", "€2k – €5k", "€5k – €15k", "€15k+"];
const projectTypes = [
  "Architecture",
  "Interior / Exterior",
  "BIM / CAD",
  "3D Rendering",
  "Brand Design",
  "AI Creative",
];

const inputClass =
  "w-full border border-input bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-foreground";
const labelClass = "font-mono text-[10px] uppercase tracking-[0.2em] opacity-50";

function Contact() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Please check the highlighted fields.");
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) throw new Error("Send failed");

      form.reset();
      toast.success("Message sent — I'll be in touch within 48 hours.");
    } catch {
      toast.error("Something went wrong. Please try emailing directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        index="Contact"
        title="Let's Talk"
        intro="Tell me about your project. The more detail you share, the sharper my response."
      />

      <section className="grid grid-cols-1 gap-16 px-6 pb-24 md:grid-cols-12 md:px-12 md:pb-32">
        {/* Form */}
        <Reveal className="md:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className={labelClass}>Name *</label>
                <input id="name" name="name" className={inputClass} autoComplete="name" />
                {errors.name && <span className="text-xs text-destructive">{errors.name}</span>}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className={labelClass}>Email *</label>
                <input id="email" name="email" type="email" className={inputClass} autoComplete="email" />
                {errors.email && <span className="text-xs text-destructive">{errors.email}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="company" className={labelClass}>Company</label>
                <input id="company" name="company" className={inputClass} autoComplete="organization" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className={labelClass}>Budget</label>
                <select id="budget" name="budget" className={inputClass} defaultValue="">
                  <option value="">Select range</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="projectType" className={labelClass}>Project Type</label>
              <select id="projectType" name="projectType" className={inputClass} defaultValue="">
                <option value="">Select type</option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className={labelClass}>Message *</label>
              <textarea id="message" name="message" rows={6} className={inputClass} />
              {errors.message && <span className="text-xs text-destructive">{errors.message}</span>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="self-start bg-foreground px-12 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent disabled:opacity-50"
            >
              {submitting ? "Sending…" : "Let's Build Something Exceptional"}
            </button>
          </form>
        </Reveal>

        {/* Alternative contact */}
        <Reveal className="flex flex-col gap-8 md:col-span-5" delay={120}>
          <div>
            <span className={labelClass}>Direct</span>
            <div className="mt-4 flex flex-col gap-4">
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4 border-b border-border pb-4 transition-colors hover:text-accent">
                <Mail className="size-4 shrink-0" />
                <span className="text-sm">{site.email}</span>
              </a>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-4 border-b border-border pb-4 transition-colors hover:text-accent">
                <MessageCircle className="size-4 shrink-0" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-4 border-b border-border pb-4 transition-colors hover:text-accent">
                <Linkedin className="size-4 shrink-0" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" className="group flex items-center gap-4 border-b border-border pb-4 transition-colors hover:text-accent">
                <Instagram className="size-4 shrink-0" />
                <span className="text-sm">Instagram</span>
              </a>
            </div>
          </div>
          <div>
            <span className={labelClass}>Studio</span>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {site.location}
              <br />
              {site.availability}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
