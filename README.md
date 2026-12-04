# World Explorer | Country Discovery & Exploration App

A fully responsive, interactive country exploration application built with Vanilla JavaScript, Tailwind CSS v4, and Vite. Powered by the REST Countries API, the application allows users to discover countries, search and filter through them, and explore detailed information about each country through an interactive detail panel. Features include API data fetching with pagination, Local Storage caching, dynamic country cards, continent filtering, a custom country details popup, dark mode, and smooth scroll navigation.

<p dir="rtl" align="right">
یک اپلیکیشن تعاملی و کاملاً واکنش‌گرا برای جستجو و کاوش کشورهای جهان؛ ساخته‌شده با JavaScript (Vanilla)، Tailwind CSS نسخه ۴ و Vite. این پروژه با استفاده از REST Countries API امکان مشاهده، جستجو و فیلتر کردن کشورها و بررسی اطلاعات کامل هر کشور را از طریق یک پنل جزئیات تعاملی فراهم می‌کند. از قابلیت‌های این پروژه می‌توان به دریافت اطلاعات از API با قابلیت صفحه‌بندی، ذخیره‌سازی داده‌ها در Local Storage، ساخت پویا کارت‌های کشورها، فیلتر بر اساس قاره، پنل نمایش جزئیات کشور، حالت تاریک و اسکرول نرم اشاره کرد.
</p>

## Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Author](#author)

## Demo

