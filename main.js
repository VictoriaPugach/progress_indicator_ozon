(function () {
  var input = document.querySelector(".input-pill");
  var ring = document.querySelector(".ring__value");
  if (!input || !ring) return;

  var r = 42;
  var c = 2 * Math.PI * r;
  ring.style.strokeDasharray = String(c);

  function clamp(n, a, b) {
    return Math.min(b, Math.max(a, n));
  }

  function update() {
    var v = clamp(Number(input.value), 0, 100);
    if (Number.isNaN(v)) v = 0;
    input.value = String(v);
    ring.style.strokeDashoffset = String(c * (1 - v / 100));
  }

  input.addEventListener("input", update);
  input.addEventListener("change", update);
  update();
})();
