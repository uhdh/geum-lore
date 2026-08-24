(function(){
  'use strict';

  /* ---- starfield ---- */
  const sky = document.getElementById('sky');
  const sctx = sky.getContext('2d');
  let stars = [];
  function resizeSky(){
    sky.width = window.innerWidth;
    sky.height = window.innerHeight;
    stars = [];
    const n = Math.floor(sky.width * sky.height / 9000);
    for(let i = 0; i < n; i++){
      stars.push({
        x: Math.random() * sky.width,
        y: Math.random() * sky.height,
        s: Math.random() < 0.85 ? 1 : 2,
        ph: Math.random() * 7,
        sp: 0.4 + Math.random() * 1.4
      });
    }
  }
  window.addEventListener('resize', resizeSky);
  resizeSky();

  let shooting = null;
  let nextShoot = 3 + Math.random() * 5;

  function drawSky(t){
    const yin = document.body.dataset.world === 'yin';
    sctx.clearRect(0, 0, sky.width, sky.height);
    for(const s of stars){
      const a = 0.25 + 0.55 * Math.abs(Math.sin(t * s.sp + s.ph));
      sctx.globalAlpha = yin ? a : a * 0.35;
      sctx.fillStyle = yin ? '#7ae0d0' : '#8a6c34';
      sctx.fillRect(s.x, s.y, s.s, s.s);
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
        const x = shooting.x + p * 260;
        const y = shooting.y + p * 120;
        const a = 1 - p;
        sctx.globalAlpha = a;
        sctx.strokeStyle = yin ? '#cfe8e0' : '#6a5636';
        sctx.lineWidth = 1.5;
        sctx.beginPath();
        sctx.moveTo(x, y);
        sctx.lineTo(x - 26, y - 12);
        sctx.stroke();
        sctx.globalAlpha = 1;
      }
    }
  }

  /* ---- hero scene: moon, clouds, hanok, fireflies ---- */
  const hero = document.getElementById('hero-canvas');
  const hctx = hero.getContext('2d');
  function drawHero(t){
    const w = hero.width, h = hero.height;
    const yin = document.body.dataset.world === 'yin';
    const grad = hctx.createLinearGradient(0, 0, 0, h);
    if(yin){
      grad.addColorStop(0, '#04060e');
      grad.addColorStop(0.7, '#0a1020');
      grad.addColorStop(1, '#02040a');
    } else {
      grad.addColorStop(0, '#2a2418');
      grad.addColorStop(0.7, '#3a3020');
      grad.addColorStop(1, '#241e12');
    }
    hctx.fillStyle = grad;
    hctx.fillRect(0, 0, w, h);
    for(let i = 0; i < 60; i++){
      const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (0.4 + (i % 5) * 0.2) + i * 1.7));
      hctx.globalAlpha = (yin ? tw * 0.8 : tw * 0.3);
      hctx.fillStyle = yin ? (i % 4 ? '#3a4a6a' : '#8a9ab8') : '#8a6c34';
      hctx.fillRect((i * 67 + 13) % w, (i * 43 + 7) % (h * 0.62), 2, 2);
    }
    hctx.globalAlpha = 1;
    const mx = w * 0.74, my = h * 0.3, mr = 52;
    const mg = hctx.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 2.6);
    mg.addColorStop(0, yin ? 'rgba(207,232,224,0.22)' : 'rgba(232,216,160,0.20)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    hctx.fillStyle = mg;
    hctx.fillRect(mx - mr * 3, my - mr * 3, mr * 6, mr * 6);
    hctx.fillStyle = yin ? '#cfe8e0' : '#e8e0c0';
    hctx.beginPath(); hctx.arc(mx, my, mr, 0, 7); hctx.fill();
    hctx.fillStyle = yin ? '#b8d4c8' : '#d0c090';
    hctx.beginPath(); hctx.arc(mx - 14, my - 12, 8, 0, 7); hctx.fill();
    hctx.beginPath(); hctx.arc(mx + 14, my + 10, 6, 0, 7); hctx.fill();
    hctx.beginPath(); hctx.arc(mx - 2, my + 16, 5, 0, 7); hctx.fill();
    hctx.fillStyle = yin ? '#0a1020' : '#2a2418';
    hctx.beginPath(); hctx.arc(mx - mr * 0.5, my - mr * 0.28, mr * 0.88, 0, 7); hctx.fill();
    for(let i = 0; i < 3; i++){
      const cx = ((t * (14 + i * 9) + i * 300) % (w + 300)) - 150;
      const cy = h * 0.2 + i * 34;
      hctx.globalAlpha = 0.14;
      hctx.fillStyle = yin ? '#8a9ab8' : '#6a5636';
      hctx.beginPath();
      hctx.ellipse(cx, cy, 90, 11 + i * 3, 0, 0, 7);
      hctx.fill();
      hctx.globalAlpha = 1;
    }
    const ground = h * 0.74;
    hctx.fillStyle = yin ? '#060a14' : '#1a150c';
    hctx.fillRect(0, ground, w, h - ground);
    hctx.beginPath();
    hctx.moveTo(0, ground);
    for(let x = 0; x <= w; x += 24){
      hctx.lineTo(x, ground + Math.sin(x * 0.02 + 2) * 5);
    }
    hctx.lineTo(w, h); hctx.lineTo(0, h); hctx.fill();
    const hx = w * 0.16, hw = 190, hh = 120;
    hctx.fillStyle = yin ? '#0a0e18' : '#241c10';
    hctx.fillRect(hx, ground - hh, hw, hh);
    hctx.beginPath();
    hctx.moveTo(hx - 18, ground - hh);
    hctx.lineTo(hx + hw / 2, ground - hh - 46);
    hctx.lineTo(hx + hw + 18, ground - hh);
    hctx.fillStyle = yin ? '#04060c' : '#161006';
    hctx.fill();
    const win = 0.45 + 0.4 * Math.sin(t * 1.3);
    hctx.globalAlpha = win;
    hctx.fillStyle = yin ? '#e8d8a0' : '#ffd166';
    hctx.fillRect(hx + 34, ground - hh + 38, 16, 20);
    hctx.fillRect(hx + 120, ground - hh + 38, 16, 20);
    hctx.globalAlpha = 1;
    for(let i = 0; i < 6; i++){
      const fx = w * 0.5 + Math.sin(t * 0.7 + i * 2.2) * 70 + i * 22;
      const fy = ground + 16 + Math.sin(t * 1.1 + i * 1.3) * 16 + i * 5;
      hctx.globalAlpha = (0.3 + 0.35 * Math.abs(Math.sin(t * 3 + i * 2))) * (yin ? 1 : 0.6);
      hctx.fillStyle = yin ? '#7ae0d0' : '#ffd166';
      hctx.fillRect(fx, fy, 2, 2);
    }
    hctx.globalAlpha = 1;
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
