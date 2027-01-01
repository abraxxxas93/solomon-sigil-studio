# Solomon Sigil Studio 0.3.0

Responsive React/Vite reference app for the 72 Ars Goetia spirits.

## Included
- Searchable, rank-filterable index of all 72 spirits.
- 72 linked SVG seals, loaded from the upstream CC0 vector collection.
- Rank-based material annotations and period-attributed timing notes.
- Source and provenance notes, including explicit distinction between modern vectorizations and manuscript scans.

## Run
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev` or `npm run build`.

## Sources and attribution
- SVG seals: https://github.com/kvgrimorium/ars-goetia-svg-sigils . The repository states that the vectors were traced from the public-domain Mathers/Crowley 1904 edition and dedicated under CC0 1.0. Attribution appreciated: Seals via Grimorium (https://grimorium.lat).
- Rank/material/timing annotations: Mathers/Crowley, *The Goetia* (1904), as represented in the supplied Lesser Key source PDFs. These notes are transcribed historical claims, not verified manuscript-specific instructions.
- Manuscript collation against Sloane MS 3825 remains future work.

## Important caveats
The app loads seal SVGs from GitHub at runtime, so seal display requires internet access. The rank-based timing/material table should be checked against the exact edition selected for scholarly publication. Mercury is toxic; its historical mention is descriptive only, not a recommendation to handle it.
