# Portsway — الموقع الجديد

موقع شركة طريق الموانئ (Portsway) للخدمات اللوجستية، عربي/إنجليزي.

## الستاك
نفس ستاك `port-way-erp` بالضبط، عشان دمج الموقع داخل النظام لاحقاً يكون نسخ ملفات لا إعادة كتابة:

- Next.js 16.2.10 (App Router, Turbopack) · React 19.2.4 · TypeScript
- Tailwind CSS 4
- next-intl 4.13 — `ar` (افتراضي، RTL) و `en` (LTR)
- خط Alexandria عبر `next/font/google`

## التشغيل
```bash
npm install
npm run dev     # http://localhost:3000 → يحوّل إلى /ar
npm run build && npm start
```

## البنية
```
src/app/[locale]/        layout + الصفحة الرئيسية
src/components/site/     أقسام الموقع
src/components/site/particles.tsx   قصة الجزيئات (canvas 2D، بدون مكتبات)
src/i18n/                إعداد next-intl (نسخة من الـ ERP)
src/lib/land.ts          بيانات اليابسة والمسارات للكرة الأرضية
messages/ar.json en.json كل نصوص الموقع
public/g/                صور المعدات الثقيلة
```

## قصة الجزيئات
سحابة نقاط واحدة تتحول مع التمرير عبر 8 مراحل:
كرة أرضية بمساراتها ← مرساة Portsway ← شاحنة ← سفينة ← طائرة ← لوبد ← 250 طن ← الشبكة.

مرسومة على canvas 2D بدون three.js: أخف، تشتغل على كل الأجهزة،
وتتوقف تحت `prefers-reduced-motion`.

## ملاحظات قبل الإطلاق
- أرقام العدّادات في `src/components/site/stats.tsx` مبدئية ولازم تُستبدل بأرقام الشركة الحقيقية.
- لا توجد آراء عملاء بعد؛ القسم يُضاف عند استلام آراء حقيقية بموافقة أصحابها.
- صور المعرض مقصوصة من لقطة شاشة ودقتها منخفضة؛ تُستبدل بالأصلية عند توفرها.

## الربط مع الـ ERP (المرحلة التالية)
- صفحة تتبع الشحنة تقرأ `ShipmentTracking` حيث `visible_to_customer = true`
- نموذج طلب السعر ينشئ `Rfq` داخل النظام بدل رسالة واتساب فقط
