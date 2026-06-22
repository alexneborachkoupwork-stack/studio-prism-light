import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Full Name", type: "string" }),
    defineField({ name: "shortName", title: "Short Name / Logo", type: "string" }),
    defineField({ name: "edition", title: "Edition Label", type: "string", description: 'e.g. "Studio Edition 2026"' }),
    defineField({
      name: "roles",
      title: "Roles",
      type: "string",
      description: "Shown in the hero. Separate with · e.g. Creative Director · Architect",
    }),
    defineField({ name: "positioning", title: "Positioning Statement", type: "text", rows: 2 }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "availability", title: "Availability", type: "string" }),
    defineField({ name: "url", title: "Site URL", type: "url" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp URL", type: "url" }),
    defineField({
      name: "portrait",
      title: "Portrait Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "array",
      of: [{ type: "block" }],
      description: "Rich text bio for the About page.",
    }),
    defineField({
      name: "social",
      title: "Social Links",
      type: "object",
      fields: [
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
        defineField({ name: "behance", title: "Behance URL", type: "url" }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
