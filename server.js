const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
};

function openBrowser(url) {
  if (process.env.RCLOOPER_OPEN_BROWSER !== '1') {
    return;
  }

  const candidates = process.platform === 'win32' ? [
      path.join(process.env['ProgramFiles(x86)'] || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(process.env.ProgramFiles || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    ] : process.platform === 'darwin' ? [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ] : [
      'google-chrome',
      'microsoft-edge',
      'chromium',
    ];
  const installedBrowser = candidates.find((candidate) => {
    if (candidate.includes(path.sep) || path.isAbsolute(candidate)) {
      return fs.existsSync(candidate);
    }
    return (process.env.PATH || '').split(path.delimiter).some((directory) => (
      fs.existsSync(path.join(directory, candidate))
    ));
  });
  const command = process.platform === 'win32'
    ? (installedBrowser || 'cmd.exe')
    : process.platform === 'darwin'
      ? (installedBrowser || 'open')
      : (installedBrowser || 'xdg-open');

  if (command) {
    const args = command === 'cmd.exe' ? ['/c', 'start', '', url] : [url];
    const browser = spawn(command, args, { detached: true, stdio: 'ignore', windowsHide: true });
    browser.on('error', () => {
      console.log(`Open ${url} in Chrome or Edge to continue.`);
    });
    browser.unref();
  }
}

http.createServer((request, response) => {
  const file = files[new URL(request.url, 'http://localhost').pathname];
  if (!file || !Object.hasOwn(files, new URL(request.url, 'http://localhost').pathname)) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  fs.readFile(path.join(__dirname, file[0]), (error, contents) => {
    if (error) {
      response.writeHead(500);
      response.end('Unable to load application');
      return;
    }
    response.writeHead(200, { 'Content-Type': file[1], 'X-Content-Type-Options': 'nosniff' });
    response.end(contents);
  });
}).listen(process.env.PORT || 3000, '127.0.0.1', () => {
  const url = `http://localhost:${process.env.PORT || 3000}`;
  console.log(`RCLooper is running at ${url}`);
  console.log('Keep this window open while using RCLooper. Press Ctrl+C to stop.');
  openBrowser(url);
});
