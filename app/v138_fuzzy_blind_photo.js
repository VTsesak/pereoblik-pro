// =========================================================================
// PEREOBLIK PRO v1.3.8 — РОЗУМНИЙ ПІДБІР ШТРИХ-КОДУ (FUZZY MATCH >= 75%)
// + ВЕЛИКЕ ФОТО ТОВАРУ В РЕЖИМІ «СЛІПОГО СКАНУВАННЯ»
// =========================================================================

(function () {
    'use strict';

    const V138_I18N = {
        uk: {
            fuzzyTitle: 'Знайдено схожий штрих-код (збіг {pct}%)',
            fuzzyScannedLbl: 'Відскановано:',
            fuzzyInDbLbl: 'У базі:',
            fuzzyLeadingZeroHint: 'Ймовірно, під час експорту/імпорту в Excel загубилися початкові нулі.',
            fuzzyUpdateNote: 'Після підтвердження штрих-код у базі оновиться автоматично.',
            fuzzyBtnYes: 'Так, це цей товар (+1 шт.)',
            fuzzyBtnNo: 'Ні, це інший товар',
            fuzzyToastUpdated: 'Штрих-код оновлено та додано +{n} шт.: {name}'
        },
        en: {
            fuzzyTitle: 'Similar barcode found ({pct}% match)',
            fuzzyScannedLbl: 'Scanned:',
            fuzzyInDbLbl: 'In database:',
            fuzzyLeadingZeroHint: 'Leading zeros were likely dropped during Excel export/import.',
            fuzzyUpdateNote: 'Confirming will update the barcode in the database automatically.',
            fuzzyBtnYes: 'Yes, this is the product (+1 pc)',
            fuzzyBtnNo: 'No, different product',
            fuzzyToastUpdated: 'Barcode updated and +{n} pc added: {name}'
        }
    };

    if (typeof I18N === 'object') {
        Object.assign(I18N.uk, V138_I18N.uk);
        Object.assign(I18N.en, V138_I18N.en);
    }

    function ft(key, vars) {
        if (typeof t === 'function') return t(key, vars);
        const lang = (typeof appSettings !== 'undefined' && appSettings?.lang === 'en') ? 'en' : 'uk';
        let str = (V138_I18N[lang] && V138_I18N[lang][key]) || key;
        if (vars) {
            Object.entries(vars).forEach(([k, v]) => {
                str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
            });
        }
        return str;
    }

    function ic(name, cls = 'w-4 h-4') {
        return typeof window.getIcon === 'function' ? window.getIcon(name, cls) : '';
    }

    function normalizeCode(raw) {
        if (typeof cleanBarcodeValue === 'function') {
            return cleanBarcodeValue(raw);
        }
        return String(raw || '').trim().replace(/\.0+$/, '').replace(/\s+/g, '');
    }

    function stripLeadingZeros(code) {
        return String(code || '').replace(/^0+/, '');
    }

    function levenshteinDistance(a, b) {
        const s1 = String(a || '');
        const s2 = String(b || '');
        const m = s1.length;
        const n = s2.length;
        if (m === 0) return n;
        if (n === 0) return m;

        const prev = new Array(n + 1);
        const curr = new Array(n + 1);
        for (let j = 0; j <= n; j++) prev[j] = j;

        for (let i = 1; i <= m; i++) {
            curr[0] = i;
            const c1 = s1.charCodeAt(i - 1);
            for (let j = 1; j <= n; j++) {
                const cost = c1 === s2.charCodeAt(j - 1) ? 0 : 1;
                curr[j] = Math.min(
                    curr[j - 1] + 1,
                    prev[j] + 1,
                    prev[j - 1] + cost
                );
            }
            for (let j = 0; j <= n; j++) prev[j] = curr[j];
        }
        return prev[n];
    }

    function computeSimilarity(scanned, stored) {
        const a = normalizeCode(scanned).toLowerCase();
        const b = normalizeCode(stored).toLowerCase();
        if (!a || !b) return { score: 0, reason: '' };
        if (a === b) return { score: 1, reason: 'exact' };

        // Крок 2: збіг без провідних нулів (втрачені нулі після Excel)
        const aNoZero = stripLeadingZeros(a);
        const bNoZero = stripLeadingZeros(b);
        if (aNoZero && bNoZero && aNoZero === bNoZero) {
            const maxLen = Math.max(a.length, b.length);
            const ratio = Math.min(0.99, Math.max(0.9, 1 - Math.abs(a.length - b.length) / maxLen));
            return { score: ratio, reason: 'leading_zeros' };
        }

        // Крок 3: для кодів довжиною від 6 символів — суфікс / підрядок / Левенштейн >= 0.75
        if (a.length < 6 || b.length < 6) {
            return { score: 0, reason: '' };
        }

        const shorter = a.length <= b.length ? a : b;
        const longer = a.length <= b.length ? b : a;
        let bestScore = 0;
        let reason = '';

        // Суфікс або підрядок
        if (longer.endsWith(shorter)) {
            bestScore = Math.max(bestScore, Math.max(0.75, shorter.length / longer.length));
            reason = 'suffix';
        } else if (longer.includes(shorter)) {
            bestScore = Math.max(bestScore, Math.max(0.75, shorter.length / longer.length));
            reason = 'substring';
        }

        // Відстань Левенштейна
        const dist = levenshteinDistance(a, b);
        const levScore = 1 - (dist / Math.max(a.length, b.length));
        if (levScore >= 0.75 && levScore > bestScore) {
            bestScore = levScore;
            reason = 'levenshtein';
        }

        return { score: bestScore >= 0.75 ? bestScore : 0, reason: bestScore >= 0.75 ? reason : '' };
    }

    function findBestFuzzyMatch(scannedCode) {
        const candidates = [];
        const inv = Array.isArray(inventoryItems) ? inventoryItems : [];
        for (let i = 0; i < inv.length; i++) {
            const it = inv[i];
            if (!it || !it.barcode) continue;
            const res = computeSimilarity(scannedCode, it.barcode);
            if (res.score >= 0.75 && res.reason !== 'exact') {
                candidates.push({ item: it, source: 'inventory', score: res.score, reason: res.reason });
            }
        }

        // У режимі «Вічне сканування» також перевіряємо Каталог
        if (currentSessionMeta?.mode === 'eternal' && Array.isArray(appSettings?.catalogItems)) {
            const invBarcodes = new Set(inv.filter(x => x.barcode).map(x => normalizeCode(x.barcode).toLowerCase()));
            for (let i = 0; i < appSettings.catalogItems.length; i++) {
                const cat = appSettings.catalogItems[i];
                if (!cat || !cat.barcode) continue;
                const catNorm = normalizeCode(cat.barcode).toLowerCase();
                if (invBarcodes.has(catNorm)) continue;
                const res = computeSimilarity(scannedCode, cat.barcode);
                if (res.score >= 0.75 && res.reason !== 'exact') {
                    candidates.push({ item: cat, source: 'catalog', score: res.score, reason: res.reason });
                }
            }
        }

        if (!candidates.length) return null;
        candidates.sort((x, y) => {
            if (x.reason === 'leading_zeros' && y.reason !== 'leading_zeros') return -1;
            if (y.reason === 'leading_zeros' && x.reason !== 'leading_zeros') return 1;
            if (y.score !== x.score) return y.score - x.score;
            return x.source === 'inventory' ? -1 : 1;
        });
        return candidates[0];
    }

    function resolveItemPhoto(item) {
        if (!item) return '';
        if (item.imageUrl) return item.imageUrl;
        if (item.photoDataUrl) return item.photoDataUrl;
        if (Array.isArray(appSettings?.catalogItems)) {
            const code = normalizeCode(item.barcode).toLowerCase();
            const match = appSettings.catalogItems.find(c =>
                c && (c.id === item.catalogId || (code && normalizeCode(c.barcode).toLowerCase() === code))
            );
            if (match && match.photoDataUrl) return match.photoDataUrl;
        }
        return '';
    }

    // ---------------------------------------------------------------------
    // 1. МОДАЛЬНЕ ВІКНО ПІДТВЕРДЖЕННЯ НЕЧІТКОГО ЗБІГУ (z-[110])
    //    Працює поверх головного екрана ТА поверх #blindScannerOverlay!
    // ---------------------------------------------------------------------
    let fuzzyCtx = null;

    function ensureFuzzyModal() {
        let modal = document.getElementById('fuzzyBarcodeModal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'fuzzyBarcodeModal';
        modal.className = 'hidden fixed inset-0 z-[110] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="glass-strong rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-amber-500/60 bg-white dark:bg-slate-900 flex flex-col gap-4">
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">${ic('alert', 'w-5 h-5')}</span>
                        <h3 id="fuzzyModalTitle" class="text-base font-extrabold text-main leading-snug"></h3>
                    </div>
                    <button type="button" onclick="cancelFuzzyBarcodeMatch()" class="text-dim hover:text-main font-bold cursor-pointer px-1.5 py-0.5">✕</button>
                </div>

                <div class="flex items-center gap-3.5 p-3.5 rounded-2xl bg-muted-theme border border-theme">
                    <div id="fuzzyModalPhotoWrap" class="hidden shrink-0 w-20 h-20 rounded-xl bg-white border border-slate-200 dark:border-slate-700 overflow-hidden flex items-center justify-center p-1">
                        <img id="fuzzyModalPhoto" loading="lazy" decoding="async" class="w-full h-full object-contain" alt="">
                    </div>
                    <div class="min-w-0 flex-1 space-y-1">
                        <div id="fuzzyModalItemName" class="text-sm font-extrabold text-main leading-snug break-words"></div>
                        <div id="fuzzyModalItemPrice" class="text-xs font-mono font-bold text-sub"></div>
                    </div>
                </div>

                <div class="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-500/40 space-y-2 text-xs">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-bold text-amber-900 dark:text-amber-200" id="fuzzyScannedLabel"></span>
                        <span id="fuzzyScannedCode" class="font-mono font-black text-rose-700 dark:text-rose-300 bg-white/80 dark:bg-slate-900/80 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-600/40"></span>
                    </div>
                    <div class="flex items-center justify-center text-amber-600 dark:text-amber-400 font-black">↕</div>
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-bold text-amber-900 dark:text-amber-200" id="fuzzyInDbLabel"></span>
                        <span id="fuzzyDbCode" class="font-mono font-black text-emerald-700 dark:text-emerald-300 bg-white/80 dark:bg-slate-900/80 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-600/40"></span>
                    </div>
                    <p id="fuzzyReasonHint" class="text-[11px] font-semibold text-amber-800 dark:text-amber-200/90 pt-1"></p>
                </div>

                <div class="text-[11px] text-dim text-center" id="fuzzyUpdateNote"></div>

                <div class="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button type="button" id="fuzzyBtnNo" onclick="cancelFuzzyBarcodeMatch()" class="btn-interactive flex-1 px-4 py-3 rounded-xl bg-muted-theme hover:bg-slate-200 dark:hover:bg-slate-700 border border-theme text-xs font-bold text-sub cursor-pointer"></button>
                    <button type="button" id="fuzzyBtnYes" onclick="confirmFuzzyBarcodeMatch()" class="btn-interactive flex-1 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer shadow-sm"></button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    }

    function openFuzzyModal(ctx) {
        fuzzyCtx = ctx;
        const modal = ensureFuzzyModal();
        const pct = Math.round(ctx.score * 100);
        const cur = typeof t === 'function' ? t('currency') : 'грн';

        document.getElementById('fuzzyModalTitle').textContent = ft('fuzzyTitle', { pct });
        document.getElementById('fuzzyModalItemName').textContent = ctx.item.name || '';
        document.getElementById('fuzzyModalItemPrice').textContent = `${Number(ctx.item.price || 0).toFixed(2)} ${cur}`;
        document.getElementById('fuzzyScannedLabel').textContent = ft('fuzzyScannedLbl');
        document.getElementById('fuzzyScannedCode').textContent = ctx.scannedCode;
        document.getElementById('fuzzyInDbLabel').textContent = ft('fuzzyInDbLbl');
        document.getElementById('fuzzyDbCode').textContent = ctx.item.barcode || '';
        document.getElementById('fuzzyUpdateNote').textContent = ft('fuzzyUpdateNote');
        document.getElementById('fuzzyBtnYes').textContent = ft('fuzzyBtnYes');
        document.getElementById('fuzzyBtnNo').textContent = ft('fuzzyBtnNo');

        const hintEl = document.getElementById('fuzzyReasonHint');
        if (hintEl) {
            hintEl.textContent = ctx.reason === 'leading_zeros' ? ft('fuzzyLeadingZeroHint') : '';
            hintEl.classList.toggle('hidden', ctx.reason !== 'leading_zeros');
        }

        const photoUrl = resolveItemPhoto(ctx.item);
        const wrap = document.getElementById('fuzzyModalPhotoWrap');
        const img = document.getElementById('fuzzyModalPhoto');
        if (photoUrl && wrap && img) {
            img.src = photoUrl;
            img.alt = ctx.item.name || '';
            wrap.classList.remove('hidden');
        } else if (wrap) {
            wrap.classList.add('hidden');
        }

        if (typeof playBeep === 'function') playBeep('overstock');
        modal.classList.remove('hidden');
        setTimeout(() => document.getElementById('fuzzyBtnYes')?.focus(), 40);
    }

    function hideFuzzyModal() {
        document.getElementById('fuzzyBarcodeModal')?.classList.add('hidden');
    }

    window.confirmFuzzyBarcodeMatch = function () {
        if (!fuzzyCtx) return;
        const ctx = fuzzyCtx;
        fuzzyCtx = null;
        hideFuzzyModal();

        const oldBarcode = ctx.item.barcode;
        const newBarcode = ctx.scannedCode;

        // Оновлюємо штрих-код на товарі, щоб наступного разу пікався з 1-го разу автоматично!
        ctx.item.barcode = newBarcode;

        // Також оновлюємо в Каталозі, якщо є відповідний запис
        if (Array.isArray(appSettings?.catalogItems)) {
            const oldNorm = normalizeCode(oldBarcode).toLowerCase();
            const catItem = appSettings.catalogItems.find(c =>
                c && (c.id === ctx.item.catalogId || (oldNorm && normalizeCode(c.barcode).toLowerCase() === oldNorm))
            );
            if (catItem) catItem.barcode = newBarcode;
        }

        if (typeof saveState === 'function') saveState();

        // Передаємо у стандартну логіку обробки точного збігу (+1 / *N / Вічне сканування)
        const mult = window.__v12Helpers?.getPendingMultiplier?.() || 1;
        if (typeof _prevScan === 'function') {
            _prevScan(newBarcode, ctx.fromBlindMode);
        }
        if (typeof showToast === 'function') {
            showToast(ft('fuzzyToastUpdated', { n: mult, name: ctx.item.name }), 'success');
        }
        if (ctx.fromBlindMode) {
            setTimeout(() => document.getElementById('blindScannerInput')?.focus(), 50);
        } else if (typeof focusScanner === 'function') {
            setTimeout(() => focusScanner(), 50);
        }
    };

    window.cancelFuzzyBarcodeMatch = function () {
        if (!fuzzyCtx) return;
        const ctx = fuzzyCtx;
        fuzzyCtx = null;
        hideFuzzyModal();

        // Повертаємося до стандартного сценарію «Не знайдено»
        if (typeof _prevScan === 'function') {
            _prevScan(ctx.scannedCode, ctx.fromBlindMode);
        }
        if (ctx.fromBlindMode) {
            setTimeout(() => document.getElementById('blindScannerInput')?.focus(), 50);
        }
    };

    // Обробка Enter / Esc під час відкритого модального вікна (у фазі capture, щоб Esc не закрив Сліпе сканування!)
    document.addEventListener('keydown', (e) => {
        if (!fuzzyCtx) return;
        const modal = document.getElementById('fuzzyBarcodeModal');
        if (!modal || modal.classList.contains('hidden')) return;

        if (e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            window.confirmFuzzyBarcodeMatch();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            window.cancelFuzzyBarcodeMatch();
        }
    }, true);

    // ---------------------------------------------------------------------
    // 2. ПЕРЕХОПЛЕННЯ processBarcodeScan (Крок 1 -> 2 -> 3)
    // ---------------------------------------------------------------------
    const _prevScan = window.processBarcodeScan;
    let bypassFuzzyOnce = false;

    window.processBarcodeScan = function (rawCode, fromBlindMode = false) {
        const raw = String(rawCode || '').trim();
        if (!raw || /^\*(\d{1,4})$/.test(raw) || bypassFuzzyOnce) {
            return typeof _prevScan === 'function' ? _prevScan(rawCode, fromBlindMode) : undefined;
        }

        const code = normalizeCode(raw);
        if (!code) return;

        // Крок 1: Точний збіг (ігноруючи пробіли та .0)
        const lower = code.toLowerCase();
        const exactInInv = (Array.isArray(inventoryItems) ? inventoryItems : [])
            .some(it => it && it.barcode && normalizeCode(it.barcode).toLowerCase() === lower);
        const exactInCat = currentSessionMeta?.mode === 'eternal' &&
            (Array.isArray(appSettings?.catalogItems) ? appSettings.catalogItems : [])
                .some(it => it && it.barcode && normalizeCode(it.barcode).toLowerCase() === lower);

        if (exactInInv || exactInCat) {
            return typeof _prevScan === 'function' ? _prevScan(rawCode, fromBlindMode) : undefined;
        }

        // Кроки 2 і 3: Збіг без провідних нулів або схожість >= 75%
        const match = findBestFuzzyMatch(code);
        if (match) {
            openFuzzyModal({
                scannedCode: code,
                item: match.item,
                source: match.source,
                score: match.score,
                reason: match.reason,
                fromBlindMode
            });
            return;
        }

        // Немає жодного схожого коду — стандартний сценарій «Не знайдено»
        return typeof _prevScan === 'function' ? _prevScan(rawCode, fromBlindMode) : undefined;
    };

    // Перехоплюємо cancelFuzzyBarcodeMatch так, щоб він не викликав повторно fuzzy-перевірку
    const _rawCancel = window.cancelFuzzyBarcodeMatch;
    window.cancelFuzzyBarcodeMatch = function () {
        bypassFuzzyOnce = true;
        try { _rawCancel(); } finally { bypassFuzzyOnce = false; }
    };

    // ---------------------------------------------------------------------
    // 3. ВЕЛИКЕ ФОТО ТОВАРУ У РЕЖИМІ «СЛІПОГО СКАНУВАННЯ»
    // ---------------------------------------------------------------------
    function ensureBlindPhotoSlot() {
        const card = document.getElementById('blindScannerStatusCard');
        const titleEl = document.getElementById('blindScannerProductTitle');
        if (!card || !titleEl) return null;

        let wrap = document.getElementById('blindScannerPhotoWrap');
        if (!wrap) {
            wrap = document.createElement('div');
            wrap.id = 'blindScannerPhotoWrap';
            wrap.className = 'hidden flex justify-center mb-4';
            wrap.innerHTML = `<img id="blindScannerPhoto" loading="lazy" decoding="async" alt="" class="w-44 h-44 sm:w-56 sm:h-56 object-contain rounded-2xl bg-white p-2 shadow-lg border border-slate-700">`;
            card.insertBefore(wrap, titleEl);
        }
        return wrap;
    }

    const _baseUpdateBlind = window.updateBlindScannerDisplay;
    window.updateBlindScannerDisplay = function (status, title, subtitle) {
        if (typeof _baseUpdateBlind === 'function') _baseUpdateBlind(status, title, subtitle);

        const wrap = ensureBlindPhotoSlot();
        const img = document.getElementById('blindScannerPhoto');
        const iconEl = document.getElementById('blindScannerIcon');
        if (!wrap || !img) return;

        let photoUrl = '';
        if (status !== 'error') {
            let item = (typeof lastScannedId !== 'undefined' && lastScannedId)
                ? inventoryItems.find(x => x.id === lastScannedId)
                : null;
            if (!item && title) {
                item = inventoryItems.find(x => x.name === title);
            }
            photoUrl = resolveItemPhoto(item);
        }

        if (photoUrl) {
            img.src = photoUrl;
            img.alt = title || '';
            img.onerror = () => {
                wrap.classList.add('hidden');
                if (iconEl) iconEl.classList.remove('hidden');
            };
            wrap.classList.remove('hidden');
            if (iconEl) iconEl.classList.add('hidden');
        } else {
            wrap.classList.add('hidden');
            img.removeAttribute('src');
            if (iconEl) iconEl.classList.remove('hidden');
        }
    };

    window.addEventListener('DOMContentLoaded', () => {
        ensureBlindPhotoSlot();
    });
})();
