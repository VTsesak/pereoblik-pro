// =========================================================================
// PEREOBLIK PRO v1.2.0 — ФІНАЛЬНІ ШТРИХИ
// 1. Обов'язковий екран входу / вибору користувача при кожному запуску
// 2. Рольові кнопки завершення переобліку (Зберегти vs Остаточно закрити)
// 3. Вбудована двомовна інструкція «від А до Я» (пошук + зміст)
// 4. Реєстрація бізнесу (Назва + Логотип) у звітах, PDF, Excel та етикетках
// =========================================================================

(function () {
    'use strict';

    const POLISH_I18N = {
        uk: {
            guideBtnTitle: 'Інструкція користувача (від А до Я)',
            loginSub: 'Вхід у систему',
            loginBackBtn: '← Інший користувач',
            bizCardTitle: '🏪 Мій бізнес',
            bizCardSubtitle: 'Назва та логотип автоматично додаються у звіти, PDF, Excel та етикетки.',
            onbBizTitle: 'Крок 1: Ваш бізнес / магазин',
            onbBizSubtitle: 'Назва та логотип будуть автоматично підставлятися у звіти, PDF, Excel та друковані етикетки.',
            bizNameLabel: 'Назва бізнесу / магазину *',
            bizNamePh: 'Напр. Магазин Здоров’я',
            bizUploadLogo: '📷 Логотип',
            bizRemoveLogo: 'Видалити лого',
            onbNextStepBtn: 'Далі → Створити Адміністратора',
            bizErrName: 'Введіть назву бізнесу / магазину!',
            bizSavedToast: 'Профіль бізнесу оновлено!',
            repSaveOnlyBtn: '💾 Зберегти',
            repStaffSaveHint: 'Остаточне закриття доступне лише Адміністратору. Збережіть результат на перевірку:',
            repSavedForReview: 'Переоблік «{title}» збережено на перевірку!',
            repCloseSectionTitle: '🔒 Підтвердження закриття переобліку',
            signedInRefreshToast: 'Ви увійшли як {name} ({role}). Усі дані оновлено.',
            switchingSavedToast: 'Усі дані збережено. Оберіть користувача для входу.',
            repSavedAndClearedToast: 'Переоблік збережено в архів. Екран очищено для нової роботи.',
            catDeleteConfirmMsg: 'Видалити товар «{name}» з каталогу?',
            usrResetPhotoBtn: 'Скинути фото',
            usrDeleteBtn: 'Видалити',
            usrDeleteConfirmMsg: 'Видалити користувача «{name}»?',
            usrLastAdminWarn: 'Неможливо видалити або понизити останнього єдиного Адміністратора!',
            usrDeletedToast: 'Користувача видалено.',
            usrUpdatedToast: 'Профіль користувача оновлено!'
        },
        en: {
            guideBtnTitle: 'User guide (A to Z)',
            loginSub: 'Sign in',
            loginBackBtn: '← Another user',
            bizCardTitle: '🏪 My Business',
            bizCardSubtitle: 'Name & logo are automatically added to reports, PDF, Excel, and labels.',
            onbBizTitle: 'Step 1: Your Business / Store',
            onbBizSubtitle: 'Your store name and logo will automatically appear on reports, PDFs, Excel exports, and printed labels.',
            bizNameLabel: 'Business / store name *',
            bizNamePh: 'e.g. Health Store',
            bizUploadLogo: '📷 Logo',
            bizRemoveLogo: 'Remove logo',
            onbNextStepBtn: 'Next → Create Administrator',
            bizErrName: 'Please enter your business / store name!',
            bizSavedToast: 'Business profile updated!',
            repSaveOnlyBtn: '💾 Save',
            repStaffSaveHint: 'Permanent locking is restricted to Administrators. Save your progress for review:',
            repSavedForReview: 'Stocktake “{title}” saved for review!',
            repCloseSectionTitle: '🔒 Confirm closing stocktake',
            signedInRefreshToast: 'Signed in as {name} ({role}). All data refreshed.',
            switchingSavedToast: 'All data saved. Select a user to sign in.',
            repSavedAndClearedToast: 'Stocktake saved to archive. Screen cleared for new work.',
            catDeleteConfirmMsg: 'Delete product “{name}” from catalog?',
            usrResetPhotoBtn: 'Reset photo',
            usrDeleteBtn: 'Delete',
            usrDeleteConfirmMsg: 'Delete user “{name}”?',
            usrLastAdminWarn: 'Cannot delete or demote the last remaining Administrator!',
            usrDeletedToast: 'User deleted.',
            usrUpdatedToast: 'User profile updated!'
        }
    };

    Object.assign(I18N.uk, POLISH_I18N.uk);
    Object.assign(I18N.en, POLISH_I18N.en);

    DEFAULT_SETTINGS.business = { name: '', logoDataUrl: '' };
    let onbBizLogoData = '';
    let loginSelectedUserId = null;

    function getBiz() {
        if (!appSettings.business || typeof appSettings.business !== 'object') {
            appSettings.business = { name: '', logoDataUrl: '' };
        }
        return appSettings.business;
    }

    function getUsersSafe() {
        return Array.isArray(appSettings.users) ? appSettings.users : [];
    }

    function getActiveUserSafe() {
        const users = getUsersSafe();
        return users.find(u => u.id === appSettings.activeUserId && u.active !== false) ||
               users.find(u => u.active !== false) ||
               null;
    }

    function isAdminSafe() {
        const u = getActiveUserSafe();
        return !u || u.role === 'admin';
    }

    function resizeLogo(file, maxSize = 180) {
        return new Promise((resolve) => {
            if (!file) { resolve(''); return; }
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const c = document.createElement('canvas');
                    const sc = Math.min(maxSize / img.width, maxSize / img.height, 1);
                    c.width = Math.round(img.width * sc);
                    c.height = Math.round(img.height * sc);
                    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                    resolve(c.toDataURL('image/png'));
                };
                img.onerror = () => resolve('');
                img.src = e.target.result;
            };
            reader.onerror = () => resolve('');
            reader.readAsDataURL(file);
        });
    }

    // ---------------------------------------------------------------------
    // 1. БІЗНЕС-ПРОФІЛЬ У МАЙСТРІ ПЕРШОГО ЗАПУСКУ ТА НАЛАШТУВАННЯХ
    // ---------------------------------------------------------------------
    window.handleOnboardingBizLogo = async function (event) {
        const file = event.target.files?.[0];
        if (!file) return;
        onbBizLogoData = await resizeLogo(file);
        const prev = document.getElementById('onbBizLogoPreview');
        if (prev && onbBizLogoData) {
            prev.innerHTML = `<img src="${onbBizLogoData}" class="w-full h-full object-contain">`;
        }
    };

    window.skipOnboardingBizLogo = function () {
        onbBizLogoData = '';
        const inp = document.getElementById('onbBizLogoInput');
        if (inp) inp.value = '';
        const prev = document.getElementById('onbBizLogoPreview');
        if (prev) prev.innerHTML = '🏪';
    };

    window.goToOnboardingAdminStep = function () {
        const bizName = (document.getElementById('onbBizName')?.value || '').trim();
        const errEl = document.getElementById('onbBizErrorText');
        if (!bizName) {
            if (errEl) { errEl.textContent = t('bizErrName'); errEl.classList.remove('hidden'); }
            return;
        }
        if (errEl) errEl.classList.add('hidden');
        appSettings.business = { name: bizName, logoDataUrl: onbBizLogoData || '' };
        document.getElementById('onbStepBusiness')?.classList.add('hidden');
        document.getElementById('onbStepForm')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('onbAdminName')?.focus(), 80);
    };

    window.handleAdminBizLogo = async function (event) {
        if (!isAdminSafe()) return;
        const file = event.target.files?.[0];
        if (!file) return;
        const data = await resizeLogo(file);
        if (data) {
            getBiz().logoDataUrl = data;
            renderBusinessSettingsCard();
        }
    };

    window.clearAdminBizLogo = function () {
        if (!isAdminSafe()) return;
        getBiz().logoDataUrl = '';
        renderBusinessSettingsCard();
    };

    window.saveAdminBusinessProfile = async function () {
        if (!isAdminSafe()) { showToast(t('setAdminOnlyHint'), 'error'); return; }
        const name = (document.getElementById('adminBizNameInput')?.value || '').trim();
        if (!name) { showToast(t('bizErrName'), 'warning'); return; }
        getBiz().name = name;
        await saveState(true);
        applyBusinessBrandingToHeader();
        showToast(t('bizSavedToast'), 'success');
    };

    function renderBusinessSettingsCard() {
        const biz = getBiz();
        const nameIn = document.getElementById('adminBizNameInput');
        const prev = document.getElementById('adminBizLogoPreview');
        const act = document.getElementById('adminBizActions');
        const admin = isAdminSafe();
        if (nameIn) { nameIn.value = biz.name || ''; nameIn.disabled = !admin; }
        if (prev) {
            prev.innerHTML = biz.logoDataUrl
                ? `<img src="${escapeHtml(biz.logoDataUrl)}" class="w-full h-full object-contain">`
                : '🏪';
        }
        if (act) act.classList.toggle('hidden', !admin);
    }

    function applyBusinessBrandingToHeader() {
        const biz = getBiz();
        const sub = document.getElementById('activeSessionSubtitle');
        if (sub && !currentSessionMeta.title && biz.name) {
            sub.textContent = biz.name;
        }
    }

    // ---------------------------------------------------------------------
    // 2. ОБОВ'ЯЗКОВИЙ ЕКРАН ВХОДУ ПРИ КОЖНОМУ ЗАПУСКУ
    // ---------------------------------------------------------------------
    function syncLoginLangBtns() {
        const lang = getLang();
        const u = document.getElementById('loginLangUk');
        const e = document.getElementById('loginLangEn');
        const a = 'px-2 py-1 rounded-lg text-[10px] font-extrabold cursor-pointer bg-blue-600 text-white';
        const i = 'px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer text-sub';
        if (u) u.className = lang === 'uk' ? a : i;
        if (e) e.className = lang === 'en' ? a : i;
    }

    function renderLoginSelectedCard(u) {
        const card = document.getElementById('loginSelectedUserCard');
        if (!card || !u) return;
        const initials = String(u.name || '?').trim().split(/\s+/).map(p => p[0] || '').slice(0, 2).join('').toUpperCase();
        const avatar = u.avatarDataUrl
            ? `<img src="${escapeHtml(u.avatarDataUrl)}" class="w-11 h-11 rounded-full object-cover ring-2 ring-white/40">`
            : `<span class="w-11 h-11 rounded-full ${u.role === 'admin' ? 'bg-gradient-to-br from-indigo-600 to-violet-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600'} text-white font-black text-sm flex items-center justify-center">${escapeHtml(initials)}</span>`;
        card.innerHTML = `${avatar}<div class="min-w-0"><div class="text-sm font-extrabold text-main truncate">${escapeHtml(u.name)}</div><div class="text-[11px] font-bold ${u.role === 'admin' ? 'text-indigo-600 dark:text-indigo-300' : 'text-emerald-600 dark:text-emerald-400'}">${u.role === 'admin' ? t('roleAdmin') : t('roleStaff')}</div></div>`;
    }

    window.showLoginProfilePicker = function () {
        const activeUsers = getUsersSafe().filter(u => u.active !== false);
        const picker = document.getElementById('loginProfilePicker');
        const pwStep = document.getElementById('loginPasswordStep');
        if (!picker || !pwStep) return;
        picker.innerHTML = activeUsers.map(u => {
            const initials = String(u.name || '?').trim().split(/\s+/).map(p => p[0] || '').slice(0, 2).join('').toUpperCase();
            const avatar = u.avatarDataUrl
                ? `<img src="${escapeHtml(u.avatarDataUrl)}" class="w-10 h-10 rounded-full object-cover">`
                : `<span class="w-10 h-10 rounded-full ${u.role === 'admin' ? 'bg-gradient-to-br from-indigo-600 to-violet-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600'} text-white font-black text-xs flex items-center justify-center">${escapeHtml(initials)}</span>`;
            return `<button type="button" onclick="selectLoginProfile('${u.id}')" class="btn-interactive w-full p-3 rounded-2xl bg-muted-theme hover:bg-blue-500/12 border border-theme hover:border-blue-500/50 flex items-center gap-3 text-left cursor-pointer">${avatar}<div class="min-w-0"><div class="text-xs font-extrabold text-main truncate">${escapeHtml(u.name)}</div><div class="text-[10px] font-bold ${u.role === 'admin' ? 'text-indigo-600 dark:text-indigo-300' : 'text-emerald-600 dark:text-emerald-400'}">${u.role === 'admin' ? t('roleAdmin') : t('roleStaff')}</div></div></button>`;
        }).join('');
        picker.classList.remove('hidden');
        pwStep.classList.add('hidden');
    };

    window.selectLoginProfile = function (userId) {
        const u = getUsersSafe().find(x => x.id === userId && x.active !== false);
        if (!u) return;
        loginSelectedUserId = u.id;
        renderLoginSelectedCard(u);
        document.getElementById('loginProfilePicker')?.classList.add('hidden');
        document.getElementById('loginPasswordStep')?.classList.remove('hidden');
        document.getElementById('loginBackToProfilesBtn')?.classList.toggle('hidden', getUsersSafe().filter(x => x.active !== false).length < 2);
        const err = document.getElementById('loginErrorText');
        if (err) err.classList.add('hidden');
        const inp = document.getElementById('loginPasswordInput');
        if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 60); }
    };

    function openLoginGateIfNeeded() {
        const activeUsers = getUsersSafe().filter(u => u.active !== false);
        if (!activeUsers.length) return;
        const biz = getBiz();
        const logoEl = document.getElementById('loginBizLogo');
        const nameEl = document.getElementById('loginBizName');
        if (logoEl) logoEl.src = biz.logoDataUrl || './vendor/app-icon.png';
        if (nameEl) nameEl.textContent = biz.name || t('appName');
        syncLoginLangBtns();

        const modal = document.getElementById('loginGateModal');
        if (!modal) return;
        modal.classList.remove('hidden');

        if (activeUsers.length === 1) {
            window.selectLoginProfile(activeUsers[0].id);
        } else {
            window.showLoginProfilePicker();
        }
    }

    function renderSettingsCurrentUserBadge() {
        const el = document.getElementById('settingsCurrentUserBadge');
        if (!el) return;
        const u = getActiveUserSafe();
        if (!u) { el.innerHTML = ''; return; }
        const initials = String(u.name || '?').trim().split(/\s+/).map(p => p[0] || '').slice(0, 2).join('').toUpperCase();
        const avatar = u.avatarDataUrl
            ? `<img src="${escapeHtml(u.avatarDataUrl)}" class="w-6 h-6 rounded-full object-cover shrink-0">`
            : `<span class="w-6 h-6 rounded-full ${u.role === 'admin' ? 'bg-indigo-600' : 'bg-emerald-600'} text-white font-black text-[10px] flex items-center justify-center shrink-0">${escapeHtml(initials)}</span>`;
        const roleTxt = u.role === 'admin' ? t('roleAdmin') : t('roleStaff');
        el.innerHTML = `${avatar}<span class="text-[11px] font-extrabold text-main truncate max-w-[120px]">${escapeHtml(u.name)}</span><span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${u.role === 'admin' ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'}">${escapeHtml(roleTxt)}</span>`;
    }

    window.initiateSafeUserSwitch = async function () {
        // 1) Атомарно зберігаємо всі поточні процеси та налаштування в pereoblik_db.json
        if (currentSessionMeta?.mode === 'eternal' && inventoryItems.length > 0 && typeof saveCurrentInventorySnapshot === 'function') {
            saveCurrentInventorySnapshot();
        } else if (typeof saveState === 'function') {
            await saveState(true);
        }

        // 2) Закриваємо всі відкриті модальні вікна та оверлеї попереднього користувача
        ['blindScannerOverlay', 'columnMapperModal', 'productFullCardModal', 'printLabelModal',
         'finalReportModal', 'addItemModal', 'confirmClearModal', 'catalogItemModal',
         'catalogStartModeModal', 'catalogSelectModal', 'eternalNewItemModal', 'eternalExitModal',
         'salesHistoryModal', 'guideModal', 'importInfoModal', 'userSwitchModal', 'userEditorModal',
         'archiveEditUnlockModal', 'archiveItemEditModal', 'archiveItemDeleteModal'].forEach(id => {
            document.getElementById(id)?.classList.add('hidden');
        });

        // 3) Скидаємо привілеї попереднього користувача до успішного нового входу
        appSettings.activeUserId = null;
        loginSelectedUserId = null;

        showToast(t('switchingSavedToast'), 'info');
        openLoginGateIfNeeded();
    };

    window.submitLoginGate = async function () {
        const u = getUsersSafe().find(x => x.id === loginSelectedUserId && x.active !== false);
        if (!u) return;
        const pass = document.getElementById('loginPasswordInput')?.value || '';
        let ok = false;
        if (isDesktopApp && window.desktopAPI.verifyPassword) {
            ok = await window.desktopAPI.verifyPassword(pass, u.passwordSalt, u.passwordHash);
        } else if (window.__v12Helpers?.verifyPassword) {
            ok = await window.__v12Helpers.verifyPassword(pass, u.passwordSalt, u.passwordHash);
        }
        const err = document.getElementById('loginErrorText');
        if (!ok) {
            playBeep('error');
            if (err) { err.textContent = t('userWrongPass'); err.classList.remove('hidden'); }
            return;
        }
        if (err) err.classList.add('hidden');

        // Перечитуємо актуальну базу з диска після входу нового користувача
        if (typeof loadState === 'function') await loadState();
        appSettings.activeUserId = u.id;
        await saveState(true);

        document.getElementById('loginGateModal')?.classList.add('hidden');
        applyTheme();
        applyLanguage();
        applyBusinessBrandingToHeader();
        renderSettingsCurrentUserBadge();
        switchAppModule('inventory');
        renderAll();
        if (typeof renderCatalogWorkspace === 'function') renderCatalogWorkspace();
        if (typeof renderStatsWorkspace === 'function') renderStatsWorkspace();
        if (typeof renderArchiveWorkspace === 'function') renderArchiveWorkspace();
        if (typeof renderSettingsWorkspace === 'function') renderSettingsWorkspace();

        const roleTxt = u.role === 'admin' ? t('roleAdmin') : t('roleStaff');
        playBeep('complete');
        showToast(t('signedInRefreshToast', { name: u.name, role: roleTxt }), 'success');
    };

    // ---------------------------------------------------------------------
    // 3. РОЛЬОВІ КНОПКИ ЗАВЕРШЕННЯ ПЕРЕОБЛІКУ (Зберегти vs Закрити)
    // ---------------------------------------------------------------------
    window.saveReportAsPaused = async function () {
        if (inventoryItems.length > 0) {
            const sessionId = currentSessionMeta.id || ('sess_' + Date.now());
            const title = currentSessionMeta.title || t('defaultSessionTitle', { date: new Date().toLocaleString() });
            const snap = {
                id: sessionId,
                title,
                status: 'paused',
                updatedAt: new Date().toISOString(),
                totalPositions: inventoryItems.length,
                matchedPositions: inventoryItems.filter(i => !i.isDiscontinued && ((Number(i.scannedQty || 0) + Number(i.reservedQty || 0)) === Number(i.expectedQty || 0))).length,
                totalExpectedUnits: inventoryItems.filter(i => !i.isDiscontinued).reduce((s, i) => s + Number(i.expectedQty || 0), 0),
                totalPickedUnits: inventoryItems.filter(i => !i.isDiscontinued).reduce((s, i) => s + Number(i.scannedQty || 0) + Number(i.reservedQty || 0), 0),
                auditLog: Array.isArray(currentSessionMeta.auditLog) ? JSON.parse(JSON.stringify(currentSessionMeta.auditLog)) : [],
                recentScans: Array.isArray(currentSessionMeta.recentScans) ? JSON.parse(JSON.stringify(currentSessionMeta.recentScans)) : [],
                items: JSON.parse(JSON.stringify(inventoryItems))
            };
            const idx = savedSessions.findIndex(s => s.id === sessionId);
            if (idx !== -1) savedSessions[idx] = snap; else savedSessions.unshift(snap);
        }

        // Обов'язково повністю очищаємо активний список і вимикаємо режим Вічне сканування
        inventoryItems = [];
        currentSessionMeta = { id: null, title: '', createdAt: null, mode: null, auditLog: [], recentScans: [] };
        lastScannedId = null;
        if (typeof window.closeFinalReportModal === 'function') window.closeFinalReportModal();
        await saveState(true);
        document.getElementById('eternalModeBadge')?.classList.add('hidden');
        document.getElementById('stopEternalBtn')?.classList.add('hidden');
        renderAll();
        if (typeof updateArchiveBadges === 'function') updateArchiveBadges();
        switchAppModule('inventory');
        playBeep('complete');
        showToast(t('repSavedAndClearedToast'), 'success');
    };

    const _origCompleteAndArchive = window.completeAndArchiveInventory;
    window.completeAndArchiveInventory = function () {
        if (typeof _origCompleteAndArchive === 'function') _origCompleteAndArchive();
        const admin = isAdminSafe();
        const lockBlock = document.getElementById('repAdminLockBlock');
        const staffHint = document.getElementById('repStaffOnlyHint');
        const saveBtn = document.getElementById('repFooterSaveBtn');
        if (lockBlock) lockBlock.classList.toggle('hidden', !admin);
        if (staffHint) staffHint.classList.toggle('hidden', admin);
        if (saveBtn) saveBtn.classList.remove('hidden');

        // Показ логотипа та назви бізнесу у підсумковому звіті
        injectBizBrandingIntoReportModal();
    };

    const _origOpenArchiveReport = window.openArchiveReport;
    window.openArchiveReport = function (sessionId) {
        if (typeof _origOpenArchiveReport === 'function') _origOpenArchiveReport(sessionId);
        document.getElementById('repFooterSaveBtn')?.classList.add('hidden');
        injectBizBrandingIntoReportModal();
    };

    function injectBizBrandingIntoReportModal() {
        const biz = getBiz();
        const logoBox = document.getElementById('repBizLogoBox');
        const nameLine = document.getElementById('repBizNameLine');
        if (logoBox) {
            if (biz.logoDataUrl) {
                logoBox.innerHTML = `<img src="${escapeHtml(biz.logoDataUrl)}" class="w-full h-full object-contain">`;
                logoBox.classList.remove('hidden');
            } else logoBox.classList.add('hidden');
        }
        if (nameLine) {
            if (biz.name) {
                nameLine.textContent = biz.name;
                nameLine.classList.remove('hidden');
            } else nameLine.classList.add('hidden');
        }
    }

    // Друк / PDF із назвою та логотипом бізнесу
    const _origPrintReport = window.printFinalReport;
    window.printFinalReport = function () {
        const biz = getBiz();
        if (!biz.name && !biz.logoDataUrl) {
            if (typeof _origPrintReport === 'function') _origPrintReport();
            return;
        }
        const origCreate = document.createElement.bind(document);
        document.createElement = (tag) => {
            const el = origCreate(tag);
            if (tag === 'iframe') {
                setTimeout(() => {
                    try {
                        const doc = el.contentWindow?.document;
                        if (doc && doc.body) {
                            const header = doc.createElement('div');
                            header.style.cssText = 'display:flex;align-items:center;gap:12px;margin-bottom:14px;padding-bottom:10px;border-bottom:2px solid #e2e8f0;';
                            header.innerHTML = `${biz.logoDataUrl ? `<img src="${biz.logoDataUrl}" style="width:44px;height:44px;object-fit:contain;border-radius:8px;">` : ''}<div style="font-size:18px;font-weight:900;color:#0f172a;">${escapeHtml(biz.name || '')}</div>`;
                            doc.body.insertBefore(header, doc.body.firstChild);
                        }
                    } catch (_) {}
                }, 20);
            }
            return el;
        };
        try {
            if (typeof _origPrintReport === 'function') _origPrintReport();
        } finally {
            document.createElement = origCreate;
        }
    };

    // Експорт в Excel із назвою бізнесу в першому рядку
    const _origExportReportExcel = window.exportReportToExcel;
    window.exportReportToExcel = function (discrepanciesOnly = false) {
        const biz = getBiz();
        if (!biz.name) {
            if (typeof _origExportReportExcel === 'function') _origExportReportExcel(discrepanciesOnly);
            return;
        }
        const origWrite = XLSX.writeFile.bind(XLSX);
        XLSX.writeFile = (wb, fname) => {
            try {
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
                rows.unshift([`${biz.name} — ${new Date().toLocaleString()}`]);
                wb.Sheets[wb.SheetNames[0]] = XLSX.utils.aoa_to_sheet(rows);
            } catch (_) {}
            return origWrite(wb, fname);
        };
        try {
            if (typeof _origExportReportExcel === 'function') _origExportReportExcel(discrepanciesOnly);
        } finally {
            XLSX.writeFile = origWrite;
        }
    };

    // Логотип/назва бізнесу на друкованих етикетках
    const _origBuildLabel = window.buildLabelInnerHtml;
    if (typeof _origBuildLabel === 'function') {
        window.buildLabelInnerHtml = function (item, size) {
            const inner = _origBuildLabel(item, size);
            const biz = getBiz();
            if (!biz.name) return inner;
            return `<div style="width:100%;font-size:9px;font-weight:800;letter-spacing:0.5px;text-transform:uppercase;color:#334155;border-bottom:1px solid #cbd5e1;padding-bottom:2px;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(biz.name)}</div>${inner}`;
        };
    }

    // ---------------------------------------------------------------------
    // 4. ВБУДОВАНА ІНСТРУКЦІЯ «ВІД А ДО Я» (ПОШУК + ЗМІСТ)
    // ---------------------------------------------------------------------
    window.openGuideModal = function () {
        const sIn = document.getElementById('guideSearchInput');
        if (sIn) sIn.value = '';
        renderGuideSections();
        document.getElementById('guideModal')?.classList.remove('hidden');
    };
    window.closeGuideModal = function () {
        document.getElementById('guideModal')?.classList.add('hidden');
    };
    window.scrollToGuideSection = function (id) {
        const el = document.getElementById(`guide_sec_${id}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    window.renderGuideSections = function () {
        const data = (window.PEREOBLIK_GUIDE && window.PEREOBLIK_GUIDE[getLang()]) || window.PEREOBLIK_GUIDE?.uk;
        if (!data) return;
        document.getElementById('guideModalTitle').textContent = data.title;
        const sIn = document.getElementById('guideSearchInput');
        if (sIn) sIn.placeholder = data.searchPh;
        const q = (sIn?.value || '').trim().toLowerCase();

        const filtered = q
            ? data.sections.filter(sec => (sec.title + ' ' + sec.body).toLowerCase().includes(q))
            : data.sections;

        const toc = document.getElementById('guideTocNav');
        if (toc) {
            toc.innerHTML = data.sections.map(sec =>
                `<button type="button" onclick="scrollToGuideSection('${sec.id}')" class="px-2.5 py-1 rounded-lg bg-muted-theme hover:bg-blue-500/15 border border-theme text-[11px] font-bold text-main cursor-pointer">${sec.icon} ${escapeHtml(sec.title.replace(/^\d+\.\s*/, ''))}</button>`
            ).join('');
        }

        const body = document.getElementById('guideContentBody');
        if (!body) return;
        if (!filtered.length) {
            body.innerHTML = `<div class="py-10 text-center text-dim font-bold">${data.noResults}</div>`;
            return;
        }
        body.innerHTML = filtered.map(sec => `
            <article id="guide_sec_${sec.id}" class="p-4 rounded-2xl bg-muted-theme border border-theme space-y-2">
                <h4 class="text-sm font-extrabold text-main flex items-center gap-2"><span>${sec.icon}</span><span>${escapeHtml(sec.title)}</span></h4>
                <div class="text-xs text-sub space-y-1.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-black/10 [&_code]:dark:bg-white/10 [&_code]:font-mono [&_code]:text-[11px]">${sec.body}</div>
            </article>`).join('');
    };

    // ---------------------------------------------------------------------
    // 5. ПЕРЕХОПЛЕННЯ НАЛАШТУВАНЬ, МОВИ ТА СТАРТУ
    // ---------------------------------------------------------------------
    const _origRenderSettings2 = window.renderSettingsWorkspace;
    window.renderSettingsWorkspace = async function () {
        renderBusinessSettingsCard();
        renderSettingsCurrentUserBadge();
        if (typeof _origRenderSettings2 === 'function') await _origRenderSettings2();
    };

    const _origApplyLang2 = window.applyLanguage;
    window.applyLanguage = function () {
        if (typeof _origApplyLang2 === 'function') _origApplyLang2();
        syncLoginLangBtns();
        applyBusinessBrandingToHeader();
        if (!document.getElementById('guideModal')?.classList.contains('hidden')) {
            renderGuideSections();
        }
    };

    // При скиданні пароля через Recovery Key також закриваємо Login Gate
    const _origSubmitRecReset = window.submitRecoveryReset;
    if (typeof _origSubmitRecReset === 'function') {
        window.submitRecoveryReset = async function () {
            await _origSubmitRecReset();
            const modalOpen = !document.getElementById('recoveryResetModal')?.classList.contains('hidden');
            if (!modalOpen) {
                document.getElementById('loginGateModal')?.classList.add('hidden');
            }
        };
    }

    window.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            applyBusinessBrandingToHeader();
            const users = getUsersSafe();
            if (users.length > 0) {
                // ОБОВ'ЯЗКОВИЙ екран входу при кожному запуску
                openLoginGateIfNeeded();
            } else {
                // Якщо це перший запуск — показуємо Крок 1 (Бізнес / Магазин)
                document.getElementById('onbStepBusiness')?.classList.remove('hidden');
                document.getElementById('onbStepForm')?.classList.add('hidden');
                setTimeout(() => document.getElementById('onbBizName')?.focus(), 100);
            }
        }, 160);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') window.closeGuideModal();
        });
    });
})();
