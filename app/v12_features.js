// =========================================================================
// PEREOBLIK PRO v1.2.0 — БІЗНЕС-МОДУЛЬ
// Ролі та безпека, Зняті товари, Audit Log, Сліпий переоблік,
// Множник *N (F4), Останні 5 піків + Ctrl+Z, Фінансовий звіт,
// Топ проблемних товарів, Друга папка бекапів, Crash Recovery, UA/EN.
// =========================================================================

(function () {
    'use strict';

    // ---------------------------------------------------------------------
    // 1. РОЗШИРЕННЯ СЛОВНИКА I18N (UA / EN)
    // ---------------------------------------------------------------------
    const EXTRA_I18N = {
        uk: {
            roleAdmin: 'Адміністратор',
            roleStaff: 'Працівник',
            switchUser: 'Змінити користувача',
            logoutSwitch: '🔄 Перемкнути',
            btnFinish: '✅ Завершити переоблік',
            btnFinishTitle: 'Переглянути підсумковий звіт та закрити переоблік',
            // Onboarding
            onbTitle: 'Ласкаво просимо до Переоблік PRO v1.2.0',
            onbSubtitle: 'Створіть перший обліковий запис Адміністратора (Директора) для захисту ревізій та налаштувань безпеки.',
            onbNameLabel: 'Ім’я / ПІБ Адміністратора *',
            onbNamePh: 'Напр. Вадим Цесак',
            onbPhotoLabel: 'Фото / аватар (необов’язково)',
            onbPassLabel: 'Пароль Адміністратора *',
            onbPassConfirmLabel: 'Підтвердіть пароль *',
            onbCreateBtn: '🚀 Створити Адміністратора та почати',
            onbErrName: 'Введіть ім’я Адміністратора!',
            onbErrPassLen: 'Пароль має містити щонайменше 4 символи!',
            onbErrPassMatch: 'Паролі не співпадають!',
            // User switch
            userSwitchTitle: 'Перемикання користувача',
            userSwitchSub: 'Оберіть обліковий запис та введіть пароль для входу.',
            userEnterPassPh: 'Введіть пароль...',
            userLoginBtn: 'Увійти',
            userWrongPass: 'Невірний пароль!',
            userInactive: 'Користувача вимкнено',
            userActiveNow: 'Активний зараз',
            // Settings: Users & Security
            setUsersTitle: '👥 Користувачі та доступ',
            setUsersSubtitle: 'Керування обліковими записами Адміністратора та Працівників. Паролі зберігаються у вигляді SHA-256 хешу із сіллю.',
            setAddUserBtn: '+ Додати користувача',
            setEditProfileBtn: '✏️ Редагувати профіль',
            setEnableUser: 'Увімкнути',
            setDisableUser: 'Вимкнути',
            setAdminOnlyHint: '🔒 Зміна налаштувань безпеки, користувачів і режиму сліпого переобліку доступна лише Адміністратору.',
            setUserNamePh: 'ПІБ користувача',
            setUserPassPh: 'Пароль (мін. 4 символи)',
            setUserCurPassPh: 'Поточний пароль',
            setUserNewPassPh: 'Новий пароль (необов’язково)',
            setSaveUserBtn: '💾 Зберегти',
            setBlindTitle: '👁 Сліпий переоблік (Анти-підглядання)',
            setBlindDesc: 'Коли ввімкнено, працівник не бачить колонки «По базі» та «Різниця». Розбіжності видно лише Адміністратору у фінальному звіті.',
            setSecondBackupTitle: '☁️ Друга (додаткова) папка бекапів',
            setSecondBackupDesc: 'Дзеркальне копіювання архівів (наприклад, Google Drive, OneDrive або флешка) для 10-річної надійності.',
            setSecondBackupNone: 'Не обрано',
            setChooseFolderBtn: '📂 Обрати папку',
            setClearFolderBtn: '✕ Скинути',
            setOpenFolderBtn: '↗ Відкрити',
            setSecondarySaved: 'Другу папку бекапів збережено!',
            // Discontinued
            thDiscontinued: 'Знятий',
            filterDiscontinued: 'Зняті',
            statDiscontinuedLabel: 'Знято з обліку',
            statDiscontinuedHint: 'Поза прогресом',
            statusDiscontinued: 'Знятий з обліку',
            discModalTitle: '⚠️ Товар знято з обліку',
            discModalBody: 'Цей товар було знято з обліку. Поновити?',
            discRestoreBtn: '✅ Поновити (+{n} шт.)',
            discKeepBtn: 'Залишити знятим',
            toastDiscMarked: 'Позначено як «Знятий з обліку»: {name}',
            toastDiscUnmarked: 'Повернуто в активний облік: {name}',
            toastDiscRestored: 'Поновлено та додано +{n} шт.: {name}',
            // Multiplier *N
            multHint: 'Введіть *N або F4 для коробочного сканування',
            multModalTitle: 'Множник сканування (*N)',
            multModalSub: 'Наступний пік штрих-коду одразу додасть вказану кількість одиниць.',
            multApplyBtn: 'Застосувати множник',
            multResetBtn: 'Скинути (×1)',
            multActiveBadge: 'Множник: ×{n}',
            toastMultSet: 'Активовано множник ×{n} для наступного скану!',
            // Recent 5 scans + Undo
            recentTitle: 'Останні 5 піків:',
            recentEmpty: 'Ще немає сканувань у цій сесії.',
            btnUndoLast: '↩ Скасувати останній пік (Ctrl+Z)',
            srcScanner: 'Сканер',
            srcManual: 'Вручну',
            toastUndoDone: 'Скасовано останній пік: {name} (−{n})',
            toastUndoEmpty: 'Немає дій для скасування.',
            // Final Report & Close
            repTitle: 'Підсумковий звіт ревізії',
            repSubtitleReadOnly: 'Режим «Тільки читання» — закритий переоблік',
            repMetaDate: 'Дата:',
            repMetaConducted: 'Проводив:',
            repMetaClosedBy: 'Закрив (Адмін):',
            repMetaStorage: 'Зберігання:',
            repStorageTemp: '⏳ Тимчасовий (14 днів)',
            repStoragePerm: '🔒 Постійний (Ревізійний, 10–15+ років)',
            repFinTitle: '💰 Фінансовий підсумок «Власника»',
            repFinShortage: 'Сума недостачі',
            repFinOverstock: 'Сума пересорту',
            repFinNet: 'Чистий результат',
            repHonestyTitle: '🛡️ Індикатор чесності',
            repHonestyText: 'Відскановано сканером: {scan}% | Введено вручну: {manual}%',
            repDiscTableTitle: '⚠️ Проблемні позиції (лише розбіжності)',
            repNoDisc: 'Розбіжностей немає — ідеальний переоблік! 🎉',
            repAuditTitle: '📋 Журнал дій (Audit Log — лише для Адміна)',
            repAuditEmpty: 'Записів у журналі ще немає.',
            repPrintBtn: '🖨 Друк / PDF',
            repExportAllBtn: '📥 Експорт в Excel',
            repExportDiffBtn: '⚠️ Експорт тільки розбіжностей',
            repCloseSectionTitle: '🔐 Підтвердження закриття переобліку',
            repAdminPassLabel: 'Пароль Адміністратора для закриття:',
            repAdminPassPh: 'Введіть пароль Адміна...',
            repConfirmCloseBtn: '🔒 Остаточно закрити переоблік',
            repUnlockBtn: '🔓 Розблокувати (пароль Адміна)',
            repUnlockPromptTitle: 'Розблокувати закриту ревізію?',
            repUnlockPromptSub: 'Введіть пароль Адміністратора, щоб перевести переоблік у режим редагування.',
            repUnlockConfirmBtn: 'Розблокувати',
            repWrongAdminPass: 'Невірний пароль Адміністратора!',
            repClosedOk: 'Переоблік «{title}» захищено та закрито!',
            repUnlockedOk: 'Ревізію «{title}» розблоковано для редагування!',
            repPermProtected: '🔒 Постійний (Ревізійний) архів захищено від видалення!',
            repNeedAdminDelete: 'Видаляти записи архіву може лише Адміністратор!',
            repOpenReportBtn: '📄 Звіт',
            repTempExpireBadge: '⏳ {d} дн.',
            repPermBadge: '🔒 Ревізійний',
            repPurgeExpiredBtn: '🧹 Очистити прострочені тимчасові',
            repPurgedCount: 'Очищено тимчасових записів: {n}',
            // Blind mode banners
            blindModeActiveBanner: '👁 Увімкнено режим «Сліпий переоблік» — колонки «По базі» та «Різниця» приховані. Просто скануйте все на полиці.',
            blindHiddenCell: '•••',
            // Statistics: Top Problematic
            stProblemTitle: '⚠️ Топ проблемних товарів (стабільні недостачі)',
            stProblemSub: 'Позиції, які йдуть у недостачу кілька переобліків поспіль',
            stProblemEmpty: 'Стабільно проблемних позицій поки не виявлено.',
            thShortageSessions: 'Разів у недостачі',
            thTotalShortageUnits: 'Всього недостача (шт.)',
            thShortageLoss: 'Сума втрат',
            // Crash recovery
            crashTitle: '⚠️ Відновлення після нештатного завершення',
            crashDesc: 'Схоже, програму було закрито нештатно або вимкнули світло. Відновити незавершений переоблік з останнього піку?',
            crashRestoreBtn: '✅ Відновити переоблік',
            crashPauseBtn: '⏸ Зберегти в архів на паузу',
            // Hotkeys
            hotkeyF4: 'Множник *N',
            hotkeyCtrlZ: 'Скасувати пік',
            // Print Report labels
            printReportHeader: 'ПІДСУМКОВИЙ ЗВІТ ІНВЕНТАРИЗАЦІЇ',
            // Extra
            noAdminUsersErr: 'Не знайдено жодного активного Адміністратора!',
            // UI/UX Polish
            onbChoosePhoto: '📷 Обрати фото',
            onbSkipPhoto: 'Пропустити / Без фото',
            onbAddExtraChk: 'Додати також інших користувачів (працівників)',
            importInfoTitle: 'ℹ️ Формати файлів для імпорту',
            importInfoFormatsLabel: 'Підтримувані формати:',
            importInfoColsLabel: 'Приклад структури таблиці:',
            importInfoMapperHint: 'Після вибору файлу відкриється візуальний майстер співставлення колонок (Column Mapper), де ви зможете перевірити або змінити призначення кожного стовпця й зберегти шаблон під свою CRM.',
            recCreatedTitle: 'Збережіть ваш ключ відновлення',
            recCreatedSub: 'Цей унікальний ключ дозволить скинути пароль Адміністратора офлайн без втрати жодних переобліків.',
            recCopyBtn: '📋 Скопіювати',
            recSaveTxtBtn: '💾 Зберегти (.txt)',
            recDoneBtn: '✅ Готово, почати роботу',
            recForgotBtn: '🔑 Забули пароль?',
            recResetTitle: '🔑 Відновлення пароля Адміністратора',
            recResetSub: 'Введіть ключ відновлення (PRO-XXXX-XXXX-XXXX) та новий пароль. Усі дані залишаться недоторканими.',
            recResetBtn: 'Скинути пароль',
            recRegenBtn: '🔑 Новий ключ відновлення',
            recRegenTitle: '🔑 Генерація нового ключа',
            recRegenSub: 'Введіть поточний пароль Адміністратора для генерації нового ключа. Попередній стане недійсним.',
            recRegenConfirmBtn: 'Згенерувати',
            recCopiedToast: 'Ключ відновлення скопійовано!',
            recSavedToast: 'Ключ відновлення збережено у файл!',
            recWrongKey: 'Невірний ключ відновлення!',
            recResetOk: 'Пароль Адміністратора успішно оновлено!',
            toolbarEmpty: ''
        },
        en: {
            roleAdmin: 'Administrator',
            roleStaff: 'Staff',
            switchUser: 'Switch user',
            logoutSwitch: '🔄 Switch',
            btnFinish: '✅ Finish stocktake',
            btnFinishTitle: 'Open executive summary report and lock stocktake',
            onbTitle: 'Welcome to Pereoblik PRO v1.2.0',
            onbSubtitle: 'Create the first Administrator (Director) account to protect audits and security settings.',
            onbNameLabel: 'Administrator full name *',
            onbNamePh: 'e.g. John Doe',
            onbPhotoLabel: 'Photo / avatar (optional)',
            onbPassLabel: 'Administrator password *',
            onbPassConfirmLabel: 'Confirm password *',
            onbCreateBtn: '🚀 Create Administrator & Start',
            onbErrName: 'Please enter Administrator name!',
            onbErrPassLen: 'Password must be at least 4 characters!',
            onbErrPassMatch: 'Passwords do not match!',
            userSwitchTitle: 'Switch user',
            userSwitchSub: 'Select an account and enter your password to sign in.',
            userEnterPassPh: 'Enter password...',
            userLoginBtn: 'Sign in',
            userWrongPass: 'Incorrect password!',
            userInactive: 'Account disabled',
            userActiveNow: 'Active now',
            setUsersTitle: '👥 Users & Access Control',
            setUsersSubtitle: 'Manage Administrator and Staff accounts. Passwords are stored strictly as salted SHA-256 hashes.',
            setAddUserBtn: '+ Add user',
            setEditProfileBtn: '✏️ Edit profile',
            setEnableUser: 'Enable',
            setDisableUser: 'Disable',
            setAdminOnlyHint: '🔒 Changing security settings, users, and blind stocktake mode requires Administrator access.',
            setUserNamePh: 'Full name',
            setUserPassPh: 'Password (min 4 chars)',
            setUserCurPassPh: 'Current password',
            setUserNewPassPh: 'New password (optional)',
            setSaveUserBtn: '💾 Save',
            setBlindTitle: '👁 Blind stocktake (Anti-peek)',
            setBlindDesc: 'When enabled, staff cannot see “Expected” or “Diff” columns. Discrepancies are shown only to Admin in the final report.',
            setSecondBackupTitle: '☁️ Secondary backup folder',
            setSecondBackupDesc: 'Mirror backups automatically (e.g. Google Drive, OneDrive, or USB drive) for 10+ year safety.',
            setSecondBackupNone: 'Not selected',
            setChooseFolderBtn: '📂 Choose folder',
            setClearFolderBtn: '✕ Clear',
            setOpenFolderBtn: '↗ Open',
            setSecondarySaved: 'Secondary backup folder saved!',
            thDiscontinued: 'Disc.',
            filterDiscontinued: 'Discontinued',
            statDiscontinuedLabel: 'Discontinued',
            statDiscontinuedHint: 'Excluded from progress',
            statusDiscontinued: 'Discontinued',
            discModalTitle: '⚠️ Discontinued product',
            discModalBody: 'This product was marked as discontinued. Restore it?',
            discRestoreBtn: '✅ Restore (+{n} pcs)',
            discKeepBtn: 'Keep discontinued',
            toastDiscMarked: 'Marked as discontinued: {name}',
            toastDiscUnmarked: 'Returned to active stocktake: {name}',
            toastDiscRestored: 'Restored and added +{n} pcs: {name}',
            multHint: 'Type *N or press F4 for box scanning',
            multModalTitle: 'Scan multiplier (*N)',
            multModalSub: 'The next barcode scan will immediately add the specified quantity.',
            multApplyBtn: 'Apply multiplier',
            multResetBtn: 'Reset (×1)',
            multActiveBadge: 'Multiplier: ×{n}',
            toastMultSet: 'Multiplier ×{n} activated for next scan!',
            recentTitle: 'Last 5 scans:',
            recentEmpty: 'No scans yet in this session.',
            btnUndoLast: '↩ Undo last scan (Ctrl+Z)',
            srcScanner: 'Scanner',
            srcManual: 'Manual',
            toastUndoDone: 'Undid last scan: {name} (−{n})',
            toastUndoEmpty: 'Nothing to undo.',
            repTitle: 'Executive Stocktake Report',
            repSubtitleReadOnly: 'Read-only mode — locked stocktake',
            repMetaDate: 'Date:',
            repMetaConducted: 'Conducted by:',
            repMetaClosedBy: 'Closed by (Admin):',
            repMetaStorage: 'Retention:',
            repStorageTemp: '⏳ Temporary (14 days)',
            repStoragePerm: '🔒 Permanent (Audit, 10–15+ years)',
            repFinTitle: '💰 Owner Financial Summary',
            repFinShortage: 'Shortage amount',
            repFinOverstock: 'Overstock amount',
            repFinNet: 'Net result',
            repHonestyTitle: '🛡️ Honesty Indicator',
            repHonestyText: 'Scanned by barcode: {scan}% | Entered manually: {manual}%',
            repDiscTableTitle: '⚠️ Discrepancies only',
            repNoDisc: 'No discrepancies — perfect stocktake! 🎉',
            repAuditTitle: '📋 Audit Log (Admin only)',
            repAuditEmpty: 'No audit events recorded yet.',
            repPrintBtn: '🖨 Print / PDF',
            repExportAllBtn: '📥 Export Excel',
            repExportDiffBtn: '⚠️ Export discrepancies only',
            repCloseSectionTitle: '🔐 Confirm closing stocktake',
            repAdminPassLabel: 'Administrator password to lock:',
            repAdminPassPh: 'Enter Admin password...',
            repConfirmCloseBtn: '🔒 Lock & close stocktake',
            repUnlockBtn: '🔓 Unlock (Admin password)',
            repUnlockPromptTitle: 'Unlock closed stocktake?',
            repUnlockPromptSub: 'Enter Administrator password to reopen this stocktake for editing.',
            repUnlockConfirmBtn: 'Unlock',
            repWrongAdminPass: 'Invalid Administrator password!',
            repClosedOk: 'Stocktake “{title}” locked and archived!',
            repUnlockedOk: 'Stocktake “{title}” unlocked for editing!',
            repPermProtected: '🔒 Permanent (Audit) archives are protected from deletion!',
            repNeedAdminDelete: 'Only an Administrator can delete archive records!',
            repOpenReportBtn: '📄 Report',
            repTempExpireBadge: '⏳ {d}d left',
            repPermBadge: '🔒 Permanent',
            repPurgeExpiredBtn: '🧹 Clean expired temporary',
            repPurgedCount: 'Removed expired temporary records: {n}',
            blindModeActiveBanner: '👁 Blind stocktake mode is active — “Expected” and “Diff” columns are hidden. Just scan everything on the shelf.',
            blindHiddenCell: '•••',
            stProblemTitle: '⚠️ Top problematic products (repeated shortages)',
            stProblemSub: 'Items repeatedly showing shortages across multiple stocktakes',
            stProblemEmpty: 'No recurring shortage items detected yet.',
            thShortageSessions: 'Shortage sessions',
            thTotalShortageUnits: 'Total shortage (pcs)',
            thShortageLoss: 'Est. loss',
            crashTitle: '⚠️ Recovery after unexpected shutdown',
            crashDesc: 'The app may have closed unexpectedly. Would you like to recover the unfinished stocktake from the last scan?',
            crashRestoreBtn: '✅ Recover stocktake',
            crashPauseBtn: '⏸ Save to archive as paused',
            hotkeyF4: 'Multiplier *N',
            hotkeyCtrlZ: 'Undo scan',
            printReportHeader: 'EXECUTIVE STOCKTAKE REPORT',
            noAdminUsersErr: 'No active Administrator account found!',
            // UI/UX Polish
            onbChoosePhoto: '📷 Choose photo',
            onbSkipPhoto: 'Skip / No photo',
            onbAddExtraChk: 'Also add other users (staff)',
            importInfoTitle: 'ℹ️ Supported import formats',
            importInfoFormatsLabel: 'Supported formats:',
            importInfoColsLabel: 'Example table structure:',
            importInfoMapperHint: 'After selecting a file, the visual Column Mapper wizard will open so you can review or change every column and save a reusable CRM template.',
            recCreatedTitle: 'Save your recovery key',
            recCreatedSub: 'This unique key lets you reset the Administrator password offline without losing any stocktakes.',
            recCopyBtn: '📋 Copy',
            recSaveTxtBtn: '💾 Save (.txt)',
            recDoneBtn: '✅ Done, start working',
            recForgotBtn: '🔑 Forgot password?',
            recResetTitle: '🔑 Reset Administrator password',
            recResetSub: 'Enter your recovery key (PRO-XXXX-XXXX-XXXX) and a new password. All stocktake data stays intact.',
            recResetBtn: 'Reset password',
            recRegenBtn: '🔑 New recovery key',
            recRegenTitle: '🔑 Generate new recovery key',
            recRegenSub: 'Enter your current Administrator password to generate a new key. The previous key will stop working.',
            recRegenConfirmBtn: 'Generate',
            recCopiedToast: 'Recovery key copied!',
            recSavedToast: 'Recovery key saved to file!',
            recWrongKey: 'Invalid recovery key!',
            recResetOk: 'Administrator password updated successfully!',
            toolbarEmpty: ''
        }
    };

    Object.assign(I18N.uk, EXTRA_I18N.uk);
    Object.assign(I18N.en, EXTRA_I18N.en);

    // ---------------------------------------------------------------------
    // 2. СТАН V1.2.0 (КОРИСТУВАЧІ, МНОЖНИК, ІСТОРІЯ СКАНІВ, AUDIT LOG)
    // ---------------------------------------------------------------------
    DEFAULT_SETTINGS.blindMode = false;
    DEFAULT_SETTINGS.secondaryBackupDir = '';
    DEFAULT_SETTINGS.users = [];
    DEFAULT_SETTINGS.activeUserId = null;

    let pendingScanMultiplier = 1;
    let currentDiscontinuedScanCtx = null; // { itemId, fromBlindMode, mult }
    let currentReportSession = null;       // session object opened in #finalReportModal
    let currentReportIsClosing = false;
    let selectedSwitchUserId = null;
    let editingUserId = null;
    let onboardingAvatarData = '';
    let userFormAvatarData = '';
    let crashRecoveryDetected = false;

    function getUsers() {
        if (!Array.isArray(appSettings.users)) appSettings.users = [];
        return appSettings.users;
    }

    function getActiveUser() {
        const users = getUsers();
        if (!users.length) return null;
        return users.find(u => u.id === appSettings.activeUserId && u.active !== false) ||
               users.find(u => u.active !== false) ||
               users[0];
    }

    function isAdmin() {
        const u = getActiveUser();
        return !u || u.role === 'admin';
    }

    function isBlindActiveForCurrentUser() {
        return Boolean(appSettings.blindMode) && !isAdmin();
    }

    function getUserInitials(name) {
        const parts = String(name || '?').trim().split(/\s+/);
        return (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
    }

    function renderAvatarHtml(user, sizeCls = 'w-8 h-8 text-xs') {
        if (user && user.avatarDataUrl) {
            return `<img src="${escapeHtml(user.avatarDataUrl)}" alt="${escapeHtml(user.name)}" class="${sizeCls} rounded-full object-cover ring-2 ring-white/40 shrink-0">`;
        }
        const bg = user?.role === 'admin'
            ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white'
            : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white';
        return `<span class="${sizeCls} ${bg} rounded-full font-extrabold flex items-center justify-center uppercase shrink-0">${escapeHtml(getUserInitials(user?.name || 'A'))}</span>`;
    }

    // ---------------------------------------------------------------------
    // 3. КРИПТОГРАФІЯ (SHA-256 + СІЛЬ: Node crypto у Electron / Web Crypto)
    // ---------------------------------------------------------------------
    async function hashPassword(password, existingSalt = null) {
        if (isDesktopApp && window.desktopAPI.hashPassword) {
            return await window.desktopAPI.hashPassword(String(password), existingSalt);
        }
        // Web Crypto fallback (browser)
        const saltBytes = new Uint8Array(16);
        if (existingSalt) {
            for (let i = 0; i < saltBytes.length; i++) {
                saltBytes[i] = parseInt(existingSalt.substr(i * 2, 2), 16) || 0;
            }
        } else {
            crypto.getRandomValues(saltBytes);
        }
        const salt = existingSalt || Array.from(saltBytes).map(b => b.toString(16).padStart(2, '0')).join('');
        const encoded = new TextEncoder().encode(`${salt}:${String(password)}`);
        const digest = await crypto.subtle.digest('SHA-256', encoded);
        const hash = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
        return { hash, salt };
    }

    async function verifyPassword(password, salt, expectedHash) {
        if (isDesktopApp && window.desktopAPI.verifyPassword) {
            return await window.desktopAPI.verifyPassword(String(password), salt, expectedHash);
        }
        const res = await hashPassword(password, salt);
        return res.hash === expectedHash;
    }

    async function verifyAnyAdminPassword(password) {
        if (!password) return null;
        const admins = getUsers().filter(u => u.role === 'admin' && u.active !== false);
        for (const adm of admins) {
            const ok = await verifyPassword(password, adm.passwordSalt, adm.passwordHash);
            if (ok) return adm;
        }
        return null;
    }

    // ---------------------------------------------------------------------
    // 4. AUDIT LOG + ОСТАННІ 5 ПІКІВ
    // ---------------------------------------------------------------------
    function ensureSessionArrays() {
        if (!Array.isArray(currentSessionMeta.auditLog)) currentSessionMeta.auditLog = [];
        if (!Array.isArray(currentSessionMeta.recentScans)) currentSessionMeta.recentScans = [];
    }

    function addAuditEvent(action, detail, extra = {}) {
        ensureSessionArrays();
        const u = getActiveUser();
        currentSessionMeta.auditLog.unshift({
            id: 'aud_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            ts: new Date().toISOString(),
            userName: extra.userName || (u ? u.name : 'System'),
            userRole: extra.userRole || (u ? u.role : 'admin'),
            action,
            detail,
            source: extra.source || null,
            delta: extra.delta || 0,
            itemId: extra.itemId || null,
            itemName: extra.itemName || ''
        });
        if (currentSessionMeta.auditLog.length > 500) {
            currentSessionMeta.auditLog.length = 500;
        }
    }

    function pushRecentScan(item, delta, source) {
        ensureSessionArrays();
        currentSessionMeta.recentScans.unshift({
            id: 'scn_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            ts: new Date().toISOString(),
            itemId: item.id,
            itemName: item.name,
            delta,
            source // 'scanner' | 'manual'
        });
        if (currentSessionMeta.recentScans.length > 25) {
            currentSessionMeta.recentScans.length = 25;
        }
    }

    function renderRecentScansStrip() {
        const strip = document.getElementById('recentScansStrip');
        if (!strip) return;
        ensureSessionArrays();
        const last5 = currentSessionMeta.recentScans.slice(0, 5);
        if (!last5.length) {
            strip.innerHTML = `
                <div class="flex items-center justify-between gap-3 w-full">
                    <span class="text-xs text-dim font-medium">${t('recentTitle')} ${t('recentEmpty')}</span>
                    <button type="button" disabled class="px-2.5 py-1 rounded-lg bg-muted-theme border border-theme text-[11px] font-bold text-dim opacity-50 cursor-not-allowed">${t('btnUndoLast')}</button>
                </div>`;
            return;
        }
        const itemsHtml = last5.map((sc, idx) => {
            const tm = new Date(sc.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const srcBadge = sc.source === 'scanner'
                ? `<span class="px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-300 text-[10px] font-bold">${t('srcScanner')}</span>`
                : `<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold">${t('srcManual')}</span>`;
            return `
                <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-muted-theme border ${idx === 0 ? 'border-blue-500/40' : 'border-theme'} text-[11px] max-w-[210px] shrink-0">
                    ${srcBadge}
                    <span class="font-bold text-main truncate" title="${escapeHtml(sc.itemName)}">${escapeHtml(sc.itemName)}</span>
                    <span class="font-mono font-extrabold text-emerald-600 dark:text-emerald-400 shrink-0">+${sc.delta}</span>
                    <span class="text-[10px] text-dim shrink-0">${tm}</span>
                </div>`;
        }).join('');

        strip.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 w-full">
                <div class="flex items-center gap-2 overflow-x-auto pb-0.5 min-w-0 flex-1">
                    <span class="text-[11px] font-extrabold text-dim uppercase tracking-wider shrink-0">${t('recentTitle')}</span>
                    ${itemsHtml}
                </div>
                <button type="button" onclick="window.undoLastScan()" class="btn-interactive shrink-0 px-3 py-1.5 rounded-xl bg-rose-500/12 hover:bg-rose-500/22 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-bold cursor-pointer">${t('btnUndoLast')}</button>
            </div>`;
    }

    window.undoLastScan = function () {
        ensureSessionArrays();
        const last = currentSessionMeta.recentScans.shift();
        if (!last) {
            showToast(t('toastUndoEmpty'), 'warning');
            return;
        }
        const item = inventoryItems.find(i => i.id === last.itemId);
        if (item) {
            item.scannedQty = Math.max(0, Number(item.scannedQty || 0) - Number(last.delta || 1));
            lastScannedId = item.id;
            lastScannedStatus = getItemStatus(item);
        }
        addAuditEvent('undo', `${last.itemName} (−${last.delta})`, { itemId: last.itemId, itemName: last.itemName, delta: -last.delta, source: last.source });
        playBeep('shortage');
        showToast(t('toastUndoDone', { name: last.itemName, n: last.delta }), 'info');
        saveState();
        renderAll();
    };

    // ---------------------------------------------------------------------
    // 5. М'ЯКІ СУЧАСНІ ЗВУКИ В СТИЛІ APPLE / iOS (ЛИШЕ SINE ТА TRIANGLE)
    // ---------------------------------------------------------------------
    function playSoftTone(ctx, { freq, startOffset = 0, duration = 0.14, volume = 0.12, wave = 'sine', slideTo = null }) {
        const now = ctx.currentTime;
        const t0 = now + startOffset;
        const attack = 0.012;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, t0);
        if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration * 0.85);
        }
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(volume, t0 + attack);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + duration + 0.03);
    }

    window.playBeep = function (type, forcePlay = false) {
        if (!forcePlay && appSettings.soundEnabled === false) return;
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            if (!audioCtx) audioCtx = new AC();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const vol = Math.max(0.04, Math.min(1, Number(appSettings.soundVolume || 70) / 100));

            if (type === 'shortage') {
                // М'який теплий інтервал (C5 → E5)
                playSoftTone(audioCtx, { freq: 523.25, startOffset: 0, duration: 0.09, volume: 0.13 * vol, wave: 'sine' });
                playSoftTone(audioCtx, { freq: 659.25, startOffset: 0.06, duration: 0.13, volume: 0.11 * vol, wave: 'sine' });
            } else if (type === 'complete') {
                // Кристальний акорд-перелив у стилі Apple Pay (C5 → E5 → G5 → C6)
                playSoftTone(audioCtx, { freq: 523.25, startOffset: 0, duration: 0.22, volume: 0.11 * vol, wave: 'sine' });
                playSoftTone(audioCtx, { freq: 659.25, startOffset: 0.06, duration: 0.24, volume: 0.10 * vol, wave: 'sine' });
                playSoftTone(audioCtx, { freq: 783.99, startOffset: 0.12, duration: 0.28, volume: 0.10 * vol, wave: 'triangle' });
                playSoftTone(audioCtx, { freq: 1046.50, startOffset: 0.18, duration: 0.42, volume: 0.09 * vol, wave: 'sine' });
            } else if (type === 'overstock') {
                // М'яке подвійне попередження без різкого писку
                playSoftTone(audioCtx, { freq: 698.46, startOffset: 0, duration: 0.14, volume: 0.11 * vol, wave: 'triangle' });
                playSoftTone(audioCtx, { freq: 587.33, startOffset: 0.13, duration: 0.18, volume: 0.11 * vol, wave: 'triangle' });
            } else if (type === 'error' || type === 'discontinued') {
                // Спокійний низький оксамитовий подвійний тон (замість різкого square/sawtooth)
                playSoftTone(audioCtx, { freq: 293.66, startOffset: 0, duration: 0.16, volume: 0.15 * vol, wave: 'sine', slideTo: 246.94 });
                playSoftTone(audioCtx, { freq: 220.00, startOffset: 0.16, duration: 0.24, volume: 0.14 * vol, wave: 'sine', slideTo: 196.00 });
            }
        } catch (_) {}
    };

    // ---------------------------------------------------------------------
    // 6. СТАТУСИ ТОВАРІВ (З УРАХУВАННЯМ isDiscontinued)
    // ---------------------------------------------------------------------
    window.getItemStatus = function (item) {
        if (item && item.isDiscontinued) return 'discontinued';
        const expected = Number(item.expectedQty || 0);
        const totalFact = Number(item.scannedQty || 0) + Number(item.reservedQty || 0);
        if (totalFact === expected) return 'matched';
        if (totalFact > expected) return 'overstock';
        return 'shortage';
    };

    window.toggleItemDiscontinued = function (itemId) {
        const item = inventoryItems.find(i => i.id === itemId);
        if (!item) return;
        item.isDiscontinued = !item.isDiscontinued;
        addAuditEvent(item.isDiscontinued ? 'discontinued_on' : 'discontinued_off', item.name, { itemId: item.id, itemName: item.name });
        showToast(t(item.isDiscontinued ? 'toastDiscMarked' : 'toastDiscUnmarked', { name: item.name }), item.isDiscontinued ? 'warning' : 'success');
        saveState();
        renderAll();
    };

    // ---------------------------------------------------------------------
    // 7. МНОЖНИК *N (F4)
    // ---------------------------------------------------------------------
    function updateMultiplierBadges() {
        const badge = document.getElementById('multiplierBadge');
        const blindBadge = document.getElementById('blindMultiplierBadge');
        const text = t('multActiveBadge', { n: pendingScanMultiplier });
        [badge, blindBadge].forEach(el => {
            if (!el) return;
            if (pendingScanMultiplier > 1) {
                el.textContent = text;
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });
    }

    function setScanMultiplier(n) {
        const parsed = Math.max(1, Math.min(9999, Math.round(Number(n) || 1)));
        pendingScanMultiplier = parsed;
        updateMultiplierBadges();
        if (parsed > 1) {
            playBeep('shortage');
            showToast(t('toastMultSet', { n: parsed }), 'info');
        }
    }

    window.openMultiplierModal = function () {
        const modal = document.getElementById('multiplierModal');
        const input = document.getElementById('multiplierInput');
        if (!modal || !input) return;
        input.value = pendingScanMultiplier > 1 ? String(pendingScanMultiplier) : '';
        modal.classList.remove('hidden');
        setTimeout(() => { input.focus(); input.select(); }, 40);
    };

    window.closeMultiplierModal = function () {
        document.getElementById('multiplierModal')?.classList.add('hidden');
        focusScanner();
    };

    window.applyMultiplierFromModal = function () {
        const input = document.getElementById('multiplierInput');
        const val = parseInt(String(input?.value || '').replace(/[^0-9]/g, ''), 10);
        if (val >= 1) setScanMultiplier(val);
        window.closeMultiplierModal();
    };

    window.resetMultiplier = function () {
        setScanMultiplier(1);
        window.closeMultiplierModal();
    };

    // ---------------------------------------------------------------------
    // 8. ПЕРЕВИЗНАЧЕННЯ СКАНУВАННЯ ТА РУЧНИХ ЗМІН (AUDIT + *N + DISCONTINUED)
    // ---------------------------------------------------------------------
    window.processBarcodeScan = function (rawCode, fromBlindMode = false) {
        const raw = String(rawCode || '').trim();
        if (!raw) return;

        // Підтримка швидкого введення *N перед скануванням (напр. *20)
        const multMatch = raw.match(/^\*(\d{1,4})$/);
        if (multMatch) {
            setScanMultiplier(parseInt(multMatch[1], 10));
            return;
        }

        const code = cleanBarcodeValue(raw);
        if (!code) return;

        const found = inventoryItems.find(item => item.barcode && item.barcode.toLowerCase() === code.toLowerCase());
        if (!found) {
            playBeep('error');
            triggerScanFlash('error');
            if (fromBlindMode) {
                updateBlindScannerDisplay('error', t('blindNotFound'), t('blindBarcodeLabel', { code }));
            } else {
                showToast(t('toastNotFound', { code }), 'error');
                openAddItemModal(code);
            }
            return;
        }

        const mult = pendingScanMultiplier > 1 ? pendingScanMultiplier : 1;

        // Перевірка знятого товару
        if (found.isDiscontinued) {
            playBeep('discontinued');
            triggerScanFlash('error');
            currentDiscontinuedScanCtx = { itemId: found.id, fromBlindMode, mult };
            const nameEl = document.getElementById('discontinuedModalItemName');
            const restoreBtn = document.getElementById('discontinuedRestoreBtn');
            if (nameEl) nameEl.textContent = found.name;
            if (restoreBtn) restoreBtn.textContent = t('discRestoreBtn', { n: mult });
            document.getElementById('discontinuedScanModal')?.classList.remove('hidden');
            return;
        }

        applyScanToItem(found, mult, 'scanner', fromBlindMode);
        if (pendingScanMultiplier > 1) setScanMultiplier(1);
    };

    function applyScanToItem(found, delta, source, fromBlindMode = false) {
        found.scannedQty = Number(found.scannedQty || 0) + delta;
        found.manualScannedQty = Number(found.manualScannedQty || 0) + (source === 'manual' ? delta : 0);
        found.scannerScannedQty = Number(found.scannerScannedQty || 0) + (source === 'scanner' ? delta : 0);

        const status = getItemStatus(found);
        lastScannedId = found.id;
        lastScannedStatus = status;

        pushRecentScan(found, delta, source);
        addAuditEvent(source === 'scanner' ? 'scan' : 'manual_plus',
            `${found.name} (+${delta})`,
            { itemId: found.id, itemName: found.name, delta, source });

        const diff = (found.scannedQty + Number(found.reservedQty || 0)) - Number(found.expectedQty || 0);
        const blind = isBlindActiveForCurrentUser();

        if (blind) {
            playBeep('shortage');
            triggerScanFlash('shortage');
        } else {
            playBeep(status === 'matched' ? 'complete' : status === 'overstock' ? 'overstock' : 'shortage');
            triggerScanFlash(status);
        }

        if (fromBlindMode) {
            if (blind) {
                updateBlindScannerDisplay('shortage', found.name, `+${delta} (${t('thFact')}: ${found.scannedQty})`);
            } else {
                const statusLabel = status === 'matched'
                    ? t('blindMatched')
                    : status === 'overstock'
                        ? t('blindOverstock', { diff })
                        : t('blindLeft', { diff });
                updateBlindScannerDisplay(status, found.name, t('blindFactLine', { fact: found.scannedQty, exp: found.expectedQty, status: statusLabel }));
            }
        } else {
            const toastTxt = blind
                ? `+${delta}: ${found.name}`
                : t('toastScanAdded', { name: found.name, diff: diff > 0 ? '+' + diff : diff }).replace('+1:', `+${delta}:`);
            showToast(toastTxt, !blind && status === 'overstock' ? 'warning' : 'success');
        }

        saveState();
        renderAll();
    }

    window.confirmRestoreDiscontinued = function () {
        if (!currentDiscontinuedScanCtx) return;
        const { itemId, fromBlindMode, mult } = currentDiscontinuedScanCtx;
        const item = inventoryItems.find(i => i.id === itemId);
        document.getElementById('discontinuedScanModal')?.classList.add('hidden');
        currentDiscontinuedScanCtx = null;
        if (!item) return;

        item.isDiscontinued = false;
        addAuditEvent('discontinued_restore', `${item.name} (+${mult})`, { itemId: item.id, itemName: item.name, delta: mult, source: 'scanner' });
        applyScanToItem(item, mult, 'scanner', fromBlindMode);
        if (pendingScanMultiplier > 1) setScanMultiplier(1);
        showToast(t('toastDiscRestored', { name: item.name, n: mult }), 'success');
        focusScanner();
    };

    window.keepDiscontinued = function () {
        document.getElementById('discontinuedScanModal')?.classList.add('hidden');
        currentDiscontinuedScanCtx = null;
        focusScanner();
    };

    window.adjustItemScanned = function (itemId, delta) {
        const item = inventoryItems.find(i => i.id === itemId);
        if (!item) return;
        const prev = Number(item.scannedQty || 0);
        const next = Math.max(0, prev + delta);
        const actualDelta = next - prev;
        if (actualDelta === 0) return;

        item.scannedQty = next;
        if (actualDelta > 0) {
            item.manualScannedQty = Number(item.manualScannedQty || 0) + actualDelta;
            pushRecentScan(item, actualDelta, 'manual');
            addAuditEvent('manual_plus', `${item.name} (+${actualDelta})`, { itemId: item.id, itemName: item.name, delta: actualDelta, source: 'manual' });
            const st = getItemStatus(item);
            if (!isBlindActiveForCurrentUser()) {
                playBeep(st === 'matched' ? 'complete' : st === 'overstock' ? 'overstock' : 'shortage');
                triggerScanFlash(st);
            } else {
                playBeep('shortage');
            }
        } else {
            addAuditEvent('manual_minus', `${item.name} (${actualDelta})`, { itemId: item.id, itemName: item.name, delta: actualDelta, source: 'manual' });
        }
        lastScannedId = item.id;
        lastScannedStatus = getItemStatus(item);
        saveState();
        renderAll();
    };

    window.adjustItemReserved = function (itemId, delta) {
        const item = inventoryItems.find(i => i.id === itemId);
        if (!item) return;
        item.reservedQty = Math.max(0, Number(item.reservedQty || 0) + delta);
        addAuditEvent('reserve', `${item.name} (${delta > 0 ? '+' : ''}${delta})`, { itemId: item.id, itemName: item.name, delta, source: 'manual' });
        lastScannedId = item.id;
        lastScannedStatus = getItemStatus(item);
        if (delta > 0) {
            playBeep(isBlindActiveForCurrentUser() ? 'shortage' : (getItemStatus(item) === 'matched' ? 'complete' : 'shortage'));
            triggerScanFlash(isBlindActiveForCurrentUser() ? 'shortage' : getItemStatus(item));
            showToast(t('toastReserveAdded', { name: item.name }), 'info');
        }
        saveState();
        renderAll();
    };

    // Перевизначення підказок пошуку (джерело = 'manual')
    window.selectSearchSuggestion = function (itemId) {
        const item = inventoryItems.find(i => i.id === itemId);
        if (item) applyScanToItem(item, 1, 'manual', false);
        document.getElementById('searchSuggestionsDropdown')?.classList.add('hidden');
        const input = document.getElementById('smartSearchInput');
        if (input) input.value = '';
        focusScanner();
    };

    window.selectBlindScannerSuggestion = function (itemId) {
        const item = inventoryItems.find(i => i.id === itemId);
        const input = document.getElementById('blindScannerInput');
        document.getElementById('blindScannerSuggestions')?.classList.add('hidden');
        if (input) { input.value = ''; input.focus(); }
        if (item) applyScanToItem(item, 1, 'manual', true);
    };

    // ---------------------------------------------------------------------
    // 9. ФІЛЬТРИ, СТАТИСТИКА ТА РЕНДЕР ТАБЛИЦІ (DISCONTINUED + BLIND MODE)
    // ---------------------------------------------------------------------
    window.setFilter = function (filterName) {
        currentFilter = filterName || 'all';
        const labels = {
            all: t('filterAll'),
            matched: t('filterMatched'),
            shortage: t('filterShortage'),
            overstock: t('filterOverstock'),
            discontinued: t('filterDiscontinued')
        };
        const badge = document.getElementById('activeFilterBadge');
        if (badge) badge.textContent = labels[currentFilter] || labels.all;

        ['all', 'matched', 'shortage', 'overstock', 'discontinued'].forEach(key => {
            const card = document.getElementById('filterCard' + key.charAt(0).toUpperCase() + key.slice(1));
            if (card) card.classList.toggle('stat-card-active', key === currentFilter);
        });
        renderTable();
    };

    window.updateStats = function () {
        let activeTotal = 0, matched = 0, shortage = 0, overstock = 0, discontinued = 0;
        let totalExpectedUnits = 0, totalFactUnits = 0;

        inventoryItems.forEach(item => {
            const st = getItemStatus(item);
            if (st === 'discontinued') {
                discontinued++;
                return; // Зняті товари не псують прогрес-бар і активну недостачу!
            }
            activeTotal++;
            if (st === 'matched') matched++;
            else if (st === 'overstock') overstock++;
            else shortage++;
            totalExpectedUnits += Number(item.expectedQty || 0);
            totalFactUnits += Number(item.scannedQty || 0) + Number(item.reservedQty || 0);
        });

        const blind = isBlindActiveForCurrentUser();
        animateNumber('statTotal', inventoryItems.length);
        animateNumber('statDiscontinued', discontinued);
        animateNumber('statMatched', blind ? '•••' : matched);
        animateNumber('statShortage', blind ? '•••' : shortage);
        animateNumber('statOverstock', blind ? '•••' : overstock);

        const pct = activeTotal > 0 ? Math.round((matched / activeTotal) * 100) : 0;
        const pctEl = document.getElementById('statProgressPercent');
        if (pctEl) pctEl.textContent = blind ? '••%' : `${pct}%`;
        const barEl = document.getElementById('statProgressBar');
        if (barEl) barEl.style.width = blind ? '0%' : `${pct}%`;
        const sumEl = document.getElementById('statUnitsSummary');
        if (sumEl) sumEl.textContent = blind ? `${t('thFact')}: ${totalFactUnits}` : t('statUnitsSummary', { fact: totalFactUnits, expected: totalExpectedUnits });

        const sub = document.getElementById('activeSessionSubtitle');
        if (sub) sub.textContent = currentSessionMeta.title ? `${t('activeSubtitlePrefix')}${currentSessionMeta.title}` : t('activeSubtitleDefault');

        const tb = document.getElementById('toolbarFileLabel');
        if (tb) {
            if (currentSessionMeta.title) {
                tb.textContent = `${currentSessionMeta.title} (${inventoryItems.length})`;
                tb.classList.remove('hidden');
            } else {
                tb.textContent = '';
                tb.classList.add('hidden');
            }
        }

        const blindBanner = document.getElementById('blindModeBanner');
        if (blindBanner) blindBanner.classList.toggle('hidden', !blind);
    };

    window.renderTable = function () {
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;
        renderRecentScansStrip();
        updateMultiplierBadges();

        const blind = isBlindActiveForCurrentUser();
        const thExp = document.getElementById('thExpectedCol');
        const thDiff = document.getElementById('thDiffCol');
        if (thExp) thExp.classList.toggle('hidden', blind);
        if (thDiff) thDiff.classList.toggle('hidden', blind);

        if (!inventoryItems.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="9" class="py-16 px-4 text-center">
                        <div class="max-w-md mx-auto space-y-2.5">
                            <div class="text-4xl">📋</div>
                            <div class="font-extrabold text-main text-sm">${t('emptyTableTitle')}</div>
                            <p class="text-xs text-sub">${t('emptyTableHint')}</p>
                        </div>
                    </td>
                </tr>`;
            return;
        }

        let list = inventoryItems.filter(item => {
            if (currentFilter === 'all') return true;
            return getItemStatus(item) === currentFilter;
        });

        if (document.getElementById('moveCompletedDown')?.checked && !blind) {
            list = [...list].sort((a, b) => {
                const rank = (it) => {
                    const st = getItemStatus(it);
                    if (st === 'discontinued') return 2;
                    if (st === 'matched') return 1;
                    return 0;
                };
                return rank(a) - rank(b);
            });
        }

        tbody.innerHTML = list.map((item, index) => {
            const status = getItemStatus(item);
            const isDisc = Boolean(item.isDiscontinued);
            const expected = Number(item.expectedQty || 0);
            const scanned = Number(item.scannedQty || 0);
            const reserved = Number(item.reservedQty || 0);
            const diff = (scanned + reserved) - expected;
            const isExpanded = expandedDetailsIds.has(item.id);
            const hasDetails = Boolean(item.barcode || item.productCodeId || item.imageUrl || (item.extraDetails && Object.keys(item.extraDetails).length));

            let rowCls = blind ? 'bg-transparent hover:bg-blue-500/5' : 'row-shortage';
            let statusBadge = blind
                ? `<span class="px-2.5 py-1 rounded-full bg-slate-500/15 text-sub text-xs font-bold border border-theme">${t('blindHiddenCell')}</span>`
                : `<span class="px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-500/30">${t('statusShortage')}</span>`;

            if (isDisc) {
                rowCls = 'bg-slate-500/10 opacity-70 hover:opacity-95';
                statusBadge = `<span class="px-2.5 py-1 rounded-full bg-slate-500/20 text-sub text-xs font-bold border border-slate-500/30">🚫 ${t('statusDiscontinued')}</span>`;
            } else if (!blind && status === 'matched') {
                rowCls = 'row-matched';
                statusBadge = reserved > 0
                    ? `<span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">${t('statusMatchedReserve', { n: reserved })}</span>`
                    : `<span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">${t('statusMatched')}</span>`;
            } else if (!blind && status === 'overstock') {
                rowCls = 'row-overstock';
                statusBadge = `<span class="px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-500/30">${t('statusOverstock')}</span>`;
            }

            const highlightClass = item.id === lastScannedId ? `just-scanned-${blind ? 'shortage' : (lastScannedStatus || status)}` : '';

            let detailsHtml = '';
            if (isExpanded) {
                const shortSpecs = [];
                if (item.productCodeId) shortSpecs.push(`<span class="px-2 py-0.5 rounded-md bg-muted-theme border border-theme font-mono text-[11px] text-sub"><b>ID:</b> ${escapeHtml(item.productCodeId)}</span>`);
                if (item.barcode) shortSpecs.push(`<span class="px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/25 font-mono text-[11px] text-blue-700 dark:text-blue-300"><b>ШК:</b> ${escapeHtml(item.barcode)}</span>`);
                if (item.extraDetails) {
                    Object.entries(item.extraDetails).forEach(([k, v]) => {
                        if (shortSpecs.length >= 4 || /^https?:\/\//i.test(v)) return;
                        const cleanVal = String(v).trim();
                        if (cleanVal.length > 0 && cleanVal.length <= 36) {
                            shortSpecs.push(`<span class="px-2 py-0.5 rounded-md bg-muted-theme border border-theme text-[11px] text-sub truncate max-w-[180px]" title="${escapeHtml(k + ': ' + cleanVal)}"><b>${escapeHtml(k)}:</b> ${escapeHtml(cleanVal)}</span>`);
                        }
                    });
                }
                const fallbackImg = makeOfflinePlaceholderSvg(t('photoPlaceholder'));
                const compactPhoto = item.imageUrl
                    ? `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" onclick="openProductFullCard('${item.id}')" onerror="this.onerror=null;this.src='${fallbackImg}';" class="w-14 h-14 shrink-0 rounded-xl object-cover border border-theme bg-muted-theme cursor-pointer">`
                    : `<div onclick="openProductFullCard('${item.id}')" class="w-14 h-14 shrink-0 rounded-xl border border-dashed border-theme bg-muted-theme flex items-center justify-center text-dim text-lg cursor-pointer">🖼️</div>`;

                detailsHtml = `
                    <div class="mt-2 p-2.5 rounded-xl bg-muted-theme border border-theme flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            ${compactPhoto}
                            <div class="flex flex-wrap items-center gap-1.5 min-w-0">${shortSpecs.length ? shortSpecs.join('') : `<span class="text-xs text-dim">${t('noShortData')}</span>`}</div>
                        </div>
                        <button type="button" onclick="openProductFullCard('${item.id}')" class="btn-interactive shrink-0 px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold cursor-pointer whitespace-nowrap">${t('btnFullCard')}</button>
                    </div>`;
            }

            return `
                <tr class="${rowCls} ${highlightClass} transition-colors">
                    <td class="py-3 px-4 font-mono text-xs text-dim">${index + 1}</td>
                    <td class="py-3 px-4">
                        <div class="flex items-start justify-between gap-2">
                            <span class="font-semibold text-main leading-snug ${isDisc ? 'line-through opacity-75' : ''}">${escapeHtml(item.name)}</span>
                            ${hasDetails ? `<button type="button" onclick="toggleItemDetails('${item.id}')" class="shrink-0 px-2 py-0.5 rounded-lg bg-muted-theme hover:bg-blue-500/10 border border-theme text-[11px] font-semibold text-sub cursor-pointer">${isExpanded ? t('btnHide') : t('btnDetails')}</button>` : ''}
                        </div>
                        ${reserved > 0 ? `<div class="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-md">${t('reserveNote', { n: reserved })}</div>` : ''}
                        ${detailsHtml}
                    </td>
                    <td class="py-3 px-4 text-right font-mono text-xs text-sub whitespace-nowrap">${Number(item.price).toFixed(2)}</td>
                    ${blind ? '' : `<td class="py-3 px-4 text-center font-mono font-bold text-main">${expected}</td>`}
                    <td class="py-3 px-4 text-center whitespace-nowrap">
                        <div class="inline-flex items-center gap-1.5 bg-muted-theme px-2 py-1 rounded-xl border border-theme">
                            <button type="button" onclick="adjustItemScanned('${item.id}', -1)" class="w-6 h-6 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 font-bold text-main cursor-pointer">−</button>
                            <span class="w-7 text-center font-mono font-extrabold text-main tabular-nums">${scanned}</span>
                            <button type="button" onclick="adjustItemScanned('${item.id}', 1)" class="w-6 h-6 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold text-white cursor-pointer">+</button>
                        </div>
                    </td>
                    <td class="py-3 px-4 text-center whitespace-nowrap">
                        <div class="inline-flex items-center gap-1">
                            ${reserved > 0 ? `<button type="button" onclick="adjustItemReserved('${item.id}', -1)" class="px-1.5 py-1 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-xs cursor-pointer">−</button>` : ''}
                            <button type="button" onclick="adjustItemReserved('${item.id}', 1)" class="btn-interactive px-2.5 py-1 rounded-lg bg-amber-500/12 hover:bg-amber-500/22 border border-amber-500/35 text-amber-700 dark:text-amber-300 text-xs font-bold cursor-pointer">${t('btnReserve')}${reserved > 0 ? ` (${reserved})` : ''}</button>
                        </div>
                    </td>
                    ${blind ? '' : `<td class="py-3 px-4 text-center font-mono font-extrabold text-sm tabular-nums ${isDisc ? 'text-dim' : diff < 0 ? 'text-rose-600 dark:text-rose-400' : diff === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-purple-600 dark:text-purple-400'}">${isDisc ? '—' : (diff > 0 ? '+' + diff : diff)}</td>`}
                    <td class="py-3 px-4 text-center whitespace-nowrap">${statusBadge}</td>
                    <td class="py-3 px-3 text-center whitespace-nowrap">
                        <label class="inline-flex items-center gap-1 text-[11px] font-bold text-sub cursor-pointer select-none" title="${t('statusDiscontinued')}">
                            <input type="checkbox" ${isDisc ? 'checked' : ''} onchange="toggleItemDiscontinued('${item.id}')" class="rounded border-slate-400 text-slate-600 focus:ring-slate-500 w-4 h-4 cursor-pointer">
                        </label>
                    </td>
                </tr>`;
        }).join('');
    };

    // ---------------------------------------------------------------------
    // 10. ФІНАЛЬНИЙ ЗВІТ, ЗАХИЩЕНЕ ЗАКРИТТЯ ТА РЕЖИМ «ТІЛЬКИ ЧИТАННЯ»
    // ---------------------------------------------------------------------
    function computeReportMetrics(items, auditLog = []) {
        let total = items.length, matched = 0, shortage = 0, overstock = 0, discontinued = 0;
        let shortageSum = 0, overstockSum = 0;
        let scannerPicks = 0, manualPicks = 0;
        const discrepancies = [];

        items.forEach(item => {
            const expected = Number(item.expectedQty || 0);
            const scanned = Number(item.scannedQty || 0);
            const reserved = Number(item.reservedQty || 0);
            const price = Number(item.price || 0);
            const fact = scanned + reserved;
            const diff = fact - expected;

            const sQty = Number(item.scannerScannedQty || 0);
            const mQty = Number(item.manualScannedQty || 0);
            if (sQty + mQty > 0) {
                scannerPicks += sQty;
                manualPicks += mQty;
            } else if (scanned > 0) {
                // Якщо старі дані без розбивки — рахуємо з auditLog або як сканер
                scannerPicks += scanned;
            }

            if (item.isDiscontinued) {
                discontinued++;
                return;
            }
            if (diff === 0) matched++;
            else if (diff < 0) {
                shortage++;
                shortageSum += Math.abs(diff) * price;
                discrepancies.push({ item, expected, fact, diff, sum: diff * price, status: 'shortage' });
            } else {
                overstock++;
                overstockSum += diff * price;
                discrepancies.push({ item, expected, fact, diff, sum: diff * price, status: 'overstock' });
            }
        });

        const totalAttributed = scannerPicks + manualPicks;
        const scannerPct = totalAttributed > 0 ? Math.round((scannerPicks / totalAttributed) * 100) : 100;
        const manualPct = totalAttributed > 0 ? (100 - scannerPct) : 0;

        return {
            total, matched, shortage, overstock, discontinued,
            shortageSum, overstockSum, netSum: overstockSum - shortageSum,
            scannerPct, manualPct, scannerPicks, manualPicks,
            discrepancies, auditLog: Array.isArray(auditLog) ? auditLog : []
        };
    }

    function buildSessionSnapshotV12(id, title, status, extra = {}) {
        ensureSessionArrays();
        const metrics = computeReportMetrics(inventoryItems, currentSessionMeta.auditLog);
        const u = getActiveUser();
        return {
            id,
            title,
            status,
            updatedAt: new Date().toISOString(),
            totalPositions: metrics.total,
            matchedPositions: metrics.matched,
            discontinuedPositions: metrics.discontinued,
            totalExpectedUnits: inventoryItems.filter(i => !i.isDiscontinued).reduce((s, i) => s + Number(i.expectedQty || 0), 0),
            totalPickedUnits: inventoryItems.filter(i => !i.isDiscontinued).reduce((s, i) => s + Number(i.scannedQty || 0) + Number(i.reservedQty || 0), 0),
            shortageSum: metrics.shortageSum,
            overstockSum: metrics.overstockSum,
            netSum: metrics.netSum,
            scannerPct: metrics.scannerPct,
            manualPct: metrics.manualPct,
            conductedBy: currentSessionMeta.conductedBy || (u ? u.name : '—'),
            closedBy: extra.closedBy || null,
            closedAt: extra.closedAt || null,
            storageType: extra.storageType || currentSessionMeta.storageType || 'temporary', // 'temporary' | 'permanent'
            expiresAt: extra.expiresAt || null,
            auditLog: JSON.parse(JSON.stringify(currentSessionMeta.auditLog || [])),
            recentScans: JSON.parse(JSON.stringify(currentSessionMeta.recentScans || [])),
            items: JSON.parse(JSON.stringify(inventoryItems))
        };
    }

    window.completeAndArchiveInventory = function () {
        if (!inventoryItems.length) return;
        const id = currentSessionMeta.id || ('sess_' + Date.now());
        const title = currentSessionMeta.title || t('defaultSessionTitle', { date: new Date().toLocaleString() });
        const snap = buildSessionSnapshotV12(id, title, 'closing');
        openFinalReportModal(snap, true);
    };

    window.openArchiveReport = function (sessionId) {
        const sess = savedSessions.find(s => s.id === sessionId);
        if (!sess) return;
        openFinalReportModal(sess, false);
    };

    function openFinalReportModal(sessionObj, isClosingMode) {
        currentReportSession = sessionObj;
        currentReportIsClosing = Boolean(isClosingMode);
        const modal = document.getElementById('finalReportModal');
        if (!modal) return;

        const m = computeReportMetrics(sessionObj.items || [], sessionObj.auditLog || []);
        const cur = t('currency');

        document.getElementById('repTitleText').textContent = sessionObj.title || t('repTitle');
        document.getElementById('repSubtitleText').textContent = isClosingMode ? t('repTitle') : t('repSubtitleReadOnly');
        document.getElementById('repMetaDate').textContent = new Date(sessionObj.closedAt || sessionObj.updatedAt || Date.now()).toLocaleString();
        document.getElementById('repMetaConducted').textContent = sessionObj.conductedBy || '—';
        document.getElementById('repMetaClosedBy').textContent = sessionObj.closedBy || '—';
        document.getElementById('repMetaStorage').textContent = sessionObj.storageType === 'permanent' ? t('repStoragePerm') : t('repStorageTemp');

        // Картки підсумків
        document.getElementById('repCardTotal').textContent = m.total;
        document.getElementById('repCardMatched').textContent = m.matched;
        document.getElementById('repCardShortage').textContent = m.shortage;
        document.getElementById('repCardOverstock').textContent = m.overstock;
        document.getElementById('repCardDiscontinued').textContent = m.discontinued;

        // Фінансовий підсумок Власника
        document.getElementById('repFinShortage').textContent = `−${m.shortageSum.toFixed(2)} ${cur}`;
        document.getElementById('repFinOverstock').textContent = `+${m.overstockSum.toFixed(2)} ${cur}`;
        const netEl = document.getElementById('repFinNet');
        netEl.textContent = `${m.netSum >= 0 ? '+' : ''}${m.netSum.toFixed(2)} ${cur}`;
        netEl.className = `text-xl font-black tabular-nums ${m.netSum < 0 ? 'text-rose-600 dark:text-rose-400' : m.netSum > 0 ? 'text-purple-600 dark:text-purple-400' : 'text-emerald-600 dark:text-emerald-400'}`;

        // Індикатор чесності
        document.getElementById('repHonestyText').textContent = t('repHonestyText', { scan: m.scannerPct, manual: m.manualPct });
        document.getElementById('repHonestyBarScan').style.width = `${m.scannerPct}%`;

        // Таблиця розбіжностей
        const discBody = document.getElementById('repDiscrepanciesBody');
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

        // Журнал дій Audit Log (тільки для Адміністратора)
        const auditSection = document.getElementById('repAuditSection');
        const auditBody = document.getElementById('repAuditBody');
        if (auditSection) auditSection.classList.toggle('hidden', !isAdmin());
        if (auditBody) {
            const logs = m.auditLog || [];
            if (!logs.length) {
                auditBody.innerHTML = `<div class="text-xs text-dim py-2">${t('repAuditEmpty')}</div>`;
            } else {
                auditBody.innerHTML = logs.slice(0, 60).map(ev => `
                    <div class="flex items-center justify-between gap-2 py-1.5 border-b border-theme/50 text-[11px]">
                        <div class="min-w-0">
                            <span class="font-bold text-main">${escapeHtml(ev.userName)}</span>
                            <span class="px-1.5 py-0.5 mx-1 rounded bg-muted-theme border border-theme font-mono text-[10px] text-sub">${escapeHtml(ev.action)}</span>
                            <span class="text-sub">${escapeHtml(ev.detail || '')}</span>
                        </div>
                        <span class="font-mono text-[10px] text-dim shrink-0">${new Date(ev.ts).toLocaleString()}</span>
                    </div>`).join('');
            }
        }

        // Показати блок закриття АБО блок розблокування
        document.getElementById('repCloseControls')?.classList.toggle('hidden', !isClosingMode);
        document.getElementById('repUnlockControls')?.classList.toggle('hidden', isClosingMode || sessionObj.status !== 'completed');
        const passIn = document.getElementById('repCloseAdminPassword');
        if (passIn) passIn.value = '';
        const unlockPassIn = document.getElementById('repUnlockAdminPassword');
        if (unlockPassIn) unlockPassIn.value = '';

        modal.classList.remove('hidden');
    }

    window.closeFinalReportModal = function () {
        document.getElementById('finalReportModal')?.classList.add('hidden');
        currentReportSession = null;
        currentReportIsClosing = false;
    };

    window.confirmFinalCloseSession = async function () {
        if (!currentReportSession || !currentReportIsClosing) return;
        const pass = document.getElementById('repCloseAdminPassword')?.value || '';
        const adminUser = await verifyAnyAdminPassword(pass);
        if (!adminUser) {
            playBeep('error');
            showToast(t('repWrongAdminPass'), 'error');
            return;
        }

        const storageType = document.querySelector('input[name="repStorageType"]:checked')?.value || 'temporary';
        const now = new Date();
        const expiresAt = storageType === 'temporary' ? new Date(now.getTime() + 14 * 86400000).toISOString() : null;

        addAuditEvent('close', `Storage: ${storageType}`, { userName: adminUser.name, userRole: 'admin' });
        const finalSnap = buildSessionSnapshotV12(
            currentReportSession.id,
            currentReportSession.title,
            'completed',
            { closedBy: adminUser.name, closedAt: now.toISOString(), storageType, expiresAt }
        );

        const idx = savedSessions.findIndex(s => s.id === finalSnap.id);
        if (idx !== -1) savedSessions[idx] = finalSnap; else savedSessions.unshift(finalSnap);

        inventoryItems = [];
        currentSessionMeta = { id: null, title: '', createdAt: null, auditLog: [], recentScans: [] };
        lastScannedId = null;

        window.closeFinalReportModal();
        await saveState(true);

        // Резервна копія при кожному фінальному закритті (основна + додаткова папка)
        if (isDesktopApp && window.desktopAPI.createAutoBackup) {
            await window.desktopAPI.createAutoBackup(true, appSettings.backupKeepDays || 14, 'close', appSettings.secondaryBackupDir || '');
        }

        renderAll();
        playBeep('complete');
        showToast(t('repClosedOk', { title: finalSnap.title }), 'success');
        switchAppModule('archive');
        setArchiveSubFilter('completed');
    };

    window.unlockClosedSession = async function () {
        if (!currentReportSession) return;
        const pass = document.getElementById('repUnlockAdminPassword')?.value || '';
        const adminUser = await verifyAnyAdminPassword(pass);
        if (!adminUser) {
            playBeep('error');
            showToast(t('repWrongAdminPass'), 'error');
            return;
        }
        const target = savedSessions.find(s => s.id === currentReportSession.id);
        if (!target) return;

        target.status = 'paused';
        if (!Array.isArray(target.auditLog)) target.auditLog = [];
        target.auditLog.unshift({
            id: 'aud_' + Date.now(),
            ts: new Date().toISOString(),
            userName: adminUser.name,
            userRole: 'admin',
            action: 'unlock',
            detail: 'Unlocked closed revision'
        });

        window.closeFinalReportModal();
        resumeSavedSession(target.id);
        playBeep('complete');
        showToast(t('repUnlockedOk', { title: target.title }), 'success');
    };

    window.printFinalReport = function () {
        if (!currentReportSession) return;
        const s = currentReportSession;
        const m = computeReportMetrics(s.items || [], s.auditLog || []);
        const cur = t('currency');
        const rowsHtml = m.discrepancies.map(d => `
            <tr>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(d.item.name)}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;text-align:center;">${d.expected}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:700;">${d.fact}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:800;color:${d.diff < 0 ? '#be123c' : '#7e22ce'};">${d.diff > 0 ? '+' + d.diff : d.diff}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;">${d.sum > 0 ? '+' : ''}${d.sum.toFixed(2)} ${cur}</td>
            </tr>`).join('');

        const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(s.title)}</title>
        <style>body{font-family:Inter,Segoe UI,Arial,sans-serif;color:#0f172a;padding:24px;max-width:900px;margin:0 auto;}
        h1{margin:0 0 4px;font-size:20px;} .meta{font-size:12px;color:#475569;margin-bottom:16px;}
        .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0;}
        .card{border:1px solid #cbd5e1;border-radius:10px;padding:10px;font-size:12px;}
        table{width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;}
        th{background:#f1f5f9;padding:8px;text-align:left;border-bottom:2px solid #cbd5e1;}</style></head>
        <body>
            <h1>${t('printReportHeader')}: ${escapeHtml(s.title)}</h1>
            <div class="meta">${t('repMetaDate')} ${new Date(s.closedAt || s.updatedAt || Date.now()).toLocaleString()} | ${t('repMetaConducted')} ${escapeHtml(s.conductedBy || '—')} | ${t('repMetaClosedBy')} ${escapeHtml(s.closedBy || '—')} | ${s.storageType === 'permanent' ? t('repStoragePerm') : t('repStorageTemp')}</div>
            <div class="grid">
                <div class="card"><b>${t('repFinShortage')}</b><div style="font-size:18px;font-weight:900;color:#be123c;">−${m.shortageSum.toFixed(2)} ${cur}</div></div>
                <div class="card"><b>${t('repFinOverstock')}</b><div style="font-size:18px;font-weight:900;color:#7e22ce;">+${m.overstockSum.toFixed(2)} ${cur}</div></div>
                <div class="card"><b>${t('repFinNet')}</b><div style="font-size:18px;font-weight:900;">${m.netSum >= 0 ? '+' : ''}${m.netSum.toFixed(2)} ${cur}</div></div>
            </div>
            <div class="meta"><b>${t('repHonestyTitle')}:</b> ${t('repHonestyText', { scan: m.scannerPct, manual: m.manualPct })}</div>
            <div class="meta">${t('statTotalLabel')}: <b>${m.total}</b> · ${t('statMatchedLabel')}: <b>${m.matched}</b> · ${t('statShortageLabel')}: <b>${m.shortage}</b> · ${t('statOverstockLabel')}: <b>${m.overstock}</b> · ${t('statDiscontinuedLabel')}: <b>${m.discontinued}</b></div>
            <h3>${t('repDiscTableTitle')}</h3>
            ${m.discrepancies.length ? `<table><thead><tr><th>${t('thProductName')}</th><th style="text-align:center;">${t('thExpected')}</th><th style="text-align:center;">${t('thFact')}</th><th style="text-align:center;">${t('thDiff')}</th><th style="text-align:right;">${t('thEstSum')}</th></tr></thead><tbody>${rowsHtml}</tbody></table>` : `<p>${t('repNoDisc')}</p>`}
        </body></html>`;
        const frame = document.createElement('iframe');
        frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
        document.body.appendChild(frame);
        frame.contentWindow.document.open();
        frame.contentWindow.document.write(html);
        frame.contentWindow.document.close();
        setTimeout(() => { frame.contentWindow.focus(); frame.contentWindow.print(); setTimeout(() => frame.remove(), 1500); }, 150);
    };

    window.exportReportToExcel = function (discrepanciesOnly = false) {
        const s = currentReportSession;
        const items = s ? (s.items || []) : inventoryItems;
        if (!items.length) { showToast(t('toastNoItemsExport'), 'warning'); return; }
        const filtered = discrepanciesOnly
            ? items.filter(it => !it.isDiscontinued && ((Number(it.scannedQty || 0) + Number(it.reservedQty || 0)) !== Number(it.expectedQty || 0)))
            : items;
        if (!filtered.length) { showToast(t('repNoDisc'), 'info'); return; }

        const rows = filtered.map((item, idx) => {
            const st = getItemStatus(item);
            const diff = (Number(item.scannedQty || 0) + Number(item.reservedQty || 0)) - Number(item.expectedQty || 0);
            const statusText = st === 'discontinued' ? t('statusDiscontinued')
                : st === 'matched' ? t('statusMatched').replace(' ✓', '')
                : st === 'overstock' ? t('statusOverstock') : t('statusShortage');
            return {
                '№': idx + 1,
                [t('thBarcode')]: item.barcode || '',
                'SKU / ID': item.productCodeId || '',
                [t('thProductName')]: item.name,
                [t('thPrice')]: Number(item.price || 0),
                [t('thExpected')]: Number(item.expectedQty || 0),
                [t('thFact')]: Number(item.scannedQty || 0),
                [t('thReserve').replace('📦 ', '')]: Number(item.reservedQty || 0),
                [t('thDiff')]: item.isDiscontinued ? '—' : diff,
                [t('thStatus')]: statusText
            };
        });
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, discrepanciesOnly ? 'Discrepancies' : 'Stocktake');
        const suffix = discrepanciesOnly ? '_Discrepancies' : '';
        XLSX.writeFile(wb, `Pereoblik${suffix}_${new Date().toISOString().slice(0, 10)}.xlsx`);
        showToast(t('toastExportedExcel'), 'success');
    };

    // Експорт активного переобліку в Excel теж позначає Discontinued
    window.exportResultsToExcel = function () {
        currentReportSession = { items: inventoryItems };
        window.exportReportToExcel(false);
        currentReportSession = null;
    };

    // ---------------------------------------------------------------------
    // 11. АРХІВ І ПАУЗА (READ-ONLY + PERMANENT PROTECTION + EXPIRATION)
    // ---------------------------------------------------------------------
    window.deleteSavedSession = function (sessionId) {
        const target = savedSessions.find(s => s.id === sessionId);
        if (!target) return;
        if (!isAdmin()) {
            playBeep('error');
            showToast(t('repNeedAdminDelete'), 'error');
            return;
        }
        if (target.storageType === 'permanent') {
            playBeep('error');
            showToast(t('repPermProtected'), 'error');
            return;
        }
        savedSessions = savedSessions.filter(s => s.id !== sessionId);
        saveState(true);
        renderArchiveWorkspace();
        updateArchiveBadges();
        showToast(t('toastSessionDeleted'), 'info');
    };

    window.purgeExpiredTemporarySessions = function () {
        if (!isAdmin()) { showToast(t('repNeedAdminDelete'), 'error'); return; }
        const now = Date.now();
        const before = savedSessions.length;
        savedSessions = savedSessions.filter(s => {
            if (s.storageType === 'permanent') return true; // НІКОЛИ не видаляємо постійні!
            if (s.status === 'completed' && s.expiresAt && new Date(s.expiresAt).getTime() < now) return false;
            return true;
        });
        const removed = before - savedSessions.length;
        saveState(true);
        renderArchiveWorkspace();
        showToast(t('repPurgedCount', { n: removed }), 'info');
    };

    window.renderArchiveWorkspace = function () {
        const container = document.getElementById('archiveSessionsList');
        const paused = savedSessions.filter(s => s.status === 'paused');
        const completed = savedSessions.filter(s => s.status === 'completed');

        document.getElementById('archCountAll').textContent = savedSessions.length;
        document.getElementById('archCountPaused').textContent = paused.length;
        document.getElementById('archCountCompleted').textContent = completed.length;

        ['all', 'paused', 'completed'].forEach(k => {
            const el = document.getElementById('archiveFilter' + k.charAt(0).toUpperCase() + k.slice(1));
            if (!el) return;
            el.className = k === archiveSubFilter
                ? 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer bg-blue-600 text-white shadow-sm'
                : 'px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer text-sub hover:text-main';
        });

        const list = archiveSubFilter === 'paused' ? paused : archiveSubFilter === 'completed' ? completed : savedSessions;
        const badge = document.getElementById('archiveTotalCountBadge');
        if (badge) badge.textContent = t('archRecords', { n: list.length });

        const purgeBtn = document.getElementById('purgeExpiredTempBtn');
        if (purgeBtn) purgeBtn.classList.toggle('hidden', !isAdmin());

        if (!list.length) {
            container.innerHTML = `<div class="p-12 text-center text-sm text-dim">${t('archEmpty')}</div>`;
            return;
        }

        container.innerHTML = list.map(sess => {
            const isPaused = sess.status === 'paused';
            const isPerm = sess.storageType === 'permanent';
            const percent = sess.totalExpectedUnits > 0 ? Math.min(100, Math.round((sess.totalPickedUnits / sess.totalExpectedUnits) * 100)) : 0;
            const dateStr = new Date(sess.closedAt || sess.updatedAt).toLocaleString();
            const daysLeft = sess.expiresAt ? Math.max(0, Math.ceil((new Date(sess.expiresAt).getTime() - Date.now()) / 86400000)) : null;

            const retentionBadge = !isPaused
                ? (isPerm
                    ? `<span class="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold border border-indigo-500/30">${t('repPermBadge')}</span>`
                    : `<span class="px-2 py-0.5 rounded-full bg-slate-500/15 text-sub text-[10px] font-bold border border-theme">${t('repTempExpireBadge', { d: daysLeft ?? 14 })}</span>`)
                : '';

            return `
                <div class="p-4 hover:bg-blue-500/5 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="space-y-1 min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            ${isPaused
                                ? `<span class="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-500/30">${t('archStatusPaused')}</span>`
                                : `<span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30">${t('archStatusCompleted')}</span>`}
                            ${retentionBadge}
                            <h4 class="font-extrabold text-main text-sm truncate">${escapeHtml(sess.title)}</h4>
                        </div>
                        <div class="text-xs text-sub flex flex-wrap gap-x-4 gap-y-1">
                            <span>${t('archUpdated')} <b>${dateStr}</b></span>
                            ${sess.conductedBy ? `<span>${t('repMetaConducted')} <b>${escapeHtml(sess.conductedBy)}</b></span>` : ''}
                            <span>${t('archMatched')} <b>${sess.matchedPositions} / ${sess.totalPositions}</b></span>
                            <span>${t('archPicked')} <b class="text-blue-600 dark:text-blue-400">${sess.totalPickedUnits} / ${sess.totalExpectedUnits} (${percent}%)</b></span>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        ${isPaused
                            ? `<button type="button" onclick="resumeSavedSession('${sess.id}')" class="btn-interactive px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-white text-xs font-bold cursor-pointer">${t('btnResume')}</button>`
                            : `<button type="button" onclick="openArchiveReport('${sess.id}')" class="btn-interactive px-3.5 py-2 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 text-blue-700 dark:text-blue-300 border border-blue-500/30 text-xs font-bold cursor-pointer">${t('repOpenReportBtn')}</button>`}
                        ${(!isPerm && isAdmin()) ? `<button type="button" onclick="deleteSavedSession('${sess.id}')" class="p-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 transition cursor-pointer" title="${t('btnDelete')}">🗑️</button>` : ''}
                    </div>
                </div>`;
        }).join('');
    };

    // ---------------------------------------------------------------------
    // 12. ТОП ПРОБЛЕМНИХ ТОВАРІВ У «СТАТИСТИЦІ»
    // ---------------------------------------------------------------------
    function renderTopProblematicProducts() {
        const tbody = document.getElementById('statsProblematicBody');
        if (!tbody) return;
        const map = new Map();

        savedSessions.forEach(sess => {
            (sess.items || []).forEach(item => {
                if (item.isDiscontinued) return;
                const diff = (Number(item.scannedQty || 0) + Number(item.reservedQty || 0)) - Number(item.expectedQty || 0);
                if (diff >= 0) return;
                const key = (item.barcode && item.barcode.trim()) ? `bc_${item.barcode.trim()}` : `nm_${item.name.trim().toLowerCase()}`;
                if (!map.has(key)) {
                    map.set(key, { name: item.name, barcode: item.barcode || '', sessions: 0, units: 0, loss: 0 });
                }
                const e = map.get(key);
                e.sessions += 1;
                e.units += Math.abs(diff);
                e.loss += Math.abs(diff) * Number(item.price || 0);
            });
        });

        const sorted = Array.from(map.values()).sort((a, b) => (b.sessions - a.sessions) || (b.loss - a.loss)).slice(0, 10);
        if (!sorted.length) {
            tbody.innerHTML = `<tr><td colspan="4" class="py-6 text-center text-dim text-xs">${t('stProblemEmpty')}</td></tr>`;
            return;
        }
        const cur = t('currency');
        tbody.innerHTML = sorted.map(p => `
            <tr class="hover:bg-rose-500/5">
                <td class="py-2.5 px-4 font-semibold text-main">${escapeHtml(p.name)} ${p.barcode ? `<span class="text-[10px] font-mono text-dim ml-1">${escapeHtml(p.barcode)}</span>` : ''}</td>
                <td class="py-2.5 px-4 text-center"><span class="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 font-bold font-mono text-xs">${p.sessions}</span></td>
                <td class="py-2.5 px-4 text-center font-mono font-bold text-rose-600 dark:text-rose-400">−${p.units}</td>
                <td class="py-2.5 px-4 text-right font-mono font-bold text-sub">−${p.loss.toFixed(2)} ${cur}</td>
            </tr>`).join('');
    }

    const _origRenderStats = window.renderStatsWorkspace;
    window.renderStatsWorkspace = function () {
        if (typeof _origRenderStats === 'function') _origRenderStats();
        renderTopProblematicProducts();
    };

    // ---------------------------------------------------------------------
    // 13. КОРИСТУВАЧІ, ONBOARDING, RECOVERY KEY ТА НАЛАШТУВАННЯ
    // ---------------------------------------------------------------------
    let onboardingExtraUsers = [];
    let lastGeneratedRecoveryKey = '';

    function generateRecoveryKey() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const rand = new Uint8Array(12);
        crypto.getRandomValues(rand);
        const raw = Array.from(rand).map(b => chars[b % chars.length]).join('');
        return `PRO-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
    }

    function showInlineError(elId, msg) {
        const el = document.getElementById(elId);
        if (!el) return;
        if (!msg) { el.classList.add('hidden'); el.textContent = ''; return; }
        el.textContent = msg;
        el.classList.remove('hidden');
    }

    function syncOnboardingLangButtons() {
        const lang = getLang();
        const act = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer bg-blue-600 text-white shadow-sm';
        const inact = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer text-sub hover:text-main';
        const u = document.getElementById('onbLangUk'), e = document.getElementById('onbLangEn');
        if (u) u.className = lang === 'uk' ? act : inact;
        if (e) e.className = lang === 'en' ? act : inact;
    }

    window.updateOnboardingInitials = function () {
        if (onboardingAvatarData) return;
        const prev = document.getElementById('onbAvatarPreview');
        if (!prev) return;
        const name = (document.getElementById('onbAdminName')?.value || '').trim();
        prev.textContent = name ? getUserInitials(name).toUpperCase() : 'A';
    };

    window.skipOnboardingPhoto = function () {
        onboardingAvatarData = '';
        const pIn = document.getElementById('onbPhotoInput');
        if (pIn) pIn.value = '';
        const prev = document.getElementById('onbAvatarPreview');
        if (prev) prev.innerHTML = escapeHtml(getUserInitials(document.getElementById('onbAdminName')?.value || 'A').toUpperCase());
    };

    window.toggleOnboardingExtraUsers = function (checked) {
        document.getElementById('onbExtraUsersBox')?.classList.toggle('hidden', !checked);
    };

    window.addOnboardingExtraUser = async function () {
        const name = (document.getElementById('onbExtraName')?.value || '').trim();
        const role = document.getElementById('onbExtraRole')?.value || 'staff';
        const pass = document.getElementById('onbExtraPass')?.value || '';
        if (!name) { showInlineError('onbErrorText', t('onbErrName')); return; }
        if (pass.length < 4) { showInlineError('onbErrorText', t('onbErrPassLen')); return; }
        showInlineError('onbErrorText', '');
        const { hash, salt } = await hashPassword(pass);
        onboardingExtraUsers.push({
            id: 'usr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            name, role, avatarDataUrl: '', passwordHash: hash, passwordSalt: salt, active: true, createdAt: new Date().toISOString()
        });
        document.getElementById('onbExtraName').value = '';
        document.getElementById('onbExtraPass').value = '';
        const box = document.getElementById('onbExtraUsersList');
        if (box) {
            box.innerHTML = onboardingExtraUsers.map((u, idx) => `
                <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-black/5 dark:bg-white/5 text-xs">
                    <span class="font-bold text-main truncate">${escapeHtml(u.name)} <span class="text-dim font-normal">(${u.role === 'admin' ? t('roleAdmin') : t('roleStaff')})</span></span>
                    <button type="button" onclick="removeOnboardingExtraUser(${idx})" class="text-rose-500 font-bold cursor-pointer">✕</button>
                </div>`).join('');
        }
    };

    window.removeOnboardingExtraUser = function (idx) {
        onboardingExtraUsers.splice(idx, 1);
        const box = document.getElementById('onbExtraUsersList');
        if (box) {
            box.innerHTML = onboardingExtraUsers.map((u, i) => `
                <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-black/5 dark:bg-white/5 text-xs">
                    <span class="font-bold text-main truncate">${escapeHtml(u.name)} <span class="text-dim font-normal">(${u.role === 'admin' ? t('roleAdmin') : t('roleStaff')})</span></span>
                    <button type="button" onclick="removeOnboardingExtraUser(${i})" class="text-rose-500 font-bold cursor-pointer">✕</button>
                </div>`).join('');
        }
    };

    window.openImportInfoModal = function () { document.getElementById('importInfoModal')?.classList.remove('hidden'); };
    window.closeImportInfoModal = function () { document.getElementById('importInfoModal')?.classList.add('hidden'); };

    window.copyRecoveryKey = function () {
        if (!lastGeneratedRecoveryKey) return;
        navigator.clipboard?.writeText(lastGeneratedRecoveryKey).catch(() => {});
        showToast(t('recCopiedToast'), 'success');
    };

    window.saveRecoveryKeyTxt = async function () {
        if (!lastGeneratedRecoveryKey) return;
        const txt = `Pereoblik PRO — Admin Recovery Key\nGenerated: ${new Date().toISOString()}\nKey: ${lastGeneratedRecoveryKey}\n`;
        if (isDesktopApp && window.desktopAPI.saveTextFileDialog) {
            const res = await window.desktopAPI.saveTextFileDialog('Pereoblik-Recovery-Key.txt', txt);
            if (res && res.ok) showToast(t('recSavedToast'), 'success');
            return;
        }
        const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'Pereoblik-Recovery-Key.txt';
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
        showToast(t('recSavedToast'), 'success');
    };

    window.finishOnboarding = function () {
        document.getElementById('onboardingModal')?.classList.add('hidden');
        updateHeaderUserPill();
        renderAll();
        playBeep('complete');
    };

    window.openRecoveryResetModal = function () {
        showInlineError('recResetErrorText', '');
        document.getElementById('recKeyInput').value = '';
        document.getElementById('recNewPass').value = '';
        document.getElementById('recNewPassConfirm').value = '';
        document.getElementById('recoveryResetModal')?.classList.remove('hidden');
    };
    window.closeRecoveryResetModal = function () { document.getElementById('recoveryResetModal')?.classList.add('hidden'); };

    window.submitRecoveryReset = async function () {
        const keyIn = (document.getElementById('recKeyInput')?.value || '').trim().toUpperCase();
        const np = document.getElementById('recNewPass')?.value || '';
        const np2 = document.getElementById('recNewPassConfirm')?.value || '';
        if (!appSettings.recoveryKeyHash || !appSettings.recoveryKeySalt) {
            showInlineError('recResetErrorText', t('recWrongKey')); return;
        }
        const ok = await verifyPassword(keyIn, appSettings.recoveryKeySalt, appSettings.recoveryKeyHash);
        if (!ok) {
            playBeep('error');
            showInlineError('recResetErrorText', t('recWrongKey')); return;
        }
        if (np.length < 4) { showInlineError('recResetErrorText', t('onbErrPassLen')); return; }
        if (np !== np2) { showInlineError('recResetErrorText', t('onbErrPassMatch')); return; }

        const admin = getUsers().find(u => u.role === 'admin' && u.active !== false) || getUsers()[0];
        if (!admin) return;
        const hashed = await hashPassword(np);
        admin.passwordHash = hashed.hash;
        admin.passwordSalt = hashed.salt;
        appSettings.activeUserId = admin.id;
        await saveState(true);
        window.closeRecoveryResetModal();
        window.closeUserSwitchModal();
        updateHeaderUserPill();
        renderAll();
        playBeep('complete');
        showToast(t('recResetOk'), 'success');
    };

    window.openRegenRecoveryModal = function () {
        if (!isAdmin()) { showToast(t('setAdminOnlyHint'), 'error'); return; }
        showInlineError('regenErrorText', '');
        document.getElementById('regenCurPass').value = '';
        document.getElementById('regenStepAuth')?.classList.remove('hidden');
        document.getElementById('regenStepResult')?.classList.add('hidden');
        document.getElementById('regenRecoveryModal')?.classList.remove('hidden');
    };
    window.closeRegenRecoveryModal = function () { document.getElementById('regenRecoveryModal')?.classList.add('hidden'); };

    window.submitRegenRecoveryKey = async function () {
        const curPass = document.getElementById('regenCurPass')?.value || '';
        const adm = await verifyAnyAdminPassword(curPass);
        if (!adm) {
            playBeep('error');
            showInlineError('regenErrorText', t('userWrongPass')); return;
        }
        lastGeneratedRecoveryKey = generateRecoveryKey();
        const rHash = await hashPassword(lastGeneratedRecoveryKey);
        appSettings.recoveryKeyHash = rHash.hash;
        appSettings.recoveryKeySalt = rHash.salt;
        await saveState(true);
        if (isDesktopApp && window.desktopAPI.saveRecoveryKeyHidden) {
            await window.desktopAPI.saveRecoveryKeyHidden(lastGeneratedRecoveryKey, adm.name);
        }
        document.getElementById('regenKeyDisplay').textContent = lastGeneratedRecoveryKey;
        document.getElementById('regenStepAuth')?.classList.add('hidden');
        document.getElementById('regenStepResult')?.classList.remove('hidden');
        playBeep('complete');
    };

    window.handleOnboardingPhoto = async function (event) {
        return new Promise((resolve) => {
            if (!file) { resolve(''); return; }
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.82));
                };
                img.onerror = () => resolve('');
                img.src = e.target.result;
            };
            reader.onerror = () => resolve('');
            reader.readAsDataURL(file);
        });
    }

    function resizeImageFileToDataUrl(file, maxSize = 160) {
        return new Promise((resolve) => {
            if (!file) { resolve(''); return; }
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.82));
                };
                img.onerror = () => resolve('');
                img.src = e.target.result;
            };
            reader.onerror = () => resolve('');
            reader.readAsDataURL(file);
        });
    }

    function updateHeaderUserPill() {
        // Користувачі керуються виключно всередині вкладки «⚙️ Налаштування»
        const btn = document.getElementById('headerUserBtn');
        if (btn) btn.classList.add('hidden');
    }

    window.handleOnboardingPhoto = async function (event) {
        const file = event.target.files?.[0];
        if (!file) return;
        onboardingAvatarData = await resizeImageFileToDataUrl(file);
        const prev = document.getElementById('onbAvatarPreview');
        if (prev && onboardingAvatarData) {
            prev.innerHTML = `<img src="${onboardingAvatarData}" class="w-full h-full object-cover rounded-full">`;
        }
    };

    window.submitOnboardingAdmin = async function () {
        const name = (document.getElementById('onbAdminName')?.value || '').trim();
        const pass = document.getElementById('onbAdminPass')?.value || '';
        const pass2 = document.getElementById('onbAdminPassConfirm')?.value || '';

        if (!name) { showInlineError('onbErrorText', t('onbErrName')); return; }
        if (pass.length < 4) { showInlineError('onbErrorText', t('onbErrPassLen')); return; }
        if (pass !== pass2) { showInlineError('onbErrorText', t('onbErrPassMatch')); return; }
        showInlineError('onbErrorText', '');

        const { hash, salt } = await hashPassword(pass);
        const admin = {
            id: 'usr_' + Date.now(),
            name,
            role: 'admin',
            avatarDataUrl: onboardingAvatarData || '',
            passwordHash: hash,
            passwordSalt: salt,
            active: true,
            createdAt: new Date().toISOString()
        };

        lastGeneratedRecoveryKey = generateRecoveryKey();
        const rHash = await hashPassword(lastGeneratedRecoveryKey);
        appSettings.recoveryKeyHash = rHash.hash;
        appSettings.recoveryKeySalt = rHash.salt;

        appSettings.users = [admin, ...onboardingExtraUsers];
        appSettings.activeUserId = admin.id;
        onboardingAvatarData = '';
        onboardingExtraUsers = [];
        await saveState(true);

        if (isDesktopApp && window.desktopAPI.saveRecoveryKeyHidden) {
            await window.desktopAPI.saveRecoveryKeyHidden(lastGeneratedRecoveryKey, admin.name);
        }

        document.getElementById('onbRecoveryKeyDisplay').textContent = lastGeneratedRecoveryKey;
        document.getElementById('onbStepForm')?.classList.add('hidden');
        document.getElementById('onbStepRecovery')?.classList.remove('hidden');
        playBeep('complete');
    };

    window.openUserSwitchModal = function () {
        const modal = document.getElementById('userSwitchModal');
        const listEl = document.getElementById('userSwitchList');
        if (!modal || !listEl) return;
        selectedSwitchUserId = appSettings.activeUserId;
        const users = getUsers();
        listEl.innerHTML = users.map(u => {
            const activeNow = u.id === appSettings.activeUserId;
            const disabled = u.active === false;
            return `
                <button type="button" ${disabled ? 'disabled' : ''} onclick="selectSwitchUser('${u.id}')" id="swUsr_${u.id}" class="w-full p-3 rounded-xl border ${activeNow ? 'border-blue-500 bg-blue-500/10' : 'border-theme bg-muted-theme'} flex items-center justify-between gap-3 text-left transition ${disabled ? 'opacity-45 cursor-not-allowed' : 'hover:border-blue-500 cursor-pointer'}">
                    <div class="flex items-center gap-3 min-w-0">
                        ${renderAvatarHtml(u, 'w-9 h-9 text-xs')}
                        <div class="min-w-0">
                            <div class="text-xs font-extrabold text-main truncate">${escapeHtml(u.name)}</div>
                            <div class="text-[10px] font-bold ${u.role === 'admin' ? 'text-indigo-600 dark:text-indigo-300' : 'text-emerald-600 dark:text-emerald-400'}">${u.role === 'admin' ? t('roleAdmin') : t('roleStaff')}${disabled ? ' · ' + t('userInactive') : ''}</div>
                        </div>
                    </div>
                    ${activeNow ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-600 text-white">${t('userActiveNow')}</span>` : ''}
                </button>`;
        }).join('');
        const pIn = document.getElementById('userSwitchPassword');
        if (pIn) pIn.value = '';
        modal.classList.remove('hidden');
    };

    window.closeUserSwitchModal = function () {
        document.getElementById('userSwitchModal')?.classList.add('hidden');
    };

    window.selectSwitchUser = function (userId) {
        selectedSwitchUserId = userId;
        getUsers().forEach(u => {
            const el = document.getElementById(`swUsr_${u.id}`);
            if (el) {
                el.classList.toggle('border-blue-500', u.id === userId);
                el.classList.toggle('bg-blue-500/10', u.id === userId);
            }
        });
        document.getElementById('userSwitchPassword')?.focus();
    };

    window.submitUserSwitch = async function () {
        const u = getUsers().find(x => x.id === selectedSwitchUserId && x.active !== false);
        if (!u) return;
        const pass = document.getElementById('userSwitchPassword')?.value || '';
        const ok = await verifyPassword(pass, u.passwordSalt, u.passwordHash);
        if (!ok) {
            playBeep('error');
            showInlineError('userSwitchErrorText', t('userWrongPass'));
            return;
        }
        showInlineError('userSwitchErrorText', '');
        appSettings.activeUserId = u.id;
        await saveState(true);
        window.closeUserSwitchModal();
        updateHeaderUserPill();
        renderAll();
        if (activeTabName === 'settings') renderSettingsWorkspace();
        if (activeTabName === 'archive') renderArchiveWorkspace();
        playBeep('complete');
    };

    let userEditorResetPhoto = false;

    window.resetUserEditorPhoto = function () {
        userFormAvatarData = '';
        userEditorResetPhoto = true;
    };

    window.openUserEditorModal = function (userId = null) {
        if (!isAdmin()) { showToast(t('setAdminOnlyHint'), 'error'); return; }
        editingUserId = userId;
        userFormAvatarData = '';
        userEditorResetPhoto = false;
        const u = userId ? getUsers().find(x => x.id === userId) : null;
        document.getElementById('ueName').value = u ? u.name : '';
        document.getElementById('ueRole').value = u ? u.role : 'staff';
        document.getElementById('ueRole').disabled = false;
        document.getElementById('ueCurPassWrap')?.classList.add('hidden');
        if (document.getElementById('ueCurPass')) document.getElementById('ueCurPass').value = '';
        if (document.getElementById('ueNewPass')) {
            document.getElementById('ueNewPass').value = '';
            document.getElementById('ueNewPass').placeholder = u ? t('setUserNewPassPh') : t('setUserPassPh');
        }
        if (document.getElementById('ueNewPassConfirm')) document.getElementById('ueNewPassConfirm').value = '';
        const errEl = document.getElementById('ueErrorText');
        if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
        document.getElementById('userEditorModal')?.classList.remove('hidden');
    };

    window.deleteUserAccount = async function (userId) {
        if (!isAdmin()) { showToast(t('setAdminOnlyHint'), 'error'); return; }
        const users = getUsers();
        const target = users.find(u => u.id === userId);
        if (!target) return;
        const activeAdmins = users.filter(u => u.role === 'admin' && u.active !== false);
        if (target.role === 'admin' && activeAdmins.length <= 1) {
            playBeep('error');
            showToast(t('usrLastAdminWarn'), 'error');
            return;
        }
        if (!confirm(t('usrDeleteConfirmMsg', { name: target.name }))) return;
        appSettings.users = users.filter(u => u.id !== userId);
        if (appSettings.activeUserId === userId) {
            appSettings.activeUserId = appSettings.users[0]?.id || null;
        }
        await saveState(true);
        if (typeof renderSettingsWorkspace === 'function') renderSettingsWorkspace();
        playBeep('overstock');
        showToast(t('usrDeletedToast'), 'info');
    };

    window.closeUserEditorModal = function () {
        document.getElementById('userEditorModal')?.classList.add('hidden');
    };

    window.handleUserEditorPhoto = async function (event) {
        const file = event.target.files?.[0];
        if (!file) return;
        userFormAvatarData = await resizeImageFileToDataUrl(file);
    };

    window.saveUserFromEditor = async function () {
        if (!isAdmin()) return;
        const name = (document.getElementById('ueName')?.value || '').trim();
        const role = document.getElementById('ueRole')?.value || 'staff';
        const newPass = document.getElementById('ueNewPass')?.value || '';
        const newPass2 = document.getElementById('ueNewPassConfirm')?.value || '';
        const errEl = document.getElementById('ueErrorText');
        const showErr = (m) => { if (errEl) { errEl.textContent = m; errEl.classList.remove('hidden'); } };

        if (!name) { showErr(t('onbErrName')); return; }

        if (editingUserId) {
            const u = getUsers().find(x => x.id === editingUserId);
            if (!u) return;
            // Захист від пониження останнього єдиного Адміністратора
            const activeAdmins = getUsers().filter(x => x.role === 'admin' && x.active !== false);
            if (u.role === 'admin' && role !== 'admin' && activeAdmins.length <= 1) {
                showErr(t('usrLastAdminWarn'));
                return;
            }
            if (newPass) {
                if (newPass.length < 4) { showErr(t('onbErrPassLen')); return; }
                if (newPass2 && newPass !== newPass2) { showErr(t('onbErrPassMatch')); return; }
                const hashed = await hashPassword(newPass);
                u.passwordHash = hashed.hash;
                u.passwordSalt = hashed.salt;
            }
            u.name = name;
            u.role = role;
            if (userEditorResetPhoto) u.avatarDataUrl = '';
            else if (userFormAvatarData) u.avatarDataUrl = userFormAvatarData;
        } else {
            if (newPass.length < 4) { showErr(t('onbErrPassLen')); return; }
            if (newPass2 && newPass !== newPass2) { showErr(t('onbErrPassMatch')); return; }
            const hashed = await hashPassword(newPass);
            appSettings.users.push({
                id: 'usr_' + Date.now(),
                name, role,
                avatarDataUrl: userFormAvatarData || '',
                passwordHash: hashed.hash,
                passwordSalt: hashed.salt,
                active: true,
                createdAt: new Date().toISOString()
            });
        }
        await saveState(true);
        window.closeUserEditorModal();
        updateHeaderUserPill();
        renderSettingsWorkspace();
        playBeep('complete');
        showToast(t('usrUpdatedToast'), 'success');
    };

    window.toggleUserActive = async function (userId) {
        if (!isAdmin()) return;
        const u = getUsers().find(x => x.id === userId);
        if (!u || u.id === appSettings.activeUserId) return;
        u.active = u.active === false ? true : false;
        await saveState(true);
        renderSettingsWorkspace();
    };

    window.toggleBlindModeSetting = function (checked) {
        if (!isAdmin()) { showToast(t('setAdminOnlyHint'), 'error'); return; }
        appSettings.blindMode = Boolean(checked);
        saveState(true);
        renderAll();
    };

    window.pickSecondaryBackupFolder = async function () {
        if (!isAdmin()) { showToast(t('setAdminOnlyHint'), 'error'); return; }
        if (!isDesktopApp || !window.desktopAPI.selectFolderDialog) return;
        const res = await window.desktopAPI.selectFolderDialog();
        if (res && res.ok && res.folderPath) {
            appSettings.secondaryBackupDir = res.folderPath;
            await saveState(true);
            renderSettingsWorkspace();
            showToast(t('setSecondarySaved'), 'success');
        }
    };

    window.clearSecondaryBackupFolder = async function () {
        if (!isAdmin()) return;
        appSettings.secondaryBackupDir = '';
        await saveState(true);
        renderSettingsWorkspace();
    };

    window.openSecondaryBackupFolder = async function () {
        if (isDesktopApp && appSettings.secondaryBackupDir && window.desktopAPI.openFolder) {
            await window.desktopAPI.openFolder(appSettings.secondaryBackupDir);
        }
    };

    function renderUsersSettingsCard() {
        const listEl = document.getElementById('adminUsersList');
        const hintEl = document.getElementById('adminSecurityHint');
        const addBtn = document.getElementById('adminAddUserBtn');
        const blindToggle = document.getElementById('settingBlindMode');
        const secPath = document.getElementById('adminSecondaryBackupPath');
        const admin = isAdmin();

        if (hintEl) hintEl.classList.toggle('hidden', admin);
        if (addBtn) addBtn.classList.toggle('hidden', !admin);
        if (blindToggle) { blindToggle.checked = Boolean(appSettings.blindMode); blindToggle.disabled = !admin; }
        if (secPath) secPath.textContent = appSettings.secondaryBackupDir || t('setSecondBackupNone');

        if (!listEl) return;
        const users = getUsers();
        listEl.innerHTML = users.map(u => `
            <div class="p-3 rounded-xl bg-muted-theme border border-theme flex items-center justify-between gap-3 ${u.active === false ? 'opacity-55' : ''}">
                <div class="flex items-center gap-3 min-w-0">
                    ${renderAvatarHtml(u, 'w-9 h-9 text-xs')}
                    <div class="min-w-0">
                        <div class="text-xs font-extrabold text-main truncate">${escapeHtml(u.name)}</div>
                        <div class="text-[10px] font-bold ${u.role === 'admin' ? 'text-indigo-600 dark:text-indigo-300' : 'text-emerald-600 dark:text-emerald-400'}">${u.role === 'admin' ? t('roleAdmin') : t('roleStaff')}${u.active === false ? ' · ' + t('userInactive') : ''}</div>
                    </div>
                </div>
                ${admin ? `
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="openUserEditorModal('${u.id}')" class="px-2.5 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-700 dark:text-blue-300 text-[11px] font-bold cursor-pointer" title="${escapeHtml(t('setEditProfileBtn'))}">✏️</button>
                    <button type="button" onclick="deleteUserAccount('${u.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-300 text-[11px] font-bold cursor-pointer" title="${escapeHtml(t('usrDeleteBtn'))}">🗑️</button>
                </div>` : ''}
            </div>`).join('');
    }

    const _origRenderSettings = window.renderSettingsWorkspace;
    window.renderSettingsWorkspace = async function () {
        renderUsersSettingsCard();
        if (typeof _origRenderSettings === 'function') await _origRenderSettings();
    };

    const _origApplyLanguage = window.applyLanguage;
    window.applyLanguage = function () {
        if (typeof _origApplyLanguage === 'function') _origApplyLanguage();
        syncOnboardingLangButtons();
        updateHeaderUserPill();
        updateMultiplierBadges();
        renderRecentScansStrip();
        if (activeTabName === 'settings') renderUsersSettingsCard();
        if (activeTabName === 'stats') renderTopProblematicProducts();
    };

    // ---------------------------------------------------------------------
    // 14. CRASH RECOVERY + ІНІЦІАЛІЗАЦІЯ V1.2.0
    // ---------------------------------------------------------------------
    const _origLoadState = window.loadState;
    window.loadState = async function () {
        if (isDesktopApp) {
            try {
                const res = await window.desktopAPI.loadDatabase();
                if (res && res.ok) {
                    crashRecoveryDetected = Boolean(res.hadCrashLock);
                }
            } catch (_) {}
        }
        await _origLoadState();
        ensureSessionArrays();
    };

    window.acceptCrashRecovery = function () {
        document.getElementById('crashRecoveryModal')?.classList.add('hidden');
        switchAppModule('inventory');
        focusScanner();
    };

    window.pauseCrashRecovery = function () {
        document.getElementById('crashRecoveryModal')?.classList.add('hidden');
        pauseCurrentInventory();
    };

    // Гарячі клавіші F4 (множник) та Ctrl+Z (скасувати останній пік)
    window.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            updateHeaderUserPill();
            renderRecentScansStrip();
            updateMultiplierBadges();

            // Майстер першого запуску, якщо ще немає користувачів
            if (getUsers().length === 0) {
                document.getElementById('onboardingModal')?.classList.remove('hidden');
                setTimeout(() => document.getElementById('onbAdminName')?.focus(), 100);
            } else if (crashRecoveryDetected && inventoryItems.length > 0) {
                document.getElementById('crashRecoveryModal')?.classList.remove('hidden');
            }

            if (isDesktopApp && window.desktopAPI.onHotkeyMultiplier) {
                window.desktopAPI.onHotkeyMultiplier(() => window.openMultiplierModal());
            }
        }, 120);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                window.closeMultiplierModal();
                window.closeFinalReportModal();
                window.closeUserSwitchModal();
                window.closeUserEditorModal();
                if (currentDiscontinuedScanCtx) window.keepDiscontinued();
            } else if (!isDesktopApp && e.key === 'F4') {
                e.preventDefault();
                window.openMultiplierModal();
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
                const tag = (document.activeElement?.tagName || '').toLowerCase();
                const inInput = tag === 'input' || tag === 'textarea';
                if (!inInput || document.activeElement?.id === 'scannerInput' || document.activeElement?.id === 'blindScannerInput') {
                    e.preventDefault();
                    window.undoLastScan();
                }
            }
        });
    });

    // Експортуємо функції для автоматичного тестування (Node/VM)
    window.__v12Helpers = {
        hashPassword, verifyPassword, computeReportMetrics,
        setScanMultiplier, getPendingMultiplier: () => pendingScanMultiplier,
        applyScanToItem, undoLastScan: window.undoLastScan
    };
})();
