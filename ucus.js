/* UÇAN DİNOZORLAR
   SIRA: gökyüzünde görünecek dinozorlar (ptero-N.webp ve wing-N.webp). Her ziyarette sıradaki karşılar.
   EN_AZ: dinozor değişmeden önce en az kaç saniye geçsin. Değişim yalnızca denize inip geri çıkınca olur, ekranda değil. */
const SIRA = [10, 2, 8, 1, 12, 7, 6, 4, 11, 5, 3, 9];
const EN_AZ = 45;

/* yay: kaydırmaya ne kadar çabuk uyduğu, cirp: kanat gücü, hiz: kanat temposu, egim: iniş çıkışta burnunu ne kadar eğdiği (derece) */
/* ilk duruş, asıl rotaya göre kayma (ekranın oranı olarak [sağa, aşağı]); eksi sayı yukarıdır. Sayfa kaydırılınca rotaya süzülür */
const BASLANGIC = { genis: [.01, -.41], dar: [-.18, -.135], SURE: .24 };
const S = { yay: 4.4, cirp: .24, hiz: .4, egim: 15 };

/* Dinozor hep yandan uçar: sola bakar, sağa giderken aynalanır. Kendi ekseninde dönmez, yalnızca burnunu biraz eğer */
function Ucus(W, H, boy) {
  const kis = (v, a, b) => Math.min(b, Math.max(a, v)), yum = (dt, sn) => 1 - Math.exp(-dt / sn), TUR = Math.PI * 2;
  const s = { x: 0, y: 0, hiz: 0, guc: 0, faz: 0, tuck: 0, egim: 0, ayna: 1, acL: 0, acR: 0, q: 0, buyu: 1 };
  let bak = 1, bekle = 0, zaman = 0, donus = 1, yon = 1, geri = 0, fren = 0, eski = 0;
  /* yolun sonu: toprağa dalış (0-1). Burnunu iyice diker, kanatlarını toplar */
  const dalis = q => { const v = kis((q - .76) / .16, 0, 1); return v * v * (3 - 2 * v); };
  /* yol: ekranı sağdan sola, soldan sağa sakin geçişler; uçlarda yavaşlar */
  const yol = q => {
    const dar = W < H, f = dar ? 3.7 + Math.min(1, q / .83) * 8.87 : 3.3 + Math.min(1, q / .83) * 6.12;
    const e = dalis(q), z = kis(1 - q / BASLANGIC.SURE, 0, 1), k = dar ? z * z : z * z * (3 - 2 * z), [bx, by] = dar ? BASLANGIC.dar : BASLANGIC.genis;
    return [W * (.5 + k * bx + (dar ? .24 : .35) * Math.cos(f)), H * (k * by + ((dar ? .43 : .50) + .10 * Math.sin(f - 1.1) + .03 * Math.sin(2.3 * f)) * (1 - e) + .58 * e)];
  };
  const L = () => W * (W < H ? 1.3 : 1.6);
  s.basla = T => { s.q = T; s.hiz = 0; s.ayna = donus = yol(Math.min(T, .99) + .005)[0] < yol(Math.min(T, .99))[0] ? 1 : -1; };
  s.boyut = (a, b, c) => { W = a; H = b; boy = c; };
  /* T: sayfanın neresindeyiz (0-1). Dinozor yalnızca T değişince yol alır */
  s.adim = (dt, T) => {
    zaman += dt; const l = L();
    s.hiz += (S.yay * S.yay * (T - s.q) * l - 2 * S.yay * s.hiz) * dt; s.hiz = kis(s.hiz, -l * .8, l * .8);
    const dq = s.hiz * dt / l; s.q = kis(s.q + dq, 0, 1);
    /* küçük geri kaydırmalarda dönmez, gerçekten geri gidiyorsa döner */
    geri = dq * yon < 0 ? geri + Math.abs(dq) * l : 0; if (geri > boy * .16) { yon = -yon; geri = 0; }
    const ileri = kis(s.q + s.hiz * .16 / l, 0, 1), e = .004, a = yol(ileri - e), b = yol(ileri + e), vx = (b[0] - a[0]) * yon, vy = (b[1] - a[1]) * yon;
    if (Math.abs(s.hiz) > boy * .05 && Math.abs(vx) > W * .0008) donus = vx < 0 ? 1 : -1;
    const once = s.ayna; s.ayna += kis(donus - s.ayna, -dt / .19, dt / .19);
    /* inerken aşağı, çıkarken yukarı bakar. Geçiş aynalama anında olur: ekrana incecik durduğu an bakışı da yukarı-aşağı aynalanır (DUZ: duruşun ufuktan aşağı açısı) */
    const DUZ = 22; bekle = bak !== yon ? bekle + dt : 0;
    if (bak !== yon && once * s.ayna <= 0) { bak = yon; s.egim = -2 * DUZ - s.egim; } else if (bekle > .5) bak = yon;
    const h = Math.abs(s.hiz), guc = kis(h / (boy * 2), 0, 1); fren += (kis((eski - h) / dt / (boy * 7), 0, 1) - fren) * yum(dt, .2); eski = h;
    s.guc += (guc - s.guc) * yum(dt, guc > s.guc ? .15 : .6);
    const dal = yon > 0 ? s.guc : 0; s.tuck += (Math.max(dal, bak > 0 ? .85 * dalis(s.q) : 0) - s.tuck) * yum(dt, .25);
    const dik = kis(vy * bak / (Math.abs(vx) + W * .004), 0, 1) * s.guc * S.egim, egim = bak > 0 ? kis(dik + dal * 24 - fren * 3, -4, 36) * (1 - dalis(s.q)) + 52 * dalis(s.q) : -2 * DUZ - kis(dik + s.guc * 14, 0, 22) - 24 * dalis(s.q); s.egim += (egim - s.egim) * yum(dt, .28);
    s.faz += TUR * (.38 + S.hiz * s.guc * (1 - .6 * s.tuck) + .15 * fren) * dt;
    const g = (.13 + (S.cirp - .13) * s.guc + .08 * fren) * (1 - .75 * s.tuck), kanat = .10 + g * Math.sin(s.faz + .5 * Math.sin(s.faz));
    s.acL = kanat - .10; s.acR = kanat + .42; /* sağ kanat uzakta: biraz kısa görünür */
    const [x, y] = yol(s.q); s.x = x; s.y = y - g * boy * .07 * Math.sin(s.faz - .9) + Math.sin(zaman * 1.7) * boy * .015 * (1 - s.guc);
  };
  s.basla(0); s.adim(.001, 0); return s;
}

