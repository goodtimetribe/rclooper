const fs = require('node:fs');
const zlib = require('node:zlib');

const [archivePath, target] = process.argv.slice(2);
if (!archivePath || !target) {
  throw new Error('Usage: node verify-unix-package.js <archive.tar.gz> <target>');
}

function parseOctal(buffer) {
  return parseInt(buffer.toString('ascii').replace(/\0.*$/, '').trim() || '0', 8);
}

const archive = zlib.gunzipSync(fs.readFileSync(archivePath));
const entries = new Map();
for (let offset = 0; offset + 512 <= archive.length;) {
  const header = archive.subarray(offset, offset + 512);
  if (header.every((byte) => byte === 0)) {
    break;
  }
  const name = header.subarray(0, 100).toString('utf8').replace(/\0.*$/, '');
  const mode = parseOctal(header.subarray(100, 108));
  const size = parseOctal(header.subarray(124, 136));
  const contents = archive.subarray(offset + 512, offset + 512 + size);
  entries.set(name.replace(/\/$/, ''), { mode, contents });
  offset += 512 + Math.ceil(size / 512) * 512;
}

const root = [...entries.keys()].find((name) => !name.includes('/'));
if (!root) {
  throw new Error(`${target}: package has no top-level directory.`);
}
const launcher = target.startsWith('macos-') ? 'Start-RCLooper.command' : 'Start-RCLooper.sh';
const quickStart = target.startsWith('macos-') ? 'MACOS-QUICK-START.txt' : 'LINUX-QUICK-START.txt';
const required = [
  launcher,
  quickStart,
  'server.js',
  'index.html',
  'app.js',
  'styles.css',
  'runtime/node',
  'runtime/LICENSE',
];
for (const relativePath of required) {
  if (!entries.has(`${root}/${relativePath}`)) {
    throw new Error(`${target}: package is missing ${relativePath}.`);
  }
}
for (const relativePath of [launcher, 'runtime/node']) {
  if (!(entries.get(`${root}/${relativePath}`).mode & 0o111)) {
    throw new Error(`${target}: ${relativePath} is not executable.`);
  }
}

const launcherContents = entries.get(`${root}/${launcher}`).contents.toString('utf8');
if (!launcherContents.includes('./runtime/node') || !launcherContents.includes('RCLOOPER_OPEN_BROWSER=1')) {
  throw new Error(`${target}: launcher does not use the bundled runtime and browser launch path.`);
}

const runtime = entries.get(`${root}/runtime/node`).contents;
const magic = runtime.subarray(0, 4).toString('hex');
const isMac = target.startsWith('macos-');
if (isMac && !['cffaedfe', 'feedfacf'].includes(magic)) {
  throw new Error(`${target}: bundled runtime is not a 64-bit Mach-O executable (${magic}).`);
}
if (isMac) {
  const cpuType = magic === 'cffaedfe' ? runtime.readUInt32LE(4) : runtime.readUInt32BE(4);
  const expectedCpuType = target.endsWith('arm64') ? 0x0100000c : 0x01000007;
  if (cpuType !== expectedCpuType) {
    throw new Error(`${target}: bundled Mach-O runtime has the wrong architecture.`);
  }
}
if (!isMac && magic !== '7f454c46') {
  throw new Error(`${target}: bundled runtime is not an ELF executable (${magic}).`);
}
if (!isMac) {
  const machine = runtime.readUInt16LE(18);
  const expectedMachine = target.endsWith('arm64') ? 0xb7 : 0x3e;
  if (machine !== expectedMachine) {
    throw new Error(`${target}: bundled ELF runtime has the wrong architecture.`);
  }
}

console.log(`Verified ${target} package structure, executable modes, launcher, and runtime binary format.`);
