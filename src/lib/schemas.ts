import { z } from "zod";

const id = (prefix: string) => z.string().regex(new RegExp(`^${prefix}-[a-z0-9-]+$`), `El id debe empezar con "${prefix}-"`);
const text = z.string().min(1);
const nullableText = text.nullable();

export const siteSchema = z.object({ id: id("site"), name: text, shortName: text, tagline: text, developer: text, description: text, locale: text, language: text });
const logo = z.object({ src: text, width: z.number(), height: z.number() });
export const brandingSchema = z.object({ id: id("brand"), logo, logoOnDark: logo, ogImage: text });
export const navigationSchema = z.object({
  items: z.array(z.object({ id: id("nav"), label: text, href: z.string().startsWith("/"), icon: text, mobileBar: z.boolean() })),
});

const aboutBlock = z.object({ id: id("about"), title: text, text: z.string(), published: z.boolean() });
export const aboutSchema = z.object({
  id: id("about"),
  heroImageId: id("gallery"),
  presentation: aboutBlock,
  history: aboutBlock,
  mission: aboutBlock,
  vision: aboutBlock,
  philosophy: aboutBlock,
  values: z.array(z.object({ id: id("value"), title: text, text, published: z.boolean() })),
});
export const projectSchema = z.object({
  id: id("project"),
  heroImageId: id("gallery"),
  summary: text,
  sections: z.array(z.object({ id: id("project"), title: text, icon: text, items: z.array(text), published: z.boolean() })),
});
export const featuresSchema = z.object({
  items: z.array(z.object({ id: id("feature"), title: text, text, icon: text, source: z.enum(["document", "image", "owner"]), published: z.boolean() })),
});
export const statisticsSchema = z.object({
  items: z.array(z.object({ id: id("stat"), label: text, value: text, confirmed: z.boolean() })),
});
export const locationSchema = z.object({
  id: id("location"),
  country: nullableText,
  department: nullableText,
  province: nullableText,
  municipality: nullableText,
  zone: nullableText,
  address: nullableText,
  coordinates: z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) }).nullable(),
  office: z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) }).nullable(),
  references: z.array(text),
  access: z.array(text),
  reference: z.object({ lat: z.number(), lng: z.number(), label: text }).nullable(),
  internalNotes: z.string().optional(),
});

const galleryItem = z
  .object({
    id: id("gallery"),
    type: z.enum(["image", "video"]),
    categoryId: id("gallery-cat"),
    src: z.string().startsWith("/"),
    poster: z.string().startsWith("/").optional(),
    width: z.number().positive(),
    height: z.number().positive(),
    title: text,
    description: text,
    alt: text,
    featured: z.boolean(),
  })
  .refine((i) => i.type === "image" || i.poster, { message: "Los videos necesitan portada (poster)" });
export const gallerySchema = z.object({
  categories: z.array(z.object({ id: id("gallery-cat"), name: text })),
  items: z.array(galleryItem),
});

export const lotStatus = z.enum(["available", "reserved", "sold", "unpublished"]);
export const lotsSchema = z.object({
  showExample: z.boolean(),
  publicStatuses: z.array(lotStatus.exclude(["unpublished"])),
  blocks: z.array(z.object({ id: id("block"), name: text })),
  lots: z.array(
    z.object({
      id: id("lot"),
      code: text,
      blockId: id("block"),
      number: z.number().int().positive(),
      areaM2: z.number().positive(),
      dimensions: z.object({ frontM: z.number().positive(), depthM: z.number().positive() }).nullable(),
      price: z.object({ amount: z.number().positive(), currency: z.enum(["BOB", "USD"]) }).nullable(),
      status: lotStatus,
      imageIds: z.array(id("gallery")),
      description: z.string().optional(),
    }),
  ),
});

export const contactSchema = z.object({
  id: id("contact"),
  whatsapp: z.string().regex(/^\d{8,15}$/, "Solo dígitos, con código de país").nullable(),
  phone: nullableText,
  email: z.email().nullable(),
  address: nullableText,
  hours: z.array(z.object({ id: id("hours"), days: text, time: text })),
  whatsappMessage: text,
});
export const socialSchema = z.object({
  items: z.array(z.object({ id: id("social"), name: text, url: z.url(), icon: text })),
});
export const seoSchema = z.object({
  keywords: z.array(text),
  pages: z.array(z.object({ id: id("seo"), path: z.string().startsWith("/"), title: text, description: text, keywords: z.array(text) })),
});

export type Site = z.infer<typeof siteSchema>;
export type GalleryItem = z.infer<typeof galleryItem>;
export type GalleryCategory = z.infer<typeof gallerySchema>["categories"][number];
export type Lot = z.infer<typeof lotsSchema>["lots"][number];
export type Block = z.infer<typeof lotsSchema>["blocks"][number];
export type LotStatus = z.infer<typeof lotStatus>;
export type NavItem = z.infer<typeof navigationSchema>["items"][number];

export const faqSchema = z.object({
  items: z.array(z.object({ id: id("faq"), question: text, answer: text, published: z.boolean() })),
});
export const guideSchema = z.object({ items: z.array(z.object({ id: id("guide"), title: text, text })) });
