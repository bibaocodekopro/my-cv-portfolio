import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// wait for a swing moment then take hero-wide shot for context judgment
await p.mouse.move(1087, 500);
for (let i=0;i<12;i++){ await p.mouse.move(1087 - 90 + i*16, 430); await p.waitForTimeout(60); }
await p.waitForTimeout(350);
await p.screenshot({ path: '/tmp/hero_final.png' });
// and a big crop of the card
const c = await p.evaluate(() => {
  const img = document.querySelector('img[alt="Nguyễn Hà Quốc Bảo"]');
  const card = img.closest('div[style*="transform-origin"]');
  const r = card.getBoundingClientRect();
  return { x: r.left - 40, y: r.top - 150, width: r.width + 80, height: r.height + 220 };
});
await p.screenshot({ path: '/tmp/card_final.png', clip: c });
await b.close();
