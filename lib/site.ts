// All website text lives here, taken word for word from the approved
// "Signlab final website content" document (client corrections 1 to 22).
// Edit this file to update the website. Arabic comes later.

export const site = {
  name: "Signlab Advertising",
  domain: "signlabadvertising.ae",
  phone: "+971 55 336 3202",
  phoneHref: "tel:+971553363202",
  whatsapp: "https://wa.me/971553363202",
  email: "info@signlabadvertising.ae",
  address: "Al Dhait, RAK, UAE",
  maps: "https://maps.app.goo.gl/1tJJwbiU12ri4ohn8",
  instagram: "https://www.instagram.com/signlab.ae",
  instagramHandle: "@signlab.ae",
  reviews: "https://g.page/r/CewIcYLPpveFEBM/review",
};

export const wa = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const QUOTE_MSG = "Hello Signlab, I would like a quote.";

/** Languages Signlab staff reply in. "other" lets the customer name any language (staff translate). */
export const LANGS = [
  { id: "en", label: "English", native: "English" },
  { id: "ar", label: "Arabic", native: "العربية" },
  { id: "hi", label: "Hindi / Urdu", native: "हिंदी / اردو" },
  { id: "ml", label: "Malayalam", native: "മലയാളം" },
  { id: "other", label: "Other language", native: "Other / أخرى" },
] as const;
export const langLine = (id: string, other = "") => {
  const l = LANGS.find((x) => x.id === id) ?? LANGS[0];
  if (l.id === "other") return `Preferred language: ${other.trim() || "Other"}`;
  return `Preferred language: ${l.label}${l.native !== l.label ? ` (${l.native})` : ""}`;
};

export type QA = { q: string; a: string };
export type Item = { name: string; text: string };
export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  itemsLabel?: string;
  items: Item[];
  note?: string;
  faq: QA[];
};

