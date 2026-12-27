const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
    isDesktop: true,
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
    onHotkeyScanner: (callback) => {
        const handler = () => callback();
        ipcRenderer.on('hotkey:scanner', handler);
        return () => ipcRenderer.removeListener('hotkey:scanner', handler);
    },
    onHotkeySave: (callback) => {
        const handler = () => callback();
        ipcRenderer.on('hotkey:save', handler);
        return () => ipcRenderer.removeListener('hotkey:save', handler);
    }
});
