# SnackBasket | المشروع 01، القائمة 01

تطبيق تعليمي مستقل بـ **Next.js App Router + React + Node.js Route Handlers + Sequelize + mysql2**، مع MySQL أو TiDB Cloud.

## نطاق التنفيذ والمصدر

المصدر المرجعي: فيديو uicode بعنوان Build a Responsive E-Commerce Website with Next.js & Tailwind CSS:
https://www.youtube.com/watch?v=hLJ7ZJzF8cc&list=PL01_nAWW7SctqWF2F_SssYoqmDwOgdjA7&index=1&pp=iAQB

صفحة القالب المرتبطة بوصف الفيديو:
https://uicode.in/product/snackbasket-full-e-commerce-website-next-js-tailwind-css/

**هذا ليس الكود الأصلي ولا نسخة مطابقة سطرًا بسطر.** الكود الأصلي كان مدفوعًا وقت الفحص، ولم يُشترَ. التنفيذ هنا مستقل، مستلهم من نوع المشروع وقائمة الصفحات والوظائف المعلنة. الألوان والتخطيط ورسومات SVG والمنتجات والنصوص وAPI وقاعدة البيانات والاختبارات كُتبت لهذا المشروع، ولم تُنسخ ملفات القالب المدفوع. لا يوجد ادعاء بمشاهدة كل خطوات الفيديو أو محاكاة تفاصيله غير المتحققة. استخدمنا CSS عاديًا بدل Tailwind؛ التقنية الأساسية Next.js محفوظة. الباك اند إضافة مستقلة بـSequelize/MySQL، وليس تحويلًا مثبتًا من MongoDB في هذا الفيديو.

## الموجود

- الرئيسية، المتجر، البحث، الفئات والترتيب، صفحة المنتج.
- السلة وتغيير الكميات وحذف المنتجات، والمفضلة مع حفظ محلي على نفس المتصفح.
- التسجيل والدخول والخروج، bcrypt لكلمات السر، جلسة JWT في HTTP-only cookie.
- Checkout تعليمي يحفظ الطلب وعناصره وعنوانه في قاعدة البيانات.
- إعادة حساب السعر والمخزون من السيرفر، معاملات مع row locks، ومفتاح idempotency لمنع تكرار الطلب.
- حساب المستخدم وتاريخ الطلبات الخاصة به فقط.
- المدونة وصفحة المقال، التعريف، التواصل، وسياسات تجريبية.
- اتصال TiDB عبر TLS 1.2+ مع التحقق من الشهادة.
- وضع Preview تلقائي عند عدم وجود بيانات قاعدة، لا يدّعي حفظ حسابات أو طلبات.
- تصميم متجاوب ورسومات SVG محلية لا تعتمد على صور مدفوعة.

## مهم: ليس متجرًا جاهزًا للبيع الحقيقي

لا يُحصّل أموالًا، لا يجمع بيانات بطاقات، ولا يشحن منتجات. الدفع Demo فقط. العملة USD، والشحن التجريبي $4.99 ومجاني بدءًا من $45، ولا توجد ضريبة محسوبة. لا تستخدم معلومات أشخاص حقيقية في الاختبار.

لا توجد لوحة إدارة، دفع Stripe حقيقي، استعادة كلمة السر، تحقق بريد، إرسال بريد، مزامنة سلة بين الأجهزة، أو حسابات اجتماعية. هذه ليست وظائف يُدّعى اكتمالها. الصور والمحتوى تجريبية، وأي ادعاءات غذائية تحتاج تحققًا قبل بيع حقيقي. التشغيل الإنتاجي يتطلب مراجعة أمنية وسياسات حقيقية ونسخًا احتياطية وrate limiting مشتركًا؛ الموجود in-memory مخصص لنسخة تعلم على instance واحد. ملفات الخطوط الخارجية اختيارية ولها بدائل محلية.

## التشغيل

المتطلبات: Node.js 22+، npm، وقاعدة MySQL 8+ أو TiDB حديث. إصدار TiDB الذي جُرّب: `8.0.11-TiDB-v8.5.3-serverless`.

```bash
npm ci
npm run dev
```

افتح http://localhost:3000 . بدون `.env` ستعمل الواجهة في Preview. لتشغيل الباك اند:

1. انسخ `.env.example` إلى `.env`.
2. املأ `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` محليًا. لا ترفع `.env` إلى Git.
3. في TiDB Cloud استخدم المنفذ المعروض في Connect، غالبًا `4000`، و`DB_SSL=true`. لا تستخدم باسورد حساب موقع TiDB بدل مستخدم SQL.
4. أنشئ قيمة عشوائية لـ`AUTH_SECRET`، 32 حرفًا على الأقل. لا تستخدم نفس القيمة بين المشاريع.
5. اضبط `APP_ORIGIN` على عنوان التطبيق نفسه بالضبط، مثل `http://localhost:3000`. في HTTPS الإنتاجي تصبح session cookie من نوع secure.
6. استخدم schema فارغًا ومخصصًا للمشروع. الاسم المستخدم لهذا المشروع على قاعدة المستخدم: `snackbasket_pilot`. لم تُستخدم القاعدة السابقة.

```sql
CREATE DATABASE snackbasket_pilot CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
```

