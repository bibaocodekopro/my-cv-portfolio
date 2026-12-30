import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
const geo = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const cr = card.getBoundingClientRect();
  // the rope svg is the one containing a line with gradient stroke; find svgs in hero right column
  const svgs = [...document.querySelectorAll('svg')].filter(s => s.querySelector('line'));
  return svgs.map(s => {
    const r = s.getBoundingClientRect();
    const l = s.querySelector('line');
    return { x: r.x, y: r.y, w: r.width, h: r.height,
      x2: +l.getAttribute('x2'), y2: +l.getAttribute('y2'),
      class: s.getAttribute('class')?.slice(0, 60) };
  });
});
console.log(JSON.stringify(geo, null, 1));
await b.close();
