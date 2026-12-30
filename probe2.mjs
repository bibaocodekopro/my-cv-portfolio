import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// locate the card, then clip tightly around the connection point
const clip = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const r = card.getBoundingClientRect();
  // connection point ~ card top-center (the eyelet)
  return { x: r.left + r.width/2 - 90, y: r.top - 70, width: 180, height: 160 };
});
await p.screenshot({ path: '/tmp/conn3.png', clip });
await b.close();
