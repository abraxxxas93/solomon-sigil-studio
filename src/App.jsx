import React, { useMemo, useState } from "react";
import { spirits } from "./data/goetia";
import ComparisonWorkspace from "./ComparisonWorkspace";
import "./styles.css";

const ranks = ["All ranks", "King", "Duke", "Prince / Prelate", "Marquis", "President", "Earl / Count", "Knight"];

export default function App() {
  const [query,setQuery]=useState("");
  const [rank,setRank]=useState("All ranks");
  const [selected,setSelected]=useState(spirits[0]);
  const filtered=useMemo(()=>spirits.filter(s=>(s.name.toLowerCase().includes(query.toLowerCase()) || String(s.number)===query.trim()) && (rank==="All ranks" || s.ranks.includes(rank))),[query,rank]);
  return <main className="shell">
    <header className="hero">
      <div className="brandmark">✶</div><div><p className="eyebrow">HISTORICAL GRIMOIRE RESEARCH & VECTOR ARCHIVE</p><h1>Solomon <em>Sigil</em> Studio</h1><p className="subtitle">A source-aware digital workspace for the Lemegeton and its manuscript traditions.</p></div>
    </header>
    <nav className="nav"><a className="active" href="#index">Goetia index</a><a href="#books">Five books</a><a href="#workshop">Vector workshop</a><a href="#sources">Sources</a></nav>
    <section className="stats"><div><b>72</b><span>indexed spirits</span></div><div><b>7</b><span>rank categories</span></div><div><b>5</b><span>Lemegeton books</span></div><div><b>v0.2</b><span>local prototype</span></div></section>
    <div className="content-grid" id="index">
      <section className="panel index-panel">
        <div className="section-head"><div><p className="eyebrow">BOOK I · GOETIA</p><h2>Spirit index</h2></div><span className="tag">{filtered.length} results</span></div>
        <div className="filters"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name or number…" aria-label="Search spirits"/><select value={rank} onChange={e=>setRank(e.target.value)} aria-label="Filter by rank">{ranks.map(r=><option key={r}>{r}</option>)}</select></div>
        <div className="spirit-list">{filtered.map(s=><button key={s.number} className={`spirit-row ${selected.number===s.number?"selected":""}`} onClick={()=>setSelected(s)}><span className="number">{String(s.number).padStart(2,"0")}</span><span className="spirit-name">{s.name}<small>{s.ranks.join(" · ") || "Rank not classified"}</small></span><span className="chevron">›</span></button>)}</div>
        <p className="tiny">Rank categories follow the classification printed in the supplied Mathers/Crowley edition. Duplicate titles are retained rather than flattened.</p>
      </section>
      <aside className="panel detail-panel">
        <p className="eyebrow">SPIRIT RECORD · {String(selected.number).padStart(2,"0")}</p><h2>{selected.name}</h2>
        <div className="rank-pills">{selected.ranks.map(r=><span className="tag" key={r}>{r}</span>)}</div>
        <div className="seal-placeholder"><div className="seal-ring">✶</div><span>Historical seal image not yet attached</span></div>
        <dl><dt>Source record</dt><dd>Mathers/Crowley classification in supplied PDF</dd><dt>Manuscript collation</dt><dd>Pending verification against Sloane MS 3825</dd><dt>Legions / appearance / offices</dt><dd>Not yet transcribed into this record</dd></dl>
        <div className="notice"><b>Provenance rule</b><p>Do not treat placeholder artwork or unverified text as an original manuscript reading.</p></div>
      </aside>
    </div>
    <div id="workshop"><ComparisonWorkspace spirit={selected}/></div>
    <section className="panel books" id="books"><div className="section-head"><div><p className="eyebrow">COLLECTION STRUCTURE</p><h2>The five books</h2></div></div><div className="book-grid">{[["I","Ars Goetia","72 chief spirits and their seals"],["II","Theurgia Goetia","Aerial spirits, described as both good and evil"],["III","Ars Paulina","Planetary hours and zodiacal degrees"],["IV","Ars Almadel","Spirits associated with the four altitudes"],["V","Ars Notoria","Orations, prayers and notory figures"]].map(([n,t,d])=><article className="book" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><small>Collection record · source collation pending</small></article>)}</div></section>
    <section className="panel sources" id="sources"><p className="eyebrow">SOURCE POLICY</p><h2>Historical fidelity before interpretation</h2><ul><li>Keep manuscript scans unchanged and separate from reconstructed SVGs.</li><li>Record edition, manuscript shelfmark, folio/page, and transcription status.</li><li>Store alternate readings as variants, not silent corrections.</li><li>Label modern interpretations and generated artwork clearly.</li></ul><p className="tiny">Primary editorial baseline proposed: the supplied Lemegeton edition following Sloane MS 3825 for Books I–IV and Robert Turner’s 1657 edition for Ars Notoria. This prototype does not yet contain verified seal images or complete spirit descriptions.</p></section>
    <footer>SOLOMON SIGIL STUDIO · RESEARCH PROTOTYPE · 0.2.0</footer>
  </main>;
}
