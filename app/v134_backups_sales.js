// =========================================================================
// PEREOBLIK PRO v1.3.4 — БЕКАПИ «НАЗАВЖДИ» + СТАТИСТИКА ПРОДАЖІВ КАТАЛОГУ
// =========================================================================

(function () {
    'use strict';

    const V134_I18N = {
        uk: {
            backupForever: 'Назавжди',
            backupAutoBadge: 'Автоматичний',
            backupManualBadge: 'Вручну',
            backupUntilBadge: 'До {date} (залишилось {days} дн.)',
            backupAutoForeverNote: 'Усі автоматичні бекапи завжди зберігаються назавжди.',
            catSubProducts: 'Товари',
            catSubSalesStats: 'Статистика продажів',
            salesCardToday: 'Сьогодні',
            salesCardMonth: 'Цей місяць',
            salesCardAllTime: 'Усього за весь час',
            salesModeDay: 'По днях',
            salesModeMonth: 'По місяцях',
            salesExportBtn: 'Експорт продажів в Excel',
            salesTableEmpty: 'За обраний період продажів немає.',
            salesThTime: 'Час',
            salesThQty: 'К-сть',
            salesThSum: 'Сума',
            salesThSeller: 'Хто продав',
            salesDaysActive: 'Днів із продажами:',
            salesUnitsWord: 'шт.',
            salesExportOk: 'Статистику продажів експортовано в Excel!'
        },
        en: {
            backupForever: 'Forever',
            backupAutoBadge: 'Automatic',
            backupManualBadge: 'Manual',
            backupUntilBadge: 'Until {date} ({days} d left)',
            backupAutoForeverNote: 'All automatic backups are always kept forever.',
            catSubProducts: 'Products',
            catSubSalesStats: 'Sales Analytics',
            salesCardToday: 'Today',
            salesCardMonth: 'This month',
            salesCardAllTime: 'All time',
            salesModeDay: 'By day',
            salesModeMonth: 'By month',
            salesExportBtn: 'Export sales to Excel',
            salesTableEmpty: 'No sales found for the selected period.',
            salesThTime: 'Time',
            salesThQty: 'Qty',
            salesThSum: 'Total',
            salesThSeller: 'Sold by',
            salesDaysActive: 'Days with sales:',
            salesUnitsWord: 'pcs',
            salesExportOk: 'Sales analytics exported to Excel!'
        }
    };

    Object.assign(I18N.uk, V134_I18N.uk);
    Object.assign(I18N.en, V134_I18N.en);

    DEFAULT_SETTINGS.salesHistory = [];

    let catSubTab = 'products'; // 'products' | 'sales'
    let salesPeriodMode = 'day'; // 'day' | 'month'
    let selectedSalesDate = new Date().toISOString().slice(0, 10);
    let selectedSalesMonth = new Date().toISOString().slice(0, 7);

    function getSalesHistory() {
        if (!Array.isArray(appSettings.salesHistory)) appSettings.salesHistory = [];
        return appSettings.salesHistory;
    }

    function formatDateDMY(iso) {
        const d = new Date(iso);
        const p = (n) => String(n).padStart(2, '0');
        return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
    }

    function getMonthLabel(ym) {
        const [y, m] = ym.split('-').map(Number);
        const d = new Date(y, m - 1, 1);
        const loc = getLang() === 'en' ? 'en-US' : 'uk-UA';
        const lbl = d.toLocaleDateString(loc, { month: 'long', year: 'numeric' });
        return lbl.charAt(0).toUpperCase() + lbl.slice(1);
    }

    // ---------------------------------------------------------------------
    // 1. СИНХРОНІЗАЦІЯ salesHistory ПРИ КОЖНОМУ ПРОДАЖУ / СКАСУВАННІ
    // ---------------------------------------------------------------------
    const _origSell = window.sellCatalogItem;
    window.sellCatalogItem = function (itemId, qty = 1) {
        const items = Array.isArray(appSettings.catalogItems) ? appSettings.catalogItems : [];
        const it = items.find(x => x.id === itemId);
        const beforeLen = Array.isArray(appSettings.salesLog) ? appSettings.salesLog.length : 0;
        if (typeof _origSell === 'function') _origSell(itemId, qty);
        const afterLog = Array.isArray(appSettings.salesLog) ? appSettings.salesLog : [];
        if (afterLog.length > beforeLen && afterLog[0]) {
            const sl = afterLog[0];
            getSalesHistory().unshift({
                id: sl.id,
                itemId: sl.catalogId || itemId,
                itemName: sl.name || (it ? it.name : ''),
                barcode: it?.barcode || '',
                qty: Number(sl.qty || qty),
                price: Number(sl.price || 0),
                totalSum: Number(sl.total || (Number(sl.qty || qty) * Number(sl.price || 0))),
                timestamp: sl.ts || new Date().toISOString(),
                userName: sl.userName || 'User'
            });
            saveState(true);
            if (catSubTab === 'sales') window.renderSalesAnalyticsTab();
        }
    };

    const _origUndoSale = window.undoLastSale;
    window.undoLastSale = function () {
        const firstId = Array.isArray(appSettings.salesLog) && appSettings.salesLog[0] ? appSettings.salesLog[0].id : null;
        if (typeof _origUndoSale === 'function') _origUndoSale();
        if (firstId) {
            appSettings.salesHistory = getSalesHistory().filter(s => s.id !== firstId);
            saveState(true);
            if (catSubTab === 'sales') window.renderSalesAnalyticsTab();
        }
    };

    // ---------------------------------------------------------------------
    // 2. ПІДВКЛАДКА «СТАТИСТИКА ПРОДАЖІВ» У КАТАЛОЗІ
    // ---------------------------------------------------------------------
    window.setCatalogSubTab = function (sub) {
        catSubTab = sub === 'sales' ? 'sales' : 'products';
        const prodWrap = document.getElementById('catProductsSubView');
        const salesWrap = document.getElementById('catSalesStatsSubView');
        const btnP = document.getElementById('catSubBtnProducts');
        const btnS = document.getElementById('catSubBtnSales');

        const active = 'btn-interactive px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-blue-600 text-white shadow-sm cursor-pointer flex items-center gap-1.5';
        const inactive = 'btn-interactive px-3.5 py-1.5 rounded-lg text-xs font-bold text-sub hover:text-main cursor-pointer flex items-center gap-1.5';

        if (catSubTab === 'sales') {
            prodWrap?.classList.add('hidden');
            salesWrap?.classList.remove('hidden');
            if (btnP) btnP.className = inactive;
            if (btnS) btnS.className = active;
            window.renderSalesAnalyticsTab();
        } else {
            salesWrap?.classList.add('hidden');
            prodWrap?.classList.remove('hidden');
            if (btnP) btnP.className = active;
            if (btnS) btnS.className = inactive;
        }
    };

    window.setSalesPeriodMode = function (mode) {
        salesPeriodMode = mode === 'month' ? 'month' : 'day';
        window.renderSalesAnalyticsTab();
    };

    window.onSalesDatePick = function (val) {
        if (val) selectedSalesDate = val;
        window.renderSalesAnalyticsTab();
    };

    window.selectSalesMonth = function (ym) {
        if (ym) selectedSalesMonth = ym;
        window.renderSalesAnalyticsTab();
    };

    window.renderSalesAnalyticsTab = function () {
        const hist = getSalesHistory();
        const cur = t('currency');
        const unit = t('salesUnitsWord');
        const todayStr = new Date().toISOString().slice(0, 10);
        const monthStr = new Date().toISOString().slice(0, 7);

        const sumStats = (arr) => ({
            qty: arr.reduce((a, s) => a + Number(s.qty || 0), 0),
            sum: arr.reduce((a, s) => a + Number(s.totalSum || 0), 0)
        });

        const sToday = sumStats(hist.filter(s => String(s.timestamp || '').startsWith(todayStr)));
        const sMonth = sumStats(hist.filter(s => String(s.timestamp || '').startsWith(monthStr)));
        const sAll = sumStats(hist);

        const cT = document.getElementById('salesCardTodayVal');
        const cM = document.getElementById('salesCardMonthVal');
        const cA = document.getElementById('salesCardAllVal');
        if (cT) cT.textContent = `${sToday.qty} ${unit} · ${sToday.sum.toFixed(2)} ${cur}`;
        if (cM) cM.textContent = `${sMonth.qty} ${unit} · ${sMonth.sum.toFixed(2)} ${cur}`;
        if (cA) cA.textContent = `${sAll.qty} ${unit} · ${sAll.sum.toFixed(2)} ${cur}`;

        const bDay = document.getElementById('salesModeBtnDay');
        const bMon = document.getElementById('salesModeBtnMonth');
        const act = 'btn-interactive px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-emerald-600 text-white shadow-sm cursor-pointer';
        const inact = 'btn-interactive px-3.5 py-1.5 rounded-lg text-xs font-bold text-sub hover:text-main cursor-pointer';
        if (bDay) bDay.className = salesPeriodMode === 'day' ? act : inact;
        if (bMon) bMon.className = salesPeriodMode === 'month' ? act : inact;

        const dayPickerWrap = document.getElementById('salesDayPickerWrap');
        const dayPicker = document.getElementById('salesDateInput');
        if (dayPickerWrap) dayPickerWrap.classList.toggle('hidden', salesPeriodMode !== 'day');
        if (dayPicker) dayPicker.value = selectedSalesDate;

        const body = document.getElementById('salesAnalyticsBody');
        if (!body) return;

        if (salesPeriodMode === 'day') {
            const list = hist.filter(s => String(s.timestamp || '').startsWith(selectedSalesDate));
            const tot = sumStats(list);
            const rows = list.map(s => `
                <tr class="hover:bg-emerald-500/5 border-b border-theme/50">
                    <td class="py-2 px-3 font-semibold text-main">${escapeHtml(s.itemName)} ${s.barcode ? `<span class="text-[10px] font-mono text-dim">${escapeHtml(s.barcode)}</span>` : ''}</td>
                    <td class="py-2 px-3 text-center font-mono font-bold text-emerald-600 dark:text-emerald-400">${s.qty}</td>
                    <td class="py-2 px-3 text-right font-mono font-bold text-main">${Number(s.totalSum || 0).toFixed(2)} ${cur}</td>
                    <td class="py-2 px-3 text-center font-mono text-[11px] text-dim">${new Date(s.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                    <td class="py-2 px-3 text-right text-[11px] text-sub">${escapeHtml(s.userName || '—')}</td>
                </tr>`).join('');

            body.innerHTML = `
                <div class="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-main">
                    <span>${formatDateDMY(selectedSalesDate)}</span>
                    <span class="text-emerald-700 dark:text-emerald-300">${tot.qty} ${unit} · ${tot.sum.toFixed(2)} ${cur}</span>
                </div>
                ${list.length ? `
                <div class="overflow-x-auto rounded-xl border border-theme">
                    <table class="w-full text-left text-xs border-collapse">
                        <thead><tr class="bg-thead-theme text-dim border-b border-theme">
                            <th class="py-2 px-3">${t('thProductName')}</th>
                            <th class="py-2 px-3 text-center">${t('salesThQty')}</th>
                            <th class="py-2 px-3 text-right">${t('salesThSum')}</th>
                            <th class="py-2 px-3 text-center">${t('salesThTime')}</th>
                            <th class="py-2 px-3 text-right">${t('salesThSeller')}</th>
                        </tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>` : `<div class="py-10 text-center text-xs text-dim">${t('salesTableEmpty')}</div>`}`;
        } else {
            // Групування по місяцях
            const monthsMap = new Map();
            hist.forEach(s => {
                const ym = String(s.timestamp || '').slice(0, 7);
                if (!ym) return;
                if (!monthsMap.has(ym)) monthsMap.set(ym, { ym, entries: [], days: new Set() });
                const g = monthsMap.get(ym);
                g.entries.push(s);
                g.days.add(String(s.timestamp || '').slice(0, 10));
            });
            const groups = Array.from(monthsMap.values()).sort((a, b) => b.ym.localeCompare(a.ym));
            if (!groups.length) {
                body.innerHTML = `<div class="py-10 text-center text-xs text-dim">${t('salesTableEmpty')}</div>`;
                return;
            }
            if (!monthsMap.has(selectedSalesMonth)) selectedSalesMonth = groups[0].ym;

            body.innerHTML = groups.map(g => {
                const tot = sumStats(g.entries);
                const isOpen = g.ym === selectedSalesMonth;
                const prodMap = new Map();
                g.entries.forEach(s => {
                    const k = s.itemName;
                    if (!prodMap.has(k)) prodMap.set(k, { name: s.itemName, qty: 0, sum: 0 });
                    const p = prodMap.get(k);
                    p.qty += Number(s.qty || 0);
                    p.sum += Number(s.totalSum || 0);
                });
                const breakdown = Array.from(prodMap.values()).sort((a, b) => b.sum - a.sum).map(p =>
                    `<div class="flex items-center justify-between text-xs py-1.5 border-b border-theme/40 last:border-b-0">
                        <span class="font-semibold text-main truncate">${escapeHtml(p.name)}</span>
                        <span class="font-mono text-emerald-700 dark:text-emerald-300 font-bold shrink-0">${p.qty} ${unit} · ${p.sum.toFixed(2)} ${cur}</span>
                    </div>`).join('');

                return `
                    <div class="mb-2.5 rounded-2xl border ${isOpen ? 'border-emerald-500/45 bg-emerald-500/5' : 'border-theme bg-muted-theme'} overflow-hidden">
                        <button type="button" onclick="selectSalesMonth('${g.ym}')" class="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-left cursor-pointer">
                            <div>
                                <div class="text-sm font-extrabold text-main">${getMonthLabel(g.ym)}</div>
                                <div class="text-[11px] text-dim">${t('salesDaysActive')} <b>${g.days.size}</b></div>
                            </div>
                            <div class="text-sm font-mono font-black text-emerald-700 dark:text-emerald-300">${tot.qty} ${unit} · ${tot.sum.toFixed(2)} ${cur}</div>
                        </button>
                        ${isOpen ? `<div class="px-4 pb-3 pt-1 border-t border-theme/50">${breakdown}</div>` : ''}
                    </div>`;
            }).join('');
        }
    };

    window.exportSalesAnalyticsToExcel = function () {
        const hist = getSalesHistory();
        const filtered = salesPeriodMode === 'day'
            ? hist.filter(s => String(s.timestamp || '').startsWith(selectedSalesDate))
            : hist.filter(s => String(s.timestamp || '').startsWith(selectedSalesMonth));
        const rowsSrc = filtered.length ? filtered : hist;
        if (!rowsSrc.length) { showToast(t('salesTableEmpty'), 'warning'); return; }

        const rows = rowsSrc.map((s, idx) => ({
            '№': idx + 1,
            [t('thProductName')]: s.itemName,
            [t('thBarcode')]: s.barcode || '',
            [t('salesThQty')]: s.qty,
            [t('thPrice')]: Number(s.price || 0),
            [t('salesThSum')]: Number(s.totalSum || 0),
            [t('salesThTime')]: new Date(s.timestamp).toLocaleString(),
            [t('salesThSeller')]: s.userName || ''
        }));
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Sales');
        XLSX.writeFile(wb, `Sales_${salesPeriodMode === 'day' ? selectedSalesDate : selectedSalesMonth}.xlsx`);
        showToast(t('salesExportOk'), 'success');
    };

    // ---------------------------------------------------------------------
    // 3. ОНОВЛЕНИЙ СПИСОК БЕКАПІВ З БЕЙДЖАМИ ТИПУ ТА СТРОКУ («НАЗАВЖДИ»)
    // ---------------------------------------------------------------------
    const _origRenderSettings = window.renderSettingsWorkspace;
    window.renderSettingsWorkspace = async function () {
        if (typeof _origRenderSettings === 'function') await _origRenderSettings();
        const keepEl = document.getElementById('settingBackupKeepDays');
        if (keepEl && appSettings.backupKeepDays !== undefined) {
            keepEl.value = String(appSettings.backupKeepDays);
        }
        if (!isDesktopApp) return;
        try {
            const info = await window.desktopAPI.getDatabaseInfo();
            const bList = document.getElementById('adminBackupsList');
            if (!bList || !info || !Array.isArray(info.backups)) return;
            if (!info.backups.length) {
                bList.innerHTML = `<div class="text-xs text-dim py-2">${t('noBackups')}</div>`;
                return;
            }
            bList.innerHTML = info.backups.map(f => {
                const isAuto = Boolean(f.isAuto);
                const isForever = isAuto || f.retention === 'forever' || !f.expiresAt;
                const typeBadge = isAuto
                    ? `<span class="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[9px] font-extrabold">${t('backupAutoBadge')}</span>`
                    : `<span class="px-1.5 py-0.5 rounded bg-slate-500/15 text-sub text-[9px] font-bold">${t('backupManualBadge')}</span>`;

                let retBadge = `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[9px] font-extrabold">${t('backupForever')}</span>`;
                if (!isForever) {
                    const daysLeft = Math.max(0, Math.ceil((new Date(f.expiresAt).getTime() - Date.now()) / 86400000));
                    retBadge = `<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-200 text-[9px] font-bold">${t('backupUntilBadge', { date: formatDateDMY(f.expiresAt), days: daysLeft })}</span>`;
                }

                return `
                    <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-muted-theme border border-theme">
                        <div class="min-w-0 space-y-1">
                            <div class="font-mono text-[11px] text-main truncate">${escapeHtml(f.fileName)}</div>
                            <div class="flex flex-wrap items-center gap-1.5 text-[10px] text-dim">
                                ${typeBadge}
                                ${retBadge}
                                <span>${new Date(f.modifiedAt).toLocaleString()}</span>
                            </div>
                        </div>
                        <button type="button" onclick="restoreFromAutoBackup('${escapeHtml(f.fileName)}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-700 dark:text-blue-300 text-[11px] font-bold cursor-pointer">${t('btnRestore')}</button>
                    </div>`;
            }).join('');
        } catch (_) {}
    };
})();
