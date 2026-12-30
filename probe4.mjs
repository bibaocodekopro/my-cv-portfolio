import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
const geo = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const cr = card.getBoundingClientRect();
  // slot: first child inside card
  const slot = card.querySelector('div.relative.flex.justify-center > div.relative > div');
  const sr = slot ? slot.getBoundingClientRect() : null;
  const ropeLine = document.querySelector('svg.z-0 line') || document.querySelectorAll('line')[0];
  const lr = { x2: +ropeLine.getAttribute('x2'), y2: +ropeLine.getAttribute('y2') };
  return {
    cardTop: cr.top, cardLeft: cr.left,
    slotTop: sr?.top, slotCenterY: sr ? sr.top + sr.height/2 : null, slotLeft: sr?.left, slotW: sr?.width,
    ropeEnd: lr,
  };
});
console.log(JSON.stringify(geo, null, 1));
await b.close();
