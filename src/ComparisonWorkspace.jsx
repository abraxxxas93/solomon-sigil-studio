import React, { useMemo, useRef, useState } from 'react';

const uid = () => `el-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const W = 720, H = 520;

function Shape({ item, selected, onPointerDown }) {
  const common = { stroke: item.stroke, strokeWidth: item.width, fill: item.fill || 'none', strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke', onPointerDown: e => onPointerDown(e, item.id), style: { cursor: 'move' } };
  if (item.type === 'path') return <path d={item.d} {...common}/>;
  if (item.type === 'line') return <line x1={item.x1} y1={item.y1} x2={item.x2} y2={item.y2} {...common}/>;
  if (item.type === 'circle') return <circle cx={item.cx} cy={item.cy} r={item.r} {...common}/>;
  if (item.type === 'ellipse') return <ellipse cx={item.cx} cy={item.cy} rx={item.rx} ry={item.ry} {...common}/>;
  if (item.type === 'rect') return <rect x={item.x} y={item.y} width={item.w} height={item.h} {...common}/>;
  if (item.type === 'polygon') return <polygon points={item.points} {...common}/>;
  return null;
}

export default function ComparisonWorkspace({ spirit }) {
  const [source, setSource] = useState(null);
  const [sourceName, setSourceName] = useState('No source image loaded');
  const [elements, setElements] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tool, setTool] = useState('select');
  const [mode, setMode] = useState('overlay');
  const [opacity, setOpacity] = useState(50);
  const [stroke, setStroke] = useState('#27251f');
  const [width, setWidth] = useState(2.2);
  const [includeSource, setIncludeSource] = useState(false);
  const [visible, setVisible] = useState(true);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const [drag, setDrag] = useState(null);
  const svgRef = useRef(null);

  const commit = next => { setHistory(h => [...h, elements]); setFuture([]); setElements(next); };
  const point = e => {
    const p = svgRef.current.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const m = svgRef.current.getScreenCTM().inverse(); const q = p.matrixTransform(m);
    return { x: Math.max(0, Math.min(W, q.x)), y: Math.max(0, Math.min(H, q.y)) };
  };
  const loadSource = e => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = () => { setSource(reader.result); setSourceName(file.name); }; reader.readAsDataURL(file);
  };
  const begin = e => {
    if (tool === 'select') return;
    e.preventDefault(); const p = point(e); const id = uid();
    let item;
    if (tool === 'freehand') item = { id, type:'path', d:`M ${p.x} ${p.y}`, stroke, width, fill:'none' };
    else if (tool === 'line') item = { id, type:'line', x1:p.x,y1:p.y,x2:p.x,y2:p.y,stroke,width };
    else if (tool === 'circle') item = { id,type:'circle',cx:p.x,cy:p.y,r:1,stroke,width };
    else if (tool === 'ellipse') item = { id,type:'ellipse',cx:p.x,cy:p.y,rx:1,ry:1,stroke,width };
    else if (tool === 'rect') item = { id,type:'rect',x:p.x,y:p.y,w:1,h:1,stroke,width };
    else if (tool === 'diamond') item = { id,type:'polygon',points:`${p.x},${p.y-1} ${p.x+1},${p.y} ${p.x},${p.y+1} ${p.x-1},${p.y}`,stroke,width };
    setHistory(h => [...h, elements]); setFuture([]); setElements(v => [...v,item]); setSelected(id); setDrag({id,start:p,origin:item}); e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = e => {
    if (!drag) return; const p=point(e), {start,origin,id}=drag;
    setElements(v=>v.map(el=>{
      if(el.id!==id)return el; const dx=p.x-start.x,dy=p.y-start.y;
      if(el.type==='path') return {...el,d:origin.d+` L ${p.x} ${p.y}`};
      if(el.type==='line') return {...el,x2:p.x,y2:p.y};
      if(el.type==='circle') return {...el,r:Math.max(1,Math.hypot(dx,dy))};
      if(el.type==='ellipse') return {...el,rx:Math.max(1,Math.abs(dx)),ry:Math.max(1,Math.abs(dy))};
      if(el.type==='rect') return {...el,x:Math.min(start.x,p.x),y:Math.min(start.y,p.y),w:Math.max(1,Math.abs(dx)),h:Math.max(1,Math.abs(dy))};
      return el;
    }));
  };
  const finish = () => setDrag(null);
  const selectElement = (e,id) => { e.stopPropagation(); if(tool!=='select')return; setSelected(id); const p=point(e); const el=elements.find(x=>x.id===id); setDrag({id,start:p,origin:el,move:true}); e.currentTarget.setPointerCapture?.(e.pointerId); };
  const moveSelected = e => { if(!drag?.move)return; const p=point(e),dx=p.x-drag.start.x,dy=p.y-drag.start.y; setElements(v=>v.map(el=>el.id!==drag.id?el:translate(drag.origin,dx,dy))); };
  const undo = () => { if(!history.length)return; setFuture(f=>[elements,...f]); setElements(history.at(-1)); setHistory(h=>h.slice(0,-1)); };
  const redo = () => { if(!future.length)return; setHistory(h=>[...h,elements]); setElements(future[0]); setFuture(f=>f.slice(1)); };
  const remove = () => { if(!selected)return; commit(elements.filter(x=>x.id!==selected)); setSelected(null); };
  const exportSvg = () => {
    const sourceLayer = includeSource && source ? `<image href="${source}" x="0" y="0" width="${W}" height="${H}" opacity="1" preserveAspectRatio="xMidYMid meet"/>` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${sourceLayer}${elements.map(el=>serialize(el)).join('')}</svg>`;
    const blob = new Blob([svg],{type:'image/svg+xml'}), url=URL.createObjectURL(blob), a=document.createElement('a'); a.href=url; a.download=`${spirit.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-reconstruction.svg`; a.click(); URL.revokeObjectURL(url);
  };
  const selectedEl = elements.find(e=>e.id===selected);
  const drawing = <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="compare-svg" onPointerDown={begin} onPointerMove={drag?.move?moveSelected:move} onPointerUp={finish} onPointerCancel={finish}>
    <rect width={W} height={H} fill="#f8f6ef"/>
    {source && mode!=='side' && <image href={source} x="0" y="0" width={W} height={H} opacity={mode==='overlay'?opacity/100:1} preserveAspectRatio="xMidYMid meet" style={mode==='difference'?{mixBlendMode:'difference',filter:'grayscale(1)'}:{}}/>}
    {visible && elements.map(el=><g key={el.id}><Shape item={el} selected={selected===el.id} onPointerDown={selectElement}/>{selected===el.id && <title>Selected vector element</title>}</g>)}
    {selectedEl && tool==='select' && <text x="14" y="24" fill="#777" fontSize="12">Selected: {selectedEl.type}</text>}
  </svg>;
  return <section className="panel comparison-workspace">
    <div className="section-head"><div><p className="eyebrow">SOURCE-CHECKED VECTOR WORKSHOP</p><h2>Reconstruction & comparison</h2></div><span className="tag">{elements.length} vector elements</span></div>
    <p className="muted">Working record: <b>{spirit.name}</b>. Load a scan or crop from the edition you are transcribing. The source image remains separate from the editable vector layer.</p>
    <div className="compare-controls">
      <label className="upload-control">Load historical source image<input type="file" accept="image/*" onChange={loadSource}/></label>
      <span className="tiny source-file">{sourceName}</span>
      <select value={mode} onChange={e=>setMode(e.target.value)} aria-label="Comparison mode"><option value="overlay">Overlay</option><option value="side">Side by side</option><option value="difference">Difference aid</option></select>
      <label className="opacity-control">Source opacity <input type="range" min="0" max="100" value={opacity} onChange={e=>setOpacity(+e.target.value)}/> {opacity}%</label>
    </div>
    <div className={`comparison-stage ${mode==='side'?'side-by-side':''}`}>
      {mode==='side' && <div className="source-pane"><div className="pane-label">HISTORICAL SOURCE · READ ONLY</div>{source?<img src={source} alt="Uploaded historical source"/>:<div className="empty-source">Load a source image to begin comparison.</div>}</div>}
      <div className="vector-pane"><div className="pane-label">{mode==='difference'?'DIFFERENCE VIEW · VISUAL AID':'VECTOR RECONSTRUCTION · EDITABLE'}</div>{drawing}</div>
    </div>
    <div className="editor-toolbar">
      <div className="tool-group">{['select','freehand','line','circle','ellipse','rect','diamond'].map(t=><button key={t} className={tool===t?'tool-active':''} onClick={()=>setTool(t)}>{t==='freehand'?'Freehand':t[0].toUpperCase()+t.slice(1)}</button>)}</div>
      <label>Stroke <input type="color" value={stroke} onChange={e=>setStroke(e.target.value)}/></label>
      <label>Width <input type="range" min="0.5" max="8" step="0.25" value={width} onChange={e=>setWidth(+e.target.value)}/></label>
      <button onClick={undo} disabled={!history.length}>Undo</button><button onClick={redo} disabled={!future.length}>Redo</button><button onClick={remove} disabled={!selected}>Delete selected</button><button onClick={()=>setVisible(v=>!v)}>{visible?'Hide':'Show'} vectors</button><button className="export-button" onClick={exportSvg}>Export SVG</button>
    </div>
    <div className="provenance-grid">
      <div><b>Source citation</b><input placeholder="e.g. Sloane MS 3825, folio…"/></div>
      <div><b>Edition / witness</b><input placeholder="Manuscript or printed edition"/></div>
      <div><b>Verification note</b><textarea placeholder="Record uncertain strokes, damage, variants, and corrections…" rows="2"/></div>
    </div>
    <label className="include-source"><input type="checkbox" checked={includeSource} onChange={e=>setIncludeSource(e.target.checked)}/> Embed reference image in exported SVG (normally leave off to preserve source/vector separation)</label>
    <p className="verification-warning">Status: <b>UNVERIFIED RECONSTRUCTION</b>. Overlay and difference views help locate discrepancies, but a human must inspect the source at readable resolution. Do not treat a visual match to a modern edition as proof that it matches the underlying manuscript.</p>
  </section>;
}

