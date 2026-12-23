// Única puerta de entrada a los JSON. Se valida al compilar: un dato mal escrito detiene el build.
import "server-only";
import { z } from "zod";
import * as s from "./schemas";
import siteJson from "@/data/site.json";
import brandingJson from "@/data/branding.json";
import navigationJson from "@/data/navigation.json";
import aboutJson from "@/data/about.json";
import projectJson from "@/data/project.json";
import featuresJson from "@/data/features.json";
import statisticsJson from "@/data/statistics.json";
import locationJson from "@/data/location.json";
import galleryJson from "@/data/gallery.json";
import lotsJson from "@/data/lots.json";
import contactJson from "@/data/contact.json";
import socialJson from "@/data/social-media.json";
import seoJson from "@/data/seo.json";
import faqJson from "@/data/faq.json";
import guideJson from "@/data/guide.json";

function load<T extends z.ZodType>(file: string, schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`Error en src/data/${file}:\n${z.prettifyError(result.error)}`);
  return result.data;
}

export const site = load("site.json", s.siteSchema, siteJson);
export const branding = load("branding.json", s.brandingSchema, brandingJson);
export const navigation = load("navigation.json", s.navigationSchema, navigationJson).items;
export const about = load("about.json", s.aboutSchema, aboutJson);
export const project = load("project.json", s.projectSchema, projectJson);
export const features = load("features.json", s.featuresSchema, featuresJson).items.filter((f) => f.published);
export const statistics = load("statistics.json", s.statisticsSchema, statisticsJson).items.filter((x) => x.confirmed);
export const location = load("location.json", s.locationSchema, locationJson);
export const gallery = load("gallery.json", s.gallerySchema, galleryJson);
const lotsData = load("lots.json", s.lotsSchema, lotsJson);
export const contact = load("contact.json", s.contactSchema, contactJson);
export const social = load("social-media.json", s.socialSchema, socialJson).items;
const seoData = load("seo.json", s.seoSchema, seoJson);
export const seoPages = seoData.pages;
export const seoKeywords = seoData.keywords;

export const faq = load("faq.json", s.faqSchema, faqJson).items.filter((f) => f.published);
export const guide = load("guide.json", s.guideSchema, guideJson).items;

function assertUnique(label: string, values: string[]) {
  const repeated = values.find((v, i) => values.indexOf(v) !== i);
  if (repeated) throw new Error(`Valor repetido en ${label}: ${repeated}`);
}
function assertExists(label: string, value: string, ids: Set<string>) {
  if (!ids.has(value)) throw new Error(`${label} apunta a un id inexistente: ${value}`);
}

const categoryIds = new Set(gallery.categories.map((c) => c.id));
const imageIds = new Set(gallery.items.map((i) => i.id));
const blockIds = new Set(lotsData.blocks.map((b) => b.id));
assertUnique("gallery.json (id)", [...gallery.categories, ...gallery.items].map((x) => x.id));
assertUnique("lots.json (id)", [...lotsData.blocks, ...lotsData.lots].map((x) => x.id));
assertUnique("lots.json (code)", lotsData.lots.map((l) => l.code.toLowerCase()));
gallery.items.forEach((i) => assertExists(i.id, i.categoryId, categoryIds));
lotsData.lots.forEach((l) => {
  assertExists(l.id, l.blockId, blockIds);
  l.imageIds.forEach((image) => assertExists(l.id, image, imageIds));
});
assertExists("about.json", about.heroImageId, imageIds);
assertExists("project.json", project.heroImageId, imageIds);

export const getImage = (id: string) => gallery.items.find((i) => i.id === id)!;

export const showExample = lotsData.showExample;

/** Solo estados autorizados; "unpublished" nunca sale del servidor. */
export const publicLots: s.Lot[] = lotsData.lots
  .filter((l) => (lotsData.publicStatuses as s.LotStatus[]).includes(l.status))
  .sort((a, b) => a.code.localeCompare(b.code, "es", { numeric: true }));
export const blocks = lotsData.blocks.filter((b) => publicLots.some((l) => l.blockId === b.id));
export const getLotById = (id: string) => publicLots.find((l) => l.id === id);
export const getLotByCode = (code: string) => publicLots.find((l) => l.code.toLowerCase() === code.toLowerCase());
export const getBlockById = (id: string) => lotsData.blocks.find((b) => b.id === id);
