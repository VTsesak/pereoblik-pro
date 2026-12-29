// =========================================================================
// PEREOBLIK PRO v1.3.1 — ФІРМОВА СИСТЕМА INLINE SVG-ІКОНОК
// Стиль Apple / Linear / Stripe: чиста геометрія, stroke-width="2",
// заокруглені кути, легкі duotone-акценти, 100% офлайн + currentColor.
// =========================================================================

(function () {
    'use strict';

    const ICONS = {
        clipboard: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="3" fill="currentColor" fill-opacity=".12"/><path d="M9 4.5V3.5A1.5 1.5 0 0 1 10.5 2h3A1.5 1.5 0 0 1 15 3.5v1"/><path d="M9 11h6M9 15h4"/></svg>`,
        folder: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" fill="currentColor" fill-opacity=".14"/></svg>`,
        folders: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="13" rx="2.5" fill="currentColor" fill-opacity=".12"/><path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3h9A2.5 2.5 0 0 1 20 5.5v8a1.5 1.5 0 0 1-1.5 1.5H17"/><path d="M7 11h6M7 14.5h4"/></svg>`,
        chart: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="12" width="4" height="8" rx="1.2" fill="currentColor" fill-opacity=".22"/><rect x="10" y="7" width="4" height="13" rx="1.2" fill="currentColor" fill-opacity=".16"/><rect x="16" y="4" width="4" height="16" rx="1.2" fill="currentColor" fill-opacity=".28"/></svg>`,
        archive: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1.2" fill="currentColor" fill-opacity=".18"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12.5h4"/></svg>`,
        settings: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity=".18"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.42 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
        rocket: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13c-1.2 1.2-2 4-2 6 2 0 4.8-.8 6-2" fill="currentColor" fill-opacity=".18"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" fill="currentColor" fill-opacity=".14"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
        box: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" fill="currentColor" fill-opacity=".14"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
        infinity: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8Z"/></svg>`,
        pause: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1.2" fill="currentColor" fill-opacity=".24"/><rect x="14" y="4" width="4" height="16" rx="1.2" fill="currentColor" fill-opacity=".24"/></svg>`,
        play: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" fill-opacity=".22"/></svg>`,
        check: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".16"/><path d="m8.5 12.5 2.4 2.4 4.8-5.2"/></svg>`,
        download: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M12 3v12m0 0-4-4m4 4 4-4"/></svg>`,
        upload: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M12 15V3m0 0-4 4m4-4 4 4"/></svg>`,
        trash: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" fill="currentColor" fill-opacity=".12"/></svg>`,
        scanner: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2"/><path d="M7 9v6M10 9v6M13.5 9v6M17 9v6"/></svg>`,
        search: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" fill="currentColor" fill-opacity=".12"/><path d="m20 20-3.8-3.8"/></svg>`,
        lock: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2.5" fill="currentColor" fill-opacity=".16"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
        unlock: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2.5" fill="currentColor" fill-opacity=".16"/><path d="M8 10V7a4 4 0 0 1 7.6-1.7"/></svg>`,
        hourglass: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12"/><path d="M7 3v3a5 5 0 0 0 10 0V3M7 21v-3a5 5 0 0 1 10 0v3" fill="currentColor" fill-opacity=".15"/></svg>`,
        printer: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2" fill="currentColor" fill-opacity=".14"/><rect x="7" y="14" width="10" height="7" rx="1" fill="currentColor" fill-opacity=".22"/></svg>`,
        info: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".14"/><path d="M12 11v5M12 7.5h.01"/></svg>`,
        alert: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" fill="currentColor" fill-opacity=".16"/><path d="M12 9v4M12 17h.01"/></svg>`,
        shield: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z" fill="currentColor" fill-opacity=".16"/><path d="m9 12 2 2 4-4"/></svg>`,
        key: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4" fill="currentColor" fill-opacity=".16"/><path d="m11 12 9-9m-4 4 3 3m-5 1 2 2"/></svg>`,
        book: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" fill="currentColor" fill-opacity=".12"/></svg>`,
        sun: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity=".2"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
        moon: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="currentColor" fill-opacity=".2"/></svg>`,
        monitor: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2.5" fill="currentColor" fill-opacity=".14"/><path d="M8 21h8M12 17v4"/></svg>`,
        save: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" fill="currentColor" fill-opacity=".14"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>`,
        users: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5" fill="currentColor" fill-opacity=".16"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 11a3 3 0 1 0 0-6m2 15a5.5 5.5 0 0 0-2.5-4.6"/></svg>`,
        store: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9" fill="currentColor" fill-opacity=".16"/><path d="M5 10v10h14V10M9 20v-5h6v5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg>`,
        camera: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" fill="currentColor" fill-opacity=".14"/><circle cx="12" cy="13" r="3.5"/></svg>`,
        edit: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" fill="currentColor" fill-opacity=".12"/></svg>`,
        eye: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" fill="currentColor" fill-opacity=".12"/><circle cx="12" cy="12" r="3"/></svg>`,
        volume: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" fill-opacity=".16"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>`,
        cloud: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10Z" fill="currentColor" fill-opacity=".16"/></svg>`,
        file: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" fill="currentColor" fill-opacity=".12"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
        image: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity=".12"/><circle cx="9" cy="10" r="1.5"/><path d="m21 15-5-5-7 7-3-3-3 3"/></svg>`,
        ban: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".12"/><path d="m5.6 5.6 12.8 12.8"/></svg>`,
        truck: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="13" height="11" rx="1.5" fill="currentColor" fill-opacity=".14"/><path d="M15 9h4l3 3v5h-7V9Z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
        refresh: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg>`,
        puzzle: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 11V7a2 2 0 0 0-2-2h-3a2 2 0 1 0-4 0H7a2 2 0 0 0-2 2v3a2 2 0 1 1 0 4v3a2 2 0 0 0 2 2h3a2 2 0 1 0 4 0h3a2 2 0 0 0 2-2v-3a2 2 0 1 1 0-4Z" fill="currentColor" fill-opacity=".12"/></svg>`,
        globe: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".12"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
        palette: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a10 10 0 1 1 10-10c0 2.5-2 4-4.5 4H15a2 2 0 0 0-2 2v1a2 2 0 0 1-1 3Z" fill="currentColor" fill-opacity=".12"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/></svg>`,
        stop: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" fill-opacity=".24"/></svg>`,
        music: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor" fill-opacity=".18"/><circle cx="18" cy="16" r="3" fill="currentColor" fill-opacity=".18"/></svg>`,
        tag: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" fill="currentColor" fill-opacity=".14"/><circle cx="7" cy="7" r="1.2"/></svg>`,
        money: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2.5" fill="currentColor" fill-opacity=".14"/><circle cx="12" cy="12" r="2.8"/></svg>`,
        checkSquare: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" fill-opacity=".14"/><path d="m8 12 2.8 2.8L16.5 9"/></svg>`,
        lifebuoy: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".12"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.5 3.5m5.8 5.8 3.5 3.5m0-12.8-3.5 3.5m-5.8 5.8-3.5 3.5"/></svg>`
    };

    window.ICONS = ICONS;
    window.getIcon = function (name, extraClass = '') {
        const svg = ICONS[name] || ICONS.box;
        if (!extraClass) return svg;
        return svg.replace('class="ic"', `class="ic ${extraClass}"`);
    };

    // Мапа системних емодзі -> наші фірмові SVG-іконки
    const EMOJI_MAP = {
        '📋': 'clipboard',
        '🗂️': 'folders', '🗂': 'folders',
        '📊': 'chart',
        '⚙️': 'settings', '⚙': 'settings',
        '🚀': 'rocket',
        '📦': 'box',
        '♾️': 'infinity', '♾': 'infinity',
        '⏸️': 'pause', '⏸': 'pause',
        '▶️': 'play', '▶': 'play',
        '✅': 'check',
        '☑️': 'checkSquare', '☑': 'checkSquare',
        '📥': 'download',
        '📤': 'upload',
        '🗑️': 'trash', '🗑': 'trash',
        '🔫': 'scanner',
        '🔍': 'search',
        '🔒': 'lock',
        '🔐': 'lock',
        '🔓': 'unlock',
        '⏳': 'hourglass',
        '🖨️': 'printer', '🖨': 'printer',
        'ℹ️': 'info', 'ℹ': 'info',
        '⚠️': 'alert', '⚠': 'alert',
        '🚨': 'alert',
        '🛡️': 'shield', '🛡': 'shield',
        '🔑': 'key',
        '📖': 'book',
        '☀️': 'sun', '☀': 'sun',
        '🌙': 'moon',
        '💻': 'monitor',
        '💾': 'save',
        '👥': 'users',
        '🏪': 'store',
        '📷': 'camera',
        '✏️': 'edit', '✏': 'edit',
        '👁️': 'eye', '👁': 'eye',
        '🔊': 'volume',
        '☁️': 'cloud', '☁': 'cloud',
        '📄': 'file',
        '📁': 'folder',
        '📂': 'folder',
        '🖼️': 'image', '🖼': 'image',
        '🚫': 'ban',
        '🚚': 'truck',
        '🔄': 'refresh',
        '🧩': 'puzzle',
        '🌐': 'globe',
        '🎨': 'palette',
        '🎵': 'music',
        '🎶': 'music',
        '🏷️': 'tag', '🏷': 'tag',
        '💰': 'money',
        '🛟': 'lifebuoy',
        '👑': 'shield',
        '✨': 'rocket',
        '🧹': 'trash'
    };

    const EMOJI_KEYS = Object.keys(EMOJI_MAP).sort((a, b) => b.length - a.length);
    const EMOJI_REGEX = new RegExp(`(${EMOJI_KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');

    // Автоматична заміна всіх текстових емодзі у DOM на наші унікальні inline SVG-іконки
    function replaceEmojisInNode(root) {
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const p = node.parentElement;
                if (!p) return NodeFilter.FILTER_REJECT;
                const tag = p.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'OPTION' || tag === 'SELECT' || tag === 'TITLE') {
                    return NodeFilter.FILTER_REJECT;
                }
                if (p.closest('svg')) return NodeFilter.FILTER_REJECT;
                if (!EMOJI_REGEX.test(node.nodeValue || '')) return NodeFilter.FILTER_REJECT;
                EMOJI_REGEX.lastIndex = 0;
                return NodeFilter.FILTER_ACCEPT;
            }
        });

        const nodes = [];
        let n;
        while ((n = walker.nextNode())) nodes.push(n);

        nodes.forEach(textNode => {
            const val = textNode.nodeValue || '';
            EMOJI_REGEX.lastIndex = 0;
            const parts = val.split(EMOJI_REGEX);
            if (parts.length <= 1) return;
            const frag = document.createDocumentFragment();
            parts.forEach((part, idx) => {
                if (!part) return;
                if (idx % 2 === 1 && EMOJI_MAP[part]) {
                    const wrap = document.createElement('span');
                    wrap.className = 'svg-ic-wrap';
                    wrap.innerHTML = ICONS[EMOJI_MAP[part]];
                    frag.appendChild(wrap);
                } else {
                    frag.appendChild(document.createTextNode(part));
                }
            });
            textNode.parentNode?.replaceChild(frag, textNode);
        });
    }

    window.upgradeEmojisToSvg = replaceEmojisInNode;

    // Підключаємо стилі та MutationObserver після завантаження DOM
    const styleEl = document.createElement('style');
    styleEl.textContent = `
        .svg-ic-wrap {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            vertical-align: -0.18em;
            margin-right: 0.12em;
            flex-shrink: 0;
        }
        .svg-ic-wrap .ic, svg.ic {
            width: 1.08em;
            height: 1.08em;
            display: inline-block;
            vertical-align: middle;
        }
    `;
    document.head.appendChild(styleEl);

    let pending = false;
    function scheduleSweep() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            replaceEmojisInNode(document.body);
        });
    }

    window.addEventListener('DOMContentLoaded', () => {
        replaceEmojisInNode(document.body);
        const obs = new MutationObserver(() => scheduleSweep());
        obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
})();