function translate(el,dx,dy){if(el.type==='path')return {...el,d:el.d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g,(_,x,y)=>`${+x+dx} ${+y+dy}`)}; if(el.type==='line')return {...el,x1:el.x1+dx,y1:el.y1+dy,x2:el.x2+dx,y2:el.y2+dy}; if(el.type==='circle'||el.type==='ellipse')return {...el,cx:el.cx+dx,cy:el.cy+dy}; if(el.type==='rect')return {...el,x:el.x+dx,y:el.y+dy}; if(el.type==='polygon')return {...el,points:el.points.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g,(_,x,y)=>`${+x+dx},${+y+dy}`)}; return el;}
function serialize(el){const a=`fill="${el.fill||'none'}" stroke="${el.stroke}" stroke-width="${el.width}" stroke-linecap="round" stroke-linejoin="round"`; if(el.type==='path')return `<path d="${el.d}" ${a}/>`; if(el.type==='line')return `<line x1="${el.x1}" y1="${el.y1}" x2="${el.x2}" y2="${el.y2}" ${a}/>`; if(el.type==='circle')return `<circle cx="${el.cx}" cy="${el.cy}" r="${el.r}" ${a}/>`; if(el.type==='ellipse')return `<ellipse cx="${el.cx}" cy="${el.cy}" rx="${el.rx}" ry="${el.ry}" ${a}/>`; if(el.type==='rect')return `<rect x="${el.x}" y="${el.y}" width="${el.w}" height="${el.h}" ${a}/>`; if(el.type==='polygon')return `<polygon points="${el.points}" ${a}/>`; return '';}
