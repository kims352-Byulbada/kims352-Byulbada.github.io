// Horizon transition: a blurred arc rises from below and sharpens into the next section's colour.
{
  const trs = [...document.querySelectorAll('.tr')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;
  function update(){
    ticking = false;
    if (reduce.matches) return;
    const H = innerHeight;
    for (const t of trs){
      const r = t.getBoundingClientRect();
      if (r.bottom < -H || r.top > H) continue;
      const span = t.offsetHeight - H;
      const p = Math.min(1, Math.max(0, -r.top / span));
      const s = parseFloat(t.dataset.start || '1.08');
      const ease = 1 - Math.pow(1 - p, 2);
      const y = H * (s - ease * (s + 0.28));
      const orb = t.querySelector('.orb');
      orb.style.transform = `translate(-50%, ${y}px)`;
      orb.style.filter = `blur(${(1 - ease) * 56}px)`;
      t.style.setProperty('--p', p.toFixed(3));
    }
  }
  function req(){ if (!ticking){ ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', req, {passive:true});
  addEventListener('resize', req);
  update();
}
