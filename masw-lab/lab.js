(() => {
  "use strict";
  const data = window.SYNTHETIC;
  const copy = {
    en: {
      skip: "Skip to content", preview: "Local preview", eyebrow: "Applied geophysics / Undergraduate research",
      headline: "From seismic records to shear-wave velocity",
      intro: "One synthetic experiment shows how multichannel analysis of surface waves (MASW) turns seismic traces into estimates of subsurface shear-wave velocity (Vs).",
      start: "Explore the experiment ↓", benchmark: "Synthetic benchmark", receivers: "geophones", shots: "simulated shots", picks: "dispersion picks",
      nav1: "Record", nav2: "Dispersion", nav3: "Inversion", step1: "01 / Record", step2: "02 / Dispersion", step3: "03 / Inversion",
      recordTitle: "Inspect the seismic record", recordText: "Four noisy realizations of a single-mode Rayleigh wave were stacked to produce one record. The synthetic geometry uses a source 1 m before the first of 24 receivers, spaced 1 m apart.",
      layout: "Source and receiver array", play: "Play schematic", stop: "Stop schematic", source: "Source", sensors: "24 receivers · 1 m spacing",
      layoutCaption: "Schematic only. The animation shows a pulse reaching the receivers in sequence, not a dispersive wave simulation.",
      gather: "Prepared shot stack", recordCaption: "Display window of the stacked, demeaned and Hann-tapered record. All traces share one display scale; darker traces mark every fifth receiver.",
      dispTitle: "Find the dispersion ridge", dispText: "At each frequency, the workflow tests which phase velocity best aligns the Fourier phases across receivers. The ridge tracks the fundamental Rayleigh mode, which is known in this synthetic example.",
      imageTitle: "Absolute phase coherence", showPicks: "Show reviewed picks", dispCaption: "Light colors indicate higher coherence (0–1). The 72 reviewed picks inside the prescribed corridor—not every peak in the image—are the inputs to inversion.",
      experiment: "Interactive check", phaseTitle: "Align the phases", phaseText: "Change the trial velocity and watch the phase vectors rotate. When the vectors align, the length of their mean increases. Try several frequencies.",
      frequency: "Frequency (Hz)", trial: "Trial phase velocity (m/s)", score: "Coherence at this setting", tryPeak: "Try the column maximum",
      phaseCaption: "Thin vectors: compensated receiver phases. Thick vector: their mean. A high score does not identify a wave mode by itself.",
      invTitle: "Compare two velocity models", invText: "Both models fit the same 72 picks (~15–50 Hz) with uniform weights. Compare the dispersion fit with the recovered depth profile and the known generating model.",
      three: "Three units", two: "Two units", threeStatus: "Iteration limit reached; deepest Vs near its search bound.",
      twoStatus: "Optimizer converged; the simpler model has a larger residual.",
      compare: "Fit and depth profile", showReference: "Show generating model", fitCaption: "Observed picks and model predictions at the same frequencies.",
      profileCaption: "Depth increases downward. Profiles are drawn to 24 m; that is a display limit, not a depth of investigation.",
      legendPicks: "Reviewed picks", knownModel: "Generating model",
      takeawayTitle: "A better fit is not a better-resolved model",
      takeaway: "The three-unit run closely fits the picks, but overestimates the known half-space Vs (about 950 vs. 700 m/s). A small residual is not proof of convergence, uniqueness or reliable resolution at depth.",
      method: "Synthetic single-mode benchmark. Python computed the record, dispersion and inversions; the browser displays the saved results and recomputes the phase alignment for the selected frequency and trial velocity.",
      citation: "Plot layout reference:", axisTime: "Time (s)", axisOffset: "Source–receiver offset (m)", axisFrequency: "Frequency (Hz)",
      axisSpeed: "Phase velocity (m/s)", axisVs: "Shear-wave velocity Vs (m/s)", axisDepth: "Depth (m)",
      phaseAlt: "Compensated phase vectors and their mean", navLabel: "Experiment", legendLabel: "Legend", langLabel: "Language",
      modelLabel: "Inversion models", errorLabel: "RMSE",
    },
    es: {
      skip: "Ir al contenido", preview: "Vista previa local", eyebrow: "Geofísica aplicada / Trabajo de grado",
      headline: "De registros sísmicos a perfiles de velocidad",
      intro: "Un ejemplo sintético muestra cómo el análisis multicanal de ondas superficiales (MASW) permite estimar la velocidad de onda de corte (Vs) del subsuelo a partir de trazas sísmicas.",
      start: "Explorar el experimento ↓", benchmark: "Ejemplo sintético", receivers: "geófonos", shots: "disparos simulados", picks: "puntos de dispersión",
      nav1: "Registro", nav2: "Dispersión", nav3: "Inversión", step1: "01 / Registro", step2: "02 / Dispersión", step3: "03 / Inversión",
      recordTitle: "Inspecciona el registro sísmico", recordText: "Se apilaron cuatro realizaciones con ruido de una onda de Rayleigh monomodo. En la geometría sintética, la fuente está a 1 m del primer geófono y los 24 receptores están separados 1 m.",
      layout: "Fuente y arreglo de receptores", play: "Reproducir esquema", stop: "Detener esquema", source: "Fuente", sensors: "24 receptores · separación de 1 m",
      layoutCaption: "Esquema ilustrativo. La animación muestra un pulso que llega a los receptores en secuencia, no una simulación de ondas dispersivas.",
      gather: "Registro apilado y preparado", recordCaption: "Ventana del registro apilado, centrado y con taper de Hann. Todas las trazas comparten una sola escala de visualización; cada quinto receptor se resalta.",
      dispTitle: "Identifica la cresta de dispersión", dispText: "Para cada frecuencia se prueba qué velocidad de fase alinea mejor las fases de Fourier entre receptores. La cresta sigue el modo fundamental de Rayleigh, conocido en este ejemplo sintético.",
      imageTitle: "Coherencia de fase absoluta", showPicks: "Mostrar puntos revisados", dispCaption: "Los colores claros indican mayor coherencia (0–1). Los 72 puntos revisados dentro del corredor definido son la entrada a la inversión, no todos los máximos de la imagen.",
      experiment: "Prueba interactiva", phaseTitle: "Alinea las fases", phaseText: "Cambia la velocidad de prueba y observa cómo giran los vectores de fase. Cuando se alinean, la longitud de su media aumenta. Prueba varias frecuencias.",
      frequency: "Frecuencia (Hz)", trial: "Velocidad de fase de prueba (m/s)", score: "Coherencia con estos valores", tryPeak: "Probar el máximo de la columna",
      phaseCaption: "Vectores finos: fases compensadas de los receptores. Vector grueso: su media. Una coherencia alta no identifica por sí sola el modo de onda.",
      invTitle: "Compara dos modelos de velocidad", invText: "Ambos modelos ajustan los mismos 72 puntos (~15–50 Hz) con pesos uniformes. Compara el ajuste de dispersión, los perfiles recuperados y el modelo usado para generar los datos.",
      three: "Tres unidades", two: "Dos unidades", threeStatus: "Alcanzó el límite de iteraciones; la Vs más profunda quedó cerca del límite de búsqueda.",
      twoStatus: "El optimizador convergió; el modelo más simple tiene mayor error de ajuste.",
      compare: "Ajuste y perfil en profundidad", showReference: "Mostrar modelo generador", fitCaption: "Puntos observados y predicciones a las mismas frecuencias.",
      profileCaption: "La profundidad aumenta hacia abajo. Los perfiles se dibujan hasta 24 m: es un límite gráfico, no la profundidad de investigación.",
      legendPicks: "Puntos revisados", knownModel: "Modelo generador",
      takeawayTitle: "Un mejor ajuste no implica un modelo mejor resuelto",
      takeaway: "El modelo de tres unidades ajusta bien los puntos, pero sobreestima la Vs del semiespacio conocido (aprox. 950 frente a 700 m/s). Un error pequeño no demuestra convergencia, unicidad ni buena resolución en profundidad.",
      method: "Ejemplo sintético monomodo. Python calculó el registro, la dispersión y las inversiones; el navegador muestra los resultados guardados y recalcula la alineación de fase para la frecuencia y velocidad de prueba seleccionadas.",
      citation: "Referencia para el diseño de las gráficas:", axisTime: "Tiempo (s)", axisOffset: "Distancia fuente–receptor (m)", axisFrequency: "Frecuencia (Hz)",
      axisSpeed: "Velocidad de fase (m/s)", axisVs: "Velocidad de onda de corte Vs (m/s)", axisDepth: "Profundidad (m)",
      phaseAlt: "Vectores de fase compensada y su media", navLabel: "Experimento", legendLabel: "Leyenda", langLabel: "Idioma",
      modelLabel: "Modelos de inversión", errorLabel: "RMSE",
    },
  };

  const $ = (s) => document.querySelector(s);
  const svg = (tag, attrs = {}, parent, value) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, val] of Object.entries(attrs)) element.setAttribute(name, val);
    if (value !== undefined) element.textContent = value;
    if (parent) parent.append(element);
    return element;
  };
  const ink = "#172533", quiet = "#48606c", teal = "#146666", warm = "#a35120", reference = "#566c82";
  const frequency = $("#frequency"), trial = $("#velocity");
  const picks = $("#show-picks"), showReference = $("#show-reference");
  let lang = new URLSearchParams(location.search).get("lang") === "es" ? "es" : "en";
  let t = copy[lang], animation = 0, wave, sensorDots;
  const fmt = (x, digits = 0) => new Intl.NumberFormat(lang, {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(x);
  const pointPath = (pts, x, y) => pts.map(([a, b], i) => `${i ? "L" : "M"}${x(a).toFixed(2)} ${y(b).toFixed(2)}`).join(" ");
  const scale = (a, b, c, d) => v => c + (v - a) * (d - c) / (b - a);
  const txt = (parent, x, y, value, other = {}) =>
    svg("text", { x, y, fill: quiet, "font-size": 12, ...other }, parent, value);
  const line = (parent, x1, y1, x2, y2, other = {}) =>
    svg("line", { x1, y1, x2, y2, stroke: "#d8e4e5", ...other }, parent);

  function frame(id, { xr, yr, xt, yt, xlabel, ylabel, desc, height = 280 }) {
    const node = $(id);
    const width = Math.max(245, Math.round(node.clientWidth || 460));
    const l = 55, r = width - 19, top = 12, b = height - 50;
    const x = scale(...xr, l, r), y = scale(...yr, b, top);
    node.setAttribute("viewBox", `0 0 ${width} ${height}`);
    node.setAttribute("aria-label", desc);
    node.replaceChildren();
    const clipId = node.id + "-clip";
    const clip = svg("clipPath", { id: clipId }, svg("defs", {}, node));
    svg("rect", { x: l, y: top, width: r - l, height: b - top }, clip);
    for (const tick of xt) {
      line(node, x(tick), top, x(tick), b);
      txt(node, x(tick), b + 18, fmt(tick, Number.isInteger(tick) ? 0 : 1), { "text-anchor": "middle" });
    }
    for (const tick of yt) {
      line(node, l, y(tick), r, y(tick));
      txt(node, l - 8, y(tick) + 4, fmt(tick, Number.isInteger(tick) ? 0 : 1), { "text-anchor": "end" });
    }
    const content = svg("g", { "clip-path": `url(#${clipId})` }, node);
    svg("rect", { x: l, y: top, width: r - l, height: b - top, fill: "none", stroke: "#7e969b" }, node);
    txt(node, (l + r) / 2, height - 10, xlabel, { "text-anchor": "middle" });
    const midway = (b + top) / 2;
    txt(node, 13, midway, ylabel, { "text-anchor": "middle", transform: `rotate(-90 13 ${midway})` });
    return { content, x, y, l, r, top, b };
  }

  function drawRecord() {
    const { x, y, content } = frame("#record-plot", {
      xr: [0, 25], yr: [0.7, 0.2], xt: [0, 5, 10, 15, 20, 25], yt: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7],
      xlabel: t.axisOffset, ylabel: t.axisTime, desc: t.recordCaption, height: 305,
    });
    data.record.traces.forEach((trace, j) => {
      const pts = trace.map((a, i) => [data.offsets[j] + 2.8 * a, data.record.time[i]]);
      svg("path", { d: pointPath(pts, x, y), fill: "none", stroke: j % 5 ? "#527983" : ink,
        "stroke-width": j % 5 ? 0.8 : 1.2, opacity: j % 5 ? 0.78 : 0.98 }, content);
    });
  }

  function prepareImage() {
    const width = data.frequency.length, height = data.velocity.length;
    const bytes = atob(data.heatmap), canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext("2d"), pixels = ctx.createImageData(width, height);
    const ramp = [[18, 32, 53], [41, 75, 106], [38, 133, 137], [119, 193, 164], [255, 237, 172]];
    for (let k = 0; k < bytes.length; k++) {
      const s = bytes.charCodeAt(k) * (ramp.length - 1) / 255;
      const i = Math.min(ramp.length - 2, Math.floor(s)), f = s - i;
      for (let c = 0; c < 3; c++) pixels.data[k * 4 + c] = ramp[i][c] * (1 - f) + ramp[i + 1][c] * f;
      pixels.data[k * 4 + 3] = 255;
    }
    ctx.putImageData(pixels, 0, 0);
    return { url: canvas.toDataURL(), ramp };
  }
  const map = prepareImage();
  let cursors;

  function drawDispersion() {
    const f = data.frequency, c = data.velocity, df = f[1] - f[0], dc = c[1] - c[0];
    const { content, x, y, l, r, top, b } = frame("#dispersion-plot", {
      xr: [f[0] - df / 2, f.at(-1) + df / 2], yr: [c[0] - dc / 2, c.at(-1) + dc / 2],
      xt: [10, 20, 30, 40, 50], yt: [100, 200, 300, 400, 500, 600],
      xlabel: t.axisFrequency, ylabel: t.axisSpeed, desc: t.dispCaption, height: 330,
    });
    svg("image", { href: map.url, x: l, y: top, width: r - l, height: b - top, preserveAspectRatio: "none",
      style: "image-rendering:pixelated" }, content);
    data.picks.forEach(([f, c]) => {
      if (picks.checked) svg("circle", { cx: x(f), cy: y(c), r: 2.15, fill: "#fff", stroke: ink, "stroke-width": 0.75 }, content);
    });
    const mark = svg("g", {}, content);
    cursors = {
      f: line(mark, 0, top, 0, b, { stroke: "#fff", "stroke-dasharray": "4 4" }),
      c: line(mark, l, 0, r, 0, { stroke: "#fff", "stroke-dasharray": "4 4" }),
      point: svg("circle", { r: 5, stroke: "#fff", "stroke-width": 2, fill: ink }, mark), x, y,
    };
    const plot = $("#dispersion-plot");
    const gradient = svg("linearGradient", { id: "ramp" }, svg("defs", {}, plot));
    map.ramp.forEach((rgb, i) => svg("stop", { offset: i / (map.ramp.length - 1), "stop-color": `rgb(${rgb.join(",")})` }, gradient));
    const barWidth = Math.min(100, (r - l) / 3);
    svg("rect", { x: r - barWidth - 35, y: top + 8, width: barWidth + 30, height: 22, rx: 3, fill: "#fff" }, plot);
    svg("rect", { x: r - barWidth - 20, y: top + 15, width: barWidth, height: 8, fill: "url(#ramp)" }, plot);
    txt(plot, r - barWidth - 30, top + 23, "0");
    txt(plot, r - 16, top + 23, "1");
  }

  function aligned(index, c) {
    const hz = data.frequency[index];
    const angles = data.phase[index].map((p, j) => p + 2 * Math.PI * hz * data.offsets[j] / c);
    const re = angles.reduce((sum, a) => sum + Math.cos(a), 0) / angles.length;
    const im = angles.reduce((sum, a) => sum + Math.sin(a), 0) / angles.length;
    return { angles, re, im, score: Math.min(1, Math.hypot(re, im)) };
  }
  function updatePhase() {
    const i = Number(frequency.value), c = Number(trial.value), f = data.frequency[i], a = aligned(i, c);
    $("#frequency-out").value = fmt(f, 2) + " Hz";
    $("#velocity-out").value = fmt(c) + " m/s";
    $("#coherence-out").value = fmt(a.score, 3) + " / 1";
    frequency.setAttribute("aria-valuetext", $("#frequency-out").value);
    trial.setAttribute("aria-valuetext", $("#velocity-out").value);
    const { f: v, c: h, point, x, y } = cursors;
    v.setAttribute("x1", x(f)); v.setAttribute("x2", x(f));
    h.setAttribute("y1", y(c)); h.setAttribute("y2", y(c));
    point.setAttribute("cx", x(f)); point.setAttribute("cy", y(c));
    const chart = $("#phase-plot"), cx = 130, cy = 111, radius = 83;
    chart.setAttribute("aria-label", t.phaseAlt + ": " + $("#coherence-out").value);
    chart.replaceChildren();
    svg("circle", { cx, cy, r: radius, fill: "#f4f9f7", stroke: "#adc0c1" }, chart);
    line(chart, cx - radius, cy, cx + radius, cy);
    line(chart, cx, cy - radius, cx, cy + radius);
    for (const angle of a.angles) {
      const px = cx + radius * Math.cos(angle), py = cy - radius * Math.sin(angle);
      line(chart, cx, cy, px, py, { stroke: "#538489", opacity: 0.48 });
      svg("circle", { cx: px, cy: py, r: 2.5, fill: "#538489" }, chart);
    }
    line(chart, cx, cy, cx + radius * a.re, cy - radius * a.im, { stroke: warm, "stroke-width": 4, "stroke-linecap": "round" });
    svg("circle", { cx: cx + radius * a.re, cy: cy - radius * a.im, r: 4, fill: warm }, chart);
    txt(chart, 130, 216, "R = " + fmt(a.score, 3), { "text-anchor": "middle", "font-size": 15, "font-weight": 700 });
  }

  const styles = { three: [teal, ""], two: [warm, "8 5"], known: [reference, "2 4"] };
  function curve(parent, pts, axes, key) {
    svg("path", { d: pointPath(pts, axes.x, axes.y), fill: "none", stroke: styles[key][0],
      "stroke-dasharray": styles[key][1], "stroke-width": 2.35, "stroke-linejoin": "round" }, parent);
  }
  function stepProfile(model) {
    const pts = [];
    model.vs.forEach((v, i) => pts.push([v, model.tops[i]], [v, model.tops[i + 1] ?? 24]));
    return pts;
  }
  function drawModels() {
    const fit = frame("#fit-plot", { xr: [14, 51], yr: [160, 330], xt: [15, 20, 30, 40, 50], yt: [170, 200, 240, 280, 320],
      xlabel: t.axisFrequency, ylabel: t.axisSpeed, desc: t.fitCaption });
    const profile = frame("#model-plot", { xr: [100, 1020], yr: [24, 0], xt: [100, 300, 500, 700, 900], yt: [0, 4, 8, 12, 16, 20, 24],
      xlabel: t.axisVs, ylabel: t.axisDepth, desc: t.profileCaption });
    data.picks.forEach(([f, v]) => svg("circle", { cx: fit.x(f), cy: fit.y(v), r: 2.2, fill: ink, opacity: 0.62 }, fit.content));
    for (const [key, model] of Object.entries(data.runs)) {
      curve(fit.content, model.fit.map((v, i) => [data.picks[i][0], v]), fit, key);
      curve(profile.content, stepProfile(model), profile, key);
      $("#" + key + "-error").textContent = t.errorLabel + " " + fmt(model.rmse, 2) + " m/s";
    }
    if (showReference.checked) curve(profile.content, stepProfile(data.reference), profile, "known");
    $("#reference-key").hidden = !showReference.checked;
  }

  function drawSurvey() {
    const s = $("#survey"), x = scale(0, 24, 37, 595);
    s.setAttribute("aria-label", t.layout + ". " + t.sensors);
    s.replaceChildren();
    svg("rect", { x: 20, y: 71, width: 598, height: 28, rx: 3, fill: "#c9ded4" }, s);
    line(s, 20, 71, 618, 71, { stroke: "#51786a", "stroke-width": 1.5 });
    txt(s, 23, 33, t.source, { fill: warm, "font-weight": 700, "font-size": 14 });
    txt(s, 605, 33, t.sensors, { "text-anchor": "end", "font-weight": 700, "font-size": 14 });
    svg("path", { d: `M${x(0) - 6} 57 h12 l-6 10 Z`, fill: warm }, s);
    sensorDots = data.offsets.map(d => svg("rect", { x: x(d) - 3, y: 62, width: 6, height: 9, rx: 1, fill: teal }, s));
    wave = svg("circle", { cx: x(0), cy: 83, r: 5, fill: warm, visibility: "hidden" }, s);
  }
  function stopSurvey() {
    cancelAnimationFrame(animation);
    animation = 0;
    wave.setAttribute("visibility", "hidden");
    sensorDots.forEach(el => el.setAttribute("fill", teal));
    $("#play").textContent = t.play;
  }
  function playSurvey() {
    if (animation) { stopSurvey(); return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    $("#play").textContent = t.stop;
    wave.removeAttribute("visibility");
    const tick = (time) => {
      const fraction = Math.min(1, Math.max(0, (time - start) / (reduced ? 1 : 2300)));
      wave.setAttribute("cx", 37 + fraction * 558);
      sensorDots.forEach((el, i) => el.setAttribute("fill", (i + 1) / 24 <= fraction ? warm : teal));
      if (fraction < 1) animation = requestAnimationFrame(tick);
      else { animation = 0; $("#play").textContent = t.play; }
    };
    animation = requestAnimationFrame(tick);
  }

  function redrawPlots() { drawRecord(); drawDispersion(); drawModels(); updatePhase(); }
  function setLanguage(choice, updateUrl = false) {
    if (animation) stopSurvey();
    lang = choice; t = copy[lang]; document.documentElement.lang = lang;
    $("#back").href = "../index.html?lang=" + lang + "#projects";
    $("#back").textContent = lang === "es" ? "← Proyectos" : "← Projects";
    document.querySelectorAll("[data-text]").forEach(el => { el.textContent = t[el.dataset.text]; });
    document.querySelectorAll("[data-lang]").forEach(el => el.setAttribute("aria-pressed", String(el.dataset.lang === lang)));
    for (const [selector, key] of [[".languages", "langLabel"], ["#step-nav", "navLabel"], [".model-grid", "modelLabel"], [".legend", "legendLabel"]]) {
      $(selector).setAttribute("aria-label", t[key]);
    }
    if (updateUrl && location.protocol !== "file:") {
      const url = new URL(location.href); url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    drawSurvey();
    redrawPlots();
  }

  frequency.max = data.frequency.length - 1;
  frequency.value = data.frequency.reduce((best, f, i, arr) => Math.abs(f - 25) < Math.abs(arr[best] - 25) ? i : best, 0);
  frequency.addEventListener("input", updatePhase);
  trial.addEventListener("input", updatePhase);
  picks.addEventListener("change", () => { drawDispersion(); updatePhase(); });
  showReference.addEventListener("change", drawModels);
  $("#play").addEventListener("click", playSurvey);
  $("#align").addEventListener("click", () => {
    const i = Number(frequency.value);
    trial.value = data.velocity.reduce((best, c) => {
      const s = aligned(i, c).score;
      return s > best.score ? { score: s, c } : best;
    }, { score: -1, c: 100 }).c;
    updatePhase();
  });
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang, true)));
  let resize;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resize);
    resize = requestAnimationFrame(redrawPlots);
  });
  setLanguage(lang);
})();
