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

  const candidates = [
    path.join(process.env['ProgramFiles(x86)'] || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.join(process.env.ProgramFiles || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  ];
  const edge = candidates.find((candidate) => candidate && fs.existsSync(candidate));
  const command = edge || (process.platform === 'win32' ? 'cmd.exe' : null);

  if (command) {
    const args = edge ? [url] : ['/c', 'start', '', url];
    const browser = spawn(command, args, { detached: true, stdio: 'ignore', windowsHide: true });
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
