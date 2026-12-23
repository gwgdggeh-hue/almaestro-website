/* ==========================================================================
   MADAR — app catalog
   This file is the single source of truth for the store.
   Adding an approved app = adding one object to this array. Nothing else.

   Fields
     id            required  short unique slug, used in app.html?id=<id>
     name          required  display name
     developer     required  developer or publisher name
     platform      required  "android" | "windows"
     category      required  education | productivity | tools | design | development | media
     summary       required  one line, shown on the card
     description   optional  longer text; blank line = new paragraph
     version       optional
     size          optional  e.g. "24 MB"
     updated       optional  "YYYY-MM-DD"
     license       optional  e.g. "مجاني" / "مدفوع"
     icon          optional  path or https URL, square image
     screenshots   optional  array of paths or https URLs
     downloadUrl   optional  https link; the card shows "التفاصيل" without it
     manifest      optional  path to a live version.json; version, size and
                             downloadUrl are read from it at page load, so the
                             card never carries a version number typed by hand
     featured      optional  true to pin on the home page later
     hidden        optional  true to keep an entry unpublished

   Example (remove the leading "//" from each line to use it):

   {
     id: "example-app",
     name: "اسم التطبيق",
     developer: "اسم المطور",
     platform: "android",
     category: "education",
     summary: "سطر واحد يصف التطبيق.",
     description: "وصف أطول للتطبيق.\n\nفقرة ثانية.",
     version: "1.0.0",
     size: "18 MB",
     updated: "2026-12-20",
     license: "مجاني",
    icon: "assets/icons/el-maestro.png",
     icon: "",
     screenshots: [],
     downloadUrl: "https://example.com/download",
     featured: false,
     hidden: false
   }
   ========================================================================== */
window.MADAR_APPS = [
  {
    id: "el-maestro",
    name: "El maestro",
    developer: "محمود كليب",
    platform: "android",
    category: "education",
    summary: "تطبيق تعليمي عربي في التاريخ للطلاب والمدرسين، مع متابعة الامتحانات والنتائج.",
    description: "تطبيق تعليمي عربي في التاريخ: تجربة سهلة للطلاب والمدرسين، ومتابعة للامتحانات والنتائج، وأدوات تعليمية مساعدة.\n\nالإصدار الأول من تطبيق المايسترو.",
    version: "89.24.1",
    size: "21.7 MB",
    updated: "2026-12-20",
    license: "مجاني",
    icon: "assets/icons/el-maestro.png",
    downloadUrl: "assets/apps/el-maestro.apk"
  },
  {
    id: "madar",
    name: "مدار",
    developer: "محمود كليب",
    platform: "android",
    category: "education",
    summary: "القرآن والأذكار والصلوات في مكان واحد، يعمل دون إنترنت، ويصحّح تلاوتك كلمة بكلمة.",
    description: "تطبيق مدار: المصحف والأذكار والصلوات في تطبيق واحد، يعمل دون اتصال بالإنترنت.\n\nفيه تصحيح التلاوة: تقرأ فيتبعك التطبيق كلمة بكلمة، ويعلّم بالخطأ إن غلطت أو نسيت.\n\nالإصدار والحجم ورابط التحميل تُقرأ من ملف الإصدار الحالي، فالكارت يعطي دائمًا أحدث نسخة.",
    license: "مجاني",
    icon: "assets/icons/madar.png",
    manifest: "madar/version.json"
  },
  {
    id: "hayat",
    name: "حياة",
    developer: "محمود كليب",
    platform: "android",
    category: "games",
    summary: "لعبة محاكاة حياة بالعربية: تبني حياتك قرار ورا قرار، وكل قرار بيغيّر اللي جاي.",
    description: "لعبة محاكاة حياة بالعربية. بتبدأ من أول الطريق، وكل قرار بتاخده بيغيّر اللي جاي، وبتشوف نتيجته قدامك.\n\nالإصدار والحجم ورابط التحميل بتتقرا من ملف الإصدار الحالي، فالكارت بيدي دايمًا أحدث نسخة.",
    icon: "assets/icons/hayat.png",
    manifest: "hayat/version.json"
  }
];
