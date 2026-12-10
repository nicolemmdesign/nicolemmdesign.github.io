// Builds the pages from js/projects.js. You normally don't need to touch this file.
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (t) =>
    String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const src = (p, file) => "projects/" + p.folder + "/" + file;

  // Shared header + footer bits
  document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = SITE.name));
  document.querySelectorAll("[data-tagline]").forEach((el) => (el.textContent = SITE.tagline));
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = SITE.email;
    el.href = "mailto:" + SITE.email;
  });
  document.querySelectorAll("[data-instagram]").forEach((el) => (el.href = SITE.instagram));
  document.querySelectorAll("[data-linkedin]").forEach((el) => (el.href = SITE.linkedin));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Home: project grid
  const grid = $("#grid");
  if (grid) {
    grid.innerHTML = PROJECTS.map(
      (p, i) => `
      <a class="card ${p.size === "wide" ? "wide" : ""}" href="project.html#${encodeURIComponent(p.folder)}" style="--i:${i}">
        <div class="frame"><img src="${src(p, p.cover)}" alt="${esc(p.title)}" loading="lazy"></div>
        <div class="meta"><span class="t">${esc(p.title)}</span><span class="m">${esc(p.type)}</span><span class="y">${esc(p.year)}</span></div>
      </a>`
    ).join("");
  }

  // Project page
  const proj = $("#project");
  if (proj) {
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get("p");
    const i = PROJECTS.findIndex((p) => p.folder === slug);
    const p = PROJECTS[i] || PROJECTS[0];
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    document.title = p.title + " — " + SITE.name;
    proj.innerHTML = `
      <header class="p-head">
        <h1>${esc(p.title)}</h1>
        <div class="p-info">
          <p class="p-desc">${esc(p.description || "")}</p>
          <ul class="p-details">
            <li>${esc(p.type)}</li><li>${esc(p.year)}</li>
            ${(p.details || []).map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>
        </div>
      </header>
      <div class="p-photos">
        <img src="${src(p, p.cover)}" alt="${esc(p.title)}">
        ${(p.photos || []).map((f) => `<img src="${src(p, f)}" alt="${esc(p.title)}" loading="lazy">`).join("")}
      </div>
      <nav class="p-next">
        <a href="index.html">← All work</a>
        <a href="project.html#${encodeURIComponent(next.folder)}">Next: ${esc(next.title)} →</a>
      </nav>`;
  }
})();
window.addEventListener("hashchange", () => { if (document.querySelector("#project")) location.reload(); });
