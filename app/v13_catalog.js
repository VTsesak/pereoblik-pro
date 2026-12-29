// =========================================================================
// PEREOBLIK PRO v1.3.0 — ВЛАСНИЙ КАТАЛОГ ТОВАРІВ + 3 РЕЖИМИ ПЕРЕОБЛІКУ
// Режим 1: Весь каталог
// Режим 2: Вибрані папки / позиції
// Режим 3: Вічне сканування (автостворення нових товарів у Каталог + Переоблік)
// =========================================================================

(function () {
    'use strict';

    const V13_I18N = {
        uk: {
            tabCatalog: 'Каталог',
            catTitle: '🗂️ Каталог товарів',
            catSubtitle: 'Локальна база товарів із папками — працює без Excel та CRM.',
            catFoldersTitle: 'Папки / Категорії',
            catAllItems: 'Усі товари',
            catNoFolder: 'Без папки',
            catNewFolderBtn: '+ Папка',
            catNewFolderPh: 'Назва папки (напр. Напої)...',
            catRenameFolderPrompt: 'Нова назва папки:',
            catDeleteFolderConfirm: 'Видалити папку «{name}»? Товари залишаться у «Без папки».',
            catAddItemBtn: '+ Додати товар',
            catSearchPh: 'Пошук за назвою, штрих-кодом або ціною...',
            catStartBtn: '🚀 Запустити переоблік',
            catFromCatalogBtn: '🚀 З каталогу',
            catExportBtn: '📥 Експорт в Excel',
            catImportBtn: '📤 Імпорт Excel/CSV',
            catEmptyTitle: 'Каталог поки порожній',
            catEmptyHint: 'Додайте товари вручну, імпортуйте Excel/CSV або запустіть режим <b>«♾️ Вічне сканування»</b>, щоб наповнювати каталог прямо сканером.',
            catItemModalAdd: 'Новий товар у каталозі',
            catItemModalEdit: 'Редагувати товар у каталозі',
            catFieldName: 'Назва товару *',
            catFieldNamePh: 'Введіть назву...',
            catFieldBarcode: 'Штрих-код (можна пікнути сканером)',
            catFieldBarcodePh: 'Скануйте або введіть...',
            catFieldPrice: 'Ціна (грн)',
            catFieldQty: 'Планова кількість',
            catFieldFolder: 'Папка / Категорія',
            catFieldPhoto: 'Фото (необов’язково)',
            catSkipPhoto: 'Без фото',
            catSaveBtn: '💾 Зберегти',
            catDeleteItem: 'Видалити',
            catEditItem: 'Редагувати',
            catItemsCount: '{n} тов.',
            catModeTitle: '🚀 Оберіть режим запуску переобліку',
            catModeSub: 'Працюйте з власною локальною базою без зовнішніх файлів.',
            catMode1Title: '📦 Весь каталог',
            catMode1Desc: 'Підтягує абсолютно всі товари з каталогу в активний переоблік.',
            catMode2Title: '☑️ Вибрані папки / позиції',
            catMode2Desc: 'Оберіть конкретні папки (напр. «Вітрина №1») або окремі товари галочками.',
            catMode3Title: '♾️ Вічне сканування',
            catMode3Desc: 'Пікайте все підряд! Нові штрих-коди одразу зберігаються і в переоблік (+1 шт.), і назавжди в Каталог.',
            catSelectTitle: '☑️ Виберіть папки та позиції',
            catSelectAll: 'Вибрати все',
            catSelectNone: 'Зняти все',
            catSelectLaunch: '🚀 Запустити вибрані ({n})',
            catSelectEmptyWarn: 'Виберіть хоча б одну позицію!',
            catEternalBadge: '♾️ Режим: Вічне сканування',
            catEternalStopBtn: 'Зупинити / Вийти',
            catEternalExitTitle: 'Вийти з режиму «Вічне сканування»?',
            catEternalExitDesc: 'У поточному переобліку вже є відскановані товари. Оберіть, що зробити:',
            catEternalExitSave: '💾 Зберегти в архів / на паузу',
            catEternalExitContinue: 'Продовжити сканування',
            catEternalExitDiscard: 'Вийти без збереження',
            catEternalStoppedToast: 'Режим «Вічне сканування» вимкнено.',
            catEternalTitle: 'Новий товар у режимі «Вічне сканування»',
            catEternalSaveBtn: '✅ Зберегти і +1 шт.',
            catEternalAddedToast: '➕ Додано в Каталог і переоблік (+1): {name}',
            catEternalExistsToast: '♾️ Додано з Каталогу (+{n}): {name}',
            catStartedAllToast: 'Запущено переоблік: весь каталог ({n} тов.)',
            catStartedSelectedToast: 'Запущено переоблік: вибрано {n} тов.',
            catStartedEternalToast: '♾️ Режим «Вічне сканування» активовано! Пікайте товари.',
            catExportedToast: 'Каталог експортовано в Excel!',
            catImportedToast: 'Імпортовано {n} товарів у каталог!',
            catEmptyCatalogWarn: 'Спочатку додайте товари в каталог або запустіть «♾️ Вічне сканування»!',
            catAdminOnly: '🔒 Видаляти та редагувати існуючі позиції каталогу може лише Адміністратор.',
            catSavedToast: 'Товар збережено в каталозі!',
            catDeletedToast: 'Товар видалено з каталогу.',
            catFolderCreatedToast: 'Папку створено!',
            catFolderRenamedToast: 'Папку перейменовано!',
            catFolderDeletedToast: 'Папку видалено.'
        },
        en: {
            tabCatalog: 'Catalog',
            catTitle: '🗂️ Product Catalog',
            catSubtitle: 'Local product database with folders — works without Excel or CRM.',
            catFoldersTitle: 'Folders / Categories',
            catAllItems: 'All products',
            catNoFolder: 'Unfiled',
            catNewFolderBtn: '+ Folder',
            catNewFolderPh: 'Folder name (e.g. Drinks)...',
            catRenameFolderPrompt: 'New folder name:',
            catDeleteFolderConfirm: 'Delete folder “{name}”? Products will stay in “Unfiled”.',
            catAddItemBtn: '+ Add product',
            catSearchPh: 'Search by name, barcode, or price...',
            catStartBtn: '🚀 Start stocktake',
            catFromCatalogBtn: '🚀 From catalog',
            catExportBtn: '📥 Export Excel',
            catImportBtn: '📤 Import Excel/CSV',
            catEmptyTitle: 'Catalog is empty',
            catEmptyHint: 'Add products manually, import Excel/CSV, or start <b>“♾️ Eternal Scanning”</b> to populate your catalog right from the barcode scanner.',
            catItemModalAdd: 'New catalog product',
            catItemModalEdit: 'Edit catalog product',
            catFieldName: 'Product name *',
            catFieldNamePh: 'Enter name...',
            catFieldBarcode: 'Barcode (scan directly)',
            catFieldBarcodePh: 'Scan or type...',
            catFieldPrice: 'Price',
            catFieldQty: 'Planned qty',
            catFieldFolder: 'Folder / Category',
            catFieldPhoto: 'Photo (optional)',
            catSkipPhoto: 'No photo',
            catSaveBtn: '💾 Save',
            catDeleteItem: 'Delete',
            catEditItem: 'Edit',
            catItemsCount: '{n} items',
            catModeTitle: '🚀 Choose stocktake mode',
            catModeSub: 'Work with your built-in local database without external files.',
            catMode1Title: '📦 Entire catalog',
            catMode1Desc: 'Loads every product from your catalog into the active stocktake.',
            catMode2Title: '☑️ Selected folders / items',
            catMode2Desc: 'Check specific folders (e.g. “Display #1”) or individual products.',
            catMode3Title: '♾️ Eternal Scanning',
            catMode3Desc: 'Scan everything continuously! New barcodes save immediately to both the stocktake (+1 pc) and Catalog.',
            catSelectTitle: '☑️ Select folders and items',
            catSelectAll: 'Select all',
            catSelectNone: 'Clear all',
            catSelectLaunch: '🚀 Launch selected ({n})',
            catSelectEmptyWarn: 'Select at least one item!',
            catEternalBadge: '♾️ Mode: Eternal Scanning',
            catEternalStopBtn: 'Stop / Exit',
            catEternalExitTitle: 'Exit Eternal Scanning mode?',
            catEternalExitDesc: 'Your current stocktake already contains scanned items. Choose an action:',
            catEternalExitSave: '💾 Save to archive / pause',
            catEternalExitContinue: 'Continue scanning',
            catEternalExitDiscard: 'Exit without saving',
            catEternalStoppedToast: 'Eternal Scanning mode turned off.',
            catEternalTitle: 'New product — Eternal Scanning',
            catEternalSaveBtn: '✅ Save & +1 pc',
            catEternalAddedToast: '➕ Added to Catalog & stocktake (+1): {name}',
            catEternalExistsToast: '♾️ Added from Catalog (+{n}): {name}',
            catStartedAllToast: 'Started stocktake: entire catalog ({n} items)',
            catStartedSelectedToast: 'Started stocktake: {n} selected items',
            catStartedEternalToast: '♾️ Eternal Scanning mode active! Start scanning.',
            catExportedToast: 'Catalog exported to Excel!',
            catImportedToast: 'Imported {n} products into catalog!',
            catEmptyCatalogWarn: 'Add products first or launch “♾️ Eternal Scanning”!',
            catAdminOnly: '🔒 Only Administrators can edit or delete existing catalog items.',
            catSavedToast: 'Product saved to catalog!',
            catDeletedToast: 'Product removed from catalog.',
            catFolderCreatedToast: 'Folder created!',
            catFolderRenamedToast: 'Folder renamed!',
            catFolderDeletedToast: 'Folder deleted.'
        }
    };

    Object.assign(I18N.uk, V13_I18N.uk);
    Object.assign(I18N.en, V13_I18N.en);

    DEFAULT_SETTINGS.catalogFolders = [];
    DEFAULT_SETTINGS.catalogItems = [];
    DEFAULT_SETTINGS.lastCatalogFolderId = null;

    let selectedCatalogFolder = '__all__'; // '__all__' | '__none__' | folderId
    let editingCatalogItemId = null;
    let catalogItemPhotoData = '';
    let eternalPhotoData = '';
    let eternalScanCtx = null; // { barcode, fromBlindMode, mult }
    let selectorCheckedIds = new Set();

    function getFolders() {
        if (!Array.isArray(appSettings.catalogFolders)) appSettings.catalogFolders = [];
        return appSettings.catalogFolders;
    }

    function getCatalogItems() {
        if (!Array.isArray(appSettings.catalogItems)) appSettings.catalogItems = [];
        return appSettings.catalogItems;
    }

    function isAdminRole() {
        const users = Array.isArray(appSettings.users) ? appSettings.users : [];
        const u = users.find(x => x.id === appSettings.activeUserId && x.active !== false) ||
                  users.find(x => x.active !== false);
        return !u || u.role === 'admin';
    }

    function getFolderName(folderId) {
        if (!folderId) return t('catNoFolder');
        const f = getFolders().find(x => x.id === folderId);
        return f ? f.name : t('catNoFolder');
    }

    function resizePhotoFile(file, maxSize = 200) {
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
                    resolve(c.toDataURL('image/jpeg', 0.82));
                };
                img.onerror = () => resolve('');
                img.src = e.target.result;
            };
            reader.onerror = () => resolve('');
            reader.readAsDataURL(file);
        });
    }

    function catalogItemToInventoryItem(cat, initialScanned = 0) {
        return {
            id: 'catinv_' + cat.id,
            catalogId: cat.id,
            barcode: cat.barcode || '',
            productCodeId: '',
            imageUrl: cat.photoDataUrl || '',
            name: cat.name,
            expectedQty: Number(cat.expectedQty || 0),
            scannedQty: initialScanned,
            scannerScannedQty: initialScanned,
            manualScannedQty: 0,
            reservedQty: 0,
            price: Number(cat.price || 0),
            isDiscontinued: false,
            extraDetails: {
                [t('catFieldFolder')]: getFolderName(cat.folderId)
            }
        };
    }

    function populateFolderSelect(selectEl, selectedId = '') {
        if (!selectEl) return;
        const folders = getFolders();
        selectEl.innerHTML = `<option value="">${escapeHtml(t('catNoFolder'))}</option>` +
            folders.map(f => `<option value="${escapeHtml(f.id)}" ${f.id === selectedId ? 'selected' : ''}>📁 ${escapeHtml(f.name)}</option>`).join('');
    }

    // ---------------------------------------------------------------------
    // 1. РЕНДЕР ВКЛАДКИ «КАТАЛОГ ТОВАРІВ»
    // ---------------------------------------------------------------------
    window.renderCatalogWorkspace = function () {
        const folders = getFolders();
        const items = getCatalogItems();
        const admin = isAdminRole();

        const addFolderRow = document.getElementById('catAddFolderRow');
        const addItemBtn = document.getElementById('catAddItemBtn');
        const importBtn = document.getElementById('catImportLabel');
        if (addFolderRow) addFolderRow.classList.toggle('hidden', !admin);
        if (addItemBtn) addItemBtn.classList.toggle('hidden', !admin);
        if (importBtn) importBtn.classList.toggle('hidden', !admin);

        // Список папок
        const fList = document.getElementById('catFoldersList');
        if (fList) {
            const countAll = items.length;
            const countNoFolder = items.filter(i => !i.folderId || !folders.some(f => f.id === i.folderId)).length;
            const btnCls = (active) => active
                ? 'w-full px-3 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold flex items-center justify-between gap-2 cursor-pointer shadow-sm'
                : 'w-full px-3 py-2 rounded-xl bg-muted-theme hover:bg-blue-500/10 border border-theme text-sub hover:text-main text-xs font-bold flex items-center justify-between gap-2 cursor-pointer';

            let html = `
                <button type="button" onclick="selectCatalogFolder('__all__')" class="${btnCls(selectedCatalogFolder === '__all__')}">
                    <span class="truncate">📦 ${escapeHtml(t('catAllItems'))}</span>
                    <span class="opacity-80 font-mono">${countAll}</span>
                </button>
                <button type="button" onclick="selectCatalogFolder('__none__')" class="${btnCls(selectedCatalogFolder === '__none__')}">
                    <span class="truncate">📄 ${escapeHtml(t('catNoFolder'))}</span>
                    <span class="opacity-80 font-mono">${countNoFolder}</span>
                </button>`;

            html += folders.map(f => {
                const cnt = items.filter(i => i.folderId === f.id).length;
                const active = selectedCatalogFolder === f.id;
                return `
                    <div class="flex items-center gap-1">
                        <button type="button" onclick="selectCatalogFolder('${escapeHtml(f.id)}')" class="${btnCls(active)} flex-1 min-w-0">
                            <span class="truncate">📁 ${escapeHtml(f.name)}</span>
                            <span class="opacity-80 font-mono">${cnt}</span>
                        </button>
                        ${admin ? `
                            <button type="button" onclick="renameCatalogFolder('${escapeHtml(f.id)}')" class="p-1.5 rounded-lg hover:bg-blue-500/15 text-xs text-sub cursor-pointer" title="Rename">✏️</button>
                            <button type="button" onclick="deleteCatalogFolder('${escapeHtml(f.id)}')" class="p-1.5 rounded-lg hover:bg-rose-500/15 text-xs text-rose-500 cursor-pointer" title="Delete">🗑️</button>
                        ` : ''}
                    </div>`;
            }).join('');
            fList.innerHTML = html;
        }

        // Фільтровані товари
        const q = (document.getElementById('catSearchInput')?.value || '').trim().toLowerCase();
        const filtered = items.filter(item => {
            if (selectedCatalogFolder === '__none__') {
                if (item.folderId && folders.some(f => f.id === item.folderId)) return false;
            } else if (selectedCatalogFolder !== '__all__') {
                if (item.folderId !== selectedCatalogFolder) return false;
            }
            if (!q) return true;
            return (item.name || '').toLowerCase().includes(q) ||
                   (item.barcode || '').toLowerCase().includes(q) ||
                   String(item.price || '').includes(q);
        });

        const grid = document.getElementById('catItemsGrid');
        const countBadge = document.getElementById('catItemsCountBadge');
        if (countBadge) countBadge.textContent = t('catItemsCount', { n: filtered.length });
        if (!grid) return;

        if (!filtered.length) {
            grid.innerHTML = `
                <div class="col-span-full py-14 px-4 text-center space-y-2">
                    <div class="text-4xl">🗂️</div>
                    <div class="text-sm font-extrabold text-main">${t('catEmptyTitle')}</div>
                    <p class="text-xs text-sub max-w-md mx-auto">${t('catEmptyHint')}</p>
                </div>`;
            return;
        }

        grid.innerHTML = filtered.map(item => `
            <div class="p-3.5 rounded-2xl bg-muted-theme border border-theme hover:border-blue-500/40 transition flex flex-col justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0">
                    <div class="w-14 h-14 rounded-xl bg-white/70 dark:bg-slate-800 border border-theme overflow-hidden flex items-center justify-center shrink-0">
                        ${item.photoDataUrl ? `<img src="${escapeHtml(item.photoDataUrl)}" class="w-full h-full object-cover">` : '<span class="text-xl opacity-50">📦</span>'}
                    </div>
                    <div class="min-w-0 flex-1 space-y-1">
                        <div class="text-xs sm:text-sm font-extrabold text-main leading-snug line-clamp-2">${escapeHtml(item.name)}</div>
                        <div class="flex flex-wrap gap-1.5 text-[10px]">
                            <span class="px-1.5 py-0.5 rounded bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 font-bold">📁 ${escapeHtml(getFolderName(item.folderId))}</span>
                            ${item.barcode ? `<span class="px-1.5 py-0.5 rounded bg-blue-500/12 text-blue-700 dark:text-blue-300 font-mono font-bold">${escapeHtml(item.barcode)}</span>` : ''}
                        </div>
                    </div>
                </div>
                <div class="flex items-center justify-between gap-2 pt-2 border-t border-theme/60">
                    <div class="text-xs">
                        <span class="font-black text-emerald-600 dark:text-emerald-400 font-mono">${Number(item.price || 0).toFixed(2)} ${t('currency')}</span>
                        <span class="text-dim ml-2 font-mono">×${Number(item.expectedQty || 0)}</span>
                    </div>
                    ${admin ? `
                        <div class="flex items-center gap-1">
                            <button type="button" onclick="openCatalogItemModal('${escapeHtml(item.id)}')" class="px-2 py-1 rounded-lg bg-blue-500/12 hover:bg-blue-500/22 text-blue-700 dark:text-blue-300 text-[11px] font-bold cursor-pointer">✏️</button>
                            <button type="button" onclick="deleteCatalogItem('${escapeHtml(item.id)}')" class="px-2 py-1 rounded-lg bg-rose-500/12 hover:bg-rose-500/22 text-rose-600 dark:text-rose-400 text-[11px] font-bold cursor-pointer">🗑️</button>
                        </div>` : ''}
                </div>
            </div>`).join('');
    };

    // ---------------------------------------------------------------------
    // 2. CRUD ПАПОК І ТОВАРІВ
    // ---------------------------------------------------------------------
    window.selectCatalogFolder = function (folderId) {
        selectedCatalogFolder = folderId;
        window.renderCatalogWorkspace();
    };

    window.createCatalogFolder = function () {
        if (!isAdminRole()) { showToast(t('catAdminOnly'), 'error'); return; }
        const inp = document.getElementById('catNewFolderInput');
        const name = (inp?.value || '').trim();
        if (!name) return;
        const folder = { id: 'fld_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), name };
        getFolders().push(folder);
        inp.value = '';
        saveState(true);
        playBeep('complete');
        showToast(t('catFolderCreatedToast'), 'success');
        window.renderCatalogWorkspace();
    };

    window.renameCatalogFolder = function (folderId) {
        if (!isAdminRole()) { showToast(t('catAdminOnly'), 'error'); return; }
        const f = getFolders().find(x => x.id === folderId);
        if (!f) return;
        const next = prompt(t('catRenameFolderPrompt'), f.name);
        if (!next || !next.trim()) return;
        f.name = next.trim();
        saveState(true);
        showToast(t('catFolderRenamedToast'), 'info');
        window.renderCatalogWorkspace();
    };

    window.deleteCatalogFolder = function (folderId) {
        if (!isAdminRole()) { showToast(t('catAdminOnly'), 'error'); return; }
        const f = getFolders().find(x => x.id === folderId);
        if (!f) return;
        if (!confirm(t('catDeleteFolderConfirm', { name: f.name }))) return;
        appSettings.catalogFolders = getFolders().filter(x => x.id !== folderId);
        getCatalogItems().forEach(it => { if (it.folderId === folderId) it.folderId = ''; });
        if (selectedCatalogFolder === folderId) selectedCatalogFolder = '__all__';
        saveState(true);
        showToast(t('catFolderDeletedToast'), 'info');
        window.renderCatalogWorkspace();
    };

    window.openCatalogItemModal = function (itemId = null) {
        if (!isAdminRole()) { showToast(t('catAdminOnly'), 'error'); return; }
        editingCatalogItemId = itemId;
        catalogItemPhotoData = '';
        const item = itemId ? getCatalogItems().find(x => x.id === itemId) : null;
        document.getElementById('catItemModalTitle').textContent = item ? t('catItemModalEdit') : t('catItemModalAdd');
        document.getElementById('catItemName').value = item ? item.name : '';
        document.getElementById('catItemBarcode').value = item ? (item.barcode || '') : '';
        document.getElementById('catItemPrice').value = item ? Number(item.price || 0) : '';
        document.getElementById('catItemQty').value = item ? Number(item.expectedQty || 0) : 0;
        const defaultFolder = item ? (item.folderId || '') : ((selectedCatalogFolder !== '__all__' && selectedCatalogFolder !== '__none__') ? selectedCatalogFolder : '');
        populateFolderSelect(document.getElementById('catItemFolder'), defaultFolder);
        const pPrev = document.getElementById('catItemPhotoPreview');
        if (pPrev) {
            catalogItemPhotoData = item?.photoDataUrl || '';
            pPrev.innerHTML = catalogItemPhotoData ? `<img src="${escapeHtml(catalogItemPhotoData)}" class="w-full h-full object-cover rounded-xl">` : '📦';
        }
        document.getElementById('catalogItemModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('catItemName')?.focus(), 50);
    };

    window.closeCatalogItemModal = function () {
        document.getElementById('catalogItemModal')?.classList.add('hidden');
    };

    window.handleCatalogItemPhoto = async function (event) {
        const file = event.target.files?.[0];
        if (!file) return;
        catalogItemPhotoData = await resizePhotoFile(file);
        const pPrev = document.getElementById('catItemPhotoPreview');
        if (pPrev && catalogItemPhotoData) pPrev.innerHTML = `<img src="${catalogItemPhotoData}" class="w-full h-full object-cover rounded-xl">`;
    };

    window.clearCatalogItemPhoto = function () {
        catalogItemPhotoData = '';
        const pPrev = document.getElementById('catItemPhotoPreview');
        if (pPrev) pPrev.innerHTML = '📦';
    };

    window.saveCatalogItem = function () {
        if (!isAdminRole()) return;
        const name = (document.getElementById('catItemName')?.value || '').trim();
        if (!name) { showToast(t('toastEnterItemName'), 'warning'); return; }
        const barcode = cleanBarcodeValue(document.getElementById('catItemBarcode')?.value || '');
        const price = cleanNumberValue(document.getElementById('catItemPrice')?.value || 0);
        const expectedQty = Math.max(0, Math.round(cleanNumberValue(document.getElementById('catItemQty')?.value || 0)));
        const folderId = document.getElementById('catItemFolder')?.value || '';

        if (editingCatalogItemId) {
            const it = getCatalogItems().find(x => x.id === editingCatalogItemId);
            if (it) {
                it.name = name; it.barcode = barcode; it.price = price;
                it.expectedQty = expectedQty; it.folderId = folderId;
                it.photoDataUrl = catalogItemPhotoData || '';
            }
        } else {
            getCatalogItems().unshift({
                id: 'cat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
                name, barcode, price, expectedQty, folderId,
                photoDataUrl: catalogItemPhotoData || '',
                createdAt: new Date().toISOString()
            });
        }
        appSettings.lastCatalogFolderId = folderId || null;
        saveState(true);
        window.closeCatalogItemModal();
        playBeep('complete');
        showToast(t('catSavedToast'), 'success');
        window.renderCatalogWorkspace();
    };

    window.deleteCatalogItem = function (itemId) {
        if (!isAdminRole()) { showToast(t('catAdminOnly'), 'error'); return; }
        appSettings.catalogItems = getCatalogItems().filter(x => x.id !== itemId);
        saveState(true);
        showToast(t('catDeletedToast'), 'info');
        window.renderCatalogWorkspace();
    };

    // Експорт / Імпорт Каталогу (Excel / CSV)
    window.exportCatalogToExcel = function () {
        const items = getCatalogItems();
        if (!items.length) { showToast(t('catEmptyCatalogWarn'), 'warning'); return; }
        const rows = items.map((it, idx) => ({
            '№': idx + 1,
            [t('thProductName')]: it.name,
            [t('thBarcode')]: it.barcode || '',
            [t('thPrice')]: Number(it.price || 0),
            [t('thExpected')]: Number(it.expectedQty || 0),
            [t('catFieldFolder')]: getFolderName(it.folderId)
        }));
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Catalog');
        XLSX.writeFile(wb, `Catalog_${new Date().toISOString().slice(0, 10)}.xlsx`);
        showToast(t('catExportedToast'), 'success');
    };

    window.importIntoCatalog = async function (event) {
        if (!isAdminRole()) { showToast(t('catAdminOnly'), 'error'); return; }
        const file = event.target.files?.[0];
        if (!file) return;
        try {
            const buf = await file.arrayBuffer();
            const wb = XLSX.read(new Uint8Array(buf), { type: 'array' });
            const matrix = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' });
            if (matrix.length < 2) { showToast(t('toastFileEmpty'), 'warning'); return; }
            const hdrRowIdx = detectHeaderRowIndex(matrix);
            const mapping = autoDetectColumnMapping(matrix, hdrRowIdx);
            const nameIdx = mapping.indexOf('name') !== -1 ? mapping.indexOf('name') : 0;
            const bcIdx = mapping.indexOf('barcode');
            const prIdx = mapping.indexOf('price');
            const qIdx = mapping.indexOf('expectedQty');
            let added = 0;

            for (let r = hdrRowIdx + 1; r < matrix.length; r++) {
                const row = matrix[r];
                const nm = String(row?.[nameIdx] || '').trim();
                if (!nm) continue;
                getCatalogItems().push({
                    id: 'cat_' + Date.now() + '_' + r,
                    name: nm,
                    barcode: bcIdx !== -1 ? cleanBarcodeValue(row[bcIdx]) : '',
                    price: prIdx !== -1 ? cleanNumberValue(row[prIdx]) : 0,
                    expectedQty: qIdx !== -1 ? Math.max(0, Math.round(cleanNumberValue(row[qIdx]))) : 0,
                    folderId: (selectedCatalogFolder !== '__all__' && selectedCatalogFolder !== '__none__') ? selectedCatalogFolder : '',
                    photoDataUrl: '',
                    createdAt: new Date().toISOString()
                });
                added++;
            }
            saveState(true);
            playBeep('complete');
            showToast(t('catImportedToast', { n: added }), 'success');
            window.renderCatalogWorkspace();
        } catch (err) {
            showToast(t('toastFileReadErr', { err: err.message || '' }), 'error');
        } finally {
            event.target.value = '';
        }
    };

    // ---------------------------------------------------------------------
    // 3. ЗАПУСК ПЕРЕОБЛІКУ З КАТАЛОГУ — 3 РЕЖИМИ
    // ---------------------------------------------------------------------
    window.openCatalogStartModeModal = function () {
        document.getElementById('catalogStartModeModal')?.classList.remove('hidden');
    };
    window.closeCatalogStartModeModal = function () {
        document.getElementById('catalogStartModeModal')?.classList.add('hidden');
    };

    window.startStocktakeModeAll = function () {
        const items = getCatalogItems();
        if (!items.length) { showToast(t('catEmptyCatalogWarn'), 'warning'); return; }
        inventoryItems = items.map(it => catalogItemToInventoryItem(it, 0));
        currentSessionMeta = {
            id: 'sess_' + Date.now(),
            title: t('catMode1Title'),
            createdAt: new Date().toISOString(),
            mode: 'catalog_all',
            auditLog: [],
            recentScans: []
        };
        currentFilter = 'all';
        lastScannedId = null;
        window.closeCatalogStartModeModal();
        saveState(true);
        switchAppModule('inventory');
        renderAll();
        updateEternalBadge();
        playBeep('complete');
        showToast(t('catStartedAllToast', { n: inventoryItems.length }), 'success');
    };

    window.openCatalogSelectModal = function () {
        window.closeCatalogStartModeModal();
        const items = getCatalogItems();
        if (!items.length) { showToast(t('catEmptyCatalogWarn'), 'warning'); return; }
        selectorCheckedIds = new Set(items.map(i => i.id));
        renderCatalogSelectorBody();
        document.getElementById('catalogSelectModal')?.classList.remove('hidden');
    };
    window.closeCatalogSelectModal = function () {
        document.getElementById('catalogSelectModal')?.classList.add('hidden');
    };

    function renderCatalogSelectorBody() {
        const body = document.getElementById('catalogSelectBody');
        const btn = document.getElementById('catalogSelectLaunchBtn');
        if (!body) return;
        const folders = getFolders();
        const items = getCatalogItems();
        const groups = [
            ...folders.map(f => ({ id: f.id, name: f.name, items: items.filter(i => i.folderId === f.id) })),
            { id: '__none__', name: t('catNoFolder'), items: items.filter(i => !i.folderId || !folders.some(f => f.id === i.folderId)) }
        ].filter(g => g.items.length > 0);

        body.innerHTML = groups.map(g => {
            const allChecked = g.items.every(i => selectorCheckedIds.has(i.id));
            return `
                <div class="p-3 rounded-2xl bg-muted-theme border border-theme space-y-2">
                    <label class="flex items-center gap-2 text-xs font-extrabold text-main cursor-pointer">
                        <input type="checkbox" ${allChecked ? 'checked' : ''} onchange="toggleSelectGroup('${escapeHtml(g.id)}', this.checked)" class="w-4 h-4 accent-blue-600">
                        <span>📁 ${escapeHtml(g.name)} (${g.items.length})</span>
                    </label>
                    <div class="pl-6 space-y-1">
                        ${g.items.map(it => `
                            <label class="flex items-center justify-between gap-2 text-xs text-sub cursor-pointer">
                                <span class="flex items-center gap-2 truncate">
                                    <input type="checkbox" ${selectorCheckedIds.has(it.id) ? 'checked' : ''} onchange="toggleSelectItem('${escapeHtml(it.id)}', this.checked)" class="w-3.5 h-3.5 accent-blue-600">
                                    <span class="truncate">${escapeHtml(it.name)}</span>
                                </span>
                                <span class="font-mono text-[10px] text-dim">${escapeHtml(it.barcode || '')}</span>
                            </label>`).join('')}
                    </div>
                </div>`;
        }).join('');
        if (btn) btn.textContent = t('catSelectLaunch', { n: selectorCheckedIds.size });
    }

    window.toggleSelectGroup = function (groupId, checked) {
        const folders = getFolders();
        getCatalogItems().forEach(it => {
            const inGroup = groupId === '__none__'
                ? (!it.folderId || !folders.some(f => f.id === it.folderId))
                : it.folderId === groupId;
            if (inGroup) {
                if (checked) selectorCheckedIds.add(it.id);
                else selectorCheckedIds.delete(it.id);
            }
        });
        renderCatalogSelectorBody();
    };

    window.toggleSelectItem = function (itemId, checked) {
        if (checked) selectorCheckedIds.add(itemId);
        else selectorCheckedIds.delete(itemId);
        const btn = document.getElementById('catalogSelectLaunchBtn');
        if (btn) btn.textContent = t('catSelectLaunch', { n: selectorCheckedIds.size });
    };

    window.catalogSelectAll = function (flag) {
        selectorCheckedIds = flag ? new Set(getCatalogItems().map(i => i.id)) : new Set();
        renderCatalogSelectorBody();
    };

    window.launchSelectedCatalogStocktake = function () {
        const chosen = getCatalogItems().filter(i => selectorCheckedIds.has(i.id));
        if (!chosen.length) { showToast(t('catSelectEmptyWarn'), 'warning'); return; }
        inventoryItems = chosen.map(it => catalogItemToInventoryItem(it, 0));
        currentSessionMeta = {
            id: 'sess_' + Date.now(),
            title: t('catMode2Title'),
            createdAt: new Date().toISOString(),
            mode: 'catalog_selected',
            auditLog: [],
            recentScans: []
        };
        currentFilter = 'all';
        lastScannedId = null;
        window.closeCatalogSelectModal();
        saveState(true);
        switchAppModule('inventory');
        renderAll();
        updateEternalBadge();
        playBeep('complete');
        showToast(t('catStartedSelectedToast', { n: chosen.length }), 'success');
    };

    // Режим 3: ♾️ Вічне сканування
    window.startStocktakeModeEternal = function () {
        inventoryItems = [];
        currentSessionMeta = {
            id: 'sess_' + Date.now(),
            title: t('catMode3Title'),
            createdAt: new Date().toISOString(),
            mode: 'eternal',
            auditLog: [],
            recentScans: []
        };
        currentFilter = 'all';
        lastScannedId = null;
        window.closeCatalogStartModeModal();
        saveState(true);
        switchAppModule('inventory');
        renderAll();
        updateEternalBadge();
        playBeep('complete');
        showToast(t('catStartedEternalToast'), 'info');
        focusScanner();
    };

    function updateEternalBadge() {
        const b = document.getElementById('eternalModeBadge');
        const stopBtn = document.getElementById('stopEternalBtn');
        const isEternal = currentSessionMeta?.mode === 'eternal';
        if (b) b.classList.toggle('hidden', !isEternal);
        if (stopBtn) stopBtn.classList.toggle('hidden', !isEternal);

        // Гарантуємо активність кнопок Пауза та Завершити, коли в режимі є товари
        if (isEternal && inventoryItems.length > 0) {
            const pBtn = document.getElementById('pauseInventoryBtn');
            const fBtn = document.getElementById('finishInventoryBtn');
            if (pBtn) pBtn.disabled = false;
            if (fBtn) fBtn.disabled = false;
        }
    }

    window.requestStopEternalMode = function () {
        if (inventoryItems.length === 0) {
            currentSessionMeta = { id: null, title: '', createdAt: null, mode: null, auditLog: [], recentScans: [] };
            saveState(true);
            renderAll();
            updateEternalBadge();
            showToast(t('catEternalStoppedToast'), 'info');
            return;
        }
        document.getElementById('eternalExitModal')?.classList.remove('hidden');
    };

    window.closeEternalExitModal = function () {
        document.getElementById('eternalExitModal')?.classList.add('hidden');
        focusScanner();
    };

    window.confirmEternalExitSave = function () {
        window.closeEternalExitModal();
        pauseCurrentInventory();
        updateEternalBadge();
    };

    window.confirmEternalExitDiscard = function () {
        window.closeEternalExitModal();
        inventoryItems = [];
        currentSessionMeta = { id: null, title: '', createdAt: null, mode: null, auditLog: [], recentScans: [] };
        lastScannedId = null;
        saveState(true);
        renderAll();
        updateEternalBadge();
        showToast(t('catEternalStoppedToast'), 'info');
    };

    // ---------------------------------------------------------------------
    // 4. ПЕРЕХОПЛЕННЯ СКАНУВАННЯ ДЛЯ РЕЖИМУ «♾️ ВІЧНЕ СКАНУВАННЯ»
    // ---------------------------------------------------------------------
    const _prevProcessScan = window.processBarcodeScan;
    window.processBarcodeScan = function (rawCode, fromBlindMode = false) {
        const raw = String(rawCode || '').trim();
        if (!raw || /^\*(\d{1,4})$/.test(raw) || currentSessionMeta?.mode !== 'eternal') {
            return _prevProcessScan(rawCode, fromBlindMode);
        }

        const code = cleanBarcodeValue(raw);
        if (!code) return;

        // 1) Якщо вже є в активному переобліку — передаємо стандартній логіці (+1 / *N / discontinued)
        const existingInInv = inventoryItems.find(it => it.barcode && it.barcode.toLowerCase() === code.toLowerCase());
        if (existingInInv) {
            return _prevProcessScan(rawCode, fromBlindMode);
        }

        // 2) Якщо є у Каталозі — автоматично підтягуємо в переоблік та додаємо +1 / *N!
        const existingInCat = getCatalogItems().find(it => it.barcode && it.barcode.toLowerCase() === code.toLowerCase());
        if (existingInCat) {
            const mult = (window.__v12Helpers?.getPendingMultiplier?.() || 1);
            const invItem = catalogItemToInventoryItem(existingInCat, 0);
            inventoryItems.unshift(invItem);
            if (window.__v12Helpers?.applyScanToItem) {
                window.__v12Helpers.applyScanToItem(invItem, mult, 'scanner', fromBlindMode);
            } else {
                invItem.scannedQty = mult;
                saveState(); renderAll();
            }
            if (mult > 1 && window.__v12Helpers?.setScanMultiplier) window.__v12Helpers.setScanMultiplier(1);
            showToast(t('catEternalExistsToast', { n: mult, name: existingInCat.name }), 'success');
            return;
        }

        // 3) Невідомий штрих-код у режимі «Вічне сканування» → компактне вікно створення!
        const mult = (window.__v12Helpers?.getPendingMultiplier?.() || 1);
        eternalScanCtx = { barcode: code, fromBlindMode, mult };
        eternalPhotoData = '';
        document.getElementById('eternalBarcode').value = code;
        document.getElementById('eternalName').value = '';
        document.getElementById('eternalPrice').value = '';
        populateFolderSelect(document.getElementById('eternalFolder'), appSettings.lastCatalogFolderId || '');
        const pPrev = document.getElementById('eternalPhotoPreview');
        if (pPrev) pPrev.innerHTML = '📦';
        document.getElementById('eternalNewItemModal')?.classList.remove('hidden');
        playBeep('shortage');
        setTimeout(() => document.getElementById('eternalName')?.focus(), 50);
    };

    window.handleEternalPhoto = async function (event) {
        const file = event.target.files?.[0];
        if (!file) return;
        eternalPhotoData = await resizePhotoFile(file);
        const pPrev = document.getElementById('eternalPhotoPreview');
        if (pPrev && eternalPhotoData) pPrev.innerHTML = `<img src="${eternalPhotoData}" class="w-full h-full object-cover rounded-xl">`;
    };

    window.closeEternalNewItemModal = function () {
        document.getElementById('eternalNewItemModal')?.classList.add('hidden');
        eternalScanCtx = null;
        focusScanner();
    };

    window.saveEternalNewItem = function () {
        if (!eternalScanCtx) return;
        const name = (document.getElementById('eternalName')?.value || '').trim();
        if (!name) { showToast(t('toastEnterItemName'), 'warning'); return; }
        const barcode = eternalScanCtx.barcode;
        const price = cleanNumberValue(document.getElementById('eternalPrice')?.value || 0);
        const folderId = document.getElementById('eternalFolder')?.value || '';
        const mult = eternalScanCtx.mult || 1;
        const fromBlindMode = eternalScanCtx.fromBlindMode;

        const newCatItem = {
            id: 'cat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            name, barcode, price, expectedQty: 0, folderId,
            photoDataUrl: eternalPhotoData || '',
            createdAt: new Date().toISOString()
        };
        getCatalogItems().unshift(newCatItem);
        appSettings.lastCatalogFolderId = folderId || null;

        const invItem = catalogItemToInventoryItem(newCatItem, 0);
        inventoryItems.unshift(invItem);

        window.closeEternalNewItemModal();
        if (window.__v12Helpers?.applyScanToItem) {
            window.__v12Helpers.applyScanToItem(invItem, mult, 'scanner', fromBlindMode);
        } else {
            invItem.scannedQty = mult;
            renderAll();
        }
        if (mult > 1 && window.__v12Helpers?.setScanMultiplier) window.__v12Helpers.setScanMultiplier(1);
        saveState(true);
        showToast(t('catEternalAddedToast', { name }), 'success');
    };

    // ---------------------------------------------------------------------
    // 5. ПІДКЛЮЧЕННЯ 5-Ї ВКЛАДКИ ДО switchAppModule + i18n
    // ---------------------------------------------------------------------
    const _prevSwitch = window.switchAppModule;
    window.switchAppModule = function (moduleName) {
        const catPanel = document.getElementById('catalogModuleWorkspace');
        const catTab = document.getElementById('tabCatalogBtn');
        const activeCls = 'btn-interactive px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-600/25';
        const inactiveCls = 'btn-interactive px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer flex items-center gap-1.5 text-sub hover:text-main hover:bg-black/5 dark:hover:bg-white/5';

        if (moduleName === 'catalog') {
            ['inventoryMainWorkspace', 'statsModuleWorkspace', 'archiveModuleWorkspace', 'settingsModuleWorkspace'].forEach(id => {
                document.getElementById(id)?.classList.add('hidden');
            });
            ['tabInventoryBtn', 'tabStatsBtn', 'tabArchiveBtn', 'tabSettingsBtn'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.className = inactiveCls;
            });
            activeTabName = 'catalog';
            if (catPanel) {
                catPanel.classList.remove('hidden');
                catPanel.classList.remove('tab-panel');
                void catPanel.offsetWidth;
                catPanel.classList.add('tab-panel');
            }
            if (catTab) catTab.className = activeCls;
            window.renderCatalogWorkspace();
            return;
        }
        if (catPanel) catPanel.classList.add('hidden');
        if (catTab) catTab.className = inactiveCls;
        _prevSwitch(moduleName);
        updateEternalBadge();
    };

    const _prevRenderAll = window.renderAll;
    window.renderAll = function () {
        if (typeof _prevRenderAll === 'function') _prevRenderAll();
        updateEternalBadge();
    };

    const _prevApplyLang = window.applyLanguage;
    window.applyLanguage = function () {
        if (typeof _prevApplyLang === 'function') _prevApplyLang();
        if (activeTabName === 'catalog') window.renderCatalogWorkspace();
        updateEternalBadge();
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeCatalogItemModal();
            window.closeCatalogStartModeModal();
            window.closeCatalogSelectModal();
            window.closeEternalNewItemModal();
        }
    });
})();
