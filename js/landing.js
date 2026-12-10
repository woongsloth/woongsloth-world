/* ============================================================
   landing.js
   original 버튼의 글자를 커서 쪽으로 살짝 끌어당깁니다.
   세기와 거리는 아래 두 숫자만 바꾸면 됩니다.
   화면이 넓어지는 동작은 CSS(landing.css)가 담당합니다.
   ============================================================ */
(function () {
  "use strict";

  var MAGNET_RADIUS = 170; // 이 거리(px) 안에서만 반응합니다.
  var MAGNET_PULL = 16;    // 글자가 움직이는 최대 거리(px).

  var label = document.querySelector("[data-magnetic]");
  if (!label) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  var pane = label.closest(".pane-original");
  if (!pane) return;

  var currentX = 0;
  var currentY = 0;
  var targetX = 0;
  var targetY = 0;
  var running = false;

  function frame() {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    label.style.transform = "translate3d(" + currentX.toFixed(2) + "px," + currentY.toFixed(2) + "px,0)";

    if (Math.abs(targetX - currentX) > 0.06 || Math.abs(targetY - currentY) > 0.06) {
      requestAnimationFrame(frame);
    } else {
      running = false;
      if (targetX === 0 && targetY === 0) label.style.transform = "";
    }
  }

  function kick() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  /* 버튼 상자 기준으로 잽니다. 글자 위치(transform)를 기준으로 재면 흔들립니다. */
  var anchor = label.closest(".btn") || label;

  pane.addEventListener("pointermove", function (event) {
    var rect = anchor.getBoundingClientRect();
    var dx = event.clientX - (rect.left + rect.width / 2);
    var dy = event.clientY - (rect.top + rect.height / 2);
    var dist = Math.hypot(dx, dy);

    if (dist > 0.5 && dist < MAGNET_RADIUS) {
      var pull = (1 - dist / MAGNET_RADIUS) * MAGNET_PULL;
      targetX = (dx / dist) * pull;
      targetY = (dy / dist) * pull;
    } else {
      targetX = 0;
      targetY = 0;
    }
    kick();
  });

  pane.addEventListener("pointerleave", function () {
    targetX = 0;
    targetY = 0;
    kick();
  });
})();
