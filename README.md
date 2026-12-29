# Переоблік PRO / Pereoblik PRO — v1.3.5

![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-0078D6?style=flat-square&logo=windows)
![Version](https://img.shields.io/badge/Version-1.3.5-4F46E5?style=flat-square)
![Offline](https://img.shields.io/badge/Mode-100%25%20Offline-10B981?style=flat-square)
![Updates](https://img.shields.io/badge/Auto--Update-GitHub%20Releases-181717?style=flat-square&logo=github)

> 🇺🇦 **[Українська версія](#-українська-версія)** | 🇬🇧 **[English version](#-english-version)**

---

## 🇺🇦 Українська версія

**Переоблік PRO v1.2.0** — повноцінний локальний бізнес-застосунок для швидкої офлайн-інвентаризації на складі, у магазині чи аптеці.

### Що нового у v1.3.5
- **🗂️ Власний «Каталог товарів» (плитковий редизайн + міні-POS):**
  - 4 верхні картки статистики (`Усього товарів`, `В наявності`, `Закінчуються`, `Продано сьогодні`);
  - горизонтальні чіпи папок/категорій, перемикач вигляду **`Плитки` | `Список`**, фото, ціна, штрих-код і статус залишку;
  - кнопка **`−1 Продано`** (списує залишок, записує в `salesHistory`, має кнопку **`↩ Скасувати`**), швидкий прихід **`+`** та **експорт/імпорт Excel/CSV**;
  - окрема підвкладка **`Статистика продажів`** (`По днях` / `По місяцях` + експорт в Excel).
- **🚀 3 режими запуску переобліку з Каталогу:** `Весь каталог`, `Вибрані папки / позиції` та **`Вічне сканування`** (із кнопкою **`Зупинити / Вийти`** та автододаванням нових товарів у Каталог і переоблік).
- **🔎 Єдиний розумний рядок «Сканер + Пошук» (Omnibox):** шрифт `Inter`, кнопка `F2` зліва, `*N` (`F4`), `+ Товар`, живі підказки та чиста смуга **останніх 5 піків + `Ctrl+Z`** без перекриття.
- **🎨 Унікальні inline SVG-іконки (Apple / Linear стиль):** повна заміна системних емодзі, виправлена глобальна контрастність світлої/темної теми (`darkMode: 'class'`).
- **🟠 Фікс відновлених товарів (`wasRestored: true`):** без перекреслення, бурштиново-помаранчевий акцент, бейдж **`Відновлено`** та облік як активного товару у звітах/Excel.
- **🔵 Окремий колір `Новий товар`** (`cyan`) у таблиці й звітах.
- **✏️ Редагування закритих переобліків Адміністратором** (по паролю) із необов’язковими коментарями (`closingComment`) та **незмінною історією змін (`editHistory`)**.
- **♾️ Бекапи «Назавжди»:** усі автоматичні бекапи завжди зберігаються назавжди; бейджі `Автоматичний`/`Вручну` та `Назавжди`/`До ДД.ММ.РРРР`.
- **🧹 Розвантажена навігація:** 4 вкладки (`Переоблік`, `Каталог`, `Статистика` з вбудованим `Архів і Пауза`, `Налаштування` з чіткими картками, статусом локальної бази й `Довідником`).
- **🔄 Безпечна зміна користувача в `Налаштуваннях`:** авто-збереження, скидання прав, обов’язковий вхід і повне оновлення інтерфейсу.
- **🛡️ Міграція БД `schemaVersion: 8`** — 100% збереження даних при будь-яких оновленнях.

### Що нового у v1.2.0
- **🏪 Профіль бізнесу при першому запуску:** назва магазину/складу та логотип автоматично додаються у підсумкові звіти, **Друк / PDF**, експорт **Excel** та друковані етикетки штрих-кодів.
- **👥 Користувачі, ролі та обов’язковий екран входу:**
  - `Адміністратор` (повний доступ, закриття/розблокування ревізій, Audit Log, налаштування безпеки) та `Працівник` (сканування, пауза, збереження на перевірку);
  - паролі зберігаються виключно як **SHA-256 хеш із сіллю**;
  - обов’язковий вхід при кожному запуску (прямий пароль для 1 користувача або вибір профілю для 2+).
- **🔑 Офлайн-відновлення пароля (Recovery Key):** унікальний код `PRO-XXXX-XXXX-XXXX` із можливістю копіювання, збереження у `.txt`, скидання пароля без втрати даних та перегенерації в Налаштуваннях.
- **🔐 Захищене закриття ревізії + Фінансовий звіт «Власника»:**
  - **Працівник** бачить лише **`💾 Зберегти`**, **Адміністратор** — **`💾 Зберегти`** і **`🔒 Остаточно закрити переоблік`** (по паролю);
  - типи зберігання: **`⏳ Тимчасовий (14 днів)`** або **`🔒 Постійний (Ревізійний, 10–15+ років)`** (захищений від видалення);
  - фінансовий підсумок (недостача, пересорт, чистий результат), **індикатор чесності** (% сканер / ручний ввід), **Друк / PDF**, експорт **Excel** та **Тільки розбіжностей**;
  - режим «Тільки читання» для закритих архівів.
- **🚫 Зняті з обліку товари (`isDiscontinued`):** виключаються з прогрес-бару й активної недостачі; при скануванні з’являється попередження з кнопкою **`✅ Поновити (+1 шт.)`**.
- **👁 Сліпий переоблік (Анти-підглядання):** приховує колонки *«По базі»* та *«Різниця»* для Працівника.
- **📋 Журнал дій (Audit Log):** фіксує всі сканування, ручні зміни, `Ctrl+Z`, зміни статусу «Знятий», закриття й розблокування (видно лише Адміну у звіті).
- **⚡ Швидкість на складі:** множник коробочного сканування (**`*N` / `F4`**), стрічка **«Останні 5 піків» + `Ctrl+Z`**, а також **`⚠️ Топ проблемних товарів`** у Статистиці.
- **📖 Вбудована інструкція «від А до Я» (UA/EN):** живий пошук і швидкий зміст по всіх функціях.
- **✨ Дизайн і комфорт:** кастомний заголовок у стилі **macOS (світлофор)**, мінімалістична іконка 2026, компактна панель імпорту з кнопкою **`ℹ️`**, м’які звуки **Apple/iOS** (`sine`/`triangle`), **Light / Dark / System** теми.
- **🛡️ Гарантована безпека даних при оновленнях:**
  - усі дані зберігаються виключно в `%APPDATA%\PereoblikPro\`;
  - атомарний запис (`.tmp` → `fs.renameSync`) + **Crash Recovery**;
  - версіонування бази (`schemaVersion: 4`) та м’яка авто-міграція без втрат;
  - автоматичний **перед-оновлювальний бекап** `pre_update_v{OLD}_to_v{NEW}.json` + підтримка **другої папки бекапів** (Google Drive, OneDrive, флешка).

### Основні можливості
- **100% офлайн-робота** (локальні `tailwindcss.js`, `xlsx.full.min.js`, `jszip.min.js`, шрифти `Inter`).
- **Універсальний імпорт:** `.xlsx`, `.xls`, `.csv`, `.tsv`, `.txt`, Word `.docx` + візуальний **Column Mapper** і шаблони CRM.
- **Офлайн-друк етикеток** (`Code 128B`) для 58×40, 50×30 мм та А4.
- **Двомовний інтерфейс:** миттєве перемикання **`UA / EN`**.
- **Автооновлення** через GitHub Releases (`electron-updater`).

### Гарячі клавіші
| Клавіша | Дія |
|---|---|
| `F2` | Повноекранний режим сканера |
| `F4` / `*N` | Множник кількості для ящиків (напр. `*20`) |
| `Ctrl + Z` | Скасувати останній пік |
| `Ctrl + S` | Зберегти поточний переоблік на паузу |
| `Ctrl + E` | Експортувати список в Excel |
| `F11` | Повноекранний режим вікна |
| `Esc` | Закрити активне вікно / сканер |

---

## 🇬🇧 English Version

**Pereoblik PRO v1.2.0** is a full-featured local Windows desktop application for fast, secure, 100% offline warehouse and retail stocktaking.

### What's New in v1.3.5
- **🗂️ Built-in Product Catalog (Tile Grid Redesign + Mini-POS):** 4 top stat cards, folder chips, **Tiles | List** toggle, **−1 Sold** button with `salesHistory` & Undo, restock `+`, Excel/CSV export/import, and **Sales Analytics** (`By day` / `By month`).
- **🚀 3 Catalog Stocktake Modes:** `Entire catalog`, `Selected folders / items`, and **`Eternal Scanning`** (with **Stop / Exit** button).
- **🔎 Unified Smart Omnibox (Scanner + Search):** Inter font, `F2` button, `*N` (`F4`), `+ Item`, live dropdown, and clean **Last 5 scans + `Ctrl+Z`** strip.
- **🎨 Bespoke Duotone SVG Icons:** replaces all system emojis offline + fixed global `darkMode: 'class'` contrast.
- **🟠 Restored Item Fix (`wasRestored`) & 🔵 New Item Color (`isNewItem`)** in table, reports, and Excel.
- **✏️ Admin Editing of Closed Stocktakes** with closing comments and immutable **`editHistory`**.
- **♾️ Forever Backups:** automatic backups are always retained permanently with clear type/retention badges.
- **🧹 Cleaner Navigation:** 4 main tabs (`Archive & Pause` moved inside `Analytics`; `Guide` & `Offline PC DB` status moved inside `Settings` with high-contrast cards).
- **🔄 Safe User Switching in Settings:** auto-saves, resets privileges, prompts sign-in, and reloads all views.
- **🛡️ Safe DB Migration (`schemaVersion: 8`).**

### What's New in v1.2.0
- **🏪 Business Profile Onboarding:** store name and optional logo automatically appear in final reports, **Print / PDF**, **Excel** exports, and printed barcode labels.
- **👥 Users, Roles & Mandatory Sign-in:**
  - `Administrator` (full access, lock/unlock revisions, Audit Log, security settings) and `Staff` (scan, pause, save for review);
  - salted **SHA-256** password hashing;
  - mandatory sign-in screen on every launch (direct password prompt for 1 user, profile picker for 2+).
- **🔑 Offline Recovery Key (`PRO-XXXX-XXXX-XXXX`):** copy or save to `.txt`, reset Admin password offline with zero data loss, and regenerate anytime in Settings.
- **🔐 Protected Closing & Owner Financial Report:**
  - **Staff** sees only **`💾 Save`**, **Admin** sees both **`💾 Save`** and **`🔒 Lock & close stocktake`** (password-protected);
  - retention types: **`⏳ Temporary (14 days)`** or **`🔒 Permanent (Audit, 10–15+ years)`** (deletion-protected);
  - Owner Financial Summary (shortage, overstock, net result), **Honesty Indicator** (% scanner vs manual), **Print / PDF**, **Excel export**, and **Discrepancies-only export**;
  - Read-only archive mode for closed revisions.
- **🚫 Discontinued Items (`isDiscontinued`):** excluded from progress bar and active shortages; scanning triggers a warning prompt to **`✅ Restore (+1 pc)`**.
- **👁 Blind Stocktake (Anti-peek):** hides *Expected* and *Diff* columns for Staff.
- **📋 Audit Log:** tracks scanner vs manual edits, `Ctrl+Z` undos, discontinued toggles, close, and unlock events (Admin-only).
- **⚡ Warehouse Speed:** box multiplier (**`*N` / `F4`**), **Last 5 scans + `Ctrl+Z`**, and **`⚠️ Top problematic products`** in Analytics.
- **📖 Built-in A-to-Z User Guide (UA/EN):** searchable guide with quick table of contents.
- **✨ Modern Polish:** custom **macOS traffic-lights title bar**, minimalist 2026 squircle icon, compact upload bar with **`ℹ️`** format guide, soft **Apple/iOS-style sounds** (`sine`/`triangle`), and **Light / Dark / System** themes.
- **🛡️ Guaranteed Upgrade Safety:**
  - strict separation: all user data stays in `%APPDATA%\PereoblikPro\`;
  - atomic `.tmp` writes + **Crash Recovery**;
  - automatic **`schemaVersion: 4`** soft migration (never wipes legacy data);
  - automatic **pre-update backup** (`pre_update_v{OLD}_to_v{NEW}.json`) + optional **secondary backup folder** (Google Drive, OneDrive, USB drive).

### Installation & Updates
1. Download **`Pereoblik-PRO-Setup-1.3.5.exe`** from [GitHub Releases](https://github.com/VTsesak/pereoblik-pro/releases/latest).
2. Run the NSIS installer (choose installation directory; creates Desktop & Start Menu shortcuts).
3. Future updates are delivered automatically via `electron-updater` and GitHub Releases (`latest.yml` + `.blockmap`).

### Development
```bash
npm install
npm start       # Launch Electron dev preview
npm run build   # Build NSIS installer (.exe, .blockmap, latest.yml)
```
