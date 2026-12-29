// =========================================================================
// PEREOBLIK PRO v1.3.2 — РЕДАГУВАННЯ ЗАКРИТИХ ПЕРЕОБЛІКІВ АДМІНІСТРАТОРОМ,
// НЕЗМІННА ІСТОРІЯ ПРАВОК (editHistory) ТА КОМЕНТАРІ (closingComment)
// =========================================================================

(function () {
    'use strict';

    const V132_I18N = {
        uk: {
            closingCommentLabel: 'Коментар / примітка до переобліку (необов’язково)',
            closingCommentPh: 'Наприклад: Перевірено повністю, залишок на складі Б враховано...',
            closingCommentTitle: 'Коментар до переобліку:',
            archEditBtn: 'Редагувати переоблік',
            archEditActiveBadge: 'Режим редагування (Адміністратор)',
            archEditDoneBtn: 'Завершити редагування',
            archEditUnlockTitle: 'Підтвердження прав Адміністратора',
            archEditUnlockSub: 'Введіть пароль Адміністратора, щоб редагувати позиції у закритому переобліку.',
            archEditUnlockConfirm: 'Увійти в редагування',
            archEditWrongPass: 'Невірний пароль Адміністратора!',
            archEditItemTitle: 'Редагувати позицію',
            archEditName: 'Назва товару *',
            archEditBarcode: 'Штрих-код',
            archEditPrice: 'Ціна (грн)',
            archEditExpected: 'По базі (план)',
            archEditScanned: 'Факт (піки)',
            archEditReserved: 'Бронь',
            archEditComment: 'Коментар до зміни (необов’язково)',
            archEditCommentPh: 'Наприклад: Помилковий подвійний скан, підтверджено директором...',
            archEditSaveBtn: 'Зберегти зміни',
            archDeleteTitle: 'Видалити позицію з переобліку?',
            archDeleteConfirmBtn: 'Видалити позицію',
            archHistoryTitle: 'Історія змін та коментарі',
            archHistoryEmpty: 'Змін після закриття ще не було.',
            archHistoryNote: 'Записи історії захищені й зберігаються назавжди.',
            actQtyChanged: 'Змінено кількість',
            actItemEdited: 'Відредаговано позицію',
            actItemDeleted: 'Видалено позицію',
            actCommentAdded: 'Додано коментар',
            archAllItemsTitle: 'Усі товари переобліку',
            toastItemUpdated: 'Позицію оновлено та підсумки перераховано!',
            toastItemDeleted: 'Позицію видалено, підсумки перераховано!',
            toastEditUnlocked: 'Режим редагування активовано.',
            toastEditFinished: 'Режим редагування завершено.',
            lblFactShort: 'Факт',
            lblPlanShort: 'План',
            lblResShort: 'Бронь',
            lblPriceDiff: 'Ціна',
            lblNameDiff: 'Назва',
            lblBarcodeDiff: 'ШК'
        },
        en: {
            closingCommentLabel: 'Closing comment / note (optional)',
            closingCommentPh: 'e.g. Fully verified, warehouse B stock included...',
            closingCommentTitle: 'Stocktake note:',
            archEditBtn: 'Edit stocktake',
            archEditActiveBadge: 'Edit mode (Administrator)',
            archEditDoneBtn: 'Finish editing',
            archEditUnlockTitle: 'Administrator verification required',
            archEditUnlockSub: 'Enter Administrator password to edit items inside this closed stocktake.',
            archEditUnlockConfirm: 'Enter edit mode',
            archEditWrongPass: 'Invalid Administrator password!',
            archEditItemTitle: 'Edit item',
            archEditName: 'Product name *',
            archEditBarcode: 'Barcode',
            archEditPrice: 'Price',
            archEditExpected: 'Expected (plan)',
            archEditScanned: 'Scanned (fact)',
            archEditReserved: 'Reserved',
            archEditComment: 'Comment for change (optional)',
            archEditCommentPh: 'e.g. Accidental double scan, confirmed by manager...',
            archEditSaveBtn: 'Save changes',
            archDeleteTitle: 'Remove item from stocktake?',
            archDeleteConfirmBtn: 'Delete item',
            archHistoryTitle: 'Edit history & comments',
            archHistoryEmpty: 'No edits made after closing.',
            archHistoryNote: 'History entries are immutable and stored permanently.',
            actQtyChanged: 'Quantity changed',
            actItemEdited: 'Item edited',
            actItemDeleted: 'Item deleted',
            actCommentAdded: 'Comment added',
            archAllItemsTitle: 'All stocktake items',
            toastItemUpdated: 'Item updated and totals recalculated!',
            toastItemDeleted: 'Item deleted and totals recalculated!',
            toastEditUnlocked: 'Edit mode unlocked.',
            toastEditFinished: 'Edit mode closed.',
            lblFactShort: 'Fact',
            lblPlanShort: 'Plan',
            lblResShort: 'Reserved',
            lblPriceDiff: 'Price',
            lblNameDiff: 'Name',
            lblBarcodeDiff: 'Barcode'
        }
    };

    Object.assign(I18N.uk, V132_I18N.uk);
    Object.assign(I18N.en, V132_I18N.en);

    let archiveEditUnlocked = false;
    let activeArchiveSessionId = null;
    let editingArchiveItemId = null;
    let deletingArchiveItemId = null;
    let verifiedEditorAdmin = null; // { name, role }

    function svgIcon(name, cls = 'w-4 h-4') {
        return typeof window.getIcon === 'function' ? window.getIcon(name, cls) : '';
    }

    function formatDateTimeUA(iso) {
        const d = new Date(iso || Date.now());
        const pad = (n) => String(n).padStart(2, '0');
        return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function getTargetSession() {
        if (!activeArchiveSessionId) return null;
        return savedSessions.find(s => s.id === activeArchiveSessionId) || null;
    }

    function recalcSessionTotals(sess) {
        const items = Array.isArray(sess.items) ? sess.items : [];
        let matched = 0, shortageSum = 0, overstockSum = 0, expectedUnits = 0, pickedUnits = 0, discontinued = 0;
        items.forEach(item => {
            if (item.isDiscontinued) { discontinued++; return; }
            const exp = Number(item.expectedQty || 0);
            const fact = Number(item.scannedQty || 0) + Number(item.reservedQty || 0);
            const diff = fact - exp;
            const price = Number(item.price || 0);
            expectedUnits += exp;
            pickedUnits += fact;
            if (diff === 0) matched++;
            else if (diff < 0) shortageSum += Math.abs(diff) * price;
            else overstockSum += diff * price;
        });
        sess.totalPositions = items.length;
        sess.matchedPositions = matched;
        sess.discontinuedPositions = discontinued;
        sess.totalExpectedUnits = expectedUnits;
        sess.totalPickedUnits = pickedUnits;
        sess.shortageSum = shortageSum;
        sess.overstockSum = overstockSum;
        sess.netSum = overstockSum - shortageSum;
        sess.updatedAt = new Date().toISOString();
    }

    function appendEditHistory(sess, actionKey, detailsText, commentText = '') {
        if (!Array.isArray(sess.editHistory)) sess.editHistory = [];
        const actor = verifiedEditorAdmin || (() => {
            const users = Array.isArray(appSettings.users) ? appSettings.users : [];
            return users.find(u => u.id === appSettings.activeUserId) || { name: 'Administrator', role: 'admin' };
        })();
        sess.editHistory.unshift({
            id: 'edh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            ts: new Date().toISOString(),
            userName: actor.name || 'Administrator',
            userRole: actor.role || 'admin',
            actionKey,
            details: detailsText,
            comment: String(commentText || '').trim()
        });
    }

    // ---------------------------------------------------------------------
    // 1. ВІДОБРАЖЕННЯ КОМЕНТАРЯ, ТАБЛИЦІ ВСІХ ПОЗИЦІЙ ТА ІСТОРІЇ ЗМІН У ЗВІТІ
    // ---------------------------------------------------------------------
    function renderClosingCommentBanner(sess) {
        const box = document.getElementById('repClosingCommentDisplay');
        if (!box) return;
        const txt = String(sess?.closingComment || '').trim();
        if (!txt) {
            box.classList.add('hidden');
            box.innerHTML = '';
            return;
        }
        box.classList.remove('hidden');
        box.innerHTML = `
            <div class="flex items-start gap-2.5">
                <span class="text-indigo-600 dark:text-indigo-300 mt-0.5">${svgIcon('file', 'w-4 h-4')}</span>
                <div class="min-w-0">
                    <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">${escapeHtml(t('closingCommentTitle'))}</div>
                    <div class="text-xs font-medium text-main whitespace-pre-line mt-0.5">${escapeHtml(txt)}</div>
                </div>
            </div>`;
    }

    function renderArchiveItemsTable(sess) {
        const wrap = document.getElementById('repArchiveItemsSection');
        const tbody = document.getElementById('repArchiveItemsBody');
        const editBadge = document.getElementById('repEditModeBadge');
        const editBtn = document.getElementById('repEnterEditBtn');
        const doneBtn = document.getElementById('repDoneEditBtn');
        if (!wrap || !tbody) return;

        const isClosedArchive = Boolean(sess && sess.status === 'completed' && activeArchiveSessionId);
        wrap.classList.toggle('hidden', !isClosedArchive);
        if (editBadge) editBadge.classList.toggle('hidden', !archiveEditUnlocked);
        if (editBtn) editBtn.classList.toggle('hidden', !isClosedArchive || archiveEditUnlocked);
        if (doneBtn) doneBtn.classList.toggle('hidden', !isClosedArchive || !archiveEditUnlocked);
        if (!isClosedArchive) return;

        const cur = t('currency');
        const items = sess.items || [];
        tbody.innerHTML = items.map(it => {
            const exp = Number(it.expectedQty || 0);
            const scan = Number(it.scannedQty || 0);
            const res = Number(it.reservedQty || 0);
            const diff = (scan + res) - exp;
            return `
                <tr class="hover:bg-blue-500/5">
                    <td class="py-2 px-3">
                        <div class="font-semibold text-main text-xs">${escapeHtml(it.name)}</div>
                        <div class="text-[10px] font-mono text-dim">${it.barcode ? escapeHtml(it.barcode) : '—'} · ${Number(it.price || 0).toFixed(2)} ${cur}</div>
                    </td>
                    <td class="py-2 px-2 text-center font-mono text-xs">${exp}</td>
                    <td class="py-2 px-2 text-center font-mono text-xs font-bold text-main">${scan}${res > 0 ? ` <span class="text-amber-600 dark:text-amber-400">(+${res})</span>` : ''}</td>
                    <td class="py-2 px-2 text-center font-mono text-xs font-extrabold ${it.isDiscontinued ? 'text-dim' : diff < 0 ? 'text-rose-600 dark:text-rose-400' : diff === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-purple-600 dark:text-purple-400'}">${it.isDiscontinued ? '—' : (diff > 0 ? '+' + diff : diff)}</td>
                    ${archiveEditUnlocked ? `
                        <td class="py-2 px-2 text-right whitespace-nowrap">
                            <button type="button" onclick="openArchiveItemEditModal('${escapeHtml(it.id)}')" class="p-1.5 rounded-lg bg-blue-500/12 hover:bg-blue-500/25 text-blue-700 dark:text-blue-300 cursor-pointer mr-1" title="${escapeHtml(t('archEditItemTitle'))}">${svgIcon('edit', 'w-3.5 h-3.5')}</button>
                            <button type="button" onclick="openArchiveItemDeleteModal('${escapeHtml(it.id)}')" class="p-1.5 rounded-lg bg-rose-500/12 hover:bg-rose-500/25 text-rose-600 dark:text-rose-300 cursor-pointer" title="${escapeHtml(t('archDeleteConfirmBtn'))}">${svgIcon('trash', 'w-3.5 h-3.5')}</button>
                        </td>` : '<td></td>'}
                </tr>`;
        }).join('');
    }

    function renderEditHistoryTimeline(sess) {
        const sec = document.getElementById('repEditHistorySection');
        const body = document.getElementById('repEditHistoryBody');
        if (!sec || !body) return;

        const history = Array.isArray(sess?.editHistory) ? sess.editHistory : [];
        sec.classList.remove('hidden');

        if (!history.length) {
            body.innerHTML = `<div class="text-xs text-dim py-2">${escapeHtml(t('archHistoryEmpty'))}</div>`;
            return;
        }

        const iconMap = {
            actQtyChanged: ['edit', 'text-blue-600 dark:text-blue-400 bg-blue-500/12'],
            actItemEdited: ['settings', 'text-indigo-600 dark:text-indigo-300 bg-indigo-500/12'],
            actItemDeleted: ['trash', 'text-rose-600 dark:text-rose-400 bg-rose-500/12'],
            actCommentAdded: ['file', 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12']
        };

        body.innerHTML = history.map(ev => {
            const [icName, colorCls] = iconMap[ev.actionKey] || ['edit', 'text-sub bg-muted-theme'];
            const roleTxt = ev.userRole === 'admin' ? t('roleAdmin') : t('roleStaff');
            return `
                <div class="flex items-start gap-3 py-2.5 border-b border-theme/60 last:border-b-0">
                    <div class="w-7 h-7 rounded-lg ${colorCls} flex items-center justify-center shrink-0 mt-0.5">${svgIcon(icName, 'w-3.5 h-3.5')}</div>
                    <div class="min-w-0 flex-1 space-y-0.5">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-xs font-extrabold text-main">${escapeHtml(t(ev.actionKey || 'actItemEdited'))}</span>
                            <span class="text-[10px] font-mono text-dim">${formatDateTimeUA(ev.ts)}</span>
                        </div>
                        <div class="text-xs text-sub">${escapeHtml(ev.details || '')}</div>
                        <div class="text-[10px] font-bold text-dim">${escapeHtml(ev.userName || '—')} (${escapeHtml(roleTxt)})</div>
                        ${ev.comment ? `<div class="mt-1 px-2.5 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-[11px] font-medium text-indigo-950 dark:text-indigo-100 whitespace-pre-line">${escapeHtml(ev.comment)}</div>` : ''}
                    </div>
                </div>`;
        }).join('');
    }

    function refreshOpenReportUI(sess) {
        const cur = t('currency');
        const m = window.__v12Helpers?.computeReportMetrics
            ? window.__v12Helpers.computeReportMetrics(sess.items || [], sess.auditLog || [])
            : { total: 0, matched: 0, shortage: 0, overstock: 0, discontinued: 0, shortageSum: 0, overstockSum: 0, netSum: 0, scannerPct: 100, manualPct: 0, discrepancies: [] };

        document.getElementById('repCardTotal').textContent = m.total;
        document.getElementById('repCardMatched').textContent = m.matched;
        document.getElementById('repCardShortage').textContent = m.shortage;
        document.getElementById('repCardOverstock').textContent = m.overstock;
        document.getElementById('repCardDiscontinued').textContent = m.discontinued;
        document.getElementById('repFinShortage').textContent = `−${m.shortageSum.toFixed(2)} ${cur}`;
        document.getElementById('repFinOverstock').textContent = `+${m.overstockSum.toFixed(2)} ${cur}`;
        const netEl = document.getElementById('repFinNet');
        if (netEl) {
            netEl.textContent = `${m.netSum >= 0 ? '+' : ''}${m.netSum.toFixed(2)} ${cur}`;
            netEl.className = `text-xl font-black tabular-nums ${m.netSum < 0 ? 'text-rose-600 dark:text-rose-400' : m.netSum > 0 ? 'text-purple-600 dark:text-purple-400' : 'text-emerald-600 dark:text-emerald-400'}`;
        }

        const discBody = document.getElementById('repDiscrepanciesBody');
        if (discBody) {
            if (!m.discrepancies.length) {
                discBody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-emerald-600 dark:text-emerald-400 font-bold text-xs">${t('repNoDisc')}</td></tr>`;
            } else {
                discBody.innerHTML = m.discrepancies.map(d => `
                    <tr class="${d.status === 'shortage' ? 'row-shortage' : 'row-overstock'}">
                        <td class="py-2 px-3 font-semibold text-main">${escapeHtml(d.item.name)}</td>
                        <td class="py-2 px-3 text-center font-mono">${d.expected}</td>
                        <td class="py-2 px-3 text-center font-mono font-bold">${d.fact}</td>
                        <td class="py-2 px-3 text-center font-mono font-extrabold ${d.diff < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-purple-600 dark:text-purple-400'}">${d.diff > 0 ? '+' + d.diff : d.diff}</td>
                        <td class="py-2 px-3 text-right font-mono font-bold ${d.sum < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-purple-600 dark:text-purple-400'}">${d.sum > 0 ? '+' : ''}${d.sum.toFixed(2)} ${cur}</td>
                    </tr>`).join('');
            }
        }

        renderClosingCommentBanner(sess);
        renderArchiveItemsTable(sess);
        renderEditHistoryTimeline(sess);
    }

    // ---------------------------------------------------------------------
    // 2. ПЕРЕХОПЛЕННЯ ВІДКРИТТЯ, ЗАКРИТТЯ, ДРУКУ, EXCEL ТА АРХІВУ
    // ---------------------------------------------------------------------
    const _origOpenArchiveReport = window.openArchiveReport;
    window.openArchiveReport = function (sessionId) {
        activeArchiveSessionId = sessionId;
        archiveEditUnlocked = false;
        verifiedEditorAdmin = null;
        if (typeof _origOpenArchiveReport === 'function') _origOpenArchiveReport(sessionId);
        const sess = getTargetSession();
        if (sess) {
            renderClosingCommentBanner(sess);
            renderArchiveItemsTable(sess);
            renderEditHistoryTimeline(sess);
        }
    };

    const _origCompleteAndArchive = window.completeAndArchiveInventory;
    window.completeAndArchiveInventory = function () {
        activeArchiveSessionId = null;
        archiveEditUnlocked = false;
        verifiedEditorAdmin = null;
        if (typeof _origCompleteAndArchive === 'function') _origCompleteAndArchive();
        const ta = document.getElementById('repClosingCommentInput');
        if (ta) ta.value = '';
        renderClosingCommentBanner(null);
        renderArchiveItemsTable(null);
        document.getElementById('repEditHistorySection')?.classList.add('hidden');
    };

    const _origCloseFinalReport = window.closeFinalReportModal;
    window.closeFinalReportModal = function () {
        archiveEditUnlocked = false;
        activeArchiveSessionId = null;
        verifiedEditorAdmin = null;
        if (typeof _origCloseFinalReport === 'function') _origCloseFinalReport();
    };

    // Збереження closingComment при фінальному закритті переобліку
    const _origConfirmClose = window.confirmFinalCloseSession;
    window.confirmFinalCloseSession = async function () {
        const comment = (document.getElementById('repClosingCommentInput')?.value || '').trim();
        await _origConfirmClose();
        // Якщо сесія щойно закрилася (з'явилася в savedSessions[0])
        if (savedSessions.length > 0 && savedSessions[0].status === 'completed') {
            savedSessions[0].closingComment = comment;
            if (!Array.isArray(savedSessions[0].editHistory)) savedSessions[0].editHistory = [];
            if (comment) {
                appendEditHistory(savedSessions[0], 'actCommentAdded', t('closingCommentTitle'), comment);
            }
            await saveState(true);
            if (activeTabName === 'archive') renderArchiveWorkspace();
        }
    };

    // Додаємо коментар в архівну картку при рендері
    const _origRenderArchive = window.renderArchiveWorkspace;
    window.renderArchiveWorkspace = function () {
        if (typeof _origRenderArchive === 'function') _origRenderArchive();
        const container = document.getElementById('archiveSessionsList');
        if (!container) return;
        savedSessions.forEach(sess => {
            if (!sess.closingComment) return;
            // Шукаємо картку за кнопкою відкриття звіту
            const btn = container.querySelector(`[onclick="openArchiveReport('${sess.id}')"]`);
            const card = btn?.closest('div.p-4');
            if (card && !card.querySelector('.arch-comment-preview')) {
                const infoDiv = card.querySelector('.space-y-1');
                if (infoDiv) {
                    const note = document.createElement('div');
                    note.className = 'arch-comment-preview text-[11px] text-indigo-800 dark:text-indigo-200 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg mt-1 line-clamp-2';
                    note.textContent = `${t('closingCommentTitle')} ${sess.closingComment}`;
                    infoDiv.appendChild(note);
                }
            }
        });
    };

    // Включаємо коментар і примітку в Друк / PDF
    const _origPrint = window.printFinalReport;
    window.printFinalReport = function () {
        const sess = getTargetSession();
        const comment = String(sess?.closingComment || '').trim();
        if (!comment) { if (typeof _origPrint === 'function') _origPrint(); return; }
        const origCreate = document.createElement.bind(document);
        document.createElement = (tag) => {
            const el = origCreate(tag);
            if (tag === 'iframe') {
                setTimeout(() => {
                    try {
                        const doc = el.contentWindow?.document;
                        if (doc?.body) {
                            const div = doc.createElement('div');
                            div.style.cssText = 'margin:10px 0;padding:8px 12px;border-left:4px solid #4f46e5;background:#eef2ff;font-size:12px;';
                            div.innerHTML = `<b>${escapeHtml(t('closingCommentTitle'))}</b> ${escapeHtml(comment)}`;
                            doc.body.appendChild(div);
                        }
                    } catch (_) {}
                }, 40);
            }
            return el;
        };
        try { if (typeof _origPrint === 'function') _origPrint(); } finally { document.createElement = origCreate; }
    };

    // ---------------------------------------------------------------------
    // 3. АВТОРИЗАЦІЯ, РЕДАГУВАННЯ ТА ВИДАЛЕННЯ ПОЗИЦІЙ (ТІЛЬКИ АДМІН)
    // ---------------------------------------------------------------------
    window.openArchiveEditUnlockModal = function () {
        document.getElementById('archEditUnlockPass').value = '';
        document.getElementById('archEditUnlockErr')?.classList.add('hidden');
        document.getElementById('archiveEditUnlockModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('archEditUnlockPass')?.focus(), 50);
    };
    window.closeArchiveEditUnlockModal = function () {
        document.getElementById('archiveEditUnlockModal')?.classList.add('hidden');
    };

    window.confirmArchiveEditUnlock = async function () {
        const pass = document.getElementById('archEditUnlockPass')?.value || '';
        const admins = (appSettings.users || []).filter(u => u.role === 'admin' && u.active !== false);
        let matched = null;
        for (const adm of admins) {
            const ok = isDesktopApp && window.desktopAPI.verifyPassword
                ? await window.desktopAPI.verifyPassword(pass, adm.passwordSalt, adm.passwordHash)
                : await window.__v12Helpers.verifyPassword(pass, adm.passwordSalt, adm.passwordHash);
            if (ok) { matched = adm; break; }
        }
        if (!matched) {
            playBeep('error');
            const err = document.getElementById('archEditUnlockErr');
            if (err) { err.textContent = t('archEditWrongPass'); err.classList.remove('hidden'); }
            return;
        }
        verifiedEditorAdmin = { name: matched.name, role: matched.role };
        archiveEditUnlocked = true;
        window.closeArchiveEditUnlockModal();
        playBeep('complete');
        showToast(t('toastEditUnlocked'), 'success');
        const sess = getTargetSession();
        if (sess) refreshOpenReportUI(sess);
    };

    window.finishArchiveEditMode = function () {
        archiveEditUnlocked = false;
        const sess = getTargetSession();
        if (sess) refreshOpenReportUI(sess);
        showToast(t('toastEditFinished'), 'info');
    };

    window.openArchiveItemEditModal = function (itemId) {
        const sess = getTargetSession();
        if (!sess || !archiveEditUnlocked) return;
        const it = (sess.items || []).find(x => x.id === itemId);
        if (!it) return;
        editingArchiveItemId = itemId;
        document.getElementById('aeName').value = it.name || '';
        document.getElementById('aeBarcode').value = it.barcode || '';
        document.getElementById('aePrice').value = Number(it.price || 0);
        document.getElementById('aeExpected').value = Number(it.expectedQty || 0);
        document.getElementById('aeScanned').value = Number(it.scannedQty || 0);
        document.getElementById('aeReserved').value = Number(it.reservedQty || 0);
        document.getElementById('aeComment').value = '';
        document.getElementById('archiveItemEditModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('aeScanned')?.focus(), 50);
    };
    window.closeArchiveItemEditModal = function () {
        document.getElementById('archiveItemEditModal')?.classList.add('hidden');
    };

    window.saveArchiveItemEdit = async function () {
        const sess = getTargetSession();
        if (!sess || !archiveEditUnlocked) return;
        const it = (sess.items || []).find(x => x.id === editingArchiveItemId);
        if (!it) return;

        const newName = (document.getElementById('aeName')?.value || '').trim();
        if (!newName) { showToast(t('toastEnterItemName'), 'warning'); return; }
        const newBarcode = cleanBarcodeValue(document.getElementById('aeBarcode')?.value || '');
        const newPrice = cleanNumberValue(document.getElementById('aePrice')?.value || 0);
        const newExp = Math.max(0, Math.round(cleanNumberValue(document.getElementById('aeExpected')?.value || 0)));
        const newScan = Math.max(0, Math.round(cleanNumberValue(document.getElementById('aeScanned')?.value || 0)));
        const newRes = Math.max(0, Math.round(cleanNumberValue(document.getElementById('aeReserved')?.value || 0)));
        const comment = (document.getElementById('aeComment')?.value || '').trim();

        const qtyChanges = [];
        const metaChanges = [];
        if (newScan !== Number(it.scannedQty || 0)) qtyChanges.push(`${t('lblFactShort')}: ${it.scannedQty || 0} → ${newScan}`);
        if (newExp !== Number(it.expectedQty || 0)) qtyChanges.push(`${t('lblPlanShort')}: ${it.expectedQty || 0} → ${newExp}`);
        if (newRes !== Number(it.reservedQty || 0)) qtyChanges.push(`${t('lblResShort')}: ${it.reservedQty || 0} → ${newRes}`);
        if (newName !== it.name) metaChanges.push(`${t('lblNameDiff')}: ${it.name} → ${newName}`);
        if (newPrice !== Number(it.price || 0)) metaChanges.push(`${t('lblPriceDiff')}: ${it.price || 0} → ${newPrice}`);
        if (newBarcode !== (it.barcode || '')) metaChanges.push(`${t('lblBarcodeDiff')}: ${it.barcode || '—'} → ${newBarcode || '—'}`);

        const oldName = it.name;
        it.name = newName;
        it.barcode = newBarcode;
        it.price = newPrice;
        it.expectedQty = newExp;
        it.scannedQty = newScan;
        it.reservedQty = newRes;

        if (qtyChanges.length || metaChanges.length || comment) {
            const actionKey = metaChanges.length ? 'actItemEdited' : qtyChanges.length ? 'actQtyChanged' : 'actCommentAdded';
            const detail = `${oldName}: ${[...qtyChanges, ...metaChanges].join(', ')}`;
            appendEditHistory(sess, actionKey, detail, comment);
        }

        recalcSessionTotals(sess);
        await saveState(true);
        window.closeArchiveItemEditModal();
        refreshOpenReportUI(sess);
        if (activeTabName === 'archive') renderArchiveWorkspace();
        playBeep('complete');
        showToast(t('toastItemUpdated'), 'success');
    };

    window.openArchiveItemDeleteModal = function (itemId) {
        const sess = getTargetSession();
        if (!sess || !archiveEditUnlocked) return;
        const it = (sess.items || []).find(x => x.id === itemId);
        if (!it) return;
        deletingArchiveItemId = itemId;
        document.getElementById('adItemName').textContent = it.name;
        document.getElementById('adComment').value = '';
        document.getElementById('archiveItemDeleteModal')?.classList.remove('hidden');
    };
    window.closeArchiveItemDeleteModal = function () {
        document.getElementById('archiveItemDeleteModal')?.classList.add('hidden');
    };

    window.confirmArchiveItemDelete = async function () {
        const sess = getTargetSession();
        if (!sess || !archiveEditUnlocked) return;
        const it = (sess.items || []).find(x => x.id === deletingArchiveItemId);
        if (!it) return;
        const comment = (document.getElementById('adComment')?.value || '').trim();
        sess.items = (sess.items || []).filter(x => x.id !== deletingArchiveItemId);
        appendEditHistory(sess, 'actItemDeleted', `${t('actItemDeleted')}: ${it.name}`, comment);
        recalcSessionTotals(sess);
        await saveState(true);
        window.closeArchiveItemDeleteModal();
        refreshOpenReportUI(sess);
        if (activeTabName === 'archive') renderArchiveWorkspace();
        playBeep('overstock');
        showToast(t('toastItemDeleted'), 'info');
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeArchiveEditUnlockModal();
            window.closeArchiveItemEditModal();
            window.closeArchiveItemDeleteModal();
        }
    });
})();
