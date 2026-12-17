import { defineArrayMember, defineField, defineType } from "sanity";

export const siteContent = defineType({
  name: "siteContent",
  title: "Site Content",
  type: "document",
  fields: [
    defineField({ name: "brandName", title: "Brand name", type: "string", initialValue: "EJ Cuts" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "heroHeading", title: "Hero heading", type: "string" }),
    defineField({ name: "heroSubheading", title: "Hero subheading", type: "text", rows: 3 }),
    defineField({
      name: "heroImage",
      title: "Hero photo (add a real photo of EJ or the shop)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "aboutHeading", title: "About heading", type: "string" }),
    defineField({ name: "aboutBody", title: "About EJ", type: "text", rows: 6 }),
    defineField({
      name: "aboutImage",
      title: "Photo of EJ",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "services",
      title: "Services (confirm names, prices, durations with EJ)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({ name: "description", type: "text", rows: 2 }),
            defineField({ name: "price", type: "string" }),
            defineField({ name: "duration", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "gallery",
      title: "Gallery photos (real haircut photos only)",
      type: "array",
      of: [defineArrayMember({ type: "image", options: { hotspot: true } })],
    }),
    defineField({
      name: "hours",
      title: "Hours",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "days", type: "string" }),
            defineField({ name: "time", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({ name: "location", title: "Shop name and address", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "bookingUrl", title: "Booking link", type: "url" }),
    defineField({ name: "instagramUrl", title: "Instagram link", type: "url" }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "question", type: "string" }),
            defineField({ name: "answer", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
  ],
});
