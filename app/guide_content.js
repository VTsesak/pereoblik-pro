// =========================================================================
// PEREOBLIK PRO v1.2.0 — ДВОМОВНА ІНСТРУКЦІЯ «ВІД А ДО Я» (UA / EN)
// =========================================================================

window.PEREOBLIK_GUIDE = {
    uk: {
        title: '📖 Інструкція користувача (від А до Я)',
        searchPh: 'Пошук по інструкції (напр. F4, бекап, знятий, пароль)...',
        noResults: 'За вашим запитом нічого не знайдено.',
        sections: [
            {
                id: 'start',
                icon: '🚀',
                title: '1. Швидкий старт і вхід',
                body: `
                    <ul>
                        <li><b>Перший запуск (Onboarding):</b> складається з 3 кроків — створення <b>Бізнес-профілю</b> (назва магазину та логотип для документів), <b>Адміністратора (Директора)</b> (+ за бажанням додаткових працівників) та збереження унікального <b>ключа відновлення</b>.</li>
                        <li><b>Обов’язковий вхід при кожному запуску:</b> програма не пускає всередину автоматично. Якщо є 1 користувач — одразу з’являється вікно пароля Адміна. Якщо 2+ користувачів — спочатку вибір профілю, потім пароль.</li>
                        <li><b>Ролі користувачів:</b>
                            <ul>
                                <li><b>Адміністратор</b> — повний доступ: закриття й розблокування ревізій, перегляд Audit Log, редагування архіву, керування користувачами, бізнесом, сліпим режимом та бекапами.</li>
                                <li><b>Працівник</b> — сканує товари, ставить на паузу, зберігає результат на перевірку, переглядає архів, але <b>не може</b> остаточно закрити переоблік, видалити архів або змінити налаштування безпеки.</li>
                            </ul>
                        </li>
                        <li><b>Відновлення пароля (Recovery Key):</b> усі паролі зберігаються як SHA-256 хеш із сіллю. Якщо забули пароль — натисніть <b>«🔑 Забули пароль?»</b> і введіть код <code>PRO-XXXX-XXXX-XXXX</code>. Усі переобліки залишаться недоторканими.</li>
                    </ul>`
            },
            {
                id: 'import',
                icon: '📥',
                title: '2. Імпорт файлів і Column Mapper',
                body: `
                    <ul>
                        <li><b>Підтримувані формати:</b> <code>.xlsx</code>, <code>.xls</code>, <code>.csv</code>, <code>.tsv</code>, <code>.txt</code> та Word <code>.docx</code> (таблиці читаються 100% офлайн).</li>
                        <li><b>Рекомендована структура таблиці:</b> <i>Назва товару*, Кількість по базі, Ціна, Штрих-код, ID/Артикул, Фото (URL), Опис</i>. Натисніть круглу кнопку <b>ℹ️</b> поруч із кнопкою завантаження для швидкої підказки.</li>
                        <li><b>Майстер співставлення колонок (Column Mapper):</b> після вибору файлу програма автоматично визначає ймовірне призначення кожного стовпця для популярних CRM (1С, BAS, Торгсофт, KeyCRM, KeepinCRM, Poster, SalesDrive, Prom, Rozetka, Shopify).</li>
                        <li><b>Власні шаблони CRM:</b> виправте призначення стовпців у прев’ю перших 8 рядків, введіть назву CRM та натисніть <b>«Зберегти шаблон»</b> — наступного разу він підставиться автоматично.</li>
                    </ul>`
            },
            {
                id: 'scanner',
                icon: '🔫',
                title: '3. Робота зі сканером',
                body: `
                    <ul>
                        <li><b>Звичайне сканування:</b> 1 пік штрих-коду = <b>+1 шт.</b> (автоматичне додавання при натисканні Enter сканером).</li>
                        <li><b>Множник для ящиків (<code>*N</code> / <code>F4</code>):</b> введіть <code>*20</code> та натисніть Enter (або натисніть <b>F4</b> → <code>20</code>). Наступний пік штрих-коду одразу додасть <b>+20 шт.</b> і скине множник назад на <code>×1</code>.</li>
                        <li><b>Сліпе повноекранне сканування (<code>F2</code>):</b> зручний темний режим із великим індикатором результату та підказками за назвою/ціною.</li>
                        <li><b>М’які звукові сигнали (Apple/iOS стиль):</b>
                            <ul>
                                <li><i>+1 пік</i> — теплий короткий інтервал (C5 → E5).</li>
                                <li><i>Зійшлося (0)</i> — чистий кристальний акорд-перелив.</li>
                                <li><i>Пересорт (+)</i> — м’яке подвійне попередження.</li>
                                <li><i>Не знайдено / Знятий товар</i> — спокійний низький подвійний тон.</li>
                            </ul>
                        </li>
                        <li><b>Останні 5 піків + <code>Ctrl+Z</code>:</b> над таблицею відображається стрічка останніх 5 сканувань із кнопкою <b>«↩ Скасувати останній пік»</b>.</li>
                        <li><b>Пошук без штрих-коду та повна картка:</b> використовуйте поле пошуку за назвою, ціною або артикулом; кнопка <b>«Повна картка»</b> показує фото та всі додаткові характеристики з файлу.</li>
                    </ul>`
            },
            {
                id: 'colors',
                icon: '🎨',
                title: '4. Кольорова логіка, бронь і зняті товари',
                body: `
                    <ul>
                        <li><b style="color:#e11d48">Червоний — Недостача (−):</b> фактична кількість менша за залишок по базі.</li>
                        <li><b style="color:#059669">Зелений — Зійшлося (0):</b> товар повністю зійшовся. За замовчуванням автоматично опускається вниз списку.</li>
                        <li><b style="color:#7e22ce">Фіолетовий — Пересорт (+):</b> знайдено більше одиниць, ніж вказано в базі.</li>
                        <li><b>📦 Бронь / Відправка:</b> якщо товар уже відкладено клієнту або передано на відправку, натисніть <b>«+Бронь»</b> — одиниця врахується в підсумковий факт.</li>
                        <li><b>🚫 Знятий з обліку:</b> поставте галочку <b>«Знятий»</b> біля товару. Він виключається з прогрес-бару й активної недостачі та переміщується у фільтр <b>«Зняті»</b>. При випадковому скануванні такого товару програма попередить і запропонує <b>«✅ Поновити (+1 шт.)»</b>.</li>
                    </ul>`
            },
            {
                id: 'security',
                icon: '🛡️',
                title: '5. Захист і контроль персоналу',
                body: `
                    <ul>
                        <li><b>👁 Сліпий переоблік (анти-підглядання):</b> вмикається Адміністратором у <i>Налаштуваннях</i>. Для Працівника повністю приховуються колонки <b>«По базі»</b> та <b>«Різниця»</b>, щоб він чесно рахував товар на полиці.</li>
                        <li><b>📋 Журнал дій (Audit Log):</b> невидимо фіксує всі дії: піки сканером vs ручні <code>+</code>/<code>−</code>, скасування <code>Ctrl+Z</code>, позначення «Знятий», закриття та розблокування ревізій. Видно лише Адміністратору у звіті.</li>
                        <li><b>Індикатор чесності:</b> показує у підсумковому звіті, скільки відсотків товарів відскановано сканером, а скільки введено вручну.</li>
                    </ul>`
            },
            {
                id: 'reports',
                icon: '📊',
                title: '6. Завершення, звіти та архів',
                body: `
                    <ul>
                        <li><b>💾 Зберегти vs 🔒 Остаточно закрити:</b>
                            <ul>
                                <li><b>Працівник</b> бачить тільки кнопку <b>«💾 Зберегти»</b> (переносить переоблік в архів/паузу на перевірку без пароля).</li>
                                <li><b>Адміністратор</b> може або проміжно <b>«💾 Зберегти»</b>, або <b>«🔒 Остаточно закрити переоблік»</b> (вимагає пароль Адміна).</li>
                            </ul>
                        </li>
                        <li><b>Типи зберігання закритих ревізій:</b>
                            <ul>
                                <li><b>⏳ Тимчасовий (14 днів)</b> — для оперативних переобліків; можна очищати після закінчення строку.</li>
                                <li><b>🔒 Постійний (Ревізійний)</b> — зберігається 10–15+ років, ніколи не видаляється автоматично й захищений від ручного видалення.</li>
                            </ul>
                        </li>
                        <li><b>Підсумковий звіт:</b> містить логотип та назву вашого бізнесу, фінансовий підсумок (недостача, пересорт, чистий результат), індикатор чесності, таблицю розбіжностей, <b>🖨 Друк / PDF</b>, <b>📥 Експорт в Excel</b> та <b>⚠️ Експорт тільки розбіжностей</b>.</li>
                        <li><b>Режим «Тільки читання»:</b> закриті ревізії можна переглядати всім, а розблокувати для правок — лише по паролю Адміністратора.</li>
                    </ul>`
            },
            {
                id: 'backups',
                icon: '💾',
                title: '7. Статистика, бекапи та друк етикеток',
                body: `
                    <ul>
                        <li><b>Каталог товарів і міні-облік продажів (Продано):</b> у вкладці <i>Каталог</i> створюйте папки/категорії, додавайте товари з фото та штрих-кодами, експортуйте/імпортуйте Excel/CSV. Кнопка <b>«Продано −1»</b> (або <code>+N</code>) списує залишок, веде історію продажів та показує банер <b>«Продано сьогодні»</b> із кнопкою скасування <code>↩</code>.</li>
                        <li><b>3 режими запуску з Каталогу:</b> <i>Весь каталог</i>, <i>Вибрані папки / позиції</i> та <i>Вічне сканування</i> (із кнопкою <b>«Зупинити / Вийти»</b>).</li>
                        <li><b>Окремі кольори при скануванні:</b> <b style="color:#0891b2">блакитний — Новий товар</b>, <b style="color:#d97706">бурштиновий — Поновлений зі знятих</b>.</li>
                        <li><b>Редагування архіву Адміністратором:</b> відкривайте будь-яку закриту ревізію (тепер у <i>Статистика → Архів і Пауза</i>), підтверджуйте пароль Адміна, змінюйте кількість або видаляйте позиції з коментарями — усе фіксується в незмінній <b>Історії змін</b>.</li>
                        <li><b>⚠️ Топ проблемних товарів:</b> у вкладці <i>Статистика</i> відображаються товари, які стабільно йдуть у недостачу кілька переобліків поспіль.</li>
                        <li><b>🖨 Друк етикеток (Code 128B):</b> відкрийте <i>Повну картку</i> товару → <b>«Друк етикетки»</b>. Працює 100% офлайн для термопринтерів (58×40, 50×30 мм) та звичайного принтера А4 (із назвою вашого магазину).</li>
                        <li><b>Локальна база даних:</b> зберігається у <code>%APPDATA%\\PereoblikPro\\pereoblik_db.json</code> із атомарним записом (<code>.tmp</code> → <code>rename</code>) та відновленням після нештатного вимкнення (Crash Recovery).</li>
                        <li><b>Подвійні бекапи:</b> автоматичні щоденні копії + копія при кожному закритті ревізії. У <i>Налаштуваннях</i> можна обрати <b>другу папку бекапів</b> (Google Drive, OneDrive або флешку).</li>
                    </ul>`
            },
            {
                id: 'hotkeys',
                icon: '⌨️',
                title: '8. Шпаргалка гарячих клавіш',
                body: `
                    <table style="width:100%;border-collapse:collapse;font-size:12px;">
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">F2</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Повноекранний режим сканера</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">F4 / *N</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Множник для коробочного сканування (напр. <code>*20</code>)</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">Ctrl + Z</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Скасувати останній пік</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">Ctrl + S</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Зберегти поточний переоблік на паузу</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">Ctrl + E</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Експортувати поточний список в Excel</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">F11</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Повноекранний режим вікна</td></tr>
                        <tr><td style="padding:6px 8px;font-family:monospace;font-weight:800;">Esc</td><td style="padding:6px 8px;">Закрити активне модальне вікно або сканер</td></tr>
                    </table>`
            }
        ]
    },
    en: {
        title: '📖 User Guide (A to Z)',
        searchPh: 'Search guide (e.g. F4, backup, discontinued, password)...',
        noResults: 'No matching guide sections found.',
        sections: [
            {
                id: 'start',
                icon: '🚀',
                title: '1. Quick Start & Sign-in',
                body: `
                    <ul>
                        <li><b>First Launch (Onboarding):</b> 3 clear steps — create your <b>Business Profile</b> (store name & optional logo for documents), create the <b>Administrator (Director)</b> (+ optional staff accounts), and save your unique <b>Recovery Key</b>.</li>
                        <li><b>Mandatory Login on Every Launch:</b> the app never auto-enters under the last user. With 1 user, it opens the Admin password prompt directly. With 2+ users, select your profile card first, then enter your password.</li>
                        <li><b>User Roles:</b>
                            <ul>
                                <li><b>Administrator</b> — full access: lock/unlock audits, view Audit Log, edit archives, manage users, business branding, blind mode, and backups.</li>
                                <li><b>Staff</b> — scans products, pauses/saves sessions for review, views archive, but <b>cannot</b> permanently close audits, delete archive records, or change security settings.</li>
                            </ul>
                        </li>
                        <li><b>Password Recovery (Recovery Key):</b> passwords are stored as salted SHA-256 hashes. Click <b>“🔑 Forgot password?”</b> and enter <code>PRO-XXXX-XXXX-XXXX</code> to reset Admin password with zero data loss.</li>
                    </ul>`
            },
            {
                id: 'import',
                icon: '📥',
                title: '2. File Import & Column Mapper',
                body: `
                    <ul>
                        <li><b>Supported formats:</b> <code>.xlsx</code>, <code>.xls</code>, <code>.csv</code>, <code>.tsv</code>, <code>.txt</code>, and Word <code>.docx</code> (parsed 100% offline).</li>
                        <li><b>Recommended columns:</b> <i>Product Name*, Expected Qty, Price, Barcode, ID/SKU, Photo URL, Description</i>. Click the round <b>ℹ️</b> button beside Upload for a quick reference.</li>
                        <li><b>Column Mapper wizard:</b> after selecting a file, columns are auto-detected for popular CRMs (1C, BAS, Torgsoft, KeyCRM, KeepinCRM, Poster, SalesDrive, Prom, Rozetka, Shopify).</li>
                        <li><b>CRM Templates:</b> adjust any column dropdown in the 8-row preview, enter a CRM name, and click <b>“Save template”</b> for automatic reuse next time.</li>
                    </ul>`
            },
            {
                id: 'scanner',
                icon: '🔫',
                title: '3. Barcode Scanner & Speed Tools',
                body: `
                    <ul>
                        <li><b>Standard scan:</b> 1 barcode beep = <b>+1 pc</b>.</li>
                        <li><b>Box multiplier (<code>*N</code> / <code>F4</code>):</b> type <code>*20</code> + Enter (or press <b>F4</b> → <code>20</code>). The next scan immediately adds <b>+20 pcs</b> and resets to <code>×1</code>.</li>
                        <li><b>Fullscreen blind scanner (<code>F2</code>):</b> high-contrast dark mode with instant status card and name/price search.</li>
                        <li><b>Soft Apple/iOS-style sounds:</b> warm sine/triangle tones for +1 scan, crystal chime for Matched (0), gentle double tone for Overstock, and calm low double tone for Error/Discontinued.</li>
                        <li><b>Last 5 scans + <code>Ctrl+Z</code>:</b> live strip above the table with instant <b>“↩ Undo last scan”</b> button.</li>
                        <li><b>Search without barcode & Full Card:</b> search by name, SKU, or price; open <b>Full Card</b> to inspect photos and extra specs.</li>
                    </ul>`
            },
            {
                id: 'colors',
                icon: '🎨',
                title: '4. Colors, Reserved & Discontinued Items',
                body: `
                    <ul>
                        <li><b style="color:#e11d48">Red — Shortage (−):</b> fact is below expected quantity.</li>
                        <li><b style="color:#059669">Green — Matched (0):</b> exact match (auto-sorts to bottom when enabled).</li>
                        <li><b style="color:#7e22ce">Purple — Overstock (+):</b> found more units than expected.</li>
                        <li><b>📦 Reserved / Shipping:</b> click <b>“+Reserve”</b> to count held/shipped units in the total fact.</li>
                        <li><b>🚫 Discontinued:</b> check the <b>“Disc.”</b> box to exclude an item from the progress bar and active shortage. Scanning it triggers a warning asking to <b>“✅ Restore (+1 pc)”</b>.</li>
                    </ul>`
            },
            {
                id: 'security',
                icon: '🛡️',
                title: '5. Security & Staff Control',
                body: `
                    <ul>
                        <li><b>👁 Blind Stocktake (Anti-peek):</b> enabled by Admin in Settings. Hides <b>Expected</b> and <b>Diff</b> columns for Staff so counts stay honest.</li>
                        <li><b>📋 Audit Log:</b> silently records every scanner vs manual change, undo, discontinued toggle, close, and unlock event (Admin-only in the report).</li>
                        <li><b>Honesty Indicator:</b> shows % scanned via barcode vs % entered manually.</li>
                    </ul>`
            },
            {
                id: 'reports',
                icon: '📊',
                title: '6. Closing, Reports & Archive',
                body: `
                    <ul>
                        <li><b>💾 Save vs 🔒 Lock & Close:</b>
                            <ul>
                                <li><b>Staff</b> sees only <b>“💾 Save”</b> (no password needed, sends session for review/pause).</li>
                                <li><b>Administrator</b> can either <b>“💾 Save”</b> or <b>“🔒 Lock & close stocktake”</b> (requires Admin password).</li>
                            </ul>
                        </li>
                        <li><b>Retention types:</b> <b>⏳ Temporary (14 days)</b> or <b>🔒 Permanent (Audit, 10–15+ years)</b> — permanent archives are protected from auto-purge and manual deletion.</li>
                        <li><b>Executive Report:</b> includes your store logo & name, Owner Financial Summary, Honesty Indicator, Discrepancies table, <b>Print / PDF</b>, <b>Excel export</b>, and <b>Discrepancies-only export</b>.</li>
                        <li><b>Read-only Archive:</b> anyone can view closed reports; only Admin can unlock them with password.</li>
                    </ul>`
            },
            {
                id: 'backups',
                icon: '💾',
                title: '7. Analytics, Backups & Labels',
                body: `
                    <ul>
                        <li><b>Product Catalog & mini-POS (Sold):</b> organize products in folders with photos and barcodes, export/import Excel/CSV. Click <b>“Sold −1”</b> (or <code>+N</code>) to deduct stock, track sales history, and view the <b>“Sold today”</b> summary with quick undo <code>↩</code>.</li>
                        <li><b>3 Catalog launch modes:</b> <i>Entire catalog</i>, <i>Selected folders / items</i>, and <i>Eternal Scanning</i> (with active <b>“Stop / Exit”</b> button).</li>
                        <li><b>New scan colors:</b> <b style="color:#0891b2">cyan — New product</b>, <b style="color:#d97706">amber — Restored from discontinued</b>.</li>
                        <li><b>Admin archive editing:</b> open any closed revision (now under <i>Analytics → Archive & Pause</i>), verify Admin password, edit/delete items with comments — permanently recorded in immutable <b>Edit History</b>.</li>
                        <li><b>⚠️ Top Problematic Products:</b> highlights items repeatedly showing shortages across multiple stocktakes.</li>
                        <li><b>🖨 Label Printing (Code 128B):</b> available offline from any product’s Full Card (58×40, 50×30 mm thermal or A4, with your store name).</li>
                        <li><b>Local Database & Crash Recovery:</b> stored at <code>%APPDATA%\\PereoblikPro\\pereoblik_db.json</code> with atomic <code>.tmp</code> writes.</li>
                        <li><b>Dual Backups:</b> automatic local backups + optional <b>secondary folder</b> (Google Drive, OneDrive, or USB drive).</li>
                    </ul>`
            },
            {
                id: 'hotkeys',
                icon: '⌨️',
                title: '8. Keyboard Shortcuts',
                body: `
                    <table style="width:100%;border-collapse:collapse;font-size:12px;">
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">F2</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Fullscreen scanner mode</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">F4 / *N</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Box scan multiplier (e.g. <code>*20</code>)</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">Ctrl + Z</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Undo last scan</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">Ctrl + S</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Save session on pause</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">Ctrl + E</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Export active stocktake to Excel</td></tr>
                        <tr><td style="padding:6px 8px;border-bottom:1px solid var(--border);font-family:monospace;font-weight:800;">F11</td><td style="padding:6px 8px;border-bottom:1px solid var(--border);">Toggle fullscreen window</td></tr>
                        <tr><td style="padding:6px 8px;font-family:monospace;font-weight:800;">Esc</td><td style="padding:6px 8px;">Close active modal or scanner</td></tr>
                    </table>`
            }
        ]
    }
};
