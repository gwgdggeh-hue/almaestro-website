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
    description: "تطبيق تعليمي عربي في مادة التاريخ، موجَّه لطلاب المدارس والمدرسين. يجمع المادة في مكان واحد، ويتيح متابعة الامتحانات والنتائج بدل أن يتابعها الطالب ورقةً ورقة.\n\nالتطبيق من أوائل ما نُشر في مَدار، ورقم إصداره 89.24.1.\n\nطريقة تثبيت ملف APK مشروحة خطوة بخطوة في صفحة عن الموقع، وإن واجهت مشكلة في التشغيل أبلغنا من صفحة التواصل.",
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
    description: "مدار تطبيق للقرآن والأذكار والصلوات في مكان واحد، ويعمل دون اتصال بالإنترنت بعد التثبيت.\n\nفيه المصحف، والأذكار اليومية، ومواقيت الصلوات، وتصحيح التلاوة: تقرأ فيتبعك التطبيق كلمة بكلمة ويعلّم على الخطأ إن غلطت أو نسيت.\n\nمناسب لمن يقرأ وِرده اليومي على الهاتف ويريد متابعة تلاوته دون أن يفتح تطبيقات متعددة.\n\nآخر إصدار 0.4.39، ويُثبَّت فوق النسخ الأقدم دون إزالة لأنه موقّع بالمفتاح نفسه.",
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
    description: "تعديلاتي مدير ملفات عربي ومحرر APK في تطبيق واحد.\n\nفي الملفات: عرض شبكي أو قائمة، وبحث، وتحديد متعدد مع نسخ ونقل وحذف، وإعادة تسمية بالجملة بمعاينة قبل التنفيذ، وفتح أرشيف zip و rar و 7z، وعارض ومحرر hex.\n\nوفي التطبيقات: تفتح ملف APK وتستعرض ما بداخله، وتفتح AndroidManifest.xml والتخطيطات كنص XML مقروء وتعدّلها، ثم يعيد التطبيق الترميز والتوقيع. وفيه شاشة نصوص التطبيق ومفتش التطبيق.\n\nموجَّه لمن يعدّل تطبيقاته بنفسه على الهاتف دون حاسوب. الإصدار الحالي 1.1.1.",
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
    description: "طومار ماسح مستندات عربي: تصوّر الورقة بكاميرا الهاتف، ويصلّح التطبيق الميل ويخفّف الظل ويبيّض الورق، ثم يخرج الملف PDF نظيفًا بمقاس A4.\n\nفيه ضبط للسطوع والتباين وبياض الورق وسواد الحبر، وألوان للورق والحبر، وترتيب للصفحات وإضافة صفحات جديدة، وتوقيع بالقلم على الصفحة قبل الحفظ، وحماية الملف بكلمة سر إن أردت.\n\nمناسب لتوثيق الأوراق والمذكرات والوصولات. الإصدار الحالي 1.5.0.",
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
    description: "صافي تطبيق لتحسين الصور وتعديلها: تحسين تلقائي للصورة بضغطة، و18 فلترًا، وقص وتدوير، وحفظ بجودة عالية.\n\nيعمل دون إنترنت، وصورك تبقى على الهاتف ولا تُرفع إلى أي خادم.\n\nالإصدار 1.0.0، وهذا أول بناء يُنشر منه. تنبيه مهم: هذا البناء بُني ووُقّع وفُحص، لكنه لم يُشغَّل على هاتف حقيقي بعد. إن ثبّتته ولم يفتح أو ظهرت فيه مشكلة، أبلغنا من صفحة التواصل وسنصلحها أو نرفع التطبيق حتى تُصلح.",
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
    description: "مفاتيح وتوقيع تطبيق لتوقيع تطبيقات أندرويد وإدارة مفاتيح التوقيع من الهاتف.\n\nالتطبيق لا يطلب أي صلاحية، وفيه شاشة تشخيص تعرض حالة المفاتيح والعمليات.\n\nموجَّه لمن يبني تطبيقاته ويحتاج توقيعها أو إدارة مفاتيحها من غير حاسوب.\n\nالإصدار 1.0.0، أول بناء منشور. تنبيه: لم يُشغَّل على هاتف حقيقي بعد؛ إن واجهت مشكلة في التشغيل أبلغنا من صفحة التواصل.",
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
    description: "سينما مشغّل فيديو للهاتف، بتحكم كامل في التشغيل.\n\nالإصدار 1.0.0، أول بناء منشور. تنبيه: بُني ووُقّع وفُحص، لكنه لم يُشغَّل على هاتف حقيقي بعد، ولهذا لم نكتب هنا تفاصيل الواجهات قبل التأكد منها. إن ثبّتته وأردت أن نضيف وصفًا كاملًا، أبلغنا بما يعمل وما لا يعمل من صفحة التواصل.",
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
    description: "خطّي تطبيق لتصميم الخط العربي على الهاتف.\n\nالإصدار 1.0.0، أول بناء منشور، وأيقونته حرف الخاء بنقطته.\n\nتنبيه: هذا البناء لم يُشغَّل على هاتف حقيقي بعد؛ بُني ووُقّع وفُحص فقط. إن واجهت مشكلة في التشغيل أبلغنا من صفحة التواصل.",
    updated: "2026-12-25",
    license: "مجاني",
    icon: "assets/icons/khatti.png",
    manifest: "khatti/version.json"
  },
  {
    id: "zakirat",
    name: "ذاكرة المكان",
    developer: "محمود كليب",
    platform: "android",
    category: "media",
    summary: "سجّل صوتك وانت واقف في مكان، والتطبيق يسمّعك الذكرى لما ترجع المكان ده.",
    description: "المكان بيحفظ اللي حصل فيه. تسجّل صوتك وانت واقف في مكان بتحبه، والصوت يفضل معلّق بالمكان بنطاق تحدده.\n\nلما ترجع المكان، التطبيق يحس إنك دخلت النطاق ويشغّل الصوت لوحده أو ينبهك. الخريطة جواه، والتسجيلات كلها على تليفونك من غير حساب ولا سيرفر.\n\nتقدر تصدّر أي ذكرى كبطاقة وتبعتها لحد، وهو يستوردها وتظهر على خريطته.\n\nتنبيه: البناء ده اتبنى ووُقّع وفُحص، لكنه لسه ما اتجرّبش على موبايل حقيقي، فلو حصلت مشكلة في التشغيل بلّغنا من صفحة التواصل.",
    version: "1.0.0",
    size: "183 KB",
    updated: "2026-12-26",
    license: "مجاني",
    icon: "assets/icons/zakirat.png",
    screenshots: [],
    manifest: "zakirat/version.json",
    featured: false,
    hidden: true
  },
  {
    id: "hikayati",
    name: "حكايتي",
    developer: "محمود كليب",
    platform: "android",
    category: "productivity",
    summary: "بيسألك أسئلة عن حياتك بالصوت، ويحوّل حكايتك لكتاب تقدر تطبعه وتديه لأهلك.",
    description: "«حكايتي» بيسألك ٣٦ سؤال عن حياتك، سؤال سؤال، بصوت مسموع. تحكي إجابتك، والتطبيق يحوّل كلامك نص تقدر تعدّله، وتسجّل صوتك كمان لو حبيت يفضل معاك.\n\n٩ فصول: من أنا، الطفولة، البيت والعيلة، المدرسة، الشغل والفلوس، الناس، أصعب يوم، أحلى يوم، اللي جاي.\n\nولما تخلص، بيجمع كل حاجة في كتاب: غلاف باسمك، وإهداء، وفهرس، وفصول. تختار غلاف الكتاب من ١٨ غلاف وخطه من ٦ خطوط عربية، وتطبعه أو تحفظه PDF وتديه لأهلك.\n\nكل حاجة على تليفونك: مفيش حساب، ومفيش رفع لأي سيرفر، والنسخ الاحتياطي مقفول.\n\nالإصدار 1.0.1. تنبيه مهم: البناء اتبنى واتوقّع واتفحص، لكنه ما اتشغّلش على هاتف حقيقي بعد. لو ثبّتته وظهرت مشكلة، أبلغنا من صفحة التواصل.",
    version: "1.0.1",
    size: "22.3 MB",
    updated: "2026-12-26",
    license: "مجاني",
    icon: "assets/icons/hikayati.png",
    screenshots: ["assets/screenshots/hikayati-1-home.png", "assets/screenshots/hikayati-2-ask.png", "assets/screenshots/hikayati-3-book.png"],
    manifest: "hikayati/version.json",
    hidden: true
  },
  {
    id: "qofl",
    name: "قفل",
    developer: "محمود كليب",
    platform: "android",
    category: "productivity",
    summary: "التليفون ما يفتحش غير لما تصوّر الحاجة الحقيقية: السجادة، الكتاب، شنطة الجيم.",
    description: "قفل بيخلّي التليفون ما يفتحش غير لما تصوّر حاجة حقيقية عندك: السجادة قبل ما تصلي، الكتاب قبل ما تذاكر، شنطة الجيم قبل ما تخرج.\n\nبتسجّل الحاجة مرة واحدة بالكاميرا، والتطبيق يحفظ شكلها ولونها. بعد كده، لما القفل يشتغل، الشاشة تتغطّى وما تتشالش غير لما الكاميرا تشوف نفس الحاجة. مفيش زرار تأجيل، ومفيش فتح من غير الصورة.\n\nأقفال متعددة: قفل للسجادة، وقفل للكتاب، وقفل للجيم — لكل واحد صورته وإعداداته.\n\nجدولة: اقفل بإيدك، أو كل يوم في معاد، أو لمدة محددة.\n\nدقة المطابقة: سهل / متوسط / صارم. لو القفل مش بيفتح بسهولة جرّب «سهل»، ولو حاجة تانية بتفتحه جرّب «صارم». وفيه زرار «جرّب» تشوف بيه النسبة بنفسك قبل ما تشغّل القفل.\n\nمخرج طوارئ: ضغط مطوّل ٦ ثواني على كلمة «طوارئ» بيفتح القفل.\n\nالخصوصية: الصور والمقارنة كلها على تليفونك، مفيش صورة بتطلع من الجهاز، والتطبيق مش محتاج إنترنت.\n\nملحوظة: ده مش قفل نظام كامل — بيغطّي الشاشة ويمنع الاستخدام العادي، ومحتاج إذن الكاميرا وإذن «يظهر فوق التطبيقات».\n\nتنبيه: البناء ده اتبنى واتوقّع واتفحص، لكنه ما اتشغّلش على هاتف حقيقي بعد.",
    license: "مجاني",
    icon: "assets/icons/qofl.png",
    screenshots: ["assets/screenshots/qofl-1.png", "assets/screenshots/qofl-2.png", "assets/screenshots/qofl-3.png"],
    manifest: "qofl/version.json",
    hidden: true
  },
  {
    id: "alwaraq",
    name: "الأوراق",
    developer: "محمود كليب",
    platform: "android",
    category: "productivity",
    summary: "دليل أوفلاين لكل ورقة حكومية في مصر: المستندات، الخطوات، المكان، والرسوم.",
    description: "«الأوراق» دليل أوفلاين لكل ورقة حكومية في مصر. ١٦ ورقة: بطاقة الرقم القومي، شهادة الميلاد المميكنة، شهادة الوفاة، وثيقة الزواج (القايمة)، القيد العائلي المميكن، فيش وتشغيل (صحيفة الحالة الجنائية)، جواز السفر، رخصة قيادة لأول مرة، تجديد رخصة القيادة، تجديد رخصة السيارة (تسيير)، نقل ملكية سيارة، توكيل عام أو خاص، السجل التجاري، البطاقة الضريبية، شهادة التجنيد (الموقف التجنيدي)، شهادة قيد جامعي أو بيان نجاح.\n\nلكل ورقة: قائمة المستندات تعلّم عليها واحدة واحدة، والخطوات بالترتيب، والمكان، والمدة، والرسوم بتفصيلها، والمصادر بتاريخ آخر مراجعة، وصندوق بيقول صريح إيه اللي ما اتأكدش منه.\n\nالرسوم بتتغير، والتطبيق بيقول لكل ورقة تاريخ آخر مراجعة (٢٦ ديسمبر ٢٠٢٦) ومصدرها، وبيوضّح لو الرقم جاي من مصدر مش رسمي.\n\nشغّال أوفلاين بالكامل: التطبيق مش طالب إذن إنترنت أصلاً، فمفيش أي حاجة بتطلع من تليفونك.\n\nالإصدار 1.0.0. تنبيه: البناء اتبنى واتوقّع واتفحص، لكنه ما اتشغّلش على هاتف حقيقي بعد.",
    version: "1.0.0",
    size: "1.3 MB",
    updated: "2026-12-26",
    license: "مجاني",
    icon: "assets/icons/alwaraq.png",
    screenshots: ["assets/screenshots/alwaraq-1-home.png"],
    manifest: "alwaraq/version.json",
    hidden: true
  },
  {
    id: "mindspace",
    name: "MIND SPACE",
    developer: "محمود كليب",
    platform: "android",
    category: "productivity",
    summary: "مكتبة معرفة شخصية بالعربي: استورد أوراقك، نظّمها، اقرأها بخط تحبه، واربط أفكارها في خريطة.",
    description: "MIND SPACE مكتبة معرفة شخصية بالعربي. بتستورد PDF وورد والصور، والتطبيق يستخرج النص منها عشان تقدر تدوّر فيه، وتقرأه بخط عربي تختاره من ١٣ خط.\n\nالتنظيم: مجلدات، تصنيفات، وسوم، وروابط بين المستندات، وقائمة بآخر اللي فتحته، وبحث في كل النصوص المستخرجة.\n\nخرائط: خريطة معرفة بتربط المستندات ببعضها، وخرائط ذهن تقدر تعدّلها بنفسك على كانفس.\n\nقراءة وتصدير: عارض PDF وصور بتكبير، ونص بخط القراءة اللي تختاره، وتصدير PDF بيتشكّل عربي صح.\n\nملخص وكلمات مفتاحية وأسئلة: التحليل ده استخراجي وحسابي من النص نفسه، مش ذكاء اصطناعي، ومفيش أي طلب لسيرفر.\n\nكل حاجة على تليفونك: مفيش حساب، ومفيش مفاتيح API، ومفيش أي اتصال بالشبكة.\n\nالإصدار 1.0.0. تنبيه: البناء اتبنى واتوقّع واتفحص، لكنه ما اتشغّلش على هاتف حقيقي بعد.",
    version: "1.0.0",
    size: "19.1 MB",
    updated: "2026-12-26",
    license: "مجاني",
    icon: "assets/icons/mindspace.png",
    screenshots: [],
    manifest: "mindspace/version.json",
    hidden: true
  },
  {
    id: "microbus",
    name: "الميكروباص",
    developer: "محمود كليب",
    platform: "android",
    category: "games",
    summary: "سوق ميكروباص في شارع مصري: لمّ ركاب، فاصل في الأجرة، واهرب من الزحمة.",
    description: "«الميكروباص» لعبة عربية بمنظر من فوق. بتسوق ميكروباص في شارع مصري، تلمّ ركاب من المواقف، تفاصل معاهم في الأجرة، وتوصّلهم قبل ما الزحمة تسبقك. مفيش قصة ولا مراحل — جولة مفتوحة، كل همّك فيها تكسب أكتر وتوصّل سليم.\n\nاللي بتعمله: تسحب صباعك يمين وشمال تسوق، وتدوس فرامل عشان الراكب يركب أو ينزل — ولما يبقى فيه موقف قريب وأنت سريع، بينوّرلك تنبيه حوالين زرار الفرامل. وفي الفاصلة تلات اختيارات: الأجرة المقترحة مضمونة، أو تطلب جنيه زيادة وممكن يمشي، أو اتنين وممكن يمشي أكتر. اللي تطلب منه كتير يمشي زعلان، واللي تعدّي مكانه ينزل من غير ما يدفع.\n\nاللي في اللعبة دلوقتي: العربية بتشيل ٤ ركاب، ولكل راكب مكان نزول معلَّم على الرصيف. في الشارع توك توك بيلف، وكارو بطيء، وتاكسي وأتوبيسات وشاحنات، وعربيات جاية في الاتجاه التاني، ومطبات وحفر بتنقّص «حالة العربية» — ولو خلصت، خلصت اللعبة. كل ٤ ركاب تفتح خط جديد: السرعة تزيد والزحمة تكتر والعربية بتترمّم شوية، وأعلى دخل بيتحفظ على تليفونك. ومعاك راديو جوه اللعبة بـ٦ محطات (شعبي، مهرجانات، عود، ليل، بياتي، صعيدي)، وضجيج شارع، وصوت موتور بيتغيّر مع السرعة — وكله شغال من غير إنترنت ومن غير أي صلاحية.\n\nاللي لسه ضعيف: الشارع واحد وبيتولّد لوحده، مفيش خرائط حقيقية ولا خطوط بأسماء مواقف مصرية (عدّاد «الخط» تقدّم في اللعبة مش مسار حقيقي)، ومفيش حفظ لتقدّمك غير أعلى دخل. وده أول إصدار، فمحتاج تجربة على تليفون حقيقي.",
    version: "1.0.0",
    size: "20.6 MB",
    updated: "2026-12-26",
    license: "مجاني",
    icon: "assets/icons/microbus.png",
    screenshots: ["assets/screenshots/microbus-1-menu.png", "assets/screenshots/microbus-2-play.png", "assets/screenshots/microbus-3-haggle.png", "assets/screenshots/microbus-4-over.png"],
    manifest: "microbus/version.json",
    hidden: true
  },
  {
    id: "emtaheni",
    name: "امتحنّي",
    developer: "محمود كليب",
    platform: "android",
    category: "education",
    summary: "صوّر صفحة من أي كتاب، والتطبيق يقراها ويكتب لك أسئلة تختبر نفسك بيها.",
    description: "امتحنّي تطبيق مذاكرة: تصوّر صفحة من أي كتاب، والتطبيق يقرا النص العربي منها ويكتب لك أسئلة عليها، تجاوبها سؤال ورا سؤال، وتشوف نتيجتك وليه كل إجابة صح أو غلط.\n\nفيه كمان مكتبة نماذج: ٧٨ صفحة جاهزة في الأحياء والفيزياء والكيمياء والتاريخ واللغة العربية وغيرها، كل واحدة بأسئلتها، وتشتغل من غير إنترنت ومن غير أي إعداد.\n\nوفيه مولّد أسئلة محلي: الصق نص أي صفحة وهو يطلع لك أسئلة منها من غير مفتاح ومن غير إنترنت.\n\nقراءة الصورة بتحتاج مفتاح مجاني من جوجل (Gemini) تحطه مرة واحدة في الإعدادات، ويفضل على تليفونك. من غير المفتاح، المكتبة ولصق النص شغالين عادي.\n\nبلا إعلانات، وبلا حساب. الإصدار الحالي 1.0.1.\n\nتنبيه: البناء ده اتبنى واتوقّع واتفحص، لكنه ما اتشغّلش على هاتف حقيقي بعد.",
    updated: "2026-12-26",
    license: "مجاني",
    icon: "assets/icons/emtaheni.png",
    screenshots: [
      "assets/screenshots/emtaheni-1-home.png",
      "assets/screenshots/emtaheni-2-review.png",
      "assets/screenshots/emtaheni-3-quiz.png",
      "assets/screenshots/emtaheni-4-result.png",
      "assets/screenshots/emtaheni-5-library.png"
    ],
    manifest: "emtaheni/version.json",
    hidden: true
  },
];
