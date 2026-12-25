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
    screenshots: [
      "assets/screenshots/madar-1-settings.png"
    ],
    manifest: "madar/version.json"
  },
  {
    id: "taadilati",
    name: "تعديلاتي",
    developer: "محمود كليب",
    platform: "android",
    category: "tools",
    summary: "مدير ملفات عربي ومحرر APK: تفتح التطبيقات وتعدّل ملفاتها وتوقّعها من الموبايل.",
    description: "تعديلاتي مدير ملفات عربي كامل، ومحرر APK في نفس التطبيق.\n\nفي الملفات: عرض بشبكة أو قائمة، وبحث، وتحديد متعدد مع نسخ ونقل وإعادة تسمية وحذف، وإعادة تسمية بالجملة بمعاينة قبل التنفيذ، وفتح أرشيف zip و rar و 7z، وعارض ومحرر hex.\n\nوفي التطبيقات: تفتح ملف الـ APK وتشوف اللي جواه، وتفتح AndroidManifest.xml والتخطيطات كـ XML مقروء وتعدّلها، والتطبيق يعيد الترميز والتوقيع. وفيه كمان شاشة نصوص التطبيق ومفتش التطبيق.\n\nالإصدار والحجم ورابط التحميل تُقرأ من ملف الإصدار الحالي، فالكارت يعطي دائمًا أحدث نسخة.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/taadilati.png",
    screenshots: [
      "assets/screenshots/taadilati-1-files.png",
      "assets/screenshots/taadilati-2-hex.png",
      "assets/screenshots/taadilati-3-xml.png",
      "assets/screenshots/taadilati-4-rar.png",
      "assets/screenshots/taadilati-5-settings.png"
    ],
    manifest: "taadilati/version.json"
  },
  {
    id: "tomwar",
    name: "طومار",
    developer: "محمود كليب",
    platform: "android",
    category: "productivity",
    summary: "ماسح مستندات عربي: تصوّر الورقة، يصلّح الميل ويشيل الظل، وتطلع PDF نضيف.",
    description: "طومار ماسح مستندات عربي: تصوّر الورقة بكاميرا الموبايل، والتطبيق يصلّح الميل ويشيل الظل ويبيّض الورق، وتطلع PDF نضيف.\n\nفي التحكم في الصورة: السطوع والتباين وبياض الورق وسواد الحبر، وألوان للورق والحبر. وفي ترتيب الصفحات وإضافة صفحات جديدة.\n\nوفي التوقيع: توقّع بالقلم على الصفحة قبل الحفظ، وتحفظ الملف PDF بمقاس A4، وتحميه بكلمة سر لو حبيت.\n\nالإصدار والحجم ورابط التحميل تُقرأ من ملف الإصدار الحالي، فالكارت يعطي دائمًا أحدث نسخة.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/tomwar.png",
    screenshots: [
      "assets/screenshots/tomwar-1-home.png",
      "assets/screenshots/tomwar-2-pages.png",
      "assets/screenshots/tomwar-3-signature.png",
      "assets/screenshots/tomwar-4-password.png"
    ],
    manifest: "tomwar/version.json"
  },
  {
    id: "safi",
    name: "صافي",
    developer: "محمود كليب",
    platform: "android",
    category: "design",
    summary: "حسّن جودة صورك وعدّلها: تحسين تلقائي، و١٨ فلتر، وقص وتدوير، وحفظ بجودة عالية.",
    description: "صافي تطبيق لتحسين الصور وتعديلها: تحسين تلقائي للصورة بضغطة، و١٨ فلتر، وقص وتدوير، وحفظ بجودة عالية.\n\nبيعمل بدون إنترنت، وصورك ما بتخرجش من التليفون.\n\nملاحظة: البناء ده اتبنى واتوقّع واتفحص، لكنه لسه ما اتجرّبش على موبايل حقيقي، فلو حصلت مشكلة في التشغيل بلّغنا من صفحة التواصل.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/safi.png",
    manifest: "safi/version.json"
  },
  {
    id: "mafatih",
    name: "مفاتيح وتوقيع",
    developer: "محمود كليب",
    platform: "android",
    category: "tools",
    summary: "توقيع التطبيقات وإدارة مفاتيح التوقيع من الموبايل، من غير أي صلاحيات.",
    description: "مفاتيح وتوقيع تطبيق لتوقيع التطبيقات وإدارة مفاتيح التوقيع من الموبايل.\n\nالتطبيق ما بيطلبش أي صلاحيات، وجواه شاشة تشخيص.\n\nملاحظة: البناء ده اتبنى واتوقّع واتفحص، لكنه لسه ما اتجرّبش على موبايل حقيقي، فلو حصلت مشكلة في التشغيل بلّغنا من صفحة التواصل.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/mafatih.png",
    manifest: "mafatih/version.json"
  },
  {
    id: "cinema",
    name: "سينما",
    developer: "محمود كليب",
    platform: "android",
    category: "media",
    summary: "مشغّل فيديو بتحكم كامل.",
    description: "سينما مشغّل فيديو بتحكم كامل.\n\nملاحظة: البناء ده اتبنى واتوقّع واتفحص، لكنه لسه ما اتجرّبش على موبايل حقيقي، فلو حصلت مشكلة في التشغيل بلّغنا من صفحة التواصل.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/cinema.png",
    manifest: "cinema/version.json"
  },
  {
    id: "khatti",
    name: "خطّي",
    developer: "محمود كليب",
    platform: "android",
    category: "design",
    summary: "تصميم الخط العربي على الموبايل.",
    description: "خطّي تطبيق لتصميم الخط العربي.\n\nملاحظة: البناء ده اتبنى واتوقّع واتفحص، لكنه لسه ما اتجرّبش على موبايل حقيقي، فلو حصلت مشكلة في التشغيل بلّغنا من صفحة التواصل.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/khatti.png",
    manifest: "khatti/version.json"
  }
];
