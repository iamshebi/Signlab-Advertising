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
];
