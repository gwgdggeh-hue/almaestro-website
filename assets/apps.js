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
  }
];
