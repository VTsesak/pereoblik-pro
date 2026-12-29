// =========================================================================
// PEREOBLIK PRO v1.3.5 — ФІКС ВІДНОВЛЕНИХ ТОВАРІВ (wasRestored)
// + ПОВНИЙ СУЧАСНИЙ ПЛИТКОВИЙ РЕДИЗАЙН «КАТАЛОГУ ТОВАРІВ»
// =========================================================================

(function () {
    'use strict';

    const V135_I18N = {
        uk: {
            badgeRestored: 'Відновлено',
            badgeRestoredLong: 'Відновлено (раніше знятий)',
            catStatTotal: 'Усього товарів',
            catStatStockVal: 'На суму:',
            catStatInStock: 'В наявності',
            catStatLowStock: 'Закінчуються',
            catStatLowHint: 'Залишок ≤ 3 шт.',
            catStatSoldToday: 'Продано сьогодні',
            catViewGrid: 'Плитки',
            catViewList: 'Список',
            catLowFilterChip: 'Закінчуються',
            catStockOut: 'Немає',
            catStockLow: 'Мало',
            catRestockToast: '+1 прихід: {name} (залишок: {qty})',
            catBtnSellOne: '−1 Продано',
            catBtnAddStockTitle: 'Прихід (+1 шт.)',
            omniboxPlaceholder: 'Скануйте штрих-код або шукайте за назвою, ціною, артикулом...',
            btnNewItem: '+ Товар'
        },
        en: {
            badgeRestored: 'Restored',
            badgeRestoredLong: 'Restored (prev. discontinued)',
            catStatTotal: 'Total products',
            catStatStockVal: 'Stock value:',
            catStatInStock: 'In stock',
            catStatLowStock: 'Low / Out',
            catStatLowHint: 'Qty ≤ 3 pcs',
            catStatSoldToday: 'Sold today',
            catViewGrid: 'Tiles',
            catViewList: 'List',
            catLowFilterChip: 'Low stock',
            catStockOut: 'Out',
            catStockLow: 'Low',
            catRestockToast: '+1 restock: {name} (stock: {qty})',
            catBtnSellOne: '−1 Sold',
            catBtnAddStockTitle: 'Restock (+1 pc)',
            omniboxPlaceholder: 'Scan barcode or search by name, price, SKU...',
            btnNewItem: '+ Item'
        }
    };

    Object.assign(I18N.uk, V135_I18N.uk);
    Object.assign(I18N.en, V135_I18N.en);

    let catViewMode = 'grid'; // 'grid' | 'list'
    let catChipFilter = '__all__'; // '__all__' | '__none__' | '__low__' | folderId

    function ic(name, cls = 'w-4 h-4') {
        return typeof window.getIcon === 'function' ? window.getIcon(name, cls) : '';
    }

    const AVATAR_COLORS = [
        'from-blue-500 to-indigo-600',
        'from-emerald-500 to-teal-600',
        'from-violet-500 to-purple-600',
        'from-amber-500 to-orange-600',
        'from-cyan-500 to-sky-600',
        'from-rose-500 to-pink-600'
    ];
    function pickPlaceholderGrad(str) {
        let sum = 0;
        const s = String(str || 'P');
        for (let i = 0; i < s.length; i++) sum += s.charCodeAt(i);
        return AVATAR_COLORS[sum % AVATAR_COLORS.length];
    }

    function getCatalogArr() {
        if (!Array.isArray(appSettings.catalogItems)) appSettings.catalogItems = [];
        return appSettings.catalogItems;
    }
    function getFoldersArr() {
        if (!Array.isArray(appSettings.catalogFolders)) appSettings.catalogFolders = [];
        return appSettings.catalogFolders;
    }
    function getFolderTitle(fid) {
        if (!fid) return t('catNoFolder');
        const f = getFoldersArr().find(x => x.id === fid);
        return f ? f.name : t('catNoFolder');
    }
    function isAdminSafe() {
        const users = Array.isArray(appSettings.users) ? appSettings.users : [];
        const u = users.find(x => x.id === appSettings.activeUserId && x.active !== false) || users.find(x => x.active !== false);
        return !u || u.role === 'admin';
    }

    // ---------------------------------------------------------------------
    // 1. ФІКС ВІДНОВЛЕНИХ ТОВАРІВ (wasRestored: true, isDiscontinued: false)
    // ---------------------------------------------------------------------
    const _prevRestore = window.confirmRestoreDiscontinued;
    window.confirmRestoreDiscontinued = function () {
        const id = lastScannedId;
        if (typeof _prevRestore === 'function') _prevRestore();
        const targetId = lastScannedId || id;
        const item = inventoryItems.find(x => x.id === targetId);
        if (item) {
            item.isDiscontinued = false;
            item.wasRestored = true;
            item.wasRestoredFromDiscontinued = true;
            saveState(true);
            renderAll();
        }
    };

    const _prevRenderTable = window.renderTable;
    window.renderTable = function () {
        if (typeof _prevRenderTable === 'function') _prevRenderTable();
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;
        tbody.querySelectorAll('tr').forEach(tr => {
            const btn = tr.querySelector('[onclick*="adjustItemScanned("]');
            if (!btn) return;
            const m = btn.getAttribute('onclick').match(/adjustItemScanned\('([^']+)'/);
            if (!m) return;
            const item = inventoryItems.find(x => x.id === m[1]);
            if (!item) return;

            if ((item.wasRestored || item.wasRestoredFromDiscontinued) && !item.isDiscontinued) {
                // Повністю прибираємо перекреслення та сіре приглушення!
                tr.classList.remove('row-shortage', 'row-matched', 'row-overstock', 'opacity-70', 'bg-slate-500/10');
                tr.classList.add('bg-amber-50', 'dark:bg-amber-950/30', 'border-l-4', 'border-amber-500', 'dark:border-amber-400');
                tr.querySelectorAll('.line-through').forEach(el => el.classList.remove('line-through', 'opacity-75'));
                const nameCell = tr.querySelector('td:nth-child(2) span.font-semibold');
                if (nameCell && !tr.querySelector('.restored-inline-badge')) {
                    const b = document.createElement('span');
                    b.className = 'restored-inline-badge ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-100 border border-amber-300 dark:border-amber-500/40 text-[10px] font-extrabold align-middle';
                    b.innerHTML = `${ic('refresh', 'w-3 h-3')}<span>${escapeHtml(t('badgeRestored'))}</span>`;
                    nameCell.after(b);
                }
            }
        });
    };

    // Експорт Excel: мітка «Відновлено (раніше знятий)»
    const _prevExport = window.exportReportToExcel;
    window.exportReportToExcel = function (discrepanciesOnly = false) {
        const origSheet = XLSX.utils.json_to_sheet.bind(XLSX.utils);
        XLSX.utils.json_to_sheet = (rows, opts) => {
            if (Array.isArray(rows)) {
                rows.forEach(r => {
                    const nm = r[t('thProductName')];
                    if (!nm) return;
                    const found = inventoryItems.find(x => x.name === nm);
                    if (found && (found.wasRestored || found.wasRestoredFromDiscontinued) && !found.isDiscontinued) {
                        r[t('thStatus')] = t('badgeRestoredLong');
                    }
                });
            }
            return origSheet(rows, opts);
        };
        try { if (typeof _prevExport === 'function') _prevExport(discrepanciesOnly); }
        finally { XLSX.utils.json_to_sheet = origSheet; }
    };

    // ---------------------------------------------------------------------
    // 2. ПОВНИЙ ПЛИТКОВИЙ РЕДИЗАЙН КАТАЛОГУ ТОВАРІВ
    // ---------------------------------------------------------------------
    window.setCatalogViewMode = function (mode) {
        catViewMode = mode === 'list' ? 'list' : 'grid';
        window.renderCatalogWorkspace();
    };

    window.setCatalogChipFilter = function (chip) {
        catChipFilter = chip;
        window.renderCatalogWorkspace();
    };

    window.confirmDeleteCatalogItem = function (itemId) {
        if (!isAdminSafe()) { showToast(t('catAdminOnly'), 'error'); return; }
        const it = getCatalogArr().find(x => x.id === itemId);
        if (!it) return;
        if (!confirm(t('catDeleteConfirmMsg', { name: it.name }))) return;
        appSettings.catalogItems = getCatalogArr().filter(x => x.id !== itemId);
        saveState(true);
        playBeep('overstock');
        showToast(t('catDeletedToast'), 'info');
        window.renderCatalogWorkspace();
    };

    window.restockCatalogItem = function (itemId) {
        const it = getCatalogArr().find(x => x.id === itemId);
        if (!it) return;
        it.expectedQty = Number(it.expectedQty || 0) + 1;
        saveState(true);
        playBeep('complete');
        showToast(t('catRestockToast', { name: it.name, qty: it.expectedQty }), 'success');
        window.renderCatalogWorkspace();
    };

    window.renderCatalogWorkspace = function () {
        const items = getCatalogArr();
        const folders = getFoldersArr();
        const admin = isAdminSafe();
        const cur = t('currency');

        // 1) Топ-статистика (4 картки)
        const totalCount = items.length;
        const totalValue = items.reduce((s, it) => s + Number(it.expectedQty || 0) * Number(it.price || 0), 0);
        const inStockCount = items.filter(it => Number(it.expectedQty || 0) > 0).length;
        const lowCount = items.filter(it => Number(it.expectedQty || 0) <= 3).length;

        const todayStr = new Date().toISOString().slice(0, 10);
        const salesHist = Array.isArray(appSettings.salesHistory) ? appSettings.salesHistory : [];
        const todaySales = salesHist.filter(s => String(s.timestamp || '').startsWith(todayStr));
        const soldTodayQty = todaySales.reduce((a, s) => a + Number(s.qty || 0), 0);
        const soldTodaySum = todaySales.reduce((a, s) => a + Number(s.totalSum || 0), 0);

        const statsEl = document.getElementById('catTopStatsGrid');
        if (statsEl) {
            statsEl.innerHTML = `
                <button type="button" onclick="setCatalogChipFilter('__all__')" class="btn-interactive glass p-4 rounded-2xl text-left border-blue-500/25 flex items-center gap-3 cursor-pointer">
                    <span class="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-300 flex items-center justify-center shrink-0">${ic('box', 'w-5 h-5')}</span>
                    <div class="min-w-0">
                        <div class="text-[11px] font-bold text-dim truncate">${escapeHtml(t('catStatTotal'))}</div>
                        <div class="text-xl font-black text-main leading-tight tabular-nums">${totalCount}</div>
                        <div class="text-[10px] font-semibold text-sub truncate">${escapeHtml(t('catStatStockVal'))} ${totalValue.toFixed(0)} ${cur}</div>
                    </div>
                </button>
                <div class="glass p-4 rounded-2xl border-emerald-500/25 flex items-center gap-3">
                    <span class="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">${ic('check', 'w-5 h-5')}</span>
                    <div class="min-w-0">
                        <div class="text-[11px] font-bold text-dim truncate">${escapeHtml(t('catStatInStock'))}</div>
                        <div class="text-xl font-black text-emerald-600 dark:text-emerald-400 leading-tight tabular-nums">${inStockCount}</div>
                        <div class="text-[10px] font-semibold text-dim">&gt; 0 ${escapeHtml(t('salesUnitsWord') || 'шт.')}</div>
                    </div>
                </div>
                <button type="button" onclick="setCatalogChipFilter('__low__')" class="btn-interactive glass p-4 rounded-2xl text-left border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/30 flex items-center gap-3 cursor-pointer">
                    <span class="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">${ic('alert', 'w-5 h-5')}</span>
                    <div class="min-w-0">
                        <div class="text-[11px] font-bold text-amber-800 dark:text-amber-200 truncate">${escapeHtml(t('catStatLowStock'))}</div>
                        <div class="text-xl font-black text-amber-700 dark:text-amber-300 leading-tight tabular-nums">${lowCount}</div>
                        <div class="text-[10px] font-semibold text-amber-700/80 dark:text-amber-300/80">${escapeHtml(t('catStatLowHint'))}</div>
                    </div>
                </button>
                <button type="button" onclick="setCatalogSubTab('sales')" class="btn-interactive glass p-4 rounded-2xl text-left border-indigo-500/25 flex items-center gap-3 cursor-pointer">
                    <span class="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">${ic('chart', 'w-5 h-5')}</span>
                    <div class="min-w-0">
                        <div class="text-[11px] font-bold text-dim truncate">${escapeHtml(t('catStatSoldToday'))}</div>
                        <div class="text-xl font-black text-indigo-600 dark:text-indigo-300 leading-tight tabular-nums">${soldTodayQty} <span class="text-xs font-bold">${escapeHtml(t('salesUnitsWord') || 'шт.')}</span></div>
                        <div class="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 truncate">${soldTodaySum.toFixed(2)} ${cur}</div>
                    </div>
                </button>`;
        }

        // 2) Горизонтальні чіпи папок
        const chipsEl = document.getElementById('catFolderChips');
        if (chipsEl) {
            const chipCls = (active, warn = false) => active
                ? `btn-interactive px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap cursor-pointer ${warn ? 'bg-amber-500 text-white shadow-sm' : 'bg-blue-600 text-white shadow-sm'}`
                : `btn-interactive px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer border ${warn ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-200' : 'bg-muted-theme border-theme text-sub hover:text-main'}`;

            let html = `<button type="button" onclick="setCatalogChipFilter('__all__')" class="${chipCls(catChipFilter === '__all__')}">${escapeHtml(t('catAllItems'))} (${totalCount})</button>`;
            html += folders.map(f => {
                const cnt = items.filter(i => i.folderId === f.id).length;
                return `<button type="button" onclick="setCatalogChipFilter('${escapeHtml(f.id)}')" class="${chipCls(catChipFilter === f.id)}">${escapeHtml(f.name)} (${cnt})</button>`;
            }).join('');
            const noFolderCnt = items.filter(i => !i.folderId || !folders.some(f => f.id === i.folderId)).length;
            if (noFolderCnt > 0) {
                html += `<button type="button" onclick="setCatalogChipFilter('__none__')" class="${chipCls(catChipFilter === '__none__')}">${escapeHtml(t('catNoFolder'))} (${noFolderCnt})</button>`;
            }
            html += `<button type="button" onclick="setCatalogChipFilter('__low__')" class="${chipCls(catChipFilter === '__low__', true)}">${escapeHtml(t('catLowFilterChip'))} (${lowCount})</button>`;
            chipsEl.innerHTML = html;
        }

        // Перемикач вигляду Плитки / Список
        const bGrid = document.getElementById('catViewBtnGrid');
        const bList = document.getElementById('catViewBtnList');
        const vAct = 'px-3 py-1.5 rounded-lg text-xs font-extrabold bg-blue-600 text-white shadow-sm cursor-pointer';
        const vInact = 'px-3 py-1.5 rounded-lg text-xs font-bold text-sub hover:text-main cursor-pointer';
        if (bGrid) bGrid.className = catViewMode === 'grid' ? vAct : vInact;
        if (bList) bList.className = catViewMode === 'list' ? vAct : vInact;

        // Показати/приховати адмінські кнопки
        document.getElementById('catAddItemBtn')?.classList.toggle('hidden', !admin);
        document.getElementById('catImportLabel')?.classList.toggle('hidden', !admin);
        document.getElementById('catAddFolderRow')?.classList.toggle('hidden', !admin);

        // 3) Фільтрація
        const q = (document.getElementById('catSearchInput')?.value || '').trim().toLowerCase();
        const filtered = items.filter(it => {
            if (catChipFilter === '__low__') {
                if (Number(it.expectedQty || 0) > 3) return false;
            } else if (catChipFilter === '__none__') {
                if (it.folderId && folders.some(f => f.id === it.folderId)) return false;
            } else if (catChipFilter !== '__all__') {
                if (it.folderId !== catChipFilter) return false;
            }
            if (!q) return true;
            return (it.name || '').toLowerCase().includes(q) || (it.barcode || '').toLowerCase().includes(q) || String(it.price || '').includes(q);
        });

        const grid = document.getElementById('catItemsGrid');
        const countBadge = document.getElementById('catItemsCountBadge');
        if (countBadge) countBadge.textContent = t('catItemsCount', { n: filtered.length });
        if (!grid) return;

        if (!filtered.length) {
            grid.className = 'w-full';
            grid.innerHTML = `<div class="py-14 px-4 text-center space-y-2"><div class="text-main font-extrabold text-sm">${t('catEmptyTitle')}</div><p class="text-xs text-sub max-w-md mx-auto">${t('catEmptyHint')}</p></div>`;
            return;
        }

        const stockBadge = (qty) => {
            if (qty <= 0) return `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200 border border-rose-300 dark:border-rose-500/40 text-[10px] font-extrabold">0 · ${escapeHtml(t('catStockOut'))}</span>`;
            if (qty <= 3) return `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-100 border border-amber-300 dark:border-amber-500/40 text-[10px] font-extrabold">${qty} ${escapeHtml(t('salesUnitsWord') || 'шт.')}</span>`;
            return `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-500/40 text-[10px] font-extrabold">${qty} ${escapeHtml(t('salesUnitsWord') || 'шт.')}</span>`;
        };

        if (catViewMode === 'list') {
            grid.className = 'overflow-x-auto rounded-2xl border border-theme';
            grid.innerHTML = `
                <table class="w-full text-left text-xs border-collapse">
                    <thead><tr class="bg-thead-theme text-dim border-b border-theme">
                        <th class="py-2.5 px-3">${t('thProductName')}</th>
                        <th class="py-2.5 px-3">${t('catFieldFolder')}</th>
                        <th class="py-2.5 px-3 text-right">${t('thPrice')}</th>
                        <th class="py-2.5 px-3 text-center">${t('salesThQty')}</th>
                        <th class="py-2.5 px-3 text-right"></th>
                    </tr></thead>
                    <tbody class="divide-y divide-slate-300/30 dark:divide-slate-700/40">
                        ${filtered.map(it => {
                            const qty = Number(it.expectedQty || 0);
                            return `<tr class="hover:bg-blue-500/5">
                                <td class="py-2 px-3">
                                    <div class="font-bold text-main">${escapeHtml(it.name)}</div>
                                    <div class="text-[10px] font-mono text-dim">${escapeHtml(it.barcode || '—')}</div>
                                </td>
                                <td class="py-2 px-3 text-sub">${escapeHtml(getFolderTitle(it.folderId))}</td>
                                <td class="py-2 px-3 text-right font-mono font-extrabold text-main">${Number(it.price || 0).toFixed(2)} ${cur}</td>
                                <td class="py-2 px-3 text-center">${stockBadge(qty)}</td>
                                <td class="py-2 px-3 text-right whitespace-nowrap">
                                    <button type="button" ${qty <= 0 ? 'disabled' : ''} onclick="sellCatalogItem('${escapeHtml(it.id)}', 1)" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-[11px] cursor-pointer mr-1">${escapeHtml(t('catBtnSellOne'))}</button>
                                    <button type="button" onclick="restockCatalogItem('${escapeHtml(it.id)}')" class="px-2 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-700 dark:text-blue-300 font-bold text-[11px] cursor-pointer mr-1" title="${escapeHtml(t('catBtnAddStockTitle'))}">+</button>
                                    ${admin ? `<button type="button" onclick="openCatalogItemModal('${escapeHtml(it.id)}')" class="px-2 py-1 rounded-lg bg-muted-theme border border-theme text-sub font-bold text-[11px] cursor-pointer mr-1">${ic('edit', 'w-3 h-3')}</button><button type="button" onclick="confirmDeleteCatalogItem('${escapeHtml(it.id)}')" class="px-2 py-1 rounded-lg bg-rose-500/12 hover:bg-rose-500/25 text-rose-600 dark:text-rose-400 font-bold text-[11px] cursor-pointer" title="${escapeHtml(t('catDeleteItem'))}">${ic('trash', 'w-3 h-3')}</button>` : ''}
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>`;
            return;
        }

        // Режим ПЛИТКИ (Grid View за замовчуванням)
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4';
        grid.innerHTML = filtered.map(it => {
            const qty = Number(it.expectedQty || 0);
            const firstLetter = escapeHtml((it.name || '?').trim().charAt(0).toUpperCase());
            const grad = pickPlaceholderGrad(it.name);
            const imgBlock = it.photoDataUrl
                ? `<img src="${escapeHtml(it.photoDataUrl)}" class="w-full h-36 object-cover">`
                : `<div class="w-full h-36 bg-gradient-to-br ${grad} flex items-center justify-center text-white text-4xl font-black opacity-90">${firstLetter}</div>`;

            return `
                <article class="rounded-2xl bg-white dark:bg-slate-800/95 border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
                    <div class="relative overflow-hidden">
                        ${imgBlock}
                        <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/85 text-slate-800 dark:text-slate-100 text-[10px] font-bold shadow-xs">${escapeHtml(getFolderTitle(it.folderId))}</span>
                        <div class="absolute top-2.5 right-2.5">${stockBadge(qty)}</div>
                    </div>
                    <div class="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
                        <div class="space-y-1">
                            <div class="text-sm font-extrabold text-main leading-snug line-clamp-2 min-h-[2.4rem]">${escapeHtml(it.name)}</div>
                            <div class="text-[10px] font-mono text-dim">${it.barcode ? escapeHtml(it.barcode) : '—'}</div>
                        </div>
                        <div class="text-lg font-black text-main tabular-nums">${Number(it.price || 0).toFixed(2)} <span class="text-xs font-bold text-dim">${cur}</span></div>
                        <div class="flex items-center gap-1.5 pt-2 border-t border-theme/60">
                            <button type="button" ${qty <= 0 ? 'disabled' : ''} onclick="sellCatalogItem('${escapeHtml(it.id)}', 1)" class="btn-interactive flex-1 py-2 px-2.5 rounded-xl ${qty <= 0 ? 'bg-slate-200 dark:bg-slate-700 text-dim cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shadow-xs'} text-xs font-extrabold">${escapeHtml(t('catBtnSellOne'))}</button>
                            <button type="button" onclick="restockCatalogItem('${escapeHtml(it.id)}')" class="btn-interactive w-9 h-9 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-700 dark:text-blue-300 font-black text-base flex items-center justify-center cursor-pointer" title="${escapeHtml(t('catBtnAddStockTitle'))}">+</button>
                            ${admin ? `<button type="button" onclick="openCatalogItemModal('${escapeHtml(it.id)}')" class="btn-interactive w-9 h-9 rounded-xl bg-muted-theme hover:bg-indigo-500/15 border border-theme text-sub flex items-center justify-center cursor-pointer" title="${escapeHtml(t('catEditItem'))}">${ic('edit', 'w-4 h-4')}</button><button type="button" onclick="confirmDeleteCatalogItem('${escapeHtml(it.id)}')" class="btn-interactive w-9 h-9 rounded-xl bg-rose-500/12 hover:bg-rose-500/25 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center cursor-pointer" title="${escapeHtml(t('catDeleteItem'))}">${ic('trash', 'w-4 h-4')}</button>` : ''}
                        </div>
                    </div>
                </article>`;
        }).join('');
    };
    // ---------------------------------------------------------------------
    // 3. ЄДИНИЙ РОЗУМНИЙ РЯДОК OMNIBOX + ЧИСТА СМУГА «ОСТАННІ 5 ПІКІВ»
    // ---------------------------------------------------------------------
    window.handleOmniboxInput = function () {
        const scanner = document.getElementById('scannerInput');
        const dropdown = document.getElementById('searchSuggestionsDropdown');
        if (!scanner || !dropdown) return;
        const val = scanner.value.trim();

        // Якщо порожньо або це множник (*20) — ховаємо підказки
        if (!val || /^\*\d*$/.test(val) || !inventoryItems.length) {
            dropdown.classList.add('hidden');
            return;
        }
        // Передаємо у спільну логіку підказок
        const hiddenSearch = document.getElementById('smartSearchInput');
        if (hiddenSearch) hiddenSearch.value = val;
        const q = val.toLowerCase();
        const matches = inventoryItems.filter(it =>
            (it.name || '').toLowerCase().includes(q) ||
            (it.barcode || '').toLowerCase().includes(q) ||
            (it.productCodeId || '').toLowerCase().includes(q) ||
            String(it.price || '').includes(q)
        ).slice(0, 10);

        if (!matches.length) {
            dropdown.classList.add('hidden');
            return;
        }
        dropdown.innerHTML = matches.map(item => {
            const diff = (Number(item.scannedQty || 0) + Number(item.reservedQty || 0)) - Number(item.expectedQty || 0);
            return `
                <button type="button" onclick="selectOmniboxSuggestion('${escapeHtml(item.id)}')" class="w-full px-4 py-2.5 text-left hover:bg-blue-500/10 transition flex items-center justify-between gap-3 cursor-pointer">
                    <div class="min-w-0">
                        <div class="font-bold text-xs sm:text-sm text-main truncate">${escapeHtml(item.name)}</div>
                        <div class="text-[11px] text-dim">${t('lblPriceShort')} <b>${Number(item.price || 0).toFixed(2)} ${t('currency')}</b> · ${t('lblExpectedShort')} <b>${item.expectedQty}</b> · ${t('lblDiffShort')} <b class="${diff < 0 ? 'text-rose-500' : diff === 0 ? 'text-emerald-500' : 'text-purple-500'}">${diff > 0 ? '+' + diff : diff}</b></div>
                    </div>
                    <span class="shrink-0 px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">${t('searchPlusPick')}</span>
                </button>`;
        }).join('');
        dropdown.classList.remove('hidden');
    };

    window.selectOmniboxSuggestion = function (itemId) {
        const scanner = document.getElementById('scannerInput');
        if (scanner) scanner.value = '';
        document.getElementById('searchSuggestionsDropdown')?.classList.add('hidden');
        if (typeof window.selectSearchSuggestion === 'function') {
            window.selectSearchSuggestion(itemId);
        }
    };

    // Закриваємо підказки при кліку поза Omnibox
    document.addEventListener('click', (e) => {
        const sc = document.getElementById('scannerInput');
        const dd = document.getElementById('searchSuggestionsDropdown');
        if (sc && dd && !sc.contains(e.target) && !dd.contains(e.target)) {
            dd.classList.add('hidden');
        }
    });

    // Охайний без-накладання рендер стрічки останніх піків + кнопка Скасувати (Ctrl+Z)
    const _origRenderAllForStrip = window.renderAll;
    window.renderAll = function () {
        if (typeof _origRenderAllForStrip === 'function') _origRenderAllForStrip();
        const strip = document.getElementById('recentScansStrip');
        if (!strip) return;
        const scans = Array.isArray(currentSessionMeta?.recentScans) ? currentSessionMeta.recentScans.slice(0, 5) : [];
        if (!scans.length) return;
        const pills = scans.map((sc, idx) => `
            <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-muted-theme border ${idx === 0 ? 'border-blue-500/45' : 'border-theme'} text-[11px] max-w-[165px] shrink-0">
                <span class="font-bold text-main truncate" title="${escapeHtml(sc.itemName)}">${escapeHtml(sc.itemName)}</span>
                <span class="font-mono font-extrabold text-emerald-600 dark:text-emerald-400 shrink-0">+${sc.delta}</span>
            </div>`).join('');

        strip.innerHTML = `
            <div class="flex items-center justify-between gap-3 w-full min-w-0">
                <div class="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
                    <span class="text-[11px] font-extrabold text-dim uppercase tracking-wider shrink-0">${t('recentTitle')}</span>
                    <div class="flex items-center gap-1.5 min-w-0 overflow-hidden">${pills}</div>
                </div>
                <button type="button" onclick="window.undoLastScan()" class="btn-interactive shrink-0 px-3 py-1.5 rounded-xl bg-rose-500/12 hover:bg-rose-500/22 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold cursor-pointer whitespace-nowrap">${t('btnUndoLast')}</button>
            </div>`;
    };
})();
