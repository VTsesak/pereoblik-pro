<div align="center">

<img src="build/icon.png" alt="Pereoblik PRO Logo" width="112" height="112" />

# Pereoblik PRO (Переоблік PRO)

**Free offline Windows desktop app for fast barcode inventory, stocktaking, Excel/CSV/Word import & analytics. (UA / EN)**

**Безкоштовний офлайн-застосунок для Windows: швидка інвентаризація штрих-кодів, переоблік, імпорт Excel/CSV/Word та аналітика. (UA / EN)**

<p>
  <img src="https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows 10/11" />
  <img src="https://img.shields.io/badge/Mode-100%25%20Offline-10B981?style=for-the-badge" alt="100% Offline" />
  <img src="https://img.shields.io/badge/Price-Free-2563EB?style=for-the-badge" alt="Free" />
  <img src="https://img.shields.io/badge/Release-v1.0.0-6366F1?style=for-the-badge" alt="v1.0.0" />
  <img src="https://img.shields.io/badge/Language-UA%20%7C%20EN-F59E0B?style=for-the-badge" alt="UA / EN" />
</p>

<p>
  <a href="https://github.com/VTsesak/pereoblik-pro/releases/latest/download/Pereoblik-PRO-Setup-1.0.0.exe">
    <img src="https://img.shields.io/badge/⬇️%20Download%20Pereoblik%20PRO%20v1.0.0%20(.exe)-2563EB?style=for-the-badge" alt="Download Pereoblik PRO Setup" />
  </a>
</p>

