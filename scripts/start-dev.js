const { execSync } = require('child_process');
const path = require('path');
const concurrently = require('concurrently');
const _open = require('open');
const open = typeof _open === 'function' ? _open : _open.default;

const ROOT = path.resolve(__dirname, '..');
const BACKEND = path.join(ROOT, 'backend');
const FRONTEND = path.join(ROOT, 'frontend');

process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://dev:dev@localhost:5433/userapp?schema=public';
process.env.PORT = '3000';
process.env.FRONTEND_URL = 'http://localhost:5173';
process.env.JWT_SECRET = 'dev-secret-key-do-not-use-in-production';
process.env.JWT_TTL = '1h';
process.env.BCRYPT_COST = '12';
process.env.VITE_API_URL = 'http://localhost:3000/api';

function freePort(port, name) {
  try {
    const pid = execSync(`powershell -Command "(Get-NetTCPConnection -LocalPort ${port} -ErrorAction Stop).OwningProcess"`, {encoding: 'utf8', stdio: 'pipe'}).toString().trim();
    if (pid && !isNaN(Number(pid))) {
      console.log(`   Stopping previous ${name} on port ${port} (PID ${pid})`);
      try { execSync(`taskkill /PID ${pid} /F`, {stdio: 'pipe'}); } catch {}
    }
  } catch {}
}

freePort(3000, 'Backend');
freePort(5173, 'Frontend');

console.log('>> Docker + PostgreSQL');
try { execSync('docker compose up -d', { cwd: ROOT, stdio: 'inherit' }); } catch {}

console.log('\n>> Prisma Generate');
try {
  execSync('npx prisma generate', { cwd: BACKEND, stdio: 'inherit' });
} catch (e) {
  console.log('   Prisma generate failed (Node 22 WebAssembly bug). Checking if client exists...');
  const fs = require('fs');
  const clientPath = path.join(BACKEND, 'node_modules', '.prisma', 'client', 'index.js');
  if (!fs.existsSync(clientPath)) {
    console.error('   Prisma Client NOT found. Run manually: cd backend && npx prisma@6.6.0 generate');
    process.exit(1);
  }
  console.log('   Prisma Client already exists, continuing...');
}

console.log('\n>> Starting servers...');
concurrently([
  { command: 'npm run start:dev', cwd: BACKEND, name: 'BE', prefixColor: 'cyan' },
  { command: 'npm run dev', cwd: FRONTEND, name: 'FE', prefixColor: 'green' },
], {
  prefix: 'name',
});

setTimeout(() => {
  open('http://localhost:5173');
  open('http://localhost:3000/docs');
  console.log('\n-----------------------------------------------');
  console.log('  Frontend : http://localhost:5173');
  console.log('  Backend  : http://localhost:3000');
  console.log('  Swagger  : http://localhost:3000/docs');
  console.log('  pgAdmin  : http://localhost:5050');
  console.log('-----------------------------------------------');
}, 10000);
