import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// find rope line & card eyelet in page coords
const geo = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const r = card.getBoundingClientRect();
  // rope line: find the svg line whose stroke is gradient (first svg)
  const line = document.querySelector('svg.z-0 line') || document.querySelectorAll('line')[0];
  const lr = { x2: +line.getAttribute('x2'), y2: +line.getAttribute('y2') };
  return { card: { l: r.left, t: r.top, w: r.width }, ropeEndPage: null, lr };
});
// screenshot generous area around the eyelet using viewport coords
const clip = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const r = card.getBoundingClientRect();
  return { x: r.left + r.width / 2 - 100, y: r.top - 80, width: 200, height: 190 };
});
await p.screenshot({ path: '/tmp/conn4.png', clip });
console.log(JSON.stringify(geo));
await b.close();
