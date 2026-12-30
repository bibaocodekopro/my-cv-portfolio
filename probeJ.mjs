import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// read pixels via screenshot & JS: use canvas trick — take screenshot, then in-page
// create an Image from dataURL? simpler: sample colors from /tmp/pix.png in python (done).
// Now: sample a WIDER strip to find the rope x at slot rows (y 268..284):
await p.screenshot({ path: '/tmp/pix2.png', clip: { x: 1042, y: 241.6, width: 90, height: 70 } });
await b.close();
