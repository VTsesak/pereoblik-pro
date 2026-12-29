const { app, BrowserWindow, ipcMain, Menu, screen, shell, dialog, nativeTheme } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const { pathToFileURL } = require('url');

let autoUpdater = null;
try {
    ({ autoUpdater } = require('electron-updater'));
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = true;
} catch (err) {
    console.warn('electron-updater unavailable:', err.message);
}

// Назва теки даних: %APPDATA%\PereoblikPro\
app.setName('PereoblikPro');

// Дозволити Web Audio API (playBeep) працювати одразу без блокувань автоплею
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

// Заборона запуску другої копії програми
const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
    app.quit();
}

let mainWindow = null;

function getPaths() {
    const userData = app.getPath('userData');
    const dbPath = path.join(userData, 'pereoblik_db.json');
    const backupsDir = path.join(userData, 'backups');
    const imagesDir = path.join(userData, 'images');
    const systemDir = path.join(userData, 'system');
    const recoveryKeyPath = path.join(systemDir, 'recovery_key.txt');
    const windowStatePath = path.join(userData, 'window_state.json');
    const crashLockPath = path.join(userData, 'session_active.lock');
    return { userData, dbPath, backupsDir, imagesDir, systemDir, recoveryKeyPath, windowStatePath, crashLockPath };
}

function hashPasswordNode(password, existingSalt = null) {
    const salt = existingSalt || crypto.randomBytes(16).toString('hex');
    const hash = crypto.createHash('sha256').update(`${salt}:${String(password)}`).digest('hex');
    return { hash, salt };
}

function verifyPasswordNode(password, salt, expectedHash) {
    if (!salt || !expectedHash) return false;
    const { hash } = hashPasswordNode(password, salt);
    try {
        return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(String(expectedHash), 'hex'));
    } catch (_) {
        return false;
    }
}

