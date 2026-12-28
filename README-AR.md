# «رحلتي» على GitHub Pages — حالة التحضير الصادقة

التاريخ: 2026-12-28

## ما تم فحصه
- التطبيق: `rhlty-qrn-whjz` — «رحلتي — قارن واحجز»، النسخة الحية v20.
- الرابط العام الحالي: https://muse.ai/s/rhlty-qrn-whjz-gk76la1fpsa/AX7xMgfgdz2gkMRbyzQ1WHc9Ua0cUhwar4skLW9AhT8
  (يعرض نسخة أقدم؛ يحتاج مزامنة تحديثات من NILS)
- محاولة التصدير عبر `artifact.export` فشلت رسميًا: التطبيق ليس `web_static`
  (صيغة البناء `bun-space-manifest-v1`)، وسلوكه خارج الصفحة (حفظ المفضلة/التنبيهات/الرحلات)،
  فلا يمكن تصديره ملف HTML واحدًا، ولا توجد أداة لتصدير كوده المصدري.
- GitHub غير متصل: `auth_status: not_connected`.

## العائقان الدقيقان
1. **لا تصدير للكود**: لا يمكن نقل «رحلتي» الحالي كما هو إلى GitHub Pages بأدوات Muse.
   الحل: إعادة بناء نسخة ثابتة (web_static) من «رحلتي» بنفس التصميم والمحتوى والروابط الحقيقية،
   مع حفظ المفضلة محليًا في المتصفح (localStorage) بدل الخادم — عندها تُصدَّر وتُنشر.
2. **لا حساب GitHub متصل**: النشر يحتاج حساب GitHub باسم NILS، توصيله بـMuse،
   واختيار المستودع، ثم تفعيل Pages (Settings ← Pages ← Deploy from branch).
   رابط التوصيل: https://agent.meta.ai/connectors/connect/github

## ما في هذه الحزمة
- `manifest.webmanifest` — قالب جاهز باسم «رحلتي» وألوانه الكحلي/الذهبي (يحتاج أيقونات 192 و512).
- `sw.js` — service worker حقيقي منفصل (يعمل على GitHub Pages لأن الملفات في الجذر).
- هذا الملف.

هذه الحزمة تحضير فقط؛ ليست التطبيق نفسه ولا نُشر شيء على GitHub بعد.

## الخطوات التالية بالترتيب
1. NILS يوصل حساب GitHub (أو ينشئ حسابًا مجانيًا ثم يوصله) ويختار المستودع.
2. إعادة بناء «رحلتي» نسخة ثابتة قابلة للتصدير، بنفس الهوية والروابط.
3. رفع الملفات + manifest + sw.js + الأيقونات إلى المستودع، تفعيل Pages.
4. اختبار حقيقي: فتح رابط github.io في Chrome على هاتف، ضغط «تثبيت التطبيق»،
   وخطوات Safari على آيفون (مشاركة ← إضافة إلى الشاشة الرئيسية).

## تحديث 2026-12-28 14:44
- GitHub متصل: sidihabib568-boop. لا مستودع rihlati بعد.
- إنشاء المستودع عبر Muse مرفوض: 403 Resource not accessible by integration.
- بُنيت نسخة PWA ثابتة جاهزة للرفع: index.html + manifest + sw.js + icons/icon.svg
  (كحلي/ذهبي، MRU، روابط Aviasales/Klook/Tiqets/Airalo الحقيقية، تثبيت Chrome وخطوات Safari).
- الخطوة الوحيدة بيد NILS: github.com/new ← الاسم rihlati ← Public ← Create repository.
  ثم jack يرفع الملفات، وNILS يفعّل Settings ← Pages ← Deploy from a branch ← main ← /(root).
- الرابط المتوقع: https://sidihabib568-boop.github.io/rihlati/
