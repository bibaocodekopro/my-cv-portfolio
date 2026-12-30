import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// measure z-order & positions: rope svg vs card vs slot vs clip
const r = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const cr = card.getBoundingClientRect();
  const slot = card.querySelector('div.relative.w-16');
  const sr = slot.getBoundingClientRect();
  // the rope svg z-0
  const ropeSvg = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-0'));
  const rs = ropeSvg.getBoundingClientRect();
  const line = ropeSvg.querySelector('line');
  const clipSvg = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-20'));
  const cs = clipSvg.getBoundingClientRect();
  return {
    card: { top: cr.top, left: cr.left, h: cr.height },
    slot: { top: sr.top, cy: sr.top + sr.height/2, left: sr.left + sr.width/2, h: sr.height },
    ropeSvgY: rs.top, ropeY2_inSvg: +line.getAttribute('y2'),
    ropeEndPageY: rs.top + +line.getAttribute('y2'),
    clipSvgY: cs.top,
  };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
