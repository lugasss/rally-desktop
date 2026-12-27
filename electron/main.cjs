const { app, BrowserWindow, dialog } = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// Let the authored launch and menu themes play in the desktop launcher.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const PORT = 53821;
let server;

function startLocalServer() {
  const appRoot = app.getAppPath();
  const files = {
    '/': { path: path.join(appRoot, 'index.html'), type: 'text/html; charset=utf-8' },
    '/index.html': { path: path.join(appRoot, 'index.html'), type: 'text/html; charset=utf-8' },
    '/icons/rally-512.png': { path: path.join(appRoot, 'icons', 'rally-512.png'), type: 'image/png' }
  };

  server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const file = files[url.pathname];
    if (request.method !== 'GET' || !file) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
      return;
    }
    fs.createReadStream(file.path)
      .on('error', () => {
        response.writeHead(404);
        response.end();
      })
      .on('open', () => response.writeHead(200, { 'Content-Type': file.type, 'Cache-Control': 'no-store' }))
      .pipe(response);
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, 'localhost', () => resolve(`http://localhost:${PORT}/`));
  });
}

async function createWindow() {
  const url = await startLocalServer();
  const window = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    show: false,
    backgroundColor: '#09071a',
    autoHideMenuBar: true,
    icon: path.join(app.getAppPath(), 'icons', 'rally.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  window.webContents.setWindowOpenHandler(({ url: target }) => {
    if (target.startsWith('https://')) return { action: 'allow' };
    return { action: 'deny' };
  });

  window.once('ready-to-show', () => window.show());
  await window.loadURL(`${url}?rally-desktop=1`);
}

app.whenReady().then(createWindow).catch(error => {
  dialog.showErrorBox('RALLY could not start', `The local game window could not be opened.\n\n${error.message}`);
  app.quit();
});

app.on('window-all-closed', () => {
  if (server) server.close();
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

