# Solomon Sigil Studio — MVP 0.1.0

A responsive React/Vite prototype for a source-aware Lesser Key of Solomon research archive.

## Run locally
1. Install Node.js 20+.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open the local Vite URL shown in the terminal.

## Included
- Searchable and rank-filterable 72-entry Goetia index.
- Spirit detail panel with explicit source/transcription status.
- Multi-rank classification retained where the supplied Mathers/Crowley list assigns more than one title.
- Basic geometric SVG workshop with circle, line, diamond and cross elements.
- Five-book collection overview and provenance policy.
- Responsive desktop/mobile layout.

## Important data limitations
The supplied PDF contains the printed classification of the 72 chief spirits. This initial dataset transcribes the 72 names and the ranks listed there. Some rank assignments overlap (for example Gaap and Zagan), and the overlap is intentionally preserved. The prototype does not claim that this list is a definitive manuscript-level rank collation.

Descriptions, legions, appearances, offices, original seal scans, manuscript folio references and verified SVG reconstructions are deliberately left unpopulated until they can be transcribed and checked against the selected source. Do not use the decorative placeholder in the detail panel as a historical seal.

## Proposed source baseline
- Supplied *Lemegeton Clavicula Salomonis* edition: editorial statement that it follows Sloane MS 3825 for Books I–IV and Robert Turner's 1657 edition for Ars Notoria.
- Supplied *The Lesser Key of Solomon* PDF: “Classified List Of The 72 Chief Spirits Of The Goetia, According To Respective Rank.”

## Version 0.2.0 — source comparison workspace

The vector workshop now supports loading a local historical image, overlay/side-by-side/difference-aid views, opacity adjustment, freehand tracing, line/circle/ellipse/rectangle/diamond drawing, element selection and movement, undo/redo, deletion, and SVG export. An optional source-image embed is available, but is off by default so the archival reference and reconstruction remain separate.

Important limitations: this is an interactive reconstruction prototype, not a forensic image-registration or pixel-diff system. It does not automatically identify missing strokes, correct perspective, or certify a match. The current editor stores source citation and verification notes as visible form fields but does not yet persist them into a database/project file. The reference image is loaded locally in the browser and is not uploaded to a server.

Recommended verification workflow:
1. Load a high-resolution crop from one identified witness/edition.
2. Record its shelfmark and folio/page before tracing.
3. Trace without smoothing or regularizing the source's irregularities.
4. Use overlay and side-by-side views at matching scale; inspect ambiguous intersections at full source resolution.
5. Keep alternate witnesses as separate source records and SVG versions.
6. Leave the reconstruction unverified until a second review confirms the details.
