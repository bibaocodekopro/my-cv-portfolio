import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
const r = await p.evaluate(() => {
  // slot-clip line is in the z-20 svg; does it exist and where?
  const slotLine = document.querySelector('line[clip-path]');
  const clipG = document.querySelector('g[transform]')?.parentNode === null ? null : document.querySelector('svg.z-20 g[transform]');
  const clipRect = clipG?.getBoundingClientRect();
  const slotLineBox = slotLine ? { x1: slotLine.getAttribute('x1'), y1: slotLine.getAttribute('y1'), x2: slotLine.getAttribute('x2'), y2: slotLine.getAttribute('y2') } : null;
  // is clipPath applied? check computed
  return { hasSlotLine: !!slotLine, slotLineBox, clipGfound: !!clipG, clipRect: clipRect ? {x: clipRect.x, y: clipRect.y, w: clipRect.width, h: clipRect.height} : null };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
