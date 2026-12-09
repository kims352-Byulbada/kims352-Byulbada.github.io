// Page change: the Work page's horizon rises in the next page's colour, then the next page continues from it.
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const darkPages = [/\/about\/?$/, /\/projects\/spot\/?$/];
  const isDark = path => darkPages.some(r => r.test(path.replace(/index\.html$/, '')));
  let busy = false;

  function sweep(toDark, done){
    const fromDark = document.body.classList.contains('k');
    const el = document.createElement('div');
    el.className = 'sweep ' + (fromDark ? 'on-k' : 'on-w');
    const orb = document.createElement('div');
    orb.className = 'orb';
    orb.style.background = toDark ? '#000' : '#fff';
    el.appendChild(orb);
    document.body.appendChild(el);
    const H = innerHeight, dur = 850, t0 = performance.now();
    (function frame(now){
      const p = Math.min(1, (now - t0) / dur);
      const ease = p < .5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2) / 2;
      orb.style.transform = `translate(-50%, ${H * (1.08 - ease * 1.36)}px)`;
      orb.style.filter = `blur(${(1 - ease) * 56}px)`;
      if (p < 1) requestAnimationFrame(frame); else done();
    })(t0);
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || busy || reduce.matches || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return;
    const here = location.pathname.replace(/index\.html$/, '');
    const there = u.pathname.replace(/index\.html$/, '');
    if (here === there) return;
    e.preventDefault();
    busy = true;
    sweep(isDark(u.pathname), () => {
      try { sessionStorage.setItem('swept', '1'); } catch (err) {}
      location.href = u.href;
    });
  });

  addEventListener('pageshow', e => {
    if (e.persisted){ busy = false; document.querySelectorAll('.sweep').forEach(n => n.remove()); }
  });
}