export const services: Service[] = [
  {
    slug: "signage",
    title: "Signage & Sign Boards",
    short: "Shopfronts, LED screens, signage letters and neon that get noticed day and night.",
    intro: "Your sign is the first thing customers see. We design, fabricate and install signage that reads clearly from the road, survives the UAE sun and looks sharp after dark.",
    items: [
      { name: "Signage Letters", text: "Raised, precision-cut lettering for shopfronts, receptions and feature walls." },
      { name: "LED Screens", text: "Bright digital screens that show your name, offers and videos day and night." },
      { name: "ACP Cladding & Sign Boards", text: "Clean, durable aluminium composite fascias for a finished storefront." },
      { name: "Flex Signage", text: "Printed flex boards and lit flex signs, a cost-effective choice for shopfronts of any size." },
      { name: "Acrylic Signage", text: "Clear and coloured acrylic signs for shops, offices and receptions." },
      { name: "Neon Signs", text: "Custom LED neon for interiors, cafes, events and statement walls." },
      { name: "Indoor & Outdoor Signage", text: "Signs made for the space, from interior walls to street-facing boards built for the UAE sun." },
      { name: "Reception Signage", text: "Logo walls and reception signs that welcome visitors with your brand." },
      { name: "Safety Sign Boards", text: "Warning, mandatory and fire-safety signs for sites and offices." },
      { name: "Directional Signboards", text: "Wayfinding boards that guide people clearly through buildings and sites." },
      { name: "Customized Name Plates", text: "Door, desk and building plates in acrylic, metal and more." },
    ],
    faq: [
      { q: "What is the difference between signage letters and an LED screen?", a: "Signage letters are individual raised letters fixed to a wall or fascia; they look premium up close and in daylight. An LED screen is a digital display that can show your name, offers and videos, and stays visible at night. Many shopfronts use both." },
      { q: "Do I need a permit for an outdoor shop sign?", a: "In the UAE most outdoor signs need approval from the local municipality or authority before installation. Tell us your location and sign size and we will advise you on what is typically required." },
    ],
  },
  {
    slug: "large-format-printing",
    title: "Large Format & Digital Printing",
    short: "Flex, vinyl and UV printing with crisp colour at any size.",
    intro: "From a single banner to a full building wrap, our large format and digital printing delivers rich, accurate colour on the material your job needs.",
    items: [
      { name: "Flex & Vinyl Printing", text: "Weather-ready banners, hoardings and vinyl graphics for indoor and outdoor use." },
      { name: "UV Printing", text: "Direct printing onto acrylic, wood, metal, glass and rigid boards." },
      { name: "Digital Printing", text: "Fast, high-resolution short runs with consistent colour." },
      { name: "Roll-Up & X-Banners", text: "Portable display banners for events, lobbies and promotions." },
      { name: "Posters & Display Prints", text: "Sharp prints for retail, campaigns and point of sale." },
    ],
    faq: [
      { q: "What is the difference between flex and vinyl printing?", a: "Flex is a durable banner material used for large outdoor banners, hoardings and backlit boxes. Vinyl is a self-adhesive film applied to walls, glass, boards and vehicles. We recommend the right one for where and how long the graphic will be used." },
      { q: "What can UV printing print on?", a: "UV printing prints directly onto rigid materials such as acrylic, wood, metal, glass, foam board and ACP, which makes it ideal for signs, plaques, stands and promotional items." },
    ],
  },
  {
    slug: "vehicle-office-branding",
    title: "Vehicle & Office Branding",
    short: "Wraps, wall graphics and frosting that turn spaces and fleets into brand assets.",
    intro: "Every van on the road and every wall in your office is space to tell your story. We plan, print and apply graphics that fit perfectly and last.",
    items: [
      { name: "Vehicle Graphics & Wrapping", text: "Full and partial wraps, fleet branding and cut-vinyl lettering." },
      { name: "Office Branding", text: "Reception logos, feature walls and branded interiors that impress visitors." },
      { name: "Wall Graphics", text: "Murals, printed wallpaper and large-scale vinyl applied on site." },
      { name: "Window Graphics", text: "Printed and cut-vinyl window graphics for shopfronts, offers and opening hours." },
      { name: "Window Frosting", text: "Privacy film and frosted manifestations with your logo built in." },
    ],
    faq: [
      { q: "Can you brand a whole company fleet consistently?", a: "Yes. We prepare one approved design and adapt it to each vehicle model, so every car, van and truck carries the same branding with accurate colours." },
      { q: "Do you install office and wall graphics on site?", a: "Yes. We measure, print and install wall graphics, reception logos and window frosting at your premises." },
    ],
  },
  {
    slug: "exhibition-displays",
    title: "Exhibition & Displays",
    short: "Exhibition stands, graphics, Google review QR stands and acrylic displays built to get noticed.",
    intro: "Exhibitions are won in seconds. We produce stands, backdrops and display pieces that draw people in and make your brand easy to remember.",
    items: [
      { name: "Exhibition Stands", text: "Custom and modular stands, produced and installed for the show." },
      { name: "Exhibition Graphics", text: "Backdrops, fabric walls, counters and hanging banners." },
      { name: "Exhibition Tents", text: "Branded pop-up tents and canopies for outdoor events, promotions and activations." },
      { name: "LED Display Screens", text: "Digital screens for stands, events and showrooms that show your videos and offers." },
      { name: "Promotional Displays", text: "Point-of-sale units and displays for launches and retail." },
      { name: "Google Review QR Stands", text: "Acrylic stands with your QR code (and NFC tap if needed) that open your Google review page, for counters, receptions and tables." },
      { name: "QR Stands for Payment, Wi-Fi & Social Media", text: "Counter stands for payment links, Wi-Fi access, Instagram, WhatsApp and website QR codes." },
      { name: "Acrylic Brochure & Flyer Holders", text: "Wall and counter holders for brochures, flyers and price lists." },
      { name: "Acrylic Menu & Price Stands", text: "Table and counter stands for menus, offers, price tags and product cards." },
      { name: "Acrylic Display Stands & Risers", text: "Product risers, shelf talkers and display blocks for shops, salons and showrooms." },
      { name: "Table Flags", text: "Desk flags and stands for offices, meetings and ceremonies." },
    ],
    faq: [
      { q: "Can you produce exhibition stands for shows anywhere in the UAE?", a: "Yes. Share the venue, stand size and show dates and we will plan the design, production and installation around your schedule." },
      { q: "Can you make a Google review QR stand for my shop?", a: "Yes. We print your Google review link as a QR code on an acrylic stand in your brand colours, and can add an NFC chip so customers can also tap their phone to leave a review." },
      { q: "Do you make portable displays for small events?", a: "Yes. Roll-up banners, X-banners, table flags, acrylic stands and printed backdrops are quick to set up and easy to reuse." },
    ],
  },
  {
    slug: "corporate-print-merchandise",
    title: "Corporate Print, Stationery & Merchandise",
    short: "Business cards, PVC and NFC cards, brochures, custom invoices, mugs, bags and trophies that carry your brand.",
    intro: "Good print builds trust before you say a word. We produce stationery, marketing print and branded merchandise on quality materials with careful finishing.",
    items: [
      { name: "Business Cards", text: "Premium cards with options for special stocks and finishes." },
      { name: "Flyers & Brochures", text: "Folded leaflets, catalogues and brochures that sell." },
      { name: "Company Profiles", text: "Printed company profiles that present your business with confidence." },
      { name: "Letterheads & Envelopes", text: "Letterheads, envelopes and complete stationery sets." },
      { name: "Presentation Folders", text: "Branded folders that hold proposals and documents neatly." },
      { name: "Notepads", text: "Branded notepads for offices, meetings and giveaways." },
      { name: "Certificates", text: "Certificates printed on quality stock for awards, training and events." },
      { name: "Stickers & Labels", text: "Roll labels, product stickers and die-cut shapes in any quantity." },
      { name: "Screen Printing", text: "Sharp, long-lasting screen printing on stickers, labels, bags, T-shirts and promotional items, ideal for larger quantities." },
      { name: "Custom Invoices", text: "Invoice and bill books designed to your needs, with your logo, layout, numbering and number of copies." },
      { name: "NCR Books", text: "Invoice, receipt and delivery books in duplicate or triplicate." },
      { name: "ID Cards & Name Badges", text: "Staff ID cards, lanyards and pin badges." },
      { name: "PVC Cards", text: "Durable plastic cards for business cards, membership, loyalty, gift and access cards, printed in full colour." },
      { name: "NFC Cards", text: "Smart business cards that share your contact details, website or social media with one tap on a phone." },
      { name: "NFC Tags & Review Stands", text: "NFC stickers, keytags and stands that open your Google review page, menu or WhatsApp with one tap." },
      { name: "Diaries & Pens", text: "Branded diaries and pens for teams, clients and corporate gifts." },
      { name: "Mug Print", text: "Branded mugs for teams, gifts and giveaways." },
      { name: "Bag Print", text: "Paper and fabric bags carrying your logo out of the door." },
      { name: "Awards & Trophies", text: "Awards, trophies and mementos for corporate events and recognition." },
    ],
    faq: [
      { q: "What is an NCR book?", a: "An NCR book is a carbonless form book. Each page prints onto copies underneath, giving you duplicate or triplicate invoices, receipts or delivery notes without carbon paper." },
      { q: "Can you match my brand colours in print?", a: "Yes. Send us your logo files and brand colours (Pantone or CMYK values if you have them) and we will check the design before printing." },
      { q: "What is an NFC card?", a: "An NFC card looks like a normal business or PVC card, but has a small chip inside. When someone taps it on their phone, it opens your contact details, website, social media or Google review page, with no app needed." },
      { q: "Which items can you brand with my logo?", a: "Mugs, paper and fabric bags, ID cards, lanyards, trophies and mementos, plus stickers and labels for your products." },
    ],
  },
  {
    slug: "packaging",
    title: "Packaging",
    short: "Branded boxes, bags and labels designed and printed for your product.",
    intro: "Good packaging sells your product before anyone opens it. We design and print boxes, bags and labels that protect your product and show your brand.",
    items: [
      { name: "Packaging Design", text: "Box, sleeve and bag designs created for your product and brand." },
      { name: "Custom Packaging", text: "Packaging made to your product’s size and shape, printed in your colours." },
      { name: "Printed Boxes", text: "Product and food boxes printed in your colours, in any quantity." },
      { name: "Gift Boxes", text: "Premium branded gift boxes for corporate gifts, launches and special occasions." },
      { name: "Printed Bags", text: "Paper and carry bags with your logo for shops and outlets." },
      { name: "Labels & Seals", text: "Product labels, seals and stickers that finish the pack." },
    ],
    faq: [
      { q: "Do you design packaging as well as print it?", a: "Yes. Our designers can create the packaging design and structure, then we print it, so the box matches the rest of your brand." },
      { q: "What is the minimum order for printed packaging?", a: "It depends on the type of box or bag. Tell us the size and quantity and we will suggest the best option for your budget." },
    ],
  },
  {
    slug: "uniforms",
    title: "Uniforms",
    short: "Printed and embroidered uniforms for every type of business.",
    intro: "Uniforms make your team look professional and easy to recognise. We supply and print uniforms for every type of business, using the printing method that suits the fabric and how the uniform is used.",
    itemsLabel: "Category",
    items: [
      { name: "Corporate & Office", text: "Shirts, polos and jackets with your logo for office and sales teams." },
      { name: "Restaurants & Cafes", text: "Chef coats, aprons, caps and T-shirts for kitchen and service staff." },
      { name: "Schools", text: "Printed and embroidered school uniforms, sports kits and PE wear." },
      { name: "Construction & Industrial", text: "Coveralls, safety vests and work shirts with clear company branding." },
      { name: "Events & Sports Teams", text: "Event T-shirts, team jerseys and caps in any quantity." },
      { name: "T-Shirt Printing", text: "Custom printed T-shirts for promotions, staff, events and giveaways, from a few pieces to bulk orders." },
    ],
    note: "Printing methods: screen printing, DTF printing, heat transfer and embroidery. We recommend the right method for the fabric, the quantity and how often the uniform is washed.",
    faq: [
      { q: "Can you print our logo on uniforms we already have?", a: "Yes. Bring or send the garments and we will advise the best printing method for the fabric." },
      { q: "Which is better, printing or embroidery?", a: "Embroidery looks premium and lasts long on shirts, jackets and caps. Printing suits large logos, bright colours and T-shirts. We help you choose based on use and budget." },
    ],
  },
  {
    slug: "menus-for-outlets",
    title: "Menus for Outlets",
    short: "Menu design and printing for restaurants, cafes and shops.",
    intro: "Your menu is the last thing customers read before they order. We design and print clear, attractive menus for restaurants, cafes and shops.",
    items: [
      { name: "Menu Design", text: "Menus designed in English and Arabic, matching your brand." },
      { name: "Printed Menus", text: "Laminated, folded and booklet menus that last at the table." },
      { name: "Menu Covers & Folders", text: "Leather-look, hard-cover and printed folders for dine-in menus." },
      { name: "Takeaway & Delivery Menus", text: "Flyers and leaflets for takeaway orders and home delivery." },
      { name: "Menu Boards", text: "Wall and counter menu boards, printed or lit." },
      { name: "LED & Digital Menu Screens", text: "Screens for menus that change by time of day, easy to update." },
      { name: "QR Code Menus", text: "QR stickers and table cards that open your menu on the customer’s phone." },
      { name: "Table Tents & Menu Stands", text: "Acrylic stands and table tents for menus, offers and QR codes." },
      { name: "Placemats & Tray Mats", text: "Printed placemats and tray mats that carry your menu and brand." },
    ],
    faq: [
      { q: "Can you design menus in Arabic and English?", a: "Yes. We design bilingual menus with clear layouts in both languages." },
      { q: "Can you update our menu when prices change?", a: "Yes. We keep your design file, so we can update prices or items and reprint quickly." },
    ],
  },
  {
    slug: "creative-design-branding",
    title: "Creative Design & Branding",
    short: "Logos, layouts and brand systems, designed in-house, ready for print.",
    intro: "Great output starts with great design. Our team shapes your idea into a design that works on every surface, from a business card to a building.",
    items: [
      { name: "Creative Design", text: "Designs for print, signage, packaging and campaigns." },
      { name: "Branding", text: "Logos, colours and brand guidelines that stay consistent everywhere." },
      { name: "Custom Designs", text: "One-off pieces designed around your space, product or event." },
    ],
    faq: [
      { q: "Can you design a logo from scratch?", a: "Yes. We design logos and full brand identities, then apply them to your signage, print and vehicles so everything looks consistent." },
      { q: "Can you redesign my existing sign or print?", a: "Yes. Send us a photo of what you have now and we will suggest a refreshed design that keeps what customers already recognise." },
    ],
  },
  {
    slug: "digital-solutions",
    title: "Digital Solutions",
    short: "Websites, social media and Google listings that bring customers to your door.",
    intro: "Customers search online before they visit. We build your website, set up your Google and social media profiles and create content, so your business looks as good online as it does on the street.",
    items: [
      { name: "Website Design & Development", text: "Fast, mobile-friendly websites in English and Arabic, with WhatsApp and enquiry forms built in." },
      { name: "Social Media Management", text: "Instagram, Facebook and TikTok posts, stories and reels planned and designed in your brand style." },
      { name: "Google Business Profile Setup", text: "Your business set up on Google Maps with photos, services, hours and posts, so local customers find you." },
      { name: "SEO & Local Search", text: "Website and listing improvements that help you appear when people search for your services nearby." },
      { name: "Online Advertising", text: "Google and Meta ad campaigns set up and designed to reach customers in your area." },
      { name: "Digital Content & Reels", text: "Product photos, short videos and reels for your website and social media." },
      { name: "WhatsApp Business Setup", text: "Business profile, catalogue and quick replies set up so customers can order and enquire easily." },
      { name: "QR Codes & Digital Business Cards", text: "QR codes for menus, reviews and payments, and digital cards that share your contact details in one tap." },
    ],
    faq: [
      { q: "Can you build a website and also make our signage and print?", a: "Yes. Because we design your website, social media and printed materials together, your brand looks the same online, on your shopfront and on your vehicles." },
      { q: "Can you set up our business on Google Maps?", a: "Yes. We set up or improve your Google Business Profile with the right category, photos, services and hours, and show you how to collect customer reviews." },
    ],
  },
];