/* Kanat resmini ince dilimlere bölüp eklemli gibi büker. f: 0 açık, 1 dalış için katlanmış.
   ONKENAR: her kanat biçiminin ön kenarı, gövdeden uca; BICIM: 1'den 12'ye hangi dinozorda hangisi var */
const ONKENAR = { k: [136, 124, 111, 99, 86, 72, 58, 44, 33, 24, 18, 16, 23, 37, 56, 81, 111, 150, 195, 244, 291],
  g: [121, 105, 89, 74, 60, 46, 33, 21, 13, 8, 5, 5, 10, 19, 32, 49, 70, 97, 135, 183, 231],
  o: [151, 141, 132, 119, 101, 78, 55, 38, 24, 15, 19, 31, 48, 70, 98, 134, 181, 237, 301, 386, 491],
  i: [151, 136, 121, 106, 89, 71, 56, 45, 39, 36, 36, 38, 42, 47, 55, 66, 81, 100, 121, 143, 163],
  s: [141, 122, 103, 85, 65, 45, 26, 11, 3, 3, 13, 30, 50, 74, 101, 134, 173, 219, 270, 321, 371] };
const BICIM = "kgkogosigksi";
function kanatCiz(c, resim, n, acL, acR, f, o) {
  const K = ONKENAR[BICIM[n - 1]], N = 60, B = .035, w = 539 * (1 - B) / N, gec = (v, a, b) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const on = s => { const v = Math.min(19.999, s * 20), i = v | 0; return K[i] + (K[i + 1] - K[i]) * (v - i); };
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  for (const yan of [-1, 1]) {
    const a = yan > 0 ? acL : acR, d = []; let x = -19, y = 99 + on(B);
    for (let i = 0; i < N; i++) {
      const s = B + (1 - B) * i / N, dogal = Math.atan((on(Math.min(1, s + .05)) - on(Math.max(0, s - .05))) / (Math.min(1, s + .05) - Math.max(0, s - .05)) / 539),
        t = -f * Math.max(0, 1.34 - dogal) * gec(s, .08, .58), zar = 1 - f * .34 * gec(s, .0, .30), dy = (on(s + (1 - B) / N) - on(s)) * zar;
      d.push([x, y, t, zar, 539 * (1 - s), on(s)]); x += -w * Math.cos(t) - dy * Math.sin(t * .55); y += -w * Math.sin(t) + dy * Math.cos(t * .55);
    }
    for (let i = N - 1; i >= 0; i--) {
      const [px, py, t, zar, sx, sy] = d[i], x0 = Math.max(0, sx - w - 3), en = Math.min(520, sx) - x0; if (en <= 0) continue;
      c.setTransform(o * yan, 0, 0, o, 550 * o, 0); c.translate(-19, 150); c.transform(Math.cos(a) * (1 + .2 * Math.sin(a)) * (1 - .14 * f), -Math.tan(.17 * Math.sin(a)), 0, 1, 0, 0); c.translate(19, -150);
      c.transform(Math.cos(t), Math.sin(t), -Math.sin(t * .55) * zar, Math.cos(t * .55) * zar, px, py); c.drawImage(resim, x0, 0, en, 560, x0 - sx, -sy, en, 560);
    }
  }
}

