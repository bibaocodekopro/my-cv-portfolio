import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
const geo = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img?.closest('div[style*="transform-origin"]');
  const cr = card.getBoundingClientRect();
  const rope = document.querySelectorAll('svg[aria-hidden]');
  return { cardTop: cr.top, cardLeft: cr.left, cardW: cr.width, nSvgs: rope.length, transform: card.style.transform };
});
console.log(JSON.stringify(geo));
// rope geometry from DOM
const rope = await p.evaluate(() => {
  const lines = [...document.querySelectorAll('line')].map(l => ({x1:l.getAttribute('x1'),y1:l.getAttribute('y1'),x2:l.getAttribute('x2'),y2:l.getAttribute('y2')}));
  const g = [...document.querySelectorAll('g[transform]')].map(g => g.getAttribute('transform'));
  return { lines, g };
});
console.log(JSON.stringify(rope, null, 1));
// zoomed screenshot of the connection point area only
await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  card.scrollIntoView({ block: 'center' });
});
await p.waitForTimeout(800);
await p.screenshot({ path: '/tmp/conn_full.png' });
const b2 = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const r = card.getBoundingClientRect();
  return { x: r.left - 120, y: r.top - 90, w: r.width + 240, h: 240 };
});
const page = await b.newPage({ viewport: { width: 700, height: 300 } });
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
await page.screenshot({ path: '/tmp/conn2.png', clip: { x: 420, y: 60, width: 260, height: 230 } });
await b.close();
