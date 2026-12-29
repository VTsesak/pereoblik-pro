// =========================================================================
// PEREOBLIK PRO v1.3.3 — МІНІ-ОБЛІК «ПРОДАНО» У КАТАЛОЗІ,
// КОЛЬОРИ «НОВИЙ» / «ПОНОВЛЕНИЙ», ПЕРЕМИКАЧ «СТАТИСТИКА | АРХІВ І ПАУЗА»
// =========================================================================

(function () {
    'use strict';

    const V133_I18N = {
        uk: {
            posSoldBtn: 'Продано',
            posSoldToday: 'Продано сьогодні: {qty} шт. на суму {sum} грн',
            posHistoryBtn: 'Історія продажів',
            posUndoBtn: '↩ Скасувати останній',
            posHistoryTitle: 'Історія продажів (Каталог)',
            posHistoryEmpty: 'Продажів ще не зафіксовано.',
            posSoldToast: 'Продано {qty} шт.: {name} (залишок: {left})',
            posZeroStockWarn: 'Залишок цього товару вже 0!',
            posUndoToast: 'Скасовано продаж: +{qty} шт. ({name})',
            posUndoEmpty: 'Немає продажів для скасування.',
            posQuickQtyTitle: 'Швидкий продаж',
            statusNewItem: 'Новий',
            statusNewItemLong: 'Новий товар',
            statusRestored: 'Поновлений',
            statusRestoredLong: 'Поновлений зі знятих',
            statsSubStats: 'Статистика',
            statsSubArchive: 'Архів і Пауза',
            guideCardTitle: 'Корисна інформація (Довідник)',
            guideCardSubtitle: 'Повна інструкція по Каталогу, продажам, 3 режимам переобліку, звітам та бекапам.',
            guideOpenBtn: 'Відкрити довідник'
        },
        en: {
            posSoldBtn: 'Sold',
            posSoldToday: 'Sold today: {qty} pcs totaling {sum} UAH',
            posHistoryBtn: 'Sales history',
            posUndoBtn: '↩ Undo last',
            posHistoryTitle: 'Sales history (Catalog)',
            posHistoryEmpty: 'No sales recorded yet.',
            posSoldToast: 'Sold {qty} pcs: {name} (left: {left})',
            posZeroStockWarn: 'Stock for this item is already 0!',
            posUndoToast: 'Sale undone: +{qty} pcs ({name})',
            posUndoEmpty: 'No sales to undo.',
            posQuickQtyTitle: 'Quick sale',
            statusNewItem: 'New',
            statusNewItemLong: 'New product',
            statusRestored: 'Restored',
            statusRestoredLong: 'Restored from discontinued',
            statsSubStats: 'Analytics',
            statsSubArchive: 'Archive & Pause',
            guideCardTitle: 'Helpful Guide (Handbook)',
            guideCardSubtitle: 'Complete guide to Catalog, sales, 3 stocktake modes, reports, and backups.',
            guideOpenBtn: 'Open guide'
        }
    };

    Object.assign(I18N.uk, V133_I18N.uk);
    Object.assign(I18N.en, V133_I18N.en);

    DEFAULT_SETTINGS.salesLog = [];
    let statsSubTab = 'stats'; // 'stats' | 'archive'

    function getSalesLog() {
        if (!Array.isArray(appSettings.salesLog)) appSettings.salesLog = [];
        return appSettings.salesLog;
    }

    function getActiveActorName() {
        const users = Array.isArray(appSettings.users) ? appSettings.users : [];
        const u = users.find(x => x.id === appSettings.activeUserId && x.active !== false) ||
                  users.find(x => x.active !== false);
        return u ? u.name : 'User';
    }

    function renderSalesTodayBanner() {
        const banner = document.getElementById('catSalesTodayBanner');
        if (!banner) return;
        const today = new Date().toISOString().slice(0, 10);
        const todaySales = getSalesLog().filter(s => String(s.ts || '').startsWith(today));
        const totalQty = todaySales.reduce((acc, s) => acc + Number(s.qty || 0), 0);
        const totalSum = todaySales.reduce((acc, s) => acc + Number(s.total || 0), 0);
        const textEl = document.getElementById('catSalesTodayText');
        if (textEl) textEl.textContent = t('posSoldToday', { qty: totalQty, sum: totalSum.toFixed(2) });
        const undoBtn = document.getElementById('catSalesUndoBtn');
        if (undoBtn) undoBtn.disabled = getSalesLog().length === 0;
    }

    window.sellCatalogItem = function (itemId, qty = 1) {
        const items = Array.isArray(appSettings.catalogItems) ? appSettings.catalogItems : [];
        const it = items.find(x => x.id === itemId);
        if (!it) return;
        const current = Number(it.expectedQty || 0);
        if (current <= 0) {
            playBeep('error');
            showToast(t('posZeroStockWarn'), 'warning');
            return;
        }
        const sellQty = Math.min(current, Math.max(1, Math.round(Number(qty) || 1)));
        it.expectedQty = Math.max(0, current - sellQty);

        const price = Number(it.price || 0);
        getSalesLog().unshift({
            id: 'sale_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            ts: new Date().toISOString(),
            catalogId: it.id,
            name: it.name,
            price,
            qty: sellQty,
            total: Number((price * sellQty).toFixed(2)),
            userName: getActiveActorName()
        });
        if (appSettings.salesLog.length > 500) appSettings.salesLog.length = 500;

        saveState(true);
        playBeep('shortage');
        showToast(t('posSoldToast', { qty: sellQty, name: it.name, left: it.expectedQty }), 'success');
        window.renderCatalogWorkspace();
    };

    window.undoLastSale = function () {
        const log = getSalesLog();
        const last = log.shift();
        if (!last) { showToast(t('posUndoEmpty'), 'warning'); return; }
        const items = Array.isArray(appSettings.catalogItems) ? appSettings.catalogItems : [];
        const it = items.find(x => x.id === last.catalogId);
        if (it) {
            it.expectedQty = Number(it.expectedQty || 0) + Number(last.qty || 1);
        }
        saveState(true);
        playBeep('complete');
        showToast(t('posUndoToast', { qty: last.qty, name: last.name }), 'info');
        window.renderCatalogWorkspace();
        if (!document.getElementById('salesHistoryModal')?.classList.contains('hidden')) {
            window.renderSalesHistoryModal();
        }
    };

    window.openSalesHistoryModal = function () {
        window.renderSalesHistoryModal();
        document.getElementById('salesHistoryModal')?.classList.remove('hidden');
    };
    window.closeSalesHistoryModal = function () {
        document.getElementById('salesHistoryModal')?.classList.add('hidden');
    };

    window.renderSalesHistoryModal = function () {
        const body = document.getElementById('salesHistoryBody');
        if (!body) return;
        const log = getSalesLog();
        if (!log.length) {
            body.innerHTML = `<div class="py-10 text-center text-xs text-dim">${escapeHtml(t('posHistoryEmpty'))}</div>`;
            return;
        }
        const cur = t('currency');
        body.innerHTML = log.slice(0, 100).map(s => `
            <div class="flex items-center justify-between gap-3 py-2.5 border-b border-theme/60 last:border-b-0 text-xs">
                <div class="min-w-0">
                    <div class="font-bold text-main truncate">${escapeHtml(s.name)}</div>
                    <div class="text-[10px] text-dim">${new Date(s.ts).toLocaleString()} · ${escapeHtml(s.userName || '—')}</div>
                </div>
                <div class="text-right shrink-0 font-mono">
                    <div class="font-extrabold text-emerald-600 dark:text-emerald-400">−${s.qty} × ${Number(s.price || 0).toFixed(2)}</div>
                    <div class="text-[10px] font-bold text-sub">${Number(s.total || 0).toFixed(2)} ${cur}</div>
                </div>
            </div>`).join('');
    };

    // Розширюємо картки Каталогу кнопкою «Продано» + швидкий вибір 2..5 шт.
    const _origRenderCatalog = window.renderCatalogWorkspace;
    window.renderCatalogWorkspace = function () {
        if (typeof _origRenderCatalog === 'function') _origRenderCatalog();
        renderSalesTodayBanner();

        const grid = document.getElementById('catItemsGrid');
        if (!grid) return;
        const items = Array.isArray(appSettings.catalogItems) ? appSettings.catalogItems : [];
        // Додаємо компактну панель продажу в кожну картку товару
        grid.querySelectorAll(':scope > div').forEach(card => {
            if (card.querySelector('.pos-sell-row')) return;
            const editBtn = card.querySelector('[onclick^="openCatalogItemModal"]');
            let id = null;
            if (editBtn) {
                const m = editBtn.getAttribute('onclick').match(/openCatalogItemModal\('([^']+)'\)/);
                if (m) id = m[1];
            } else {
                // Якщо зайшов Працівник (без кнопок редагування) — знаходимо за назвою
                const titleEl = card.querySelector('.line-clamp-2');
                const found = items.find(x => x.name === titleEl?.textContent?.trim());
                if (found) id = found.id;
            }
            if (!id) return;
            const itemObj = items.find(x => x.id === id);
            const qty = Number(itemObj?.expectedQty || 0);
            const row = document.createElement('div');
            row.className = 'pos-sell-row flex items-center gap-1.5 pt-2 border-t border-theme/50';
            row.innerHTML = `
                <button type="button" ${qty <= 0 ? 'disabled' : ''} onclick="sellCatalogItem('${escapeHtml(id)}', 1)" class="btn-interactive flex-1 py-1.5 px-2.5 rounded-lg ${qty <= 0 ? 'bg-slate-200 dark:bg-slate-700 text-dim cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer'} text-[11px] font-extrabold shadow-xs">${escapeHtml(t('posSoldBtn'))} −1</button>
                <select onchange="if(this.value){sellCatalogItem('${escapeHtml(id)}', Number(this.value)); this.value='';}" ${qty <= 0 ? 'disabled' : ''} class="glass-input px-1.5 py-1.5 rounded-lg text-[10px] font-bold outline-none cursor-pointer" title="${escapeHtml(t('posQuickQtyTitle'))}">
                    <option value="">+N</option>
                    <option value="2">−2</option>
                    <option value="3">−3</option>
                    <option value="4">−4</option>
                    <option value="5">−5</option>
                </select>`;
            card.appendChild(row);
        });
    };

    // ---------------------------------------------------------------------
    // 2. ПРАПОРЦІ isNewItem (cyan) ТА wasRestoredFromDiscontinued (amber)
    // ---------------------------------------------------------------------
    const _origConfirmRestore = window.confirmRestoreDiscontinued;
    window.confirmRestoreDiscontinued = function () {
        // Ставимо мітку wasRestoredFromDiscontinued на щойно поновлений товар
        if (typeof _origConfirmRestore === 'function') _origConfirmRestore();
        if (lastScannedId) {
            const it = inventoryItems.find(x => x.id === lastScannedId);
            if (it) {
                it.wasRestoredFromDiscontinued = true;
                saveState();
                renderAll();
            }
        }
    };

    const _origSaveEternal = window.saveEternalNewItem;
    window.saveEternalNewItem = function () {
        const beforeIds = new Set(inventoryItems.map(i => i.id));
        if (typeof _origSaveEternal === 'function') _origSaveEternal();
        inventoryItems.forEach(it => {
            if (!beforeIds.has(it.id)) {
                it.isNewItem = true;
            }
        });
        saveState(true);
        renderAll();
    };

    const _origConfirmAddNew = window.confirmAddNewItem;
    window.confirmAddNewItem = function () {
        const beforeIds = new Set(inventoryItems.map(i => i.id));
        if (typeof _origConfirmAddNew === 'function') _origConfirmAddNew();
        inventoryItems.forEach(it => {
            if (!beforeIds.has(it.id)) {
                it.isNewItem = true;
            }
        });
        saveState();
        renderAll();
    };

    // Підфарбовуємо рядки у renderTable після рендеру
    const _origRenderTable = window.renderTable;
    window.renderTable = function () {
        if (typeof _origRenderTable === 'function') _origRenderTable();
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;
        const rows = Array.from(tbody.querySelectorAll('tr'));
        rows.forEach(tr => {
            const btn = tr.querySelector('[onclick*="adjustItemScanned("]');
            if (!btn) return;
            const m = btn.getAttribute('onclick').match(/adjustItemScanned\('([^']+)'/);
            if (!m) return;
            const item = inventoryItems.find(x => x.id === m[1]);
            if (!item || item.isDiscontinued) return;
            const statusTd = tr.querySelector('td:nth-last-child(2)');

            if (item.wasRestoredFromDiscontinued) {
                tr.classList.remove('row-shortage', 'row-matched', 'row-overstock');
                tr.classList.add('bg-amber-50/90', 'dark:bg-amber-950/40', 'border-l-4', 'border-amber-500');
                if (statusTd && !statusTd.querySelector('.badge-restored-v133')) {
                    const b = document.createElement('span');
                    b.className = 'badge-restored-v133 ml-1 inline-block px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-100 border border-amber-300 dark:border-amber-500/40 text-[10px] font-extrabold';
                    b.textContent = t('statusRestored');
                    statusTd.appendChild(b);
                }
            } else if (item.isNewItem) {
                tr.classList.remove('row-shortage', 'row-matched', 'row-overstock');
                tr.classList.add('bg-cyan-50/90', 'dark:bg-cyan-950/40', 'border-l-4', 'border-cyan-500');
                if (statusTd && !statusTd.querySelector('.badge-new-v133')) {
                    const b = document.createElement('span');
                    b.className = 'badge-new-v133 ml-1 inline-block px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 dark:bg-cyan-900/60 dark:text-cyan-100 border border-cyan-300 dark:border-cyan-500/40 text-[10px] font-extrabold';
                    b.textContent = t('statusNewItem');
                    statusTd.appendChild(b);
                }
            }
        });
    };

    // Додаємо мітки «Новий товар» / «Поновлений зі знятих» у Excel-експорт
    const _origExportExcel = window.exportReportToExcel;
    window.exportReportToExcel = function (discrepanciesOnly = false) {
        const origSheet = XLSX.utils.json_to_sheet.bind(XLSX.utils);
        XLSX.utils.json_to_sheet = (rows, opts) => {
            if (Array.isArray(rows)) {
                rows.forEach(r => {
                    const nm = r[t('thProductName')];
                    if (!nm) return;
                    const found = inventoryItems.find(x => x.name === nm);
                    if (found?.wasRestoredFromDiscontinued) r[t('thStatus')] = `${r[t('thStatus')]} (${t('statusRestoredLong')})`;
                    else if (found?.isNewItem) r[t('thStatus')] = `${r[t('thStatus')]} (${t('statusNewItemLong')})`;
                });
            }
            return origSheet(rows, opts);
        };
        try {
            if (typeof _origExportExcel === 'function') _origExportExcel(discrepanciesOnly);
        } finally {
            XLSX.utils.json_to_sheet = origSheet;
        }
    };

    // ---------------------------------------------------------------------
    // 3. ПЕРЕМИКАЧ «СТАТИСТИКА | АРХІВ І ПАУЗА» ВСЕРЕДИНІ ВКЛАДКИ СТАТИСТИКА
    // ---------------------------------------------------------------------
    window.setStatsSubTab = function (sub) {
        statsSubTab = sub === 'archive' ? 'archive' : 'stats';
        const statsContent = document.getElementById('statsInnerContent');
        const archivePanel = document.getElementById('archiveModuleWorkspace');
        const bStats = document.getElementById('statsSubBtnStats');
        const bArch = document.getElementById('statsSubBtnArchive');

        const active = 'btn-interactive px-4 py-1.5 rounded-lg text-xs font-extrabold bg-blue-600 text-white shadow-sm cursor-pointer';
        const inactive = 'btn-interactive px-4 py-1.5 rounded-lg text-xs font-bold text-sub hover:text-main cursor-pointer flex items-center gap-1.5';

        if (statsSubTab === 'archive') {
            statsContent?.classList.add('hidden');
            archivePanel?.classList.remove('hidden');
            if (bStats) bStats.className = inactive;
            if (bArch) bArch.className = active;
            if (typeof renderArchiveWorkspace === 'function') renderArchiveWorkspace();
        } else {
            archivePanel?.classList.add('hidden');
            statsContent?.classList.remove('hidden');
            if (bStats) bStats.className = active;
            if (bArch) bArch.className = inactive;
            if (typeof renderStatsWorkspace === 'function') renderStatsWorkspace();
        }
    };

    const _origSwitchModule = window.switchAppModule;
    window.switchAppModule = function (moduleName) {
        if (moduleName === 'archive') {
            _origSwitchModule('stats');
            window.setStatsSubTab('archive');
            return;
        }
        _origSwitchModule(moduleName);
        if (moduleName === 'stats') {
            window.setStatsSubTab(statsSubTab);
        }
    };

    // Оновлюємо лічильник пауз на перемикачі всередині Статистики
    const _origUpdateBadges = window.updateArchiveBadges;
    window.updateArchiveBadges = function () {
        if (typeof _origUpdateBadges === 'function') _origUpdateBadges();
        const pausedCount = savedSessions.filter(s => s.status === 'paused').length;
        const badge = document.getElementById('statsArchivePausedBadge');
        if (badge) {
            badge.textContent = pausedCount;
            badge.classList.toggle('hidden', pausedCount === 0);
        }
    };

    const _origApplyLang = window.applyLanguage;
    window.applyLanguage = function () {
        if (typeof _origApplyLang === 'function') _origApplyLang();
        renderSalesTodayBanner();
        window.updateArchiveBadges();
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closeSalesHistoryModal();
    });
})();
