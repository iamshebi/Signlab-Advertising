/**
 * Draft "What's new" posts, not shown on the site yet.
 * To publish: move a post to the top of `posts` in lib/news.ts and set `date` to the publish day.
 */
import type { Post } from "./news";

export const drafts: Post[] = [
  {
    slug: "shopfront-refresh-checklist",
    date: "2027-01-05",
    rak: "shop-signage",
    img: "p6",
    en: {
      title: "New year shopfront refresh: a simple checklist",
      short: "Shopfront refresh checklist",
      description: "A quick checklist for UAE shop owners to refresh their shopfront, signs and counter for the new year, from lighting and window graphics to QR review stands.",
      sections: [
        { h: "Check the sign after dark", p: ["Walk past your shop at night. Missing letters, flickering lights or a faded face make a business look closed. Fixing lighting or replacing a faded face is often enough to make the front look new again."] },
        { h: "Clean up the windows", p: ["Old offer stickers and sun-faded posters send the wrong message. Replace them with one clear window graphic: your name, what you do, your phone number and opening hours."] },
        { h: "Make the hours and contact easy to find", p: ["Put your opening hours and WhatsApp number on the door or window where people can read them from outside. Many customers decide to call before they walk in."] },
        { h: "Add a review stand at the counter", p: ["A small QR or NFC stand that opens your Google review page turns happy customers into reviews, which help you appear higher on Google Maps."] },
        { h: "Match everything to your brand", p: ["Sign, window, menu, uniforms and bags should share the same logo and colours. A consistent look makes even a small shop feel established."] },
      ],
    },
    ar: {
      title: "تجديد واجهة المحل مع العام الجديد: قائمة بسيطة",
      short: "قائمة تجديد الواجهة",
      description: "قائمة سريعة لأصحاب المحلات في الإمارات لتجديد الواجهة واللافتات والكاونتر مع العام الجديد، من الإضاءة وجرافيكس النوافذ إلى حوامل QR للتقييمات.",
      sections: [
        { h: "افحص اللافتة ليلاً", p: ["امشِ أمام محلك ليلاً. الحروف المطفأة أو الإضاءة المتقطعة أو الوجه الباهت تجعل المحل يبدو مغلقاً. غالباً يكفي إصلاح الإضاءة أو تغيير الوجه الباهت لتبدو الواجهة جديدة."] },
        { h: "رتّب النوافذ", p: ["ملصقات العروض القديمة والبوسترات الباهتة تعطي انطباعاً خاطئاً. استبدلها بجرافيك واحد واضح: اسمك وما تقدمه ورقمك وساعات العمل."] },
        { h: "اجعل الساعات ووسيلة التواصل واضحة", p: ["ضع ساعات العمل ورقم واتساب على الباب أو النافذة ليقرأها الناس من الخارج، فكثير من العملاء يتصلون قبل الدخول."] },
        { h: "أضف حامل تقييم عند الكاونتر", p: ["حامل QR أو NFC صغير يفتح صفحة تقييمك في Google يحوّل العملاء الراضين إلى تقييمات تساعدك على الظهور أعلى في خرائط Google."] },
        { h: "وحّد كل شيء مع هويتك", p: ["اللافتة والنافذة والقائمة والزي والأكياس يجب أن تحمل الشعار والألوان نفسها. المظهر الموحد يجعل حتى المحل الصغير يبدو راسخاً."] },
      ],
    },
  },
  {
    slug: "ramadan-signage-decor-ideas",
    date: "2027-01-19",
    rak: "flex-vinyl-printing",
    img: "neon-sign",
    en: {
      title: "Ramadan signage and decor ideas for shops and restaurants",
      short: "Ramadan signage ideas",
      description: "Ideas for preparing shops, cafes and restaurants in the UAE for Ramadan: window graphics, lit greetings, iftar menus, timing boards and branded gift packaging.",
      sections: [
        { h: "Plan early", p: ["Printing, lighting and installation get busy in the weeks before Ramadan. Deciding on designs a few weeks ahead gives you time for approvals and avoids last-minute rush charges."] },
        { h: "Window graphics and greetings", p: ["Vinyl window graphics with a Ramadan greeting in Arabic and English, lanterns or crescent motifs change the look of a shopfront quickly and come off cleanly after Eid."] },
        { h: "Lit decor that suits the season", p: ["LED neon greetings and soft lighting add warmth inside cafes, restaurants and showrooms, and work well as backdrops for customers' photos."] },
        { h: "Iftar menus and timing boards", p: ["Restaurants need clear iftar and suhoor menus, set menus and opening times. Printed boards, table cards or a digital menu screen make changes easy through the month."] },
        { h: "Branded gift packaging", p: ["Ramadan and Eid are peak times for gifting. Branded boxes, bags and labels turn dates, sweets and perfumes into gifts that carry your name."] },
      ],
    },
    ar: {
      title: "أفكار لافتات وديكور رمضان للمحلات والمطاعم",
      short: "أفكار لافتات رمضان",
      description: "أفكار لتجهيز المحلات والمقاهي والمطاعم في الإمارات لشهر رمضان: جرافيكس النوافذ وعبارات مضيئة وقوائم الإفطار ولوحات المواعيد وتغليف الهدايا.",
      sections: [
        { h: "خطط مبكراً", p: ["تزدحم أعمال الطباعة والإضاءة والتركيب في الأسابيع التي تسبق رمضان. اختيار التصاميم قبل أسابيع يمنحك وقتاً للموافقات ويجنبك استعجال اللحظة الأخيرة."] },
        { h: "جرافيكس النوافذ والتهاني", p: ["جرافيكس فينيل على النوافذ بتهنئة رمضانية بالعربية والإنجليزية وفوانيس أو أهلّة تغيّر شكل الواجهة بسرعة، وتُزال بسهولة بعد العيد."] },
        { h: "ديكور مضيء يناسب الموسم", p: ["عبارات نيون LED والإضاءة الهادئة تضيف دفئاً للمقاهي والمطاعم وصالات العرض، وتصلح خلفيات لصور العملاء."] },
        { h: "قوائم الإفطار ولوحات المواعيد", p: ["تحتاج المطاعم قوائم إفطار وسحور واضحة ووجبات ثابتة ومواعيد العمل. اللوحات المطبوعة وبطاقات الطاولات أو شاشة القائمة الرقمية تسهّل التغيير خلال الشهر."] },
        { h: "تغليف هدايا بهويتك", p: ["رمضان والعيد موسم الهدايا. العلب والأكياس والملصقات بشعارك تحوّل التمور والحلويات والعطور إلى هدايا تحمل اسمك."] },
      ],
    },
  },
];