export const ofSlug = (slug: string) => services.find((s) => s.slug === slug)!;

/** Home "What we make" cards, each linking to its service. */
export const makes: { name: string; label: string; slug: string; img: string }[] = [
  { name: "Signage Letters", label: "Signage", slug: "signage", img: "p6" },
  { name: "LED Screens", label: "Signage", slug: "signage", img: "led-screen" },
  { name: "Flex & Vinyl", label: "Large format", slug: "large-format-printing", img: "shurafa" },
  { name: "Vehicle Wraps", label: "Branding", slug: "vehicle-office-branding", img: "vehicle-wrap" },
  { name: "Exhibition Stands", label: "Events", slug: "exhibition-displays", img: "uaqu-rollup" },
  { name: "Business Cards", label: "Print", slug: "corporate-print-merchandise", img: "amer-card" },
  { name: "Packaging", label: "Packaging", slug: "packaging", img: "b1" },
  { name: "Uniforms", label: "Uniforms", slug: "uniforms", img: "uniform-cap-shirt" },
  { name: "Neon Signs", label: "Signage", slug: "signage", img: "neon-sign" },
  { name: "Invoice & NCR Books", label: "Print", slug: "corporate-print-merchandise", img: "invoice-book" },
  { name: "Menus", label: "Restaurants", slug: "menus-for-outlets", img: "ghancha-menu-brown" },
  { name: "Logo & Branding", label: "Design", slug: "creative-design-branding", img: "battot-cover" },
];

