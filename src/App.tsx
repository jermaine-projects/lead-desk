import { useMemo, useState, type FormEvent } from 'react';
import { SAMPLES } from './samples';
import { triage, type Lead, type Urgency } from './triage';

type Status = 'waiting' | 'approved' | 'dismissed';
interface Item extends Lead { status: Status; reply: string }
interface Entry { id: number; time: string; text: string }
const now = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const RANK: Record<Urgency, number> = { Today: 0, 'This week': 1, 'No rush': 2 };
const start = (): Item[] => SAMPLES.map(s => ({ ...s, status: 'waiting', reply: s.triage.draft }));

export default function App() {
  const [items, setItems] = useState(start);
  const [sel, setSel] = useState('s1');
  const [tab, setTab] = useState<Status>('waiting');
  const [log, setLog] = useState<Entry[]>([{ id: 0, time: now(), text: '5 sample requests sorted and drafted' }]);
  const [form, setForm] = useState(false);
  const shown = useMemo(() => items.filter(i => i.status === tab).sort((a, b) => RANK[a.triage.urgency] - RANK[b.triage.urgency]), [items, tab]);
  const cur = shown.find(i => i.id === sel) ?? shown[0];
  const note = (text: string) => setLog(l => [{ id: l.length, time: now(), text }, ...l]);
  const patch = (id: string, p: Partial<Item>) => setItems(a => a.map(i => (i.id === id ? { ...i, ...p } : i)));
  const count = (s: Status) => items.filter(i => i.status === s).length;

  function decide(status: Status) {
    if (!cur) return;
    patch(cur.id, { status });
    const edited = cur.reply !== cur.triage.draft;
    note(status === 'approved' ? `Reply to ${cur.name} approved${edited ? ' after edits' : ''}` : status === 'dismissed' ? `${cur.name} dismissed, no reply` : `${cur.name} moved back to waiting`);
  }
  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget), name = String(f.get('name')).trim(), text = String(f.get('text')).trim();
    if (!name || !text) return;
    const t = triage(name, text), id = `n${Date.now()}`;
    setItems(a => [...a, { id, name, contact: 'typed in this demo', received: now(), text, triage: t, status: 'waiting', reply: t.draft }]);
    setSel(id); setTab('waiting'); setForm(false); note(`New request from ${name} sorted as ${t.kind.toLowerCase()}`);
  }

  return <>
    <header>
      <div><h1>Lead Desk</h1><p>Requests get sorted and a reply gets drafted. Nothing goes out until a person approves it.</p></div>
      <button className="solid" onClick={() => setForm(f => !f)} aria-expanded={form}>{form ? 'Close' : 'Try your own request'}</button>
    </header>
    {form && <form onSubmit={add}>
      <label>Customer name<input name="name" required maxLength={60} autoFocus /></label>
      <label>What they wrote<textarea name="text" required maxLength={600} rows={3} placeholder="My heater stopped working and we have a new baby at home" /></label>
      <button className="solid">Sort this request</button>
      <small>Typed requests use simple built-in rules, so the demo costs nothing to run. A client build connects this step to an AI model.</small>
    </form>}
    <main>
      <section className="queue" aria-label="Requests">
        <div className="tabs">{(['waiting', 'approved', 'dismissed'] as Status[]).map(s => <button key={s} aria-pressed={tab === s} onClick={() => setTab(s)}>{s[0].toUpperCase() + s.slice(1)} <b>{count(s)}</b></button>)}</div>
        {shown.map(i => <button key={i.id} className="row" aria-current={i.id === cur?.id} onClick={() => { setSel(i.id); if (matchMedia('(max-width:720px)').matches) requestAnimationFrame(() => document.querySelector('article')?.scrollIntoView()); }}>
          <strong>{i.name}</strong><time>{i.received}</time><span>{i.text}</span><em data-u={i.triage.urgency}>{i.triage.urgency}</em><i>{i.triage.kind}</i>
        </button>)}
        {!shown.length && <p className="empty">{tab === 'waiting' ? 'All caught up. Every request has a decision.' : `Nothing ${tab} yet.`}</p>}
      </section>
      {cur ? <article key={cur.id}>
        <div className="who"><h2>{cur.name}</h2><span>{cur.contact}, {cur.received}</span></div>
        <blockquote>{cur.text}</blockquote>
        <dl><div><dt>Type</dt><dd>{cur.triage.kind}</dd></div><div><dt>Answer by</dt><dd>{cur.triage.urgency}</dd></div><div><dt>Still need</dt><dd>{cur.triage.missing.join(', ') || 'Nothing'}</dd></div><div className="wide"><dt>Why</dt><dd>{cur.triage.why}</dd></div></dl>
        {cur.triage.draft ? <label className="draft">Drafted reply{cur.status === 'waiting' && ' (edit anything)'}<textarea id="reply" value={cur.reply} readOnly={cur.status !== 'waiting'} onChange={e => patch(cur.id, { reply: e.target.value })} /></label> : <p className="empty">No reply drafted. This looks like a sales pitch.</p>}
        <div className="acts">{cur.status === 'waiting' ? <>
          {cur.triage.draft && <button className="solid" disabled={!cur.reply.trim()} onClick={() => decide('approved')}>Approve reply</button>}
          <button onClick={() => decide('dismissed')}>Dismiss</button>
          {cur.reply !== cur.triage.draft && <button onClick={() => patch(cur.id, { reply: cur.triage.draft })}>Undo my edits</button>}
        </> : <button onClick={() => decide('waiting')}>Move back to waiting</button>}</div>
      </article> : <article className="done"><h2>{tab === 'waiting' ? 'Inbox clear' : 'Nothing here yet'}</h2><button onClick={() => { setItems(start()); setTab('waiting'); setSel('s1'); note('Demo reset'); }}>Reset the demo</button></article>}
      <aside><h2>Activity</h2><ol aria-live="polite">{log.map(l => <li key={l.id}><time>{l.time}</time>{l.text}</li>)}</ol></aside>
    </main>
    <footer>Concept demo by Autonomyx Solutions. Canyon Air and every customer are invented. Sample sorting and replies were written by an AI model ahead of time. No messages are sent or stored.</footer>
  </>;
}
