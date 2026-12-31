const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const [sourceDirectory, outputPath] = process.argv.slice(2);
if (!sourceDirectory || !outputPath) {
  throw new Error('Usage: node write-unix-archive.js <directory> <output.tar.gz>');
}

function writeText(header, offset, length, value) {
  header.write(value, offset, length, 'ascii');
}

function writeOctal(header, offset, length, value) {
  writeText(header, offset, length, value.toString(8).padStart(length - 1, '0') + '\0');
}

function tarHeader(name, mode, size, directory) {
  if (Buffer.byteLength(name) > 100) {
    throw new Error(`Package path is too long for a USTAR header: ${name}`);
  }
  const header = Buffer.alloc(512);
  writeText(header, 0, 100, name);
  writeOctal(header, 100, 8, mode);
  writeOctal(header, 108, 8, 0);
  writeOctal(header, 116, 8, 0);
  writeOctal(header, 124, 12, size);
  writeOctal(header, 136, 12, Math.floor(Date.now() / 1000));
  header.fill(0x20, 148, 156);
  writeText(header, 156, 1, directory ? '5' : '0');
  writeText(header, 257, 6, 'ustar\0');
  writeText(header, 263, 2, '00');
  const checksum = header.reduce((sum, byte) => sum + byte, 0);
  writeText(header, 148, 8, checksum.toString(8).padStart(6, '0') + '\0 ');
  return header;
}

function collect(directory, relativeDirectory = '') {
  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const relativePath = path.posix.join(relativeDirectory, entry.name);
      const absolutePath = path.join(directory, entry.name);
      const current = [[absolutePath, relativePath, entry.isDirectory()]];
      return entry.isDirectory() ? [...current, ...collect(absolutePath, relativePath)] : current;
    });
}

const rootName = path.basename(path.resolve(sourceDirectory));
const chunks = [tarHeader(`${rootName}/`, 0o755, 0, true)];
for (const [absolutePath, relativePath, directory] of collect(sourceDirectory)) {
  const executable = relativePath === 'Start-RCLooper.command'
    || relativePath === 'Start-RCLooper.sh'
    || relativePath === 'runtime/node';
  const contents = directory ? Buffer.alloc(0) : fs.readFileSync(absolutePath);
  const archivePath = `${rootName}/${relativePath}${directory ? '/' : ''}`;
  chunks.push(tarHeader(archivePath, executable ? 0o755 : (directory ? 0o755 : 0o644), contents.length, directory));
  if (contents.length > 0) {
    chunks.push(contents);
    chunks.push(Buffer.alloc((512 - (contents.length % 512)) % 512));
  }
}
chunks.push(Buffer.alloc(1024));
fs.writeFileSync(outputPath, zlib.gzipSync(Buffer.concat(chunks), { mtime: 0 }));