function mirrorBackupToSecondary(sourceFile, secondaryDir, keepCount = 60) {
    if (!secondaryDir || typeof secondaryDir !== 'string') return { ok: false, reason: 'not_configured' };
    try {
        if (!fs.existsSync(secondaryDir)) {
            fs.mkdirSync(secondaryDir, { recursive: true });
        }
        const fileName = path.basename(sourceFile);
        const target = path.join(secondaryDir, fileName);
        fs.copyFileSync(sourceFile, target);

        const files = fs.readdirSync(secondaryDir)
            .filter(f => f.startsWith('pereoblik_backup_') && f.endsWith('.json'))
            .sort()
            .reverse();
        const toDelete = files.slice(Math.max(14, keepCount));
        toDelete.forEach(f => {
            try { fs.unlinkSync(path.join(secondaryDir, f)); } catch (_) {}
        });
        return { ok: true, target };
    } catch (err) {
        console.warn('Secondary backup mirror failed:', err.message);
        return { ok: false, error: err.message };
    }
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function atomicWriteJson(targetPath, data) {
    ensureDir(path.dirname(targetPath));
    const tmpPath = `${targetPath}.tmp`;
    const serialized = typeof data === 'string' ? data : JSON.stringify(data, null, 2);

    // Записуємо у тимчасовий файл з fsync, потім атомарно перейменовуємо
    const fd = fs.openSync(tmpPath, 'w');
    try {
        fs.writeFileSync(fd, serialized, 'utf8');
        fs.fsyncSync(fd);
    } finally {
        fs.closeSync(fd);
    }

    try {
        fs.renameSync(tmpPath, targetPath);
    } catch (err) {
        // Fallback для Windows, якщо антивірус тимчасово заблокував файл
        fs.copyFileSync(tmpPath, targetPath);
        try { fs.unlinkSync(tmpPath); } catch (_) {}
    }
}

let dbWriteChain = Promise.resolve();

async function atomicWriteJsonAsync(targetPath, data) {
    const dir = path.dirname(targetPath);
    await fs.promises.mkdir(dir, { recursive: true });
    const tmpPath = `${targetPath}.tmp`;
    const serialized = typeof data === 'string' ? data : JSON.stringify(data, null, 2);

    dbWriteChain = dbWriteChain.then(async () => {
        await fs.promises.writeFile(tmpPath, serialized, 'utf8');
        try {
            await fs.promises.rename(tmpPath, targetPath);
        } catch (err) {
            await fs.promises.copyFile(tmpPath, targetPath);
            try { await fs.promises.unlink(tmpPath); } catch (_) {}
        }
    });
    return dbWriteChain;
}

let cachedSystemPerfInfo = null;

async function detectSystemPerformance() {
    if (cachedSystemPerfInfo) return cachedSystemPerfInfo;

    const cpus = os.cpus() || [];
    const cpuCores = cpus.length || 1;
    const cpuModel = String(cpus[0]?.model || 'Unknown CPU').trim();
    const ramGb = Math.round((os.totalmem() / (1024 ** 3)) * 10) / 10;

    let gpuName = '';
    let hasDiscreteGpu = false;
    try {
        const gpuInfo = await app.getGPUInfo('basic');
        const devices = Array.isArray(gpuInfo?.gpuDevice) ? gpuInfo.gpuDevice : [];
        const active = devices.find(d => d.active) || devices[0];
        if (active) {
            gpuName = String(active.description || active.deviceString || '').trim();
        }
        if (!gpuName && Array.isArray(gpuInfo?.auxAttributes) === false && gpuInfo?.auxAttributes?.glRenderer) {
            gpuName = String(gpuInfo.auxAttributes.glRenderer).trim();
        }
        const gpuStr = devices.map(d => `${d.description || ''} ${d.vendorId || ''}`).join(' ').toLowerCase();
        if (/nvidia|geforce|rtx|gtx|quadro|radeon\s+rx|rx\s*\d{3,4}|arc\s+a\d/i.test(gpuStr)) {
            hasDiscreteGpu = true;
        }
    } catch (_) {}

    const weakCpuRe = /celeron|pentium|atom|n4020|n4000|n3350|n4500|n5000|n5100|n100|j4005|j4105|j4125|athlon\s*silver/i;
    const weakGpuRe = /uhd\s*graphics\s*600|uhd\s*graphics\s*605|uhd\s*graphics\s*610|intel\(r\)\s*hd\s*graphics(?!\s*(5|6)\d00)|microsoft basic/i;

    const reasons = [];
    if (cpuCores <= 2) reasons.push(`CPU ${cpuCores} cores`);
    else if (cpuCores <= 4 && !hasDiscreteGpu) reasons.push(`CPU ${cpuCores} cores (integrated GPU)`);
    if (weakCpuRe.test(cpuModel)) reasons.push(`weak CPU (${cpuModel})`);
    if (ramGb <= 4.1) reasons.push(`RAM ${ramGb} GB`);
    if (gpuName && weakGpuRe.test(gpuName)) reasons.push(`weak GPU (${gpuName})`);

    const isWeak = reasons.length > 0;
    cachedSystemPerfInfo = {
        isWeak,
        recommendedMode: isWeak ? 'performance' : 'full',
        cpuModel,
        cpuCores,
        ramGb,
        gpuName: gpuName || (hasDiscreteGpu ? 'Discrete GPU' : 'Integrated GPU'),
        hasDiscreteGpu,
        reasons
    };
    return cachedSystemPerfInfo;
}

function saveDataUrlToImagesDir(dataUrl, prefix = 'img') {
    const raw = String(dataUrl || '');
    const m = raw.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
    if (!m) return { ok: false, reason: 'invalid_data_url' };

    const extRaw = m[1].toLowerCase();
    const ext = extRaw === 'jpeg' ? 'jpg' : extRaw;
    const safePrefix = String(prefix || 'img').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'img';
    const hash = crypto.createHash('sha1').update(m[2]).digest('hex').slice(0, 12);
    const fileName = `${safePrefix}_${hash}.${ext}`;

    const { imagesDir } = getPaths();
    ensureDir(imagesDir);
    const targetPath = path.join(imagesDir, fileName);
    if (!fs.existsSync(targetPath)) {
        const buffer = Buffer.from(m[2], 'base64');
        fs.writeFileSync(targetPath, buffer);
    }
    return {
        ok: true,
        fileName,
        filePath: targetPath,
        fileUrl: pathToFileURL(targetPath).toString()
    };
}

const CURRENT_SCHEMA_VERSION = 9;

function sanitizeVersion(v) {
    return String(v || 'legacy').replace(/[^a-zA-Z0-9._-]/g, '_');
}

function createPreUpdateBackup(oldVersion, newVersion, secondaryDir = '') {
    const { dbPath, backupsDir } = getPaths();
    if (!fs.existsSync(dbPath)) {
        return { ok: false, reason: 'no_db' };
    }
    ensureDir(backupsDir);
    const oldV = sanitizeVersion(oldVersion || 'unknown');
    const newV = sanitizeVersion(newVersion || app.getVersion());
    const fileName = `pre_update_v${oldV}_to_v${newV}.json`;
    const target = path.join(backupsDir, fileName);
    fs.copyFileSync(dbPath, target);

    const mirrorResult = secondaryDir
        ? mirrorBackupToSecondary(target, secondaryDir, 60)
        : { ok: false, reason: 'not_configured' };

    return { ok: true, fileName, target, secondaryMirrored: Boolean(mirrorResult.ok) };
}

function migrateDatabase(db, currentAppVersion = '1.2.0') {
    const safeDb = (db && typeof db === 'object' && !Array.isArray(db)) ? { ...db } : {};
    const prevVersion = safeDb.lastAppVersion || '1.0.0';
    const prevSchema = Number(safeDb.schemaVersion || 1);
    let changed = false;

    if (prevSchema < CURRENT_SCHEMA_VERSION) {
        safeDb.schemaVersion = CURRENT_SCHEMA_VERSION;
        changed = true;
    }
    if (safeDb.lastAppVersion !== currentAppVersion) {
        safeDb.lastAppVersion = currentAppVersion;
        changed = true;
    }

    // Безпечне доповнення налаштувань (без перезапису існуючих значень!)
    if (!safeDb.pereoblik_pro_settings_v2 || typeof safeDb.pereoblik_pro_settings_v2 !== 'object') {
        safeDb.pereoblik_pro_settings_v2 = {};
        changed = true;
    }
    const s = safeDb.pereoblik_pro_settings_v2;
    const settingDefaults = {
        lang: 'uk',
        theme: 'light',
        soundEnabled: true,
        soundVolume: 70,
        backupKeepDays: 14,
        blindMode: false,
        secondaryBackupDir: '',
        crmTemplates: [],
        users: [],
        activeUserId: null,
        business: { name: '', logoDataUrl: '' },
        catalogFolders: [],
        catalogItems: [],
        lastCatalogFolderId: null,
        salesLog: [],
        salesHistory: [],
        perfMode: 'auto'
    };
    Object.entries(settingDefaults).forEach(([k, defVal]) => {
        if (s[k] === undefined || s[k] === null) {
            s[k] = defVal;
            changed = true;
        }
    });
    if (!s.businessProfile) {
        s.businessProfile = s.business;
    }
    if (!Array.isArray(s.catalogFolders)) { s.catalogFolders = []; changed = true; }
    if (!Array.isArray(s.catalogItems)) { s.catalogItems = []; changed = true; }
    if (!Array.isArray(s.salesLog)) { s.salesLog = []; changed = true; }
    if (!Array.isArray(s.salesHistory) || (s.salesHistory.length === 0 && s.salesLog.length > 0)) {
        // Міграція попередніх продажів із salesLog без втрат
        s.salesHistory = s.salesLog.map(sl => ({
            id: sl.id || ('sh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5)),
            itemId: sl.catalogId || '',
            itemName: sl.name || '',
            barcode: sl.barcode || '',
            qty: Number(sl.qty || 1),
            price: Number(sl.price || 0),
            totalSum: Number(sl.total || (Number(sl.qty || 1) * Number(sl.price || 0))),
            timestamp: sl.ts || new Date().toISOString(),
            userName: sl.userName || 'User'
        }));
        changed = true;
    }

    // Активний переоблік
    if (!safeDb.pereoblik_pro_active_v2 || typeof safeDb.pereoblik_pro_active_v2 !== 'object') {
        safeDb.pereoblik_pro_active_v2 = { meta: { id: null, title: '', createdAt: null, auditLog: [], recentScans: [] }, items: [] };
        changed = true;
    } else {
        if (!safeDb.pereoblik_pro_active_v2.meta) safeDb.pereoblik_pro_active_v2.meta = { id: null, title: '', createdAt: null };
        if (!Array.isArray(safeDb.pereoblik_pro_active_v2.meta.auditLog)) { safeDb.pereoblik_pro_active_v2.meta.auditLog = []; changed = true; }
        if (!Array.isArray(safeDb.pereoblik_pro_active_v2.meta.recentScans)) { safeDb.pereoblik_pro_active_v2.meta.recentScans = []; changed = true; }
        if (Array.isArray(safeDb.pereoblik_pro_active_v2.items)) {
            safeDb.pereoblik_pro_active_v2.items.forEach(item => {
                if (item && item.isDiscontinued === undefined) { item.isDiscontinued = false; changed = true; }
                if (item && item.reservedQty === undefined) { item.reservedQty = 0; changed = true; }
                if (item && item.isNewItem === undefined) { item.isNewItem = false; changed = true; }
                if (item && item.wasRestoredFromDiscontinued === undefined) { item.wasRestoredFromDiscontinued = false; changed = true; }
            });
        }
    }

    // Архів переобліків (100% збереження старих записів за всі роки)
    if (!Array.isArray(safeDb.pereoblik_pro_archive_v2)) {
        safeDb.pereoblik_pro_archive_v2 = [];
        changed = true;
    } else {
        safeDb.pereoblik_pro_archive_v2.forEach(sess => {
            if (!sess || typeof sess !== 'object') return;
            if (!Array.isArray(sess.auditLog)) { sess.auditLog = []; changed = true; }
            if (!Array.isArray(sess.recentScans)) { sess.recentScans = []; changed = true; }
            if (!Array.isArray(sess.editHistory)) { sess.editHistory = []; changed = true; }
            if (typeof sess.closingComment !== 'string') { sess.closingComment = ''; changed = true; }
            if (!sess.storageType) { sess.storageType = 'temporary'; changed = true; }
            if (Array.isArray(sess.items)) {
                sess.items.forEach(item => {
                    if (item && item.isDiscontinued === undefined) { item.isDiscontinued = false; changed = true; }
                    if (item && item.reservedQty === undefined) { item.reservedQty = 0; changed = true; }
                });
            }
        });
    }

    return { db: safeDb, changed, prevVersion, prevSchema };
}

function loadDatabaseFromDisk() {
    const { dbPath, backupsDir, crashLockPath } = getPaths();
    const hadCrashLock = fs.existsSync(crashLockPath);
    const currentVer = app.getVersion();

    if (fs.existsSync(dbPath)) {
        try {
            const raw = fs.readFileSync(dbPath, 'utf8');
            const parsed = JSON.parse(raw);
            const oldVer = parsed?.lastAppVersion || '1.0.0';
            const secondaryDir = parsed?.pereoblik_pro_settings_v2?.secondaryBackupDir || '';

            if (oldVer !== currentVer) {
                createPreUpdateBackup(oldVer, currentVer, secondaryDir);
            }

            const { db: migrated, changed } = migrateDatabase(parsed, currentVer);
            if (changed) {
                atomicWriteJson(dbPath, migrated);
            }
            return { ok: true, data: migrated, source: 'primary', path: dbPath, hadCrashLock };
        } catch (err) {
            console.error('Помилка читання основної БД:', err);
        }
    }

    // Якщо основний файл відсутній або пошкоджений — пробуємо останній бекап
    if (fs.existsSync(backupsDir)) {
        try {
            const files = fs.readdirSync(backupsDir)
                .filter(f => f.startsWith('pereoblik_backup_') && f.endsWith('.json'))
                .sort()
                .reverse();
            for (const file of files) {
                try {
                    const backupRaw = fs.readFileSync(path.join(backupsDir, file), 'utf8');
                    const parsed = JSON.parse(backupRaw);
                    return { ok: true, data: parsed, source: `backup:${file}`, path: dbPath, hadCrashLock };
                } catch (_) {}
            }
        } catch (_) {}
    }

    return { ok: true, data: null, source: 'empty', path: dbPath, hadCrashLock };
}

function getBackupsMetaPath() {
    return path.join(getPaths().backupsDir, 'backups_meta.json');
}

function readBackupsMeta() {
    try {
        const p = getBackupsMetaPath();
        if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8')) || {};
    } catch (_) {}
    return {};
}

function writeBackupsMeta(meta) {
    try {
        ensureDir(getPaths().backupsDir);
        fs.writeFileSync(getBackupsMetaPath(), JSON.stringify(meta, null, 2), 'utf8');
    } catch (_) {}
}

function listBackups() {
    const { backupsDir } = getPaths();
    if (!fs.existsSync(backupsDir)) return [];
    const meta = readBackupsMeta();
    return fs.readdirSync(backupsDir)
        .filter(f => f.startsWith('pereoblik_backup_') || f.startsWith('pre_update_'))
        .filter(f => f.endsWith('.json'))
        .map(file => {
            const fullPath = path.join(backupsDir, file);
            const stat = fs.statSync(fullPath);
            const m = meta[file] || {};
            const inferredAuto = file.startsWith('pre_update_') || file.includes('_close') || !file.match(/_\d{2}-\d{2}-\d{2}/);
            const isAuto = m.isAuto !== undefined ? Boolean(m.isAuto) : inferredAuto;
            const retention = isAuto ? 'forever' : (m.retention || 'forever');
            const expiresAt = (!isAuto && retention !== 'forever' && Number(retention) > 0)
                ? (m.expiresAt || new Date(stat.mtime.getTime() + Number(retention) * 86400000).toISOString())
                : null;
            return {
                fileName: file,
                sizeBytes: stat.size,
                modifiedAt: stat.mtime.toISOString(),
                isAuto,
                source: isAuto ? 'auto' : 'manual',
                retention,
                expiresAt
            };
        })
        .sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
}

function createAutoBackup(force = false, maxBackups = 'forever', tag = '', secondaryDir = '') {
    const { dbPath, backupsDir } = getPaths();
    if (!fs.existsSync(dbPath)) {
        return { ok: false, reason: 'no_db' };
    }

    ensureDir(backupsDir);
    const isManual = Boolean(force && tag !== 'close' && tag !== 'pre_update');
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const timePart = force ? `_${new Date().toTimeString().slice(0, 8).replace(/:/g, '-')}` : '';
    const safeTag = tag ? `_${String(tag).replace(/[^a-zA-Z0-9_-]/g, '')}` : '';
    const fileName = `pereoblik_backup_${today}${timePart}${safeTag}.json`;
    const backupFile = path.join(backupsDir, fileName);

    const meta = readBackupsMeta();
    const isForever = !isManual || maxBackups === 'forever' || maxBackups === 0 || maxBackups === '0';
    const retentionVal = isForever ? 'forever' : Number(maxBackups);

    if (!fs.existsSync(backupFile) || force) {
        fs.copyFileSync(dbPath, backupFile);
        meta[fileName] = {
            isAuto: !isManual,
            source: isManual ? 'manual' : 'auto',
            retention: retentionVal,
            createdAt: new Date().toISOString(),
            expiresAt: isForever ? null : new Date(Date.now() + retentionVal * 86400000).toISOString()
        };
        writeBackupsMeta(meta);
    }

    // Автоматичні бекапи та бекапи «Назавжди» НІКОЛИ не видаляються автоматично!
    // Прибираємо лише прострочені ручні бекапи з обмеженим терміном (7/14/30/60 днів).
    const now = Date.now();
    let metaDirty = false;
    Object.keys(meta).forEach(f => {
        const entry = meta[f];
        if (!entry || entry.isAuto || entry.retention === 'forever' || !entry.expiresAt) return;
        if (new Date(entry.expiresAt).getTime() < now) {
            try {
                const target = path.join(backupsDir, f);
                if (fs.existsSync(target)) fs.unlinkSync(target);
            } catch (_) {}
            delete meta[f];
            metaDirty = true;
        }
    });
    if (metaDirty) writeBackupsMeta(meta);

    const mirrorResult = secondaryDir
        ? mirrorBackupToSecondary(backupFile, secondaryDir, 9999)
        : { ok: false, reason: 'not_configured' };

    return {
        ok: true,
        backupFile,
        fileName,
        totalBackups: listBackups().length,
        date: today,
        isAuto: !isManual,
        retention: retentionVal,
        secondaryMirrored: Boolean(mirrorResult.ok)
    };
}

function getBackupInfo() {
    const files = listBackups();
    const latestMatch = files[0] ? files[0].fileName.match(/(\d{4}-\d{2}-\d{2})/) : null;
    return {
        count: files.length,
        latestDate: latestMatch ? latestMatch[1] : null,
        files
    };
}

function loadWindowState() {
    const { windowStatePath } = getPaths();
    const defaults = { width: 1360, height: 880, isMaximized: false };

    try {
        if (!fs.existsSync(windowStatePath)) return defaults;
        const saved = JSON.parse(fs.readFileSync(windowStatePath, 'utf8'));
        const displays = screen.getAllDisplays();

        const isVisible = typeof saved.x === 'number' && typeof saved.y === 'number' &&
            displays.some(d => {
                const b = d.workArea;
                return saved.x + 80 >= b.x && saved.x <= b.x + b.width - 80 &&
                       saved.y + 40 >= b.y && saved.y <= b.y + b.height - 40;
            });

        return {
            width: Math.max(980, saved.width || defaults.width),
            height: Math.max(660, saved.height || defaults.height),
            x: isVisible ? saved.x : undefined,
            y: isVisible ? saved.y : undefined,
            isMaximized: Boolean(saved.isMaximized)
        };
    } catch (_) {
        return defaults;
    }
}

function saveWindowState(win) {
    if (!win || win.isDestroyed()) return;
    const { windowStatePath } = getPaths();
    const isMaximized = win.isMaximized();
    const bounds = isMaximized ? win.getNormalBounds() : win.getBounds();

    try {
        atomicWriteJson(windowStatePath, {
            width: bounds.width,
            height: bounds.height,
            x: bounds.x,
            y: bounds.y,
            isMaximized
        });
    } catch (_) {}
}

function getAppIconPath() {
    const ico = path.join(__dirname, 'build', 'icon.ico');
    const png = path.join(__dirname, 'build', 'icon.png');
    if (process.platform === 'win32' && fs.existsSync(ico)) return ico;
    if (fs.existsSync(png)) return png;
    return undefined;
}

function createWindow() {
    Menu.setApplicationMenu(null);

    const state = loadWindowState();
    const iconPath = getAppIconPath();

    mainWindow = new BrowserWindow({
        width: state.width,
        height: state.height,
        x: state.x,
        y: state.y,
        minWidth: 980,
        minHeight: 640,
        title: 'Переоблік PRO',
        icon: iconPath,
        frame: false,
        titleBarStyle: 'hidden',
        backgroundColor: nativeTheme.shouldUseDarkColors ? '#0f172a' : '#f1f5f9',
        show: false,
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false
        }
    });

    mainWindow.loadFile(path.join(__dirname, 'app', 'inventory_app.html'));

    mainWindow.on('page-title-updated', (e, title) => {
        if (!title) {
            e.preventDefault();
            mainWindow.setTitle('Pereoblik PRO');
        }
    });

    mainWindow.once('ready-to-show', () => {
        if (state.isMaximized) {
            mainWindow.maximize();
        }
        mainWindow.show();
    });

    // Гарячі клавіші всередині вікна (F11 — повний екран, F2 — сканер, F4 — множник *N, Ctrl+S — пауза/зберегти, Ctrl+E — експорт Excel)
    mainWindow.webContents.on('before-input-event', (event, input) => {
        if (input.type !== 'keyDown') return;

        if (input.key === 'F11') {
            event.preventDefault();
            mainWindow.setFullScreen(!mainWindow.isFullScreen());
        } else if (input.key === 'F2') {
            event.preventDefault();
            mainWindow.webContents.send('hotkey:scanner');
        } else if (input.key === 'F4') {
            event.preventDefault();
            mainWindow.webContents.send('hotkey:multiplier');
        } else if ((input.control || input.meta) && input.key.toLowerCase() === 's') {
            event.preventDefault();
            mainWindow.webContents.send('hotkey:save');
        } else if ((input.control || input.meta) && input.key.toLowerCase() === 'e') {
            event.preventDefault();
            mainWindow.webContents.send('hotkey:export');
        }
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        if (/^https?:\/\//i.test(url)) {
            shell.openExternal(url);
        }
        return { action: 'deny' };
    });

    let boundsTimer = null;
    const scheduleSaveBounds = () => {
        clearTimeout(boundsTimer);
        boundsTimer = setTimeout(() => saveWindowState(mainWindow), 300);
    };
    mainWindow.on('resize', scheduleSaveBounds);
    mainWindow.on('move', scheduleSaveBounds);
    mainWindow.on('close', () => {
        clearTimeout(boundsTimer);
        saveWindowState(mainWindow);
    });
    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// =========================================================================
// IPC-ОБРОБНИКИ
// =========================================================================
ipcMain.handle('db:load', async () => loadDatabaseFromDisk());

ipcMain.handle('crypto:hashPassword', async (_event, password, salt) => {
    return hashPasswordNode(password, salt || null);
});

ipcMain.handle('crypto:verifyPassword', async (_event, password, salt, expectedHash) => {
    return verifyPasswordNode(password, salt, expectedHash);
});

ipcMain.handle('db:save', async (_event, data) => {
    try {
        const { dbPath } = getPaths();
        const enriched = (data && typeof data === 'object')
            ? { ...data, schemaVersion: CURRENT_SCHEMA_VERSION, lastAppVersion: app.getVersion() }
            : data;
        await atomicWriteJsonAsync(dbPath, enriched);
        const settings = enriched?.pereoblik_pro_settings_v2 || {};
        const keepDays = settings.backupKeepDays !== undefined ? settings.backupKeepDays : 'forever';
        const secondaryDir = settings.secondaryBackupDir || '';
        createAutoBackup(false, keepDays, '', secondaryDir);
        return { ok: true, path: dbPath, savedAt: new Date().toISOString() };
    } catch (err) {
        console.error('Помилка збереження БД:', err);
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('perf:getSystemInfo', async () => detectSystemPerformance());

ipcMain.handle('images:saveDataUrl', async (_event, dataUrl, prefix = 'img') => {
    try {
        return saveDataUrlToImagesDir(dataUrl, prefix);
    } catch (err) {
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('images:getDir', async () => {
    const { imagesDir } = getPaths();
    ensureDir(imagesDir);
    return imagesDir;
});

ipcMain.handle('db:backup', async (_event, force = false, maxBackups = 14, tag = '', secondaryDir = '') => {
    try {
        return createAutoBackup(Boolean(force), maxBackups, tag, secondaryDir);
    } catch (err) {
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('db:clearCrashLock', async () => {
    try {
        const { crashLockPath } = getPaths();
        if (fs.existsSync(crashLockPath)) fs.unlinkSync(crashLockPath);
        return { ok: true };
    } catch (err) {
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('dialog:selectFolder', async () => {
    const res = await dialog.showOpenDialog(mainWindow, {
        title: 'Оберіть папку для додаткових бекапів',
        properties: ['openDirectory', 'createDirectory']
    });
    if (res.canceled || !res.filePaths || !res.filePaths.length) {
        return { ok: false, canceled: true };
    }
    return { ok: true, folderPath: res.filePaths[0] };
});

ipcMain.handle('shell:openFolder', async (_event, folderPath) => {
    if (!folderPath || !fs.existsSync(folderPath)) {
        return { ok: false, error: 'Folder not found' };
    }
    await shell.openPath(folderPath);
    return { ok: true };
});

ipcMain.handle('db:listBackups', async () => listBackups());

ipcMain.handle('db:restoreBackup', async (_event, fileName) => {
    try {
        const { backupsDir, dbPath } = getPaths();
        const safeName = path.basename(String(fileName || ''));
        const target = path.join(backupsDir, safeName);
        if (!fs.existsSync(target)) {
            return { ok: false, error: 'Файл бекапу не знайдено' };
        }
        const raw = fs.readFileSync(target, 'utf8');
        const parsed = JSON.parse(raw);
        atomicWriteJson(dbPath, parsed);
        return { ok: true, data: parsed, fileName: safeName };
    } catch (err) {
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('db:info', async () => {
    const { userData, dbPath, backupsDir } = getPaths();
    const backups = getBackupInfo();
    let dbSizeBytes = 0;
    if (fs.existsSync(dbPath)) {
        try { dbSizeBytes = fs.statSync(dbPath).size; } catch (_) {}
    }
    return {
        isDesktop: true,
        userData,
        dbPath,
        backupsDir,
        backupsCount: backups.count,
        latestBackupDate: backups.latestDate,
        backups: backups.files,
        dbExists: fs.existsSync(dbPath),
        dbSizeBytes
    };
});

ipcMain.handle('shell:openDataFolder', async () => {
    const { userData } = getPaths();
    ensureDir(userData);
    await shell.openPath(userData);
    return { ok: true };
});

ipcMain.handle('window:toggleFullScreen', async () => {
    if (!mainWindow) return false;
    const next = !mainWindow.isFullScreen();
    mainWindow.setFullScreen(next);
    return next;
});

ipcMain.handle('window:minimize', async () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.minimize();
    return true;
});

ipcMain.handle('window:maximizeToggle', async () => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    if (mainWindow.isMaximized()) {
        mainWindow.unmaximize();
        return false;
    } else {
        mainWindow.maximize();
        return true;
    }
});

ipcMain.handle('window:close', async () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
    return true;
});

ipcMain.handle('security:saveRecoveryKeyHidden', async (_event, { key, adminName }) => {
    try {
        const { systemDir, recoveryKeyPath } = getPaths();
        ensureDir(systemDir);
        const content = [
            'Pereoblik PRO — Admin Recovery Key',
            `Admin: ${adminName || 'Administrator'}`,
            `Generated: ${new Date().toISOString()}`,
            `Key: ${String(key || '')}`,
            ''
        ].join('\n');
        fs.writeFileSync(recoveryKeyPath, content, 'utf8');
        return { ok: true };
    } catch (err) {
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('dialog:saveTextFile', async (_event, { defaultName, content }) => {
    const res = await dialog.showSaveDialog(mainWindow, {
        title: 'Зберегти файл',
        defaultPath: defaultName || 'Pereoblik-Recovery-Key.txt',
        filters: [{ name: 'Text file', extensions: ['txt'] }]
    });
    if (res.canceled || !res.filePath) {
        return { ok: false, canceled: true };
    }
    fs.writeFileSync(res.filePath, String(content || ''), 'utf8');
    return { ok: true, filePath: res.filePath };
});

ipcMain.handle('dialog:saveJsonBackup', async (_event, { defaultName, content }) => {
    const res = await dialog.showSaveDialog(mainWindow, {
        title: 'Зберегти резервну копію бази',
        defaultPath: defaultName || `База_переобліків_${new Date().toISOString().slice(0, 10)}.json`,
        filters: [{ name: 'JSON база даних', extensions: ['json'] }]
    });
    if (res.canceled || !res.filePath) {
        return { ok: false, canceled: true };
    }
    atomicWriteJson(res.filePath, content);
    return { ok: true, filePath: res.filePath };
});

// =========================================================================
// АВТООНОВЛЕННЯ (GitHub Releases via electron-updater)
// =========================================================================
function sendUpdateStatus(payload) {
    if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('updater:status', payload);
    }
}

let latestDownloadedUpdateVersion = '';

function setupAutoUpdater() {
    if (!autoUpdater) return;
    autoUpdater.on('checking-for-update', () => {
        sendUpdateStatus({ status: 'checking' });
    });
    autoUpdater.on('update-available', (info) => {
        sendUpdateStatus({
            status: 'available',
            version: info?.version || '',
            releaseDate: info?.releaseDate || ''
        });
    });
    autoUpdater.on('update-not-available', () => {
        sendUpdateStatus({ status: 'up-to-date', version: app.getVersion() });
    });
    autoUpdater.on('download-progress', (progress) => {
        sendUpdateStatus({
            status: 'downloading',
            percent: Math.round(progress?.percent || 0)
        });
    });
    autoUpdater.on('update-downloaded', (info) => {
        latestDownloadedUpdateVersion = info?.version || 'new';
        sendUpdateStatus({
            status: 'downloaded',
            version: info?.version || ''
        });
    });
    autoUpdater.on('error', (err) => {
        sendUpdateStatus({
            status: 'error',
            message: err?.message || 'Update check failed'
        });
    });
}

ipcMain.handle('app:getVersion', async () => app.getVersion());

ipcMain.handle('updater:check', async () => {
    if (!autoUpdater) {
        return { ok: false, status: 'unavailable' };
    }
    if (!app.isPackaged) {
        // У dev-режимі electron-updater не має app-update.yml, тому акуратно повідомляємо
        return { ok: true, status: 'dev-mode', version: app.getVersion() };
    }
    try {
        const res = await autoUpdater.checkForUpdates();
        return { ok: true, version: res?.updateInfo?.version || app.getVersion() };
    } catch (err) {
        return { ok: false, status: 'error', message: err?.message || 'Offline or network error' };
    }
});

ipcMain.handle('updater:download', async () => {
    if (!autoUpdater || !app.isPackaged) return { ok: false };
    try {
        await autoUpdater.downloadUpdate();
        return { ok: true };
    } catch (err) {
        return { ok: false, message: err?.message || 'Download failed' };
    }
});

ipcMain.handle('updater:install', async () => {
    if (!autoUpdater || !app.isPackaged) return { ok: false };
    try {
        const currentVer = app.getVersion();
        const targetVer = latestDownloadedUpdateVersion || 'next';
        const { dbPath } = getPaths();
        let secondaryDir = '';
        if (fs.existsSync(dbPath)) {
            try {
                const parsed = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
                secondaryDir = parsed?.pereoblik_pro_settings_v2?.secondaryBackupDir || '';
            } catch (_) {}
        }
        createPreUpdateBackup(currentVer, targetVer, secondaryDir);
    } catch (err) {
        console.warn('Pre-update backup failed before install:', err.message);
    }
    setImmediate(() => autoUpdater.quitAndInstall(false, true));
    return { ok: true };
});

app.on('second-instance', () => {
    if (mainWindow) {
        if (mainWindow.isMinimized()) mainWindow.restore();
        mainWindow.focus();
    }
});

app.whenReady().then(() => {
    const paths = getPaths();
    ensureDir(paths.userData);
    ensureDir(paths.backupsDir);
    ensureDir(paths.imagesDir);
    createAutoBackup(false);
    setupAutoUpdater();
    createWindow();

    // Встановлюємо маркер активної сесії після завантаження БД (для виявлення crash recovery)
    setTimeout(() => {
        try {
            fs.writeFileSync(paths.crashLockPath, JSON.stringify({ startedAt: new Date().toISOString() }), 'utf8');
        } catch (_) {}
    }, 1500);

    // Автоматична тиха перевірка оновлень лише у зібраній версії
    if (autoUpdater && app.isPackaged) {
        setTimeout(() => {
            autoUpdater.checkForUpdates().catch(() => {});
        }, 4000);
    }
});

app.on('before-quit', () => {
    try {
        const { crashLockPath } = getPaths();
        if (fs.existsSync(crashLockPath)) fs.unlinkSync(crashLockPath);
    } catch (_) {}
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
