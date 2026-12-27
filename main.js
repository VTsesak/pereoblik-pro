const { app, BrowserWindow, ipcMain, Menu, screen, shell, dialog, nativeTheme } = require('electron');
const path = require('path');
const fs = require('fs');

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
    const windowStatePath = path.join(userData, 'window_state.json');
    return { userData, dbPath, backupsDir, windowStatePath };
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

function loadDatabaseFromDisk() {
    const { dbPath, backupsDir } = getPaths();

    if (fs.existsSync(dbPath)) {
        try {
            const raw = fs.readFileSync(dbPath, 'utf8');
            const parsed = JSON.parse(raw);
            return { ok: true, data: parsed, source: 'primary', path: dbPath };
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
                    return { ok: true, data: parsed, source: `backup:${file}`, path: dbPath };
                } catch (_) {}
            }
        } catch (_) {}
    }

    return { ok: true, data: null, source: 'empty', path: dbPath };
}

function listBackups() {
    const { backupsDir } = getPaths();
    if (!fs.existsSync(backupsDir)) return [];
    return fs.readdirSync(backupsDir)
        .filter(f => f.startsWith('pereoblik_backup_') && f.endsWith('.json'))
        .map(file => {
            const fullPath = path.join(backupsDir, file);
            const stat = fs.statSync(fullPath);
            return {
                fileName: file,
                sizeBytes: stat.size,
                modifiedAt: stat.mtime.toISOString()
            };
        })
        .sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
}

function createAutoBackup(force = false, maxBackups = 14) {
    const { dbPath, backupsDir } = getPaths();
    if (!fs.existsSync(dbPath)) {
        return { ok: false, reason: 'no_db' };
    }

    ensureDir(backupsDir);
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const timePart = force ? `_${new Date().toTimeString().slice(0, 8).replace(/:/g, '-')}` : '';
    const backupFile = path.join(backupsDir, `pereoblik_backup_${today}${timePart}.json`);

    if (!fs.existsSync(backupFile) || force) {
        fs.copyFileSync(dbPath, backupFile);
    }

    const keepCount = Math.max(1, Math.min(90, Number(maxBackups) || 14));
    const backupFiles = fs.readdirSync(backupsDir)
        .filter(f => f.startsWith('pereoblik_backup_') && f.endsWith('.json'))
        .sort()
        .reverse();

    const toDelete = backupFiles.slice(keepCount);
    toDelete.forEach(file => {
        try { fs.unlinkSync(path.join(backupsDir, file)); } catch (_) {}
    });

    return {
        ok: true,
        backupFile,
        fileName: path.basename(backupFile),
        totalBackups: Math.min(backupFiles.length, keepCount),
        date: today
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

    // Гарячі клавіші всередині вікна (F11 — повний екран, F2 — сканер, Ctrl+S — пауза/зберегти, Ctrl+E — експорт Excel)
    mainWindow.webContents.on('before-input-event', (event, input) => {
        if (input.type !== 'keyDown') return;

        if (input.key === 'F11') {
            event.preventDefault();
            mainWindow.setFullScreen(!mainWindow.isFullScreen());
        } else if (input.key === 'F2') {
            event.preventDefault();
            mainWindow.webContents.send('hotkey:scanner');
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

ipcMain.handle('db:save', async (_event, data) => {
    try {
        const { dbPath } = getPaths();
        atomicWriteJson(dbPath, data);
        const keepDays = data?.pereoblik_pro_settings_v2?.backupKeepDays || 14;
        createAutoBackup(false, keepDays);
        return { ok: true, path: dbPath, savedAt: new Date().toISOString() };
    } catch (err) {
        console.error('Помилка збереження БД:', err);
        return { ok: false, error: err.message };
    }
});

ipcMain.handle('db:backup', async (_event, force = false, maxBackups = 14) => {
    try {
        return createAutoBackup(Boolean(force), maxBackups);
    } catch (err) {
        return { ok: false, error: err.message };
    }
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
    ensureDir(getPaths().userData);
    ensureDir(getPaths().backupsDir);
    createAutoBackup(false);
    setupAutoUpdater();
    createWindow();

    // Автоматична тиха перевірка оновлень лише у зібраній версії
    if (autoUpdater && app.isPackaged) {
        setTimeout(() => {
            autoUpdater.checkForUpdates().catch(() => {});
        }, 4000);
    }
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
