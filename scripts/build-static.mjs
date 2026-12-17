// Builds the site as static HTML into ./out.
// The /api/enquiry route needs a server, so its file is moved aside for the export and restored afterwards.
// (Only the file is moved — the folder may be locked on Windows while `next dev` is running.)
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync, unlinkSync } from 'node:fs';

const route = 'src/app/api/enquiry/route.ts';
const parked = '.api-parked/route.ts';

// recover from an interrupted run
if (existsSync(parked) && !existsSync(route)) copyFileSync(parked, route);

rmSync('out', { recursive: true, force: true });
mkdirSync('.api-parked', { recursive: true });
copyFileSync(route, parked);
unlinkSync(route);
try {
  execSync('npx next build', { stdio: 'inherit', env: { ...process.env, STATIC_EXPORT: '1' } });
} finally {
  copyFileSync(parked, route);
  rmSync('.api-parked', { recursive: true, force: true });
}
