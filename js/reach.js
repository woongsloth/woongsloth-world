/* ============================================================
   reach.js
   original 버튼을 누르면 바로 넘어가지 않고 웅늘보가 손을 내밉니다.
   시간 숫자는 css/reach.css 맨 위의 --reach-* 입니다.
   한 번 더 누르거나 아무 키나 누르면 바로 original.html 로 갑니다.
   ============================================================ */
(function () {
  "use strict";

  var link = document.querySelector(".btn-original");
  var layer = document.querySelector(".reach");
  if (!link || !layer) return;

  var href = link.getAttribute("href");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timers = [];
  var playing = false;

  function ms(name, fallback) {
    var raw = getComputedStyle(document.documentElement).getPropertyValue(name);
    var n = parseFloat(raw);
    return isNaN(n) ? fallback : n;
  }

  function later(fn, delay) {
    timers.push(setTimeout(fn, delay));
  }

  function clear() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function go() {
    clear();
    window.location.href = href;
  }

  function play(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) return;
    if (playing) return;
    event.preventDefault();
    playing = true;

    layer.hidden = false;
    if (reduced) {
      layer.classList.add("is-on", "is-reduced");
      later(go, ms("--reach-reduced", 650));
      return;
    }

    layer.classList.add("is-on");
    var rise = ms("--reach-rise", 720);
    var arm = ms("--reach-arm", 780);
    var hold = ms("--reach-hold", 420);
    var exit = ms("--reach-exit", 520);

    later(function () {
      layer.classList.add("is-smile", "is-reach");
    }, rise);

    later(function () {
      layer.classList.add("is-exit");
    }, rise + arm + hold);

    later(go, rise + arm + hold + exit);
  }

  link.addEventListener("click", play);

  /* 재생 중에 다시 누르거나 키를 누르면 건너뜁니다. */
  layer.addEventListener("click", function () {
    if (playing) go();
  });

  document.addEventListener("keydown", function () {
    if (playing) go();
  });
})();
