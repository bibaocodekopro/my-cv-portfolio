import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// FINAL visual test: crop a 90x70 area centered on slot center (1087, 276.6) at DPR 4
await p.screenshot({ path: '/tmp/final_conn.png', clip: { x: 1042, y: 241.6, width: 90, height: 70 } });
await b.close();
