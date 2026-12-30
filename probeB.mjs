import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 4 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// clip exactly the slot area: slotBox x 1054.6..1118.7, y 268.5..284.7
await p.screenshot({ path: '/tmp/conn9.png', clip: { x: 1040, y: 250, width: 100, height: 60 } });
await b.close();
