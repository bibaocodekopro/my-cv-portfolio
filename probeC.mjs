import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// read the ACTUAL rendered clipPath rect coordinates + the slot line's clip result
const r = await p.evaluate(() => {
  const svg = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-20'));
  const clipRect = svg.querySelector('clipPath rect');
  const cr = clipRect.getBoundingClientRect();
  const line = svg.querySelector('line[clip-path]');
  const lb = line.getBoundingClientRect();
  const slotLineStroke = getComputedStyle(line).stroke;
  return {
    clipRectBox: { x: cr.x, y: cr.y, w: cr.width, h: cr.height },
    clipRectAttrs: { x: clipRect.getAttribute('x'), y: clipRect.getAttribute('y'), w: clipRect.getAttribute('width'), h: clipRect.getAttribute('height') },
    lineBox: { x: lb.x, y: lb.y, w: lb.width, h: lb.height, stroke: slotLineStroke },
    svgBox: (() => { const b = svg.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; })(),
  };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
