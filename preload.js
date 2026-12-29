const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
    isDesktop: true,
    getAppVersion: () => ipcRenderer.invoke('app:getVersion'),
    loadDatabase: () => ipcRenderer.invoke('db:load'),
    saveDatabase: (data) => ipcRenderer.invoke('db:save', data),
    createAutoBackup: (force = false, maxBackups = 14, tag = '', secondaryDir = '') =>
        ipcRenderer.invoke('db:backup', force, maxBackups, tag, secondaryDir),
    clearCrashLock: () => ipcRenderer.invoke('db:clearCrashLock'),
    hashPassword: (password, salt = null) => ipcRenderer.invoke('crypto:hashPassword', password, salt),
    verifyPassword: (password, salt, expectedHash) => ipcRenderer.invoke('crypto:verifyPassword', password, salt, expectedHash),
    selectFolderDialog: () => ipcRenderer.invoke('dialog:selectFolder'),
    openFolder: (folderPath) => ipcRenderer.invoke('shell:openFolder', folderPath),
    listBackups: () => ipcRenderer.invoke('db:listBackups'),
    restoreBackup: (fileName) => ipcRenderer.invoke('db:restoreBackup', fileName),
    getDatabaseInfo: () => ipcRenderer.invoke('db:info'),
    getSystemInfo: () => ipcRenderer.invoke('perf:getSystemInfo'),
    saveImageDataUrl: (dataUrl, prefix = 'img') => ipcRenderer.invoke('images:saveDataUrl', dataUrl, prefix),
    getImagesDir: () => ipcRenderer.invoke('images:getDir'),
    openDataFolder: () => ipcRenderer.invoke('shell:openDataFolder'),
    toggleFullScreen: () => ipcRenderer.invoke('window:toggleFullScreen'),
    windowMinimize: () => ipcRenderer.invoke('window:minimize'),
    windowMaximizeToggle: () => ipcRenderer.invoke('window:maximizeToggle'),
    windowClose: () => ipcRenderer.invoke('window:close'),
    saveRecoveryKeyHidden: (key, adminName) => ipcRenderer.invoke('security:saveRecoveryKeyHidden', { key, adminName }),
    saveTextFileDialog: (defaultName, content) => ipcRenderer.invoke('dialog:saveTextFile', { defaultName, content }),
    saveJsonBackupDialog: (defaultName, content) =>
        ipcRenderer.invoke('dialog:saveJsonBackup', { defaultName, content }),
    checkForUpdates: () => ipcRenderer.invoke('updater:check'),
    downloadUpdate: () => ipcRenderer.invoke('updater:download'),
    installUpdate: () => ipcRenderer.invoke('updater:install'),
    onUpdateStatus: (callback) => {
        const handler = (_event, payload) => callback(payload);
        ipcRenderer.on('updater:status', handler);
        return () => ipcRenderer.removeListener('updater:status', handler);
    },
    onHotkeyScanner: (callback) => {
        const handler = () => callback();
        ipcRenderer.on('hotkey:scanner', handler);
        return () => ipcRenderer.removeListener('hotkey:scanner', handler);
    },
    onHotkeyMultiplier: (callback) => {
        const handler = () => callback();
        ipcRenderer.on('hotkey:multiplier', handler);
        return () => ipcRenderer.removeListener('hotkey:multiplier', handler);
    },
    onHotkeySave: (callback) => {
        const handler = () => callback();
        ipcRenderer.on('hotkey:save', handler);
        return () => ipcRenderer.removeListener('hotkey:save', handler);
    },
    onHotkeyExport: (callback) => {
        const handler = () => callback();
        ipcRenderer.on('hotkey:export', handler);
        return () => ipcRenderer.removeListener('hotkey:export', handler);
    }
});
