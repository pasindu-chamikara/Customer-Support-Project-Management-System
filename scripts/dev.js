import { spawn } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const serverDir = path.join(rootDir, 'server');
const clientDir = path.join(rootDir, 'client');
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');

console.log('\x1b[36m%s\x1b[0m', '=====================================================');
console.log('\x1b[36m%s\x1b[0m', '   Pixzora Platform — Starting Dev Environments     ');
console.log('\x1b[36m%s\x1b[0m', '   Server: http://localhost:5000/api/v1/health       ');
console.log('\x1b[36m%s\x1b[0m', '   Client: http://localhost:3000                    ');
console.log('\x1b[36m%s\x1b[0m', '=====================================================');

const startProcess = (name, command, args, cwd, color) => {
  const proc = spawn(command, args, {
    cwd,
    stdio: ['inherit', 'pipe', 'pipe'],
    shell: false,
    env: { ...process.env, FORCE_COLOR: '1' },
  });

  proc.stdout.on('data', (data) => {
    process.stdout.write(`${color}[${name}]\x1b[0m ${data}`);
  });

  proc.stderr.on('data', (data) => {
    process.stderr.write(`${color}[${name} ERR]\x1b[0m ${data}`);
  });

  proc.on('close', (code) => {
    console.log(`${color}[${name}]\x1b[0m Exited with code ${code}`);
  });

  return proc;
};

// Start Server (Express with Node watch)
const serverProc = startProcess(
  'SERVER',
  process.execPath,
  ['--watch', 'src/server.js'],
  serverDir,
  '\x1b[35m'
);

// Start Client (Vite)
const clientProc = startProcess(
  'CLIENT',
  process.execPath,
  [viteBin],
  clientDir,
  '\x1b[32m'
);

const handleExit = () => {
  console.log('\nShutting down Pixzora dev processes...');
  serverProc.kill('SIGINT');
  clientProc.kill('SIGINT');
  process.exit(0);
};

process.on('SIGINT', handleExit);
process.on('SIGTERM', handleExit);
