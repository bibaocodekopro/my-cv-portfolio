import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// does the z-20 svg even paint? replace rope line with a THICK RED line temporarily and
// screenshot to verify paint order & clip position
await p.evaluate(() => {
  const svg = [...document.querySelectorAll('svg')].find(s => s.className.baseVal?.includes('z-20'));
  const line = svg.querySelector('line[clip-path]');
  line.setAttribute('stroke', 'red');
  line.setAttribute('stroke-width', '6');
  // also check where the clipPath rect actually renders: set fill red on it? clipPath children don't render.
});
await p.waitForTimeout(300);
await p.screenshot({ path: '/tmp/conn12.png', clip: { x: 1042, y: 241.6, width: 90, height: 70 } });
await b.close();
