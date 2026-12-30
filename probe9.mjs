import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 4 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// slot-clip g is at page y≈270, x≈947; capture 120x90 around it
await p.screenshot({ path: '/tmp/conn8.png', clip: { x: 920, y: 235, width: 130, height: 90 } });
await b.close();
