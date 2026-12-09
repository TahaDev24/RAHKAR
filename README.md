<!-- RAHKAR project README -->
<div align="center">
  <img src="assets/media/rahkar-banner.svg" alt="RAHKAR — مدیریت هوشمند زندگی" width="100%">
  <h1>راهکار | RAHKAR</h1>
  <p><strong>Smart Life Management System</strong></p>
  <p>یک فضای کاری شخصی برای مدیریت کارها، پروژه‌ها، هدف‌ها، عادت‌ها، زمان و امور روزمره؛ با رابط فارسی و ذخیره‌سازی محلی.</p>
  <p>
    <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-2878ff?style=for-the-badge">
    <img alt="Persian RTL" src="https://img.shields.io/badge/interface-Persian%20%7C%20RTL-1765e8?style=for-the-badge">
    <img alt="Vanilla JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-f0c44f?style=for-the-badge&logo=javascript&logoColor=111827">
    <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-149b75?style=for-the-badge">
    <a href="https://github.com/TahaDev24/RAHKAR/actions/workflows/quality.yml"><img alt="Quality checks" src="https://github.com/TahaDev24/RAHKAR/actions/workflows/quality.yml/badge.svg"></a>
  </p>
  <p>
    <a href="#شروع-سریع">شروع سریع</a> ·
    <a href="#قابلیت‌ها">قابلیت‌ها</a> ·
    <a href="docs/ARCHITECTURE.md">معماری</a> ·
    <a href="docs/DATA-AND-PRIVACY.md">داده و حریم خصوصی</a>
  </p>
</div>

---

## معرفی

**RAHKAR** یک برنامه‌ی تحت وب فارسی برای جمع‌وجور کردن بخش‌های مختلف زندگی در یک محیط واحد است. برنامه با HTML، CSS و JavaScript خالص ساخته شده و برای اجرا به فریم‌ورک، نصب پکیج یا سرور بک‌اند نیاز ندارد.

رابط کاربری راست‌به‌چپ است، روی صفحه‌های کوچک و بزرگ واکنش‌گراست و از پوسته‌ی روشن و تاریک پشتیبانی می‌کند. اطلاعات در فضای ذخیره‌سازی مرورگر نگهداری می‌شوند؛ بنابراین هر مرورگر و دستگاه، فضای داده‌ی محلی خودش را دارد.

## قابلیت‌ها

| بخش | امکانات |
|---|---|
| داشبورد | نمای کلی وظایف، روند انجام کارها، کارهای پیشِ رو و عادت‌های روز |
| وظایف | عنوان، توضیحات، اولویت، مهلت، دسته‌بندی، پروژه، وضعیت و بایگانی |
| پروژه‌ها | تعریف پروژه، اتصال وظایف، مشاهده‌ی جزئیات و ثبت زمان |
| تقویم شمسی | نمای ماهانه و بازه‌های زمانی، انتخاب روز و نمایش رویدادها و مهلت‌ها |
| هدف‌ها و عادت‌ها | ثبت هدف، مقدار پیشرفت، تاریخچه و پیگیری روزانه‌ی عادت‌ها |
| یادداشت‌ها | ساخت، جست‌وجو، ویرایش و حذف یادداشت |
| امور مالی | ثبت درآمد و هزینه و مدیریت فهرست خرید |
| ابزارها | پومودورو، کرنومتر، تایمر معکوس، ماتریس آیزنهاور و چک‌لیست |
| گزارش‌ها | خلاصه‌ی وضعیت و نمودار فعالیت هفتگی |
| پشتیبان‌گیری | خروجی JSON و بازیابی داده از فایل پشتیبان |

## شروع سریع

مخزن را دریافت کن و فایل `index.html` را در یک مرورگر مدرن باز کن. برای سازگاری بهتر با قابلیت‌های ذخیره‌سازی، اجرای برنامه از طریق یک وب‌سرور محلی پیشنهاد می‌شود.

```bash
python -m http.server 8000
```

سپس آدرس `http://localhost:8000` را باز کن. هیچ دستور نصب یا مرحله‌ی build وجود ندارد.

## ساختار پروژه

```text
RAHKAR/
├── index.html
├── assets/
│   ├── css/rahkar.css
│   ├── js/
│   │   ├── core.js
│   │   ├── views.js
│   │   ├── dialogs.js
│   │   └── controllers.js
│   └── media/rahkar-banner.svg
├── docs/
├── scripts/
├── tests/
├── .github/workflows/
├── CHANGELOG.md
├── CONTRIBUTING.md
└── README.md
```

## ذخیره‌سازی و پشتیبان‌گیری

راهکار ابتدا از **IndexedDB** استفاده می‌کند و برای شرایطی که در دسترس نباشد، مسیر جایگزین **localStorage** را دارد. داده‌ها به حساب کاربری یا فضای ابری ارسال نمی‌شوند و همگام‌سازی بین دستگاه‌ها وجود ندارد.

از بخش تنظیمات، مرتب فایل پشتیبان JSON بگیر و آن را در جای امنی نگه دار. بازیابی، داده‌های فعلی را با داده‌های فایل انتخابی جایگزین می‌کند؛ پیش از بازیابی از وضعیت فعلی خروجی بگیر.

جزئیات در [راهنمای داده و حریم خصوصی](docs/DATA-AND-PRIVACY.md) آمده است.

## فناوری‌ها

HTML5 · CSS · JavaScript خالص · IndexedDB · localStorage · Canvas 2D

## بررسی کیفیت

```bash
node scripts/validate-project.mjs
```

این بررسی ایستا است و جای تست کامل تعاملی در مرورگر را نمی‌گیرد. راهنمای بیشتر: [راهنمای تست](docs/TESTING.md).

## مستندات

- [قابلیت‌ها و گردش کار](docs/FEATURES.md)
- [معماری و ساختار کد](docs/ARCHITECTURE.md)
- [ذخیره‌سازی، پشتیبان‌گیری و حریم خصوصی](docs/DATA-AND-PRIVACY.md)
- [راهنمای تست](docs/TESTING.md)
- [راهنمای مشارکت](CONTRIBUTING.md)
- [تاریخچه تغییرات](CHANGELOG.md)

## وضعیت و مالکیت

- نام محصول: **RAHKAR / راهکار**
- نسخه‌ی درج‌شده در برنامه: **1.0.0**
- توسعه‌دهنده: **Taha Hesaraki (طاها حصارکی)**

در حال حاضر فایل مجوز نرم‌افزاری (LICENSE) به مخزن اضافه نشده است؛ بنابراین این مخزن هنوز مجوز مشخصی برای استفاده، بازنشر یا تغییر کد اعلام نمی‌کند.
