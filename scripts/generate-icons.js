/**
 * Генерує build/icon.png (512x512) та багаторозмірний build/icon.ico
 * (16x16, 32x32, 48x48, 64x64, 128x128, 256x256) із build/icon.svg
 * без жодних сторонніх native-залежностей (через вбудований Chromium у Electron).
 */
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SVG_PATH = path.join(ROOT, 'build', 'icon.svg');
const PNG_512_PATH = path.join(ROOT, 'build', 'icon.png');
const ICO_PATH = path.join(ROOT, 'build', 'icon.ico');
const ICO_SIZES = [16, 32, 48, 64, 128, 256];

function buildIcoBuffer(entries) {
    // entries: [{ size, pngBuffer }]
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0);              // reserved
    header.writeUInt16LE(1, 2);              // image type: 1 = icon
    header.writeUInt16LE(entries.length, 4); // count

    const dirEntries = [];
    let offset = 6 + entries.length * 16;

    for (const { size, pngBuffer } of entries) {
        const entry = Buffer.alloc(16);
        entry.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 = 256)
        entry.writeUInt8(size >= 256 ? 0 : size, 1); // height (0 = 256)
        entry.writeUInt8(0, 2);                      // color palette
        entry.writeUInt8(0, 3);                      // reserved
        entry.writeUInt16LE(1, 4);                   // color planes
        entry.writeUInt16LE(32, 6);                  // bits per pixel
        entry.writeUInt32LE(pngBuffer.length, 8);    // image size
        entry.writeUInt32LE(offset, 12);             // image offset
        dirEntries.push(entry);
        offset += pngBuffer.length;
    }

    return Buffer.concat([header, ...dirEntries, ...entries.map(e => e.pngBuffer)]);
}

app.whenReady().then(async () => {
    const svgText = fs.readFileSync(SVG_PATH, 'utf8');
    const win = new BrowserWindow({
        width: 512,
        height: 512,
        show: false,
        frame: false,
        transparent: true,
        webPreferences: { offscreen: true }
    });

    const html = `<!doctype html>
<html>
<head><meta charset="utf-8"><style>
  html, body { margin: 0; padding: 0; background: transparent; overflow: hidden; }
  img { display: block; width: 512px; height: 512px; }
</style></head>
<body>
  <canvas id="c" width="512" height="512"></canvas>
  <script>
    window.renderSize = async (svgStr, size) => {
      const c = document.getElementById('c');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, size, size);
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, size, size);
          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = reject;
        img.src = url;
      });
      return c.toDataURL('image/png');
    };
  </script>
</body>
</html>`;

    await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));

    const dataUrlToBuf = (dataUrl) => Buffer.from(dataUrl.replace(/^data:image\/png;base64,/, ''), 'base64');

    // 512x512 PNG
    const png512Url = await win.webContents.executeJavaScript(`window.renderSize(${JSON.stringify(svgText)}, 512)`);
    fs.writeFileSync(PNG_512_PATH, dataUrlToBuf(png512Url));
    console.log('Saved:', PNG_512_PATH);

    // Multi-size ICO
    const icoEntries = [];
    for (const size of ICO_SIZES) {
        const url = await win.webContents.executeJavaScript(`window.renderSize(${JSON.stringify(svgText)}, ${size})`);
        icoEntries.push({ size, pngBuffer: dataUrlToBuf(url) });
    }
    const icoBuf = buildIcoBuffer(icoEntries);
    fs.writeFileSync(ICO_PATH, icoBuf);
    console.log('Saved:', ICO_PATH, `(${icoBuf.length} bytes, sizes: ${ICO_SIZES.join(', ')})`);

    win.destroy();
    app.quit();
}).catch(err => {
    console.error(err);
    process.exit(1);
});
