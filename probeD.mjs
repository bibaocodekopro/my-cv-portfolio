import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// Screenshot in two layers: hide nothing, just crop around slot center 1087, 277 (computed earlier)
// slot center page: slotBox x 1054.6..1118.7 cy 276.6; line x=1086.8 page.
// The clip rect (svg coords) x=109..161, y=119.6..135.6 -> page x=1061..1113, y=271.6..287.6. That's the slot area.
// line page x=1086.8 (inside), y from 156..281.6. So after clip, visible part = y 271.6..281.6 (10px tall). It SHOULD be visible.
// Take a huge 8x shot with deviceScaleFactor already 4; capture exactly that.
await p.screenshot({ path: '/tmp/conn10.png', clip: { x: 1055, y: 262, width: 64, height: 34 } });
await b.close();
