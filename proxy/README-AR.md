# تفعيل قائمة الأسعار الكاملة داخل رحلتي
1. Travelpayouts ← Profile ← API token ← انسخ الرمز (لا ترسله في المحادثة).
2. انشر proxy/worker.js على Cloudflare Workers مجانًا، وأضف سرًا باسم TRAVELPAYOUTS_TOKEN.
3. ضع رابط الـWorker في PRICE_PROXY_URL داخل index.html.
البديل الأفضل للنتائج الحية الكاملة: Travelpayouts ← White Label ← WL Web ← Create new ← Widget،
اختر مشروع الموقع، العربية/العملة، انسخ أكواد: main code في head + widget code + search results code
<div id="tpwl-tickets"> في صفحة النتائج. النتائج تظهر داخل الموقع والشراء عند الشركة.