```bash
npm run db:check
npm run db:migrate
npm run db:seed
npm run dev
```

`db:check` لا يغير بيانات. `db:migrate` هو initial migration فقط: يتوقف إذا وجد أي جدول، ولا ينفذ force/alter/drop. لا تعِد تشغيله على قاعدة مهيأة؛ استخدم النسخة الموجودة. تغييرات الموديل المستقبلية تحتاج migrations منفصلة. `db:seed` يضيف الناقص فقط ولا يعيد الكتابة على الموجود. جداول DDL ليست معاملة قابلة للتراجع كاملة في TiDB؛ لو فشل الإعداد جزئيًا، افحص schema المخصص قبل إعادة المحاولة. لا تحذف بيانات لإصلاحه تلقائيًا.

## TiDB

Sequelize يستخدم MySQL dialect مع mysql2. Starter/Essential عبر public endpoint يحتاج TLS، وشهادة CA المدمجة في Node تكفي عادة، أو ضع شهادة المزود في `DB_SSL_CA`. لا تعطل `rejectUnauthorized`. لا توجد إجراءات مخزنة أو triggers. Foreign keys تحتاج TiDB حديثًا، وهي generally available من v8.5.0. حساب SQL المستخدم للاختبار يملك صلاحيات واسعة؛ يفضَّل مستخدم مخصص للمشروع بصلاحيات أقل عند النشر. لا تحتاج التطبيقات المنتهية إلى صلاحيات CREATE USER أو DROP على باقي القواعد.

المراجع:
- https://docs.pingcap.com/tidbcloud/dev-guide-sample-application-nodejs-mysql2/
- https://docs.pingcap.com/tidbcloud/foreign-key/

## الاختبارات

```bash
npm test
npm run build
npm run test:e2e
```

اختبارات المتصفح تستخدم Chrome من `/usr/bin/google-chrome`. على جهاز مختلف عدّل `launchOptions.executablePath` في `playwright.config.mjs` أو احذفه ثم شغّل `npx playwright install chromium`. اختبارات المتصفح تشغّل نسخة production بعد build على `127.0.0.1:3000`.

اختبار قاعدة البيانات اختياري ويضيف بيانات وهمية في schema المشروع فقط:

```bash
# APP_ORIGIN must match http://127.0.0.1:3000 for this test.
RUN_DB_TESTS=true npm run test:e2e
```

نتيجة التحقق بتاريخ 24 نوفمبر 2026: production build نجح، 9 unit tests نجحت، و6 browser tests نجحت مع قاعدة TiDB الفعلية، وتشمل إنشاء حساب وطلب وتكرار نفس الطلب والدخول والخروج ورفض origin غير مسموح، بالإضافة إلى فحص overflow عند عرض 390px. تمت معاينة screenshots فعلية للكمبيوتر والموبايل وإصلاح الرسومات الناقصة. هذا تحقق من المسارات المحددة، وليس تدقيق أمان أو اختبار ضغط.

## الهيكل

- `app/`: صفحات Next.js App Router (Server Components افتراضيًا) وRoute Handlers مقسمة حسب الميزة (`app/api/health`, `products`, `auth/*`, `orders`, `contact`).
- `components/`: مكونات UI مقسمة حسب المجال (`layout/`, `home/`, `catalog/`, `shop/`, `cart/`, `wishlist/`, `checkout/`, `account/`, `contact/`, `ui/`, `providers/`).
- `hooks/`: منطق الحالة والتفاعلات في الواجهة (`useStore.ts`, `useSubmitLock.ts`, `hooks/store/`, `hooks/shop/`, `hooks/cart/`, `hooks/checkout/`, `hooks/account/`, `hooks/contact/`).
- `services/`: طبقة الاتصال بالـ API وإدارة منع تكرار الطلبات (`requestDedup.ts`, `apiClient.ts`, `services/{feature}/*.api.ts`).
- `helpers/`: الأنواع ومخططات Zod والثوابت والدوال النقية ونظام التنبيهات (`alerts.ts`, `helpers/{feature}/*.schema.ts`).
- `types/`: الأنواع المشتركة على مستوى المشروع (`types/domain.ts`).
- `server/`: الطبقات الخلفية المنظمة (`models/` نماذج Sequelize نقية، `services/` منطق الأعمال، `middleware/` الحماية ومعالجة الأخطاء، `utils/` أدوات الجلسة والاستجابة).
- `scripts/`: سكربتات TypeScript لفحص الاتصال والتهيئة وإضافة البيانات الأولية.
- `tests/`: اختبارات الوحدة (`tests/core.test.ts`) واختبارات المتصفح (`tests/*.spec.mjs`).
- `public/`: رسومات SVG أصلية.

لا يحتوي ZIP على بيانات الدخول أو `.env` أو `node_modules` أو build cache. بياناتك محفوظة منفصلة ولا تُضمّن في التسليم. املأ `.env` محليًا عند التشغيل.

فحص التبعيات: npm audit --omit=dev أعاد صفر ثغرات معروفة وقت التسليم. أضيف override لـuuid داخل Sequelize لتجنب إصدار متأثر؛ أعيدت اختبارات build والقاعدة بعد التعديل. هذا لا يضمن خلوًا تامًا من الثغرات.
