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
      ? `<video src="${src(p, file)}" autoplay muted loop playsinline preload="metadata" aria-label="${alt}"></video>`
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
  function renderProject() {
    const proj = $("#project");
    if (!proj) return;
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.folder === slug) || PROJECTS[0];
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    const es = lang === "es";
    document.title = tr(p, "title") + " — " + SITE.name;
    proj.innerHTML = `
      <header class="p-head">
        <h1>${esc(tr(p, "title"))}</h1>
        <div class="p-info">
          <div class="p-desc">${[].concat(tr(p, "description") || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          <ul class="p-details">
            ${[tr(p, "type"), ...(tr(p, "details") || [])].filter(Boolean).map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>
        </div>
      </header>
      <div class="p-photos">
        ${media(p, p.cover, esc(tr(p, "title")), false)}
        ${(p.photos || []).map((f) => media(p, f, esc(tr(p, "title")), true)).join("")}
      </div>
      ${p.year ? `<p class="p-year">${esc(p.year)}</p>` : ""}
      <nav class="p-next">
        <a href="index.html">← ${es ? "Todos los proyectos" : "All projects"}</a>
        <a href="project.html#${encodeURIComponent(next.folder)}">${es ? "Siguiente" : "Next"}: ${esc(tr(next, "title"))} →</a>
      </nav>`;
  }

  applyLang();
  window.addEventListener("hashchange", () => { renderProject(); window.scrollTo(0, 0); });
})();
