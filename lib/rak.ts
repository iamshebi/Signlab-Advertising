/**
 * Ras Al Khaimah service pages (English + Arabic share the slug and photos).
 * Facts only: no prices, numbers, clients or claims the client has not confirmed.
 * Signlab has one office in Al Dhait South, RAK, and serves the whole UAE.
 */
type Copy = {
  title: string; // H1 and the start of the page title
  short: string; // breadcrumb and link text
  intro: string; // meta description and header intro
  sections: { h: string; p: string }[];
  uses: string[];
  factors: string[];
  faq: { q: string; a: string }[];
};
export type RakPage = { slug: string; service: string; img: string; gallery: string[]; en: Copy; ar: Copy };

export const RAK_UPDATED = "2026-12-22";

export const rakPages: RakPage[] = [
  {
    slug: "shop-signage",
    service: "signage",
    img: "p6",
    gallery: ["chickees", "led-screen", "neon-sign"],
    en: {
      title: "Shop signage & 3D letter signs in Ras Al Khaimah",
      short: "Shop signage",
      intro: "Shop signs, 3D letters, ACP fascias, flex and acrylic signs designed, made and installed by Signlab from our office in Al Dhait, Ras Al Khaimah.",
      sections: [
        { h: "Signs made for RAK shopfronts", p: "Most shops in Ras Al Khaimah are read from a passing car or from across a parking area, so we plan the letter size, contrast and lighting around where your customers stand. We visit the site, take measurements and photos, and suggest the sign types that suit your frontage and budget." },
        { h: "Every common sign type in one place", p: "We make raised 3D letters with or without LED lighting, ACP cladding and fascia boards, printed and lit flex signs, acrylic signs, reception logo walls, name plates and directional boards. You get one team for design, production and installation, so nothing is lost between suppliers." },
        { h: "Built for the UAE climate", p: "Outdoor signs face strong sun, heat, humidity and dust. We choose materials and finishes for outdoor use and fit lighting and electrical parts with weather protection, so the sign stays readable and safe." },
      ],
      uses: ["New shop openings", "Rebranding an existing shopfront", "Restaurants, cafes and salons", "Offices and receptions", "Warehouses and industrial units"],
      factors: ["Sign size and number of letters", "Lit or non-lit", "Material: acrylic, ACP, flex, metal", "Height and access for installation", "Design work needed"],
      faq: [
        { q: "Do you visit the site before quoting a shop sign in RAK?", a: "Yes. For shop signs in Ras Al Khaimah we can visit, measure and photograph the frontage so the quote and design match the real space." },
        { q: "Do I need a permit for a shop sign in Ras Al Khaimah?", a: "Most outdoor commercial signs in RAK need a signboard permit from RAK Municipality. Rules on size, Arabic text and materials apply. Ask us and we will explain what your sign needs." },
        { q: "Can you make the sign in English and Arabic?", a: "Yes. We design bilingual signs and make sure both languages are clear and correctly set." },
      ],
    },
    ar: {
      title: "لافتات المحلات والحروف البارزة في رأس الخيمة",
      short: "لافتات المحلات",
      intro: "لافتات محلات وحروف ثلاثية الأبعاد وواجهات ألمنيوم (ACP) ولافتات فليكس وأكريليك، نصممها ونصنعها ونركبها من مكتبنا في الظيت، رأس الخيمة.",
      sections: [
        { h: "لافتات تناسب واجهات رأس الخيمة", p: "تُقرأ معظم لافتات المحلات في رأس الخيمة من سيارة مارة أو من مواقف السيارات، لذلك نخطط حجم الحروف والتباين والإضاءة حسب مكان رؤية العملاء. نزور الموقع ونأخذ القياسات والصور ونقترح أنواع اللافتات المناسبة لواجهتك وميزانيتك." },
        { h: "كل أنواع اللافتات في مكان واحد", p: "نصنع الحروف البارزة بإضاءة LED أو بدونها، وكسوة وواجهات ACP، ولافتات الفليكس المطبوعة والمضيئة، ولافتات الأكريليك، وجدران الشعار في الاستقبال، ولوحات الأسماء واللوحات الإرشادية. فريق واحد للتصميم والإنتاج والتركيب." },
        { h: "مصممة لمناخ الإمارات", p: "تتعرض اللافتات الخارجية لأشعة الشمس القوية والحرارة والرطوبة والغبار. نختار مواد وتشطيبات للاستخدام الخارجي ونحمي أجزاء الإضاءة والكهرباء من الطقس." },
      ],
      uses: ["افتتاح محل جديد", "تجديد هوية واجهة قائمة", "المطاعم والمقاهي والصالونات", "المكاتب والاستقبال", "المستودعات والوحدات الصناعية"],
      factors: ["حجم اللافتة وعدد الحروف", "مضيئة أو غير مضيئة", "المادة: أكريليك، ACP، فليكس، معدن", "الارتفاع وسهولة التركيب", "أعمال التصميم المطلوبة"],
      faq: [
        { q: "هل تزورون الموقع قبل تقديم عرض السعر في رأس الخيمة؟", a: "نعم. نزور الموقع ونقيس ونصوّر الواجهة ليتطابق العرض والتصميم مع المساحة الفعلية." },
        { q: "هل أحتاج تصريحاً للافتة المحل في رأس الخيمة؟", a: "تحتاج معظم اللافتات التجارية الخارجية في رأس الخيمة إلى تصريح من بلدية رأس الخيمة، مع شروط على الحجم والنص العربي والمواد. اسألنا وسنوضح ما تحتاجه لافتتك." },
        { q: "هل يمكن عمل اللافتة بالعربية والإنجليزية؟", a: "نعم. نصمم لافتات ثنائية اللغة ونتأكد من وضوح اللغتين وصحة كتابتهما." },
      ],
    },
  },
  {
    slug: "led-screens-digital-signage",
    service: "signage",
    img: "led-screen",
    gallery: ["led-screen", "neon-sign", "ghancha-menu-brown"],
    en: {
      title: "LED screens & digital signage in Ras Al Khaimah",
      short: "LED screens & digital signage",
      intro: "Signlab supplies and installs LED screens and digital signage in Ras Al Khaimah for shopfronts, restaurants, showrooms, offices and events.",
      sections: [
        { h: "Supply and installation in RAK", p: "We supply LED screens and digital display screens and install them on site in Ras Al Khaimah and across the UAE. We check the location, viewing distance and mounting surface first, then recommend a screen size and type that suits it." },
        { h: "Indoor and outdoor screens", p: "Indoor screens work for menus, receptions, showrooms and shop windows. Outdoor LED screens are built to stay bright in direct sun and are used on shopfronts and building fronts to show offers, opening hours and videos day and night." },
        { h: "Content that changes when you need it", p: "Digital signage lets you change menus by time of day, run seasonal offers or show new products without reprinting. Our design team can prepare the first set of graphics and videos so the screen looks right from day one." },
      ],
      uses: ["Shopfront LED displays", "Digital menu boards", "Showroom and reception screens", "Exhibition and event screens", "Offers and announcements"],
      factors: ["Screen size and resolution", "Indoor or outdoor use", "Mounting: wall, pole, window or stand", "Content design needed", "Site access and power supply"],
      faq: [
        { q: "Do you supply and install LED screens in Ras Al Khaimah?", a: "Yes. Signlab supplies LED and digital signage screens and installs them on site in Ras Al Khaimah and across the UAE." },
        { q: "Should I choose an LED screen or a printed sign?", a: "A printed or lit sign suits a fixed name and logo. An LED screen suits businesses that change offers, menus or messages often. Many shops use both: a fixed sign for the name and a screen for offers." },
        { q: "Can you design the content for the screen?", a: "Yes. Our designers can prepare graphics and short videos sized for your screen." },
      ],
    },
    ar: {
      title: "شاشات LED واللافتات الرقمية في رأس الخيمة",
      short: "شاشات LED واللافتات الرقمية",
      intro: "توفر ساين لاب شاشات LED واللافتات الرقمية وتركّبها في رأس الخيمة للمحلات والمطاعم وصالات العرض والمكاتب والفعاليات.",
      sections: [
        { h: "توريد وتركيب في رأس الخيمة", p: "نورّد شاشات LED وشاشات العرض الرقمية ونركّبها في الموقع في رأس الخيمة وجميع أنحاء الإمارات. نفحص المكان ومسافة المشاهدة وسطح التثبيت أولاً، ثم نقترح حجم ونوع الشاشة المناسب." },
        { h: "شاشات داخلية وخارجية", p: "تناسب الشاشات الداخلية قوائم الطعام والاستقبال وصالات العرض وواجهات المحلات. وتُصنع شاشات LED الخارجية لتبقى واضحة تحت الشمس المباشرة، لعرض العروض وساعات العمل والفيديوهات ليلاً ونهاراً." },
        { h: "محتوى تغيّره متى شئت", p: "مع اللافتات الرقمية يمكنك تغيير القائمة حسب الوقت، أو عرض عروض موسمية ومنتجات جديدة دون إعادة الطباعة. يجهّز فريق التصميم لدينا أول مجموعة من الصور والفيديوهات." },
      ],
      uses: ["شاشات LED لواجهات المحلات", "قوائم طعام رقمية", "شاشات صالات العرض والاستقبال", "شاشات المعارض والفعاليات", "العروض والإعلانات"],
      factors: ["حجم الشاشة ودقتها", "استخدام داخلي أو خارجي", "التثبيت: جدار، عمود، نافذة أو حامل", "تصميم المحتوى", "سهولة الوصول ومصدر الكهرباء"],
      faq: [
        { q: "هل توفرون شاشات LED وتركّبونها في رأس الخيمة؟", a: "نعم. توفر ساين لاب شاشات LED واللافتات الرقمية وتركّبها في الموقع في رأس الخيمة وجميع أنحاء الإمارات." },
        { q: "هل أختار شاشة LED أم لافتة مطبوعة؟", a: "تناسب اللافتة المطبوعة أو المضيئة الاسم والشعار الثابت، وتناسب الشاشة من يغيّر العروض أو القوائم كثيراً. كثير من المحلات تستخدم الاثنين معاً." },
        { q: "هل تصممون المحتوى للشاشة؟", a: "نعم. يجهّز مصممونا صوراً وفيديوهات قصيرة بمقاس شاشتك." },
      ],
    },
  },
  {
    slug: "neon-signs",
    service: "signage",
    img: "neon-sign",
    gallery: ["chickees", "led-screen", "p6"],
    en: {
      title: "Custom neon signs in Ras Al Khaimah",
      short: "Neon signs",
      intro: "Custom LED neon signs for cafes, salons, shops, offices and events in Ras Al Khaimah, designed and made by Signlab.",
      sections: [
        { h: "Your logo or words in light", p: "We turn your logo, a slogan or a short phrase into an LED neon sign in the colours you choose. LED neon gives the classic glowing look with lower power use and less heat than old glass neon." },
        { h: "Where neon works best", p: "Neon suits feature walls, cafe counters, salon mirrors, photo corners, shop windows and event backdrops. We advise on size and mounting so the sign reads well from where your customers stand." },
      ],
      uses: ["Cafe and restaurant feature walls", "Salons and beauty studios", "Shop windows", "Weddings, parties and events", "Office logo walls"],
      factors: ["Size and amount of text", "Number of colours", "Backing: clear acrylic or cut to shape", "Indoor or covered outdoor use", "Installation on site"],
      faq: [
        { q: "Is LED neon safe for indoor use?", a: "Yes. LED neon runs cool and uses low voltage, which is why it is the usual choice for cafes, salons and homes." },
        { q: "Can you copy my logo exactly in neon?", a: "We follow your logo closely. Very fine details are sometimes simplified so they still read in light; we show you the design before production." },
        { q: "Do you install neon signs in RAK?", a: "Yes. We deliver and install neon signs in Ras Al Khaimah and across the UAE." },
      ],
    },
    ar: {
      title: "لافتات النيون حسب الطلب في رأس الخيمة",
      short: "لافتات النيون",
      intro: "لافتات نيون LED حسب الطلب للمقاهي والصالونات والمحلات والمكاتب والفعاليات في رأس الخيمة، من تصميم وتنفيذ ساين لاب.",
      sections: [
        { h: "شعارك أو كلماتك بالضوء", p: "نحوّل شعارك أو عبارة قصيرة إلى لافتة نيون LED بالألوان التي تختارها. يمنح نيون LED الشكل المضيء الكلاسيكي باستهلاك أقل للكهرباء وحرارة أقل من النيون الزجاجي القديم." },
        { h: "أين يناسب النيون", p: "يناسب النيون جدران المقاهي والكاونترات ومرايا الصالونات وزوايا التصوير وواجهات المحلات وخلفيات الفعاليات. ننصحك بالحجم وطريقة التثبيت المناسبة." },
      ],
      uses: ["جدران المقاهي والمطاعم", "الصالونات ومراكز التجميل", "واجهات المحلات", "الأعراس والحفلات والفعاليات", "جدران الشعار في المكاتب"],
      factors: ["الحجم وكمية النص", "عدد الألوان", "الخلفية: أكريليك شفاف أو مقصوص بالشكل", "استخدام داخلي أو خارجي مغطى", "التركيب في الموقع"],
      faq: [
        { q: "هل نيون LED آمن للاستخدام الداخلي؟", a: "نعم. يعمل نيون LED بجهد منخفض ولا يسخن كثيراً، لذلك هو الخيار المعتاد للمقاهي والصالونات والمنازل." },
        { q: "هل يمكن تنفيذ شعاري بالنيون كما هو؟", a: "نلتزم بشعارك قدر الإمكان، وقد نبسّط التفاصيل الدقيقة جداً لتبقى واضحة بالضوء، ونعرض عليك التصميم قبل التنفيذ." },
        { q: "هل تركّبون لافتات النيون في رأس الخيمة؟", a: "نعم. نوصل ونركّب لافتات النيون في رأس الخيمة وجميع أنحاء الإمارات." },
      ],
    },
  },
  {
    slug: "flex-vinyl-printing",
    service: "large-format-printing",
    img: "shurafa",
    gallery: ["shurafa", "chickees", "grille-rollup"],
    en: {
      title: "Flex & vinyl printing in Ras Al Khaimah",
      short: "Flex & vinyl printing",
      intro: "Flex banners, vinyl stickers, wall and window graphics, posters and UV printing in Ras Al Khaimah, printed and fixed by Signlab.",
      sections: [
        { h: "Large prints for shops and sites", p: "We print flex banners and hoardings, vinyl stickers and graphics, posters and display prints for indoor and outdoor use. Shopfront graphics, opening banners, site hoardings and wall displays are printed in house and fixed on site in Ras Al Khaimah." },
        { h: "Printing on rigid materials", p: "With UV printing we print directly onto acrylic, wood, metal, glass and rigid boards for signs, panels and decor pieces that need a clean, lasting finish." },
      ],
      uses: ["Grand opening and offer banners", "Shopfront and window graphics", "Construction site hoardings", "Wall murals and displays", "Posters and point-of-sale"],
      factors: ["Print size and quantity", "Material: flex, vinyl, rigid board", "Indoor or outdoor use", "Lamination or finish", "Fixing and installation"],
      faq: [
        { q: "Can you print and fix a banner in RAK quickly?", a: "Banner and vinyl jobs are usually among our quicker jobs. We confirm the exact time with your quote, depending on size and quantity." },
        { q: "What is the difference between flex and vinyl?", a: "Flex is a strong printed fabric used mainly for banners and boards. Vinyl is a self-adhesive film used for stickers, window and wall graphics and vehicle lettering." },
        { q: "What file should I send for large printing?", a: "A vector or high-resolution PDF is best. If you only have a small image, our designers can rebuild it for print." },
      ],
    },
    ar: {
      title: "طباعة الفليكس والفينيل في رأس الخيمة",
      short: "طباعة الفليكس والفينيل",
      intro: "بنرات فليكس وملصقات فينيل وجرافيكس للجدران والواجهات وبوسترات وطباعة UV في رأس الخيمة، تطبعها وتركّبها ساين لاب.",
      sections: [
        { h: "طباعة كبيرة للمحلات والمواقع", p: "نطبع بنرات وحواجز الفليكس وملصقات وجرافيكس الفينيل والبوسترات للاستخدام الداخلي والخارجي. نطبع جرافيكس الواجهات وبنرات الافتتاح وحواجز المواقع ونركّبها في رأس الخيمة." },
        { h: "الطباعة على المواد الصلبة", p: "بطباعة UV نطبع مباشرة على الأكريليك والخشب والمعدن والزجاج والألواح الصلبة للافتات واللوحات وقطع الديكور." },
      ],
      uses: ["بنرات الافتتاح والعروض", "جرافيكس الواجهات والنوافذ", "حواجز مواقع البناء", "جداريات ولوحات العرض", "البوسترات ونقاط البيع"],
      factors: ["مقاس الطباعة والكمية", "المادة: فليكس، فينيل، لوح صلب", "استخدام داخلي أو خارجي", "التغليف أو التشطيب", "التثبيت والتركيب"],
      faq: [
        { q: "هل يمكن طباعة وتركيب بنر بسرعة في رأس الخيمة؟", a: "أعمال البنرات والفينيل من أسرع أعمالنا عادة، ونؤكد الوقت الدقيق مع عرض السعر حسب المقاس والكمية." },
        { q: "ما الفرق بين الفليكس والفينيل؟", a: "الفليكس قماش مطبوع قوي يُستخدم غالباً للبنرات واللوحات، والفينيل غشاء لاصق يُستخدم للملصقات وجرافيكس النوافذ والجدران والسيارات." },
        { q: "ما الملف المطلوب للطباعة الكبيرة؟", a: "يفضل ملف فيكتور أو PDF عالي الدقة. وإن كانت لديك صورة صغيرة فقط، يعيد مصممونا تجهيزها للطباعة." },
      ],
    },
  },
  {
    slug: "vehicle-wraps",
    service: "vehicle-office-branding",
    img: "vehicle-wrap",
    gallery: ["vehicle-wrap", "p6", "letterhead"],
    en: {
      title: "Vehicle wraps & fleet branding in Ras Al Khaimah",
      short: "Vehicle wraps",
      intro: "Full and partial car wraps, van and truck branding, fleet stickers and cut-vinyl lettering in Ras Al Khaimah, designed and applied by Signlab.",
      sections: [
        { h: "Turn every vehicle into an advert", p: "A branded vehicle carries your name, phone number and logo everywhere it drives. We design full wraps, half wraps and simple door lettering for cars, vans, pickups, trucks and food trucks." },
        { h: "Fleet branding that matches", p: "For company fleets we keep the design consistent across different vehicle models, so every car, van and truck looks like part of the same brand." },
        { h: "Before you book", p: "The vehicle surface should be clean and in good condition before wrapping. We check the vehicle first and tell you if anything needs fixing. In the UAE, some commercial graphics need approval, so ask us what applies to your vehicle." },
      ],
      uses: ["Delivery vans and pickups", "Company car fleets", "Food trucks", "Trucks and trailers", "Driving schools and service vehicles"],
      factors: ["Vehicle size and model", "Full wrap, partial wrap or lettering", "Design work needed", "Number of vehicles", "Removal of old graphics"],
      faq: [
        { q: "Do you wrap vehicles in Ras Al Khaimah?", a: "Yes. We design and apply vehicle wraps and fleet branding in Ras Al Khaimah and can arrange jobs across the UAE." },
        { q: "Can a wrap be removed later?", a: "Quality wrap vinyl is made to be removed. Removal is easiest on paint in good condition." },
        { q: "How long does the vehicle need to stay with you?", a: "It depends on the size of the vehicle and the wrap. We confirm the time with your quote so you can plan around it." },
      ],
    },
    ar: {
      title: "تغليف السيارات وهوية الأساطيل في رأس الخيمة",
      short: "تغليف السيارات",
      intro: "تغليف كامل وجزئي للسيارات، وهوية الفانات والشاحنات، وملصقات الأساطيل والكتابة بالفينيل في رأس الخيمة، من تصميم وتركيب ساين لاب.",
      sections: [
        { h: "اجعل كل مركبة إعلاناً", p: "تحمل المركبة المغلفة اسمك ورقمك وشعارك أينما ذهبت. نصمم التغليف الكامل ونصف التغليف والكتابة على الأبواب للسيارات والفانات والبيك أب والشاحنات وعربات الطعام." },
        { h: "هوية موحدة للأسطول", p: "لأساطيل الشركات نحافظ على تصميم موحد بين الموديلات المختلفة، لتبدو كل مركبة جزءاً من العلامة نفسها." },
        { h: "قبل الحجز", p: "يجب أن يكون سطح المركبة نظيفاً وبحالة جيدة قبل التغليف، ونفحص المركبة أولاً. بعض الإعلانات التجارية على المركبات في الإمارات تحتاج موافقة، فاسألنا عمّا ينطبق على مركبتك." },
      ],
      uses: ["فانات التوصيل والبيك أب", "أساطيل سيارات الشركات", "عربات الطعام", "الشاحنات والمقطورات", "مدارس القيادة ومركبات الخدمات"],
      factors: ["حجم المركبة وموديلها", "تغليف كامل أو جزئي أو كتابة", "أعمال التصميم", "عدد المركبات", "إزالة الملصقات القديمة"],
      faq: [
        { q: "هل تغلفون السيارات في رأس الخيمة؟", a: "نعم. نصمم ونركّب تغليف المركبات وهوية الأساطيل في رأس الخيمة، ويمكن ترتيب الأعمال في جميع أنحاء الإمارات." },
        { q: "هل يمكن إزالة التغليف لاحقاً؟", a: "فينيل التغليف الجيد مصنوع ليُزال، وتكون الإزالة أسهل على طلاء بحالة جيدة." },
        { q: "كم تبقى المركبة لديكم؟", a: "يعتمد ذلك على حجم المركبة ونوع التغليف، ونؤكد المدة مع عرض السعر." },
      ],
    },
  },
  {
    slug: "exhibition-stands",
    service: "exhibition-displays",
    img: "uaqu-rollup",
    gallery: ["uaqu-rollup", "grille-rollup", "p6"],
    en: {
      title: "Exhibition stands & roll-up banners in Ras Al Khaimah",
      short: "Exhibition stands & roll-ups",
      intro: "Exhibition stands, backdrops, roll-up banners, branded tents and promotional displays for events in Ras Al Khaimah and across the UAE.",
      sections: [
        { h: "From one roll-up to a full stand", p: "We print roll-up and X-banners for lobbies and launches, and produce exhibition stands, backdrops, fabric walls, counters and hanging banners for shows and events. We deliver and install them so you arrive to a ready stand." },
        { h: "Outdoor events and activations", p: "For outdoor events we supply branded pop-up tents and canopies, table flags and promotional displays, plus LED screens when you want video on the stand." },
      ],
      uses: ["Trade shows and exhibitions", "University and school events", "Product launches", "Eid and seasonal promotions", "Mall activations"],
      factors: ["Stand size and design", "Printed graphics vs. built structure", "Screens or lighting", "Delivery and set-up date", "Reuse at future events"],
      faq: [
        { q: "Can you make a roll-up banner in Ras Al Khaimah?", a: "Yes. Roll-up and X-banners are printed in house and are ready to collect or deliver." },
        { q: "Do you install the stand at the venue?", a: "Yes. We deliver, install and can dismantle the stand at the venue." },
        { q: "Can the stand be reused?", a: "Modular stands and roll-ups can be reused; we can reprint only the graphics for your next event." },
      ],
    },
    ar: {
      title: "أجنحة المعارض والرول أب في رأس الخيمة",
      short: "أجنحة المعارض والرول أب",
      intro: "أجنحة معارض وخلفيات ورول أب وخيام بشعارك ووحدات عرض ترويجية للفعاليات في رأس الخيمة وجميع أنحاء الإمارات.",
      sections: [
        { h: "من رول أب واحد إلى جناح كامل", p: "نطبع الرول أب وإكس بنر للاستقبال والإطلاقات، وننتج أجنحة المعارض والخلفيات والجدران القماشية والكاونترات واللافتات المعلقة، ونوصلها ونركّبها لتجد جناحك جاهزاً." },
        { h: "الفعاليات الخارجية", p: "للفعاليات الخارجية نوفر خياماً وأسقفاً منبثقة بشعارك، وأعلام طاولات، ووحدات عرض ترويجية، وشاشات LED إن أردت عرض فيديو." },
      ],
      uses: ["المعارض التجارية", "فعاليات الجامعات والمدارس", "إطلاق المنتجات", "عروض العيد والمواسم", "فعاليات المولات"],
      factors: ["حجم الجناح وتصميمه", "جرافيكس مطبوع أو هيكل مبني", "الشاشات أو الإضاءة", "موعد التوصيل والتركيب", "إعادة الاستخدام لاحقاً"],
      faq: [
        { q: "هل تصنعون الرول أب في رأس الخيمة؟", a: "نعم. نطبع الرول أب وإكس بنر لدينا ويكون جاهزاً للاستلام أو التوصيل." },
        { q: "هل تركّبون الجناح في مكان المعرض؟", a: "نعم. نوصل الجناح ونركّبه ويمكننا فكّه بعد الفعالية." },
        { q: "هل يمكن إعادة استخدام الجناح؟", a: "يمكن إعادة استخدام الأجنحة المعيارية والرول أب، ونعيد طباعة الجرافيكس فقط للفعالية التالية." },
      ],
    },
  },
  {
    slug: "business-cards-printing",
    service: "corporate-print-merchandise",
    img: "amer-card",
    gallery: ["signlab-brochure", "letterhead", "amer-card"],
    en: {
      title: "Business cards & corporate printing in Ras Al Khaimah",
      short: "Business cards & corporate print",
      intro: "Business cards, flyers, brochures, company profiles, letterheads, certificates and stickers printed in Ras Al Khaimah by Signlab.",
      sections: [
        { h: "Everyday print for your business", p: "We design and print business cards, flyers and brochures, company profiles, letterheads and envelopes, presentation folders, notepads, certificates, stickers and labels, so every piece carries the same brand." },
        { h: "Finishes that stand out", p: "Ask about special stocks and finishes for business cards and covers. We show you the options and samples at our Al Dhait office." },
      ],
      uses: ["New business stationery sets", "Company profiles for tenders", "Flyers for offers and openings", "Training and award certificates", "Product stickers and labels"],
      factors: ["Quantity", "Paper or card stock", "Special finishes", "Single or double-sided", "Design work needed"],
      faq: [
        { q: "Can you design my business card as well as print it?", a: "Yes. We can design a new card or prepare your existing design for print." },
        { q: "Can I see paper samples before printing?", a: "Yes. Visit our office in Al Dhait to see stocks and finishes, or ask us to send photos on WhatsApp." },
        { q: "Do you print in Arabic and English?", a: "Yes. Cards and stationery can be bilingual." },
      ],
    },
    ar: {
      title: "بطاقات الأعمال والمطبوعات التجارية في رأس الخيمة",
      short: "بطاقات الأعمال والمطبوعات",
      intro: "بطاقات أعمال وفلايرات وبروشورات وملفات تعريف الشركات وورق رسمي وشهادات وملصقات، تطبعها ساين لاب في رأس الخيمة.",
      sections: [
        { h: "مطبوعات يومية لأعمالك", p: "نصمم ونطبع بطاقات الأعمال والفلايرات والبروشورات وملفات الشركات والورق الرسمي والأظرف والملفات والدفاتر والشهادات والملصقات، لتحمل كل قطعة هوية واحدة." },
        { h: "تشطيبات مميزة", p: "اسأل عن أنواع الورق والتشطيبات الخاصة لبطاقات الأعمال والأغلفة، وشاهد العينات في مكتبنا في الظيت." },
      ],
      uses: ["مجموعات قرطاسية للأعمال الجديدة", "ملفات تعريف الشركات", "فلايرات العروض والافتتاح", "شهادات التدريب والتكريم", "ملصقات وبطاقات المنتجات"],
      factors: ["الكمية", "نوع الورق أو الكرتون", "التشطيبات الخاصة", "وجه واحد أو وجهان", "أعمال التصميم"],
      faq: [
        { q: "هل تصممون بطاقة الأعمال وتطبعونها؟", a: "نعم. نصمم بطاقة جديدة أو نجهّز تصميمك الحالي للطباعة." },
        { q: "هل أرى عينات الورق قبل الطباعة؟", a: "نعم. زر مكتبنا في الظيت لرؤية الأنواع والتشطيبات، أو اطلب صوراً على واتساب." },
        { q: "هل تطبعون بالعربية والإنجليزية؟", a: "نعم. يمكن أن تكون البطاقات والقرطاسية ثنائية اللغة." },
      ],
    },
  },
  {
    slug: "invoice-ncr-books",
    service: "corporate-print-merchandise",
    img: "invoice-book",
    gallery: ["invoice-book", "letterhead", "signlab-brochure"],
    en: {
      title: "Invoice & NCR book printing in Ras Al Khaimah",
      short: "Invoice & NCR books",
      intro: "Custom invoice books, receipt books, delivery notes and NCR books in duplicate or triplicate, printed with your logo and numbering in Ras Al Khaimah.",
      sections: [
        { h: "Books made for your business", p: "We print invoice, tax invoice, receipt, quotation and delivery books with your logo, address, TRN and layout. NCR (carbonless) paper gives you clean copies without carbon sheets." },
        { h: "Numbering and copies", p: "Choose duplicate or triplicate sets, the colour of each copy, running numbers and the book size. We set the layout so the fields match how your team actually fills them." },
      ],
      uses: ["Tax invoices", "Cash receipts", "Delivery notes", "Quotations and job cards", "Workshop and garage forms"],
      factors: ["Number of books", "Duplicate or triplicate", "Book size", "Numbering", "One or more colours"],
      faq: [
        { q: "What is an NCR book?", a: "An NCR (no carbon required) book uses coated paper so what you write on the top sheet copies to the sheets below, without carbon paper." },
        { q: "Can you add my TRN and logo?", a: "Yes. We add your logo, company details, TRN and any fields you need." },
        { q: "Can you design the layout for me?", a: "Yes. Send your current form or tell us the fields and we will lay it out." },
      ],
    },
    ar: {
      title: "طباعة دفاتر الفواتير و NCR في رأس الخيمة",
      short: "دفاتر الفواتير و NCR",
      intro: "دفاتر فواتير وإيصالات وسندات تسليم ودفاتر NCR بنسختين أو ثلاث، مطبوعة بشعارك وترقيمك في رأس الخيمة.",
      sections: [
        { h: "دفاتر مصممة لأعمالك", p: "نطبع دفاتر الفواتير والفواتير الضريبية والإيصالات وعروض الأسعار وسندات التسليم بشعارك وعنوانك ورقمك الضريبي وتصميمك. يمنحك ورق NCR نسخاً نظيفة دون ورق كربون." },
        { h: "الترقيم والنسخ", p: "اختر نسختين أو ثلاث، ولون كل نسخة، والترقيم التسلسلي، ومقاس الدفتر. نرتّب الحقول لتناسب طريقة تعبئة فريقك لها." },
      ],
      uses: ["الفواتير الضريبية", "إيصالات الاستلام", "سندات التسليم", "عروض الأسعار وبطاقات العمل", "نماذج الورش والكراجات"],
      factors: ["عدد الدفاتر", "نسختان أو ثلاث", "مقاس الدفتر", "الترقيم", "لون واحد أو أكثر"],
      faq: [
        { q: "ما هو دفتر NCR؟", a: "دفتر NCR يستخدم ورقاً مطلياً ينقل ما تكتبه على الورقة العليا إلى الأوراق التي تحتها دون ورق كربون." },
        { q: "هل تضيفون رقمي الضريبي وشعاري؟", a: "نعم. نضيف شعارك وبيانات شركتك ورقمك الضريبي وأي حقول تحتاجها." },
        { q: "هل تصممون النموذج لي؟", a: "نعم. أرسل نموذجك الحالي أو أخبرنا بالحقول وسنرتّبها." },
      ],
    },
  },
  {
    slug: "pvc-nfc-cards",
    service: "corporate-print-merchandise",
    img: "amer-card",
    gallery: ["amer-card", "id-cards", "b1"],
    en: {
      title: "PVC cards, NFC cards & ID cards in Ras Al Khaimah",
      short: "PVC & NFC cards",
      intro: "PVC business, membership and loyalty cards, NFC smart cards and tags, and staff ID cards with lanyards, printed in Ras Al Khaimah by Signlab.",
      sections: [
        { h: "Plastic cards that last", p: "PVC cards are durable plastic cards printed in full colour, used for business cards, membership, loyalty, gift and access cards. We also print staff ID cards and supply lanyards and badge holders." },
        { h: "NFC: share with one tap", p: "An NFC card or tag shares your contact details, website, menu, Google review page or social media when someone taps it with a phone. It is a simple way to look modern and save on reprinting cards." },
      ],
      uses: ["Membership and loyalty cards", "Gift and access cards", "Staff ID cards", "NFC business cards", "NFC review and menu tags"],
      factors: ["Quantity", "Standard PVC or NFC", "Printing on one or both sides", "Personalised names or numbers", "Lanyards and holders"],
      faq: [
        { q: "How does an NFC business card work?", a: "The card has a small chip. When someone holds a phone near it, the phone opens a link you choose, such as your contact card, website or Instagram." },
        { q: "Do NFC cards work with all phones?", a: "Most modern smartphones read NFC. We can also print a QR code on the card for phones that do not." },
        { q: "Can each card have a different name or number?", a: "Yes. We can print personalised names, photos or running numbers." },
      ],
    },
    ar: {
      title: "بطاقات PVC وبطاقات NFC وبطاقات الهوية في رأس الخيمة",
      short: "بطاقات PVC و NFC",
      intro: "بطاقات PVC للأعمال والعضوية والولاء، وبطاقات وملصقات NFC الذكية، وبطاقات هوية الموظفين مع الأشرطة، تطبعها ساين لاب في رأس الخيمة.",
      sections: [
        { h: "بطاقات بلاستيكية تدوم", p: "بطاقات PVC بطاقات بلاستيكية متينة مطبوعة بالألوان الكاملة للأعمال والعضوية والولاء والهدايا والدخول. نطبع أيضاً بطاقات هوية الموظفين ونوفر الأشرطة والحوامل." },
        { h: "NFC: مشاركة بلمسة", p: "تشارك بطاقة أو ملصق NFC بيانات تواصلك أو موقعك أو قائمتك أو صفحة تقييم Google أو حساباتك عند تقريب الهاتف منها. طريقة بسيطة لتبدو عصرياً وتوفر إعادة طباعة البطاقات." },
      ],
      uses: ["بطاقات العضوية والولاء", "بطاقات الهدايا والدخول", "بطاقات هوية الموظفين", "بطاقات أعمال NFC", "ملصقات NFC للتقييم والقوائم"],
      factors: ["الكمية", "PVC عادي أو NFC", "طباعة وجه أو وجهين", "أسماء أو أرقام مخصصة", "الأشرطة والحوامل"],
      faq: [
        { q: "كيف تعمل بطاقة الأعمال NFC؟", a: "تحتوي البطاقة على شريحة صغيرة، وعند تقريب الهاتف منها يفتح رابطاً تختاره مثل بطاقة تواصلك أو موقعك أو إنستغرام." },
        { q: "هل تعمل بطاقات NFC مع كل الهواتف؟", a: "تقرأ معظم الهواتف الذكية الحديثة NFC، ويمكننا طباعة رمز QR على البطاقة للهواتف الأخرى." },
        { q: "هل يمكن أن تحمل كل بطاقة اسماً أو رقماً مختلفاً؟", a: "نعم. نطبع أسماء أو صوراً أو أرقاماً تسلسلية مخصصة." },
      ],
    },
  },
  {
    slug: "acrylic-qr-review-stands",
    service: "exhibition-displays",
    img: "p6",
    gallery: ["p6", "ghancha-menu-brown", "amer-card"],
    en: {
      title: "Acrylic stands & Google review QR stands in Ras Al Khaimah",
      short: "Acrylic & QR review stands",
      intro: "Google review QR stands, NFC tap stands, QR stands for payment and Wi-Fi, acrylic menu and price stands and brochure holders, made in Ras Al Khaimah.",
      sections: [
        { h: "Get more Google reviews at the counter", p: "A Google review stand sits on your counter or table with a QR code, and an NFC tap if you want it, that opens your Google review page in one step. It makes it easy for happy customers to leave a review while they are still with you." },
        { h: "Stands for every counter", p: "We make QR stands for payment links, Wi-Fi, Instagram and WhatsApp, acrylic menu and price stands, brochure and flyer holders, and product risers and display blocks, all in your brand colours." },
      ],
      uses: ["Restaurant and cafe tables", "Salon and clinic receptions", "Shop counters", "Hotel and office lobbies", "Showrooms"],
      factors: ["Stand size and shape", "QR only or QR with NFC", "Clear or coloured acrylic", "Quantity", "Your logo and design"],
      faq: [
        { q: "How does a Google review stand work?", a: "Customers scan the QR code or tap the NFC chip with their phone, and your Google review page opens so they can leave a review." },
        { q: "Can you set up the link to my Google review page?", a: "Yes. Share your Google Business Profile and we will link the stand to your review page." },
        { q: "Can one stand open different links?", a: "A stand can carry more than one QR code, for example reviews, Wi-Fi and Instagram." },
      ],
    },
    ar: {
      title: "حوامل الأكريليك وحوامل QR لتقييمات Google في رأس الخيمة",
      short: "حوامل الأكريليك و QR",
      intro: "حوامل QR لتقييمات Google وحوامل NFC وحوامل QR للدفع والواي فاي وحوامل الأكريليك للقوائم والأسعار والبروشورات، نصنعها في رأس الخيمة.",
      sections: [
        { h: "تقييمات Google أكثر من الكاونتر", p: "يوضع حامل التقييم على الكاونتر أو الطاولة ويحمل رمز QR، ورقاقة NFC إن أردت، يفتح صفحة تقييمك في Google بخطوة واحدة، ليسهل على العملاء الراضين ترك تقييم وهم ما زالوا عندك." },
        { h: "حوامل لكل كاونتر", p: "نصنع حوامل QR لروابط الدفع والواي فاي وإنستغرام وواتساب، وحوامل أكريليك للقوائم والأسعار، وحوامل البروشورات، وقواعد عرض المنتجات، بألوان هويتك." },
      ],
      uses: ["طاولات المطاعم والمقاهي", "استقبال الصالونات والعيادات", "كاونترات المحلات", "ردهات الفنادق والمكاتب", "صالات العرض"],
      factors: ["حجم وشكل الحامل", "QR فقط أو QR مع NFC", "أكريليك شفاف أو ملون", "الكمية", "شعارك وتصميمك"],
      faq: [
        { q: "كيف يعمل حامل تقييمات Google؟", a: "يمسح العميل رمز QR أو يقرّب هاتفه من رقاقة NFC، فتفتح صفحة تقييمك في Google." },
        { q: "هل تربطون الحامل بصفحة تقييمي؟", a: "نعم. شاركنا ملفك التجاري في Google وسنربط الحامل بصفحة التقييم." },
        { q: "هل يفتح الحامل الواحد روابط مختلفة؟", a: "يمكن أن يحمل الحامل أكثر من رمز QR، مثل التقييمات والواي فاي وإنستغرام." },
      ],
    },
  },
  {
    slug: "packaging-printing",
    service: "packaging",
    img: "b1",
    gallery: ["b1", "signlab-brochure", "f1"],
    en: {
      title: "Packaging & printed boxes in Ras Al Khaimah",
      short: "Packaging & boxes",
      intro: "Packaging design, printed boxes, gift boxes, branded bags, cups, labels and seals for shops, restaurants and brands in Ras Al Khaimah.",
      sections: [
        { h: "Packaging that carries your brand", p: "We design and print product and food boxes, gift boxes, paper and carry bags, branded cups, labels and seals. Packaging is often the part of your brand customers hold, so we make sure it matches your logo and colours." },
        { h: "Made to your product", p: "Tell us the size and shape of your product and how it is sold, and we will suggest box styles, materials and finishes, then prepare the design for print." },
      ],
      uses: ["Restaurant takeaway and delivery", "Bakeries and sweet shops", "Perfume and cosmetics brands", "Corporate and Eid gifts", "Retail shops"],
      factors: ["Box style and size", "Quantity", "Material and thickness", "Finishes", "Design work needed"],
      faq: [
        { q: "Can you design my packaging from scratch?", a: "Yes. Our designers create packaging around your product, brand and budget." },
        { q: "Do you print branded bags and cups?", a: "Yes. We print paper and carry bags and branded cups for shops, cafes and restaurants." },
        { q: "Can I see a sample before the full order?", a: "Ask us about samples and proofs for your packaging before the full run." },
      ],
    },
    ar: {
      title: "التغليف والعلب المطبوعة في رأس الخيمة",
      short: "التغليف والعلب",
      intro: "تصميم التغليف والعلب المطبوعة وعلب الهدايا والأكياس والأكواب والملصقات والأختام للمحلات والمطاعم والعلامات التجارية في رأس الخيمة.",
      sections: [
        { h: "تغليف يحمل علامتك", p: "نصمم ونطبع علب المنتجات والطعام وعلب الهدايا والأكياس الورقية والأكواب والملصقات والأختام. التغليف هو ما يحمله العميل من علامتك، لذلك نحرص على مطابقته لشعارك وألوانك." },
        { h: "حسب منتجك", p: "أخبرنا بمقاس وشكل منتجك وطريقة بيعه، وسنقترح أنواع العلب والمواد والتشطيبات، ثم نجهّز التصميم للطباعة." },
      ],
      uses: ["توصيل وطلبات المطاعم", "المخابز ومحلات الحلويات", "علامات العطور ومستحضرات التجميل", "هدايا الشركات والعيد", "محلات التجزئة"],
      factors: ["نوع العلبة ومقاسها", "الكمية", "المادة والسماكة", "التشطيبات", "أعمال التصميم"],
      faq: [
        { q: "هل تصممون التغليف من البداية؟", a: "نعم. يصمم فريقنا التغليف حسب منتجك وعلامتك وميزانيتك." },
        { q: "هل تطبعون الأكياس والأكواب؟", a: "نعم. نطبع الأكياس الورقية وأكياس التسوق والأكواب للمحلات والمقاهي والمطاعم." },
        { q: "هل أرى عينة قبل الطلب الكامل؟", a: "اسألنا عن العينات والبروفات قبل الطباعة الكاملة." },
      ],
    },
  },
  {
    slug: "uniform-printing",
    service: "uniforms",
    img: "uniform-cap-shirt",
    gallery: ["uniform-cap-shirt", "p4", "id-cards"],
    en: {
      title: "Uniform & T-shirt printing in Ras Al Khaimah",
      short: "Uniform & T-shirt printing",
      intro: "Printed and embroidered uniforms, T-shirts, polos, caps, aprons, chef coats and work wear for businesses, schools and events in Ras Al Khaimah.",
      sections: [
        { h: "Uniforms with your logo", p: "We supply and brand uniforms for offices, restaurants and cafes, schools, construction and industrial teams, and events. Logos are printed or embroidered depending on the garment and how it will be used." },
        { h: "From a few pieces to bulk", p: "Custom T-shirts and caps can be made in small runs for staff or a single event, or in bulk for promotions and giveaways." },
      ],
      uses: ["Restaurant and cafe staff", "Office and sales teams", "School uniforms and sports kits", "Construction and safety wear", "Event T-shirts and team jerseys"],
      factors: ["Garment type and quality", "Print or embroidery", "Number of logo positions", "Quantity and sizes", "Names or numbers"],
      faq: [
        { q: "Should I choose print or embroidery?", a: "Embroidery suits polos, caps and jackets and looks premium. Printing suits T-shirts, large designs and many colours." },
        { q: "Can you add names to each uniform?", a: "Yes. We can add staff names or player numbers to each piece." },
        { q: "Do you make school uniforms in RAK?", a: "Yes. We make printed and embroidered school uniforms, sports kits and PE wear." },
      ],
    },
    ar: {
      title: "طباعة الزي الموحد والتيشيرتات في رأس الخيمة",
      short: "طباعة الزي الموحد",
      intro: "زي موحد وتيشيرتات وبولو وقبعات ومرايل وجاكيتات طهاة وملابس عمل مطبوعة أو مطرزة للشركات والمدارس والفعاليات في رأس الخيمة.",
      sections: [
        { h: "زي موحد بشعارك", p: "نوفر الزي الموحد ونضع عليه شعارك للمكاتب والمطاعم والمقاهي والمدارس وفرق البناء والصناعة والفعاليات. نطبع الشعار أو نطرزه حسب نوع القطعة واستخدامها." },
        { h: "من قطع قليلة إلى كميات كبيرة", p: "يمكن عمل التيشيرتات والقبعات بكميات صغيرة للموظفين أو لفعالية واحدة، أو بكميات كبيرة للعروض والهدايا." },
      ],
      uses: ["موظفو المطاعم والمقاهي", "فرق المكاتب والمبيعات", "الزي المدرسي والرياضي", "ملابس البناء والسلامة", "تيشيرتات الفعاليات والفرق"],
      factors: ["نوع القطعة وجودتها", "طباعة أو تطريز", "عدد أماكن الشعار", "الكمية والمقاسات", "الأسماء أو الأرقام"],
      faq: [
        { q: "هل أختار الطباعة أم التطريز؟", a: "يناسب التطريز البولو والقبعات والجاكيتات ويبدو فاخراً، وتناسب الطباعة التيشيرتات والتصاميم الكبيرة متعددة الألوان." },
        { q: "هل تضيفون الأسماء على كل قطعة؟", a: "نعم. نضيف أسماء الموظفين أو أرقام اللاعبين على كل قطعة." },
        { q: "هل تصنعون الزي المدرسي في رأس الخيمة؟", a: "نعم. نصنع الزي المدرسي والرياضي المطبوع والمطرز." },
      ],
    },
  },
  {
    slug: "menu-printing",
    service: "menus-for-outlets",
    img: "battot-cover",
    gallery: ["ghancha-menu-brown", "ghancha-menu-light", "battot-kids"],
    en: {
      title: "Menu design & printing in Ras Al Khaimah",
      short: "Menu design & printing",
      intro: "Restaurant and cafe menus designed in English and Arabic and printed as laminated, folded or booklet menus, menu boards, digital menu screens and QR menus.",
      sections: [
        { h: "Menus your customers can read fast", p: "We design menus that are easy to scan, with clear sections, prices and photos, in English, Arabic or both. Then we print them as laminated cards, folded menus, booklets with covers, takeaway leaflets or placemats." },
        { h: "Boards, screens and QR menus", p: "For counters and walls we make printed or lit menu boards and LED menu screens that change by time of day. QR stickers and table cards open your menu on the customer's phone." },
      ],
      uses: ["Restaurants and cafes", "Takeaway and delivery", "Juice and coffee shops", "Hotel restaurants", "Food trucks"],
      factors: ["Number of pages and items", "Lamination, folding or booklet", "Covers and folders", "Board or screen size", "Translation and design"],
      faq: [
        { q: "Can you design a bilingual menu?", a: "Yes. We design menus in English and Arabic with both languages laid out clearly." },
        { q: "How do I update prices later?", a: "We keep your design file, so updating prices is quick. Digital menu screens can be changed without reprinting." },
        { q: "Do you make QR code menus?", a: "Yes. We make QR stickers, table cards and acrylic stands that open your online menu." },
      ],
    },
    ar: {
      title: "تصميم وطباعة قوائم الطعام في رأس الخيمة",
      short: "تصميم وطباعة القوائم",
      intro: "قوائم طعام للمطاعم والمقاهي مصممة بالعربية والإنجليزية ومطبوعة مغلفة أو مطوية أو ككتيبات، ولوحات قوائم وشاشات قوائم رقمية وقوائم QR.",
      sections: [
        { h: "قوائم يقرؤها العميل بسرعة", p: "نصمم قوائم سهلة القراءة بأقسام وأسعار وصور واضحة، بالعربية أو الإنجليزية أو كلتيهما، ثم نطبعها بطاقات مغلفة أو قوائم مطوية أو كتيبات بأغلفة أو منشورات للطلبات الخارجية أو مفارش." },
        { h: "لوحات وشاشات وقوائم QR", p: "للكاونترات والجدران نصنع لوحات قوائم مطبوعة أو مضيئة وشاشات قوائم LED تتغير حسب الوقت. وتفتح ملصقات QR وبطاقات الطاولات قائمتك على هاتف العميل." },
      ],
      uses: ["المطاعم والمقاهي", "الطلبات الخارجية والتوصيل", "محلات العصير والقهوة", "مطاعم الفنادق", "عربات الطعام"],
      factors: ["عدد الصفحات والأصناف", "تغليف أو طي أو كتيب", "الأغلفة والملفات", "حجم اللوحة أو الشاشة", "الترجمة والتصميم"],
      faq: [
        { q: "هل تصممون قائمة ثنائية اللغة؟", a: "نعم. نصمم القوائم بالعربية والإنجليزية مع ترتيب واضح للغتين." },
        { q: "كيف أحدّث الأسعار لاحقاً؟", a: "نحتفظ بملف التصميم لتحديث الأسعار بسرعة، ويمكن تغيير الشاشات الرقمية دون إعادة طباعة." },
        { q: "هل تصنعون قوائم QR؟", a: "نعم. نصنع ملصقات QR وبطاقات طاولات وحوامل أكريليك تفتح قائمتك الإلكترونية." },
      ],
    },
  },
  {
    slug: "logo-design-branding",
    service: "creative-design-branding",
    img: "p6",
    gallery: ["f1", "letterhead", "battot-kids"],
    en: {
      title: "Logo design & branding in Ras Al Khaimah",
      short: "Logo design & branding",
      intro: "Logo design, brand identity, brand guidelines and creative design for print, signage and packaging, from Signlab's design team in Ras Al Khaimah.",
      sections: [
        { h: "A brand that works everywhere", p: "We design logos, colours and simple brand guidelines that work on a shop sign, a business card, a uniform and an Instagram post. Because we also print and make signs, we design with real production in mind." },
        { h: "Design for every job", p: "Besides branding, our designers prepare artwork for signage, banners, menus, packaging, vehicle wraps and campaigns, in English and Arabic." },
      ],
      uses: ["New businesses", "Rebranding", "Restaurant and cafe launches", "Product brands", "Campaigns and events"],
      factors: ["Logo only or full identity", "Number of concepts", "Brand guidelines", "Arabic version of the logo", "Extra artwork needed"],
      faq: [
        { q: "Can you make an Arabic version of my logo?", a: "Yes. We design Arabic and English logo versions that sit well together." },
        { q: "Will I get the logo files?", a: "Yes. You receive the final logo files for print and digital use." },
        { q: "Can you apply the new brand to my sign and stationery?", a: "Yes. That is the main advantage of working with us: design, print and signage under one roof." },
      ],
    },
    ar: {
      title: "تصميم الشعارات والهوية التجارية في رأس الخيمة",
      short: "تصميم الشعارات والهوية",
      intro: "تصميم الشعار والهوية التجارية ودليل الهوية والتصميم الإبداعي للمطبوعات واللافتات والتغليف، من فريق التصميم في ساين لاب برأس الخيمة.",
      sections: [
        { h: "هوية تعمل في كل مكان", p: "نصمم الشعارات والألوان ودليل هوية بسيط يعمل على لافتة المحل وبطاقة الأعمال والزي الموحد ومنشور إنستغرام. ولأننا نطبع ونصنع اللافتات أيضاً، نصمم مع مراعاة التنفيذ الفعلي." },
        { h: "تصميم لكل عمل", p: "إلى جانب الهوية، يجهّز مصممونا التصاميم للافتات والبنرات والقوائم والتغليف وتغليف السيارات والحملات، بالعربية والإنجليزية." },
      ],
      uses: ["الأعمال الجديدة", "تجديد الهوية", "إطلاق المطاعم والمقاهي", "علامات المنتجات", "الحملات والفعاليات"],
      factors: ["شعار فقط أو هوية كاملة", "عدد المقترحات", "دليل الهوية", "نسخة عربية من الشعار", "تصاميم إضافية"],
      faq: [
        { q: "هل تصممون نسخة عربية من شعاري؟", a: "نعم. نصمم نسختين عربية وإنجليزية متناسقتين." },
        { q: "هل أستلم ملفات الشعار؟", a: "نعم. تستلم ملفات الشعار النهائية للطباعة والاستخدام الرقمي." },
        { q: "هل تطبقون الهوية الجديدة على اللافتة والقرطاسية؟", a: "نعم. هذه أهم ميزة للعمل معنا: التصميم والطباعة واللافتات تحت سقف واحد." },
      ],
    },
  },
  {
    slug: "websites-digital-marketing",
    service: "digital-solutions",
    img: "p9",
    gallery: ["p9", "p10", "p7"],
    en: {
      title: "Websites, social media & Google Maps setup in Ras Al Khaimah",
      short: "Websites & digital marketing",
      intro: "Websites in English and Arabic, social media management, Google Business Profile setup, local SEO, online ads and WhatsApp Business setup for businesses in Ras Al Khaimah.",
      sections: [
        { h: "Be found online in RAK", p: "When people in Ras Al Khaimah look for a service, they search on Google, Google Maps and Instagram. We set up your Google Business Profile, build a fast website in English and Arabic, and improve your local search so customers can find and contact you." },
        { h: "Content and social media", p: "Our designers plan and design posts, stories and reels in your brand, and can set up WhatsApp Business with a catalogue and quick replies so enquiries are easy to answer." },
      ],
      uses: ["New businesses going online", "Shops and restaurants on Google Maps", "Social media for local brands", "WhatsApp ordering", "Online ad campaigns"],
      factors: ["Website size and languages", "Number of social posts per month", "Ad budget", "Photos and videos needed", "Ongoing support"],
      faq: [
        { q: "Can you set up my business on Google Maps?", a: "Yes. We set up or improve your Google Business Profile with photos, services, hours and posts." },
        { q: "Do you build websites in Arabic?", a: "Yes. We build mobile-friendly websites in English and Arabic with WhatsApp and enquiry forms." },
        { q: "Can you manage my Instagram?", a: "Yes. We plan and design posts, stories and reels for Instagram, Facebook and TikTok." },
      ],
    },
    ar: {
      title: "المواقع الإلكترونية والتواصل الاجتماعي وخرائط Google في رأس الخيمة",
      short: "المواقع والتسويق الرقمي",
      intro: "مواقع إلكترونية بالعربية والإنجليزية وإدارة التواصل الاجتماعي وإعداد الملف التجاري في Google وتحسين البحث المحلي والإعلانات وواتساب للأعمال في رأس الخيمة.",
      sections: [
        { h: "اظهر في البحث في رأس الخيمة", p: "يبحث الناس في رأس الخيمة عن الخدمات في Google وخرائط Google وإنستغرام. نعدّ ملفك التجاري في Google، ونبني موقعاً سريعاً بالعربية والإنجليزية، ونحسّن ظهورك في البحث المحلي ليجدك العملاء ويتواصلوا معك." },
        { h: "المحتوى والتواصل الاجتماعي", p: "يخطط مصممونا المنشورات والستوريات والريلز بهويتك ويصممونها، ويمكننا إعداد واتساب للأعمال مع كتالوج وردود سريعة." },
      ],
      uses: ["الأعمال الجديدة على الإنترنت", "المحلات والمطاعم على خرائط Google", "التواصل الاجتماعي للعلامات المحلية", "الطلب عبر واتساب", "الحملات الإعلانية"],
      factors: ["حجم الموقع واللغات", "عدد المنشورات شهرياً", "ميزانية الإعلانات", "الصور والفيديوهات المطلوبة", "الدعم المستمر"],
      faq: [
        { q: "هل تضيفون نشاطي على خرائط Google؟", a: "نعم. نعدّ ملفك التجاري في Google أو نحسّنه بالصور والخدمات وساعات العمل والمنشورات." },
        { q: "هل تبنون مواقع بالعربية؟", a: "نعم. نبني مواقع تناسب الهاتف بالعربية والإنجليزية مع واتساب ونماذج الاستفسار." },
        { q: "هل تديرون حساب إنستغرام؟", a: "نعم. نخطط ونصمم المنشورات والستوريات والريلز لإنستغرام وفيسبوك وتيك توك." },
      ],
    },
  },
];

export const rakOf = (slug: string) => rakPages.find((r) => r.slug === slug);
