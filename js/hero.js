/* A house is drawn as a blueprint as you scroll: line by line, then the colors wash in,
   and a key tag reading "רשום על שמכם" swings onto the drawing. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const lines = [...hero.querySelectorAll("[data-draw] .ln")].map((el) => {
    const len = el.getTotalLength();
    el.style.strokeDasharray = len;
    el.style.strokeDashoffset = len;
    return { el, len };
  });
  const n = lines.length;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  window.HERO = {
    update(p) {
      lines.forEach((o, i) => {
        const t = clamp((p - 0.03 - i * (0.46 / n)) / 0.12);
        o.el.style.strokeDashoffset = (o.len * (1 - t)).toFixed(1);
      });
      hero.style.setProperty("--fill", clamp((p - 0.56) / 0.14).toFixed(3));
      hero.classList.toggle("is-done", p >= 0.72);
    },
  };
  window.HERO.update(0);
})();
