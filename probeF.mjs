import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// Screenshot ONLY the z-20 svg element itself with its background removed:
// temporarily hide the card to see if the clipped rope line renders at all
await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  card.style.visibility = 'hidden';
});
await p.waitForTimeout(200);
const r = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const cr = card.getBoundingClientRect();
  return { x: cr.left + 40, y: cr.top - 60, width: 200, height: 140 };
});
await p.screenshot({ path: '/tmp/conn11.png', clip: r });
await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  card.style.visibility = '';
});
await b.close();
