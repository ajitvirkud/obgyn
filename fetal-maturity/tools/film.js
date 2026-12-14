const { chromium } = require('playwright');
const fs = require('fs');
const [path, out] = process.argv.slice(2);
const FPS = 20, PER = 3400;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto('file://' + path + '#1');
  await p.evaluate(() => { document.body.classList.add('capture'); return document.fonts.ready; });
  const n = await p.evaluate(() => deck.count);
  let f = 0;
  for (let i = 0; i < n; i++) {
    await p.evaluate(i => { deck.auroraOffset = i * 3400; deck.go(i); }, i);
    for (let t = 0; t < PER; t += 1000 / FPS) {
      await p.evaluate(t => deck.setTime(t), t);
      await p.screenshot({ path: `${out}/f${String(f++).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 88 });
    }
  }
  console.log('frames', f);
  await b.close();
})();
