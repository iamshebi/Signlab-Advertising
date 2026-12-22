/** Practical guides. General advice only: no prices, statistics or claims the client has not confirmed. */
export type Guide = {
  slug: string;
  title: string;
  short: string;
  description: string;
  service: string;
  sections: { h: string; p: string[] }[];
  faq: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-choose-a-shop-sign",
    title: "How to choose the right shop sign for your business",
    short: "Choosing a shop sign",
    description: "A plain guide to choosing a shop sign in the UAE: what to decide first, which sign types suit which shops, and what to prepare before asking for a quote.",
    service: "signage",
    sections: [
      {
        h: "Start with where people will see it",
        p: [
          "Before choosing materials, stand where your customers will be: across the road, in a passing car, or walking past in a mall corridor. A sign read from a car needs larger letters and fewer words than one read from a few metres away.",
          "Note how much space is above or beside your shopfront, what the landlord or building allows, and whether the shop trades after dark. These three things narrow the choice more than anything else.",
        ],
      },
      {
        h: "Keep the message short",
        p: [
          "Most people glance at a sign for a moment. Your business name and one line on what you do is usually enough. Phone numbers, long service lists and small logos are better placed on a window graphic, a door panel or a printed board near the entrance.",
        ],
      },
      {
        h: "Decide if it needs to light up",
        p: [
          "If you are open in the evening, an illuminated sign keeps you visible once the sun goes down. Options include LED-lit 3D letters, backlit panels and neon-style signs. If you mainly trade in daylight, a non-lit sign with strong contrast can be enough.",
        ],
      },
      {
        h: "Match the material to the location",
        p: [
          "Outdoor signs in the UAE face strong sun, heat, humidity and dust, so materials and finishes should be chosen for outdoor use. Indoor and mall signs can use lighter materials and finer details. Ask your sign maker which materials they would use for your exact spot and why.",
        ],
      },
      {
        h: "Check approvals early",
        p: [
          "Many buildings, malls and authorities have rules on sign size, position and lighting, and some need approval before installation. Ask your landlord or mall management what applies to your unit before the design is finalised, so the sign does not need changing later.",
        ],
      },
      {
        h: "What to send when you ask for a quote",
        p: [
          "A clear photo of the shopfront, the approximate width and height of the sign area, your logo file if you have one, and whether you want it lit. With these, a sign company can suggest options and give a realistic quote quickly.",
        ],
      },
    ],
    faq: [
      { q: "What should a shop sign say?", a: "Usually just the business name and a short line on what you do. Keep extra details such as phone numbers and service lists for window graphics or boards near the door." },
      { q: "Do I need an illuminated sign?", a: "If your shop is open after dark, an illuminated sign helps people find you in the evening. For daytime trading, a non-lit sign with strong contrast can work well." },
      { q: "What do I need to get a sign quote from Signlab?", a: "Send a photo of your shopfront, rough measurements of the sign area, your logo if you have one, and whether you want it lit. Signlab gives free quotes on WhatsApp at +971 55 336 3202." },
    ],
  },
  {
    slug: "flex-vs-acp-vs-led-signs",
    title: "Flex, ACP or LED signs: which one is right for you?",
    short: "Flex vs ACP vs LED signs",
    description: "The difference between flex face signs, ACP cladding with 3D letters, and LED signage, explained simply, so you can choose the right shop sign.",
    service: "signage",
    sections: [
      {
        h: "Flex face signs",
        p: [
          "A flex sign is a printed flexible face stretched over a frame. It can be printed in full colour, suits large areas, and can be backlit from inside the box. Flex is a common choice when you need a big, colourful sign and want to keep the build simple.",
        ],
      },
      {
        h: "ACP cladding with 3D letters",
        p: [
          "ACP (aluminium composite panel) gives a clean, solid backing across the shopfront. Raised 3D letters and a logo are then fixed on top, either plain or lit with LEDs. The result looks sharp and modern and is widely used for shops, offices and showrooms.",
        ],
      },
      {
        h: "LED signs and LED screens",
        p: [
          "LED can mean two things. LED-lit letters or boxes use LEDs inside to light the sign at night. LED screens are digital displays that show changing images, videos or offers. Screens draw attention but cost more to buy and run, so they suit businesses that will update the content regularly.",
        ],
      },
      {
        h: "How to choose",
        p: [
          "If you want a large printed sign at a sensible cost, flex is often the practical pick. If you want a premium, long-term shopfront, ACP with 3D letters is a strong choice. If you want to change your message often, consider an LED screen. Many shops combine them, for example ACP with lit 3D letters plus a small LED screen.",
          "Whichever you choose, check the space, the building rules and how many hours you trade after dark before deciding.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between flex and ACP signs?", a: "A flex sign is a printed flexible face on a frame, good for large colourful signs. ACP is a solid aluminium composite backing, usually with raised 3D letters on top, for a cleaner premium look." },
      { q: "Is an LED screen the same as an LED sign?", a: "No. LED-lit signs use LEDs to light letters or boxes at night. An LED screen is a digital display that can show changing images and videos." },
      { q: "Does Signlab make flex, ACP and LED signs?", a: "Yes. Signlab Advertising in Al Dhait, Ras Al Khaimah designs, fabricates and installs signage letters, ACP cladding, LED screens and neon signs for businesses across the UAE." },
    ],
  },
  {
    slug: "vehicle-wrap-vs-vinyl-lettering",
    title: "Full vehicle wrap or vinyl lettering: what is the difference?",
    short: "Vehicle wrap vs lettering",
    description: "Full wraps, partial wraps and cut-vinyl lettering compared, so you can choose the right vehicle branding for your company cars, vans and trucks.",
    service: "vehicle-office-branding",
    sections: [
      {
        h: "Full wrap",
        p: [
          "A full wrap covers most of the vehicle's painted surface with printed vinyl. It gives the strongest visual impact and lets you use photos, colours and large graphics across the whole body. It is the most involved option and takes longer to design and apply.",
        ],
      },
      {
        h: "Partial wrap",
        p: [
          "A partial wrap covers part of the vehicle, such as the sides, rear or lower half, and lets the original paint colour form part of the design. It still looks bold while covering less area than a full wrap.",
        ],
      },
      {
        h: "Cut-vinyl lettering and logos",
        p: [
          "Cut vinyl is shaped lettering and logos applied directly to the vehicle, usually your company name, phone number and website. It is the simplest and quickest option and suits companies that want clear, professional branding without a full design.",
        ],
      },
      {
        h: "Branding a whole fleet",
        p: [
          "If you have several vehicles, agree one approved design and adapt it to each vehicle size, so every car, van and truck looks consistent. Keep the essential details, such as name and phone number, large enough to read from a distance.",
          "Some vehicle graphics may need approval from the relevant traffic authority, so check what applies to your vehicles before application.",
        ],
      },
    ],
    faq: [
      { q: "Which is better, a full wrap or vinyl lettering?", a: "A full wrap gives the most impact and design freedom. Vinyl lettering is simpler and quicker and shows your name and contact details clearly. The right choice depends on your goals and the vehicles." },
      { q: "Can one design work across different vehicles?", a: "Yes. A good approach is one approved design adapted to each vehicle size, so the whole fleet looks consistent." },
      { q: "Does Signlab brand company vehicles?", a: "Yes. Signlab Advertising designs, prints and applies full and partial vehicle wraps, fleet branding and cut-vinyl lettering from Al Dhait, Ras Al Khaimah, serving the whole UAE." },
    ],
  },
  {
    slug: "outdoor-sign-lifespan-uae",
    title: "What affects how long an outdoor sign lasts in the UAE",
    short: "Outdoor sign lifespan",
    description: "Sun, heat, dust and humidity are hard on outdoor signs. What affects how long a sign lasts in the UAE, and simple ways to keep it looking new.",
    service: "signage",
    sections: [
      { h: "The UAE climate is the main factor", p: ["Outdoor signs here face strong sunlight for most of the year, high summer heat, humidity near the coast and regular dust. Sunlight fades printed colours, heat stresses materials and fixings, and dust dulls surfaces and blocks light. A sign made for a mild climate will age faster here."] },
      { h: "Materials and finishes", p: ["Materials and inks made for outdoor use hold their colour and shape for longer. Ask your sign maker which face material, letters, paint or print and protective finish they plan to use, and whether each is rated for outdoor use.", "For lit signs, the quality of the LEDs, power supply and wiring matters as much as the face. Good components and proper sealing reduce dark patches and failures."] },
      { h: "Position and installation", p: ["A sign facing the afternoon sun ages faster than one in shade. Secure fixing, sealed joints and correct drainage keep water and dust out. Installation quality is as important as the sign itself."] },
      { h: "Simple care", p: ["Clean the sign gently every few months to remove dust, check that lights work, and look for loose parts after strong wind or sandstorms. Fixing small issues early is far cheaper than replacing the whole sign."] },
    ],
    faq: [
      { q: "Why do outdoor signs fade in the UAE?", a: "Strong sunlight breaks down printed colours over time, and heat and dust add to the wear. Outdoor-rated materials, inks and finishes slow this down." },
      { q: "How should I look after my shop sign?", a: "Clean it gently every few months, check the lighting, and inspect fixings after strong wind or sandstorms. Fix small problems early." },
      { q: "Does Signlab use materials made for the UAE climate?", a: "Signlab designs, fabricates and installs signage for UAE conditions from its workshop in Al Dhait, Ras Al Khaimah. Ask on WhatsApp at +971 55 336 3202 which materials suit your location." },
    ],
  },
  {
    slug: "prepare-for-vehicle-wrap",
    title: "How to prepare for a vehicle wrap or fleet branding",
    short: "Preparing for a vehicle wrap",
    description: "What to decide and send before branding your company vehicles: vehicle details, photos, your logo files and what the design should say.",
    service: "vehicle-office-branding",
    sections: [
      { h: "Share the exact vehicle details", p: ["Send the make, model and year of each vehicle, plus clear photos of both sides, the front and the back. Vehicle shapes vary even within one model, so exact details help the designer fit graphics around doors, handles and curves."] },
      { h: "Decide what the vehicle must say", p: ["Keep it simple: your logo, what you do in a few words, a phone number and your website. People see a moving vehicle for a few seconds, so large, clear text works better than long lists."] },
      { h: "Send your logo in the best format", p: ["Vector files such as AI, PDF, EPS or SVG print sharply at large sizes. If you only have a picture of your logo, tell the designer so it can be redrawn first."] },
      { h: "Prepare the vehicle", p: ["Vinyl sticks best to clean, smooth paint. Wash the vehicle before the appointment and point out any dents, scratches or repainted areas, as these can affect the result."] },
      { h: "Check the rules", p: ["Some vehicle advertising may need approval from the relevant traffic authority. Check what applies to your vehicles before the graphics are applied."] },
    ],
    faq: [
      { q: "What do I need to send for a vehicle wrap quote?", a: "The make, model and year of each vehicle, photos of all sides, your logo files and the text you want on the vehicle." },
      { q: "Should I wash my vehicle before branding?", a: "Yes. Vinyl sticks best to clean, smooth paint, so wash the vehicle before the appointment." },
      { q: "Can Signlab brand a whole fleet?", a: "Yes. Signlab Advertising prepares one approved design and adapts it to each vehicle, so the whole fleet looks consistent. Based in Al Dhait, Ras Al Khaimah, serving the UAE." },
    ],
  },
  {
    slug: "bilingual-menu-design-tips",
    title: "Designing a clear bilingual menu in English and Arabic",
    short: "Bilingual menu tips",
    description: "Practical tips for restaurant and cafe menus in English and Arabic: layout, reading direction, prices, photos and keeping the menu easy to update.",
    service: "menus-for-outlets",
    sections: [
      { h: "Plan for two reading directions", p: ["English reads left to right and Arabic right to left. A common, clear layout puts the two languages side by side or one above the other, with each dish's name in both languages close together so customers never lose their place."] },
      { h: "Keep prices easy to find", p: ["Line prices up in one column, and use the same number style throughout. Customers scan for the price first, so it should never be hidden between the two languages."] },
      { h: "Group and limit choices", p: ["Clear sections such as starters, mains, drinks and desserts help customers order quickly. Fewer, well-described dishes are easier to read than a crowded page."] },
      { h: "Use photos carefully", p: ["A few good photos of signature dishes sell better than many small ones. Use your own photos of your actual food."] },
      { h: "Make updates easy", p: ["Prices and dishes change. Keep the design file with your printer so updates are quick, and consider a QR code menu or a digital menu screen for items that change often."] },
    ],
    faq: [
      { q: "How should a bilingual menu be laid out?", a: "Place English and Arabic side by side or one above the other, keeping each dish's two names close together, with prices lined up in one clear column." },
      { q: "Should I add QR codes to my menu?", a: "A QR code menu is useful for items and prices that change often, alongside a printed menu for customers who prefer paper." },
      { q: "Does Signlab design menus in Arabic and English?", a: "Yes. Signlab Advertising designs and prints bilingual menus, menu boards, QR stands and table tents for restaurants and cafes across the UAE." },
    ],
  },
  {
    slug: "uniform-printing-vs-embroidery",
    title: "Uniform printing or embroidery: which should you choose?",
    short: "Printing vs embroidery",
    description: "Screen printing, DTF, heat transfer and embroidery explained simply, so you can choose the right method for your team's uniforms.",
    service: "uniforms",
    sections: [
      { h: "Embroidery", p: ["Embroidery stitches your logo into the fabric with thread. It looks premium and lasts well on polos, shirts, jackets and caps. It suits smaller logos and simpler designs better than large detailed artwork."] },
      { h: "Screen printing", p: ["Screen printing pushes ink through a stencil onto the garment. It gives strong, long-lasting colour and is cost-effective for larger quantities of the same design."] },
      { h: "DTF printing", p: ["DTF (direct to film) prints the design onto a film that is then heat-pressed onto the garment. It handles full-colour and detailed designs well and suits smaller quantities."] },
      { h: "Heat transfer", p: ["Heat transfer applies pre-cut or printed vinyl with heat. It is useful for names, numbers and simple logos, for example on sports kits."] },
      { h: "How to choose", p: ["Think about the fabric, the number of pieces, the design and how often the uniform will be washed. Many businesses use embroidery for office wear and printing for T-shirts and event wear."] },
    ],
    faq: [
      { q: "Is embroidery better than printing?", a: "Embroidery looks premium and suits shirts, jackets and caps. Printing suits large logos, bright colours and T-shirts. The best choice depends on the garment, quantity and use." },
      { q: "What is DTF printing?", a: "DTF prints the design onto a film that is heat-pressed onto the garment. It works well for full-colour designs and smaller quantities." },
      { q: "Which uniform printing methods does Signlab offer?", a: "Signlab Advertising offers screen printing, DTF printing, heat transfer and embroidery, and recommends the right method for the fabric, quantity and washing." },
    ],
  },
  {
    slug: "how-to-get-more-google-reviews",
    title: "How to get more Google reviews for your shop",
    short: "Getting more Google reviews",
    description: "Simple, honest ways for UAE shops, restaurants and clinics to collect more Google reviews: when to ask, how to make it easy, and what to avoid.",
    service: "exhibition-displays",
    sections: [
      { h: "Why reviews matter", p: ["When people search for a business on Google Maps, they compare stars and read recent reviews before they call or visit. A steady flow of genuine reviews helps customers trust you and helps your listing appear for local searches."] },
      { h: "Ask at the right moment", p: ["The best time to ask is right after a good experience: when a customer thanks you, collects their order or finishes their visit. A short, polite request at that moment works better than a message weeks later."] },
      { h: "Make it take seconds", p: ["Most people will leave a review if it is quick. Put your Google review link on a QR code stand at the counter or reception, on receipts and invoices, and in your WhatsApp thank-you message, so customers can open the review page with one scan or tap."] },
      { h: "Reply to every review", p: ["Thank customers for positive reviews and answer any complaint calmly, offering to put things right. Future customers read your replies as much as the reviews."] },
      { h: "What to avoid", p: ["Never buy reviews, write them yourself or offer rewards only for five stars. This breaks Google's rules and can get reviews removed or your listing restricted. Ask every customer for honest feedback instead."] },
    ],
    faq: [
      { q: "What is the easiest way to collect Google reviews?", a: "Put your Google review link on a QR code stand at the counter and in your WhatsApp thank-you message, then ask customers right after a good experience." },
      { q: "Can I offer a discount for reviews?", a: "Google's rules do not allow rewards in exchange for reviews. Ask every customer for honest feedback without any incentive." },
      { q: "Does Signlab make Google review QR stands?", a: "Yes. Signlab Advertising makes acrylic Google review QR stands in your brand colours, with an optional NFC tap, from its workshop in Al Dhait, Ras Al Khaimah." },
    ],
  },
  {
    slug: "what-is-an-nfc-business-card",
    title: "What is an NFC business card, and do you need one?",
    short: "NFC business cards explained",
    description: "NFC business cards explained simply: how the tap works, what you can share, how they compare with paper and PVC cards, and who they suit.",
    service: "corporate-print-merchandise",
    sections: [
      { h: "How an NFC card works", p: ["An NFC card looks like a normal business card but has a small chip inside. When someone holds it near a modern smartphone, the phone opens a link stored on the chip, such as your contact details, website or social media. No app is needed on most phones."] },
      { h: "What you can share", p: ["The chip usually opens a web page or a contact file. That page can hold your phone number, WhatsApp, email, website, location and social links, and you can often update it without printing a new card."] },
      { h: "NFC, PVC or paper?", p: ["Paper cards are low cost and suit large quantities. PVC cards are plastic, durable and feel premium. NFC cards are usually made of PVC with a chip added, and suit people who meet many contacts and want to share details quickly. Many businesses keep paper cards and give NFC cards to their sales team."] },
      { h: "Add a QR code too", p: ["Not every phone has NFC switched on. Printing a QR code on the back of the card gives everyone a second way to open the same link."] },
    ],
    faq: [
      { q: "Do NFC business cards work with all phones?", a: "Most modern smartphones can read NFC cards, but some have NFC switched off, so a QR code on the card is a useful backup." },
      { q: "Can I change the details on an NFC card?", a: "If the chip opens a web page that you control, you can update that page without printing a new card." },
      { q: "Does Signlab print NFC and PVC cards?", a: "Yes. Signlab Advertising prints PVC cards and NFC business cards, plus NFC tags and review stands, from its workshop in Al Dhait, Ras Al Khaimah." },
    ],
  },
  {
    slug: "signboard-permit-ras-al-khaimah",
    title: "How to get a signboard permit in Ras Al Khaimah",
    short: "Signboard permits in RAK",
    description: "What a commercial signboard permit in Ras Al Khaimah needs: who applies, the documents, fees, the 16-day timeline and the design rules your sign must follow.",
    service: "signage",
    sections: [
      { h: "Who applies for the permit", p: ["In Ras Al Khaimah, a commercial signboard permit is requested by an advertising company that holds a valid trade licence in the emirate, not by the shop owner directly. The sign company applies on the RAK Digital portal (rakdigital.rak.ae) using UAE Pass, and the business authorises them with an assignment letter."] },
      { h: "Documents you will need", p: ["Your sign company will ask you for a copy of your trade licence and a signed assignment letter. They prepare the sign design with dimensions and site measurements, and a visual of the sign on your building that shows how it sits next to neighbouring signs. If the sign uses a registered trademark, a no-objection certificate from the trademark's authorised agent is also needed."] },
      { h: "Fees and timing", p: ["RAK Municipality lists an inspection fee of AED 100, AED 400 for the main board, AED 400 for each side or projecting sign, and AED 400 per trademark. Processing takes about 16 working days, and the permit is valid for one year. Fees can change, so confirm the current amounts on the RAK Digital portal before you budget."] },
      { h: "Design rules your sign must follow", p: ["The trade name on the sign must match your licence, and Arabic must cover at least 50% of the advertising space. The sign should cover the width of your premises but not more than 40% of the commercial facade, sit at the top of the front facade or directly on the sides, and must not block doors or windows. Materials must be non-flammable, and electrical transformers and connections need weatherproof covers."] },
      { h: "Plan the permit into your opening date", p: ["Because approval takes around three weeks, start the permit as soon as your trade licence is ready. A sign company can design and produce the board while the permit is processed, then install it once it is approved."] },
    ],
    faq: [
      { q: "How long does a signboard permit take in Ras Al Khaimah?", a: "RAK Municipality states about 16 working days for a commercial signboard permit. The permit is valid for one year." },
      { q: "Can a shop owner apply for the signboard permit directly?", a: "No. The application must be made by an advertising company with a valid trade licence in Ras Al Khaimah, through the RAK Digital portal." },
      { q: "Does my shop sign need Arabic?", a: "Yes. Arabic must cover at least 50% of the advertising space, and the trade name must match your licence." },
      { q: "Can Signlab help with my signboard permit?", a: "Ask Signlab Advertising about the permit when you request a quote for your sign, and the team will explain the documents and timing for your shop." },
    ],
  },
];
