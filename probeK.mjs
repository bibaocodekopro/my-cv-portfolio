import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// Where is the rope line x in page px? svg x=952 + x2 attr
const xs = await p.evaluate(() => {
  const svg = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-20'));
  const line = svg.querySelector('line[clip-path]');
  const sb = svg.getBoundingClientRect();
  return { svgX: sb.x, x1: +line.getAttribute('x1'), x2: +line.getAttribute('x2'), y1: +line.getAttribute('y1'), y2: +line.getAttribute('y2') };
});
console.log(JSON.stringify(xs));
// slot center x in page px:
const slot = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const slot = card.querySelector('div.relative.w-16');
  const sr = slot.getBoundingClientRect();
  return { slotCenterX: sr.x + sr.width/2, slotCenterY: sr.y + sr.height/2 };
});
console.log(JSON.stringify(slot));
await b.close();
