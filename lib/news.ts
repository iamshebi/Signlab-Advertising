/**
 * "What's new": dated posts on trends, materials and ideas.
 * General industry information only; no prices, statistics or client claims.
 * Add new posts at the top. Each links to the RAK page it supports.
 */
type Copy = { title: string; short: string; description: string; sections: { h: string; p: string[] }[] };
export type Post = { slug: string; date: string; rak: string; img: string; en: Copy; ar: Copy };

export const posts: Post[] = [
  {
    slug: "signage-trends-uae-2027",
    date: "2026-12-22",
    rak: "shop-signage",
    img: "neon-sign",
    en: {
      title: "Signage trends in the UAE for 2027",
      short: "Signage trends 2027",
      description: "The sign styles UAE shops and restaurants are choosing for 2027: LED screens, LED neon, bilingual design, slim lit letters and QR and NFC touchpoints.",
      sections: [
        { h: "Screens next to the fixed sign", p: ["More shops now pair a fixed name sign with an LED screen for offers, menus and short videos. The sign tells people who you are; the screen gives them a reason to come in today."] },
        { h: "LED neon for interiors", p: ["LED neon has become the usual choice for cafe walls, salons and photo corners. It gives the glowing look of neon while running cooler and using less power than glass neon."] },
        { h: "Bilingual signs done properly", p: ["Arabic and English set with the same care, rather than Arabic added as an afterthought. In Ras Al Khaimah, Arabic is also required on most outdoor commercial signs."] },
        { h: "Slim, clean lit letters", p: ["Thinner 3D letters with even lighting and a simple fascia are replacing heavy boxes. They look modern by day and stay readable after dark."] },
        { h: "Signs that connect to phones", p: ["QR codes and NFC tags on stands, windows and counters now open menus, Google review pages, WhatsApp and payment links. A small stand at the counter can bring in more reviews than any poster."] },
      ],
    },
    ar: {
      title: "اتجاهات اللافتات في الإمارات لعام 2027",
      short: "اتجاهات اللافتات 2027",
      description: "أنماط اللافتات التي تختارها المحلات والمطاعم في الإمارات لعام 2027: شاشات LED ونيون LED والتصميم ثنائي اللغة والحروف المضيئة النحيفة ونقاط QR و NFC.",
      sections: [
        { h: "شاشة بجانب اللافتة الثابتة", p: ["تجمع محلات كثيرة الآن بين لافتة الاسم الثابتة وشاشة LED للعروض والقوائم والفيديوهات القصيرة. تخبر اللافتة الناس من أنت، وتعطيهم الشاشة سبباً للدخول اليوم."] },
        { h: "نيون LED للديكور الداخلي", p: ["أصبح نيون LED الخيار المعتاد لجدران المقاهي والصالونات وزوايا التصوير، بشكل النيون المضيء مع حرارة واستهلاك أقل من النيون الزجاجي."] },
        { h: "لافتات ثنائية اللغة بإتقان", p: ["العربية والإنجليزية بالعناية نفسها، لا عربية مضافة في اللحظة الأخيرة. وفي رأس الخيمة تُشترط العربية في معظم اللافتات التجارية الخارجية."] },
        { h: "حروف مضيئة نحيفة وأنيقة", p: ["تحل الحروف البارزة الأنحف ذات الإضاءة المتساوية والواجهة البسيطة محل الصناديق الثقيلة، فتبدو عصرية نهاراً وواضحة ليلاً."] },
        { h: "لافتات تتصل بالهاتف", p: ["رموز QR وملصقات NFC على الحوامل والواجهات والكاونترات تفتح القوائم وصفحات تقييم Google وواتساب وروابط الدفع."] },
      ],
    },
  },
  {
    slug: "nfc-business-cards-explained",
    date: "2026-12-22",
    rak: "pvc-nfc-cards",
    img: "amer-card",
    en: {
      title: "NFC business cards explained: are they worth it?",
      short: "NFC business cards",
      description: "What an NFC business card is, how it works with a phone, and when it makes sense for a UAE business compared with a printed card.",
      sections: [
        { h: "What an NFC card is", p: ["An NFC business card looks like a normal plastic card but has a small chip inside. When someone holds their phone near it, the phone opens a link you choose: your contact card, website, Instagram or WhatsApp."] },
        { h: "Why businesses are switching", p: ["You can change the link behind the card without reprinting it, so a new phone number or website does not mean throwing cards away. It also makes a strong first impression at meetings and events."] },
        { h: "Keep a QR code on it", p: ["Most modern phones read NFC, but not every person knows how to tap. Printing a QR code on the back gives everyone a second way in."] },
        { h: "When a printed card is still better", p: ["For large handouts, events or flyers, printed cards remain the simple, low-cost choice. Many teams keep both: NFC cards for managers and sales, printed cards for everyone else."] },
      ],
    },
    ar: {
      title: "بطاقات الأعمال NFC: هل تستحق؟",
      short: "بطاقات الأعمال NFC",
      description: "ما هي بطاقة الأعمال NFC، وكيف تعمل مع الهاتف، ومتى تكون مناسبة لأعمالك في الإمارات مقارنة بالبطاقة المطبوعة.",
      sections: [
        { h: "ما هي بطاقة NFC", p: ["تبدو بطاقة NFC مثل بطاقة بلاستيكية عادية لكنها تحتوي على شريحة صغيرة. عند تقريب الهاتف منها يفتح رابطاً تختاره: بطاقة تواصلك أو موقعك أو إنستغرام أو واتساب."] },
        { h: "لماذا تتجه الأعمال إليها", p: ["يمكنك تغيير الرابط دون إعادة طباعة البطاقة، فلا يعني تغيير الرقم أو الموقع رمي البطاقات. كما تترك انطباعاً قوياً في الاجتماعات والفعاليات."] },
        { h: "أبقِ رمز QR عليها", p: ["تقرأ معظم الهواتف الحديثة NFC، لكن ليس الجميع يعرف طريقة اللمس. طباعة رمز QR على الخلف تعطي طريقة ثانية للجميع."] },
        { h: "متى تبقى البطاقة المطبوعة أفضل", p: ["للتوزيع الكبير والفعاليات تبقى البطاقات المطبوعة الخيار البسيط والأقل تكلفة. كثير من الفرق تستخدم الاثنين معاً."] },
      ],
    },
  },
  {
    slug: "led-screen-or-printed-sign",
    date: "2026-12-22",
    rak: "led-screens-digital-signage",
    img: "led-screen",
    en: {
      title: "LED screen or printed sign: which does your shop need?",
      short: "LED screen or printed sign",
      description: "A simple way to decide between an LED screen, a lit sign and a printed sign for your shop, restaurant or showroom in the UAE.",
      sections: [
        { h: "Ask how often your message changes", p: ["If your message is your name and logo, a printed or lit sign does the job for years. If you change offers, menus or products every week, an LED screen saves reprinting and keeps the shopfront fresh."] },
        { h: "Think about day and night", p: ["Outdoor LED screens are made to stay bright in direct sun and stand out after dark. A non-lit printed sign only works well in daylight, and a lit sign sits in between."] },
        { h: "Plan the content", p: ["A screen is only as good as what it shows. Short, clear messages with large text work best; long videos and small print are lost on people passing by."] },
        { h: "Often the answer is both", p: ["Many shops use a fixed sign for the name and a screen in the window or at the counter for offers. That way the brand stays constant and the message stays new."] },
      ],
    },
    ar: {
      title: "شاشة LED أم لافتة مطبوعة: ماذا يحتاج محلك؟",
      short: "شاشة LED أم لافتة مطبوعة",
      description: "طريقة بسيطة للاختيار بين شاشة LED ولافتة مضيئة ولافتة مطبوعة لمحلك أو مطعمك أو صالة عرضك في الإمارات.",
      sections: [
        { h: "كم مرة تتغير رسالتك؟", p: ["إن كانت رسالتك اسمك وشعارك، فاللافتة المطبوعة أو المضيئة تكفي لسنوات. وإن كنت تغيّر العروض أو القوائم كل أسبوع، فشاشة LED توفر إعادة الطباعة وتبقي الواجهة متجددة."] },
        { h: "فكّر في النهار والليل", p: ["تُصنع شاشات LED الخارجية لتبقى واضحة تحت الشمس وتبرز ليلاً. أما اللافتة المطبوعة غير المضيئة فتعمل جيداً نهاراً فقط، والمضيئة بينهما."] },
        { h: "خطط للمحتوى", p: ["الشاشة بقدر ما تعرضه. الرسائل القصيرة الواضحة بخط كبير تعمل أفضل، أما الفيديوهات الطويلة والنص الصغير فيضيعان على المارة."] },
        { h: "غالباً الجواب: الاثنان", p: ["تستخدم محلات كثيرة لافتة ثابتة للاسم وشاشة في الواجهة أو عند الكاونتر للعروض، فتبقى الهوية ثابتة والرسالة جديدة."] },
      ],
    },
  },
  {
    slug: "google-review-qr-stands",
    date: "2026-12-22",
    rak: "acrylic-qr-review-stands",
    img: "p6",
    en: {
      title: "Google review QR stands: the easiest way to collect reviews",
      short: "Google review QR stands",
      description: "How a QR or NFC review stand at your counter helps customers leave Google reviews, and where to place it in a shop, cafe or salon.",
      sections: [
        { h: "Why reviews matter locally", p: ["When people search for a service nearby, Google Maps shows businesses with their reviews. Recent, genuine reviews help customers trust you and choose you."] },
        { h: "Remove the hard part", p: ["Most happy customers would leave a review but don't know where to tap. A stand with a QR code, and an NFC chip if you like, opens your Google review page in one step."] },
        { h: "Where to place it", p: ["Put the stand where customers wait or pay: the cashier counter, the reception desk, a cafe table or next to the salon mirror. Ask for the review at the moment the customer is happiest."] },
        { h: "Keep it honest", p: ["Ask every customer, not just the ones you expect to be happy, and never offer gifts in exchange for reviews. Genuine reviews are what Google and customers trust."] },
      ],
    },
    ar: {
      title: "حوامل QR لتقييمات Google: أسهل طريقة لجمع التقييمات",
      short: "حوامل QR للتقييمات",
      description: "كيف يساعد حامل QR أو NFC على الكاونتر العملاء على ترك تقييمات Google، وأين تضعه في المحل أو المقهى أو الصالون.",
      sections: [
        { h: "لماذا تهم التقييمات محلياً", p: ["عندما يبحث الناس عن خدمة قريبة، تعرض خرائط Google الأعمال مع تقييماتها. التقييمات الحديثة والحقيقية تساعد العملاء على الثقة بك واختيارك."] },
        { h: "أزل الخطوة الصعبة", p: ["معظم العملاء الراضين مستعدون للتقييم لكنهم لا يعرفون أين يضغطون. حامل برمز QR، ورقاقة NFC إن أردت، يفتح صفحة تقييمك بخطوة واحدة."] },
        { h: "أين تضعه", p: ["ضع الحامل حيث ينتظر العملاء أو يدفعون: كاونتر الدفع، مكتب الاستقبال، طاولة المقهى أو بجانب مرآة الصالون. واطلب التقييم في لحظة رضا العميل."] },
        { h: "حافظ على المصداقية", p: ["اطلب التقييم من كل العملاء، ولا تقدّم هدايا مقابل التقييمات. التقييمات الحقيقية هي ما يثق به Google والعملاء."] },
      ],
    },
  },
];

export const postOf = (slug: string) => posts.find((p) => p.slug === slug);
export const fmtDate = (d: string, ar = false) => new Date(d + "T00:00:00Z").toLocaleDateString(ar ? "ar-AE" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
