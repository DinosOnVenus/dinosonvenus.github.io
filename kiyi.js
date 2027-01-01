/* KIYI SUYU, BATMA VE ÇIKMA
   Koyu mor bant toprak, altındaki parlak bant sudur. Renk lekeleri akar, köpük toprağa vurup çekilir.
   Uçan dinozor suyun üst yarısının önünden geçip ORTA çizgisinden batar; yüzen aynı hizada, su yüzeyinin bittiği alt çizgiden çıkar.
   AKIS: suyun hızı, ORTA: batma çizgisi (0 toprağın dibi, 1 suyun bittiği yer), HALKA: batarken yayılan halkalar, KARE: saniyede çizim */
const SU = { AKIS: 1, ORTA: .5, HALKA: 1, KARE: 12 };
/* [suyun başladığı, bittiği] yükseklikler; 20'şer piksel, 2800 x 520'lik kıyı resminde */
const CIZGI = [[124.6,124.6,122.5,121.2,122.7,123.1,124.5,126.7,127.8,130.1,132.6,136.5,139.5,141.6,141.9,141.7,144.7,143.2,142.7,143.7,144.8,143.8,139.5,140.4,139.0,138.9,138.8,136.8,138.3,135.6,132.9,134.1,130.6,126.4,124.4,124.6,122.8,122.2,124.4,123.1,123.5,127.3,124.6,127.0,128.1,134.0,139.5,145.0,146.3,146.1,146.4,146.3,144.3,142.5,140.1,137.1,135.6,135.2,136.0,138.0,140.7,142.8,139.6,136.7,137.5,138.2,135.0,134.4,134.4,134.7,135.8,137.9,139.9,143.9,143.5,142.9,145.9,148.4,150.2,150.3,152.1,154.7,154.5,151.2,150.4,151.6,152.4,149.8,150.2,146.6,147.4,145.7,148.6,147.4,146.0,144.6,141.2,135.6,129.6,125.5,122.8,121.5,120.3,121.4,120.1,115.2,111.6,114.2,116.1,118.6,121.7,120.7,122.1,121.6,119.0,117.2,112.9,113.4,112.9,112.5,113.2,114.8,113.9,116.4,117.2,119.1,116.4,115.0,109.7,109.7,110.2,111.1,114.4,117.0,118.1,120.7,121.9,118.9,121.0,122.9],[363.3,362.5,361.8,361.1,360.3,359.6,359.2,358.7,358.3,357.7,357.1,356.6,356.1,355.8,356.2,356.5,356.7,357.1,357.4,358.1,358.8,359.6,360.3,360.9,361.3,361.9,362.3,362.8,363.9,365.1,366.0,366.9,368.1,368.6,369.0,369.2,369.3,369.7,370.3,371.2,372.0,372.6,373.2,374.0,375.2,376.1,376.7,376.8,376.9,377.0,377.0,376.9,376.7,377.1,377.5,377.9,378.7,379.3,379.9,380.7,381.1,381.8,382.6,382.8,382.8,383.2,383.6,384.2,385.2,386.3,387.0,387.3,387.7,388.0,388.2,388.7,389.0,388.9,388.6,388.2,388.1,387.7,387.4,386.7,385.9,385.3,384.8,384.4,383.7,383.0,382.8,382.4,382.2,382.2,382.0,381.0,379.9,379.5,379.3,378.8,378.2,377.8,377.3,376.4,375.5,374.4,373.1,371.9,371.0,369.9,369.0,368.5,368.3,368.3,368.0,367.6,367.4,367.1,366.8,366.6,366.3,365.9,365.7,365.2,364.5,363.8,363.1,362.6,361.9,361.6,361.5,361.5,361.7,362.3,362.8,363.1,363.4,363.6,363.6,363.5]];

