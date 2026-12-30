import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 3 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
const geo = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const r = card.getBoundingClientRect();
  return { x: r.left + r.width/2 - 60, y: r.top - 50, width: 120, height: 110 };
});
await p.screenshot({ path: '/tmp/conn6.png', clip: geo });
await b.close();
