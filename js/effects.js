/* ============================================================
   effects.js
   original 배경의 입자와, 커서를 따라오는 빛입니다.
   index.html 오른쪽, 그리고 original.html 에서 씁니다.

   조절은 아래 상수만 보면 됩니다.
   입자를 끄려면 canvas의 data-particles 속성을 지우세요.
   ============================================================ */
(function () {
  "use strict";

  var DUST_MAX = 64;       // 작은 점 개수 상한
  var BOKEH_MAX = 14;      // 큰 빛망울 개수 상한
  var SPEED = 1;           // 1이 기본. 0.5면 느리고 2면 빠릅니다.
  var MAX_DPR = 1.75;      // 화면 배율. 낮추면 더 가볍습니다.
  var GLOW_EASE = 0.14;    // 커서 빛이 따라오는 속도. 1에 가까울수록 즉각적.

  var canvas = document.querySelector("[data-particles]");
  if (!canvas) return;

  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var glow = (canvas.parentElement && canvas.parentElement.querySelector(".cursor-glow")) || null;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  var colors = ["#ff4d94", "#ff1f6d", "#ffb3d0", "#ff7eb3", "#ffffff"];
  var particles = [];
  var w = 0;
  var h = 0;
  var dpr = 1;
  var running = false;
  var mouse = { x: -9999, y: -9999, inside: false };
  var glowPos = { x: 0, y: 0 };
  var glowTarget = { x: 0, y: 0 };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var nextW = Math.max(1, rect.width);
    var nextH = Math.max(1, rect.height);
    if (nextW === w && nextH === h) return;
    w = nextW;
    h = nextH;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn() {
    var area = w * h;
    var dustN = Math.max(28, Math.min(DUST_MAX, Math.round(area / 14000)));
    var bokehN = Math.max(8, Math.min(BOKEH_MAX, Math.round(area / 52000)));
    particles = [];

    for (var i = 0; i < dustN; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: rand(0.5, 2.1),
        vx: rand(-0.00045, 0.00045) * SPEED,
        vy: rand(-0.00032, 0.00022) * SPEED,
        a: rand(0.25, 0.75),
        c: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2
      });
    }

    for (var j = 0; j < bokehN; j++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: rand(7, 18),
        vx: rand(-0.00016, 0.00016) * SPEED,
        vy: rand(-0.00012, 0.00012) * SPEED,
        a: rand(0.05, 0.14),
        c: colors[j % colors.length],
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function step(time) {
    var i, p, dx, dy, dist2;
    for (i = 0; i < particles.length; i++) {
      p = particles[i];
      p.x += p.vx;
      p.y += p.vy + Math.sin(time * 0.001 + p.phase) * 0.00035 * SPEED;

      if (mouse.inside) {
        dx = mouse.x / w - p.x;
        dy = mouse.y / h - p.y;
        dist2 = dx * dx + dy * dy;
        if (dist2 < 0.08) {
          p.x += dx * 0.01;
          p.y += dy * 0.01;
        }
      }

      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
      if (p.y < -0.05) p.y = 1.05;
      if (p.y > 1.05) p.y = -0.05;
    }
  }

  function draw() {
    var i, p;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (i = 0; i < particles.length; i++) {
      p = particles[i];
      ctx.beginPath();
      ctx.fillStyle = hexAlpha(p.c, p.a);
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function hexAlpha(hex, alpha) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255;
    var g = (n >> 8) & 255;
    var b = n & 255;
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function paintGlow() {
    if (!glow || !finePointer) return;
    glowPos.x += (glowTarget.x - glowPos.x) * GLOW_EASE;
    glowPos.y += (glowTarget.y - glowPos.y) * GLOW_EASE;
    glow.style.transform = "translate3d(" + glowPos.x.toFixed(1) + "px," + glowPos.y.toFixed(1) + "px,0)";
  }

  function frame(time) {
    if (!running) return;
    resize();
    if (!reduced) step(time || 0);
    draw();
    paintGlow();
    requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  function onMove(event) {
    var rect = canvas.getBoundingClientRect();
    var x = event.clientX - rect.left;
    var y = event.clientY - rect.top;
    mouse.x = x;
    mouse.y = y;
    mouse.inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
    glowTarget.x = x;
    glowTarget.y = y;
    if (glow) glow.style.opacity = mouse.inside && finePointer ? "1" : "0";
  }

  function onLeave() {
    mouse.inside = false;
    if (glow) glow.style.opacity = "0";
  }

  function boot() {
    resize();
    if (w < 10 || h < 10) {
      requestAnimationFrame(boot);
      return;
    }
    spawn();
    draw();
    if (!reduced) start();
  }

  boot();

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  if (typeof ResizeObserver !== "undefined") {
    var parent = canvas.parentElement || canvas;
    new ResizeObserver(function () {
      resize();
      if (reduced) draw();
    }).observe(parent);
  } else {
    window.addEventListener("resize", resize);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
    } else if (!reduced) {
      start();
    }
  });
})();
