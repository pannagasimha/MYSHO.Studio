/* Mysho Studio · lens sequence · slice v001
   Camera → Enter the Lens → aperture → push through → "Welcome to my sho" → Promise hero sketch →
   pull back to the storyboard → push into Shot 1 → one drop reveals the colour frame → pull back to the
   source monitor and timeline.
   One master GSAP timeline, driven by scroll over a sticky stage. Sound cues fire on the timeline's own
   playhead (not on scroll events), so they stay locked to picture at any scroll speed. */
(() => {
  "use strict";
  const M = window.MYSHO_MEDIA;
  const $ = (s, r = document) => r.querySelector(s);
  const scene = $("#lens"), stage = $(".lens-stage", scene);
  if (!scene || !M || !window.gsap) { document.documentElement.classList.add("no-js"); return; }

  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dbg = (window.__mysho = { cues: [], errors: [], media: {}, rm: RM });
  const welcome = $(".ls-welcome", stage);
  if (M.welcome) {
    const { landscape, portrait } = M.welcome;
    const plate = document.createElement("picture");
    plate.className = "ls-welcome-plate";
    const phone = document.createElement("source");
    phone.media = "(max-width: 600px) and (orientation: portrait)";
    phone.srcset = `${portrait.src} 1080w, ${portrait.large} 1520w`;
    phone.sizes = "100vw";
    const image = new Image();
    image.alt = "";
    image.decoding = "async";
    image.addEventListener("load", () => welcome.classList.add("has-plate"));
    image.addEventListener("error", () => welcome.classList.remove("has-plate"));
    image.sizes = "100vw";
    plate.append(phone, image);
    welcome.prepend(plate);
    image.srcset = `${landscape.src} 1600w, ${landscape.large} 2688w`;
    image.src = landscape.src;
  }

  /* ---------- Blackmagic-inspired camera illustration and independent aperture rig ---------- */
  const blade = "M150 -14 C150 -60 100 -118 20 -128 L-34 -22 C10 -6 60 4 150 40 Z";
  const ridges = Array.from({ length: 72 }, (_, i) => `<rect x="-3" y="-206" width="6" height="16" rx="2" transform="rotate(${i * 5})"/>`).join("");
  $(".ls-cam", stage).insertAdjacentHTML("afterbegin", `
  <div class="ls-camera-rig" aria-hidden="true">
  <svg class="ls-camera-body" viewBox="0 0 1000 800" focusable="false">
    <defs>
      <linearGradient id="bd" x1="0%" y1="0%" x2="71%" y2="100%"><stop offset="0" stop-color="#3d4b55"/><stop offset=".22" stop-color="#242d36"/><stop offset=".6" stop-color="#171c22"/><stop offset="1" stop-color="#0b0e12"/></linearGradient>
      <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2e33"/><stop offset="1" stop-color="#0d0e10"/></linearGradient>
      <radialGradient id="gl" cx="38%" cy="34%" r="72%"><stop offset="0" stop-color="#476477"/><stop offset=".48" stop-color="#1d3346"/><stop offset=".78" stop-color="#0a1620"/><stop offset="1" stop-color="#020406"/></radialGradient>
      <radialGradient id="rim" r="50%"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
      <clipPath id="glass"><circle r="120"/></clipPath>
    </defs>
    <g id="body">
      <rect x="330" y="36" width="340" height="40" rx="14" fill="#1c1d21"/><rect x="350" y="70" width="22" height="58" fill="#141518"/><rect x="628" y="70" width="22" height="58" fill="#141518"/>
      <rect x="112" y="250" width="70" height="280" rx="18" fill="#141518"/>
      <path d="M206 118H785Q823 118 830 153V600Q830 635 799 641H207Q170 639 170 601V155Q170 125 206 118Z" fill="url(#bd)" stroke="#53616b" stroke-width="2"/>
      <path d="M183 219V587L213 617H759" fill="none" stroke="#0a0b0e" stroke-width="10" opacity=".74"/>
      <path d="M204 610H778L811 585V243" fill="none" stroke="#91a9b4" stroke-opacity=".18" stroke-width="2"/>
      <rect x="724" y="244" width="70" height="305" rx="12" fill="#12171b" stroke="#58636b" stroke-opacity=".43"/>
      <path d="M738 265H779M738 275H779M738 285H779M738 295H779M738 305H779M738 315H779M738 325H779" stroke="#050608" stroke-width="4" stroke-linecap="round"/>
      <rect x="744" y="483" width="30" height="21" rx="5" fill="#080a0e" stroke="#52616c"/>
      <path d="M210 213H272M210 219H256M729 576H789" stroke="#7a8b96" stroke-opacity=".42"/>
      <text x="210" y="192" fill="#e7ddd0" letter-spacing="2.6" font-family="system-ui,sans-serif" font-size="15" font-weight="600">BLACKMAGIC</text>
      <text x="210" y="210" fill="#a6adb2" letter-spacing="2.1" font-family="monospace" font-size="9">CINEMA CAMERA</text>
      <path d="M173 155Q173 121 204 121H794" fill="none" stroke="#bbcbd3" stroke-opacity=".28" stroke-width="2"/>
      <rect x="196" y="142" width="608" height="20" rx="8" fill="#0d0e10" opacity=".6"/>
      <g fill="#0b0c0e">${Array.from({ length: 7 }, (_, i) => `<rect x="${206 + i * 14}" y="560" width="6" height="52" rx="3"/>`).join("")}</g>
      <circle cx="770" cy="176" r="9" fill="#ff2d2d"/><circle cx="770" cy="176" r="15" fill="none" stroke="#ff2d2d" stroke-opacity=".35" stroke-width="3"/>
      <g fill="#3a3c43">${[[200, 150], [800, 150], [200, 606], [800, 606]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
    </g>
  </svg>
  <div class="ls-camera-barrel"></div>
  <svg class="ls-camera-optics" viewBox="0 0 1000 800" focusable="false">
    <g transform="translate(500 372)">
      <circle r="222" fill="#0e0f11" stroke="#2f3137" stroke-width="3"/>
      <circle r="206" fill="#1a1b1f"/>
      <path d="M-197 -81A214 214 0 0 1 -16 -213M186 101A211 211 0 0 1 52 204" fill="none" stroke="#a0acb6" stroke-opacity=".27" stroke-width="2"/>
      <path d="M-108 149A184 184 0 0 0 107 150" fill="none" stroke="#c38163" stroke-opacity=".7" stroke-width="2"/>
      <g fill="#0f1012">${ridges}</g>
      <circle r="184" fill="#15161a" stroke="#2c2e34" stroke-width="2"/>
      <circle r="166" fill="none" stroke="#3a3c42" stroke-width="1.5" stroke-dasharray="2 10"/>
      <circle r="146" fill="#0c0d0f" stroke="#26282d" stroke-width="3"/>
      <circle r="120" fill="url(#gl)"/>
      <g clip-path="url(#glass)" id="iris">${Array.from({ length: 9 }, (_, i) =>
        `<g transform="rotate(${i * 40})"><g class="bld" data-i="${i}"><path d="${blade}" fill="url(#bl)" stroke="#000" stroke-opacity=".55" stroke-width="1.2"/></g></g>`).join("")}</g>
      <circle r="120" fill="url(#rim)"/>
      <path d="M-78 -64 A100 100 0 0 1 -20 -100" fill="none" stroke="#bfe0ff" stroke-opacity=".28" stroke-width="6" stroke-linecap="round"/>
      <path d="M60 78 A100 100 0 0 1 22 96" fill="none" stroke="#bfe0ff" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>
      <path d="M-89 -61 A110 110 0 0 1 -46 -99" fill="none" stroke="#d4e8f0" stroke-opacity=".37" stroke-width="2" stroke-linecap="round"/>
      <path d="M91 53 A106 106 0 0 1 75 75" fill="none" stroke="#ead1ac" stroke-opacity=".31" stroke-width="2" stroke-linecap="round"/>
    </g>
  </svg></div>`);
  const blades = [...stage.querySelectorAll(".bld")];
  const IRIS_CLOSED = -3, IRIS_OPEN = 48;
  const setIris = deg => blades.forEach(b => b.setAttribute("transform", `rotate(${deg} 150 0)`));
  const iris = { deg: IRIS_CLOSED }; setIris(iris.deg);

  /* ---------- storyboard sheet (sheet units; one plane so pencil and colour stay registered) ---------- */
  const SHEET = { w: 2400, h: 1900 };
  const HERO = { x: 600, y: 150, w: 1200, h: 675 };
  const P = { w: 320, h: 180, gx: 56, pitch: 232, x0: 100, y0: 960 };
  const panelRect = i => ({ x: P.x0 + (i % 6) * (P.w + P.gx), y: P.y0 + Math.floor(i / 6) * P.pitch, w: P.w, h: P.h });
  const revealIndex = M.shot1.revealPanel - 1;
  const S1 = panelRect(revealIndex);
  const sheet = $(".ls-sheet", stage);
  const missing = (img, label) => {
    img.onerror = null; img.dataset.missing = label; dbg.errors.push("missing " + label);
    img.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'><rect width='320' height='180' fill='#e4ddcd'/><path d='M20 20L300 160M300 20L20 160' stroke='#b9ae98'/><text x='160' y='96' font-family='sans-serif' font-size='14' text-anchor='middle' fill='#7a6f5a'>missing: ${label.replace(/[<&]/g, "")}</text></svg>`);
  };
  const img = (src, r, alt, cls = "") => {
    const el = new Image(); el.decoding = "async"; el.alt = alt; el.className = cls; el.src = src;
    Object.assign(el.style, { left: r.x + "px", top: r.y + "px", width: r.w + "px", height: r.h + "px" });
    el.onerror = () => missing(el, src); return el;
  };
  sheet.style.width = SHEET.w + "px"; sheet.style.height = SHEET.h + "px";
  sheet.insertAdjacentHTML("beforeend", `<div class="ttl" style="left:100px;top:150px">PROMISE</div>
    <div class="cap" style="left:100px;top:232px">Trailer storyboard · 24 panels</div>
    <div class="cap" style="left:100px;top:268px">Mysho Studio</div>
`);
  sheet.appendChild(img(M.hero.src, HERO, "Promise hero sketch"));
  M.board.forEach((src, i) => {
    const r = panelRect(i);
    sheet.appendChild(img(i === revealIndex ? M.shot1.landscape.pencil : src, r, i === revealIndex ? "Panel 2: Shot 1 pencil, bus stop in the rain" : `Panel ${i + 1}`));
    sheet.insertAdjacentHTML("beforeend", `<div class="frame${i === revealIndex ? " f1" : ""}" style="left:${r.x - 2}px;top:${r.y - 2}px;width:${r.w + 4}px;height:${r.h + 4}px"></div><div class="cap" style="left:${r.x}px;top:${r.y + r.h + 10}px">${String(i + 1).padStart(2, "0")}</div>`);
  });
  const colour = document.createElement("div"); colour.className = "ls-colour";
  Object.assign(colour.style, { left: S1.x + "px", top: S1.y + "px", width: S1.w + "px", height: S1.h + "px" });
  const colImg = new Image(); colImg.alt = "Shot 1 in colour, from the Promise trailer"; colImg.src = M.shot1.landscape.colour;
  colImg.onerror = () => missing(colImg, M.shot1.landscape.colour); colour.appendChild(colImg); sheet.appendChild(colour);
  const IX = S1.x + S1.w * M.shot1.impact.x, IY = S1.y + S1.h * M.shot1.impact.y;
  const ix = S1.w * M.shot1.impact.x, iy = S1.h * M.shot1.impact.y;
  const R_FULL = Math.hypot(Math.max(ix, S1.w - ix), Math.max(iy, S1.h - iy)) + 2;
  const mk = (cls, x, y) => { const d = document.createElement("div"); d.className = cls; d.style.left = x + "px"; d.style.top = y + "px"; sheet.appendChild(d); return d; };
  const wet = mk("ls-wet", IX, IY), drop = mk("ls-drop", IX, IY), ring = mk("ls-ring", IX, IY);

  /* ---------- virtual camera over the sheet ---------- */
  const vp = () => ({ w: stage.clientWidth, h: stage.clientHeight });
  const focusX = () => M.shot1.portraitFocusX ?? M.shot1.impact.x;
  function framing(r, mode, pad = 1, fxFrac = 0.5) {
    const { w: vw, h: vh } = vp();
    const s = mode === "cover" ? Math.max(vw / r.w, vh / r.h) : Math.min(vw / r.w, vh / r.h) * pad;
    let fx = r.x + r.w / 2, fy = r.y + r.h / 2;
    if (mode === "cover") { const vis = vw / s; if (vis < r.w) fx = r.x + (r.w - vis) * fxFrac + vis / 2; }
    return { fx, fy, lz: Math.log(s) };
  }
  const F = {
    hero: () => framing(HERO, "cover"),
    board: () => framing({ x: 0, y: 120, w: SHEET.w, h: SHEET.h - 120 }, "contain", 0.94),
    shot1: () => framing(S1, "cover", 1, focusX())
  };
  /* The camera is a pure function of the playhead: segments of (from framing -> to framing).
     Each move zooms about its own fixed point, so the target stays in view the whole way in or out. */
  const CAM = [];               // { t0, t1, from, to, ease }
  const camMove = (from, to, t0, dur, ease = "power2.inOut") => CAM.push({ t0, t1: t0 + dur, from, to, ease: gsap.parseEase(ease) });
  const toT = f => { const s = Math.exp(f.lz), { w, h } = vp(); return { s, tx: w / 2 - f.fx * s, ty: h / 2 - f.fy * s }; };
  function camAt(t) {
    if (!CAM.length) return toT(F.hero());
    let seg = CAM[0], u = 0;
    for (const c of CAM) { if (t >= c.t0) { seg = c; u = Math.min(1, (t - c.t0) / (c.t1 - c.t0)); } }
    if (t < CAM[0].t0) u = 0;
    const A = toT(F[seg.from]()), B = toT(F[seg.to]()), e = seg.ease(u);
    const s = Math.exp(Math.log(A.s) + (Math.log(B.s) - Math.log(A.s)) * e);
    if (Math.abs(B.s - A.s) < 1e-6) return { s, tx: A.tx + (B.tx - A.tx) * e, ty: A.ty + (B.ty - A.ty) * e };
    const px = (A.tx - B.tx) / (B.s - A.s), py = (A.ty - B.ty) / (B.s - A.s);   // sheet point that keeps its screen position
    return { s, tx: A.tx + A.s * px - s * px, ty: A.ty + A.s * py - s * py };
  }
  let camT = 0;
  const moving = t => CAM.some(c => t > c.t0 && t < c.t1 && c.t1 - c.t0 > 0.05);
  const applyCam = (t = camT) => { camT = t; const c = camAt(t);
    // keep a GPU layer only while the camera moves; at rest Chrome/Safari re-raster at full resolution
    const wc = moving(t) ? "transform" : "auto"; if (sheet.style.willChange !== wc) sheet.style.willChange = wc;
    sheet.style.transform = `translate3d(${c.tx.toFixed(2)}px,${c.ty.toFixed(2)}px,0) scale(${c.s.toFixed(5)})`; };

  /* the picture that leaves the sheet at full frame and lands in the source monitor */
  const pic = $(".ls-pic", stage), box = $(".box", pic), poster = $("img", box), video = $("video", box), note = $(".ls-note", stage);
  poster.src = M.monitorClip.poster; poster.onerror = () => missing(poster, M.monitorClip.poster);
  poster.style.objectPosition = video.style.objectPosition = `${focusX() * 100}% 50%`;
  const screen = $(".ls-screen", stage);
  const fullRect = () => ({ x: 0, y: 0, w: vp().w, h: vp().h });
  const monRect = () => { const a = screen.getBoundingClientRect(), b = stage.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
  const boxState = { x: 0, y: 0, w: 1, h: 1 };
  const applyBox = () => { box.style.width = boxState.w + "px"; box.style.height = boxState.h + "px"; box.style.transform = `translate3d(${boxState.x}px,${boxState.y}px,0)`; };

  /* camera push: scale the camera about the lens centre until the glass covers the frame */
  const camEl = $(".ls-cam", stage), camRig = $(".ls-camera-rig", camEl);
  const pushScale = () => { const { w, h } = vp(); return (Math.hypot(w, h) / 2) / (0.12 * camRig.clientWidth) * 1.35; };

  /* ---------- sound: production Foley with synthesized fallbacks ---------- */
  let ctx = null, master = null, soundOn = false, wantSound = (() => { try { return localStorage.getItem("mysho-sound") !== "off"; } catch (e) { return true; } })();
  const buffers = {};
  const localCues = {};
  for (const [name, cue] of Object.entries(M.cues)) {
    if (!cue.src) continue;
    const audio = new Audio(cue.src);
    audio.preload = "auto";
    audio.volume = cue.gain;
    localCues[name] = audio;
  }
  function ensureAudio() {
    if (ctx) return ctx.resume();
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return Promise.resolve();
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    ctx.onstatechange = syncToggle;
    for (const [name, cue] of Object.entries(M.cues)) {
      if (!cue.src) continue;
      const local = location.protocol === "file:" && window.MYSHO_LOCAL_CUES?.[name];
      const bytes = local
        ? Promise.resolve(Uint8Array.from(atob(local), char => char.charCodeAt(0)).buffer)
        : fetch(cue.src).then(response => response.arrayBuffer());
      bytes.then(buffer => ctx.decodeAudioData(buffer))
        .then(buffer => { buffers[name] = buffer; })
        .catch(() => dbg.errors.push("cue file failed " + name));
    }
    return ctx.resume();
  }
  const noise = (dur) => { const b = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * dur | 0), ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; return s; };
  const env = (t, a, peak, dcy) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dcy); return g; };
  const SYNTH = {
    aperture(t, g) { for (let i = 0; i < 9; i++) { const tt = t + i * 0.034 + Math.random() * 0.006, n = noise(0.02), f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 3600 + Math.random() * 900; f.Q.value = 6; const e = env(tt, 0.001, g * (0.9 - i * 0.06), 0.018); n.connect(f).connect(e).connect(master); n.start(tt); n.stop(tt + 0.03); } },
    apertureSeat(t, g) { const o = ctx.createOscillator(), e = env(t, 0.002, g * 0.6, 0.09); o.type = "triangle"; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(110, t + 0.08); o.connect(e).connect(master); o.start(t); o.stop(t + 0.12); const n = noise(0.03), f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 2500; const e2 = env(t, 0.001, g * 0.5, 0.025); n.connect(f).connect(e2).connect(master); n.start(t); n.stop(t + 0.04); },
    lens(t, g) { const n = noise(1.2), f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1600, t + 0.9); const e = env(t, 0.5, g * 0.5, 0.65); n.connect(f).connect(e).connect(master); n.start(t); n.stop(t + 1.2); },
    paper(t, g) { const n = noise(0.6), f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 0.8; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.45); const e = env(t, 0.06, g * 0.7, 0.42); n.connect(f).connect(e).connect(master); n.start(t); n.stop(t + 0.6); },
    drop(t, g) { const o = ctx.createOscillator(), e = env(t, 0.002, g, 0.11); o.type = "sine"; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.07); const d = ctx.createDelay(); d.delayTime.value = 0.045; const fb = ctx.createGain(); fb.gain.value = 0.28; o.connect(e); e.connect(master); e.connect(d); d.connect(fb).connect(d); const dg = ctx.createGain(); dg.gain.value = 0.35; d.connect(dg).connect(master); o.start(t); o.stop(t + 0.15); const n = noise(0.012), e2 = env(t, 0.0005, g * 0.4, 0.008); n.connect(e2).connect(master); n.start(t); n.stop(t + 0.02); },
    clipIn(t, g) { const n = noise(0.03), f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = 3; const e = env(t, 0.001, g, 0.03); n.connect(f).connect(e).connect(master); n.start(t); n.stop(t + 0.04); }
  };
  function play(name) {
    if (!ctx || !soundOn || ctx.state !== "running") return false;
    const c = M.cues[name] || M.cues[name.replace(/Seat$/, "")] || { gain: 0.5 }, t = ctx.currentTime + 0.005;
    if (buffers[name]) { const s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = c.gain ?? 1; s.buffer = buffers[name]; s.connect(g).connect(master); s.start(t, c.offset || 0); return true; }
    if (localCues[name]) {
      const audio = localCues[name];
      audio.currentTime = c.offset || 0;
      audio.play().catch(() => {
        if (soundOn && ctx.state === "running" && name !== "rain") SYNTH[name]?.(ctx.currentTime, c.gain);
      });
      return true;
    }
    (SYNTH[name] || SYNTH.clipIn)(t, c.gain ?? 0.5); return true;
  }

  /* ---------- controls ---------- */
  const ctrl = $(".ls-ctrl"), tog = $("#ls-sound"), live = $(".ls-live", scene), enter = $(".ls-enter", stage);
  function syncToggle() {
    const audible = !!(ctx && soundOn && ctx.state === "running");
    tog.setAttribute("aria-pressed", String(audible)); $("span", tog).textContent = audible ? "Sound on" : "Sound off";
    video.muted = !audible;
    if (!audible) Object.values(localCues).forEach(audio => audio.pause());
    if (master) master.gain.setTargetAtTime(audible ? (video.paused ? 0.9 : 0.28) : 0, ctx.currentTime, 0.025);
    dbg.audible = audible;
  }
  tog.addEventListener("click", async () => {
    wantSound = soundOn = !(ctx && soundOn && ctx.state === "running");
    try { localStorage.setItem("mysho-sound", soundOn ? "on" : "off"); } catch (e) {}
    if (soundOn) await ensureAudio().catch(() => {});
    syncToggle();
    live.textContent = $("span", tog).textContent;
  });
  let entered = false;
  const showCtrl = on => gsap.to(ctrl, { autoAlpha: on ? 1 : 0, duration: RM ? 0 : 0.3, overwrite: true });

  /* ---------- the master timeline ---------- */
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, paused: true });
  const CUES = [];
  const cue = (name, at, rearmBelow) => { tl.addLabel("cue_" + name, at); CUES.push({ name, at, rearmBelow, armed: true }); };
  const L = { open: 0.1, push: 0.7, welcome: 2.1, hero: 3.3, board: 5.0, shot1: 6.6, impact: 7.15, handover: 8.0, monitor: 9.2, render: 12.6, end: 14.6 };
  Object.entries(L).forEach(([k, v]) => tl.addLabel(k, v));

  if (!RM) {
    tl.to(iris, { deg: IRIS_OPEN, duration: 0.8, ease: "power2.inOut", onUpdate: () => setIris(iris.deg) }, L.open);
    cue("aperture", L.open + 0.14, 0.05);
    tl.to(enter, { autoAlpha: 0, duration: 0.25 }, L.open);
    const tilt = stage.clientWidth < 600 ? 0.6 : 1;
    tl.to(".ls-camera-rig", { "--optics-depth": "1.7", "--barrel-travel": "1.2", "--light-travel": "1.55", duration: 0.95 }, L.push);
    tl.fromTo(camEl, { scale: 1 }, { scale: pushScale, duration: 1.4, ease: "power3.in", immediateRender: false }, L.push);
    cue("lens", L.push + 0.05, 0.05);
    tl.to(".ls-dark", { opacity: 1, duration: 0.58, ease: "none" }, L.welcome - 0.56);
    tl.set(camEl, { autoAlpha: 0 }, L.welcome);
    tl.fromTo(".ls-welcome", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, L.welcome - 0.22);
    tl.to(".ls-welcome", { autoAlpha: 0, duration: 0.3, ease: "power1.in" }, L.hero);
    // out of the lens into the hero sketch: the board opens through the same circle the lens closed on
    tl.set([".ls-paper", sheet], { opacity: 1 }, L.hero);
    tl.set(".ls-dark", { background: "#efe5ce" }, L.hero + 0.6);
    tl.fromTo(".ls-boardwrap", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.6, ease: "power2.out", immediateRender: false }, L.hero);
    camMove("hero", "board", L.hero + 0.6, 1.1);
    // paper shift as it settles on the table plane (table itself never enters frame)
    const paper = $(".ls-boardwrap", stage);
    tl.fromTo(paper, { rotationX: 0, rotationY: 0 },
      { transformPerspective: 1200, rotationX: 9 * tilt, rotationY: -5 * tilt, duration: 0.5, immediateRender: false }, L.hero + 0.65)
      .to(paper, { rotationX: 0, rotationY: 0, duration: 0.64 }, L.hero + 1.15);
    cue("paper", L.board - 0.05, L.hero);
    camMove("board", "shot1", L.board + 0.4, 1.2, "power2.inOut");
    tl.to(".ls-sheet .f1", { autoAlpha: 0, duration: 0.3, ease: "none" }, L.shot1 - 0.35);
    // the single drop: falls toward the paper (top-down camera: shrinks to contact), lands at L.impact
    tl.fromTo(drop, { autoAlpha: 0, scale: 3.4, filter: "blur(3px)" }, { autoAlpha: 0.9, scale: 1, filter: "blur(0px)", duration: 0.45, ease: "power2.in", immediateRender: false }, L.impact - 0.45);
    tl.fromTo(wet, { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 0.6, duration: 0.45, ease: "power2.in", immediateRender: false }, L.impact - 0.45);
    tl.to(drop, { scaleX: 1.9, scaleY: 0.25, autoAlpha: 0, duration: 0.08, ease: "power1.out" }, L.impact);
    cue("drop", L.impact, L.board + 0.4);
    tl.fromTo(ring, { autoAlpha: 0.36, scale: 0.2 }, { autoAlpha: 0, scale: 3.1, duration: 0.63, ease: "power2.out", immediateRender: false }, L.impact);
    const rev = { r: 0 };
    const setRev = () => {
      const points = Array.from({ length: 48 }, (_, index) => {
        const angle = index * Math.PI / 24;
        const edge = rev.r * (1 + 0.062 * Math.sin(5 * angle) + 0.035 * Math.cos(11 * angle));
        return `${(ix + Math.cos(angle) * edge).toFixed(2)}px ${(iy + Math.sin(angle) * edge).toFixed(2)}px`;
      });
      colour.style.clipPath = `polygon(${points.join(",")})`;
    };
    setRev();
    tl.fromTo(rev, { r: 0 }, { r: R_FULL * 1.12, duration: 0.7, ease: "power2.out", onUpdate: setRev, immediateRender: false }, L.impact + 0.01);
    tl.to(wet, { autoAlpha: 0, duration: 0.4 }, L.impact + 0.3);
    // handover: the colour frame is already full screen; swap to a screen-space copy at identical bounds
    tl.set(pic, { opacity: 1 }, L.handover);
    tl.set(".ls-boardwrap", { autoAlpha: 0 }, L.handover + 0.01);
    tl.fromTo(boxState, { x: 0, y: 0, w: () => vp().w, h: () => vp().h }, { x: () => monRect().x, y: () => monRect().y, w: () => monRect().w, h: () => monRect().h, duration: 1.2, ease: "power3.inOut", onUpdate: applyBox, immediateRender: false }, L.handover);
    tl.fromTo(".ls-edit", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "none", immediateRender: false }, L.handover + 0.15);
    cue("clipIn", L.monitor, L.handover);
    tl.to({}, { duration: L.end - L.monitor }, L.monitor);
  } else {
    // reduced motion: same states, cross-dissolves only; no zooms, pushes, falls or ripples
    setIris(IRIS_OPEN);
    tl.to([camEl, enter], { autoAlpha: 0, duration: 0.4, ease: "none" }, L.open);
    cue("aperture", L.open, 0.05);
    tl.fromTo(".ls-welcome", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: "none", immediateRender: false }, L.open + 0.3);
    tl.to(".ls-welcome", { autoAlpha: 0, duration: 0.4, ease: "none" }, L.hero - 0.4);
    camMove("board", "board", L.hero, 0.01);
    tl.set(".ls-boardwrap", { clipPath: "none" }, 0);
    tl.fromTo([".ls-paper", sheet], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", immediateRender: false }, L.hero);
    cue("paper", L.hero, 0.05);
    camMove("shot1", "shot1", L.shot1 - 0.5, 0.01);
    tl.set(colour, { clipPath: "none", opacity: 0 }, 0);
    tl.to(colour, { opacity: 1, duration: 0.5, ease: "none" }, L.impact);
    cue("drop", L.impact, L.hero);
    tl.set(pic, { opacity: 0 }, 0);
    tl.call(() => { Object.assign(boxState, monRect()); applyBox(); }, null, L.handover);
    tl.fromTo([".ls-edit", pic], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "none", immediateRender: false }, L.handover);
    tl.to(".ls-boardwrap", { autoAlpha: 0, duration: 0.5, ease: "none" }, L.handover);
    cue("clipIn", L.monitor, L.handover);
    tl.to({}, { duration: L.end - L.monitor }, L.monitor);
  }

  cue("rain", L.impact + 0.19, L.impact - 0.45);

  const boardColours = M.boardColour.map((src, index) => {
    if (index === revealIndex) return null;
    const panel = img(src, panelRect(index), "", "ls-panel-colour");
    sheet.insertBefore(panel, colour);
    return panel;
  }).filter(Boolean);
  tl.fromTo(boardColours, { opacity: 0 }, { opacity: 1, duration: 0.38, stagger: 0.028, immediateRender: false }, L.impact + 0.23);

  const pictureLane = $(".ls-picture-lane", stage);
  const { frameCount, starts } = M.cutList;
  const pictures = starts.map((first, index) => {
    const end = starts[index + 1] ?? frameCount;
    const label = "S" + String(index + 1).padStart(2, "0");
    const layer = document.createElement("div");
    layer.className = "edit-clip v";
    layer.style.left = (100 * first / frameCount) + "%";
    layer.style.width = (100 * (end - first) / frameCount) + "%";
    layer.textContent = layer.title = label;
    pictureLane.append(layer);
    return { first, end, label, layer };
  });
  const pictureLayers = pictures.slice(1).map(picture => picture.layer);
  const titleLayer = stage.querySelector(".ls-tl .trk:first-of-type .edit-clip") || stage.querySelector(".ls-tl .edit-clip.m");
  const soundLayers = [...stage.querySelectorAll(".ls-tl .trk")].slice(2).flatMap(track => [...track.querySelectorAll(".edit-clip")]);
  const timelinePanel = $(".ls-tl", stage);
  const playhead = $(".ph", timelinePanel);
  const renderFade = 0.24;
  const renderFadeAt = L.render + 0.85;
  const outputStart = renderFadeAt + renderFade;
  tl.fromTo(pictureLayers, { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.1, duration: 0.27 }, 9.34);
  tl.fromTo(titleLayer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.32 }, 10.48);
  tl.fromTo(soundLayers, { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.19, duration: 0.35 }, 10.96);
  cue("clipIn", 10.98, 10.5);
  tl.fromTo(".ls-render", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, L.render);
  tl.fromTo(".ls-render-track div", { scaleX: 0 }, { scaleX: 1, duration: 0.58, ease: "none", immediateRender: false }, L.render + 0.22);
  tl.to(".ls-render", { autoAlpha: 0, duration: renderFade }, renderFadeAt);
  tl.to({}, { duration: L.end - L.render }, L.render);

  /* cues fire on the playhead: once per forward pass, skipped when the playhead jumps over them,
     re-armed only after the viewer deliberately returns before that section */
  let prev = null, userMoved = false;
  const JUMP = 1.2;
  // cues only answer the viewer's own movement: a reload, Back/Forward or restored scroll never fires them
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(ev => addEventListener(ev, () => (userMoved = true), { passive: true, capture: true }));
  tl.eventCallback("onUpdate", () => {
    const t = tl.time();
    if (prev === null) { prev = t; CUES.forEach(c => (c.armed = t < c.at)); return; }
    for (const c of CUES) {
      if (t < c.rearmBelow) c.armed = true;
      if (c.armed && prev < c.at && t >= c.at) {
        c.armed = false;
        if (!userMoved) { dbg.cues.push({ name: c.name, at: c.at, t: +t.toFixed(3), skipped: "restore" }); continue; }
        if (t - c.at <= JUMP) dbg.cues.push({ name: c.name, at: c.at, t: +t.toFixed(3), ms: Math.round(performance.now()), audible: play(c.name) });
        else dbg.cues.push({ name: c.name, at: c.at, t: +t.toFixed(3), skipped: "jump" });
      }
    }
    if (!entered && t > L.open + 0.05) { entered = true; showCtrl(true); }
    if (entered && t <= 0.02) { entered = false; showCtrl(false); }
    applyCam(t);
    clipState(t);
    prev = t;
  });

  /* ---------- the monitor clip: plays from Shot 1 through the pullback, falls back to the still ---------- */
  let clipOK = false, clipFailed = false, clipTimer = null, clipRequested = false;
  let watching = false, videoFrameRequest = null, triedMaster = false;
  const playbackButton = $(".ls-monitor-play", stage);
  const sourceState = $(".ls-source-state", stage);
  const edit = $(".ls-edit", stage);
  video.src = M.monitorClip.src; video.preload = "metadata"; video.playsInline = true; video.muted = true;
  const failClip = why => {
    if (clipFailed) return;
    clearTimeout(clipTimer); clipTimer = null;
    if (!triedMaster) {
      triedMaster = true; clipOK = false;
      video.src = M.screening.promise.video; video.preload = "auto"; video.load();
      return;
    }
    clipFailed = true;
    dbg.media.clip = "failed: " + why;
    note.textContent = "Watch the full trailer in the player below.";
    clipState(tl.time());
    video.pause();
    gsap.set(video, { opacity: 0 });
    video.removeAttribute("src");
    video.load();
  };
  video.addEventListener("error", () => failClip("error"));
  video.addEventListener("loadeddata", () => { clipOK = true; clearTimeout(clipTimer); clipTimer = null; dbg.media.clip = "ok"; });
  const armClipTimeout = () => { if (!clipOK && !clipFailed && !clipTimer) clipTimer = setTimeout(() => { clipTimer = null; if (!clipOK) { note.textContent = "Watch the full trailer in the player below."; clipState(tl.time()); } }, 15000); };
  function clipState(t) {
    if (t >= L.shot1 - 1 && !clipOK && !clipFailed && !clipRequested) {
      clipRequested = true;
      video.preload = "auto";
      if (video.readyState < 2) video.load();
      armClipTimeout();
    }
    const shouldPlay = t >= L.handover && scrollY < sceneTop + scrollRange + stage.clientHeight && !document.hidden;
    const output = shouldPlay && t > outputStart;
    playbackButton.hidden = !output;
    if (!clipOK || clipFailed) playbackButton.textContent = "Watch trailer";
    edit.setAttribute("aria-hidden", String(playbackButton.hidden));
    sourceState.hidden = !playbackButton.hidden;
    note.style.display = shouldPlay && clipFailed ? "block" : "none";
    if (!shouldPlay) {
      gsap.set(video, { opacity: 0 });
      return;
    }
    const fps = M.shot1.fps;
    const startAt = M.monitorClip.startAt || 0;
    const duration = frameCount / fps;
    const outputProgress = gsap.utils.clamp(0, 1, (t - outputStart) / (L.end - outputStart));
    const openingProgress = gsap.utils.clamp(0, 1, (t - L.handover) / (L.monitor - L.handover));
    const openingEnd = Math.min(startAt + 0.82, duration - 1 / fps);
    const at = output
      ? openingEnd + outputProgress * (duration - 1 / fps - openingEnd)
      : startAt + openingProgress * (openingEnd - startAt);
    sourceState.textContent = output ? "Output preview" : "Assembling";
    if (watching) return;
    updateMonitor(at);
    if (clipOK && !clipFailed && Math.abs(video.currentTime - at) > 0.35 / fps) video.currentTime = at;
    const showsFilm = clipOK && !clipFailed && (output || !RM && t >= L.handover + 0.08);
    gsap.set(video, { opacity: showsFilm ? 1 : 0 });
  }
  function updateMonitor(at) {
    const fps = M.shot1.fps;
    const frame = Math.min(frameCount - 1, Math.floor(at * fps + 1e-7));
    const nominal = Math.round(fps);
    const time = [Math.floor(frame / nominal / 3600), Math.floor(frame / nominal / 60) % 60,
      Math.floor(frame / nominal) % 60, frame % nominal].map(value => String(value).padStart(2, "0")).join(":");
    $(".ls-timecode", stage).textContent = time;
    const active = pictures.find(picture => frame >= picture.first && frame < picture.end);
    pictures.forEach(picture => picture.layer.classList.toggle("on", picture === active));
    $(".ls-shot-label", stage).textContent = active?.label || "OUTPUT";
    const lane = pictureLane.getBoundingClientRect();
    const panel = timelinePanel.getBoundingClientRect();
    playhead.style.left = (lane.left - panel.left - timelinePanel.clientLeft
      + frame / frameCount * lane.width) + "px";
  }
  const showPlaybackFrame = (_, metadata) => {
    videoFrameRequest = null;
    if (!watching || video.paused) return;
    updateMonitor(metadata.mediaTime);
    videoFrameRequest = video.requestVideoFrameCallback(showPlaybackFrame);
  };
  playbackButton.addEventListener("click", () => {
    if (!clipOK || clipFailed) { document.querySelector(".promise-cover")?.click(); return; }
    if (!video.paused) { video.pause(); return; }
    if (!watching || video.ended) video.currentTime = 0;
    watching = true;
    video.play().catch(() => { watching = false; clipState(tl.time()); document.querySelector(".promise-cover")?.click(); });
  });
  video.addEventListener("playing", () => {
    playbackButton.textContent = "Pause trailer";
    if (video.requestVideoFrameCallback && videoFrameRequest === null) {
      videoFrameRequest = video.requestVideoFrameCallback(showPlaybackFrame);
    }
  });
  video.addEventListener("pause", () => {
    if (videoFrameRequest !== null) {
      video.cancelVideoFrameCallback(videoFrameRequest);
      videoFrameRequest = null;
    }
    playbackButton.textContent = watching && !video.ended ? "Resume trailer" : "Play trailer";
  });
  video.addEventListener("timeupdate", () => {
    if (watching && (!video.requestVideoFrameCallback || video.paused)) updateMonitor(video.currentTime);
  });
  video.addEventListener("loadeddata", () => clipState(tl.time()));
  video.addEventListener("playing", syncToggle);
  video.addEventListener("pause", syncToggle);

  /* The sticky stage gives the scroll position a reversible timeline time. */
  let scrollRange = 0, frame = 0, sceneTop = 0;
  const progressAt = () => Math.max(0, Math.min(1, (scrollY - sceneTop) / scrollRange));
  const seek = () => {
    frame = 0;
    if (watching) {
      watching = false;
      video.pause();
      playbackButton.textContent = "Play trailer";
    }
    tl.totalProgress(progressAt());
    ctrl.classList.toggle("beyond-intro", scrollY >= sceneTop + scrollRange + stage.clientHeight);
    if (tl.time() <= 0.02) enter.disabled = false;
  };
  const requestSeek = () => { if (!frame) frame = requestAnimationFrame(seek); };
  const refresh = () => {
    const progress = scrollRange ? progressAt() : 0;
    const inside = scrollRange && scrollY >= sceneTop && scrollY < sceneTop + scrollRange;
    const compact = matchMedia("(max-width: 660px)").matches;
    scrollRange = Math.round(stage.clientHeight * (RM ? 3.6 : compact ? 5.45 : 6.5));
    scene.style.height = (scrollRange + stage.clientHeight) + "px";
    sceneTop = scrollY + scene.getBoundingClientRect().top;
    if (inside) window.scrollTo(0, sceneTop + progress * scrollRange);
    applyCam();
    if (tl.time() >= L.handover) {
      const target = monRect();
      const current = tl.time();
      if (RM || current >= L.monitor) Object.assign(boxState, target);
      else {
        const mix = gsap.parseEase("power3.inOut")((current - L.handover) / 1.2);
        const start = fullRect();
        Object.keys(target).forEach(key => { boxState[key] = gsap.utils.interpolate(start[key], target[key], mix); });
      }
    }
    applyBox();
    seek();
  };
  dbg.tl = tl;
  dbg.L = L;
  addEventListener("scroll", requestSeek, { passive: true });
  addEventListener("resize", refresh);
  let entryTween;
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(event => addEventListener(event, () => entryTween?.kill(), { passive: true }));
  enter.addEventListener("click", async () => {
    if (enter.disabled) return;
    enter.disabled = true;
    welcome.classList.add("entry-confirmed");
    soundOn = wantSound;
    userMoved = true;
    if (soundOn) await ensureAudio().catch(() => {});
    syncToggle();
    const y = sceneTop + scrollRange * ((RM ? 1 : 2.78) / tl.duration());
    const position = { y: scrollY };
    entryTween = gsap.to(position, { y, duration: RM ? 0 : 2.45, ease: "none",
      onUpdate: () => window.scrollTo(0, position.y),
      onComplete: () => requestAnimationFrame(() => { seek(); $(".ls-welcome h2").focus({ preventScroll: true }); }) });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { video.pause(); ctx && ctx.state === "running" && ctx.suspend(); }
    else { if (soundOn && ctx) ctx.resume(); clipState(tl.time()); }
  });

  applyCam(); Object.assign(boxState, fullRect()); applyBox(); syncToggle(); refresh();
})();