export const strip = ["Signage Letters", "LED Screens", "ACP Cladding", "Neon Signs", "Vehicle Wraps", "UV Printing", "Exhibition Stands", "Invoice Books", "Uniforms"];

export const steps = [
  { t: "Brief", d: "Tell us what you need on WhatsApp, by phone or in person." },
  { t: "Inspection", d: "We visit the site, check the location and take exact measurements. Then we send you a clear quotation." },
  { t: "Design", d: "Our designers prepare the design and a mock-up, so you see exactly what you will get." },
  { t: "Produce", d: "Once you approve, we print, cut and build your job with care." },
  { t: "Install", d: "Our team delivers and installs on site, neatly and safely, ready for your customers." },
];

export const why = [
  { t: "Quality first", d: "Good materials, sharp printing and accurate colours. We check every job before it leaves our workshop." },
  { t: "Everything in one place", d: "Design, printing, production and fitting, all done by one team. You only need to call us." },
  { t: "Fast delivery", d: "We work quickly and keep to the agreed date, without cutting corners." },
  { t: "A finish you can trust", d: "Clean edges, straight lines and a neat installation, so the final result looks right from day one." },
];

export const generalFaq: QA[] = [
  { q: "What does Signlab Advertising do?", a: "Signlab Advertising is a signage, printing and branding company in RAK. We design, print, fabricate and install shop signs, LED screens, signage letters, ACP cladding, banners, vehicle wraps, exhibition stands, business cards, packaging, uniforms, menus and promotional items." },
  { q: "Where is Signlab Advertising located?", a: "We are in Al Dhait, RAK, United Arab Emirates. Use the Google Maps link on our contact page for directions." },
  { q: "Which areas do you serve?", a: "We serve businesses across Ras Al Khaimah and the rest of the UAE. Tell us where your project is and we will confirm delivery and installation." },
  { q: "How do I get a quote?", a: `Send us a WhatsApp message or call ${site.phone}, email ${site.email}, or use the quote form on our website. Include the size, quantity, location and any photos or designs you have. Where needed, we inspect the site first and then send you a clear quotation.` },
  { q: "Do you make the design, or do I need my own?", a: "Either works. Our in-house designers can create a new design or prepare your existing files for print and production." },
  { q: "Do you install signs and graphics?", a: "Yes. We deliver and install signage, wall graphics, window frosting and vehicle graphics on site." },
  { q: "How long does a job take?", a: "It depends on the product, size and quantity. We confirm the timeline with your quote and keep to the agreed date." },
  { q: "Which file formats should I send for printing?", a: "Vector files (AI, PDF, EPS or SVG) are best for logos and signage. For photos, send the highest resolution you have. If you only have a picture of your logo, our designers can help." },
];

