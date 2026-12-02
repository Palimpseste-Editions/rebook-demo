(function () {
  "use strict";

  const BOOKS = [
    {
      id: "byrne_euclid",
      title: "The First Six Books of the Elements of Euclid",
      author: "Oliver Byrne",
      year: "1847",
      highlight: "73 geometric diagrams re-cropped & normalized · 74 EPUB images with 0 missing alt-text",
      description:
        "Famous for replacing algebraic labels with primary-colored geometric shapes. rebook preserves every diagram plate, normalizes contrast for E-Ink, and generates accessible alt-text in EPUB 3.3.",
      base: "demos/byrne_euclid",
      prefix: "Byrne_Euclid_1847",
      stats: { sections: 4, words: 3218, figures: 73, equations: 4, footnotes: 0, tables: 0, warnings: 0, images: 74, elapsed: "319.0 s" },
      previews: [
        "page-01.png",
        "page-02.png",
        "page-03.png",
        "page-04.png",
        "page-08.png",
        "page-09.png",
        "page-10.png"
      ]
    },
    {
      id: "darwin_origin",
      title: "On the Origin of Species",
      author: "Charles Darwin",
      year: "1859",
      highlight: "23 sections · 7,162 words · Fold-out diagram & structured table preserved",
      description:
        "19th-century dense monograph layout with section divisions, tabular data, and evolutionary branching plate reconstructed cleanly into A5 print, reMarkable 2, and semantic XHTML5.",
      base: "demos/darwin_origin",
      prefix: "Darwin_Origin_1859",
      stats: { sections: 23, words: 7162, figures: 1, equations: 0, footnotes: 0, tables: 1, warnings: 0, images: 1, elapsed: "104.8 s" },
      previews: ["page-01.png", "page-02.png", "page-16.png", "page-18.png"]
    },
    {
      id: "maxwell_electricity",
      title: "A Treatise on Electricity and Magnetism",
      author: "James Clerk Maxwell",
      year: "1873",
      highlight: "54 mathematical equations · 38 anchored footnotes · 8,889 words",
      description:
        "Tests heavy mathematical typesetting, inline and display vector calculus equations, 38 recovered footnotes with bidirectional EPUB links, and 4 technical diagrams.",
      base: "demos/maxwell_electricity",
      prefix: "Maxwell_Electricity_1873",
      stats: { sections: 12, words: 8889, figures: 4, equations: 54, footnotes: 38, tables: 0, warnings: 0, images: 4, elapsed: "235.4 s" },
      previews: ["page-01.png", "page-02.png", "page-12.png", "page-22.png"]
    },
    {
      id: "einstein_relativity",
      title: "Relativity: The Special and General Theory",
      author: "Albert Einstein",
      year: "1920",
      highlight: "10 sections · 10 equations · 2 inline figures · 4,985 words",
      description:
        "Demonstrates clean chapter segmentation, Lorentz transformation equations, inline E-Ink figure placement immediately following referring prose, and validated EAA EPUB 3.3 output.",
      base: "demos/einstein_relativity",
      prefix: "Einstein_Relativity_1920",
      stats: { sections: 10, words: 4985, figures: 2, equations: 10, footnotes: 0, tables: 0, warnings: 0, images: 3, elapsed: "156.0 s" },
      previews: ["page-01.png", "page-02.png", "page-18.png", "page-22.png"]
    }
  ];

  const detailEl = document.getElementById("book-detail");
  const overviewEl = document.getElementById("overview-grid");
  const tabButtons = Array.from(document.querySelectorAll(".book-tab"));

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  let activeBook = BOOKS[0];
  let lbIndex = 0;

  function urls(book) {
    return {
      pod: `${book.base}/${book.prefix}_POD_A5.pdf`,
      rm2: `${book.base}/${book.prefix}_reMarkable2.pdf`,
      epub: `${book.base}/${book.prefix}_EAA.epub`,
      qa: `${book.base}/${book.prefix}_qa_review.html`,
      log: `${book.base}/corrections_log.md`,
      summary: `${book.base}/run_summary.json`
    };
  }

  function renderBook(book) {
    activeBook = book;
    const u = urls(book);
    const s = book.stats;

    detailEl.innerHTML = `
      <div class="panel-header">
        <div>
          <p class="eyebrow">${book.year} · Public Domain</p>
          <h3>${book.title}</h3>
          <p class="panel-author">by <strong>${book.author}</strong> — ${book.highlight}</p>
        </div>
        <span class="status-pill">EAA EPUB 3.3 Valid · ${s.warnings} Warnings</span>
      </div>

      <p class="panel-desc">${book.description}</p>

      <div class="metrics-grid">
        <div class="metric"><span class="metric-val">${s.sections}</span><span class="metric-label">Sections</span></div>
        <div class="metric"><span class="metric-val">${s.words.toLocaleString()}</span><span class="metric-label">Words</span></div>
        <div class="metric"><span class="metric-val">${s.figures}</span><span class="metric-label">Figures</span></div>
        <div class="metric"><span class="metric-val">${s.equations}</span><span class="metric-label">Equations</span></div>
        <div class="metric"><span class="metric-val">${s.footnotes}</span><span class="metric-label">Footnotes</span></div>
        <div class="metric"><span class="metric-val">${s.images}</span><span class="metric-label">EPUB Images</span></div>
        <div class="metric"><span class="metric-val">${s.elapsed}</span><span class="metric-label">Pipeline Time</span></div>
      </div>

      <div class="actions-bar">
        <a class="btn btn-primary btn-sm" href="${u.qa}" target="_blank" rel="noopener">Open QA Dashboard</a>
        <a class="btn btn-secondary btn-sm" href="${u.pod}" target="_blank" rel="noopener">POD A5 PDF</a>
        <a class="btn btn-secondary btn-sm" href="${u.rm2}" target="_blank" rel="noopener">reMarkable 2 PDF</a>
        <a class="btn btn-secondary btn-sm" href="${u.epub}" download>EAA EPUB 3.3</a>
        <a class="btn btn-secondary btn-sm" href="${u.log}" target="_blank" rel="noopener">Corrections Log</a>
        <a class="btn btn-secondary btn-sm" href="${u.summary}" target="_blank" rel="noopener">Run Summary JSON</a>
      </div>

      <h4 class="gallery-title">Rendered Page Previews (click any page to inspect)</h4>
      <div class="gallery-grid">
        ${book.previews
          .map(
            (file, idx) => `
          <button class="thumb-btn" type="button" data-idx="${idx}">
            <img src="${book.base}/preview/${file}" alt="${book.title} — ${file}" loading="lazy" />
            <span class="thumb-cap">${file.replace(".png", "")}</span>
          </button>`
          )
          .join("")}
      </div>
    `;

    detailEl.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.idx)));
    });
  }

  function renderOverview() {
    overviewEl.innerHTML = BOOKS.map((b) => {
      const u = urls(b);
      return `
        <div class="mini-card">
          <h4>${b.author} (${b.year})</h4>
          <p class="mini-meta">${b.stats.words.toLocaleString()} words · ${b.stats.figures} figs · ${b.stats.equations} eqs</p>
          <div class="mini-links">
            <a href="${u.qa}" target="_blank" rel="noopener">QA HTML</a>
            <a href="${u.pod}" target="_blank" rel="noopener">POD PDF</a>
            <a href="${u.rm2}" target="_blank" rel="noopener">rM2 PDF</a>
            <a href="${u.epub}" download>EPUB 3.3</a>
          </div>
        </div>
      `;
    }).join("");
  }

  function openLightbox(idx) {
    lbIndex = idx;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const file = activeBook.previews[lbIndex];
    lbImg.src = `${activeBook.base}/preview/${file}`;
    lbImg.alt = `${activeBook.title} — ${file}`;
    lbCap.textContent = `${activeBook.title} (${activeBook.year}) · ${file.replace(".png", "")} (${lbIndex + 1}/${activeBook.previews.length})`;
  }

  function stepLightbox(delta) {
    const n = activeBook.previews.length;
    lbIndex = (lbIndex + delta + n) % n;
    updateLightbox();
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const found = BOOKS.find((b) => b.id === btn.dataset.book);
      if (found) renderBook(found);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  renderBook(BOOKS[0]);
  renderOverview();
})();
