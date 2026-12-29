import {useMemo,useState} from 'react';import {auditText,simplify,samples,library} from './lib';
export default function App(){
 const [text,setText]=useState(samples[0].text);const [simple,setSimple]=useState(false);
 const [size,setSize]=useState(20);const [contrast,setContrast]=useState(false);const [spacing,setSpacing]=useState(false);
 const [query,setQuery]=useState('');const [show,setShow]=useState(12);const [saved,setSaved]=useState<number[]>([]);
 const [toast,setToast]=useState('');const [speaking,setSpeaking]=useState(false);
 const shown=simple?simplify(text):text;const audit=useMemo(()=>auditText(shown),[shown]);
 const filtered=library.filter(x=>(x.title+x.tag+x.lang).toLowerCase().includes(query.toLowerCase()));
 const say=(m:string)=>{setToast(m);setTimeout(()=>setToast(''),2600)};
 const speak=()=>{if(speaking){speechSynthesis.cancel();setSpeaking(false);return}const u=new SpeechSynthesisUtterance(shown);u.rate=.92;u.onend=()=>setSpeaking(false);speechSynthesis.speak(u);setSpeaking(true)};
 const copy=async()=>{await navigator.clipboard.writeText(shown);say('Copied — ready to share')};
 const download=()=>{const b=new Blob([`ClearPath report\nScore: ${audit.score}/100 (${audit.grade})\nWords: ${audit.words}\nIssues:\n${audit.issues.join('\n')||'None'}\n\n${shown}`],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='clearpath-report.txt';a.click();say('Report downloaded')};
 return <div className={contrast?'app contrast':'app'}>
 <header><a className="logo" href="#top">Clear<span>Path</span></a><nav><a href="#tool">Tool</a><a href="#library">Library</a><a href="#how">How it works</a></nav><button className="btn small" onClick={()=>document.getElementById('tool')?.scrollIntoView({behavior:'smooth'})}>Try it free</button></header>
 <main id="top">
 <section className="hero"><div><p className="eyebrow">Accessibility, in one click</p><h1>Make any page readable for <em>everyone.</em></h1>
 <p className="lead">Paste a notice, letter or form. ClearPath scores it, simplifies the language, reads it aloud, and reshapes it for low vision, dyslexia and tired eyes.</p>
 <div className="cta"><button className="btn" onClick={()=>document.getElementById('tool')?.scrollIntoView({behavior:'smooth'})}>Make text clear</button><button className="btn ghost" onClick={speak}>{speaking?'Stop reading':'Hear it read aloud'}</button></div>
 <p className="note">Working demo · sample documents clearly labelled · your text never leaves your browser</p></div>
 <div className="scorecard"><p>Readability score</p><strong>{audit.score}</strong><span>/ 100 · {audit.grade}</span><div className="bar"><i style={{width:audit.score+'%'}}/></div><small>{audit.words} words · {audit.sentences} sentences · avg {audit.avgSentence.toFixed(0)} words per sentence</small></div></section>

 <section id="tool" className="tool"><div className="panel">
 <div className="row"><h2>Your text</h2><div>{samples.map(s=><button key={s.title} className="chip" onClick={()=>{setText(s.text);setSimple(false);say(s.title+' loaded')}}>{s.tag}</button>)}</div></div>
 <textarea aria-label="Text to make accessible" value={text} onChange={e=>setText(e.target.value)} rows={7}/>
 <div className="row wrap"><button className="btn" onClick={()=>{setSimple(!simple);say(simple?'Original shown':'Plain language on')}}>{simple?'Show original':'Simplify language'}</button>
 <button className="btn ghost" onClick={speak}>{speaking?'Stop':'Read aloud'}</button>
 <button className="btn ghost" onClick={copy}>Copy clear text</button>
 <button className="btn ghost" onClick={download}>Download report</button></div>
 <div className="controls">
  <label>Text size <input type="range" min={16} max={34} value={size} onChange={e=>setSize(+e.target.value)}/>{size}px</label>
  <button className="chip" aria-pressed={contrast} onClick={()=>setContrast(!contrast)}>High contrast {contrast?'on':'off'}</button>
  <button className="chip" aria-pressed={spacing} onClick={()=>setSpacing(!spacing)}>Wide spacing {spacing?'on':'off'}</button>
 </div>
 <article className="reader" style={{fontSize:size,lineHeight:spacing?2:1.65,letterSpacing:spacing?'.04em':'normal'}}>{shown||'Paste text above and ClearPath will reshape it here.'}</article>
 </div>
 <aside className="panel audit"><h2>Accessibility audit</h2><div className="big">{audit.score}<span>/100</span></div><p className="grade">{audit.grade}</p>
 {audit.wins.map(w=><p key={w} className="win">✓ {w}</p>)}
 {audit.issues.map(w=><p key={w} className="issue">! {w}</p>)}
 <h3>WCAG quick checks</h3><ul><li>✓ Text resizes to 200%+</li><li>✓ Contrast mode available</li><li>✓ Keyboard friendly controls</li><li>✓ Plain-language rewrite</li><li>✓ Read-aloud built in</li></ul>
 <p className="note">Built for the 1.3 billion people living with significant disability — and everyone reading on a phone in bright sun.</p></aside></section>

 <section id="library"><div className="row"><div><p className="eyebrow">Sample library</p><h2>60 everyday documents, scored</h2></div>
 <input className="search" aria-label="Search sample library" placeholder="Search bus, clinic, Hindi…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 <p className="note">Sample data, clearly labelled. Save the ones your community uses most.</p>
 <div className="grid">{filtered.slice(0,show).map(x=><article key={x.id} className="card"><span>{x.tag} · {x.lang}</span><h3>{x.title}</h3><div className="bar"><i style={{width:x.score+'%'}}/></div><p>Score {x.score}/100</p>
 <button className="chip" onClick={()=>{setSaved(saved.includes(x.id)?saved.filter(s=>s!==x.id):[...saved,x.id]);say(saved.includes(x.id)?'Removed':'Saved to your list')}}>{saved.includes(x.id)?'Saved ✓':'Save'}</button></article>)}</div>
 {show<filtered.length&&<button className="btn ghost" onClick={()=>setShow(show+12)}>Load more</button>}</section>

 <section id="how" className="how"><p className="eyebrow">How it works</p><h2>Paste. Score. Simplify. Listen.</h2>
 <div className="grid">{[['1 · Paste','Any notice, letter, form or web text. Nothing is uploaded.'],['2 · Score','Sentence length, hard words and shouting caps become one honest score.'],['3 · Simplify','Bureaucratic words become plain words people actually use.'],['4 · Listen & reshape','Read-aloud, big text, contrast and spacing for every eye.']].map(([t,d])=><article key={t} className="card"><h3>{t}</h3><p>{d}</p></article>)}</div>
 <div className="benefits"><h2>Why it matters</h2><p>Cities, clinics, schools and banks send text millions cannot read. ClearPath turns that wall of words into something a grandmother, a new migrant, or a student with dyslexia can act on — in seconds, for free.</p></div></section>
 </main><footer>ClearPath · Built by Hariom Kushwaha · AWS Amplify Your Ideas · Social Good</footer>
 {toast&&<div className="toast" role="status">{toast}</div>}</div>}
