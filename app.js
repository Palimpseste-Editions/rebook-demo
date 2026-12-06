(function () {
  "use strict";

  const BOOKS = [
    {
      id: "byrne_euclid",
      title: "The First Six Books of the Elements of Euclid",
      author: "Oliver Byrne",
      year: "1847",
      highlight: (s) => `100% vector TikZ reconstruction · ${s.figures} geometric diagrams · ${s.images} EPUB images (${s.epubMissingAlt} missing alt-text)`,
      afterLabel: "Vector TikZ Edition (rebook)",
      base: "demos/byrne_euclid",
      prefix: "Byrne_Euclid_1847",
      vectorColorPdf: "demos/byrne_euclid/Byrne_Euclid_1847_Vector_Color_A5.pdf",
      vectorRm2Pdf: "demos/byrne_euclid/Byrne_Euclid_1847_Vector_reMarkable2.pdf",
      defaultPageIdx: 2,
      spreads: [
        { label: "Title & Pythagoras", origPage: 1, afterPage: 1, orig: "preview_orig/p-1.webp", after: "preview_vector_color/p-1.webp" },
        { label: "Intro: Line & 3D Prism", origPage: 9, afterPage: 4, orig: "preview_orig/p-4.webp", after: "preview_vector_color/p-4.webp" },
        { label: "Prop. I (Circles)", origPage: 15, afterPage: 5, orig: "preview_orig/p-5.webp", after: "preview_vector_color/p-5.webp" },
        { label: "Prop. II (Line Transfer)", origPage: 16, afterPage: 6, orig: "preview_orig/p-6.webp", after: "preview_vector_color/p-6.webp" },
        { label: "Prop. IV (SAS)", origPage: 18, afterPage: 7, orig: "preview_orig/p-7.webp", after: "preview_vector_color/p-7.webp" }
      ]
    },
    {
      id: "einstein_relativity",
      title: "Relativity: The Special and General Theory",
      author: "Albert Einstein",
      year: "1920",
      highlight: (s) => `Vector-redrawn diagrams · ${s.equations} equations · ${s.figures} inline figures · ${s.words.toLocaleString("en")} words`,
      afterLabel: "Re-Typeset + Vector Figures (rebook)",
      base: "demos/einstein_relativity",
      prefix: "Einstein_Relativity_1920",
      defaultPageIdx: 1,
      spreads: [
        { label: "Title Page", origPage: 1, afterPage: 1, orig: "preview_orig/match-title.webp", after: "preview/match-title.webp" },
        { label: "Relativity of Simultaneity (Fig. 1)", origPage: 20, afterPage: 13, orig: "preview_orig/match-simultaneity.webp", after: "preview/match-simultaneity.webp" }
      ]
    },
    {
      id: "maxwell_electricity",
      title: "A Treatise on Electricity and Magnetism",
      author: "James Clerk Maxwell",
      year: "1873",
      highlight: (s) => `${s.equations} mathematical equations · ${s.footnotes} anchored footnotes · ${s.figures} vector/cleaned figures`,
      afterLabel: "Re-Typeset + Vector Figures (rebook)",
      base: "demos/maxwell_electricity",
      prefix: "Maxwell_Electricity_1873",
      defaultPageIdx: 1,
      spreads: [
        { label: "Title Page", origPage: 1, afterPage: 1, orig: "preview_orig/match-title.webp", after: "preview/match-title.webp" },
        { label: "∇ Convergence & Curl", origPage: 21, afterPage: 21, orig: "preview_orig/match-curl.webp", after: "preview/match-curl.webp" }
      ]
    },
    {
      id: "darwin_origin",
      title: "On the Origin of Species",
      author: "Charles Darwin",
      year: "1859",
      highlight: (s) => `${s.sections} sections · ${s.words.toLocaleString("en")} words · Fold-out diagram & structured table`,
      afterLabel: "Re-Typeset Output (rebook)",
      base: "demos/darwin_origin",
      prefix: "Darwin_Origin_1859",
      defaultPageIdx: 1,
      spreads: [
        { label: "Title Page", origPage: 1, afterPage: 1, orig: "preview_orig/match-title.webp", after: "preview/match-title.webp" },
        { label: "Introduction: Abstract", origPage: 9, afterPage: 3, orig: "preview_orig/match-intro.webp", after: "preview/match-intro.webp" }
      ]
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
    if (pageIdx >= book.spreads.length) pageIdx = 0;
    const u = urls(book);
    const s = book.stats;
    const sp = book.spreads[pageIdx];

    const vectorButtons = book.vectorColorPdf
      ? `<a class="btn btn-primary" href="${book.vectorColorPdf}" target="_blank" rel="noopener">Vector Color A5 PDF</a>
         <a class="btn btn-secondary" href="${book.vectorRm2Pdf}" target="_blank" rel="noopener">Vector reMarkable 2 PDF</a>`
      : "";

    detailEl.innerHTML = `
      <div class="panel-header">
        <div>
          <h2>${book.title} (${book.year})</h2>
          <p class="panel-author">by <strong>${book.author}</strong> · ${book.highlight(s)}</p>
        </div>
        <span class="status-pill">EAA EPUB 3.3 Valid · ${s.warnings} Warnings</span>
      </div>

      <div class="actions-bar">
        ${vectorButtons}
        <a class="btn btn-secondary" href="${u.orig}" target="_blank" rel="noopener">Original 30p Scan PDF</a>
        <a class="btn ${book.vectorColorPdf ? "btn-secondary" : "btn-primary"}" href="${u.pod}" target="_blank" rel="noopener">POD A5 PDF</a>
        <a class="btn btn-secondary" href="${u.rm2}" target="_blank" rel="noopener">reMarkable 2 PDF</a>
        <a class="btn btn-secondary" href="${u.epub}" download>EAA EPUB 3.3</a>
        <a class="btn btn-secondary" href="${u.qa}" target="_blank" rel="noopener">QA Diff Report</a>
        <a class="btn btn-secondary" href="${u.log}" target="_blank" rel="noopener">Corrections Log</a>
        <a class="btn btn-secondary" href="${u.summary}" target="_blank" rel="noopener">Run Summary JSON</a>
      </div>

      <div class="compare-controls">
        <div class="page-pills" role="group" aria-label="Sample pages">
          ${book.spreads
            .map(
              (item, idx) => `
            <button class="page-pill ${idx === pageIdx ? "active" : ""}" type="button" data-idx="${idx}">
              ${item.label}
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
            <span>Scan p. ${sp.origPage}</span>
          </div>
          <button class="pane-img-btn" type="button" data-open-lb="1" title="Click to enlarge side-by-side">
            <img src="${book.base}/${sp.orig}" alt="${book.title} original scan ${sp.label}" />
          </button>
        </div>
        <div class="compare-pane">
          <div class="pane-bar">
            <span>${book.afterLabel}</span>
            <span>1:1 Page Render (p. ${sp.afterPage})</span>
          </div>
          <button class="pane-img-btn" type="button" data-open-lb="1" title="Click to enlarge side-by-side">
            <img src="${book.base}/${sp.after}" alt="${book.title} ${book.afterLabel} ${sp.label}" />
          </button>
        </div>
      </div>

      <div class="metrics-strip">
        <span><strong>${s.sections}</strong> sections</span>
        <span><strong>${s.words.toLocaleString("en")}</strong> words</span>
        <span><strong>${s.figures}</strong> figures</span>
        <span><strong>${s.equations}</strong> equations</span>
        <span><strong>${s.footnotes}</strong> footnotes</span>
        <span><strong>${s.images}</strong> EPUB images</span>
        <span>Pipeline time: <strong>${s.elapsedSec.toFixed(1)} s</strong></span>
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
    const n = activeBook.spreads.length;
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
    const sp = activeBook.spreads[pageIdx];
    lbOrig.src = `${activeBook.base}/${sp.orig}`;
    lbOrig.alt = `${activeBook.title} original scan ${sp.label}`;
    lbNew.src = `${activeBook.base}/${sp.after}`;
    lbNew.alt = `${activeBook.title} ${activeBook.afterLabel} ${sp.label}`;
    lbCap.textContent = `${activeBook.title} (${activeBook.year}) · ${sp.label} (Scan p.${sp.origPage} → 1:1 Render)`;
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

  // Stats come from each demo's run_summary.json (written by rebook) so the page
  // can never drift from the deliverables it links to.
  async function loadStats(book) {
    const res = await fetch(`${book.base}/run_summary.json`);
    if (!res.ok) throw new Error(`${book.id}: run_summary.json HTTP ${res.status}`);
    const run = await res.json();
    const a = run.artifacts;
    const epub = a.epub3_eaa.validation;
    book.stats = {
      ...run.stats,
      warnings: a.pdf_pod.warnings + a.pdf_remarkable2.warnings,
      pdfCount: 2,
      images: epub.images,
      epubValid: epub.valid,
      epubMissingAlt: epub.missing_alt,
      elapsedSec: run.elapsed_sec
    };
  }

  function renderTotals() {
    const sum = (key) => BOOKS.reduce((n, b) => n + b.stats[key], 0);
    const set = (id, text) => (document.getElementById(id).textContent = text);
    const warnings = sum("warnings");
    const valid = BOOKS.filter((b) => b.stats.epubValid).length;
    set("total-books", `${BOOKS.length} Public-Domain Excerpts`);
    set("total-warnings", `${warnings} across all ${sum("pdfCount")} PDFs`);
    set("badge-warnings", `${warnings} LuaLaTeX Warnings`);
    set("total-epub", `${valid} / ${BOOKS.length} Valid (missing_alt: ${sum("epubMissingAlt")})`);
    set("total-figures", `${sum("figures")} re-cropped & enhanced`);
    set("total-eqfn", `${sum("equations")} equations · ${sum("footnotes")} footnotes`);
  }

  Promise.all(BOOKS.map(loadStats))
    .then(() => {
      renderTotals();
      renderBook(activeBook);
    })
    .catch((err) => {
      console.error(err);
      detailEl.textContent = "Could not load demo data. Serve this folder over HTTP (see README).";
    });
})();
