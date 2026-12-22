// Signlab's own photos (from their Instagram). Replace the files in /public/img,
// or add new ones and list them here, when the client sends project photos.
export const ph = (name: string) => `/img/${name}.jpg`;

/** Main photo per service. */
export const serviceImg: Record<string, string> = {
  signage: "p6",
  "large-format-printing": "shurafa",
  "vehicle-office-branding": "vehicle-wrap",
  "exhibition-displays": "uaqu-rollup",
  "corporate-print-merchandise": "amer-card",
  packaging: "p3",
  uniforms: "uniform-cap-shirt",
  "menus-for-outlets": "m3",
  "creative-design-branding": "p6",
  "digital-solutions": "p7",
};

/** Three gallery photos per service page. */
export const serviceGallery: Record<string, string[]> = {
  signage: ["neon-sign", "led-screen", "p5"],
  "large-format-printing": ["chickees", "grille-rollup", "uaqu-rollup"],
  "vehicle-office-branding": ["p5", "p6", "letterhead"],
  "exhibition-displays": ["grille-rollup", "p6", "p5"],
  "corporate-print-merchandise": ["signlab-brochure", "invoice-book", "id-cards"],
  packaging: ["p0", "b1", "p2"],
  uniforms: ["p4", "uniform-cap-shirt", "id-cards"],
  "menus-for-outlets": ["battot-menu", "m1", "battot-kids"],
  "creative-design-branding": ["p1", "letterhead", "battot-cover"],
  "digital-solutions": ["social-post", "p9", "p1"],
};

export type WorkItem = { p: string; title: string; cat: string };
/** Library / Work gallery. Categories follow the content document. */
export const workItems: WorkItem[] = [
  { p: "chickees", title: "Chickees Restaurant shopfront graphics", cat: "Print" },
  { p: "shurafa", title: "Al Shurafa Bakery wall display", cat: "Print" },
  { p: "grille-rollup", title: "Grille House Eid roll-up", cat: "Exhibition" },
  { p: "uaqu-rollup", title: "Umm Al Quwain University roll-up", cat: "Exhibition" },
  { p: "amer-card", title: "Amer gold membership PVC card", cat: "Print" },
  { p: "signlab-brochure", title: "Company profile brochure", cat: "Print" },
  { p: "id-cards", title: "ID cards and lanyards", cat: "Print" },
  { p: "letterhead", title: "Letterhead", cat: "Print" },
  { p: "invoice-book", title: "Invoice book (NCR)", cat: "Print" },
  { p: "f1", title: "Company flyers", cat: "Print" },
  { p: "b1", title: "Lanyards, ID cards and brochures", cat: "Print" },
  { p: "p0", title: "Stationery", cat: "Print" },
  { p: "battot-menu", title: "Battot Cafe menu", cat: "Menus" },
  { p: "battot-cover", title: "Battot Cafe menu cover and pages", cat: "Menus" },
  { p: "battot-kids", title: "Kids menu design", cat: "Menus" },
  { p: "battot-spread", title: "Battot Cafe drinks menu", cat: "Menus" },
  { p: "m3", title: "Al Ghancha menu, Ras Al Khaimah", cat: "Menus" },
  { p: "m2", title: "Tri-fold restaurant menus", cat: "Menus" },
  { p: "m1", title: "Bilingual menu design", cat: "Menus" },
  { p: "m4", title: "Arabic menu design", cat: "Menus" },
  { p: "p3", title: "Branded cups", cat: "Packaging" },
  { p: "uniform-cap-shirt", title: "Battot Cafe staff uniform: cap and shirt", cat: "Uniforms" },
  { p: "p4", title: "Branded hoodie", cat: "Uniforms" },
  { p: "social-post", title: "Social media post design", cat: "Branding" },
  { p: "p5", title: "Brand identity", cat: "Branding" },
  { p: "p6", title: "Logo plaque", cat: "Branding" },
  { p: "p1", title: "Logo mock-up", cat: "Branding" },
];
const ALL_CATS = ["Signage", "Branding", "Print", "Exhibition", "Packaging", "Merchandise", "Uniforms", "Menus"];
/** Filters shown on the Work page: only categories that already have photos. */
export const workCats = ["All", ...ALL_CATS.filter((c) => workItems.some((w) => w.cat === c))];

/** Home "Our library" row. */
export const library = ["chickees", "shurafa", "battot-menu", "m3", "grille-rollup", "amer-card", "letterhead", "p4"];
