import { useState, useMemo, useEffect, useRef } from "react";

const DESTINATIONS = [
  { id: 1, name: "Raja Ampat", country: "Indonesia", region: "Asia Pacific", type: "Island", temp: 29, budget: 2200, adventure: 85, culture: 40, crowd: 25, duration: 10, tags: ["diving","snorkeling","wildlife"], img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80", color: "#0ea5e9" },
  { id: 2, name: "Bali", country: "Indonesia", region: "Asia Pacific", type: "Island", temp: 28, budget: 1200, adventure: 70, culture: 88, crowd: 90, duration: 7, tags: ["temples","surfing","yoga"], img: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&q=80", color: "#f59e0b" },
  { id: 3, name: "Patagonia", country: "Argentina", region: "South America", type: "Mountains", temp: 8, budget: 3100, adventure: 97, culture: 35, crowd: 20, duration: 14, tags: ["trekking","glaciers","wilderness"], img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", color: "#10b981" },
  { id: 4, name: "Kyoto", country: "Japan", region: "Asia Pacific", type: "City", temp: 16, budget: 2400, adventure: 42, culture: 98, crowd: 78, duration: 6, tags: ["temples","food","gardens"], img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80", color: "#f43f5e" },
  { id: 5, name: "Santorini", country: "Greece", region: "Europe", type: "Island", temp: 25, budget: 3400, adventure: 35, culture: 72, crowd: 95, duration: 5, tags: ["beaches","sunsets","wine"], img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80", color: "#8b5cf6" },
  { id: 6, name: "Machu Picchu", country: "Peru", region: "South America", type: "Mountains", temp: 14, budget: 1900, adventure: 90, culture: 96, crowd: 70, duration: 8, tags: ["ruins","hiking","history"], img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&q=80", color: "#f97316" },
  { id: 7, name: "Iceland", country: "Iceland", region: "Europe", type: "Mountains", temp: 3, budget: 4200, adventure: 93, culture: 55, crowd: 45, duration: 10, tags: ["aurora","geysers","waterfalls"], img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=80", color: "#06b6d4" },
  { id: 8, name: "Marrakech", country: "Morocco", region: "Africa", type: "City", temp: 24, budget: 1100, adventure: 60, culture: 97, crowd: 72, duration: 5, tags: ["souks","food","architecture"], img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=400&q=80", color: "#ec4899" },
  { id: 9, name: "Queenstown", country: "New Zealand", region: "Asia Pacific", type: "Mountains", temp: 12, budget: 3600, adventure: 99, culture: 48, crowd: 55, duration: 7, tags: ["bungee","skiing","fjords"], img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=400&q=80", color: "#22c55e" },
  { id: 10, name: "Maldives", country: "Maldives", region: "Asia Pacific", type: "Island", temp: 30, budget: 5800, adventure: 55, culture: 30, crowd: 30, duration: 7, tags: ["overwater","diving","luxury"], img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80", color: "#0891b2" },
  { id: 11, name: "Lisbon", country: "Portugal", region: "Europe", type: "City", temp: 18, budget: 1600, adventure: 38, culture: 85, crowd: 65, duration: 5, tags: ["trams","fado","seafood"], img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80", color: "#facc15" },
  { id: 12, name: "Tanzania Safari", country: "Tanzania", region: "Africa", type: "Safari", temp: 26, budget: 5500, adventure: 88, culture: 65, crowd: 22, duration: 10, tags: ["wildlife","migration","camping"], img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&q=80", color: "#a16207" },
  { id: 13, name: "Ha Long Bay", country: "Vietnam", region: "Asia Pacific", type: "Island", temp: 23, budget: 900, adventure: 65, culture: 70, crowd: 60, duration: 4, tags: ["kayaking","caves","cruise"], img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=80", color: "#16a34a" },
  { id: 14, name: "Amalfi Coast", country: "Italy", region: "Europe", type: "Coastal", temp: 23, budget: 3800, adventure: 40, culture: 88, crowd: 88, duration: 6, tags: ["cliffs","food","villages"], img: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=400&q=80", color: "#dc2626" },
  { id: 15, name: "Namibia Desert", country: "Namibia", region: "Africa", type: "Desert", temp: 31, budget: 2800, adventure: 82, culture: 52, crowd: 12, duration: 12, tags: ["dunes","stars","isolation"], img: "https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?w=400&q=80", color: "#b45309" },
  { id: 16, name: "Banff", country: "Canada", region: "Americas", type: "Mountains", temp: 5, budget: 2900, adventure: 87, culture: 45, crowd: 60, duration: 7, tags: ["lakes","skiing","wildlife"], img: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=400&q=80", color: "#0284c7" },
];

const MOODS = [
  { id: "adventurer", label: "Thrill Seeker", icon: "⚡", weights: { adventure: 0.6, crowd: -0.3, budget: -0.1 } },
  { id: "culturist", label: "Culture Buff", icon: "🏛", weights: { culture: 0.6, adventure: 0.1, crowd: 0.1 } },
  { id: "escapist", label: "Off-Grid Escape", icon: "🌿", weights: { crowd: -0.7, adventure: 0.2, temp: 0.1 } },
  { id: "luxurist", label: "Luxury & Comfort", icon: "✦", weights: { temp: 0.4, culture: 0.3, crowd: -0.1 } },
];

function scoreDestination(dest, params, mood) {
  const moodWeights = MOODS.find(m => m.id === mood)?.weights || {};
  let score = 0;
  const adv = dest.adventure / 100;
  const cult = dest.culture / 100;
  const remoteness = (100 - dest.crowd) / 100;
  const warmth = Math.min(dest.temp / 35, 1);
  const affordability = 1 - Math.min(dest.budget / 6000, 1);
  score += (adv - 0.5) * (params.adventure / 50 - 1) * 30;
  score += (cult - 0.5) * (params.culture / 50 - 1) * 30;
  score += (remoteness - 0.5) * ((100 - params.crowd) / 50 - 1) * 30;
  score += (warmth - 0.5) * (params.temp / 50 - 1) * 20;
  score += affordability * 20;
  if (moodWeights.adventure) score += dest.adventure * moodWeights.adventure * 0.3;
  if (moodWeights.culture) score += dest.culture * moodWeights.culture * 0.3;
  if (moodWeights.crowd) score += dest.crowd * moodWeights.crowd * 0.3;
  if (moodWeights.temp) score += dest.temp * moodWeights.temp * 1;
  return Math.max(0, Math.min(100, 50 + score));
}

function RadarChart({ dest, size = 120 }) {
  const attrs = [
    { key: "adventure", label: "Adventure", val: dest.adventure },
    { key: "culture", label: "Culture", val: dest.culture },
    { key: "remoteness", label: "Remote", val: 100 - dest.crowd },
    { key: "warmth", label: "Warmth", val: Math.min(dest.temp / 35 * 100, 100) },
    { key: "value", label: "Value", val: (1 - dest.budget / 6000) * 100 },
  ];
  const cx = size / 2, cy = size / 2, r = size * 0.38;
  const n = attrs.length;
  const points = attrs.map((a, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const rr = (a.val / 100) * r;
    return [cx + Math.cos(angle) * rr, cy + Math.sin(angle) * rr];
  });
  const poly = points.map(p => p.join(",")).join(" ");
  const bgPoints = Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  });
  const bgPoly = bgPoints.map(p => p.join(",")).join(" ");
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon points={bgPoly} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
      {[0.33, 0.66].map(f => (
        <polygon key={f} points={bgPoints.map(([x, y]) => [cx + (x - cx) * f, cy + (y - cy) * f].join(",")).join(" ")} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      ))}
      {bgPoints.map(([x, y], i) => (
        <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
      ))}
      <polygon points={poly} fill={dest.color + "55"} stroke={dest.color} strokeWidth="1.5" />
    </svg>
  );
}

function ScatterPlot({ destinations, scored, params, selected, onSelect }) {
  const W = 340, H = 220;
  const pad = { l: 36, r: 16, t: 16, b: 32 };
  const iW = W - pad.l - pad.r;
  const iH = H - pad.t - pad.b;
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <defs>
        <clipPath id="plot-clip">
          <rect x={pad.l} y={pad.t} width={iW} height={iH} />
        </clipPath>
      </defs>
      {[0, 25, 50, 75, 100].map(v => {
        const y = pad.t + iH - (v / 100) * iH;
        return <g key={v}>
          <line x1={pad.l} x2={pad.l + iW} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <text x={pad.l - 4} y={y + 4} fontSize="8" fill="rgba(255,255,255,0.3)" textAnchor="end">{v}</text>
        </g>;
      })}
      {[0, 1500, 3000, 4500, 6000].map(v => {
        const x = pad.l + (v / 6000) * iW;
        return <g key={v}>
          <line x1={x} x2={x} y1={pad.t} y2={pad.t + iH} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <text x={x} y={pad.t + iH + 12} fontSize="8" fill="rgba(255,255,255,0.3)" textAnchor="middle">${(v / 1000).toFixed(0)}k</text>
        </g>;
      })}
      <text x={pad.l - 22} y={pad.t + iH / 2} fontSize="9" fill="rgba(255,255,255,0.4)" transform={`rotate(-90, ${pad.l - 22}, ${pad.t + iH / 2})`} textAnchor="middle">Score</text>
      <text x={pad.l + iW / 2} y={H - 4} fontSize="9" fill="rgba(255,255,255,0.4)" textAnchor="middle">Budget / person</text>
      <g clipPath="url(#plot-clip)">
        {scored.map(({ dest, score }) => {
          const x = pad.l + (dest.budget / 6000) * iW;
          const y = pad.t + iH - (score / 100) * iH;
          const isSel = selected?.id === dest.id;
          return (
            <g key={dest.id} style={{ cursor: "pointer" }} onClick={() => onSelect(dest)}>
              <circle cx={x} cy={y} r={isSel ? 8 : 5} fill={dest.color} opacity={score > 40 ? 1 : 0.3} />
              {isSel && <circle cx={x} cy={y} r={12} fill="none" stroke={dest.color} strokeWidth="1.5" opacity={0.6} />}
              {score > 60 && <text x={x} y={y - 9} fontSize="8" fill="rgba(255,255,255,0.7)" textAnchor="middle">{dest.name.split(" ")[0]}</text>}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default function TravelExplorer() {
  const [mood, setMood] = useState("adventurer");
  const [params, setParams] = useState({ adventure: 70, culture: 50, crowd: 40, temp: 65 });
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("grid");
  const [filterRegion, setFilterRegion] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [animate, setAnimate] = useState(false);

  const scored = useMemo(() => {
    return DESTINATIONS
      .filter(d => (filterRegion === "All" || d.region === filterRegion) && (filterType === "All" || d.type === filterType))
      .map(d => ({ dest: d, score: scoreDestination(d, params, mood) }))
      .sort((a, b) => b.score - a.score);
  }, [params, mood, filterRegion, filterType]);

  const top3 = scored.slice(0, 3);

  useEffect(() => {
    setAnimate(true);
    const t = setTimeout(() => setAnimate(false), 400);
    return () => clearTimeout(t);
  }, [params, mood]);

  const regions = ["All", ...Array.from(new Set(DESTINATIONS.map(d => d.region)))];
  const types = ["All", ...Array.from(new Set(DESTINATIONS.map(d => d.type)))];

  return (
    <div style={{
      background: "#0a0a0f",
      minHeight: "100vh",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      color: "#e8e8f0",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        .dest-card { transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
        .dest-card:hover { transform: translateY(-3px); }
        .dest-card.active { outline: 1.5px solid rgba(255,255,255,0.5); }
        .slider-track { -webkit-appearance: none; appearance: none; height: 3px; border-radius: 2px; outline: none; cursor: pointer; }
        .slider-track::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #e8e8f0; cursor: pointer; }
        .score-bar { transition: width 0.4s cubic-bezier(0.34,1.56,0.64,1); }
        .fade-in { animation: fadeIn 0.35s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .tag { display: inline-block; padding: 2px 8px; border-radius: 2px; font-size: 10px; background: rgba(255,255,255,0.07); margin: 2px; }
        .pill-btn { padding: 4px 12px; border-radius: 2px; font-family: inherit; font-size: 11px; cursor: pointer; border: 0.5px solid rgba(255,255,255,0.2); background: transparent; color: #a0a0b8; transition: all 0.15s; letter-spacing: 0.03em; }
        .pill-btn:hover, .pill-btn.active { background: rgba(255,255,255,0.1); color: #e8e8f0; border-color: rgba(255,255,255,0.4); }
        .mood-btn { padding: 8px 14px; border-radius: 3px; font-family: inherit; font-size: 11px; cursor: pointer; background: transparent; color: #7070a0; border: 0.5px solid rgba(255,255,255,0.1); transition: all 0.2s; letter-spacing: 0.04em; }
        .mood-btn.active { background: rgba(255,255,255,0.08); color: #e8e8f0; border-color: rgba(255,255,255,0.35); }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "0.5px solid rgba(255,255,255,0.08)", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 800, letterSpacing: "-0.02em", color: "#fff" }}>XPLR</span>
          <span style={{ fontSize: "10px", color: "#5050a0", letterSpacing: "0.12em" }}>DESTINATION INTELLIGENCE</span>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          <button className={`pill-btn ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")}>GRID</button>
          <button className={`pill-btn ${view === "scatter" ? "active" : ""}`} onClick={() => setView("scatter")}>SCATTER</button>
          <button className={`pill-btn ${view === "ranked" ? "active" : ""}`} onClick={() => setView("ranked")}>RANKED</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", minHeight: "calc(100vh - 53px)" }}>

        {/* Left Panel — Controls */}
        <div style={{ borderRight: "0.5px solid rgba(255,255,255,0.08)", padding: "20px", overflowY: "auto" }}>
          <div style={{ fontSize: "9px", color: "#5050a0", letterSpacing: "0.14em", marginBottom: "16px" }}>// EXPLORER PARAMETERS</div>

          {/* Mood Selector */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "10px", color: "#7070a0", letterSpacing: "0.1em", marginBottom: "10px" }}>TRAVEL PERSONA</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              {MOODS.map(m => (
                <button key={m.id} className={`mood-btn ${mood === m.id ? "active" : ""}`} onClick={() => setMood(m.id)}>
                  <div style={{ fontSize: "16px", marginBottom: "3px" }}>{m.icon}</div>
                  <div style={{ fontSize: "9px", lineHeight: 1.3 }}>{m.label.toUpperCase()}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "10px", color: "#7070a0", letterSpacing: "0.1em", marginBottom: "12px" }}>PREFERENCE MATRIX</div>
            {[
              { key: "adventure", label: "Adventure", lo: "Relaxed", hi: "Extreme", color: "#f97316" },
              { key: "culture", label: "Culture", lo: "Nature", hi: "History", color: "#8b5cf6" },
              { key: "crowd", label: "Crowds", lo: "Solitude", hi: "Vibrant", color: "#0ea5e9" },
              { key: "temp", label: "Climate", lo: "Arctic", hi: "Tropical", color: "#f43f5e" },
            ].map(sl => (
              <div key={sl.key} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "11px", color: "#a0a0c0" }}>{sl.label}</span>
                  <span style={{ fontSize: "11px", color: sl.color, fontWeight: 500 }}>{params[sl.key]}</span>
                </div>
                <input
                  type="range" min="0" max="100" value={params[sl.key]}
                  className="slider-track"
                  style={{ width: "100%", background: `linear-gradient(to right, ${sl.color} ${params[sl.key]}%, rgba(255,255,255,0.1) ${params[sl.key]}%)` }}
                  onChange={e => setParams(p => ({ ...p, [sl.key]: +e.target.value }))}
                />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "3px" }}>
                  <span style={{ fontSize: "9px", color: "#4040609" }}>{sl.lo}</span>
                  <span style={{ fontSize: "9px", color: "#404060" }}>{sl.hi}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "10px", color: "#7070a0", letterSpacing: "0.1em", marginBottom: "10px" }}>REGION FILTER</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {regions.map(r => (
                <button key={r} className={`pill-btn ${filterRegion === r ? "active" : ""}`} onClick={() => setFilterRegion(r)}>{r}</button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "10px", color: "#7070a0", letterSpacing: "0.1em", marginBottom: "10px" }}>TYPE FILTER</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {types.map(t => (
                <button key={t} className={`pill-btn ${filterType === t ? "active" : ""}`} onClick={() => setFilterType(t)}>{t}</button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)", paddingTop: "16px" }}>
            <div style={{ fontSize: "9px", color: "#5050a0", letterSpacing: "0.1em", marginBottom: "10px" }}>// DATASET STATS</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {[
                { label: "Matching", val: scored.length },
                { label: "Avg Score", val: Math.round(scored.reduce((a, s) => a + s.score, 0) / (scored.length || 1)) },
                { label: "Avg Budget", val: "$" + Math.round(scored.reduce((a, s) => a + s.dest.budget, 0) / (scored.length || 1)).toLocaleString() },
                { label: "Top Region", val: scored.slice(0,3).map(s=>s.dest.region)[0] || "—" },
              ].map(stat => (
                <div key={stat.label} style={{ background: "rgba(255,255,255,0.04)", padding: "8px 10px", borderRadius: "3px" }}>
                  <div style={{ fontSize: "9px", color: "#5050a0", marginBottom: "3px" }}>{stat.label}</div>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "#d0d0e8" }}>{stat.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel — Results */}
        <div style={{ padding: "20px", overflowY: "auto" }}>

          {/* Top 3 Podium */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "9px", color: "#5050a0", letterSpacing: "0.14em", marginBottom: "12px" }}>// TOP MATCHES FOR PERSONA: {MOODS.find(m=>m.id===mood)?.label.toUpperCase()}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
              {top3.map(({ dest, score }, i) => (
                <div
                  key={dest.id}
                  className={`dest-card ${selected?.id === dest.id ? "active" : ""} fade-in`}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `0.5px solid ${i === 0 ? dest.color + "80" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: "4px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                  onClick={() => setSelected(selected?.id === dest.id ? null : dest)}
                >
                  <div style={{ height: "90px", overflow: "hidden", position: "relative" }}>
                    <img src={dest.img} alt={dest.name} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
                    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 40%, #0a0a0f 100%)` }} />
                    <div style={{ position: "absolute", top: "6px", left: "6px", fontSize: "9px", background: "rgba(0,0,0,0.7)", padding: "2px 6px", borderRadius: "2px", letterSpacing: "0.05em" }}>
                      #{i + 1} MATCH
                    </div>
                    <div style={{ position: "absolute", top: "6px", right: "6px", fontSize: "11px", fontWeight: 500, color: dest.color }}>
                      {Math.round(score)}
                    </div>
                  </div>
                  <div style={{ padding: "10px" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "13px", marginBottom: "2px" }}>{dest.name}</div>
                    <div style={{ fontSize: "10px", color: "#6060a0", marginBottom: "8px" }}>{dest.country} · {dest.type}</div>
                    <div style={{ height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", marginBottom: "8px" }}>
                      <div className="score-bar" style={{ height: "100%", width: `${score}%`, background: dest.color, borderRadius: "2px" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "#5050a0" }}>
                      <span>{dest.duration}d trip</span>
                      <span>${dest.budget.toLocaleString()}/person</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: "0.5px solid rgba(255,255,255,0.06)", marginBottom: "20px" }} />

          {/* Grid View */}
          {view === "grid" && (
            <div>
              <div style={{ fontSize: "9px", color: "#5050a0", letterSpacing: "0.14em", marginBottom: "14px" }}>// ALL DESTINATIONS — SORTED BY MATCH SCORE</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "8px" }}>
                {scored.map(({ dest, score }, idx) => (
                  <div
                    key={dest.id}
                    className={`dest-card ${selected?.id === dest.id ? "active" : ""} fade-in`}
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: `0.5px solid rgba(255,255,255,${score > 60 ? 0.12 : 0.05})`,
                      borderRadius: "3px",
                      overflow: "hidden",
                      opacity: score < 25 ? 0.4 : 1,
                      animationDelay: `${idx * 0.02}s`,
                    }}
                    onClick={() => setSelected(selected?.id === dest.id ? null : dest)}
                  >
                    <div style={{ height: "70px", overflow: "hidden", position: "relative" }}>
                      <img src={dest.img} alt={dest.name} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }} />
                      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 30%, #0a0a0f 100%)` }} />
                      <div style={{ position: "absolute", bottom: "4px", right: "6px", fontSize: "12px", fontWeight: 500, color: dest.color }}>
                        {Math.round(score)}
                      </div>
                    </div>
                    <div style={{ padding: "8px" }}>
                      <div style={{ fontSize: "11px", fontWeight: 500, fontFamily: "'Syne',sans-serif", marginBottom: "1px" }}>{dest.name}</div>
                      <div style={{ fontSize: "9px", color: "#5050a0" }}>{dest.country}</div>
                      <div style={{ marginTop: "6px", height: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "1px" }}>
                        <div className="score-bar" style={{ height: "100%", width: `${score}%`, background: dest.color, borderRadius: "1px" }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Scatter View */}
          {view === "scatter" && (
            <div>
              <div style={{ fontSize: "9px", color: "#5050a0", letterSpacing: "0.14em", marginBottom: "14px" }}>// SCORE vs BUDGET — CLICK TO EXPLORE</div>
              <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: "4px", border: "0.5px solid rgba(255,255,255,0.06)", padding: "16px" }}>
                <ScatterPlot destinations={DESTINATIONS} scored={scored} params={params} selected={selected} onSelect={d => setSelected(selected?.id === d.id ? null : d)} />
              </div>
              {selected && (
                <div style={{ marginTop: "12px", background: "rgba(255,255,255,0.03)", border: `0.5px solid ${selected.color}50`, borderRadius: "4px", padding: "12px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "16px", alignItems: "center" }} className="fade-in">
                  <img src={selected.img} alt={selected.name} style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: "3px", opacity: 0.8 }} />
                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "15px" }}>{selected.name}</div>
                    <div style={{ fontSize: "10px", color: "#6060a0", marginBottom: "6px" }}>{selected.country} · {selected.type} · {selected.region}</div>
                    <div style={{ display: "flex", gap: "4px" }}>
                      {selected.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                  <RadarChart dest={selected} size={90} />
                </div>
              )}
            </div>
          )}

          {/* Ranked View */}
          {view === "ranked" && (
            <div>
              <div style={{ fontSize: "9px", color: "#5050a0", letterSpacing: "0.14em", marginBottom: "14px" }}>// FULL RANKING LEDGER</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {scored.map(({ dest, score }, i) => (
                  <div
                    key={dest.id}
                    className={`dest-card fade-in`}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "28px 1fr 140px 70px 60px",
                      gap: "12px",
                      alignItems: "center",
                      padding: "8px 12px",
                      background: selected?.id === dest.id ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                      borderRadius: "3px",
                      border: `0.5px solid ${selected?.id === dest.id ? dest.color + "60" : "rgba(255,255,255,0.04)"}`,
                      opacity: score < 25 ? 0.35 : 1,
                      animationDelay: `${i * 0.015}s`,
                    }}
                    onClick={() => setSelected(selected?.id === dest.id ? null : dest)}
                  >
                    <span style={{ fontSize: "10px", color: "#4040609", textAlign: "right" }}>#{i + 1}</span>
                    <div>
                      <div style={{ fontSize: "12px", fontFamily: "'Syne',sans-serif", fontWeight: 700 }}>{dest.name}</div>
                      <div style={{ fontSize: "9px", color: "#5050a0" }}>{dest.country} · {dest.type}</div>
                    </div>
                    <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px" }}>
                      <div className="score-bar" style={{ height: "100%", width: `${score}%`, background: dest.color, borderRadius: "2px" }} />
                    </div>
                    <span style={{ fontSize: "10px", color: "#6060a0", textAlign: "right" }}>${dest.budget.toLocaleString()}</span>
                    <span style={{ fontSize: "13px", fontWeight: 500, color: dest.color, textAlign: "right" }}>{Math.round(score)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expanded Detail Panel */}
          {selected && view !== "scatter" && (
            <div style={{ marginTop: "20px", background: "rgba(255,255,255,0.03)", border: `0.5px solid ${selected.color}40`, borderRadius: "6px", overflow: "hidden" }} className="fade-in">
              <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", height: "150px" }}>
                <img src={selected.img} alt={selected.name} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }} />
                <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "18px", letterSpacing: "-0.01em" }}>{selected.name}</div>
                    <div style={{ fontSize: "11px", color: "#6060a0", marginBottom: "10px" }}>{selected.country} · {selected.region} · {selected.type}</div>
                    <div style={{ display: "flex", gap: "3px", flexWrap: "wrap" }}>
                      {selected.tags.map(t => <span key={t} className="tag" style={{ borderRadius: "2px", background: selected.color + "22", color: selected.color }}>{t}</span>)}
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px" }}>
                    {[
                      { label: "Adventure", val: selected.adventure },
                      { label: "Culture", val: selected.culture },
                      { label: "Solitude", val: 100 - selected.crowd },
                      { label: "Temp °C", val: selected.temp, raw: true },
                      { label: "Days", val: selected.duration, raw: true },
                    ].map(m => (
                      <div key={m.label} style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "14px", fontWeight: 500, color: selected.color }}>{m.raw ? m.val : m.val + "%"}</div>
                        <div style={{ fontSize: "8px", color: "#5050a0", marginTop: "1px" }}>{m.label.toUpperCase()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ padding: "12px 20px", borderTop: "0.5px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: "20px" }}>
                  <span style={{ fontSize: "11px" }}>
                    <span style={{ color: "#5050a0" }}>BUDGET  </span>
                    <span style={{ color: "#d0d0e8" }}>${selected.budget.toLocaleString()}/person</span>
                  </span>
                  <span style={{ fontSize: "11px" }}>
                    <span style={{ color: "#5050a0" }}>DURATION  </span>
                    <span style={{ color: "#d0d0e8" }}>{selected.duration} days recommended</span>
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "10px", color: "#5050a0" }}>MATCH SCORE</span>
                  <span style={{ fontSize: "20px", fontWeight: 500, color: selected.color }}>
                    {Math.round(scored.find(s => s.dest.id === selected.id)?.score || 0)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
