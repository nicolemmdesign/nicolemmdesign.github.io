// Builds the pages from js/projects.js and handles the English / Spanish switch.
// You normally don't need to touch this file.
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (t) =>
    String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const src = (p, file) => "projects/" + p.folder + "/" + file;
  // A file ending in .mp4 / .webm / .mov is shown as a silent looping video, anything else as a photo
  const media = (p, file, alt, lazy) =>
    /\.(mp4|webm|mov)$/i.test(file)
      ? `<video src="${src(p, file)}" autoplay muted loop playsinline preload="auto" aria-label="${alt}"></video>`
      : `<img src="${src(p, file)}" alt="${alt}"${lazy ? ' loading="lazy"' : ""}>`;

  // ----- Language -----
  // Small texts: <a data-es="Proyectos">Projects</a>  (English in the tag, Spanish in data-es)
  // Long texts:  <div class="lang-en">…</div> <div class="lang-es">…</div>
  // Projects:    title_es, type_es, description_es, details_es in js/projects.js (optional)
  let lang = document.documentElement.lang === "es" ? "es" : "en";
  const tr = (p, key) => (lang === "es" && p[key + "_es"]) || p[key];

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-es]").forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = lang === "es" ? el.dataset.es : el.dataset.en;
    });
    document.querySelectorAll("[data-setlang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.setlang === lang))
    );
    renderGrid();
    renderProject();
  }
  document.querySelectorAll("[data-setlang]").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.setlang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      applyLang();
    })
  );

  // ----- Shared header + footer bits -----
  document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = SITE.name));
  document.querySelectorAll("[data-tagline]").forEach((el) => (el.textContent = SITE.tagline));
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = SITE.email;
    el.href = "mailto:" + SITE.email;
  });
  document.querySelectorAll("[data-instagram]").forEach((el) => (el.href = SITE.instagram));
  document.querySelectorAll("[data-linkedin]").forEach((el) => (el.href = SITE.linkedin));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // ----- Home: project grid -----
  function renderGrid() {
    const grid = $("#grid");
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(
      (p, i) => `
      <a class="card" href="project.html#${encodeURIComponent(p.folder)}" style="--i:${i}">
        <img src="${src(p, p.cover)}" alt="${esc(tr(p, "title"))}" loading="lazy">
        <span class="label">${esc(tr(p, "title"))}</span>
      </a>`
    ).join("");
  }

  // ----- Project page -----
  // The page is laid out as a story: each text paragraph sits next to a photo
  // (alternating left / right), and extra photos go in between, in pairs or alone.
  function renderProject() {
    const proj = $("#project");
    if (!proj) return;
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.folder === slug) || PROJECTS[0];
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    const es = lang === "es";
    const alt = esc(tr(p, "title"));
    document.title = tr(p, "title") + " — " + SITE.name;

    const paras = [].concat(tr(p, "description") || []).filter(Boolean);
    const files = (p.photos || []).slice();
    const m = (f) => `<figure class="s-media">${media(p, f, alt, true)}</figure>`;
    let extras = Math.max(0, files.length - paras.length);
    const rows = [];
    paras.forEach((t, i) => {
      const f = files.shift();
      const textFirst = i % 2 === 0;
      const txt = `<div class="s-text">${i === 0 ? `<h1>${alt}</h1>` : ""}<p>${esc(t)}</p></div>`;
      rows.push(f ? `<section class="s-split ${textFirst ? "" : "flip"}">${txt}${m(f)}</section>`
                  : `<section class="s-only">${txt}</section>`);
      // photos left over go between the text rows: two side by side, or one on its own
      const gapsLeft = paras.length - 1 - i;
      let take = gapsLeft > 0 ? Math.min(extras, extras >= 2 ? 2 : 1) : 0;
      if (gapsLeft === 0) take = 0;
      if (take === 2) rows.push(`<section class="s-duo">${m(files.shift())}${m(files.shift())}</section>`);
      if (take === 1) rows.push(`<section class="s-solo">${m(files.shift())}</section>`);
      extras -= take;
    });
    if (!paras.length) rows.push(`<section class="s-only"><div class="s-text"><h1>${alt}</h1></div></section>`);
    // anything still left goes at the end, in pairs
    while (files.length > 1) rows.push(`<section class="s-duo">${m(files.shift())}${m(files.shift())}</section>`);
    if (files.length) rows.push(`<section class="s-solo">${m(files.shift())}</section>`);

    const info = [tr(p, "type"), ...(tr(p, "details") || []), p.year].filter(Boolean);
    proj.innerHTML = `
      <div class="story">${rows.join("")}</div>
      ${info.length ? `<ul class="p-info">${info.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      <nav class="p-next">
        <a href="index.html">← ${es ? "Todos los proyectos" : "All projects"}</a>
        <a href="project.html#${encodeURIComponent(next.folder)}">${es ? "Siguiente" : "Next"}: ${esc(tr(next, "title"))} →</a>
      </nav>`;
  }

  applyLang();
  window.addEventListener("hashchange", () => { renderProject(); window.scrollTo(0, 0); });
})();
