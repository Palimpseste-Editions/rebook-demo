(function () {
  "use strict";

  const BOOKS = [
    {
      id: "byrne_euclid",
      title: "The First Six Books of the Elements of Euclid",
      author: "Oliver Byrne",
      year: "1847",
      highlight: "73 geometric diagrams · 74 EPUB images (0 missing alt-text)",
      base: "demos/byrne_euclid",
      prefix: "Byrne_Euclid_1847",
      stats: { sections: 4, words: 3218, figures: 73, equations: 4, footnotes: 0, warnings: 0, images: 74, elapsed: "319.0 s" },
      defaultPageIdx: 4,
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
      highlight: "23 sections · 7,162 words · Fold-out diagram & structured table",
      base: "demos/darwin_origin",
      prefix: "Darwin_Origin_1859",
      stats: { sections: 23, words: 7162, figures: 1, equations: 0, footnotes: 0, warnings: 0, images: 1, elapsed: "104.8 s" },
      defaultPageIdx: 0,
      previews: ["page-01.png", "page-02.png", "page-16.png", "page-18.png"]
    },
    {
      id: "maxwell_electricity",
      title: "A Treatise on Electricity and Magnetism",
      author: "James Clerk Maxwell",
      year: "1873",
      highlight: "54 mathematical equations · 38 anchored footnotes · 8,889 words",
      base: "demos/maxwell_electricity",
      prefix: "Maxwell_Electricity_1873",
      stats: { sections: 12, words: 8889, figures: 4, equations: 54, footnotes: 38, warnings: 0, images: 4, elapsed: "235.4 s" },
      defaultPageIdx: 0,
      previews: ["page-01.png", "page-02.png", "page-12.png", "page-22.png"]
    },
    {
      id: "einstein_relativity",
      title: "Relativity: The Special and General Theory",
      author: "Albert Einstein",
      year: "1920",
      highlight: "10 sections · 10 equations · 2 inline figures · 4,985 words",
      base: "demos/einstein_relativity",
      prefix: "Einstein_Relativity_1920",
      stats: { sections: 10, words: 4985, figures: 2, equations: 10, footnotes: 0, warnings: 0, images: 3, elapsed: "156.0 s" },
      defaultPageIdx: 0,
      previews: ["page-01.png", "page-02.png", "page-18.png", "page-22.png"]
    }
  ];

  const detailEl = document.getElementById("book-detail");
  const tabButtons = Array.from(document.querySelectorAll(".book-tab"));

  const lightbox = document.getElementById("lightbox");
  const lbOrig = document.getElementById("lb-img-orig");
  const lbNew = document.getElementById("lb-img-new");
  const lbCap = document.getElementById("lb-caption");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  let activeBook = BOOKS[0];
  let pageIdx = activeBook.defaultPageIdx || 0;

  function urls(book) {
    return {
      orig: `${book.base}/${book.prefix}_original.pdf`,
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
    if (pageIdx >= book.previews.length) pageIdx = 0;
    const u = urls(book);
    const s = book.stats;
    const file = book.previews[pageIdx];
    const pageLabel = file.replace(".png", "");

    detailEl.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>${book.title} (${book.year})</h2>
          <p class="panel-author">by <strong>${book.author}</strong> · ${book.highlight}</p>
        </div>
        <span class="status-pill">EAA EPUB 3.3 Valid · ${s.warnings} Warnings</span>
      </div>

      <div class="actions-bar">
        <a class="btn btn-secondary" href="${u.orig}" target="_blank" rel="noopener">Original Scan PDF</a>
        <a class="btn btn-primary" href="${u.pod}" target="_blank" rel="noopener">POD A5 PDF</a>
        <a class="btn btn-secondary" href="${u.rm2}" target="_blank" rel="noopener">reMarkable 2 PDF</a>
        <a class="btn btn-secondary" href="${u.epub}" download>EAA EPUB 3.3</a>
        <a class="btn btn-secondary" href="${u.qa}" target="_blank" rel="noopener">QA Diff Report</a>
        <a class="btn btn-secondary" href="${u.log}" target="_blank" rel="noopener">Corrections Log</a>
        <a class="btn btn-secondary" href="${u.summary}" target="_blank" rel="noopener">Run Summary JSON</a>
      </div>

      <div class="compare-controls">
        <div class="page-pills" role="group" aria-label="Sample pages">
          ${book.previews
            .map(
              (f, idx) => `
            <button class="page-pill ${idx === pageIdx ? "active" : ""}" type="button" data-idx="${idx}">
              ${f.replace(".png", "")}
            </button>`
            )
            .join("")}
        </div>
        <div class="step-buttons">
          <button class="btn btn-secondary" type="button" id="cmp-prev">&larr; Prev</button>
          <button class="btn btn-secondary" type="button" id="cmp-next">Next &rarr;</button>
        </div>
      </div>

      <div class="compare-grid">
        <div class="compare-pane">
          <div class="pane-bar">
            <span>Original Archival Scan (${book.year})</span>
            <span>${pageLabel}</span>
          </div>
          <button class="pane-img-btn" type="button" data-open-lb="1" title="Click to enlarge side-by-side">
            <img src="${book.base}/preview_orig/${file}" alt="${book.title} original scan ${pageLabel}" />
          </button>
        </div>
        <div class="compare-pane">
          <div class="pane-bar">
            <span>Re-Typeset Output (rebook)</span>
            <span>${pageLabel}</span>
          </div>
          <button class="pane-img-btn" type="button" data-open-lb="1" title="Click to enlarge side-by-side">
            <img src="${book.base}/preview/${file}" alt="${book.title} re-typeset ${pageLabel}" />
          </button>
        </div>
      </div>

      <div class="metrics-strip">
        <span><strong>${s.sections}</strong> sections</span>
        <span><strong>${s.words.toLocaleString()}</strong> words</span>
        <span><strong>${s.figures}</strong> figures</span>
        <span><strong>${s.equations}</strong> equations</span>
        <span><strong>${s.footnotes}</strong> footnotes</span>
        <span><strong>${s.images}</strong> EPUB images</span>
        <span>Pipeline time: <strong>${s.elapsed}</strong></span>
      </div>
    `;

    detailEl.querySelectorAll(".page-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        pageIdx = Number(btn.dataset.idx);
        renderBook(activeBook);
      });
    });

    detailEl.querySelector("#cmp-prev").addEventListener("click", () => stepPage(-1, false));
    detailEl.querySelector("#cmp-next").addEventListener("click", () => stepPage(1, false));
    detailEl.querySelectorAll("[data-open-lb]").forEach((btn) => {
      btn.addEventListener("click", openLightbox);
    });
  }

  function stepPage(delta, syncLb) {
    const n = activeBook.previews.length;
    pageIdx = (pageIdx + delta + n) % n;
    renderBook(activeBook);
    if (syncLb) updateLightbox();
  }

  function openLightbox() {
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const file = activeBook.previews[pageIdx];
    const label = file.replace(".png", "");
    lbOrig.src = `${activeBook.base}/preview_orig/${file}`;
    lbOrig.alt = `${activeBook.title} original scan ${label}`;
    lbNew.src = `${activeBook.base}/preview/${file}`;
    lbNew.alt = `${activeBook.title} re-typeset ${label}`;
    lbCap.textContent = `${activeBook.title} (${activeBook.year}) · ${label} (${pageIdx + 1}/${activeBook.previews.length})`;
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
      if (found) {
        pageIdx = found.defaultPageIdx || 0;
        renderBook(found);
      }
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepPage(-1, true));
  lbNext.addEventListener("click", () => stepPage(1, true));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepPage(-1, true);
    if (e.key === "ArrowRight") stepPage(1, true);
  });

  renderBook(activeBook);
})();
