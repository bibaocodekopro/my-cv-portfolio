import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// read exact pixel colors along the rope path inside slot: x=1086.8, y from 268 to 285
const colors = await p.evaluate(() => {
  return new Promise((resolve) => {
    // draw the page into a canvas? Not possible; use elementFromPoint instead
    const pts = [];
    for (let y = 262; y <= 292; y += 3) {
      const el = document.elementFromPoint(1086.8, y);
      pts.push({ y, tag: el?.tagName, cls: (el?.className?.baseVal || el?.className || '').toString().slice(0, 50) });
    }
    resolve(pts);
  });
});
console.log(JSON.stringify(colors, null, 1));
// check if slotRope line is actually visible: computed opacity/display + clip
const info = await p.evaluate(() => {
  const svg = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-20'));
  const line = svg.querySelector('line[clip-path]');
  const cs = getComputedStyle(line);
  const clip = document.getElementById('slot-clip');
  const crect = clip ? clip.getBoundingClientRect() : null;
  return {
    opacity: cs.opacity, display: cs.display, strokeW: cs.strokeWidth,
    clipXform: clip ? getComputedStyle(clip.parentElement).transform : null,
    clipRectPage: crect ? { x: crect.x, y: crect.y, w: crect.width, h: crect.height } : null,
  };
});
console.log(JSON.stringify(info, null, 1));
await b.close();