function kiyiyiKur(serit, deniz) {
  const OLCEK = 371 / 520, UST = 55, BOY = 240, [bas, son] = CIZGI, N = bas.length;
  const yuk = (L, x) => { const v = ((x / 2000 % 1) + 1) % 1 * N, i = v | 0; return (L[i] + (L[(i + 1) % N] - L[i]) * (v - i)) * OLCEK; }, orta = x => yuk(bas, x) * (1 - SU.ORTA) + yuk(son, x) * SU.ORTA;
  const ekle = (tur, stil) => { const e = document.createElement(tur); e.style.cssText = stil; return e; }, tuvalStil = `position:absolute;left:0;width:100%;height:${BOY}px;pointer-events:none;`;
  /* arka: uçanın arkasındaki su; alt + on: batma çizgisinin altı, uçanın önünde; deniz bölümü (yüzen de içinde) suyun bittiği çizgiden başlar */
  const arka = ekle("canvas", tuvalStil + `bottom:${371 - UST - BOY}px`), alt = ekle("div", "bottom:0;height:371px;background-image:url(toprak.webp?3);z-index:3"), on = ekle("canvas", tuvalStil + `bottom:${371 - UST - BOY}px;z-index:3`);
  alt.className = "strip"; serit.after(arka, alt, on);
  const kes = () => {
    const g = serit.clientWidth, a = [], b = []; for (let x = 0; x < g + 24; x += 24) { a.push(`${x}px ${(orta(x) + 5).toFixed(1)}px`); b.push(`${x}px ${(yuk(son, x) + 2 - 370).toFixed(1)}px`); }
    alt.style.clipPath = `polygon(${a},${g + 24}px 371px,0 371px)`; deniz.style.clipPath = `polygon(${b},${g + 24}px 100%,0 100%)`;
  };
  kes(); addEventListener("resize", kes);
  suyuCanlandir();
  /* sayfadaki yerler: uçanın battığı çizgi ve yüzenin çıktığı çizgi */
  const x = () => innerWidth * (innerWidth > 760 ? .15 : .74), cizgi = () => deniz.offsetTop - 370 + orta(x()); cizgi.cikis = () => deniz.offsetTop - 368 + yuk(son, x());
  return cizgi;

  function suyuCanlandir() {
    const gl = arka.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" }); if (!gl) return;
    const p = gl.createProgram();
    for (const [t, k] of [[gl.VERTEX_SHADER, "attribute vec2 a; uniform vec2 boy; varying vec2 p; void main() { p = vec2(a.x * boy.x, a.y * boy.y + " + UST + ".); gl_Position = vec4(a.x * 2. - 1., 1. - a.y * 2., 0., 1.); }"], [gl.FRAGMENT_SHADER, `precision highp float; varying vec2 p; uniform sampler2D doku, sinir; uniform float t; uniform vec4 iz[8];
float alan(vec2 q, float k) { float y = abs(fract(q.y / 200.) * 2. - 1.); return (texture2D(doku, vec2(q.x / 1700., k + clamp(y, .006, .994) * .5)).r * 255. - 127.5) / 32.; }
vec3 kat(vec3 c, vec3 d, float v, float s) { return mix(c, d, smoothstep(s - .06, s + .06, v)); }
void main() {
  vec4 s = texture2D(sinir, vec2((fract(p.x / 2000.) * ${N}. + .5) / ${N + 1}., .5)); float ust = s.r * 255. * .4 + 40., al = s.g * 255. * .4 + 230., u = clamp((p.y - ust) / (al - ust), 0., 1.);
  vec2 q = vec2(p.x, p.y - ust + 20.); float halka = 0.;
  for (int i = 0; i < 8; i++) { vec4 h = iz[i]; if (h.w > 0.) { vec2 d = (p - h.xy) * vec2(1., 2.5); float l = length(d), e = 1. - h.z / 2.6, R = 10. + 52. * h.z, k = (1. - smoothstep(0., 5. + 7. * e, abs(l - R))) * e * h.w; halka = max(halka, k); q += d / max(l, 1.) * k * 9.; } }
  q.y += sin(t * .8 + p.x * .012) * 3. * u + sin(t * .47 - p.x * .005) * 3.;
  float v = (alan(q + vec2(t * 24., 0.), .5) + alan(q + vec2(-t * 9. + 713., 31.), 0.) + .35 * sin(t * .55 + p.x * .004 + p.y * .03)) * .70;
  vec3 c = vec3(152., 86., 110.); c = kat(c, vec3(180., 110., 122.), v, -.5); c = kat(c, vec3(210., 146., 138.), v, .5); c = kat(c, vec3(240., 194., 158.), v, 1.25); c = kat(c, vec3(255., 234., 198.), v, 1.75);
  c = mix(c, vec3(255., 234., 198.), smoothstep(.30, .42, halka + .05 * v));
  /* köpük: toprağa vurur, çekilirken arkasında ince bir iz bırakır */
  float g = .5 + .5 * sin(t * .75 + p.x * .0055 + sin(p.x * .0021) * 2.), kenar = ust - 5. - 9. * g - 1.5 * sin(p.x * .045 + t * .4), y = p.y - kenar, kal = 8. + 4. * (1. - g) + 2.2 * v;
  c = mix(c, vec3(250., 216., 156.), 1. - smoothstep(kal - 1., kal + 1., y));
  float izi = ust + 15. + 7. * sin(t * .75 - 1.3 + p.x * .0055 + sin(p.x * .0021) * 2.); c = mix(c, vec3(240., 194., 158.), (1. - smoothstep(1., 2.4, abs(p.y - izi))) * smoothstep(-.1, .3, v) * .85);
  float a = smoothstep(-.7, .7, y) * (1. - smoothstep(al - 3.4, al - 2., p.y)); gl_FragColor = vec4(c / 255. * a, a);
}`]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return arka.remove(); gl.useProgram(p);
    const U = a => gl.getUniformLocation(p, a), ut = U("t"), uiz = U("iz[0]"), uboy = U("boy"), c1 = on.getContext("2d"), yer = gl.getAttribLocation(p, "a");
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(yer); gl.vertexAttribPointer(yer, 2, gl.FLOAT, false, 0, 0);
    const doku = (i, ad, sar) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, sar], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(U(ad), i); };
    const S = new Uint8Array((N + 1) * 4); for (let i = 0; i <= N; i++) { S[i * 4] = Math.round((bas[i % N] * OLCEK - 40) / .4); S[i * 4 + 1] = Math.round((son[i % N] * OLCEK - 230) / .4); S[i * 4 + 3] = 255; }
    doku(1, "sinir", gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N + 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, S);

    let g = 0, d = 1, t = 20, son0 = 0, istek = 0, gorunur = true, izler = [], sonraki = 0; const veri = new Float32Array(32), kus = document.querySelector(".bird");
    const olc = () => { g = serit.clientWidth; d = Math.min(2, devicePixelRatio || 1, Math.max(1, 1300 / g)); for (const c of [arka, on]) { c.width = Math.round(g * d); c.height = Math.round(BOY * d); } gl.viewport(0, 0, arka.width, arka.height); gl.uniform2f(uboy, g, BOY); };
    /* dinozor su çizgisini keserken çevresine halka bırakır */
    const halkala = dt => {
      izler = izler.filter(h => (h[2] += dt) < 2.6); sonraki -= dt; if (sonraki > 0 || !SU.HALKA) return;
      const ust = arka.getBoundingClientRect().top - UST; if (kus.style.opacity !== "0") { const r = kus.querySelector(".b").getBoundingClientRect(), x = r.x + r.width / 2, y = orta(x); if (Math.abs(x / g - (innerWidth > 760 ? .15 : .74)) < .09 && r.top < ust + y && r.bottom > ust + y) { izler.push([x, y, 0, SU.HALKA]); if (izler.length > 8) izler.shift(); sonraki = .55; } }
    };
    const ciz = () => {
      veri.fill(0); izler.forEach((h, i) => veri.set(h, i * 4)); gl.uniform4fv(uiz, veri); gl.uniform1f(ut, t * SU.AKIS); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 6);
      const c = c1; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, on.width, on.height); c.save(); c.beginPath(); c.moveTo(0, on.height); for (let x = 0; x < g + 12; x += 12) c.lineTo(x * d, (orta(x) - UST + 2.5 * Math.sin(x * .05 + t * 1.6) + 1.5 * Math.sin(x * .021 - t)) * d); c.lineTo(on.width, on.height); c.clip(); c.drawImage(arka, 0, 0); c.restore();
    };
    const kare = an => { istek = 0; if (!gorunur || document.hidden || !arka.isConnected) return; istek = requestAnimationFrame(kare); const f = an - son0; if (f < 1000 / (izler.length ? SU.KARE * 1.5 : SU.KARE) * ormanYuk - 5 || (ormanSira === an && f < 300)) return; ormanSira = son0 = an; const dt = Math.min(f / 1000, .15); t += dt; halkala(dt); ciz(); };
    const uyan = () => { if (!istek) istek = requestAnimationFrame(kare); }, r = new Image(); arka.dene = () => ({ t, halka: izler.length, hata: gl.getError() });
    sonra.then(() => { r.src = "su-doku.webp"; return r.decode(); }).then(() => {
      doku(0, "doku", gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, r); olc(); ciz(); addEventListener("resize", () => { olc(); ciz(); });
      new IntersectionObserver(e => { gorunur = e[e.length - 1].isIntersecting; uyan(); }).observe(arka); document.addEventListener("visibilitychange", uyan); uyan();
    }).catch(() => arka.remove());
    arka.addEventListener("webglcontextlost", () => { arka.remove(); on.remove(); });
  }
}
