/* YOĞUN BULUTLAR: bulutların dört çizilmiş hâli arasında çok yavaş gidip gelir; kabarıp sönüyormuş gibi görünür.
   SURE: bir hâlden ötekine geçiş (saniye). Büyüdükçe yavaşlar. */
const BULUT = { SURE: 3 };

function bulutlariCanlandir(resim) {
  sonra.then(() => { const hal = [resim, ...[2, 3, 4].map(n => { const r = new Image(); r.src = `bulut-${n}.webp?3`; return r; })];
  Promise.all(hal.map(r => r.decode().then(() => createImageBitmap(r, { resizeWidth: 1200, resizeHeight: 390, resizeQuality: "high" })))).then(hal => { /* hazır resimler: her çizimde yeniden açılmaz */
    const tuval = document.createElement("canvas"), c = tuval.getContext("2d"); tuval.width = 1200; tuval.height = 390;
    let t = 0, son = 0, gorunur = true;
    const ciz = () => {
      const a = Math.floor(t / BULUT.SURE) % 4, f = t / BULUT.SURE % 1;
      /* iki hâlin tam ortalaması: "lighter" ile toplanınca saydamlık bozulmaz */
      c.globalCompositeOperation = "copy"; c.globalAlpha = 1 - f; c.drawImage(hal[a], 0, 0, 1200, 390); c.globalCompositeOperation = "lighter"; c.globalAlpha = f; c.drawImage(hal[(a + 1) % 4], 0, 0, 1200, 390);
    };
    ciz(); resim.replaceWith(tuval);
    new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; }).observe(tuval);
    setInterval(() => { const an = performance.now(), g = Math.min(.5, (an - son) / 1000); son = an; if (gorunur && !document.hidden) { t += g; ciz(); } }, 200);
  }).catch(() => {}); });
}
