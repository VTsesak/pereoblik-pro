// =========================================================================
// PEREOBLIK PRO v1.3.7 — РОЗУМНА АВТО-ОПТИМІЗАЦІЯ ШВИДКОДІЇ
// (Слабкий vs Потужний ПК + Частковий DOM + Пагінація 100 + Debounce + Фото у файли)
// =========================================================================

(function () {
    'use strict';

    const V137_I18N = {
        uk: {
            perfCardTitle: 'Режим графіки / продуктивності',
            perfCardSubtitle: 'Автоматична адаптація ефектів під ваш комп’ютер',
            perfModeAuto: 'Автоматично (рекомендовано)',
            perfModeFull: 'Красивий (Повна візуалізація)',
            perfModeFast: 'Швидкий (Для слабких ПК)',
            perfDetectedWeak: 'Визначено слабкий ПК: увімкнено Швидкий режим',
            perfDetectedStrong: 'Потужний ПК: увімкнено повну візуалізацію',
            perfStatusForcedFast: 'Примусово увімкнено Швидкий режим (без blur та важких анімацій)',
            perfStatusForcedFull: 'Примусово увімкнено Повну візуалізацію (усі ефекти)',
            perfHwLabel: 'Обладнання:',
            btnShowMoreItems: 'Показати ще (залишилось {n})',
            btnShowMoreCat: 'Показати ще товарів (залишилось {n})',
            perfOffloadDone: 'Фотографії ({n}) перенесено у легкі файли для швидкої роботи бази.'
        },
        en: {
            perfCardTitle: 'Graphics / Performance Mode',
            perfCardSubtitle: 'Automatically adapts visual effects to your PC',
            perfModeAuto: 'Automatic (recommended)',
            perfModeFull: 'Full Visuals (Glassmorphism)',
            perfModeFast: 'Fast (For budget PCs)',
            perfDetectedWeak: 'Budget PC detected: Fast mode enabled',
            perfDetectedStrong: 'Powerful PC detected: Full visuals enabled',
            perfStatusForcedFast: 'Fast mode forced on (no blur or heavy animations)',
            perfStatusForcedFull: 'Full visuals forced on (all effects enabled)',
            perfHwLabel: 'Hardware:',
            btnShowMoreItems: 'Show more ({n} remaining)',
            btnShowMoreCat: 'Show more products ({n} remaining)',
            perfOffloadDone: 'Moved {n} images to lightweight files for faster database saves.'
        }
    };

    if (typeof I18N === 'object') {
        Object.assign(I18N.uk, V137_I18N.uk);
        Object.assign(I18N.en, V137_I18N.en);
    }

    function ic(name, cls = 'w-4 h-4') {
        return typeof window.getIcon === 'function' ? window.getIcon(name, cls) : '';
    }

    function getPerfT(key, vars) {
        if (typeof t === 'function') return t(key, vars);
        const lang = (typeof appSettings !== 'undefined' && appSettings?.lang === 'en') ? 'en' : 'uk';
        let str = (V137_I18N[lang] && V137_I18N[lang][key]) || key;
        if (vars) {
            Object.entries(vars).forEach(([k, v]) => {
                str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
            });
        }
        return str;
    }

    // ---------------------------------------------------------------------
    // 1. CSS ДЛЯ ШВИДКОГО РЕЖИМУ (body.perf-mode)
    //    На потужних ПК цей клас НЕ додається — вся краса залишається 100%!
    // ---------------------------------------------------------------------
    const perfStyle = document.createElement('style');
    perfStyle.id = 'perfModeStyles';
    perfStyle.textContent = `
        body.perf-mode .glass,
        body.perf-mode .glass-strong,
        body.perf-mode .glass-input,
        body.perf-mode header,
        body.perf-mode .custom-titlebar {
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            box-shadow: none !important;
        }
        body.perf-mode .glass,
        body.perf-mode .glass-strong {
            background: #ffffff !important;
            border-color: #cbd5e1 !important;
        }
        html.dark body.perf-mode .glass,
        html.dark body.perf-mode .glass-strong {
            background: #0f172a !important;
            border-color: #334155 !important;
        }
        body.perf-mode .glass-input {
            background: #f8fafc !important;
        }
        html.dark body.perf-mode .glass-input {
            background: #1e293b !important;
        }
        body.perf-mode .animate-ping,
        body.perf-mode .animate-pulse,
        body.perf-mode .progress-shimmer {
            animation: none !important;
        }
        body.perf-mode .btn-interactive,
        body.perf-mode .tab-panel,
        body.perf-mode article {
            transition: none !important;
            animation: none !important;
            box-shadow: none !important;
        }
        body.perf-mode #scanFlashOverlay {
            display: none !important;
        }
        body.perf-mode [class*="backdrop-blur"] {
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
        }
        body.perf-mode [class*="shadow-"] {
            box-shadow: none !important;
        }
    `;
    document.head.appendChild(perfStyle);

    // ---------------------------------------------------------------------
    // 2. ВИЗНАЧЕННЯ ПАРАМЕТРІВ ПК ТА ЗАСТОСУВАННЯ РЕЖИМУ
    // ---------------------------------------------------------------------
    let systemInfo = null;

    function browserFallbackSystemInfo() {
        const cores = Number(navigator.hardwareConcurrency || 4);
        const ramGb = Number(navigator.deviceMemory || 8);
        const isWeak = cores <= 2 || ramGb <= 4;
        return {
            isWeak,
            recommendedMode: isWeak ? 'performance' : 'full',
            cpuModel: `${cores} logical cores`,
            cpuCores: cores,
            ramGb,
            gpuName: 'Browser GPU',
            reasons: isWeak ? [`CPU ${cores} cores / RAM ${ramGb} GB`] : []
        };
    }

    function applyPerformanceMode(modeOverride) {
        if (typeof appSettings === 'object' && appSettings) {
            if (modeOverride) appSettings.perfMode = modeOverride;
            if (!appSettings.perfMode) appSettings.perfMode = 'auto';
        }
        const selected = (typeof appSettings === 'object' && appSettings?.perfMode) || 'auto';
        const info = systemInfo || browserFallbackSystemInfo();
        const useFast = selected === 'performance' || (selected === 'auto' && Boolean(info.isWeak));

        document.body.classList.toggle('perf-mode', useFast);
        document.documentElement.dataset.perfMode = useFast ? 'performance' : 'full';
        renderPerfSettingsCard();
    }

    window.setPerformanceMode = function (mode) {
        const safe = (mode === 'full' || mode === 'performance') ? mode : 'auto';
        appSettings.perfMode = safe;
        applyPerformanceMode(safe);
        if (typeof saveState === 'function') saveState(true);
    };

    function renderPerfSettingsCard() {
        const host = document.getElementById('settingsModuleWorkspace');
        if (!host) return;

        let card = document.getElementById('settingsPerfModeCard');
        if (!card) {
            card = document.createElement('div');
            card.id = 'settingsPerfModeCard';
            card.className = 'glass p-5 rounded-2xl flex flex-col gap-3.5 border border-slate-200/90 dark:border-slate-700/80 shadow-sm';
            // Вставляємо перед останнім рядком із оновленнями/гарячими клавішами або в кінець
            const lastGrid = host.lastElementChild;
            if (lastGrid && lastGrid.parentElement === host) {
                host.insertBefore(card, lastGrid);
            } else {
                host.appendChild(card);
            }
        }

        const selected = (typeof appSettings === 'object' && appSettings?.perfMode) || 'auto';
        const info = systemInfo || browserFallbackSystemInfo();
        const isFastActive = document.body.classList.contains('perf-mode');

        let statusText = '';
        if (selected === 'performance') statusText = getPerfT('perfStatusForcedFast');
        else if (selected === 'full') statusText = getPerfT('perfStatusForcedFull');
        else statusText = info.isWeak ? getPerfT('perfDetectedWeak') : getPerfT('perfDetectedStrong');

        const statusBadgeCls = isFastActive
            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/35'
            : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/35';

        const btnCls = (val) => selected === val
            ? 'btn-interactive px-3.5 py-2.5 rounded-xl text-xs font-extrabold border cursor-pointer bg-blue-600 text-white border-blue-600 shadow-sm flex items-center justify-center gap-1.5 text-center'
            : 'btn-interactive px-3.5 py-2.5 rounded-xl text-xs font-bold border cursor-pointer bg-muted-theme text-sub border-theme hover:text-main flex items-center justify-center gap-1.5 text-center';

        const hwSummary = `${info.cpuModel} · ${info.cpuCores} cores · ${info.ramGb} GB RAM${info.gpuName ? ' · ' + info.gpuName : ''}`;

        card.innerHTML = `
            <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-theme/70">
                <div class="flex items-center gap-2.5">
                    <span class="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">${ic('zap', 'w-5 h-5')}</span>
                    <div>
                        <h2 class="text-sm font-extrabold text-main">${escapeHtml(getPerfT('perfCardTitle'))}</h2>
                        <p class="text-xs text-dim mt-0.5">${escapeHtml(getPerfT('perfCardSubtitle'))}</p>
                    </div>
                </div>
                <span class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold ${statusBadgeCls}">${escapeHtml(statusText)}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button type="button" onclick="setPerformanceMode('auto')" class="${btnCls('auto')}">${ic('sparkles', 'w-4 h-4')}<span>${escapeHtml(getPerfT('perfModeAuto'))}</span></button>
                <button type="button" onclick="setPerformanceMode('full')" class="${btnCls('full')}">${ic('eye', 'w-4 h-4')}<span>${escapeHtml(getPerfT('perfModeFull'))}</span></button>
                <button type="button" onclick="setPerformanceMode('performance')" class="${btnCls('performance')}">${ic('zap', 'w-4 h-4')}<span>${escapeHtml(getPerfT('perfModeFast'))}</span></button>
            </div>
            <div class="text-[11px] text-dim font-mono bg-muted-theme border border-theme rounded-xl px-3 py-2 break-words">
                <b class="text-sub font-sans">${escapeHtml(getPerfT('perfHwLabel'))}</b> ${escapeHtml(hwSummary)}
            </div>
        `;
    }

    // ---------------------------------------------------------------------
    // 3. ОПТИМІЗАЦІЯ ТАБЛИЦІ ПЕРЕОБЛІКУ:
    //    - data-item-id на кожному рядку
    //    - ПАГІНАЦІЯ по 100 рядків ("Показати ще")
    //    - ЧАСТКОВЕ ОНОВЛЕННЯ DOM на +1 пік (без перестворення всього tbody)
    //    - loading="lazy" decoding="async" на <img>
    // ---------------------------------------------------------------------
    const PAGE_SIZE = 100;
    let inventoryRenderLimit = PAGE_SIZE;
    let catalogRenderLimit = PAGE_SIZE;

    window.showMoreInventoryRows = function () {
        inventoryRenderLimit += PAGE_SIZE;
        if (typeof window.renderTable === 'function') window.renderTable();
    };

    window.showMoreCatalogItems = function () {
        catalogRenderLimit += PAGE_SIZE;
        if (typeof window.renderCatalogWorkspace === 'function') window.renderCatalogWorkspace();
    };

    function getFilteredInventoryList() {
        const list = inventoryItems.filter(item => currentFilter === 'all' || getItemStatus(item) === currentFilter);
        if (document.getElementById('moveCompletedDown')?.checked) {
            return [...list].sort((a, b) => (getItemStatus(a) === 'matched' ? 1 : 0) - (getItemStatus(b) === 'matched' ? 1 : 0));
        }
        return list;
    }

    function buildRowStatusVisuals(item) {
        const status = getItemStatus(item);
        const expected = Number(item.expectedQty || 0);
        const scanned = Number(item.scannedQty || 0);
        const reserved = Number(item.reservedQty || 0);
        const diff = (scanned + reserved) - expected;

        let rowCls = 'row-shortage';
        let statusBadge = `<span class="px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-500/30">${t('statusShortage')}</span>`;
        if (status === 'matched') {
            rowCls = 'row-matched';
            statusBadge = reserved > 0
                ? `<span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">${t('statusMatchedReserve', { n: reserved })}</span>`
                : `<span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">${t('statusMatched')}</span>`;
        } else if (status === 'overstock') {
            rowCls = 'row-overstock';
            statusBadge = `<span class="px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-500/30">${t('statusOverstock')}</span>`;
        }

        const isRestored = (item.wasRestored || item.wasRestoredFromDiscontinued) && !item.isDiscontinued;
        const isNew = Boolean(item.isNewItem);
        const diffCls = diff < 0 ? 'text-rose-600 dark:text-rose-400' : diff === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-purple-600 dark:text-purple-400';

        return { status, expected, scanned, reserved, diff, rowCls, statusBadge, isRestored, isNew, diffCls };
    }

    // Точкове оновлення одного рядка таблиці (O(1) замість перестворення 2000 рядків!)
    window.patchInventoryRow = function (itemId) {
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return false;
        const tr = tbody.querySelector(`tr[data-item-id="${CSS.escape ? CSS.escape(itemId) : itemId}"]`);
        if (!tr) return false;
        const item = inventoryItems.find(x => x.id === itemId);
        if (!item) return false;

        // Зняти попередню підсвітку
        tbody.querySelectorAll('tr.just-scanned-shortage, tr.just-scanned-matched, tr.just-scanned-overstock').forEach(el => {
            el.classList.remove('just-scanned-shortage', 'just-scanned-matched', 'just-scanned-overstock');
        });

        const v = buildRowStatusVisuals(item);
        tr.classList.remove('row-shortage', 'row-matched', 'row-overstock');
        if (v.isRestored) {
            tr.classList.add('bg-amber-50', 'dark:bg-amber-950/30', 'border-l-4', 'border-amber-500', 'dark:border-amber-400');
        } else if (v.isNew) {
            tr.classList.add('bg-cyan-50/90', 'dark:bg-cyan-950/40', 'border-l-4', 'border-cyan-500');
        } else {
            tr.classList.add(v.rowCls);
        }

        if (!document.body.classList.contains('perf-mode') && item.id === lastScannedId) {
            tr.classList.add(`just-scanned-${lastScannedStatus || v.status}`);
        }

        const scannedSpan = tr.querySelector('td:nth-child(5) span.tabular-nums');
        if (scannedSpan) scannedSpan.textContent = String(v.scanned);

        const reserveCell = tr.querySelector('td:nth-child(6)');
        if (reserveCell) {
            reserveCell.innerHTML = `
                <div class="inline-flex items-center gap-1">
                    ${v.reserved > 0 ? `<button type="button" onclick="adjustItemReserved('${item.id}', -1)" class="px-1.5 py-1 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-xs cursor-pointer">−</button>` : ''}
                    <button type="button" onclick="adjustItemReserved('${item.id}', 1)" class="btn-interactive px-2.5 py-1 rounded-lg bg-amber-500/12 hover:bg-amber-500/22 border border-amber-500/35 text-amber-700 dark:text-amber-300 text-xs font-bold cursor-pointer">${t('btnReserve')}${v.reserved > 0 ? ` (${v.reserved})` : ''}</button>
                </div>`;
        }

        const diffCell = tr.querySelector('td:nth-child(7)');
        if (diffCell) {
            diffCell.className = `py-3 px-4 text-center font-mono font-extrabold text-sm tabular-nums ${v.diffCls}`;
            diffCell.textContent = v.diff > 0 ? '+' + v.diff : String(v.diff);
        }

        const statusCell = tr.querySelector('td:nth-child(8)');
        if (statusCell) statusCell.innerHTML = v.statusBadge;

        if (typeof updateStats === 'function') updateStats();
        return true;
    };

    // Перехоплюємо renderTable для пагінації 100 рядків + data-item-id + lazy img
    const _baseRenderTable = window.renderTable;
    window.renderTable = function () {
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;

        if (!inventoryItems.length) {
            if (typeof _baseRenderTable === 'function') _baseRenderTable();
            return;
        }

        const fullList = getFilteredInventoryList();
        const total = fullList.length;
        const limit = Math.max(PAGE_SIZE, inventoryRenderLimit);

        // Тимчасово підставляємо зріз, якщо товарів > limit
        const needsPaging = total > limit;
        let savedItemsBackup = null;
        if (needsPaging && !document.getElementById('moveCompletedDown')?.checked) {
            const sliceIds = new Set(fullList.slice(0, limit).map(x => x.id));
            const filteredSlice = inventoryItems.filter(x => sliceIds.has(x.id));
            savedItemsBackup = inventoryItems.slice();
            inventoryItems.length = 0;
            for (let i = 0; i < filteredSlice.length; i++) inventoryItems.push(filteredSlice[i]);
        }

        try {
            if (typeof _baseRenderTable === 'function') _baseRenderTable();
        } finally {
            if (savedItemsBackup) {
                inventoryItems.length = 0;
                for (let i = 0; i < savedItemsBackup.length; i++) inventoryItems.push(savedItemsBackup[i]);
            }
        }

        // Проставляємо data-item-id і loading="lazy" decoding="async"
        tbody.querySelectorAll('tr').forEach(tr => {
            const btn = tr.querySelector('[onclick*="adjustItemScanned("]');
            if (btn) {
                const m = btn.getAttribute('onclick').match(/adjustItemScanned\('([^']+)'/);
                if (m) tr.setAttribute('data-item-id', m[1]);
            }
            tr.querySelectorAll('img').forEach(img => {
                img.setAttribute('loading', 'lazy');
                img.setAttribute('decoding', 'async');
            });
        });

        // Додаємо кнопку "Показати ще", якщо є ще приховані рядки
        const shownCount = tbody.querySelectorAll('tr[data-item-id]').length;
        if (total > shownCount && shownCount > 0) {
            const remaining = total - shownCount;
            const moreRow = document.createElement('tr');
            moreRow.className = 'bg-muted-theme/50';
            moreRow.innerHTML = `
                <td colspan="8" class="py-3 px-4 text-center">
                    <button type="button" onclick="showMoreInventoryRows()" class="btn-interactive px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold cursor-pointer shadow-sm">
                        ${escapeHtml(getPerfT('btnShowMoreItems', { n: remaining }))}
                    </button>
                </td>`;
            tbody.appendChild(moreRow);
        }
    };

    // Швидке часткове оновлення при натисканні +/− на одному рядку
    const _baseAdjustScanned = window.adjustItemScanned;
    window.adjustItemScanned = function (itemId, delta) {
        const item = inventoryItems.find(i => i.id === itemId);
        if (!item) return;
        const canPatch = !document.getElementById('moveCompletedDown')?.checked &&
            currentFilter === 'all' &&
            document.querySelector(`#inventoryTableBody tr[data-item-id="${CSS.escape ? CSS.escape(itemId) : itemId}"]`);

        if (!canPatch) {
            if (typeof _baseAdjustScanned === 'function') _baseAdjustScanned(itemId, delta);
            return;
        }

        item.scannedQty = Math.max(0, Number(item.scannedQty || 0) + delta);
        const status = getItemStatus(item);
        lastScannedId = item.id;
        lastScannedStatus = status;

        if (delta > 0) {
            if (typeof playBeep === 'function') playBeep(status === 'matched' ? 'complete' : status === 'overstock' ? 'overstock' : 'shortage');
            if (!document.body.classList.contains('perf-mode') && typeof triggerScanFlash === 'function') {
                triggerScanFlash(status);
            }
        }
        saveState();
        window.patchInventoryRow(itemId);
    };

    const _baseAdjustReserved = window.adjustItemReserved;
    window.adjustItemReserved = function (itemId, delta) {
        const item = inventoryItems.find(i => i.id === itemId);
        if (!item) return;
        const canPatch = !document.getElementById('moveCompletedDown')?.checked &&
            currentFilter === 'all' &&
            document.querySelector(`#inventoryTableBody tr[data-item-id="${CSS.escape ? CSS.escape(itemId) : itemId}"]`);

        if (!canPatch) {
            if (typeof _baseAdjustReserved === 'function') _baseAdjustReserved(itemId, delta);
            return;
        }

        item.reservedQty = Math.max(0, Number(item.reservedQty || 0) + delta);
        const status = getItemStatus(item);
        lastScannedId = item.id;
        lastScannedStatus = status;
        if (delta > 0) {
            if (typeof playBeep === 'function') playBeep(status === 'matched' ? 'complete' : 'shortage');
            if (!document.body.classList.contains('perf-mode') && typeof triggerScanFlash === 'function') triggerScanFlash(status);
            if (typeof showToast === 'function') showToast(t('toastReserveAdded', { name: item.name }), 'info');
        }
        saveState();
        window.patchInventoryRow(itemId);
    };

    // Скидання пагінації при зміні фільтра
    const _baseSetFilter = window.setFilter;
    window.setFilter = function (f) {
        inventoryRenderLimit = PAGE_SIZE;
        if (typeof _baseSetFilter === 'function') _baseSetFilter(f);
    };

    // ---------------------------------------------------------------------
    // 4. ПАГІНАЦІЯ КАТАЛОГУ (100 ПЛИТОК/РЯДКІВ) + loading="lazy"
    // ---------------------------------------------------------------------
    const _baseRenderCatalog = window.renderCatalogWorkspace;
    window.renderCatalogWorkspace = function () {
        if (typeof _baseRenderCatalog !== 'function') return;
        const items = Array.isArray(appSettings.catalogItems) ? appSettings.catalogItems : [];
        const totalAll = items.length;
        const shouldSlice = totalAll > catalogRenderLimit;

        if (!shouldSlice) {
            _baseRenderCatalog();
        } else {
            // Рендеримо повну статистику, потім обрізаємо лише картки у DOM для миттєвої швидкодії
            _baseRenderCatalog();
            const grid = document.getElementById('catItemsGrid');
            if (grid) {
                const cards = Array.from(grid.querySelectorAll(':scope > article'));
                if (cards.length > catalogRenderLimit) {
                    const remaining = cards.length - catalogRenderLimit;
                    cards.slice(catalogRenderLimit).forEach(el => el.remove());
                    const wrap = document.createElement('div');
                    wrap.className = 'col-span-full flex justify-center py-3';
                    wrap.innerHTML = `<button type="button" onclick="showMoreCatalogItems()" class="btn-interactive px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold cursor-pointer shadow-sm">${escapeHtml(getPerfT('btnShowMoreCat', { n: remaining }))}</button>`;
                    grid.appendChild(wrap);
                }
                const rows = Array.from(grid.querySelectorAll('tbody > tr'));
                if (rows.length > catalogRenderLimit) {
                    const remaining = rows.length - catalogRenderLimit;
                    rows.slice(catalogRenderLimit).forEach(el => el.remove());
                    const wrap = document.createElement('div');
                    wrap.className = 'flex justify-center py-3 border-t border-theme';
                    wrap.innerHTML = `<button type="button" onclick="showMoreCatalogItems()" class="btn-interactive px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold cursor-pointer shadow-sm">${escapeHtml(getPerfT('btnShowMoreCat', { n: remaining }))}</button>`;
                    grid.appendChild(wrap);
                }
            }
        }

        // Завжди додаємо loading="lazy" decoding="async" до всіх фото в Каталозі
        const grid = document.getElementById('catItemsGrid');
        if (grid) {
            grid.querySelectorAll('img').forEach(img => {
                img.setAttribute('loading', 'lazy');
                img.setAttribute('decoding', 'async');
            });
        }
    };

    // ---------------------------------------------------------------------
    // 5. DEBOUNCE 150ms НА ПОШУКУ ТА ФІЛЬТРАХ
    // ---------------------------------------------------------------------
    function debounce(fn, delay = 150) {
        let timer = null;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    function wireDebouncedInputs() {
        const scanner = document.getElementById('scannerInput');
        if (scanner && typeof window.handleOmniboxInput === 'function' && !scanner.dataset.debounced) {
            scanner.dataset.debounced = '1';
            const debOmni = debounce(() => window.handleOmniboxInput(), 150);
            scanner.removeAttribute('oninput');
            scanner.addEventListener('input', debOmni);
        }

        const catSearch = document.getElementById('catSearchInput');
        if (catSearch && typeof window.renderCatalogWorkspace === 'function' && !catSearch.dataset.debounced) {
            catSearch.dataset.debounced = '1';
            const debCat = debounce(() => {
                catalogRenderLimit = PAGE_SIZE;
                window.renderCatalogWorkspace();
            }, 150);
            catSearch.removeAttribute('oninput');
            catSearch.addEventListener('input', debCat);
        }

        const statsFilter = document.getElementById('statsProductFilterInput');
        if (statsFilter && typeof window.renderStatsWorkspace === 'function' && !statsFilter.dataset.debounced) {
            statsFilter.dataset.debounced = '1';
            const debStats = debounce(() => window.renderStatsWorkspace(), 150);
            statsFilter.removeAttribute('oninput');
            statsFilter.addEventListener('input', debStats);
        }
    }

    // ---------------------------------------------------------------------
    // 6. ЗБЕРЕЖЕННЯ ФОТО У ОКРЕМІ ФАЙЛИ (%APPDATA%\PereoblikPro\images\)
    //    Зі стисненням до max 400x400 px (НЕ base64 у JSON!)
    // ---------------------------------------------------------------------
    function compressDataUrl(dataUrl, maxDim = 400, quality = 0.82) {
        return new Promise((resolve) => {
            if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
                resolve(dataUrl);
                return;
            }
            const img = new Image();
            img.onload = () => {
                try {
                    let { width, height } = img;
                    if (width > maxDim || height > maxDim) {
                        const scale = Math.min(maxDim / width, maxDim / height);
                        width = Math.max(1, Math.round(width * scale));
                        height = Math.max(1, Math.round(height * scale));
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    const isPng = dataUrl.startsWith('data:image/png');
                    const out = isPng
                        ? canvas.toDataURL('image/png')
                        : canvas.toDataURL('image/jpeg', quality);
                    resolve(out || dataUrl);
                } catch (_) {
                    resolve(dataUrl);
                }
            };
            img.onerror = () => resolve(dataUrl);
            img.src = dataUrl;
        });
    }

    window.compressAndStoreImage = async function (dataUrl, prefix = 'img') {
        if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
            return dataUrl;
        }
        const compressed = await compressDataUrl(dataUrl, 400, 0.82);
        if (window.desktopAPI && typeof window.desktopAPI.saveImageDataUrl === 'function') {
            try {
                const res = await window.desktopAPI.saveImageDataUrl(compressed, prefix);
                if (res && res.ok && res.fileUrl) {
                    return res.fileUrl;
                }
            } catch (_) {}
        }
        return compressed;
    };

    // Фонова міграція старих base64 фото із JSON у %APPDATA%\PereoblikPro\images\
    let offloadStarted = false;
    async function offloadExistingBase64Images() {
        if (offloadStarted) return;
        if (!window.desktopAPI || typeof window.desktopAPI.saveImageDataUrl !== 'function') return;
        offloadStarted = true;

        let movedCount = 0;

        if (appSettings?.business?.logoDataUrl && appSettings.business.logoDataUrl.startsWith('data:image/')) {
            const next = await window.compressAndStoreImage(appSettings.business.logoDataUrl, 'biz_logo');
            if (next && next !== appSettings.business.logoDataUrl && next.startsWith('file:')) {
                appSettings.business.logoDataUrl = next;
                movedCount++;
            }
        }

        if (Array.isArray(appSettings?.users)) {
            for (const u of appSettings.users) {
                if (u && typeof u.avatarDataUrl === 'string' && u.avatarDataUrl.startsWith('data:image/')) {
                    const next = await window.compressAndStoreImage(u.avatarDataUrl, 'avatar');
                    if (next && next !== u.avatarDataUrl && next.startsWith('file:')) {
                        u.avatarDataUrl = next;
                        movedCount++;
                    }
                }
            }
        }

        if (Array.isArray(appSettings?.catalogItems)) {
            for (const it of appSettings.catalogItems) {
                if (it && typeof it.photoDataUrl === 'string' && it.photoDataUrl.startsWith('data:image/')) {
                    const next = await window.compressAndStoreImage(it.photoDataUrl, 'cat');
                    if (next && next !== it.photoDataUrl && next.startsWith('file:')) {
                        it.photoDataUrl = next;
                        movedCount++;
                    }
                }
            }
        }

        if (movedCount > 0) {
            if (typeof saveState === 'function') saveState(true);
            if (typeof renderCatalogWorkspace === 'function' && activeTabName === 'catalog') {
                renderCatalogWorkspace();
            }
            if (typeof showToast === 'function') {
                showToast(getPerfT('perfOffloadDone', { n: movedCount }), 'info');
            }
        }
    }

    // При переключенні мови оновлюємо картку продуктивності
    const _baseApplyLang = window.applyLanguage;
    window.applyLanguage = function () {
        if (typeof _baseApplyLang === 'function') _baseApplyLang();
        renderPerfSettingsCard();
    };

    const _baseRenderSettings = window.renderSettingsWorkspace;
    window.renderSettingsWorkspace = function () {
        if (typeof _baseRenderSettings === 'function') _baseRenderSettings();
        renderPerfSettingsCard();
    };

    // Автоматично виносимо base64 фото у файли і при кожному збереженні, якщо з'явилось нове
    const _baseSaveState = window.saveState;
    window.saveState = function (immediate = false) {
        const res = typeof _baseSaveState === 'function' ? _baseSaveState(immediate) : undefined;
        // Якщо щойно додали нове фото (base64), тихо винесемо у файл у фоні
        const hasBase64 = (appSettings?.business?.logoDataUrl || '').startsWith('data:image/') ||
            (appSettings?.users || []).some(u => (u?.avatarDataUrl || '').startsWith('data:image/')) ||
            (appSettings?.catalogItems || []).some(it => (it?.photoDataUrl || '').startsWith('data:image/'));
        if (hasBase64 && window.desktopAPI?.saveImageDataUrl) {
            offloadStarted = false;
            setTimeout(() => offloadExistingBase64Images().catch(() => {}), 800);
        }
        return res;
    };

    // Ініціалізація при старті
    window.addEventListener('DOMContentLoaded', () => {
        wireDebouncedInputs();
        applyPerformanceMode();

        if (window.desktopAPI && typeof window.desktopAPI.getSystemInfo === 'function') {
            window.desktopAPI.getSystemInfo().then(info => {
                systemInfo = info;
                applyPerformanceMode();
            }).catch(() => {});
        }

        // Відкладена перевірка/міграція base64 фото після завантаження бази
        setTimeout(() => {
            offloadExistingBase64Images().catch(() => {});
        }, 2500);
    });
})();
