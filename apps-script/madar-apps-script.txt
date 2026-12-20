/**
 * مَدار — استقبال طلبات نشر التطبيقات
 * MADAR — app submission web app (Google Apps Script, HTML Service)
 *
 * ملف واحد يُلصق كاملًا في مشروع Apps Script جديد، ثم يُنشر كتطبيق ويب.
 * One file: paste it whole into a new Apps Script project, then deploy as a web app.
 *
 * Deploy: Deploy → New deployment → Web app
 *         Execute as: Me   |   Who has access: Anyone
 */

var NOTIFY_TO   = 'gwgdggeh@gmail.com';
var FOLDER_NAME = 'MADAR — طلبات التطبيقات';
var STORE_URL   = 'https://gwgdggeh-hue.github.io/almaestro-website/store.html';
var MAX_BYTES   = 25 * 1024 * 1024;
var ALLOWED_EXT = ['apk', 'exe', 'msi', 'zip'];

function doGet() {
  return HtmlService.createHtmlOutput(PAGE_)
    .setTitle('تقديم تطبيق | مَدار')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Receives the form object from google.script.run. File inputs arrive as Blob
 * objects, which is the only upload path Apps Script actually supports.
 */
function submitApp(form) {
  form = form || {};

  var appName     = str_(form.appName);
  var developer   = str_(form.developer);
  var type        = str_(form.type);
  var description = str_(form.description);
  var email       = str_(form.email);

  var missing = [];
  if (!appName)     missing.push('اسم التطبيق');
  if (!developer)   missing.push('اسم المطوّر');
  if (!description) missing.push('الوصف');
  if (!email)       missing.push('البريد الإلكتروني');
  if (missing.length) throw new Error('هذه الحقول مطلوبة: ' + missing.join('، ') + '.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('البريد الإلكتروني غير صحيح.');

  var blob = form.appFile;
  if (!blob || typeof blob.getBytes !== 'function') {
    throw new Error('لم يصل ملف التطبيق. اختر الملف مرة أخرى ثم أعد الإرسال.');
  }

  var bytes = blob.getBytes().length;          /* Blob has no getSize(); count the bytes */
  if (bytes === 0) throw new Error('الملف وصل فارغًا. اختر الملف مرة أخرى.');
  if (bytes > MAX_BYTES) {
    throw new Error('حجم الملف ' + mb_(bytes) + '، والحد الأقصى ٢٥ ميجابايت.');
  }

  var fileName = blob.getName() || 'app';
  var ext = (fileName.split('.').pop() || '').toLowerCase();
  if (ALLOWED_EXT.indexOf(ext) === -1) {
    throw new Error('صيغة الملف غير مقبولة. المسموح: ' + ALLOWED_EXT.join('، ') + '.');
  }

  var stamp  = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  var folder = folder_();

  var saved = folder.createFile(blob.setName(safe_(appName) + ' — ' + stamp + ' — ' + safe_(fileName)));

  var iconUrl = '';
  var icon = form.iconFile;
  if (icon && typeof icon.getBytes === 'function' && icon.getBytes().length > 0) {
    iconUrl = folder.createFile(icon.setName(safe_(appName) + ' — أيقونة — ' + stamp + ' — ' + safe_(icon.getName()))).getUrl();
  }

  var lines = [
    'طلب نشر جديد في مَدار',
    '',
    'اسم التطبيق: ' + appName,
    'المطوّر: ' + developer,
    'النوع: ' + (type || 'لم يُحدَّد'),
    '',
    'الوصف:',
    description,
    '',
    'ملف التطبيق: ' + saved.getName(),
    'الحجم: ' + mb_(bytes),
    'الملف في Drive: ' + saved.getUrl(),
    iconUrl ? 'الأيقونة: ' + iconUrl : 'الأيقونة: لم تُرفع',
    '',
    'بريد المرسل: ' + email,
    'وقت الوصول: ' + stamp,
    '',
    'للنشر: أضف التطبيق إلى assets/apps.js في المستودع.',
    'للرفض: لا تفعل شيئًا، أو رد على هذا البريد.'
  ];

  MailApp.sendEmail({
    to: NOTIFY_TO,
    subject: 'طلب نشر جديد: ' + appName + ' — ' + developer,
    replyTo: email,
    body: lines.join('\n')
  });

  return {
    ok: true,
    appName: appName,
    fileName: saved.getName(),
    size: mb_(bytes),
    fileUrl: saved.getUrl(),
    at: stamp
  };
}

/* ---------- helpers ---------- */

function str_(v) {
  return (v === null || v === undefined) ? '' : String(v).trim();
}

function mb_(bytes) {
  return (bytes / (1024 * 1024)).toFixed(1) + ' ميجابايت';
}

function safe_(name) {
  return String(name || 'file').replace(/[\\/:*?"<>|]+/g, '-').slice(0, 80);
}

function folder_() {
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}

/* ---------- the page (HTML Service) ---------- */

var PAGE_ = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
'<meta name="viewport" content="width=device-width, initial-scale=1">' +
'<title>تقديم تطبيق | مَدار</title>' +
'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
'<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">' +
'<style>' +
'*{box-sizing:border-box}' +
'body{margin:0;background:#f6f0e1;color:#1d2536;font-family:"IBM Plex Sans Arabic","Segoe UI",system-ui,sans-serif;line-height:1.7}' +
'.hero{position:relative;background:radial-gradient(880px 420px at 84% -12%,rgba(201,162,39,.20),transparent 62%),linear-gradient(160deg,#0b1f3d,#12305c 58%,#1a4276);color:#f6f0e1;padding:2.5rem 1.25rem 3rem}' +
'.wrap{max-width:74rem;margin:0 auto}' +
'.brand{font-family:Amiri,serif;font-size:1.35rem;letter-spacing:.08em;margin-bottom:1.5rem}' +
'.crumb{font-size:.78rem;color:#d8cdb4;margin-bottom:1rem}' +
'.crumb a{color:#d8cdb4;text-decoration:none}' +
'.eyebrow{display:inline-block;font-size:.72rem;font-weight:600;letter-spacing:.14em;color:#dfbd52;margin-bottom:.6rem}' +
'h1{font-family:Amiri,serif;font-size:clamp(1.9rem,1.2rem+2.4vw,2.5rem);font-weight:700;margin:0 0 .75rem}' +
'h1 em{color:#dfbd52;font-style:normal}' +
'.lead{margin:0;max-width:44rem;color:#e6dcc4;font-size:1rem}' +
'.trust{display:flex;flex-wrap:wrap;gap:1.25rem;margin-top:1.5rem;font-size:.8rem;color:#c9bfa6}' +
'.trust i{color:#dfbd52;margin-left:.4rem}' +
'.body{max-width:74rem;margin:0 auto;padding:2rem 1.25rem 3rem}' +
'.layout{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:1.5rem;align-items:start}' +
'.card{background:#fbf7ec;border:1px solid #e3d9c2;border-radius:1.25rem;padding:1.5rem}' +
'.sec+.sec{margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid #e3d9c2}' +
'.sec h2{font-size:1.125rem;margin:0 0 1rem;color:#0b1f3d}' +
'.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem 1.25rem}' +
'.field{display:grid;gap:.5rem}.wide{grid-column:1/-1}' +
'label.lbl{font-size:.8125rem;font-weight:600;color:#3a4358;display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}' +
'.req,.opt{font-size:.75rem;font-weight:600;padding:.1rem .45rem;border-radius:999px}' +
'.req{background:#f6e3d3;color:#8a5417}.opt{background:#ece2cb;color:#5a6070}' +
'input[type=text],input[type=email],textarea{width:100%;min-height:2.75rem;padding:.6rem .85rem;background:#fffdf7;border:1px solid #cdbf9f;border-radius:.75rem;color:#1d2536;font:inherit;font-size:.875rem}' +
'textarea{min-height:9rem;line-height:1.75}' +
'input:focus,textarea:focus{outline:2px solid #1a4276;outline-offset:1px}' +
'.choices{display:flex;flex-wrap:wrap;gap:.5rem}' +
'.choice{position:relative;display:inline-flex}' +
'.choice input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}' +
'.choice span{display:inline-flex;align-items:center;gap:.45rem;padding:.5rem .9rem;border-radius:999px;border:1px solid #cdbf9f;background:#fbf7ec;color:#3a4358;font-size:.8125rem;font-weight:600}' +
'.choice input:checked+span{background:#12305c;border-color:#12305c;color:#fffdf7}' +
'.choice input:focus-visible+span{outline:2px solid #1a4276;outline-offset:2px}' +
'.drop{display:grid;justify-items:center;gap:.35rem;padding:1.5rem 1rem;border:1.5px dashed #cdbf9f;border-radius:1rem;background:#fbf7ec;text-align:center;cursor:pointer}' +
'.drop:hover{border-color:#c9a227;background:#f8f1de}' +
'.drop strong{font-size:.875rem}.drop small{font-size:.75rem;color:#5a6070}' +
'.drop input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}' +
'.drop.filled{border-style:solid;border-color:#c9a227;background:#f8f1de}' +
'.hint{font-size:.75rem;color:#5a6070;margin:0}' +
'.hint.bad{color:#a4342b;font-weight:600}' +
'.actions{display:flex;flex-wrap:wrap;align-items:center;gap:.75rem 1.25rem;margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid #e3d9c2}' +
'button{font:inherit;font-weight:700;cursor:pointer;border:0;border-radius:.75rem;background:#c9a227;color:#0b1f3d;padding:.9rem 1.6rem;min-height:3rem}' +
'button:hover{background:#dfbd52}button[disabled]{opacity:.55;cursor:not-allowed}' +
'.note{font-size:.75rem;color:#5a6070;max-width:34rem;margin:0}' +
'.status{margin-top:1rem;padding:.75rem 1rem;border-radius:.75rem;border:1px solid #e3d9c2;font-size:.8125rem;display:none}' +
'.status.on{display:block}.status.ok{border-color:#2f7d52;background:#eaf5ee}.status.err{border-color:#a4342b;background:#fbeceb}' +
'.aside{display:grid;gap:1rem}' +
'.aside h2{font-size:1rem;margin:0 0 1rem;display:flex;gap:.5rem;align-items:center}' +
'ul.check{list-style:none;margin:0;padding:0;display:grid;gap:.75rem}' +
'ul.check li{display:flex;gap:.75rem;font-size:.875rem;color:#3a4358}' +
'ol.steps{list-style:none;counter-reset:s;margin:0;padding:0;display:grid;gap:1rem}' +
'ol.steps li{display:flex;gap:.75rem;font-size:.875rem;color:#3a4358}' +
'ol.steps li:before{counter-increment:s;content:counter(s);flex:0 0 auto;width:1.6rem;height:1.6rem;display:grid;place-items:center;border-radius:50%;border:1px solid #e3d9c2;background:#ece2cb;font-size:.75rem;font-weight:700}' +
'.foot{border-top:1px solid #e3d9c2;margin-top:2rem;padding:1.25rem;text-align:center;font-size:.78rem;color:#5a6070}' +
'.foot a{color:#1a4276}' +
'@media(max-width:62rem){.layout{grid-template-columns:minmax(0,1fr)}}' +
'@media(max-width:40rem){.grid{grid-template-columns:minmax(0,1fr)}button{width:100%}}' +
'</style></head><body>' +

'<div class="hero"><div class="wrap">' +
'<div class="brand">مَدار</div>' +
'<div class="crumb"><a href="' + STORE_URL + '">المتجر</a> · تقديم تطبيق</div>' +
'<span class="eyebrow">تقديم تطبيق</span>' +
'<h1>قدّم تطبيقك إلى <em>مَدار</em></h1>' +
'<p class="lead">ارفع ملف تطبيقك، واكتب وصفًا واضحًا لما يفعله. نفتح كل طلب ونتأكد أنه يعمل كما وصفته وأن صاحبه يملك حق نشره، ثم يُنشر في المتجر.</p>' +
'<div class="trust"><span>مراجعة قبل النشر</span><span>أندرويد وويندوز</span><span>ملفك يبقى في حساب المتجر</span></div>' +
'</div></div>' +

'<div class="body"><div class="layout">' +
'<form class="card" id="f" onsubmit="return false">' +

'<div class="sec"><h2>بيانات التطبيق</h2><div class="grid">' +
'<div class="field"><label class="lbl" for="appName">اسم التطبيق أو البرنامج <span class="req">مطلوب</span></label><input id="appName" name="appName" type="text" autocomplete="off" placeholder="مثال: El maestro"></div>' +
'<div class="field"><label class="lbl" for="developer">اسم المطوّر أو صاحب التطبيق <span class="req">مطلوب</span></label><input id="developer" name="developer" type="text" placeholder="الاسم الذي يظهر تحت اسم التطبيق"></div>' +
'<div class="field wide"><label class="lbl">نوع التطبيق أو البرنامج</label><div class="choices">' +
'<label class="choice"><input type="radio" name="type" value="تطبيق أندرويد" checked><span>تطبيق أندرويد</span></label>' +
'<label class="choice"><input type="radio" name="type" value="برنامج ويندوز"><span>برنامج ويندوز</span></label>' +
'<label class="choice"><input type="radio" name="type" value="أداة تعليمية"><span>أداة تعليمية</span></label>' +
'<label class="choice"><input type="radio" name="type" value="لعبة"><span>لعبة</span></label>' +
'<label class="choice"><input type="radio" name="type" value="أخرى"><span>أخرى</span></label>' +
'</div></div>' +
'<div class="field wide"><label class="lbl" for="description">وصف التطبيق أو البرنامج <span class="req">مطلوب</span></label><textarea id="description" name="description" placeholder="ما الذي يفعله التطبيق؟ لمن هو؟ ما الذي يميّزه؟"></textarea><p class="hint">هذا الوصف يظهر في صفحة التطبيق داخل المتجر.</p></div>' +
'</div></div>' +

'<div class="sec"><h2>ملف التطبيق</h2><div class="grid">' +
'<div class="field wide"><label class="lbl" for="appFile">ملف التطبيق (APK أو مثبّت ويندوز) <span class="req">مطلوب</span></label>' +
'<label class="drop" id="dropApp" for="appFile"><strong>اضغط لاختيار الملف</strong><small>حتى ٢٥ ميجابايت</small><input id="appFile" name="appFile" type="file" accept=".apk,.exe,.msi,.zip"></label>' +
'<p class="hint" id="fileInfo">لم يُختر ملف بعد.</p></div>' +
'<div class="field wide"><label class="lbl" for="iconFile">صورة التطبيق أو أيقونته <span class="opt">اختياري</span></label>' +
'<label class="drop" for="iconFile"><strong>صورة مربّعة أو أيقونة واضحة</strong><small>PNG أو JPG</small><input id="iconFile" name="iconFile" type="file" accept="image/*"></label></div>' +
'</div></div>' +

'<div class="sec"><h2>التواصل</h2><div class="grid">' +
'<div class="field wide"><label class="lbl" for="email">بريدك الإلكتروني <span class="req">مطلوب</span></label><input id="email" name="email" type="email" dir="ltr" placeholder="name@example.com"><p class="hint">نرد على هذا العنوان إن احتجنا سؤالًا قبل النشر.</p></div>' +
'</div></div>' +

'<div class="actions"><button id="send" type="button">أرسل الطلب</button>' +
'<p class="note">يُرفع الملف إلى حساب المتجر وحده. لا ترسل كلمات المرور أو بيانات الدفع.</p></div>' +
'<div class="status" id="status" role="status"></div>' +
'</form>' +

'<aside class="aside">' +
'<div class="card"><h2>قبل أن ترسل</h2><ul class="check">' +
'<li>ملف التطبيق نفسه، بحجم أقل من ٢٥ ميجابايت.</li>' +
'<li>وصف يشرح ما يفعله التطبيق فعلًا، بلا مبالغة.</li>' +
'<li>صورة أو أيقونة واضحة — اختيارية، لكنها تسرّع النشر.</li>' +
'<li>أنك تملك حق نشر التطبيق.</li></ul></div>' +
'<div class="card"><h2>كيف نراجع الطلب</h2><ol class="steps">' +
'<li>نفتح الملف ونتأكد أنه يعمل كما وصفته.</li>' +
'<li>نتأكد أن صاحب الطلب يملك حق النشر.</li>' +
'<li>ننشره في المتجر ونضيفه إلى صفحته.</li></ol>' +
'<p class="hint" style="margin-top:1rem">لا نضيف كل ما يصلنا، وقد يُرفض طلب لا يستوفي هذه الشروط.</p></div>' +
'</aside>' +

'</div></div>' +

'<div class="foot">مَدار — متجر عربي للتطبيقات والبرامج المراجَعة · <a href="' + STORE_URL + '">العودة إلى المتجر</a></div>' +

'<script>' +
'var send=document.getElementById("send"),statusEl=document.getElementById("status"),fileEl=document.getElementById("appFile"),fileInfo=document.getElementById("fileInfo"),drop=document.getElementById("dropApp");' +
'var MAX=25*1024*1024;' +
'function mb(b){return b<1048576?Math.round(b/1024)+" كيلوبايت":(b/1048576).toFixed(1)+" ميجابايت";}' +
'function say(msg,kind){statusEl.textContent=msg;statusEl.className="status on "+(kind||"");}' +
'fileEl.addEventListener("change",function(){var f=fileEl.files&&fileEl.files[0];drop.className="drop"+(f?" filled":"");if(!f){fileInfo.textContent="لم يُختر ملف بعد.";fileInfo.className="hint";return;}if(f.size>MAX){fileInfo.textContent="الملف "+mb(f.size)+"، والحد الأقصى ٢٥ ميجابايت.";fileInfo.className="hint bad";}else{fileInfo.textContent=f.name+" — "+mb(f.size);fileInfo.className="hint";}});' +
'send.addEventListener("click",function(){' +
'var f=fileEl.files&&fileEl.files[0];' +
'if(!f){say("اختر ملف التطبيق أولًا.","err");return;}' +
'if(f.size>MAX){say("حجم الملف أكبر من الحد المسموح (٢٥ ميجابايت).","err");return;}' +
'var form=document.getElementById("f");' +
'if(!form.appName.value.trim()||!form.developer.value.trim()||!form.description.value.trim()||!form.email.value.trim()){say("أكمل الحقول المطلوبة: اسم التطبيق، المطوّر، الوصف، البريد.","err");return;}' +
'send.disabled=true;say("جارٍ الإرسال… قد يستغرق دقيقة مع ملف بهذا الحجم.","");' +
'google.script.run.withSuccessHandler(function(r){' +
'send.disabled=false;' +
'say("وصل طلبك: "+r.appName+" ("+r.size+"). نراجعه ونرد على بريدك إن احتجنا شيئًا.","ok");' +
'form.reset();drop.className="drop";fileInfo.textContent="لم يُختر ملف بعد.";' +
'}).withFailureHandler(function(err){' +
'send.disabled=false;' +
'say((err&&err.message)?err.message:"لم يكتمل الإرسال. أعد المحاولة.","err");' +
'}).submitApp(form);' +
'});' +
'</script></body></html>';
