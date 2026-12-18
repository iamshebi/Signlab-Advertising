// Signlab's own photos (from their Instagram). Replace the files in /public/img,
// or add new ones and list them here, when the client sends project photos.
export const ph = (name: string) => `/img/${name}.jpg`;

/** Main photo per service. */
export const serviceImg: Record<string, string> = {
  signage: "p18",
  "large-format-printing": "p16",
  "vehicle-office-branding": "p15",
  "exhibition-displays": "p14",
  "corporate-print-merchandise": "p22",
  packaging: "p17",
  uniforms: "p4",
  "menus-for-outlets": "m3",
  "creative-design-branding": "p6",
  "digital-solutions": "p7",
};

/** Three gallery photos per service page. */
export const serviceGallery: Record<string, string[]> = {
  signage: ["p15", "p14", "p6"],
  "large-format-printing": ["p14", "p15", "p17"],
  "vehicle-office-branding": ["p18", "p14", "p5"],
  "exhibition-displays": ["p6", "p16", "p8"],
  "corporate-print-merchandise": ["f1", "b1", "p16"],
  packaging: ["p19", "p3", "p0"],
  uniforms: ["p5", "p19", "p8"],
  "menus-for-outlets": ["m1", "m2", "m4"],
  "creative-design-branding": ["p1", "p2", "p12"],
  "digital-solutions": ["p9", "p1", "p14"],
};

export type WorkItem = { p: string; title: string; cat: string };
/** Library / Work gallery. Categories follow the content document. */
export const workItems: WorkItem[] = [
  { p: "p18", title: "Signlab shopfront", cat: "Signage" },
  { p: "p15", title: "Illuminated shop signage", cat: "Signage" },
  { p: "p14", title: "LED screens", cat: "Signage" },
  { p: "p6", title: "Logo plaque", cat: "Branding" },
  { p: "p16", title: "Flyers & brochures", cat: "Print" },
  { p: "p22", title: "Business cards", cat: "Print" },
  { p: "p0", title: "Stationery", cat: "Print" },
  { p: "p17", title: "Branded packaging", cat: "Packaging" },
  { p: "p3", title: "Branded cups", cat: "Packaging" },
  { p: "p19", title: "Branded coffee cup", cat: "Merchandise" },
  { p: "p4", title: "Branded hoodie", cat: "Uniforms" },
  { p: "m3", title: "Al Ghancha menu, Ras Al Khaimah", cat: "Menus" },
  { p: "m2", title: "Tri-fold restaurant menus", cat: "Menus" },
  { p: "m4", title: "Bilingual menu design", cat: "Menus" },
  { p: "f1", title: "Company flyers", cat: "Print" },
  { p: "b1", title: "Lanyards, ID cards and brochures", cat: "Print" },
  { p: "p13", title: "Restaurant menu", cat: "Menus" },
  { p: "p12", title: "Kids menu design", cat: "Menus" },
  { p: "p11", title: "Arabic menu design", cat: "Menus" },
  { p: "p5", title: "Brand identity", cat: "Branding" },
  { p: "p1", title: "Logo mock-up", cat: "Branding" },
];
const ALL_CATS = ["Signage", "Branding", "Print", "Exhibition", "Packaging", "Merchandise", "Uniforms", "Menus"];
/** Filters shown on the Work page: only categories that already have photos. */
export const workCats = ["All", ...ALL_CATS.filter((c) => workItems.some((w) => w.cat === c))];

/** Home "Our library" row. */
export const library = ["p18", "p15", "m3", "p17", "p4", "f1", "p14", "p16"];
