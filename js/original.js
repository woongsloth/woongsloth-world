/* ============================================================
   original.js
   왼쪽 메뉴를 누르면 오른쪽 본문이 바뀝니다.
   캐릭터 움직임은 아직 없습니다. 자리는 original.html 의
   .character-slot 이고, 넣는 법은 README 를 보세요.
   ============================================================ */
(function () {
  "use strict";

  var items = document.querySelectorAll("[data-menu]");
  var panels = document.querySelectorAll("[data-panel]");
  if (!items.length || !panels.length) return;

  var names = ["about", "works", "news", "contact"];

  function show(name) {
    if (names.indexOf(name) === -1) name = "about";

    var i;
    for (i = 0; i < items.length; i++) {
      var on = items[i].getAttribute("data-menu") === name;
      items[i].classList.toggle("is-selected", on);
      items[i].setAttribute("aria-current", on ? "true" : "false");
    }
    for (i = 0; i < panels.length; i++) {
      panels[i].hidden = panels[i].getAttribute("data-panel") !== name;
    }
  }

  var n;
  for (n = 0; n < items.length; n++) {
    items[n].addEventListener("click", function (event) {
      var name = event.currentTarget.getAttribute("data-menu");
      show(name);
      if (history.replaceState) history.replaceState(null, "", "#" + name);
    });
  }

  show(location.hash.replace("#", ""));
})();
