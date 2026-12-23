# مخطط رمضان المُطوّر (PWA)

تطبيق ويب تفاعلي عربي (`RTL`) لمتابعة العبادات اليومية في شهر رمضان بتصميم إسلامي عصري و5 تبويبات منظمة، جاهز للنشر المباشر على **GitHub Pages** أو **Vercel** وللتثبيت كتطبيق مستقل على هواتف أندرويد وآيفون (`PWA`) مع دعم العمل أوفلاين.

## محتويات الحزمة

- `index.html` — التطبيق الكامل (اليوم، الختمة، الذكر والسبحة، حصّالة الصدقة، وخريطة الشهر + مولّد بطاقة الستوري).
- `manifest.json` — ملف تعريف التطبيق (`PWA Manifest`) لتفعيل التثبيت على الشاشة الرئيسية بشاشة كاملة.
- `sw.js` — ملف `Service Worker` لتخزين الملفات محلياً والعمل بدون إنترنت بعد أول زيارة.
- `icons/` — أيقونات التطبيق (`icon-192.png`، `icon-512.png`، `icon.svg`).

## خطوات النشر المجاني على GitHub Pages (في 3 دقائق)

### الطريقة الأولى: من المتصفح مباشرة (بدون أوامر Git)
1. سجّل الدخول إلى حسابك على [GitHub](https://github.com) واضغط **New repository**.
2. سمّ المستودع مثلاً `ramadan-planner`، اختر **Public**، ثم اضغط **Create repository**.
3. اضغط **uploading an existing file**، واسحب جميع الملفات والمجلدات التي داخل ملف الـ ZIP (`index.html`، `manifest.json`، `sw.js`، ومجلد `icons`) وأفلتها، ثم اضغط **Commit changes**.
4. افتح تبويب **Settings** في المستودع ← اختر **Pages** من القائمة الجانبية.
5. تحت **Build and deployment** اختر:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` ومجلد `/ (root)` ← اضغط **Save**.
6. خلال دقيقة واحدة سيظهر رابط تطبيقك المباشر (HTTPS):
   `https://<username>.github.io/ramadan-planner/`

### الطريقة الثانية: عبر Git CLI
```bash
git init
git add .
git commit -m "Initial commit: Ramadan Planner PWA"
git branch -M main
git remote add origin https://github.com/<username>/ramadan-planner.git
git push -u origin main
```

## كيفية تثبيت التطبيق على الموبايل

- **أندرويد (Chrome / Edge):** افتح رابط موقعك على GitHub Pages ← سيظهر زر **«تثبيت للموبايل»** بالأعلى أو إشعار التثبيت التلقائي بضغطة واحدة.
- **آيفون (Safari):** افتح الرابط في Safari ← اضغط زر **المشاركة (↑)** ← اختر **«إضافة إلى الصفحة الرئيسية» (Add to Home Screen)**.

## ملاحظات مهمة للتخصيص والتحديث
- بعد أي تعديل ترفعه على `index.html`، غيّر رقم الإصدار داخل `sw.js` من `ramadan-planner-v1` إلى `ramadan-planner-v2` ليتحدث الكاش تلقائياً لدى المستخدمين.
- جميع بيانات المستخدم تُحفظ محلياً داخل المتصفح على جهازه فقط، مع توفر زر **تصدير/استعادة نسخة احتياطية JSON** في تبويب «الشهر».
