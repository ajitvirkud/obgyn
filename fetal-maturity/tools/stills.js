const { chromium } = require('playwright');
const path = process.argv[2], out = process.argv[3], only = process.argv[4];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto('file://' + path + '#1');
  await p.evaluate(() => document.body.classList.add('capture'));
  await p.evaluate(() => document.fonts.ready);
  const n = await p.evaluate(() => deck.count);
  for (let i = 0; i < n; i++) {
    if (only && !only.split(',').includes(String(i+1))) continue;
    await p.evaluate(i => { deck.go(i); deck.setTime(6000); }, i);
    await p.waitForTimeout(80);
    await p.screenshot({ path: `${out}/slide-${String(i+1).padStart(2,'0')}.png` });
  }
  console.log('errors', errs);
  await b.close();
})();
