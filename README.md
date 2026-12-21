<div align="center">

<img src="assets/icon.png" alt="Hawiyya icon" width="96" height="96" />

# هويّة · Hawiyya

**مُحلّل الرقم القومي المصري — محلي 100% داخل متصفحك**
**Egyptian National ID Analyzer — 100% local, in your browser**

[![License: MIT OR Apache-2.0](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue.svg)](#license)
[![100% local](https://img.shields.io/badge/privacy-100%25%20local-brightgreen.svg)](#privacy)
[![Single file](https://img.shields.io/badge/dependencies-zero-orange.svg)](#how-it-works)

### [▶ جرّبه الآن · Try it live](https://el3ssal.github.io/hawiyya/)

<img src="assets/screenshot.png" alt="Hawiyya analyzer screenshot" width="860" />

</div>

---

## العربية

«هويّة» أداة تحليل فوري للرقم القومي المصري المكوّن من 14 رقمًا، تعمل بالكامل داخل متصفحك. لا يُرسَل رقمك إلى أي خادم ولا يُخزَّن في أي مكان — حتى الخطوط مضمّنة داخل الملف، فالصفحة لا تطلب أي شيء من الإنترنت وتعمل دون اتصال.

### المميزات

- **المحلّل:** تشريح الـ14 خانة خانةً خانة (القرن، تاريخ الميلاد، المحافظة، التسلسل، النوع، رقم التحقق)، تاريخ الميلاد بالميلادي والهجري، العمر الدقيق بالسنوات والشهور والأيام، العدّ التنازلي لعيد الميلاد القادم، وإثبات رياضي كامل لرقم التحقق.
- **المقارنة:** قارن رقمين واعرف الفرق الدقيق بينهما بالأيام والسنوات والشهور، مع جدول مقارنة تفصيلي.
- **بطاقة PNG:** صمّم بطاقة ملخص أنيقة (فاتح/داكن، عريضة/مربعة) وحمّلها أو انسخها، مع خيار إخفاء آخر 5 أرقام.
- **الدليل:** أكواد المحافظات الـ27 + كود 88 (خارج مصر) مع بحث وتصفية بالإقليم، تصحيح الشائعات الشائعة، وشرح مخطط البطاقة ورقمها التسلسلي.
- **ثنائي اللغة:** العربية افتراضيًا مع اتجاه RTL كامل، وزر تبديل للإنجليزية باتجاه LTR كامل — بما في ذلك بطاقة الـPNG.
- **ثيم فاتح افتراضيًا** وثيم داكن OLED اختياري.
- تحويل تلقائي للأرقام العربية (٠-٩)، وزر لصق من الحافظة، وأمثلة تجريبية وهمية بالكامل لا تخص أي شخص.

### الخصوصية

- صفر طلبات شبكة: لا خوادم، لا تحليلات، لا خطوط خارجية — كل شيء داخل ملف واحد.
- سجل البحث **اختياري ومقفل افتراضيًا**؛ عند تفعيله يُحفظ آخر 10 أرقام داخل متصفحك فقط ويمكن مسحها في أي وقت، وتظهر مقنّعة بالكامل.
- تنبيه صادق: هذا التحقق **تركيبي ورياضي فقط** ولا يثبت أن الرقم مسجل فعلًا في السجل المدني. كما أن معالجة حالة باقي القسمة 0/1 في رقم التحقق غير موثقة رسميًا، والأداة توضح ذلك.

---

## English

**Hawiyya** is an instant analyzer for the 14-digit Egyptian national ID that runs entirely in your browser. Your ID is never sent to or stored on any server — even the fonts are embedded in the file, so the page makes zero network requests and works offline once loaded, or from a saved copy of the single file.

### Features

- **Analyzer:** a digit-by-digit anatomy of all 14 digits (century, birth date, governorate, serial, gender, check digit), Gregorian + Hijri birth dates, exact age in years/months/days, next-birthday countdown, and a full mathematical proof of the check digit.
- **Compare:** compare two IDs with the exact gap in days, years and months, plus a detailed comparison table.
- **PNG card studio:** design an elegant summary card (light/dark, wide/square), download or copy it, with an option to hide the last 5 digits.
- **Guide:** all 27 governorate codes + code 88 (outside Egypt) with search and region filters, common myths corrected, and the card diagram / serial number explained.
- **Bilingual:** Arabic by default with full RTL, one tap to English with full LTR — including the PNG card.
- **Light theme by default**, optional dark OLED theme.
- Automatic Arabic-numeral (٠-٩) conversion, paste-from-clipboard, and fully fictional demo IDs that belong to no one.

### Privacy

- Zero network requests: no servers, no analytics, no external fonts — everything lives in one file.
- Search history is **opt-in and off by default**; when enabled it keeps the last 10 IDs only in your browser, fully masked, erasable anytime.
- Honest limit: this check is **structural and mathematical only** — it does not prove an ID is actually registered with the Civil Registry. The check-digit remainder 0/1 edge case is not publicly documented, and the tool says so.

## How it works

The whole app is one self-contained file: [`docs/index.html`](docs/index.html) — vanilla HTML/CSS/JS, no build step, no dependencies, embedded IBM Plex Sans Arabic + JetBrains Mono fonts (OFL). Open it in any browser, or serve the `docs/` folder with GitHub Pages (as this repo does).

The check digit uses weights `[2, 7, 6, 5, 4, 3, 2, 7, 6, 5, 4, 3, 2]` over the first 13 digits; the expected digit is `11 - (sum mod 11)`, minus 10 when that exceeds 9.

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Please never include a real national ID in an issue, screenshot, or test case; use the fictional demo numbers.

## License

Licensed under either of [MIT](LICENSE-MIT) or [Apache License 2.0](LICENSE-APACHE), at your option. Fonts are under the SIL Open Font License 1.1; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

<div align="center">

Made by [Ahmed Elassal](https://github.com/el3ssal) · صُنع بواسطة أحمد العسال

</div>
