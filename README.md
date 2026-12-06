# rebook-demo — Public-Domain Book Re-Edition & EAA EPUB 3.3 Showcase

Live GitHub Pages site: **https://palimpseste-editions.github.io/rebook-demo/**

This repository hosts the static GitHub Pages side-by-side comparison showcase and deliverables for four 100% public-domain scientific & mathematical classics (1847–1920) processed with **rebook**:

1. **Oliver Byrne** — *The First Six Books of the Elements of Euclid* (1847) *(opened by default)*
2. **Charles Darwin** — *On the Origin of Species* (1859)
3. **James Clerk Maxwell** — *A Treatise on Electricity and Magnetism* (1873)
4. **Albert Einstein** — *Relativity: The Special and General Theory* (1920)

Each showcase folder under `demos/<slug>/` includes:
- Original public-domain archival scan excerpt (`*_original.pdf`)
- Print-on-Demand ISO A5 PDF (`*_POD_A5.pdf`)
- E-Ink optimized reMarkable 2 PDF (`*_reMarkable2.pdf`)
- Validated EAA-compliant EPUB 3.3 (`*_EAA.epub`)
- Interactive Side-by-Side QA Dashboard (`*_qa_review.html`)
- Corrections audit log (`corrections_log.md`) and pipeline metrics (`run_summary.json`)
- Matched page previews (`preview_orig/*.webp` and `preview*/*.webp`; only the pages the site shows are kept)

## Local Preview

Serve the repository root with any static HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.
