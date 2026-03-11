import { useState } from "react";

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;600;700;900&family=JetBrains+Mono:wght@300;400;600&display=swap');`;

const style = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #0a0a0a; }
  .app {
    min-height: 100vh;
    background: #0a0a0a;
    color: #f0ede8;
    font-family: 'JetBrains Mono', monospace;
  }
  .header {
    border-bottom: 1px solid #222;
    padding: 20px 40px;
    display: flex;
    align-items: center;
    gap: 16px;
    background: #0d0d0d;
  }
  .logo-mark {
    width: 36px; height: 36px;
    background: #e8401c;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 14px; color: white;
  }
  .logo-text {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 22px; font-weight: 700; letter-spacing: 3px;
    text-transform: uppercase; color: #f0ede8;
  }
  .logo-sub {
    font-size: 10px; letter-spacing: 4px; color: #666;
    text-transform: uppercase; margin-top: 1px;
  }
  .badge {
    margin-left: auto;
    background: #1a1a1a;
    border: 1px solid #333;
    border-radius: 2px;
    padding: 4px 10px;
    font-size: 9px; letter-spacing: 3px; color: #e8401c;
    text-transform: uppercase;
  }
  .main { display: flex; min-height: calc(100vh - 65px); }
  .sidebar {
    width: 340px; min-width: 340px;
    background: #0d0d0d;
    border-right: 1px solid #1e1e1e;
    padding: 32px 28px;
    overflow-y: auto;
  }
  .content { flex: 1; padding: 32px 40px; overflow-y: auto; }
  .section-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 11px; letter-spacing: 4px; text-transform: uppercase;
    color: #e8401c; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;
  }
  .section-title::after { content: ''; flex: 1; height: 1px; background: #1e1e1e; }
  .field { margin-bottom: 20px; }
  .field label {
    display: block;
    font-size: 9px; letter-spacing: 3px; text-transform: uppercase;
    color: #666; margin-bottom: 8px;
  }
  .field-row { display: flex; align-items: center; gap: 8px; }
  .field input {
    width: 100%;
    background: #141414;
    border: 1px solid #252525;
    border-radius: 2px;
    padding: 10px 14px;
    color: #f0ede8;
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    transition: border-color 0.2s;
    outline: none;
  }
  .field input:focus { border-color: #e8401c; }
  .field input::placeholder { color: #333; }
  .field-hint {
    margin-top: 7px;
    font-size: 9px; line-height: 1.65; color: #484848;
    border-left: 2px solid #1e1e1e;
    padding-left: 8px;
  }
  .unit { font-size: 10px; color: #444; white-space: nowrap; min-width: 20px; }
  .select-group { display: flex; gap: 6px; }
  .select-btn {
    flex: 1; padding: 9px 6px;
    background: #141414; border: 1px solid #252525;
    border-radius: 2px; color: #555; font-size: 10px;
    letter-spacing: 1px; text-transform: uppercase;
    cursor: pointer; transition: all 0.15s; font-family: 'JetBrains Mono', monospace;
  }
  .select-btn.active { background: #e8401c22; border-color: #e8401c; color: #e8401c; }
  .select-btn:hover:not(.active) { border-color: #444; color: #888; }
  .analyze-btn {
    width: 100%; margin-top: 24px;
    background: #e8401c; border: none; border-radius: 2px;
    padding: 16px; color: white;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 16px; font-weight: 700; letter-spacing: 4px;
    text-transform: uppercase; cursor: pointer;
    transition: all 0.2s;
  }
  .analyze-btn:hover:not(:disabled) { background: #d03518; }
  .analyze-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .spin-el {
    display: inline-block;
    width: 14px; height: 14px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    vertical-align: middle; margin-right: 8px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .empty-state {
    height: 100%;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 16px; opacity: 0.3;
  }
  .empty-icon { font-size: 64px; }
  .empty-text {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px; letter-spacing: 4px; text-transform: uppercase;
    color: #666; text-align: center;
  }
  .results { animation: fadeIn 0.4s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .bike-viz {
    background: #0d0d0d;
    border: 1px solid #1e1e1e;
    border-radius: 4px;
    padding: 32px;
    margin-bottom: 28px;
    position: relative;
    overflow: hidden;
  }
  .bike-viz::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 60% 50%, #e8401c08 0%, transparent 70%);
    pointer-events: none;
  }
  .viz-label {
    font-size: 9px; letter-spacing: 3px; text-transform: uppercase;
    color: #e8401c; margin-bottom: 20px;
  }
  .metrics-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 12px; margin-bottom: 28px;
  }
  .metric-card {
    background: #0d0d0d;
    border: 1px solid #1e1e1e;
    border-radius: 3px;
    padding: 18px 16px;
    transition: border-color 0.2s;
  }
  .metric-card:hover { border-color: #333; }
  .metric-card.expanded { grid-column: span 3; }
  .metric-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
  .metric-name {
    font-size: 8px; letter-spacing: 3px; text-transform: uppercase;
    color: #555; margin-bottom: 10px;
  }
  .metric-value {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 32px; font-weight: 700; color: #f0ede8;
    line-height: 1;
  }
  .metric-unit { font-size: 12px; color: #666; margin-left: 3px; }
  .metric-status { margin-top: 8px; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; }
  .status-ok { color: #4caf7d; }
  .status-warn { color: #e8a01c; }
  .status-adj { color: #e8401c; }
  .info-toggle {
    background: none; border: 1px solid #2a2a2a;
    border-radius: 2px; padding: 4px 8px;
    font-size: 8px; letter-spacing: 2px; color: #444;
    cursor: pointer; font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase; transition: all 0.15s; white-space: nowrap;
    flex-shrink: 0;
  }
  .info-toggle:hover { color: #e8401c; border-color: #e8401c55; }
  .metric-detail {
    margin-top: 14px; padding-top: 14px;
    border-top: 1px solid #1e1e1e;
    display: grid; grid-template-columns: 1fr 1fr; gap: 20px;
    animation: fadeIn 0.2s ease;
  }
  .detail-label {
    font-size: 8px; letter-spacing: 3px; text-transform: uppercase;
    color: #e8401c; margin-bottom: 6px;
  }
  .detail-text { font-size: 11px; color: #777; line-height: 1.7; }
  .detail-how {
    font-size: 11px; color: #666; line-height: 1.7;
    border-left: 2px solid #e8401c44; padding-left: 10px;
  }
  .angles-row { display: flex; gap: 12px; margin-bottom: 28px; }
  .angle-card {
    flex: 1; background: #0d0d0d;
    border: 1px solid #1e1e1e; border-radius: 3px;
    padding: 16px; text-align: center;
  }
  .angle-val {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 42px; font-weight: 900; color: #e8401c; line-height: 1;
  }
  .angle-deg { font-size: 20px; }
  .angle-name { font-size: 8px; letter-spacing: 3px; text-transform: uppercase; color: #555; margin-top: 6px; }
  .analysis-block {
    background: #0d0d0d; border: 1px solid #1e1e1e;
    border-radius: 3px; padding: 24px; margin-bottom: 16px;
  }
  .analysis-block h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 13px; letter-spacing: 3px; text-transform: uppercase;
    color: #e8401c; margin-bottom: 14px;
  }
  .analysis-text { font-size: 12px; line-height: 1.8; color: #aaa; white-space: pre-wrap; }
  .divider { height: 1px; background: #1e1e1e; margin: 24px 0; }
  .footer-note {
    font-size: 9px; color: #333; letter-spacing: 2px;
    text-transform: uppercase; text-align: center; margin-top: 24px;
  }
  .error-msg { margin-top: 12px; color: #e8401c; font-size: 11px; letter-spacing: 1px; }
  .req-note { margin-top: 8px; font-size: 9px; color: #3a3a3a; letter-spacing: 1px; }
`;

const METRIC_INFO = {
  "Altezza sella": {
    what: "Distanza dal centro del movimento centrale (BB) alla sommità della sella, misurata lungo il tubo sella. È la misura più critica del bike fit: incide direttamente sull'angolo al ginocchio, la potenza e il rischio di infortuni.",
    how: "Allenta il collare reggisella e scorri il piantone su o giù. Regola in step da 3–5mm e pedala qualche minuto dopo ogni variazione. Sella troppo alta = oscillazione del bacino; troppo bassa = dolore anteriore al ginocchio."
  },
  "Arretramento sella": {
    what: "Distanza orizzontale tra il centro del BB e la punta della sella. Determina quanto il corpo è avanti o indietro rispetto ai pedali, influenzando l'equilibrio tra potenza e comfort.",
    how: "Allenta la testa del reggisella e scorri la sella in avanti o indietro sulle guide. Più arretramento = posizione più 'fondista' e meno carico sul quadricipite; meno arretramento = posizione più 'scattante'."
  },
  "Reach": {
    what: "Distanza orizzontale tra il centro del BB e il centro della testa di sterzo. Misura quanto è 'lungo' il telaio. Un reach corretto evita dolori alle spalle, al collo e al polso.",
    how: "Si modifica principalmente cambiando la lunghezza dell'attacco manubrio (stem), disponibile da 60mm a 130mm in step da 10mm. In alternativa si sceglie un telaio con reach diverso oppure un manubrio con reach diverso."
  },
  "Stack": {
    what: "Distanza verticale tra il centro del BB e il centro della testa di sterzo. Determina l'altezza della posizione frontale: stack alto = posizione eretta (più comfort), stack basso = posizione aerodinamica.",
    how: "Aggiungi o rimuovi distanziali (spacer) sotto l'attacco manubrio. Usa un attacco con angolazione positiva (+17°) per alzare il manubrio, negativa (−6°) per abbassarlo. Ogni spacer da 5mm cambia sensibilmente la postura."
  },
  "Drop manubrio": {
    what: "Differenza di quota verticale tra la sommità della sella e il centro del manubrio. Un drop elevato significa postura più aerodinamica ma richiede maggiore flessibilità lombare e degli hamstring.",
    how: "Riduci il drop alzando il manubrio con più spacer o un attacco con angolazione positiva. Aumenta il drop rimuovendo spacer o usando attacchi negativi. Ogni 10mm di spacer corrisponde a circa 8mm di variazione del drop."
  },
  "Lunghezza attacco": {
    what: "Lunghezza dello stem (attacco manubrio), misurata dal centro della testa di sterzo al centro della morsa. Influenza la distanza orizzontale sella–manubrio e la reattività dello sterzo.",
    how: "Sostituisci lo stem con uno di lunghezza diversa (tipicamente da 70 a 130mm in step da 10mm). Stem più corto = bici più reattiva e manovrabile; più lungo = più stabile e aerodinamica. Si abbina sempre alla scelta del reach del telaio."
  }
};

function BikeViz({ angles }) {
  const knee = angles?.knee || 148;
  const torso = angles?.torso || 45;
  const elbow = angles?.elbow || 150;
  return (
    <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto" }}>
      {[...Array(12)].map((_, i) => <line key={"v"+i} x1={i*50} y1={0} x2={i*50} y2={300} stroke="#161616" strokeWidth="1" />)}
      {[...Array(6)].map((_, i) => <line key={"h"+i} x1={0} y1={i*50} x2={600} y2={i*50} stroke="#161616" strokeWidth="1" />)}
      <circle cx={140} cy={220} r={65} fill="none" stroke="#2a2a2a" strokeWidth="2.5" />
      <circle cx={140} cy={220} r={8} fill="#333" />
      <circle cx={460} cy={220} r={65} fill="none" stroke="#2a2a2a" strokeWidth="2.5" />
      <circle cx={460} cy={220} r={8} fill="#333" />
      {[0,45,90,135].map(a => { const r=(a*Math.PI)/180; return <g key={a}><line x1={140+Math.cos(r)*8} y1={220+Math.sin(r)*8} x2={140+Math.cos(r)*63} y2={220+Math.sin(r)*63} stroke="#222" strokeWidth="1"/><line x1={460+Math.cos(r)*8} y1={220+Math.sin(r)*8} x2={460+Math.cos(r)*63} y2={220+Math.sin(r)*63} stroke="#222" strokeWidth="1"/></g>; })}
      <line x1={140} y1={220} x2={295} y2={155} stroke="#333" strokeWidth="3" />
      <line x1={295} y1={155} x2={280} y2={220} stroke="#333" strokeWidth="3" />
      <line x1={295} y1={155} x2={215} y2={220} stroke="#333" strokeWidth="3" />
      <line x1={140} y1={220} x2={280} y2={220} stroke="#333" strokeWidth="2.5" />
      <line x1={295} y1={155} x2={370} y2={148} stroke="#333" strokeWidth="3" />
      <line x1={370} y1={148} x2={380} y2={175} stroke="#333" strokeWidth="5" />
      <line x1={380} y1={175} x2={460} y2={220} stroke="#333" strokeWidth="2.5" />
      <line x1={370} y1={135} x2={390} y2={135} stroke="#e8401c" strokeWidth="3" />
      <line x1={370} y1={135} x2={370} y2={148} stroke="#e8401c" strokeWidth="3" />
      <line x1={275} y1={100} x2={305} y2={100} stroke="#e8401c" strokeWidth="4" strokeLinecap="round" />
      <line x1={290} y1={100} x2={295} y2={155} stroke="#666" strokeWidth="2" />
      <circle cx={280} cy={200} r={10} fill="none" stroke="#444" strokeWidth="2" />
      <line x1={268} y1={205} x2={292} y2={205} stroke="#555" strokeWidth="3" strokeLinecap="round" />
      <circle cx={290} cy={98} r={5} fill="#e8401c" />
      <line x1={290} y1={98} x2={275} y2={180} stroke="#e8401c" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={275} cy={180} r={4} fill="#e8a01c" />
      <line x1={275} y1={180} x2={280} y2={205} stroke="#e8401c" strokeWidth="2.5" strokeLinecap="round" />
      <line x1={290} y1={98} x2={330} y2={55} stroke="#e8401c" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={330} cy={55} r={4} fill="#e8401c" />
      <line x1={330} y1={55} x2={355} y2={90} stroke="#e8401c" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={355} cy={90} r={4} fill="#e8a01c" />
      <line x1={355} y1={90} x2={372} y2={130} stroke="#e8401c" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={330} cy={40} r={14} fill="none" stroke="#e8401c" strokeWidth="2" />
      <text x={255} y={175} fill="#e8a01c" fontSize="11" fontFamily="JetBrains Mono">{knee}°</text>
      <text x={298} y={72} fill="#4caf7d" fontSize="11" fontFamily="JetBrains Mono">{torso}°</text>
      <text x={357} y={85} fill="#4caf7d" fontSize="11" fontFamily="JetBrains Mono">{elbow}°</text>
      <text x={8} y={295} fill="#333" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="2">BIKEFIT AI ENGINE v1.0</text>
    </svg>
  );
}

function MetricCard({ name, value, unit, status, statusLabel }) {
  const [expanded, setExpanded] = useState(false);
  const cls = status === "ok" ? "status-ok" : status === "warn" ? "status-warn" : "status-adj";
  const info = METRIC_INFO[name];
  return (
    <div className={"metric-card" + (expanded ? " expanded" : "")}>
      <div className="metric-top">
        <div>
          <div className="metric-name">{name}</div>
          <div className="metric-value">{value}<span className="metric-unit">{unit}</span></div>
          {statusLabel && <div className={"metric-status " + cls}>{statusLabel}</div>}
        </div>
        {info && (
          <button className="info-toggle" onClick={() => setExpanded(e => !e)}>
            {expanded ? "▲ chiudi" : "▼ info"}
          </button>
        )}
      </div>
      {expanded && info && (
        <div className="metric-detail">
          <div>
            <div className="detail-label">Cos'è</div>
            <div className="detail-text">{info.what}</div>
          </div>
          <div>
            <div className="detail-label">Come si modifica</div>
            <div className="detail-how">{info.how}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [form, setForm] = useState({
    height: "", inseam: "", torso: "", arm: "", shoulder: "", foot: "",
    flexibility: "media", experience: "intermedio", discipline: "granfondo", position: "bilanciata"
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const buildPrompt = () => `Sei un esperto biomeccanico e bike fitter professionista. Analizza queste misure e fornisci una posizione biomeccanica ottimale per bici da corsa.

MISURE ATLETA:
- Altezza: ${form.height} cm
- Cavallo (gamba interna): ${form.inseam} cm
- Lunghezza busto: ${form.torso} cm
- Lunghezza braccio: ${form.arm} cm
- Larghezza spalle: ${form.shoulder || "non fornita"} cm
- Lunghezza piede: ${form.foot || "non fornita"} cm
- Flessibilità: ${form.flexibility}
- Esperienza: ${form.experience}
- Disciplina: ${form.discipline}
- Posizione: ${form.position}

Rispondi SOLO con JSON puro, senza markdown, senza backtick, senza testo aggiuntivo:
{"saddleHeight":820,"saddleSetback":55,"reach":380,"stack":540,"handlebarDrop":60,"stemLength":100,"angles":{"knee":145,"torso":42,"elbow":155,"saddle":1},"frameSize":"M","frameSizeCm":54,"analysis":{"postura":"...","sella":"...","manubrio":"...","attenzioni":"..."},"statuses":{"saddleHeight":"ok","reach":"ok","stack":"ok"}}

Sostituisci i valori con quelli calcolati per questo atleta specifico. I valori nell'esempio sono solo placeholder.`;

  const analyze = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Errore server");
      const match = data.result?.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("no json");
      setResult(JSON.parse(match[0]));
    } catch {
      setError("Errore nell'analisi. Controlla le misure e riprova.");
    }
    setLoading(false);
  };

  const canAnalyze = form.height && form.inseam && form.torso && form.arm;

  return (
    <>
      <style>{FONT}{style}</style>
      <div className="app">
        <header className="header">
          <div className="logo-mark">BF</div>
          <div>
            <div className="logo-text">BikeFit AI</div>
            <div className="logo-sub">Biomechanical Position Engine</div>
          </div>
          <div className="badge">Powered by Claude</div>
        </header>

        <div className="main">
          <aside className="sidebar">
            <div className="section-title">Misure corporee</div>

            <div className="field">
              <label>Altezza totale *</label>
              <div className="field-row">
                <input type="number" placeholder="175" value={form.height} onChange={e => set("height", e.target.value)} />
                <span className="unit">cm</span>
              </div>
              <div className="field-hint">Senza scarpe, schiena dritta al muro. Appoggia un libro orizzontale sulla testa e segna il punto.</div>
            </div>

            <div className="field">
              <label>Cavallo (gamba interna) *</label>
              <div className="field-row">
                <input type="number" placeholder="82" value={form.inseam} onChange={e => set("inseam", e.target.value)} />
                <span className="unit">cm</span>
              </div>
              <div className="field-hint">In piedi senza scarpe, premi un libro tra le gambe verso l'inguine (come il sellino). Misura dal pavimento alla costa superiore del libro.</div>
            </div>

            <div className="field">
              <label>Lunghezza busto *</label>
              <div className="field-row">
                <input type="number" placeholder="58" value={form.torso} onChange={e => set("torso", e.target.value)} />
                <span className="unit">cm</span>
              </div>
              <div className="field-hint">Seduto su una sedia, misura dalla seduta fino alla 7ª vertebra cervicale — la protuberanza ossea in fondo al collo quando pieghi la testa in avanti.</div>
            </div>

            <div className="field">
              <label>Lunghezza braccio *</label>
              <div className="field-row">
                <input type="number" placeholder="62" value={form.arm} onChange={e => set("arm", e.target.value)} />
                <span className="unit">cm</span>
              </div>
              <div className="field-hint">Braccio disteso di lato a 90°. Misura dalla punta della spalla (testa dell'omero) fino al polso. Non includere la mano.</div>
            </div>

            <div className="field">
              <label>Larghezza spalle</label>
              <div className="field-row">
                <input type="number" placeholder="40" value={form.shoulder} onChange={e => set("shoulder", e.target.value)} />
                <span className="unit">cm</span>
              </div>
              <div className="field-hint">Distanza tra i due acromion (punte ossee esterne delle spalle). Determina la larghezza ideale del manubrio da acquistare.</div>
            </div>

            <div className="field">
              <label>Lunghezza piede</label>
              <div className="field-row">
                <input type="number" placeholder="27" value={form.foot} onChange={e => set("foot", e.target.value)} />
                <span className="unit">cm</span>
              </div>
              <div className="field-hint">Appoggia il piede su carta, traccia il profilo e misura dal tallone alla punta del dito più lungo. Influenza la posizione del tacchetto sulla scarpa.</div>
            </div>

            <div className="divider" />
            <div className="section-title">Profilo atleta</div>

            <div className="field">
              <label>Flessibilità</label>
              <div className="select-group">
                {["bassa","media","alta"].map(v => (
                  <button key={v} className={"select-btn" + (form.flexibility===v?" active":"")} onClick={() => set("flexibility",v)}>{v}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Esperienza</label>
              <div className="select-group">
                {["principiante","intermedio","esperto"].map(v => (
                  <button key={v} className={"select-btn" + (form.experience===v?" active":"")} onClick={() => set("experience",v)}>{v}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Disciplina</label>
              <div className="select-group">
                {["granfondo","criterium","crono"].map(v => (
                  <button key={v} className={"select-btn" + (form.discipline===v?" active":"")} onClick={() => set("discipline",v)}>{v}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Posizione</label>
              <div className="select-group">
                {["comfort","bilanciata","aggressiva"].map(v => (
                  <button key={v} className={"select-btn" + (form.position===v?" active":"")} onClick={() => set("position",v)}>{v}</button>
                ))}
              </div>
            </div>

            <button className="analyze-btn" disabled={!canAnalyze || loading} onClick={analyze}>
              {loading ? <><span className="spin-el" />Analisi in corso...</> : "▶ Analizza posizione"}
            </button>
            {!canAnalyze && <div className="req-note">* Campi obbligatori</div>}
            {error && <div className="error-msg">{error}</div>}
          </aside>

          <main className="content">
            {!result && !loading && (
              <div className="empty-state">
                <div className="empty-icon">🚴</div>
                <div className="empty-text">Inserisci le misure corporee<br/>e avvia l'analisi</div>
              </div>
            )}
            {loading && (
              <div className="empty-state" style={{opacity:1}}>
                <div className="empty-icon" style={{animation:"spin 2s linear infinite",display:"inline-block"}}>⚙️</div>
                <div className="empty-text" style={{color:"#e8401c",opacity:1}}>Calcolo biomeccanico in corso...</div>
              </div>
            )}
            {result && (
              <div className="results">
                <div className="bike-viz">
                  <div className="viz-label">Visualizzazione posizione</div>
                  <BikeViz angles={result.angles} />
                </div>

                <div className="angles-row">
                  {[
                    {val: result.angles?.knee, label: "Angolo ginocchio"},
                    {val: result.angles?.torso, label: "Inclinazione busto"},
                    {val: result.angles?.elbow, label: "Angolo gomito"},
                    {val: result.angles?.saddle, label: "Inclinaz. sella"},
                  ].map(({val, label}) => (
                    <div className="angle-card" key={label}>
                      <div className="angle-val">{val}<span className="angle-deg">°</span></div>
                      <div className="angle-name">{label}</div>
                    </div>
                  ))}
                </div>

                <div className="section-title">Misure telaio</div>
                <div className="metrics-grid">
                  <MetricCard name="Altezza sella" value={result.saddleHeight} unit="mm" status={result.statuses?.saddleHeight||"ok"} statusLabel="Ottimale" />
                  <MetricCard name="Arretramento sella" value={result.saddleSetback} unit="mm" status="ok" statusLabel="Corretto" />
                  <MetricCard name="Reach" value={result.reach} unit="mm" status={result.statuses?.reach||"ok"} statusLabel="Verificare" />
                  <MetricCard name="Stack" value={result.stack} unit="mm" status={result.statuses?.stack||"ok"} statusLabel="Ottimale" />
                  <MetricCard name="Drop manubrio" value={result.handlebarDrop} unit="mm" status="ok" statusLabel="Corretto" />
                  <MetricCard name="Lunghezza attacco" value={result.stemLength} unit="mm" status="ok" statusLabel="Verificare" />
                </div>

                <div className="section-title">Taglia telaio consigliata</div>
                <div style={{marginBottom:28,display:"flex",gap:12,alignItems:"center"}}>
                  <div style={{background:"#e8401c22",border:"1px solid #e8401c",borderRadius:3,padding:"12px 24px"}}>
                    <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:48,fontWeight:900,color:"#e8401c"}}>{result.frameSize}</span>
                  </div>
                  <div>
                    <div style={{fontSize:11,color:"#666",letterSpacing:2,textTransform:"uppercase"}}>Taglia tradizionale</div>
                    <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:36,fontWeight:700}}>{result.frameSizeCm} cm</div>
                  </div>
                </div>

                <div className="section-title">Analisi dettagliata</div>
                {result.analysis && Object.entries({
                  "🧍 Postura generale": result.analysis.postura,
                  "🪑 Regolazione sella": result.analysis.sella,
                  "🤝 Manubrio & reach": result.analysis.manubrio,
                  "⚠️ Note & attenzioni": result.analysis.attenzioni,
                }).map(([title, text]) => text && (
                  <div className="analysis-block" key={title}>
                    <h3>{title}</h3>
                    <div className="analysis-text">{text}</div>
                  </div>
                ))}

                <div className="footer-note">
                  BikeFit AI — I risultati sono indicativi. Si consiglia verifica con bike fitter certificato.
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
