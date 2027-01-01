import React, { useMemo, useState } from "react";
import { spirits } from "./data/goetia";
import { spiritDetails } from "./data/spirit-details";
import "./styles.css";

const ranks = ["All ranks","King","Duke","Prince / Prelate","Marquis","President","Earl / Count","Knight"];
const svgBase = "https://raw.githubusercontent.com/kvgrimorium/ars-goetia-svg-sigils/main/svg/";
const rankReference = Object.fromEntries(ranks.slice(1).map(rank => {
 const record = spirits.find(s => s.ranks.includes(rank));
 const index = record ? record.ranks.indexOf(rank) : -1;
 return [rank, {
  material: index >= 0 ? record.materials[index] : "Not specified in the source data",
  timing: index >= 0 ? record.timing[index] : "Not specified in the source data"
 }];
}));
export default function App(){
 const [query,setQuery]=useState(""); const [rank,setRank]=useState("All ranks");
 const [selected,setSelected]=useState(spirits[0]); const [view,setView]=useState("seal");
 const filtered=useMemo(()=>spirits.filter(s=>(s.name.toLowerCase().includes(query.toLowerCase())||String(s.number)===query.trim())&&(rank==="All ranks"||s.ranks.includes(rank))),[query,rank]);
 const sealUrl=svgBase+selected.sealFile;
 const detail=spiritDetails[selected.name] || {abilities:"Description not yet transcribed.",appearance:"No physical form specified in the consulted passage; artistic interpretation."};
 const portraitUrl=selected.number===1 ? "https://raw.githubusercontent.com/abraxxxas93/solomon-sigil-studio/main/public/portraits/01-bael.png" : null;
 return <main className="shell">
  <header className="hero"><div className="brandmark">✶</div><div><p className="eyebrow">HISTORICAL GRIMOIRE RESEARCH & VECTOR ARCHIVE</p><h1>Solomon <em>Sigil</em> Studio</h1><p className="subtitle">A source-aware digital workspace for the 72 seals of the Ars Goetia.</p></div></header>
  <nav className="nav"><a href="#index">Spirit index</a><a href="#record">Selected record</a><a href="#method">Materials & timing</a><a href="#sources">Sources</a></nav>
  <section className="stats"><div><b>72</b><span>indexed spirits</span></div><div><b>72</b><span>linked SVG seals</span></div><div><b>7</b><span>rank categories</span></div><div><b>CC0</b><span>vector source license</span></div></section>
  <div className="content-grid" id="index"><section className="panel index-panel"><div className="section-head"><div><p className="eyebrow">BOOK I · GOETIA</p><h2>Spirit index</h2></div><span className="tag">{filtered.length} results</span></div>
   <div className="filters"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name or number…" aria-label="Search spirits"/><select value={rank} onChange={e=>setRank(e.target.value)} aria-label="Filter by rank">{ranks.map(r=><option key={r}>{r}</option>)}</select></div>
   <div className="spirit-list">{filtered.map(s=><button key={s.number} className={"spirit-row "+(selected.number===s.number?"selected":"")} onClick={()=>setSelected(s)}><span className="number">{String(s.number).padStart(2,"0")}</span><span className="spirit-name">{s.name}<small>{s.ranks.join(" · ")}</small></span><span className="chevron">›</span></button>)}</div>
   <p className="tiny">The list preserves overlapping rank classifications in the supplied Mathers/Crowley table.</p>
  </section>
  <aside className="panel detail-panel" id="record"><p className="eyebrow">SPIRIT RECORD · {String(selected.number).padStart(2,"0")}</p><h2>{selected.name}</h2><div className="rank-pills">{selected.ranks.map(r=><span className="tag" key={r}>{r}</span>)}</div>
   <div className="seal-toolbar"><button className={view==="seal"?"active":""} onClick={()=>setView("seal")}>Seal</button><button className={view==="portrait"?"active":""} onClick={()=>setView("portrait")}>Portrait</button><button className={view==="notes"?"active":""} onClick={()=>setView("notes")}>Construction notes</button></div>
   {view==="seal"?<div className="seal-frame"><img src={sealUrl} alt={`Sigil of ${selected.name}`} onError={e=>{e.currentTarget.style.display="none";e.currentTarget.nextSibling.style.display="block"}}/><p className="seal-error">Seal could not be loaded. Check the source repository connection.</p></div>:view==="portrait"?<div className="portrait-frame">{portraitUrl?<img src={portraitUrl} alt={`Illustrated portrait of ${selected.name}`}/>:<div className="portrait-pending"><span>✶</span><b>Portrait in the studio queue</b><p>{detail.appearance}</p><small>Original artwork will follow the same dark, cinematic grimoire style as Bael.</small></div>}</div>:<div className="note-card"><b>Historical construction annotations</b><p>These are period-attributed instructions, presented for historical study. They are not verified manuscript-specific requirements.</p></div>}
   <section className="abilities-card"><p className="eyebrow">TRADITIONAL OFFICES & ATTRIBUTED POWERS</p><p>{detail.abilities}</p><div className="appearance-note"><b>Traditional appearance</b><p>{detail.appearance}</p></div><small>These are historical claims recorded in grimoire literature, not verified supernatural effects. Portraits are illustrations, not historical depictions.</small></section>\n   <div className="metadata"><div><b>Traditional seal material</b><ul>{selected.materials.map((m,i)=><li key={i}>{selected.ranks[i]}: {m}</li>)}</ul></div><div><b>Attributed timing</b><ul>{selected.timing.map((t,i)=><li key={i}>{t}</li>)}</ul></div></div>
   <div className="notice"><b>Source status</b><p>{selected.sourceStatus}</p><p>Mercury is toxic. Its historical mention is descriptive only; do not handle or use it in a craft process.</p></div>
   <p className="tiny">SVG source file: <a href={sealUrl} target="_blank" rel="noreferrer">{selected.sealFile}</a></p>
  </aside></div>
  <section className="panel" id="method"><p className="eyebrow">RANK-BASED REFERENCE</p><h2>Materials & attributed construction times</h2><p className="muted">The following table summarizes the rank-based guidance reproduced in the Mathers/Crowley tradition. Individual spirit records inherit the annotation for each listed rank.</p><div className="table-wrap"><table><thead><tr><th>Rank</th><th>Seal material</th><th>Attributed time</th></tr></thead><tbody>{ranks.slice(1).map(r=><tr key={r}><td>{r}</td><td>{rankReference[r].material}</td><td>{rankReference[r].timing}</td></tr>)}</tbody></table></div><p className="tiny">These notes describe historical claims in a printed occult source. They vary across editions and have not been independently established as manuscript instructions for every spirit.</p></section>
  <section className="panel sources" id="sources"><p className="eyebrow">PROVENANCE & LICENSE</p><h2>Historical fidelity before interpretation</h2><ul><li>Seal vectors: <a href="https://github.com/kvgrimorium/ars-goetia-svg-sigils" target="_blank" rel="noreferrer">Ars Goetia SVG Sigils by Grimorium</a>, traced from the public-domain Mathers/Crowley 1904 edition and dedicated under CC0 1.0.</li><li>Rank classifications and material/timing annotations: Mathers/Crowley, <i>The Goetia</i> (1904), as represented in the user's supplied Lesser Key source PDFs.</li><li>Spirit offices and appearance notes: traditional Goetia descriptions, summarized in plain English; manuscript variants remain subject to collation.</li><li>Portraits: original illustrations, clearly distinguished from historical manuscript images.</li><li>Manuscript baseline proposed for future collation: Sloane MS 3825. The linked vector images are not manuscript scans.</li></ul><p className="tiny">Attribution appreciated: Seals via Grimorium · grimorium.lat. The seal files are loaded from the upstream public repository at runtime, so the browser needs an internet connection to display them.</p></section>
  <footer>SOLOMON SIGIL STUDIO · 72-SEAL REFERENCE BUILD · 0.3.0</footer>
 </main>
}