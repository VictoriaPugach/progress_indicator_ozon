(function () {
  var block = document.getElementById("progress-block");
  var ring = block && block.querySelector(".ring__value");
  var input = document.getElementById("ctrl-value");
  var anim = document.getElementById("ctrl-animate");
  var hide = document.getElementById("ctrl-hide");
  if (!block || !ring || !input || !anim || !hide) return;

  var r = 42;
  var c = 2 * Math.PI * r;
  ring.style.strokeDasharray = String(c);

  function clamp(n, a, b) {
    return Math.min(b, Math.max(a, n));
  }

  function applyValue() {
    var v = clamp(Number(input.value), 0, 100);
    if (Number.isNaN(v)) v = 0;
    input.value = String(v);
    ring.style.strokeDashoffset = String(c * (1 - v / 100));
  }

  function applyAnimated() {
    block.classList.toggle("progress-block--animated", anim.checked);
  }

  function applyHidden() {
    block.classList.toggle("progress-block--hidden", hide.checked);
  }

  function getState() {
    return {
      value: clamp(Number(input.value), 0, 100),
      animated: anim.checked,
      hidden: hide.checked
    };
  }

  function setValue(v) {
    input.value = String(clamp(Number(v), 0, 100));
    applyValue();
  }

  function setAnimated(on) {
    anim.checked = !!on;
    applyAnimated();
  }

  function setHidden(on) {
    hide.checked = !!on;
    applyHidden();
  }

  input.addEventListener("input", applyValue);
  input.addEventListener("change", applyValue);
  anim.addEventListener("change", applyAnimated);
  hide.addEventListener("change", applyHidden);

  applyValue();
  applyAnimated();
  applyHidden();

  window.ProgressBlock = {
    setValue: setValue,
    setAnimated: setAnimated,
    setHidden: setHidden,
    getState: getState
  };
})();
