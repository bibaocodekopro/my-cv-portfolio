import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// find the slot line's actual bbox and the clip g bbox, plus the slot div bbox
const r = await p.evaluate(() => {
  const svgZ20 = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-20'));
  const slotLine = svgZ20.querySelector('line[clip-path]');
  const lb = slotLine.getBoundingClientRect();
  const g = svgZ20.querySelector('g');
  const gb = g.getBoundingClientRect();
  // slot div
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const slot = card.querySelector('div.relative.w-16');
  const sb = slot.getBoundingClientRect();
  return {
    lineBox: { x: +lb.x.toFixed(1), y: +lb.y.toFixed(1), w: +lb.width.toFixed(1), h: +lb.height.toFixed(1) },
    gBox: { x: +gb.x.toFixed(1), y: +gb.y.toFixed(1), w: +gb.width.toFixed(1), h: +gb.height.toFixed(1) },
    slotBox: { x: +sb.x.toFixed(1), y: +sb.y.toFixed(1), w: +sb.width.toFixed(1), h: +sb.height.toFixed(1) },
    lineAttrs: { x1: slotLine.getAttribute('x1'), y1: slotLine.getAttribute('y1'), x2: slotLine.getAttribute('x2'), y2: slotLine.getAttribute('y2') },
  };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
