import { memo, useCallback, useMemo, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

const initialRows = ["Prime · 30s", "Late fringe · 15s", "Sports · 30s", "News · 30s", "Kids · 15s", "Lifestyle · 30s"];
type RowProps = { id: number; name: string; selected: boolean; onToggle: (id: number) => void; };
const Row = memo(function Row({ id, name, selected, onToggle }: RowProps) {
  const renders = useRef(0); renders.current += 1;
  return <li className={selected ? "demo-row selected" : "demo-row"}>
    <button onClick={() => onToggle(id)} aria-pressed={selected}><span className="fake-checkbox">{selected ? "✓" : ""}</span>{name}</button>
    <small>render {renders.current}</small>
  </li>;
});

function Panel({ optimized, text, resetKey }: { optimized: boolean; text: string; resetKey: number }) {
  const [selected, setSelected] = useState<Record<number, boolean>>({});
  const panelRenders = useRef(0); panelRenders.current += 1;
  const calcCount = useRef(0);
  const toggle = useCallback((id: number) => setSelected(current => ({ ...current, [id]: !current[id] })), []);
  const naiveToggle = (id: number) => setSelected(current => ({ ...current, [id]: !current[id] }));
  const total = useMemo(() => {
    calcCount.current += 1;
    return Object.values(selected).filter(Boolean).length;
  }, optimized ? [selected] : [selected, text]);
  const handleToggle = optimized ? toggle : naiveToggle;
  return <div className="demo-panel">
    <div className="demo-panel-head"><span className={optimized ? "demo-indicator optimized" : "demo-indicator"} />{optimized ? "OPTIMIZED RENDER" : "NAIVE RENDER"}</div>
    <div className="demo-stats"><div><strong>{panelRenders.current}</strong><small>Panel renders</small></div><div><strong>{calcCount.current}</strong><small>Total recalculations</small></div><div><strong>{total}</strong><small>Rows selected</small></div></div>
    <ul className="demo-rows">{initialRows.map((name, id) => <Row key={`${resetKey}-${id}`} id={id} name={name} selected={!!selected[id]} onToggle={handleToggle} />)}</ul>
    <p className="demo-note">{optimized ? "Memoized rows skip renders when their props remain unchanged." : "Every parent render passes new callback references to rows."}</p>
  </div>;
}

export default function Playground() {
  const [text, setText] = useState("");
  const [resetKey, setResetKey] = useState(0);
  return <section className="section lab-section" id="lab">
    <div className="container">
      <SectionHeading eyebrow="INTERACTIVE ENGINEERING LAB" title="Why re-renders matter, measured live." intro="Type into the field and compare the two panels. Both share the same parent; the counters reveal how memoization and stable callbacks affect child renders." number="04" />
      <div className="lab-shell">
        <div className="lab-controls">
          <label htmlFor="lab-input">TRIGGER A PARENT RE-RENDER</label>
          <input id="lab-input" value={text} onChange={event => setText(event.target.value)} placeholder="Type something here…" />
          <button className="reset-button" onClick={() => { setText(""); setResetKey(value => value + 1); }}>Reset playground ↺</button>
          <div className="lab-explainer"><span className="lab-explainer-icon">i</span><p>Try typing a few characters. Watch the row render counters, then select a row to see how state updates behave.</p></div>
        </div>
        <div className="lab-panels" key={resetKey}>
          <Panel optimized={false} text={text} resetKey={resetKey} />
          <Panel optimized text={text} resetKey={resetKey} />
        </div>
      </div>
      <p className="lab-caveat">This is a small teaching demo, not a production benchmark. At six rows the cost is intentionally subtle; profiling and realistic workloads matter when evaluating optimization.</p>
    </div>
  </section>;
}