**[English](#english) | [Українська](#українська)**

</div>

---

## English

**Pereoblik PRO** is a fast, modern, 100% offline desktop application for Windows designed for effortless barcode stocktaking and inventory management. Built with Electron, it stores all your data and automatic daily backups locally — no internet, no cloud subscriptions, no registration required.

### Who It's For

- Retail stores & boutiques
- Warehouses & fulfillment centers
- Pharmacies & health/supplement shops
- E-commerce & online stores
- Businesses handling storefront stock and daily shipments

### Key Features & Workflow

- **Fast Barcode Scanning (`1 beep = +1 pc`)**: Connect any USB/Bluetooth barcode scanner. Includes a dedicated **fullscreen “blind scanning” mode (`F2`)** with distinct Web Audio API sound cues for `+1 scan`, `matched`, `overstock`, and `not found`.
- **Color-Coded Status Logic**:
  - **Shortage (`−`)** — Red row until expected quantity is reached
  - **Matched (`0`)** — Green row, automatically sinks to the bottom of the list
  - **Overstock (`+`)** — Purple row when scanned quantity exceeds expected stock
- **Reservations & Shipments Tracking**: Separate `+Reserve` (`Бронь`) counter for items set aside for shipping (e.g., Nova Poshta / courier dispatches).
- **Smart Multi-Format Import & Column Mapper**: Import `.xlsx`, `.xls`, `.csv`, `.tsv`, `.txt`, and `.docx` files from any CRM/ERP (1C, BAS, Torgsoft, Poster, KeepinCRM, KeyCRM, SalesDrive, Rozetka, Prom, Shopify, etc.) with automatic column detection, manual mapping, and reusable saved templates.
- **No-Barcode Search**: Instantly search items by name, price, SKU/article, or barcode.
- **4 Focused Workspaces**:
  - **Stocktake** — active scanning workspace with live progress bar and quick filters
  - **Analytics** — aggregated scan totals per product across sessions with Excel export
  - **Archive & Pause** — pause stocktakes mid-way, resume later, or archive completed runs
  - **Settings (Admin)** — `🇺🇦 UA | 🇬🇧 EN` language switcher, Light/Dark/System theme, sound volume, CRM mapping templates, local database info, manual & automatic backups, JSON export/import
- **100% Offline & Safe Local Storage**: Atomic writes and automatic daily backups saved locally on your PC at:
  `%APPDATA%\PereoblikPro\`
- **Bilingual UI (UA / EN)**: Switch between Ukrainian and English anytime in **Settings** or from the compact header button. Your language choice is persisted automatically.

### Installation

1. Download **`Pereoblik-PRO-Setup-1.0.0.exe`** from the **[Latest GitHub Release](https://github.com/VTsesak/pereoblik-pro/releases/latest)**.
2. Run the installer and follow the setup wizard (you can choose the installation folder and create a Desktop shortcut).
3. Launch **Pereoblik PRO** from your Desktop or Start Menu.
4. *(Optional)* Switch the interface language to **English (EN)** in **Settings** or via the top-right **UA / EN** button.

> **Note about Windows SmartScreen:**  
> Because **Pereoblik PRO** is a free, independent app without a paid code-signing certificate, Windows may show a SmartScreen notice (*"Windows protected your PC"*). To continue, click **"More info"** → **"Run anyway"**.

---

## Українська

**Переоблік PRO** — швидкий, сучасний та повністю офлайновий настільний застосунок для Windows, створений для зручної інвентаризації й переобліку товарів за штрих-кодами. Усі дані, налаштування та щоденні бекапи зберігаються локально на вашому комп’ютері — без інтернету, підписок і реєстрацій.

### Кому підходить

- Роздрібні магазини та бутіки
- Склади та фулфілмент-центри
- Аптеки та магазини товарів для здоров’я
- Інтернет-магазини
- Заклади, які працюють із вітриною та щоденними відправками

### Основні можливості та принципи роботи

- **Швидке сканування штрих-кодом (`1 пік = +1 шт.`)**: працює з будь-яким USB/Bluetooth сканером. Передбачено повноекранний режим **«сліпого сканування» (`F2`)** зі звуковими підказками (Web Audio API) для звичайного піку, збігу, пересорту й невідомого коду.
- **Колірна логіка статусів**:
  - **Недостача (`−`)** — червоний рядок із мінусом, поки товар не пропікано
  - **Зійшлося (`0`)** — зелений рядок, автоматично опускається вниз списку
  - **Пересорт (`+`)** — фіолетовий рядок, якщо відскановано більше, ніж по базі
- **Облік бронювань / відправок (Нова Пошта)**: окрема кнопка `+Бронь` для товарів, відкладених на відправку чи доставку.
- **Розумний імпорт файлів**: підтримка `.xlsx`, `.xls`, `.csv`, `.tsv`, `.txt`, `.docx` із автоматичним та ручним співставленням колонок (**Column Mapper**) під будь-які CRM/облікові системи (1С, BAS, Торгсофт, Poster, KeepinCRM, KeyCRM, SalesDrive, Rozetka, Prom, Shopify тощо) та збереженням власних шаблонів.
- **Пошук товарів без штрих-коду**: миттєвий пошук за назвою, ціною або артикулом.
- **Зручні вкладки**:
  - **Переоблік** — робочий стіл сканування з живим прогрес-баром та фільтрами
  - **Статистика** — зведена аналітика піків по товарах з експортом в Excel
  - **Архів і Пауза** — можливість поставити переоблік на паузу, продовжити пізніше або перенести в архів
  - **Налаштування (Адмін)** — перемикач мови `🇺🇦 UA | 🇬🇧 EN`, тема (Світла / Темна / Системна), гучність звуків, шаблони CRM, керування локальною базою та бекапами (`.json`)
- **Повна офлайн-робота та автозбереження**: атомарний запис і щоденні автоматичні резервні копії зберігаються локально на комп’ютері в папці:
  `%APPDATA%\PereoblikPro\`
- **Двомовний інтерфейс (UA / EN)**: перемикайтеся між українською та англійською у розділі **«Налаштування»** або компактною кнопкою в правому верхньому кутку. Обрана мова зберігається автоматично.

### Покрокова інструкція встановлення

1. Завантажте інсталятор **`Pereoblik-PRO-Setup-1.0.0.exe`** зі сторінки **[останнього релізу на GitHub](https://github.com/VTsesak/pereoblik-pro/releases/latest)**.
2. Запустіть файл інсталятора та пройдіть короткі кроки майстра встановлення (можна обрати папку та створити ярлик на робочому столі).
3. Відкрийте **Переоблік PRO** з ярлика або меню «Пуск».
4. За потреби завантажте свій прайс/залишки або натисніть **«Завантажити тестовий приклад»** для швидкого знайомства.

> **Примітка про Windows SmartScreen:**  
> Оскільки це безкоштовна незалежна програма без платного сертифіката підпису коду, Windows може показати попередження SmartScreen (*«Windows захистила ваш ПК»*). Щоб встановити програму, натисніть **«Детальніше»** → **«Все одно виконати»**.

---

<div align="center">
  <a href="https://github.com/VTsesak/pereoblik-pro/releases/latest"><strong>⬇️ Завантажити останній реліз / Download Latest Release (v1.0.0)</strong></a>
</div>
