import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// diagnosis: sample rendered pixel colors along the rope x at slot area using an
// offscreen canvas + html2canvas-like approach is overkill; instead take a screenshot
// and read pixel colors directly in node? Playwright can't read pixels; use PIL.
await p.screenshot({ path: '/tmp/pix.png', clip: { x: 1042, y: 241.6, width: 90, height: 70 } });
await b.close();