/* Sayfaya bağlama. ilerleme(): 0-1 sayfadaki yer, gorunur(): 0-1 saydamlık */
function ucusBaslat(el, ilerleme, gorunur) {
  const govde = el.querySelector(".b"), tuval = document.createElement("canvas"), c = tuval.getContext("2d"), u = Ucus(innerWidth, innerHeight, el.offsetWidth);
  tuval.className = "kanatlar"; el.querySelectorAll("span").forEach(k => k.remove()); el.prepend(tuval); let kanat = null, kanatNo = 0;
  let no = 0, calisiyor = false, gizliydi = false, son = 0, degisim = performance.now(), hazir = true;
  try { no = (+localStorage.getItem("dov-ucan") || 0) % SIRA.length; } catch (e) {}
  const koy = () => {
    const a = [`ptero-${SIRA[no]}.webp`, `wing-${SIRA[no]}.webp`]; hazir = false; degisim = performance.now();
    try { localStorage.setItem("dov-ucan", (no + 1) % SIRA.length); } catch (e) {}
    const yeni = SIRA[no], rs = a.map(x => { const r = new Image(); r.src = x; return r; }), tak = () => { govde.src = a[0]; kanat = rs[1]; kanatNo = yeni; hazir = true; };
    Promise.all(rs.map(r => r.decode())).then(tak, () => {});
  };
  const ciz = () => {
    const m = Math.sin(u.ayna * Math.PI / 2);
    el.style.transform = `translate(${u.x - el.offsetWidth / 2}px, ${u.y - el.offsetHeight / 2}px) scaleX(${Math.abs(m) < .08 ? (m < 0 ? -.08 : .08) : m}) rotate(${-112 - u.egim}deg)`;
    const en = Math.round(el.offsetWidth * Math.min(2, devicePixelRatio || 1)); if (tuval.width !== en) { tuval.width = en; tuval.height = Math.round(en * 1000 / 1100); }
    if (kanat) kanatCiz(c, kanat, kanatNo, u.acL, u.acR, u.tuck, en / 1100);
  };
  const kare = an => {
    const g = gorunur(); el.style.opacity = hazir ? g : 0; if (g <= 0) { calisiyor = false; gizliydi = true; return; }
    const dt = Math.min(.034, Math.max(.001, (an - son) / 1000)); son = an;
    u.boyut(innerWidth, innerHeight, el.offsetWidth); u.adim(dt, ilerleme()); ciz(); requestAnimationFrame(kare);
  };
  el.style.opacity = 0; koy(); el.ucus = u; /* cimen.js rüzgârını buradan okur */
  return () => {
    if (calisiyor || gorunur() <= 0) return; calisiyor = true; son = performance.now();
    if (gizliydi) { gizliydi = false; if (son - degisim > EN_AZ * 1000) { no = (no + 1) % SIRA.length; koy(); } }
    requestAnimationFrame(kare);
  };
}
