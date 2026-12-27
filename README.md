<div align="center">

<img src="build/icon.png" alt="Pereoblik PRO Logo" width="112" height="112" />

# Pereoblik PRO (Переоблік PRO)

**Free offline Windows desktop app for fast barcode inventory, stocktaking, Excel/CSV/Word import & analytics. (UA / EN)**

**Безкоштовний офлайн-застосунок для Windows: швидка інвентаризація штрих-кодів, переоблік, імпорт Excel/CSV/Word та аналітика. (UA / EN)**

<p>
  <img src="https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows 10/11" />
  <img src="https://img.shields.io/badge/Mode-100%25%20Offline-10B981?style=for-the-badge" alt="100% Offline" />
  <img src="https://img.shields.io/badge/Price-Free-2563EB?style=for-the-badge" alt="Free" />
  <img src="https://img.shields.io/badge/Release-v1.1.0-6366F1?style=for-the-badge" alt="v1.1.0" />
  <img src="https://img.shields.io/badge/Language-UA%20%7C%20EN-F59E0B?style=for-the-badge" alt="UA / EN" />
</p>

<p>
  <a href="https://github.com/VTsesak/pereoblik-pro/releases/latest/download/Pereoblik-PRO-Setup-1.1.0.exe">
    <img src="https://img.shields.io/badge/⬇️%20Download%20Pereoblik%20PRO%20v1.1.0%20(.exe)-2563EB?style=for-the-badge" alt="Download Pereoblik PRO Setup" />
  </a>
</p>

**[English](#english) | [Українська](#українська)**

</div>

---

## English

**Pereoblik PRO** is a fast, modern, 100% offline desktop application for Windows designed for effortless barcode stocktaking and inventory management. Built with Electron, it stores all your data and automatic daily backups locally — no internet, no cloud subscriptions, no registration required.

### What's New in v1.1.0

- **Auto-updates via GitHub Releases (`electron-updater`)**: Check for new versions directly in **Settings → Software updates** or receive quiet notifications on launch.
- **Offline Barcode Label Printing (`🖨 Print label`)**: Open any product card to preview and print compact Code 128B vector labels (`58×40 mm`, `50×30 mm`, or regular printer) with name, price, SKU, and barcode.
- **Faster Hotkeys**: `F2` (blind scanner mode), `Ctrl+S` (save current stocktake to pause), `Ctrl+E` (quick Excel export).
- **Upgraded UA / EN Segmented Switcher with crisp SVG flags**: Always renders properly on Windows, instantly switches the entire interface, and saves your preference locally.
- **Full NSIS Windows Installer**: Classic wizard with install folder selection, Desktop shortcut, and Start Menu shortcut.

### Key Features & Workflow

- **Fast Barcode Scanning (`1 beep = +1 pc`)** with fullscreen **blind scanning mode (`F2`)** and Web Audio API cues.
- **Color-Coded Status Logic**: Shortage (`−`, red) → Matched (`0`, green, moves to bottom) → Overstock (`+`, purple).
- **Reservations & Shipments Tracking**: Separate `+Reserve` (`Бронь`) counter for courier orders (e.g., Nova Poshta).
- **Smart Multi-Format Import & Column Mapper**: `.xlsx`, `.xls`, `.csv`, `.tsv`, `.txt`, `.docx` with auto-detection, manual mapping, and saved CRM templates.
- **No-Barcode Search**: Search by name, price, SKU/article, or barcode.
- **100% Offline Local Storage**: Atomic writes and daily backups at `%APPDATA%\PereoblikPro\`.

### Installation

1. Download **`Pereoblik-PRO-Setup-1.1.0.exe`** from the **[Latest GitHub Release](https://github.com/VTsesak/pereoblik-pro/releases/latest)**.
2. Run the installer and follow the setup wizard (choose your folder and create Desktop / Start Menu shortcuts).
3. Launch **Pereoblik PRO** and switch between **UA** and **EN** anytime in the top header or **Settings**.

> **Note about Windows SmartScreen:**  
> Because **Pereoblik PRO** is a free, independent app without a paid code-signing certificate, Windows may show a SmartScreen notice (*"Windows protected your PC"*). Click **"More info"** → **"Run anyway"**.

---

## Українська

**Переоблік PRO** — швидкий, сучасний та повністю офлайновий настільний застосунок для Windows, створений для зручної інвентаризації й переобліку товарів за штрих-кодами. Усі дані, налаштування та щоденні бекапи зберігаються локально на вашому комп’ютері — без інтернету, підписок і реєстрацій.

### Що нового у v1.1.0

- **Автооновлення з GitHub Releases (`electron-updater`)**: кнопка **«Перевірити оновлення»** у розділі **«Налаштування»** та автоматична перевірка нових версій при запуску.
- **Офлайн-друк етикеток / штрих-кодів (`🖨 Друк етикетки`)**: прямо з повної картки товару можна сформувати й роздрукувати компактну етикетку (**58×40 мм**, **50×30 мм** або звичайний принтер) із назвою, ціною, артикулом та векторним SVG-штрих-кодом **Code 128B**.
- **Гарячі клавіші**: `F2` (повноекранне сліпе сканування), `Ctrl+S` (зберегти поточний стан на паузу), `Ctrl+E` (швидкий експорт в Excel).
- **Виправлений та оновлений перемикач мов `UA | EN` з чіткими SVG-прапорцями**: миттєве й повне перемикання всього інтерфейсу (шапка, вкладки, таблиці, модальні вікна, налаштування, тости).
- **Повноцінний NSIS-інсталятор Windows**: класичне встановлення з вибором папки, ярликом на робочому столі та у меню «Пуск».

### Основні можливості та принципи роботи

- **Швидке сканування штрих-кодом (`1 пік = +1 шт.`)** та повноекранний режим **«сліпого сканування» (`F2`)** зі звуковими підказками.
- **Колірна логіка статусів**: Недостача (`−`, червоний) → Зійшлося (`0`, зелений, опускається вниз) → Пересорт (`+`, фіолетовий).
- **Облік бронювань / відправок (Нова Пошта)**: окрема кнопка `+Бронь`.
- **Розумний імпорт файлів**: `.xlsx`, `.xls`, `.csv`, `.tsv`, `.txt`, `.docx` із ручним та автоматичним співставленням колонок (**Column Mapper**) під будь-які CRM.
- **Пошук товарів без штрих-коду**: за назвою, ціною або артикулом.
- **Повна офлайн-робота та автозбереження**: атомарний запис і щоденні бекапи у `%APPDATA%\PereoblikPro\`.

### Покрокова інструкція встановлення

1. Завантажте **`Pereoblik-PRO-Setup-1.1.0.exe`** зі сторінки **[останнього релізу на GitHub](https://github.com/VTsesak/pereoblik-pro/releases/latest)**.
2. Запустіть інсталятор і пройдіть майстер встановлення (вибір папки, ярлик на робочому столі та в меню «Пуск»).
3. Відкрийте **Переоблік PRO** та за потреби перемикайте мову **UA / EN** у шапці або в розділі **«Налаштування»**.

> **Примітка про Windows SmartScreen:**  
> Оскільки це безкоштовна незалежна програма без платного сертифіката підпису коду, Windows може показати попередження SmartScreen (*«Windows захистила ваш ПК»*). Натисніть **«Детальніше»** → **«Все одно виконати»**.

---

<div align="center">
  <a href="https://github.com/VTsesak/pereoblik-pro/releases/latest"><strong>⬇️ Завантажити останній реліз / Download Latest Release (v1.1.0)</strong></a>
</div>