export type Area = { slug: string; name: string; title: string; intro: string; body: string; popular: string[] };
export const areas: Area[] = [
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    title: "Signage & printing in Ras Al Khaimah",
    intro: "Our office and workshop are in Al Dhait, RAK. Visit us for shop signs, LED screens, banners, vehicle graphics, uniforms and print, or send your request on WhatsApp.",
    body: "Being local means quick site visits, easy proof checks and installation without long waits. Whether you are opening a new shop, rebranding a restaurant or preparing a fleet of company vehicles, we handle the whole job: inspection and measurements, design, production and installation. Drop by to see materials and finalise the design with our team.",
    popular: ["signage", "large-format-printing", "vehicle-office-branding", "uniforms"],
  },
  {
    slug: "across-the-uae",
    name: "Across the UAE",
    title: "Signage & branding across the UAE",
    intro: "From our office in Ras Al Khaimah, we produce and install signage, exhibition graphics, vehicle branding and print for businesses in every emirate.",
    body: "We work with clients in Dubai, Sharjah, Abu Dhabi, Ajman, Umm Al Quwain and Fujairah. Everything is made in our Ras Al Khaimah workshop, then our team delivers and installs on site. For businesses with several branches, we keep one approved design so every location looks the same. Send your locations and we will plan the production and installation schedule.",
    popular: ["signage", "exhibition-displays", "vehicle-office-branding", "large-format-printing"],
  },
  {
    slug: "dubai",
    name: "Dubai",
    title: "Signage & printing for businesses in Dubai",
    intro: "We produce shop signs, exhibition stands, vehicle branding and print for Dubai businesses in our Ras Al Khaimah workshop, then deliver and install on site.",
    body: "Send your shop photos, sizes and logo on WhatsApp and we will reply with a design and quotation. Our team handles production in Ras Al Khaimah and travels to Dubai for site measurements and installation. We often supply mall shops, offices, restaurants and exhibition stands, and keep one approved design for businesses with several branches.",
    popular: ["signage", "exhibition-displays", "vehicle-office-branding", "large-format-printing"],
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    title: "Signage & printing for businesses in Sharjah",
    intro: "Shop signs, LED signs, vehicle graphics, uniforms and print for Sharjah businesses, made in our Ras Al Khaimah workshop and installed on site.",
    body: "Share your requirements on WhatsApp with a photo of the location, and we will send options and a quotation. We produce everything in Ras Al Khaimah and bring our installation team to Sharjah, so you deal with one company from design to handover.",
    popular: ["signage", "vehicle-office-branding", "uniforms", "corporate-print-merchandise"],
  },
  {
    slug: "ajman",
    name: "Ajman",
    title: "Signage & printing for businesses in Ajman",
    intro: "Signage, menus, flyers, uniforms and vehicle branding for Ajman shops and companies, produced in Ras Al Khaimah and installed on site.",
    body: "Ajman is a short drive from our Ras Al Khaimah workshop, which makes site visits and installation simple to arrange. Send your logo, sizes and location on WhatsApp for a design and quotation, and we will plan production and installation around your opening date.",
    popular: ["signage", "menus-for-outlets", "corporate-print-merchandise", "vehicle-office-branding"],
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    title: "Signage & printing for businesses in Umm Al Quwain",
    intro: "Shop signs, banners, vehicle graphics and print for Umm Al Quwain businesses, made in our nearby Ras Al Khaimah workshop.",
    body: "Umm Al Quwain sits between Ras Al Khaimah and Ajman, so our team can visit for measurements and installation without long waits. Share your requirements on WhatsApp and we will send a design and quotation.",
    popular: ["signage", "large-format-printing", "vehicle-office-branding", "uniforms"],
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    title: "Signage & printing for businesses in Fujairah",
    intro: "Signage, hotel and restaurant branding, vehicle graphics and print for Fujairah businesses, produced in Ras Al Khaimah and installed on site.",
    body: "We produce in our Ras Al Khaimah workshop and travel to Fujairah for site surveys and installation. Outdoor signs are planned for the coastal heat and humidity. Send your location photos and logo on WhatsApp for a quotation.",
    popular: ["signage", "menus-for-outlets", "vehicle-office-branding", "large-format-printing"],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    title: "Signage & branding for businesses in Abu Dhabi",
    intro: "Exhibition graphics, signage, vehicle branding and corporate print for Abu Dhabi companies, produced in our Ras Al Khaimah workshop.",
    body: "For Abu Dhabi projects we produce everything in Ras Al Khaimah and schedule delivery and installation with you in advance. This suits exhibition stands, office branding, fleet graphics and multi-branch rollouts. Send your brief on WhatsApp and we will plan the job and quotation.",
    popular: ["exhibition-displays", "vehicle-office-branding", "signage", "corporate-print-merchandise"],
  },
];

export const values = [
  { t: "Clarity", d: "A sign has seconds to work. We design for legibility first, then make it beautiful." },
  { t: "Craft", d: "Clean edges, accurate colour and careful finishing on every job, big or small." },
  { t: "Reliability", d: "Clear quotes, honest timelines and a team that answers the phone." },
];

/** Industries we serve (from the Signlab flyer). */
export const industries = ["Retail Shops", "Restaurants & Cafes", "Offices", "Hospitals", "Schools", "Hotels", "Construction Companies", "Shopping Malls", "Real Estate", "Corporate Businesses"];
