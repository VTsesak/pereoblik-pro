const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
    isDesktop: true,
    getAppVersion: () => ipcRenderer.invoke('app:getVersion'),
    loadDatabase: () => ipcRenderer.invoke('db:load'),
    saveDatabase: (data) => ipcRenderer.invoke('db:save', data),
    createAutoBackup: (force = false, maxBackups = 14) => ipcRenderer.invoke('db:backup', force, maxBackups),
    listBackups: () => ipcRenderer.invoke('db:listBackups'),
    restoreBackup: (fileName) => ipcRenderer.invoke('db:restoreBackup', fileName),
    getDatabaseInfo: () => ipcRenderer.invoke('db:info'),
    openDataFolder: () => ipcRenderer.invoke('shell:openDataFolder'),
    toggleFullScreen: () => ipcRenderer.invoke('window:toggleFullScreen'),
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
