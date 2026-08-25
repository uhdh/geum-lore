(function(){
  'use strict';

  /* ---- starfield (Sea of Stars tone: pale blue-white on deep indigo) ---- */
  const sky = document.getElementById('sky');
  const sctx = sky.getContext('2d');
  let stars = [];
  function resizeSky(){
    sky.width = window.innerWidth;
    sky.height = window.innerHeight;
    stars = [];
    const n = Math.floor(sky.width * sky.height / 8000);
    for(let i = 0; i < n; i++){
      stars.push({
        x: Math.random() * sky.width,
        y: Math.random() * sky.height,
        s: Math.random() < 0.8 ? 1 : 2,
        ph: Math.random() * 7,
        sp: 0.4 + Math.random() * 1.4,
        big: Math.random() < 0.12
      });
    }
  }
  window.addEventListener('resize', resizeSky);
  resizeSky();

  let shooting = null;
  let nextShoot = 3 + Math.random() * 5;

  function drawSky(t){
    sctx.clearRect(0, 0, sky.width, sky.height);
    for(const s of stars){
      const a = 0.3 + 0.6 * Math.abs(Math.sin(t * s.sp + s.ph));
      sctx.globalAlpha = a;
      sctx.fillStyle = s.big ? '#cfe8ff' : '#8fa3d4';
      if(s.big){
        sctx.fillRect(s.x - 1, s.y, 3, 1);
        sctx.fillRect(s.x, s.y - 1, 1, 3);
      } else {
        sctx.fillRect(s.x, s.y, s.s, s.s);
      }
    }
    sctx.globalAlpha = 1;
    if(!shooting && t > nextShoot){
      shooting = { x: Math.random() * sky.width * 0.7, y: Math.random() * sky.height * 0.3, t: 0 };
      nextShoot = t + 4 + Math.random() * 7;
    }
    if(shooting){
      shooting.t += 0.016;
      const p = shooting.t / 0.9;
      if(p >= 1){ shooting = null; }
      else {
        const x = shooting.x + p * 280;
        const y = shooting.y + p * 130;
        sctx.globalAlpha = 1 - p;
        const g = sctx.createLinearGradient(x - 40, y - 18, x, y);
        g.addColorStop(0, 'rgba(207,232,255,0)');
        g.addColorStop(1, 'rgba(207,232,255,0.9)');
        sctx.strokeStyle = g;
        sctx.lineWidth = 2;
        sctx.beginPath();
        sctx.moveTo(x - 40, y - 18);
        sctx.lineTo(x, y);
        sctx.stroke();
        sctx.globalAlpha = 1;
      }
    }
  }

  /* ---- hero scene: SoS tone moon over indigo sea of stars ---- */
  const hero = document.getElementById('hero-canvas');
  const hctx = hero.getContext('2d');
  function drawHero(t){
    const w = hero.width, h = hero.height;
    const grad = hctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0d1226');
    grad.addColorStop(0.45, '#1a2450');
    grad.addColorStop(0.75, '#101838');
    grad.addColorStop(1, '#070b18');
    hctx.fillStyle = grad;
    hctx.fillRect(0, 0, w, h);
    for(let i = 0; i < 90; i++){
      const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.4 + (i % 6) * 0.18) + i * 1.7));
      hctx.globalAlpha = tw;
      hctx.fillStyle = i % 5 === 0 ? '#cfe8ff' : '#8fa3d4';
      const sz = i % 7 === 0 ? 2 : 1;
      hctx.fillRect((i * 61 + 17) % w, (i * 41 + 9) % (h * 0.6), sz, sz);
    }
    hctx.globalAlpha = 1;
    const mx = w * 0.74, my = h * 0.3, mr = 54;
    for(let k = 4; k >= 1; k--){
      const gc = hctx.createRadialGradient(mx, my, mr * 0.6, mx, my, mr + k * 26);
      gc.addColorStop(0, 'rgba(143,163,212,' + (0.05 * k) + ')');
      gc.addColorStop(1, 'rgba(143,163,212,0)');
      hctx.fillStyle = gc;
      hctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
    }
    hctx.fillStyle = '#e9e4d4';
    hctx.beginPath(); hctx.arc(mx, my, mr, 0, 7); hctx.fill();
    hctx.fillStyle = '#c8d4e8';
    hctx.beginPath(); hctx.arc(mx - 15, my - 13, 9, 0, 7); hctx.fill();
    hctx.beginPath(); hctx.arc(mx + 15, my + 11, 7, 0, 7); hctx.fill();
    hctx.beginPath(); hctx.arc(mx - 3, my + 17, 5, 0, 7); hctx.fill();
    hctx.fillStyle = '#1a2450';
    hctx.beginPath(); hctx.arc(mx - mr * 0.52, my - mr * 0.3, mr * 0.9, 0, 7); hctx.fill();
    for(let i = 0; i < 3; i++){
      const cx = ((t * (12 + i * 8) + i * 320) % (w + 320)) - 160;
      const cy = h * 0.18 + i * 32;
      hctx.globalAlpha = 0.13;
      hctx.fillStyle = '#8fa3d4';
      hctx.beginPath();
      hctx.ellipse(cx, cy, 100, 10 + i * 3, 0, 0, 7);
      hctx.fill();
      hctx.globalAlpha = 1;
    }
    const ground = h * 0.74;
    hctx.fillStyle = '#0a0f20';
    hctx.fillRect(0, ground, w, h - ground);
    hctx.beginPath();
    hctx.moveTo(0, ground);
    for(let x = 0; x <= w; x += 24){
      hctx.lineTo(x, ground + Math.sin(x * 0.02 + 2) * 5);
    }
    hctx.lineTo(w, h); hctx.lineTo(0, h); hctx.fill();
    const hx = w * 0.16, hw = 190, hh = 120;
    hctx.fillStyle = '#0c1228';
    hctx.fillRect(hx, ground - hh, hw, hh);
    hctx.beginPath();
    hctx.moveTo(hx - 18, ground - hh);
    hctx.lineTo(hx + hw / 2, ground - hh - 46);
    hctx.lineTo(hx + hw + 18, ground - hh);
    hctx.fillStyle = '#080c1c';
    hctx.fill();
    hctx.strokeStyle = '#3a4a7a';
    hctx.lineWidth = 2;
    hctx.strokeRect(hx, ground - hh, hw, hh);
    const win = 0.45 + 0.4 * Math.sin(t * 1.3);
    hctx.globalAlpha = win;
    hctx.fillStyle = '#e8c860';
    hctx.fillRect(hx + 34, ground - hh + 38, 16, 20);
    hctx.fillRect(hx + 120, ground - hh + 38, 16, 20);
    hctx.globalAlpha = 1;
    for(let i = 0; i < 6; i++){
      const fx = w * 0.5 + Math.sin(t * 0.7 + i * 2.2) * 70 + i * 22;
      const fy = ground + 16 + Math.sin(t * 1.1 + i * 1.3) * 16 + i * 5;
      hctx.globalAlpha = 0.3 + 0.35 * Math.abs(Math.sin(t * 3 + i * 2));
      hctx.fillStyle = '#6ee7dd';
      hctx.fillRect(fx, fy, 2, 2);
    }
    hctx.globalAlpha = 1;
    const vg = hctx.createRadialGradient(w/2, h/2, h * 0.3, w/2, h/2, w * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(2,4,10,0.55)');
    hctx.fillStyle = vg;
    hctx.fillRect(0, 0, w, h);
  }

  function frame(){
    const t = performance.now() / 1000;
    drawSky(t);
    drawHero(t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---- world toggle ---- */
  const toggle = document.getElementById('world-toggle');
  const ttext = toggle.querySelector('.toggle-text');
  toggle.addEventListener('click', function(){
    const next = document.body.dataset.world === 'yin' ? 'yang' : 'yin';
    document.body.dataset.world = next;
    ttext.textContent = next === 'yin' ? '저승 — 이승으로' : '이승 — 저승으로';
  });

  /* ---- scroll reveal ---- */
  const io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('on');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
})();
