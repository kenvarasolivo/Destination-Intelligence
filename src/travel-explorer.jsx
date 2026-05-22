import { useState, useMemo, useEffect } from "react";

const DESTINATIONS = [
  // Islands & Nature
  { id: 1,  name: "Raja Ampat",    country: "Indonesia",  region: "Asia",         type: "Island",    temp: 29, budget: 2200, adventure: 85, culture: 40, crowd: 20, duration: 10, tags: ["diving","snorkeling","wildlife"],    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=85", color: "#38bdf8" },
  { id: 2,  name: "Bali",          country: "Indonesia",  region: "Asia",         type: "Island",    temp: 28, budget: 1200, adventure: 70, culture: 88, crowd: 82, duration: 7,  tags: ["temples","surfing","yoga"],         img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=85", color: "#fb923c" },
  { id: 3,  name: "Maldives",      country: "Maldives",   region: "Asia",         type: "Island",    temp: 30, budget: 5800, adventure: 55, culture: 30, crowd: 28, duration: 7,  tags: ["overwater","diving","luxury"],      img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85", color: "#06b6d4" },
  { id: 4,  name: "Ha Long Bay",   country: "Vietnam",    region: "Asia",         type: "Island",    temp: 23, budget: 900,  adventure: 65, culture: 70, crowd: 55, duration: 4,  tags: ["kayaking","caves","cruise"],        img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=85", color: "#4ade80" },
  { id: 5,  name: "Santorini",     country: "Greece",     region: "Europe",       type: "Island",    temp: 25, budget: 3400, adventure: 35, culture: 75, crowd: 90, duration: 5,  tags: ["sunsets","wine","views"],           img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=85", color: "#a78bfa" },
  // Mountains & Nature
  { id: 6,  name: "Patagonia",     country: "Argentina",  region: "Americas",     type: "Mountain",  temp: 8,  budget: 3100, adventure: 97, culture: 35, crowd: 18, duration: 14, tags: ["trekking","glaciers","wilderness"], img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85", color: "#34d399" },
  { id: 7,  name: "Iceland",       country: "Iceland",    region: "Europe",       type: "Mountain",  temp: 3,  budget: 4200, adventure: 93, culture: 55, crowd: 42, duration: 10, tags: ["aurora","geysers","waterfalls"],    img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=85", color: "#7dd3fc" },
  { id: 8,  name: "Machu Picchu",  country: "Peru",       region: "Americas",     type: "Mountain",  temp: 14, budget: 1900, adventure: 90, culture: 96, crowd: 68, duration: 8,  tags: ["ruins","hiking","history"],         img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=85", color: "#fbbf24" },
  { id: 9,  name: "Banff",         country: "Canada",     region: "Americas",     type: "Mountain",  temp: 5,  budget: 2900, adventure: 87, culture: 45, crowd: 58, duration: 7,  tags: ["lakes","skiing","wildlife"],        img: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=85", color: "#60a5fa" },
  { id: 10, name: "Queenstown",    country: "New Zealand",region: "Asia",         type: "Mountain",  temp: 12, budget: 3600, adventure: 99, culture: 48, crowd: 52, duration: 7,  tags: ["bungee","skiing","fjords"],         img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=85", color: "#86efac" },
  // Cities — classic
  { id: 11, name: "Tokyo",         country: "Japan",      region: "Asia",         type: "City",      temp: 16, budget: 2800, adventure: 62, culture: 99, crowd: 92, duration: 8,  tags: ["food","anime","tech","neon"],       img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=85", color: "#f472b6" },
  { id: 12, name: "Kyoto",         country: "Japan",      region: "Asia",         type: "City",      temp: 16, budget: 2400, adventure: 42, culture: 98, crowd: 75, duration: 6,  tags: ["temples","gardens","zen"],          img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=85", color: "#f87171" },
  { id: 13, name: "Paris",         country: "France",     region: "Europe",       type: "City",      temp: 15, budget: 3200, adventure: 30, culture: 99, crowd: 94, duration: 5,  tags: ["art","food","romance","fashion"],   img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=85", color: "#e879f9" },
  { id: 14, name: "London",        country: "UK",         region: "Europe",       type: "City",      temp: 12, budget: 3600, adventure: 32, culture: 97, crowd: 88, duration: 5,  tags: ["museums","pubs","history","parks"], img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=85", color: "#a3e635" },
  { id: 15, name: "Berlin",        country: "Germany",    region: "Europe",       type: "City",      temp: 11, budget: 1800, adventure: 45, culture: 90, crowd: 70, duration: 4,  tags: ["nightlife","art","history","tech"],  img: "https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?w=800&q=85", color: "#fb923c" },
  { id: 16, name: "New York",      country: "USA",        region: "Americas",     type: "City",      temp: 14, budget: 4100, adventure: 50, culture: 96, crowd: 98, duration: 5,  tags: ["skyline","food","culture","energy"], img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=85", color: "#fbbf24" },
  { id: 17, name: "Rome",          country: "Italy",      region: "Europe",       type: "City",      temp: 20, budget: 2600, adventure: 35, culture: 99, crowd: 90, duration: 5,  tags: ["ruins","food","baroque","piazzas"], img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=85", color: "#fb7185" },
  { id: 18, name: "Jakarta",       country: "Indonesia",  region: "Asia",         type: "City",      temp: 29, budget: 900,  adventure: 48, culture: 82, crowd: 95, duration: 4,  tags: ["street food","culture","malls"],    img: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800&q=85", color: "#34d399" },
  // Cultural & Safari
  { id: 19, name: "Marrakech",     country: "Morocco",    region: "Africa",       type: "City",      temp: 24, budget: 1100, adventure: 60, culture: 97, crowd: 70, duration: 5,  tags: ["souks","food","architecture"],      img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=85", color: "#fb923c" },
  { id: 20, name: "Tanzania",      country: "Tanzania",   region: "Africa",       type: "Safari",    temp: 26, budget: 5500, adventure: 88, culture: 65, crowd: 20, duration: 10, tags: ["wildlife","migration","camping"],   img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=85", color: "#d97706" },
  { id: 21, name: "Namibia",       country: "Namibia",    region: "Africa",       type: "Desert",    temp: 31, budget: 2800, adventure: 82, culture: 52, crowd: 10, duration: 12, tags: ["dunes","stars","isolation"],        img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=85", color: "#f59e0b" },
  { id: 22, name: "Amalfi Coast",  country: "Italy",      region: "Europe",       type: "Coastal",   temp: 23, budget: 3800, adventure: 40, culture: 88, crowd: 85, duration: 6,  tags: ["cliffs","food","villages"],         img: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=800&q=85", color: "#38bdf8" },
  { id: 23, name: "Lisbon",        country: "Portugal",   region: "Europe",       type: "City",      temp: 18, budget: 1600, adventure: 38, culture: 85, crowd: 62, duration: 5,  tags: ["trams","fado","seafood","tiles"],   img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=85", color: "#facc15" },
];

const MOODS = [
  { id: "thrill",   label: "Thrill Seeker",   sub: "Extreme & remote",    weights: { adventure: 0.7, crowd: -0.5 } },
  { id: "culture",  label: "Culture Buff",    sub: "History & art",       weights: { culture: 0.7, adventure: 0.1 } },
  { id: "escape",   label: "Off-Grid",        sub: "Solitude & nature",   weights: { crowd: -0.8, adventure: 0.2 } },
  { id: "city",     label: "City Explorer",   sub: "Urban energy",        weights: { culture: 0.4, crowd: 0.3 } },
  { id: "luxury",   label: "Luxury",          sub: "Premium & comfort",   weights: { temp: 0.5, budget: -0.1 } },
];

const REGIONS = ["All", "Asia", "Europe", "Americas", "Africa"];
const TYPES   = ["All", "City", "Island", "Mountain", "Coastal", "Safari", "Desert"];

function score(dest, params, moodId) {
  const m = MOODS.find(x => x.id === moodId)?.weights || {};
  let s = 50;
  s += (dest.adventure / 100 - params.adventure / 100) * -20;
  s += (dest.culture / 100 - params.culture / 100) * -20;
  s += ((100 - dest.crowd) / 100 - (100 - params.crowd) / 100) * -15;
  s += (dest.temp / 35 - params.temp / 35) * -12;
  s += ((6000 - dest.budget) / 6000) * 15;
  if (m.adventure) s += dest.adventure * m.adventure * 0.25;
  if (m.culture)   s += dest.culture   * m.culture   * 0.25;
  if (m.crowd)     s += dest.crowd     * m.crowd     * 0.25;
  if (m.temp)      s += dest.temp      * m.temp      * 0.8;
  if (m.budget)    s += dest.budget    * m.budget    * 0.005;
  return Math.max(10, Math.min(99, Math.round(s)));
}

export default function App() {
  const [mood, setMood]         = useState("culture");
  const [region, setRegion]     = useState("All");
  const [type, setType]         = useState("All");
  const [selected, setSelected] = useState(null);
  const [params, setParams]     = useState({ adventure: 50, culture: 70, crowd: 40, temp: 60 });
  const [hovered, setHovered]   = useState(null);

  const scored = useMemo(() => {
    return DESTINATIONS
      .filter(d => (region === "All" || d.region === region) && (type === "All" || d.type === type))
      .map(d => ({ dest: d, score: score(d, params, mood) }))
      .sort((a, b) => b.score - a.score);
  }, [mood, region, type, params]);

  const hero = selected || scored[0]?.dest;

  return (
    <div style={{ background: "#080808", minHeight: "100vh", color: "#e8e6e0", fontFamily: "'Barlow', sans-serif", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;1,300&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .nav-link { font-size: 11px; letter-spacing: 0.12em; color: #666; cursor: pointer; padding: 4px 0; border-bottom: 1px solid transparent; transition: color 0.2s, border-color 0.2s; }
        .nav-link:hover, .nav-link.active { color: #e8e6e0; border-color: #e74c3c; }
        .chip { display: inline-block; padding: 3px 12px; border-radius: 1px; font-size: 10px; letter-spacing: 0.1em; cursor: pointer; border: 0.5px solid #2a2a2a; color: #555; transition: all 0.15s; background: transparent; font-family: 'Barlow', sans-serif; }
        .chip:hover { color: #aaa; border-color: #444; }
        .chip.on  { color: #e8e6e0; border-color: #e8e6e0; background: rgba(232,230,224,0.06); }
        .mood-card { cursor: pointer; padding: 12px; border: 0.5px solid #1e1e1e; border-radius: 2px; transition: all 0.2s; }
        .mood-card:hover { border-color: #333; background: rgba(255,255,255,0.03); }
        .mood-card.on { border-color: #e74c3c; background: rgba(231,76,60,0.06); }
        .dest-tile { cursor: pointer; transition: transform 0.25s; flex-shrink: 0; }
        .dest-tile:hover { transform: scale(1.02); }
        .dest-tile.on { outline: 1.5px solid rgba(255,255,255,0.5); outline-offset: 2px; }
        .slider { -webkit-appearance: none; width: 100%; height: 2px; background: #222; outline: none; cursor: pointer; border-radius: 1px; }
        .slider::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%; background: #e74c3c; cursor: pointer; }
        .fade { animation: fd 0.3s ease; } @keyframes fd { from { opacity:0; transform: translateY(6px); } to { opacity:1; transform: translateY(0); } }
        .stat-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; background: rgba(0,0,0,0.5); border: 0.5px solid #1e1e1e; font-size: 11px; color: #888; }
        .bar-bg { height: 2px; background: #1e1e1e; border-radius: 1px; flex: 1; }
        .bar-fill { height: 100%; border-radius: 1px; transition: width 0.4s cubic-bezier(0.34,1.2,0.64,1); }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────── */}
      <div style={{ position: "relative", height: "100vh", minHeight: 520 }}>
        {hero && (
          <img
            key={hero.id}
            src={hero.img}
            alt={hero.name}
            className="fade"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.55 }}
          />
        )}
        {/* gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(8,8,8,0.92) 30%, rgba(8,8,8,0.2) 70%, rgba(8,8,8,0.1) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #080808 0%, transparent 40%)" }} />

        {/* NAV */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#e74c3c" }} />
            <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: "0.15em", color: "#e8e6e0" }}>Destination intelligence</span>
          </div>
          <div style={{ display: "flex", gap: "28px" }}>
            {REGIONS.filter(r => r !== "All").map(r => (
              <span key={r} className={`nav-link ${region === r ? "active" : ""}`} onClick={() => setRegion(region === r ? "All" : r)}>
                {r.toUpperCase()}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 11, color: "#444", letterSpacing: "0.08em" }}>{scored.length} DESTINATIONS</span>
        </div>

        {/* HERO TEXT */}
        {hero && (
          <div style={{ position: "absolute", bottom: "200px", left: "40px", maxWidth: "520px" }} className="fade" key={hero.id + "txt"}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#e74c3c", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <span>#{scored.findIndex(s => s.dest.id === hero.id) + 1} MATCH</span>
              <span style={{ color: "#333" }}>·</span>
              <span style={{ color: "#555" }}>{hero.type.toUpperCase()} · {hero.region.toUpperCase()}</span>
            </div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: "clamp(52px, 8vw, 88px)", lineHeight: 0.92, letterSpacing: "0.02em", color: "#fff", textShadow: "0 2px 40px rgba(0,0,0,0.6)" }}>
              {hero.name.toUpperCase()}
            </div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 14, letterSpacing: "0.05em" }}>{hero.country}</div>
            <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {hero.tags.map(t => (
                <span key={t} style={{ fontSize: 10, padding: "4px 10px", border: "0.5px solid #2a2a2a", color: "#666", letterSpacing: "0.08em" }}>{t.toUpperCase()}</span>
              ))}
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
              {[
                { l: "ADVENTURE", v: hero.adventure },
                { l: "CULTURE", v: hero.culture },
                { l: "SOLITUDE", v: 100 - hero.crowd },
              ].map(({ l, v }) => (
                <div key={l} style={{ minWidth: 90 }}>
                  <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.1em", marginBottom: 5 }}>{l}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div className="bar-bg"><div className="bar-fill" style={{ width: `${v}%`, background: hero.color }} /></div>
                    <span style={{ fontSize: 10, color: "#666", minWidth: 26 }}>{v}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
              <div className="stat-pill"><span style={{ color: "#e8e6e0" }}>${hero.budget.toLocaleString()}</span><span>/person</span></div>
              <div className="stat-pill"><span style={{ color: "#e8e6e0" }}>{hero.duration}d</span><span>recommended</span></div>
              <div className="stat-pill"><span style={{ color: "#e8e6e0" }}>{hero.temp}°C</span></div>
            </div>
          </div>
        )}

        {/* MATCH SCORE badge */}
        {hero && (
          <div style={{ position: "absolute", top: 80, right: 40, textAlign: "right" }}>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 64, color: hero.color, lineHeight: 1, opacity: 0.9 }}>
              {scored.find(s => s.dest.id === hero.id)?.score}
            </div>
            <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.15em" }}>MATCH SCORE</div>
          </div>
        )}
      </div>

      {/* ── DESTINATION STRIP ─────────────────────────────── */}
      <div style={{ background: "#080808", padding: "32px 0" }}>
        {/* Filter chips */}
        <div style={{ padding: "0 40px 20px", display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 9, color: "#333", letterSpacing: "0.12em", marginRight: 4 }}>TYPE</span>
          {TYPES.map(t => <button key={t} className={`chip ${type === t ? "on" : ""}`} onClick={() => setType(t)}>{t.toUpperCase()}</button>)}
          <div style={{ width: 1, height: 14, background: "#1e1e1e", margin: "0 6px" }} />
          <span style={{ fontSize: 9, color: "#333", letterSpacing: "0.12em", marginRight: 4 }}>REGION</span>
          {REGIONS.map(r => <button key={r} className={`chip ${region === r ? "on" : ""}`} onClick={() => setRegion(r)}>{r.toUpperCase()}</button>)}
        </div>

        {/* Horizontal scroll strip */}
        <div style={{ display: "flex", gap: "10px", overflowX: "auto", padding: "0 40px 8px", scrollbarWidth: "thin" }}>
          {scored.map(({ dest, score: sc }, i) => (
            <div
              key={dest.id}
              className={`dest-tile ${selected?.id === dest.id ? "on" : ""}`}
              style={{ width: 200, height: 260, borderRadius: 2, overflow: "hidden", position: "relative", flexShrink: 0 }}
              onClick={() => setSelected(selected?.id === dest.id ? null : dest)}
            >
              <img src={dest.img} alt={dest.name} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: sc > 50 ? 0.85 : 0.4, transition: "opacity 0.3s" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 55%)" }} />
              {/* rank */}
              <div style={{ position: "absolute", top: 10, left: 12, fontFamily: "'Bebas Neue'", fontSize: 13, color: "#555", letterSpacing: "0.1em" }}>
                #{String(i + 1).padStart(2, "0")}
              </div>
              {/* score */}
              <div style={{ position: "absolute", top: 8, right: 10, fontFamily: "'Bebas Neue'", fontSize: 24, color: dest.color, opacity: sc > 50 ? 1 : 0.4 }}>
                {sc}
              </div>
              {/* info */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 14px" }}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 20, letterSpacing: "0.04em", color: "#fff", lineHeight: 1 }}>{dest.name}</div>
                <div style={{ fontSize: 10, color: "#888", marginTop: 3, letterSpacing: "0.06em" }}>{dest.country}</div>
                <div style={{ marginTop: 8, height: 2, background: "#111", borderRadius: 1 }}>
                  <div style={{ height: "100%", width: `${sc}%`, background: dest.color, borderRadius: 1, transition: "width 0.5s cubic-bezier(0.34,1.2,0.64,1)" }} />
                </div>
                <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between", fontSize: 9, color: "#444" }}>
                  <span>{dest.type}</span>
                  <span>${(dest.budget / 1000).toFixed(1)}k</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SWIPE hint */}
        <div style={{ padding: "8px 40px", fontSize: 9, color: "#2a2a2a", letterSpacing: "0.15em" }}>SWIPE →</div>
      </div>

      {/* ── CONTROL PANEL ─────────────────────────────────── */}
      <div style={{ padding: "40px", borderTop: "0.5px solid #111" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>

          {/* Persona */}
          <div>
            <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.14em", marginBottom: 16 }}>// TRAVEL PERSONA</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {MOODS.map(m => (
                <div key={m.id} className={`mood-card ${mood === m.id ? "on" : ""}`} onClick={() => setMood(m.id)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.04em" }}>{m.label}</div>
                      <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>{m.sub}</div>
                    </div>
                    {mood === m.id && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#e74c3c", flexShrink: 0 }} />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div>
            <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.14em", marginBottom: 16 }}>// PREFERENCE MATRIX</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { key: "adventure", label: "Adventure Level", lo: "Relaxed", hi: "Extreme",  color: "#f97316" },
                { key: "culture",   label: "Culture Weight",  lo: "Nature",  hi: "Heritage", color: "#a78bfa" },
                { key: "crowd",     label: "Crowd Tolerance", lo: "Solitude",hi: "Vibrant",  color: "#38bdf8" },
                { key: "temp",      label: "Climate",         lo: "Arctic",  hi: "Tropical", color: "#e74c3c" },
              ].map(sl => (
                <div key={sl.key}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 11, color: "#888", letterSpacing: "0.04em" }}>{sl.label}</span>
                    <span style={{ fontSize: 11, color: sl.color, fontWeight: 500 }}>{params[sl.key]}</span>
                  </div>
                  <input
                    type="range" min={0} max={100} value={params[sl.key]} step={1}
                    className="slider"
                    style={{ accentColor: sl.color }}
                    onChange={e => setParams(p => ({ ...p, [sl.key]: +e.target.value }))}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 9, color: "#333", letterSpacing: "0.06em" }}>
                    <span>{sl.lo.toUpperCase()}</span><span>{sl.hi.toUpperCase()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── RANKED LIST ───────────────────────────────────── */}
      <div style={{ padding: "0 40px 60px", borderTop: "0.5px solid #111" }}>
        <div style={{ paddingTop: 32, fontSize: 9, color: "#333", letterSpacing: "0.14em", marginBottom: 20 }}>// FULL RANKING</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 8 }}>
          {scored.map(({ dest, score: sc }, i) => (
            <div
              key={dest.id}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", border: `0.5px solid ${selected?.id === dest.id ? dest.color + "50" : "#111"}`, borderRadius: 2, cursor: "pointer", background: selected?.id === dest.id ? "rgba(255,255,255,0.03)" : "transparent", opacity: sc < 30 ? 0.4 : 1, transition: "all 0.15s" }}
              onClick={() => setSelected(selected?.id === dest.id ? null : dest)}
            >
              <span style={{ fontFamily: "'Bebas Neue'", fontSize: 16, color: "#2a2a2a", minWidth: 28, textAlign: "right" }}>#{i + 1}</span>
              <img src={dest.img} alt={dest.name} style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 1, opacity: 0.7 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 500, fontSize: 12, letterSpacing: "0.03em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{dest.name}</div>
                <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.06em", marginTop: 2 }}>{dest.country} · {dest.type}</div>
                <div style={{ marginTop: 5, height: 2, background: "#111", borderRadius: 1 }}>
                  <div style={{ height: "100%", width: `${sc}%`, background: dest.color, borderRadius: 1, transition: "width 0.4s" }} />
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: dest.color, lineHeight: 1 }}>{sc}</div>
                <div style={{ fontSize: 9, color: "#333" }}>${(dest.budget / 1000).toFixed(1)}k</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