[Live Demo](https://ali-mirzaei-dev.github.io/World-Explorer/)

## Features

- **REST Countries API Integration | اتصال به REST Countries API:**

  <p dir="rtl" align="right">
  دریافت اطلاعات کشورها از طریق REST Countries API با استفاده از Fetch API و Async/Await. اطلاعات تمام کشورها با استفاده از pagination و درخواست‌های متوالی دریافت می‌شوند تا محدودیت تعداد نتایج هر درخواست مدیریت شود.
  </p>

- **Local Storage Data Caching | ذخیره‌سازی داده‌ها در Local Storage:**

  <p dir="rtl" align="right">
  اطلاعات دریافت‌شده از API در Local Storage ذخیره می‌شوند تا در بازدیدهای بعدی نیازی به دریافت مجدد تمام اطلاعات نباشد. در صورت وجود داده‌های ذخیره‌شده، اطلاعات مستقیماً از حافظه مرورگر خوانده می‌شوند.
  </p>

- **Dynamic Country Cards | کارت‌های پویا برای کشورها:**

  <p dir="rtl" align="right">
  کارت‌های کشورها به‌صورت پویا با استفاده از JavaScript و DOM Manipulation ساخته می‌شوند. هر کارت اطلاعاتی مانند پرچم، نام کشور، پایتخت، جمعیت و قاره را نمایش می‌دهد.
  </p>

- **Country Search | جستجوی کشورها:**

  <p dir="rtl" align="right">
  امکان جستجوی کشورها بر اساس نام کشور، پایتخت یا قاره فراهم شده است. نتایج به‌صورت پویا و هم‌زمان با تایپ کاربر به‌روزرسانی می‌شوند و در صورت پیدا نشدن نتیجه، پیام مناسبی نمایش داده می‌شود.
  </p>

- **Continent Filtering | فیلتر بر اساس قاره:**

  <p dir="rtl" align="right">
  کاربران می‌توانند کشورها را بر اساس قاره‌های مختلف فیلتر کنند. این قابلیت با استفاده از متدهای آرایه‌ای JavaScript و مقایسه اطلاعات هر کشور پیاده‌سازی شده است.
  </p>

- **Featured Countries | کشورهای منتخب:**

  <p dir="rtl" align="right">
  نمایش مجموعه‌ای از کشورهای شناخته‌شده و منتخب در بخش اصلی صفحه. کشورها از میان اطلاعات دریافت‌شده شناسایی شده و کارت‌های مربوط به آن‌ها به‌صورت پویا رندر می‌شوند.
  </p>

- **Interactive Country Detail Panel | پنل تعاملی جزئیات کشور:**

  <p dir="rtl" align="right">
  با کلیک روی هر کارت، یک پنل جزئیات اختصاصی برای همان کشور باز می‌شود. این پنل اطلاعاتی مانند نام رسمی، پرچم، پایتخت، جمعیت، مساحت، قاره، منطقه، زیرمنطقه، زبان‌ها، واحدهای پولی، مناطق زمانی و سایر اطلاعات جغرافیایی را نمایش می‌دهد. پنل با دکمه بستن و کلیک روی فضای خارج از آن قابل بسته شدن است.
  </p>

- **Border Countries | کشورهای هم‌مرز:**

  <p dir="rtl" align="right">
  نمایش کشورهای هم‌مرز هر کشور به‌صورت دکمه‌های پویا. تعداد دکمه‌ها بر اساس تعداد مرزهای ثبت‌شده در اطلاعات API تعیین می‌شود و برای کشورهایی که مرز زمینی ندارند نیز مقدار مناسبی در نظر گرفته شده است.
  </p>

- **Dark Mode | حالت تاریک:**

  <p dir="rtl" align="right">
  طراحی سازگار با حالت روشن و تاریک با استفاده از کلاس‌های dark در Tailwind CSS. رنگ پس‌زمینه، متن‌ها و کارت‌ها متناسب با حالت انتخاب‌شده تغییر می‌کنند.
  </p>

- **Go to Top Button | دکمه بازگشت به بالای صفحه:**

  <p dir="rtl" align="right">
  دکمه بازگشت به بالای صفحه پس از عبور از فاصله مشخصی از بالای صفحه نمایش داده می‌شود. با کلیک روی آن، کاربر با استفاده از scroll-behavior و اسکرول نرم به ابتدای صفحه بازمی‌گردد.
  </p>

- **Fully Responsive | کاملاً واکنش‌گرا:**

  <p dir="rtl" align="right">
  طراحی واکنش‌گرا با استفاده از سیستم breakpointهای Tailwind CSS برای نمایش مناسب در موبایل، تبلت و دسکتاپ. چیدمان کارت‌ها، پنل جزئیات و سایر بخش‌های رابط کاربری با اندازه صفحه سازگار می‌شوند.
  </p>

- **Dynamic Footer | فوتر اختصاصی:**

  <p dir="rtl" align="right">
  فوتر اختصاصی شامل تصویر پروفایل توسعه‌دهنده، عنوان شغلی، ابزارهای استفاده‌شده در پروژه و لینک‌های ارتباطی GitHub، LinkedIn، Instagram و Gmail.
  </p>

## Screenshots

<p align="center">
    <img src="assets/Images/Main.png" alt="World Explorer Main Page" width="65%">
</p>

<p align="center">
    <b>Main Page</b>
</p>

<p align="center">
    <img src="assets/Images/Detail.png" alt="Country Detail Panel" width="65%">
</p>

<p align="center">
    <b>Country Detail Panel</b>
</p>

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic markup and DOM structure |
| Tailwind CSS v4 | Utility-first styling, responsive layouts, dark mode |
| JavaScript (Vanilla) | API integration, DOM manipulation, search, filtering, dynamic rendering |
| REST Countries API | Country information and geographical data |
| Vite | Development server and production build |
| Local Storage | Client-side country data caching |

## Project Structure

```text
World-Explorer/
│
├── assets/
│   ├── Images/
│   │
│   ├── JavaScript/
│   │   └── main.js
│   │
│   └── StyleSheet/
│       ├── master.css
│       └── output.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── .env
```

## Author

**Ali Mirzaei** – Frontend Developer

- [GitHub](https://github.com/ali-mirzaei-dev)
- [LinkedIn](https://www.linkedin.com/in/ali-mirzaei-dev/)
- [Instagram](https://instagram.com/ali.mirzaei.dev)
- [ali.mirzaei.kt@gmail.com](mailto:ali.mirzaei.kt@gmail.com)
