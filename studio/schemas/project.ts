import { defineType, defineField, defineArrayMember } from "sanity";

const CATEGORIES = [
  "Architecture",
  "Interior",
  "Exterior",
  "BIM/CAD",
  "3D Modeling",
  "Rendering",
  "Photography",
  "Brand",
  "Graphic",
  "AI Art",
  "AI Video",
];

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  orderings: [
    {
      title: "Manual Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Year (Newest First)",
      name: "yearDesc",
      by: [{ field: "year", direction: "desc" }],
    },
  ],
  fields: [
    // ── Identity ──────────────────────────────────────────────────────────
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: CATEGORIES.map((c) => ({ title: c, value: c })) },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      validation: (R) => R.required().min(2000).max(2100),
    }),
    defineField({
      name: "client",
      title: "Client",
      type: "string",
    }),
    defineField({
      name: "software",
      title: "Software Used",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),

    // ── Visibility & Grid ─────────────────────────────────────────────────
    defineField({
      name: "featured",
      title: "Show on Home Page",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description: "Lower numbers appear first. Used for manual ordering.",
    }),
    defineField({
      name: "span",
      title: "Grid Span",
      type: "string",
      options: {
        list: [
          { title: "Wide (8/12 cols)", value: "wide" },
          { title: "Medium (7/12 cols)", value: "md" },
          { title: "Tall (5/12 cols)", value: "tall" },
          { title: "Small (4/12 cols)", value: "sm" },
        ],
        layout: "radio",
      },
      initialValue: "md",
    }),
    defineField({
      name: "aspect",
      title: "Image Aspect Ratio",
      type: "string",
      options: {
        list: [
          { title: "16:10 (wide landscape)", value: "aspect-[16/10]" },
          { title: "16:9 (widescreen)", value: "aspect-[16/9]" },
          { title: "4:5 (tall portrait)", value: "aspect-[4/5]" },
          { title: "1:1 (square)", value: "aspect-square" },
        ],
        layout: "radio",
      },
      initialValue: "aspect-[16/10]",
    }),

    // ── Media ────────────────────────────────────────────────────────────
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      description: "Hero image for the project card and detail page.",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", type: "string", title: "Alt Text" }),
      ],
      validation: (R) => R.required(),
    }),
    defineField({
      name: "coverVideo",
      title: "Cover Video (optional)",
      type: "file",
      description: "MP4 — replaces the cover image in the hero showcase when set.",
      options: { accept: "video/mp4,video/webm" },
    }),

    // ── Card content ─────────────────────────────────────────────────────
    defineField({
      name: "meta",
      title: "Meta Line",
      type: "string",
      description: 'Short descriptor shown below the title on cards. e.g. "Architecture / Visualization"',
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      description: "2–3 sentences for project cards and hero showcase.",
      validation: (R) => R.max(300),
    }),

    // ── Rich body ────────────────────────────────────────────────────────
    defineField({
      name: "body",
      title: "Project Body",
      type: "array",
      description: "Full project description with rich formatting.",
      of: [
        // Standard text blocks
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Pull Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({ name: "href", type: "url", title: "URL" }),
                  defineField({
                    name: "blank",
                    type: "boolean",
                    title: "Open in new tab",
                    initialValue: true,
                  }),
                ],
              },
            ],
          },
        }),

        // Inline image with caption
        defineArrayMember({
          type: "image",
          name: "imageBlock",
          title: "Image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "caption", type: "string", title: "Caption" }),
            defineField({
              name: "aspect",
              type: "string",
              title: "Aspect Ratio",
              options: {
                list: [
                  { title: "16:9", value: "aspect-[16/9]" },
                  { title: "16:10", value: "aspect-[16/10]" },
                  { title: "4:5", value: "aspect-[4/5]" },
                  { title: "1:1 Square", value: "aspect-square" },
                  { title: "Auto (full height)", value: "aspect-auto" },
                ],
              },
            }),
          ],
        }),

        // Video embed
        defineArrayMember({
          type: "object",
          name: "videoBlock",
          title: "Video",
          fields: [
            defineField({
              name: "file",
              type: "file",
              title: "Video File (MP4)",
              options: { accept: "video/mp4,video/webm" },
              validation: (R) => R.required(),
            }),
            defineField({
              name: "poster",
              type: "image",
              title: "Poster Frame",
              description: "Shown before the video plays.",
            }),
            defineField({ name: "caption", type: "string", title: "Caption" }),
          ],
          preview: {
            select: { title: "caption" },
            prepare: ({ title }) => ({ title: title || "Video", subtitle: "Video Block" }),
          },
        }),

        // Image gallery
        defineArrayMember({
          type: "object",
          name: "gallery",
          title: "Image Gallery",
          fields: [
            defineField({
              name: "images",
              type: "array",
              title: "Images",
              of: [
                defineArrayMember({
                  type: "image",
                  options: { hotspot: true },
                  fields: [
                    defineField({ name: "caption", type: "string", title: "Caption" }),
                  ],
                }),
              ],
              validation: (R) => R.min(2),
            }),
            defineField({
              name: "columns",
              type: "number",
              title: "Columns",
              options: {
                list: [
                  { title: "1 column", value: 1 },
                  { title: "2 columns", value: 2 },
                  { title: "3 columns", value: 3 },
                ],
                layout: "radio",
              },
              initialValue: 2,
            }),
          ],
          preview: {
            select: { images: "images", columns: "columns" },
            prepare: ({ images, columns }) => ({
              title: `Gallery — ${columns || 2} columns`,
              subtitle: `${(images || []).length} images`,
            }),
          },
        }),

        // Key stats
        defineArrayMember({
          type: "object",
          name: "statGrid",
          title: "Stats",
          fields: [
            defineField({
              name: "items",
              type: "array",
              title: "Stats",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({ name: "label", type: "string", title: "Label", description: 'e.g. "Floor Area"' }),
                    defineField({ name: "value", type: "string", title: "Value", description: 'e.g. "2,400 m²"' }),
                  ],
                  preview: {
                    select: { label: "label", value: "value" },
                    prepare: ({ label, value }) => ({ title: value, subtitle: label }),
                  },
                }),
              ],
              validation: (R) => R.min(2).max(6),
            }),
          ],
          preview: {
            select: { items: "items" },
            prepare: ({ items }) => ({
              title: "Stats Block",
              subtitle: `${(items || []).length} stats`,
            }),
          },
        }),
      ],
    }),

    // ── Per-project testimonial ───────────────────────────────────────────
    defineField({
      name: "testimonial",
      title: "Client Testimonial",
      type: "object",
      fields: [
        defineField({
          name: "quote",
          type: "text",
          title: "Quote",
          rows: 4,
          validation: (R) => R.required(),
        }),
        defineField({ name: "author", type: "string", title: "Author Name", validation: (R) => R.required() }),
        defineField({ name: "role", type: "string", title: "Role / Title" }),
        defineField({ name: "company", type: "string", title: "Company" }),
        defineField({
          name: "photo",
          type: "image",
          title: "Author Photo",
          options: { hotspot: true },
        }),
      ],
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
