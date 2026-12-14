/* Antenatal Estimation of Fetal Maturity — deck controller
   Keys: → / Space / PageDown next · ← / PageUp previous · Home / End · N speaker notes · F fullscreen
   URL: #5 opens slide 5. */
(() => {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const bar = document.getElementById('bar');
  const pageno = document.getElementById('pageno');
  const notesPanel = document.getElementById('notes-panel');
  let cur = -1;
  let enteredAt = 0;
  let clockOverride = null; // set by window.deck.setTime() when filming

  /* fit the 1920×1080 stage to the window */
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${s}) translate(-50%, -50%)`;
  }
  addEventListener('resize', fit);
  fit();

  /* skin-cell field: 60 cells, 33 of them turn orange in sequence */
  const cellsBox = document.getElementById('cells');
  const cells = [];
  if (cellsBox) {
    for (let k = 0; k < 60; k++) cells.push(cellsBox.appendChild(document.createElement('i')));
    let seed = 7;
    const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const order = cells.map((c, k) => [rand(), k]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
    cells.forEach((c, k) => (c.dataset.rank = order.indexOf(k)));
  }

  const ease = t => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
  const fmt = (v, dec) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');

  /* time-driven pieces that CSS can't do: counters and the orange-cell sweep */
  function render(t) {
    const slide = slides[cur];
    if (!slide) return;
    slide.querySelectorAll('.count').forEach(el => {
      const to = +el.dataset.to, from = +(el.dataset.from || 0), dec = +(el.dataset.dec || 0);
      const p = ease((t - 700) / 1800);
      if (el.dataset.from) {
        // a range: count the low end up, then reveal the high end
        el.textContent = p < 1 ? fmt(from * p, 0) : `${from}–${to}`;
      } else {
        el.textContent = fmt(to * p, dec);
      }
    });
    if (slide.contains(cellsBox)) {
      const n = Math.floor(ease((t - 1000) / 2600) * 33);
      cells.forEach(c => c.classList.toggle('o', +c.dataset.rank < n));
    }
  }
  function loop() {
    if (clockOverride === null) render(performance.now() - enteredAt);
    requestAnimationFrame(loop);
  }

  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === cur) return;
    if (slides[cur]) slides[cur].classList.remove('on');
    cur = n;
    void slides[cur].offsetWidth; // restart entrance animations
    slides[cur].classList.add('on');
    enteredAt = performance.now();
    bar.style.width = `${((cur + 1) / slides.length) * 100}%`;
    pageno.textContent = `${cur + 1} / ${slides.length}`;
    if (location.hash !== `#${cur + 1}`) history.replaceState(null, '', `#${cur + 1}`);
    showNotes();
    render(0);
  }

  function showNotes() {
    if (notesPanel.hidden) return;
    const n = slides[cur].querySelector('.notes');
    notesPanel.innerHTML = `<b>${cur + 1}. ${slides[cur].dataset.title || ''}</b>${n ? n.innerHTML : ''}`;
  }

  addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'n' || e.key === 'N') { notesPanel.hidden = !notesPanel.hidden; showNotes(); }
    else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  });
  addEventListener('click', e => { if (!e.target.closest('#notes-panel')) go(cur + (e.clientX < innerWidth / 3 ? -1 : 1)); });
  let tx = null;
  addEventListener('touchstart', e => (tx = e.touches[0].clientX), { passive: true });
  addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); tx = null; });
  addEventListener('hashchange', () => go((parseInt(location.hash.slice(1), 10) || 1) - 1));

  /* hooks for rendering stills and video with a stepped clock */
  window.deck = {
    count: slides.length,
    go,
    setTime(ms) {
      clockOverride = ms;
      document.getAnimations().forEach(a => { a.pause(); a.currentTime = a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.aurora') ? ms + (window.deck.auroraOffset || 0) : ms; });
      render(ms);
    },
    auroraOffset: 0,
  };

  go((parseInt(location.hash.slice(1), 10) || 1) - 1);
  requestAnimationFrame(loop);
})();
