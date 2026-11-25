// Bun Bun's companion box: four lines tied to page position.
(function () {
  var box = document.getElementById("bunny");
  var line = document.getElementById("bunny-line");
  var close = document.getElementById("bunny-close");
  var cast = document.getElementById("patients");
  var screenshots = document.querySelector(".screenshots");
  var footer = document.querySelector(".footer");
  if (!box || !line || !cast || !screenshots || !footer) return;

  var LINES = [
    "Oh, you're here. Good. Help me get her out of this place.",
    "That's everyone who's still here. Don't get attached.",
    "Go on, have a look. She can't get into trouble in a screenshot.",
    "You've seen enough. Close the tab. They won't notice."
  ];

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var typing = null;
  var shown = -1;

  document.body.classList.add("bunny-on");

  function type(text) {
    if (typing) window.clearInterval(typing);
    if (reduce) {
      line.textContent = text;
      return;
    }
    var i = 0;
    line.textContent = "";
    typing = window.setInterval(function () {
      i += 1;
      line.textContent = text.slice(0, i);
      if (i >= text.length) {
        window.clearInterval(typing);
        typing = null;
      }
    }, 26);
  }

  function pick() {
    var vh = window.innerHeight;
    var index = 0;
    if (cast.getBoundingClientRect().top < vh * 0.55) index = 1;
    if (screenshots.getBoundingClientRect().top < vh * 0.55) index = 2;
    if (footer.getBoundingClientRect().top < vh * 0.9) index = 3;
    if (index === shown) return;
    shown = index;
    type(LINES[index]);
  }

  var last = 0;
  function onScroll() {
    var now = Date.now();
    if (now - last < 120) return;
    last = now;
    pick();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  // Late image layout and anchor jumps can both land after first paint.
  window.addEventListener("load", pick);
  pick();

  close.addEventListener("click", function () {
    if (typing) window.clearInterval(typing);
    box.hidden = true;
    document.body.classList.remove("bunny-on");
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  });
})();
