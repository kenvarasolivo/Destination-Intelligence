const DESTINATIONS=[
  {id:1,name:"Raja Ampat",country:"Indonesia",region:"Asia",type:"Island",temp:29,budget:2200,adventure:85,culture:40,crowd:20,duration:10,tags:["diving","snorkeling","wildlife"],img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85",color:"#2980b9"},
  {id:2,name:"Bali",country:"Indonesia",region:"Asia",type:"Island",temp:28,budget:1200,adventure:70,culture:88,crowd:82,duration:7,tags:["temples","surfing","yoga"],img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85",color:"#e67e22"},
  {id:3,name:"Maldives",country:"Maldives",region:"Asia",type:"Island",temp:30,budget:5800,adventure:55,culture:30,crowd:28,duration:7,tags:["overwater","diving","luxury"],img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=85",color:"#16a085"},
  {id:4,name:"Ha Long Bay",country:"Vietnam",region:"Asia",type:"Island",temp:23,budget:900,adventure:65,culture:70,crowd:55,duration:4,tags:["kayaking","caves","cruise"],img:"https://images.unsplash.com/photo-1528127269322-539801943592?w=900&q=85",color:"#27ae60"},
  {id:5,name:"Santorini",country:"Greece",region:"Europe",type:"Island",temp:25,budget:3400,adventure:35,culture:75,crowd:90,duration:5,tags:["sunsets","wine","views"],img:"https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900&q=85",color:"#8e44ad"},
  {id:6,name:"Patagonia",country:"Argentina",region:"Americas",type:"Mountain",temp:8,budget:3100,adventure:97,culture:35,crowd:18,duration:14,tags:["trekking","glaciers","wilderness"],img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85",color:"#27ae60"},
  {id:7,name:"Iceland",country:"Iceland",region:"Europe",type:"Mountain",temp:3,budget:4200,adventure:93,culture:55,crowd:42,duration:10,tags:["aurora","geysers","waterfalls"],img:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=85",color:"#2980b9"},
  {id:8,name:"Machu Picchu",country:"Peru",region:"Americas",type:"Mountain",temp:14,budget:1900,adventure:90,culture:96,crowd:68,duration:8,tags:["ruins","hiking","history"],img:"https://images.unsplash.com/photo-1526392060635-9d6019884377?w=900&q=85",color:"#d4ac0d"},
  {id:9,name:"Banff",country:"Canada",region:"Americas",type:"Mountain",temp:5,budget:2900,adventure:87,culture:45,crowd:58,duration:7,tags:["lakes","skiing","wildlife"],img:"https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=900&q=85",color:"#2980b9"},
  {id:10,name:"Queenstown",country:"New Zealand",region:"Asia",type:"Mountain",temp:12,budget:3600,adventure:99,culture:48,crowd:52,duration:7,tags:["bungee","skiing","fjords"],img:"https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=900&q=85",color:"#27ae60"},
  {id:11,name:"Tokyo",country:"Japan",region:"Asia",type:"City",temp:16,budget:2800,adventure:62,culture:99,crowd:92,duration:8,tags:["food","anime","tech","neon"],img:"https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=85",color:"#e91e8c"},
  {id:12,name:"Kyoto",country:"Japan",region:"Asia",type:"City",temp:16,budget:2400,adventure:42,culture:98,crowd:75,duration:6,tags:["temples","gardens","zen"],img:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&q=85",color:"#c0392b"},
  {id:13,name:"Paris",country:"France",region:"Europe",type:"City",temp:15,budget:3200,adventure:30,culture:99,crowd:94,duration:5,tags:["art","food","romance"],img:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=85",color:"#8e44ad"},
  {id:14,name:"London",country:"UK",region:"Europe",type:"City",temp:12,budget:3600,adventure:32,culture:97,crowd:88,duration:5,tags:["museums","pubs","history"],img:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900&q=85",color:"#2ecc71"},
  {id:15,name:"Berlin",country:"Germany",region:"Europe",type:"City",temp:11,budget:1800,adventure:45,culture:90,crowd:70,duration:4,tags:["nightlife","art","history"],img:"https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?w=900&q=85",color:"#e67e22"},
  {id:16,name:"New York",country:"USA",region:"Americas",type:"City",temp:14,budget:4100,adventure:50,culture:96,crowd:98,duration:5,tags:["skyline","food","energy"],img:"https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900&q=85",color:"#f39c12"},
  {id:17,name:"Rome",country:"Italy",region:"Europe",type:"City",temp:20,budget:2600,adventure:35,culture:99,crowd:90,duration:5,tags:["ruins","food","baroque"],img:"https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=85",color:"#c0392b"},
  {id:18,name:"Jakarta",country:"Indonesia",region:"Asia",type:"City",temp:29,budget:900,adventure:48,culture:82,crowd:95,duration:4,tags:["street food","culture","malls"],img:"https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=900&q=85",color:"#27ae60"},
  {id:19,name:"Marrakech",country:"Morocco",region:"Africa",type:"City",temp:24,budget:1100,adventure:60,culture:97,crowd:70,duration:5,tags:["souks","food","architecture"],img:"https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=900&q=85",color:"#e67e22"},
  {id:20,name:"Tanzania",country:"Tanzania",region:"Africa",type:"Safari",temp:26,budget:5500,adventure:88,culture:65,crowd:20,duration:10,tags:["wildlife","migration","camping"],img:"https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&q=85",color:"#d35400"},
  {id:21,name:"Namibia",country:"Namibia",region:"Africa",type:"Desert",temp:31,budget:2800,adventure:82,culture:52,crowd:10,duration:12,tags:["dunes","stars","isolation"],img:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=85",color:"#f39c12"},
  {id:22,name:"Amalfi Coast",country:"Italy",region:"Europe",type:"Coastal",temp:23,budget:3800,adventure:40,culture:88,crowd:85,duration:6,tags:["cliffs","food","villages"],img:"https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=900&q=85",color:"#2980b9"},
  {id:23,name:"Lisbon",country:"Portugal",region:"Europe",type:"City",temp:18,budget:1600,adventure:38,culture:85,crowd:62,duration:5,tags:["trams","fado","seafood"],img:"https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=900&q=85",color:"#f1c40f"},
];

const MOODS=[
  {id:"thrill",label:"Thrill seeker",sub:"Extreme & remote",weights:{adventure:0.7,crowd:-0.5}},
  {id:"culture",label:"Culture buff",sub:"History & art",weights:{culture:0.7,adventure:0.1}},
  {id:"escape",label:"Off-grid",sub:"Solitude & nature",weights:{crowd:-0.8,adventure:0.2}},
  {id:"city",label:"City explorer",sub:"Urban energy",weights:{culture:0.4,crowd:0.3}},
  {id:"luxury",label:"Luxury",sub:"Premium & comfort",weights:{temp:0.5,budget:-0.1}},
];

const REGIONS=["All","Asia","Europe","Americas","Africa"];
const TYPES=["All","City","Island","Mountain","Coastal","Safari","Desert"];

function score(dest,params,moodId){
  const m=MOODS.find(x=>x.id===moodId)?.weights||{};
  let s=50;
  s+=(dest.adventure/100-params.adventure/100)*-20;
  s+=(dest.culture/100-params.culture/100)*-20;
  s+=((100-dest.crowd)/100-(100-params.crowd)/100)*-15;
  s+=(dest.temp/35-params.temp/35)*-12;
  s+=((6000-dest.budget)/6000)*15;
  if(m.adventure) s+=dest.adventure*m.adventure*0.25;
  if(m.culture)   s+=dest.culture*m.culture*0.25;
  if(m.crowd)     s+=dest.crowd*m.crowd*0.25;
  if(m.temp)      s+=dest.temp*m.temp*0.8;
  if(m.budget)    s+=dest.budget*m.budget*0.005;
  return Math.max(10,Math.min(99,Math.round(s)));
}

let state={mood:"culture",region:"All",type:"All",selected:null,params:{adventure:50,culture:70,crowd:40,temp:60}};
let renderTimeout=null;
let sliderDragging=false;
let mounted=false;

function getScored(){
  return DESTINATIONS
    .filter(d=>(state.region==="All"||d.region===state.region)&&(state.type==="All"||d.type===state.type))
    .map(d=>({dest:d,sc:score(d,state.params,state.mood)}))
    .sort((a,b)=>b.sc-a.sc);
}

function sliderHTML(key,label,lo,hi,color){
  const val=state.params[key];
  const pct=val+'%';
  return `
  <div>
    <div style="display:flex;justify-content:space-between;margin-bottom:10px">
      <span style="font-size:12px;color:#555;font-weight:500">${label}</span>
      <span data-param="${key}" style="font-size:13px;color:${color};font-weight:600;min-width:32px;text-align:right">${val}</span>
    </div>
    <div class="slider-wrap">
      <div class="slider-track"></div>
      <div class="slider-fill" id="fill-${key}" style="width:${pct};background:${color}"></div>
      <input type="range" min="0" max="100" value="${val}" step="1" class="slider"
        onpointerdown="startSliderDrag()"
        oninput="setParam('${key}',this.value)"
        onpointerup="endSliderDrag()"
        onpointercancel="endSliderDrag()"
        onchange="endSliderDrag()" />
    </div>
    <div style="display:flex;justify-content:space-between;margin-top:5px;font-size:10px;color:#bbb;letter-spacing:0.06em">
      <span>${lo.toUpperCase()}</span><span>${hi.toUpperCase()}</span>
    </div>
  </div>`;
}

function getHero(scored){
  if(state.selected&&scored.some(({dest})=>dest.id===state.selected.id)) return state.selected;
  return scored[0]?.dest||null;
}

function render(){
  const scored=getScored();
  const hero=getHero(scored);
  const heroScore=hero?scored.find(s=>s.dest.id===hero.id)?.sc:null;
  const intro=!mounted;
  const app=document.getElementById('app');

  app.innerHTML=`
  <div style="min-height:100vh;background:#f5f2eb">

    <!-- HERO -->
    <header style="position:relative;height:100vh;min-height:620px;overflow:hidden;display:flex;flex-direction:column">
      <div class="hero-media">
        ${hero?`<img class="hero-img" src="${hero.img}" alt="${hero.name}"/>`:''}
      </div>
      <div class="hero-scrim"></div>
      <div class="hero-vignette"></div>
      <div class="hero-fade-bottom"></div>

      <!-- NAV -->
      <nav style="position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:26px 48px">
        <div style="display:flex;align-items:center;gap:11px">
          <div style="width:9px;height:9px;border-radius:50%;background:#e85d4a;box-shadow:0 0 12px rgba(232,93,74,0.85)"></div>
          <span style="font-family:'Playfair Display',serif;font-size:16px;color:#fff;letter-spacing:0.04em;text-shadow:0 1px 6px rgba(0,0,0,0.5)">Destination Intelligence</span>
        </div>
        <div style="display:flex;gap:26px">
          ${REGIONS.filter(r=>r!=="All").map(r=>`
            <span onclick="setState('region','${r}')" class="nav-link" style="color:${state.region===r?'#f4a99a':'rgba(255,255,255,0.78)'};font-weight:${state.region===r?'600':'400'};border-bottom:1px solid ${state.region===r?'#f4a99a':'transparent'}">${r.toUpperCase()}</span>
          `).join('')}
        </div>
        <span style="font-size:11px;color:rgba(255,255,255,0.6);letter-spacing:0.08em">${scored.length} DESTINATIONS</span>
      </nav>

      <!-- HERO TEXT -->
      <div style="position:relative;z-index:3;flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 48px;max-width:780px">
        <div class="${intro?'intro':''}" style="animation-delay:0.15s;font-size:11px;letter-spacing:0.32em;color:#f4a99a;margin-bottom:20px;font-weight:600">SUMMER 2026 TRAVEL</div>
        <h1 class="${intro?'intro':''}" style="animation-delay:0.28s;font-family:'Playfair Display',serif;font-size:clamp(46px,7.5vw,94px);line-height:0.98;color:#fff;margin-bottom:24px;text-shadow:0 4px 32px rgba(0,0,0,0.45);font-weight:700">Find Your<br><span style="font-style:italic;color:#f4a99a">Perfect</span> Trip</h1>
        <p class="${intro?'intro':''}" style="animation-delay:0.42s;font-size:16px;color:rgba(255,255,255,0.86);line-height:1.75;max-width:480px;font-weight:300;text-shadow:0 1px 10px rgba(0,0,0,0.4)">Top destinations ranked for your style — from picture-perfect beach getaways and outdoor adventures to culture-forward cities and hidden gems for those who venture further afield.</p>
        <div class="${intro?'intro':''}" style="animation-delay:0.56s;margin-top:38px">
          <button class="hero-btn" onclick="document.getElementById('tune').scrollIntoView({behavior:'smooth'})">Start planning  →</button>
        </div>
      </div>

      <!-- FEATURED BADGE -->
      ${hero?`
      <div class="hero-featured ${intro?'intro':''}" style="animation-delay:0.7s">
        <div style="font-size:9px;letter-spacing:0.2em;color:rgba(255,255,255,0.6);margin-bottom:8px">NOW SHOWING</div>
        <div style="display:flex;align-items:center;gap:16px">
          <div>
            <div style="font-family:'Playfair Display',serif;font-size:22px;color:#fff;line-height:1">${hero.name}</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.62);margin-top:4px">${hero.country} · ${hero.type}</div>
          </div>
          <div style="text-align:right;padding-left:16px;border-left:1px solid rgba(255,255,255,0.18)">
            <div style="font-family:'Playfair Display',serif;font-size:30px;color:#fff;line-height:1">${heroScore ?? ''}</div>
            <div style="font-size:9px;letter-spacing:0.14em;color:rgba(255,255,255,0.55);margin-top:2px">MATCH</div>
          </div>
        </div>
      </div>`:''}

      <!-- SCROLL CUE -->
      <div class="scroll-cue ${intro?'intro':''}" style="animation-delay:0.95s">
        <span style="font-size:9px;letter-spacing:0.22em;color:rgba(255,255,255,0.65)">SCROLL</span>
        <span class="chev"></span>
      </div>
    </header>

    <!-- CONTROLS SECTION -->
    <div id="tune" style="background:#fff;border-top:1px solid #e8e4da;border-bottom:1px solid #e8e4da;padding:40px;scroll-margin-top:0">
      <div style="max-width:900px;margin:0 auto">
        <div style="font-size:10px;color:#aaa;letter-spacing:0.16em;margin-bottom:24px;font-weight:500">// TUNE YOUR PREFERENCES</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:48px">

          <!-- Persona -->
          <div>
            <div style="font-size:12px;color:#888;margin-bottom:14px;font-weight:500">Travel persona</div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${MOODS.map(m=>`
                <div class="mood-card ${state.mood===m.id?'on':''}" onclick="setState('mood','${m.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <div>
                      <div style="font-size:13px;font-weight:500;color:${state.mood===m.id?'#c0392b':'#1a1a18'};transition:color 0.2s">${m.label}</div>
                      <div style="font-size:11px;color:#888;margin-top:2px">${m.sub}</div>
                    </div>
                    <div style="width:7px;height:7px;border-radius:50%;background:#c0392b;flex-shrink:0;transition:opacity 0.25s,transform 0.25s;opacity:${state.mood===m.id?1:0};transform:scale(${state.mood===m.id?1:0.3})"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Sliders -->
          <div>
            <div style="font-size:12px;color:#888;margin-bottom:14px;font-weight:500">Preference matrix</div>
            <div style="display:flex;flex-direction:column;gap:26px">
              ${sliderHTML('adventure','Adventure level','Relaxed','Extreme','#e67e22')}
              ${sliderHTML('culture','Culture weight','Nature','Heritage','#8e44ad')}
              ${sliderHTML('crowd','Crowd tolerance','Solitude','Vibrant','#2980b9')}
              ${sliderHTML('temp','Climate','Arctic','Tropical','#c0392b')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- RESULTS SECTION -->
    <div style="padding:40px;background:#f5f2eb">
      <div style="max-width:1100px;margin:0 auto">

        <!-- Filter chips -->
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:28px">
          <span style="font-size:10px;color:#bbb;letter-spacing:0.1em;margin-right:4px">TYPE</span>
          ${TYPES.map(t=>`<button class="chip ${state.type===t?'on':''}" onclick="setState('type','${t}')">${t.toUpperCase()}</button>`).join('')}
          <div style="width:1px;height:16px;background:#ddd;margin:0 8px"></div>
          <span style="font-size:10px;color:#bbb;letter-spacing:0.1em;margin-right:4px">REGION</span>
          ${REGIONS.map(r=>`<button class="chip ${state.region===r?'on':''}" onclick="setState('region','${r}')">${r.toUpperCase()}</button>`).join('')}
        </div>

        <!-- TOP PICK CARD -->
        ${hero?`
        <div class="top-card fade-in" style="background:#fff;border-radius:12px;overflow:hidden;margin-bottom:32px;display:flex;min-height:280px;border:1px solid #e8e4da">
          <div style="position:relative;width:46%;flex-shrink:0;overflow:hidden">
            <img src="${hero.img}" alt="${hero.name}" style="width:100%;height:100%;object-fit:cover;transition:transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"/>
            <div style="position:absolute;inset:0;background:linear-gradient(to right,transparent 60%,rgba(255,255,255,0.5))"></div>
            <div style="position:absolute;top:16px;left:16px;background:#c0392b;color:#fff;font-size:10px;letter-spacing:0.12em;padding:4px 12px;border-radius:20px;font-weight:500">#1 MATCH</div>
          </div>
          <div style="padding:32px;flex:1;display:flex;flex-direction:column;justify-content:center">
            <div style="font-size:10px;color:#aaa;letter-spacing:0.14em;margin-bottom:6px">${hero.type.toUpperCase()} ┬╖ ${hero.region.toUpperCase()}</div>
            <div style="font-family:'Playfair Display',serif;font-size:38px;line-height:1;color:#1a1a18;margin-bottom:4px">${hero.name}</div>
            <div style="font-size:13px;color:#888;margin-bottom:18px">${hero.country}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
              ${hero.tags.map(t=>`<span style="font-size:10px;padding:4px 10px;border:1px solid #e0dbd0;color:#888;border-radius:20px;letter-spacing:0.06em;transition:border-color 0.2s,color 0.2s" onmouseover="this.style.borderColor='#bbb';this.style.color='#555'" onmouseout="this.style.borderColor='#e0dbd0';this.style.color='#888'">${t}</span>`).join('')}
            </div>
            ${[
              {l:"Adventure",v:hero.adventure,c:hero.color},
              {l:"Culture",v:hero.culture,c:hero.color},
              {l:"Solitude",v:100-hero.crowd,c:hero.color},
            ].map(({l,v,c})=>`
              <div style="margin-bottom:10px">
                <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-size:11px;color:#aaa">${l}<span style="color:#555">${v}%</span></div>
                <div class="bar-bg"><div class="bar-fill" style="width:${v}%;background:${c}"></div></div>
              </div>
            `).join('')}
            <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap">
              <span class="stat-chip"><b style="color:#1a1a18">$${hero.budget.toLocaleString()}</b> per person</span>
              <span class="stat-chip"><b style="color:#1a1a18">${hero.duration}d</b> recommended</span>
              <span class="stat-chip"><b style="color:#1a1a18">${hero.temp}┬░C</b></span>
            </div>
          </div>
        </div>
        `:''}

        <!-- TILE STRIP -->
        <div style="font-size:10px;color:#aaa;letter-spacing:0.14em;margin-bottom:16px">ALL DESTINATIONS</div>
        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:16px;scrollbar-width:thin">
          ${scored.map(({dest,sc},i)=>`
            <div class="dest-tile ${state.selected?.id===dest.id?'on':''}" style="width:180px;height:240px;flex-shrink:0" onclick="toggleSelected(${dest.id})">
              <img src="${dest.img}" alt="${dest.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:${sc>45?0.88:0.45};transition:opacity 0.4s,transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)"/>
              <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.04) 55%)"></div>
              <div style="position:absolute;top:10px;left:12px;font-size:11px;color:rgba(255,255,255,0.5);font-weight:500">#${String(i+1).padStart(2,'0')}</div>
              <div style="position:absolute;top:8px;right:10px;font-family:'Playfair Display',serif;font-size:22px;color:${dest.color};opacity:${sc>45?1:0.4};text-shadow:0 1px 6px rgba(0,0,0,0.4)">${sc}</div>
              <div style="position:absolute;bottom:0;left:0;right:0;padding:12px 14px">
                <div style="font-weight:600;font-size:15px;color:#fff;line-height:1.1;margin-bottom:2px">${dest.name}</div>
                <div style="font-size:10px;color:rgba(255,255,255,0.6);margin-bottom:8px">${dest.country}</div>
                <div style="height:2px;background:rgba(255,255,255,0.15);border-radius:1px;overflow:hidden">
                  <div style="height:100%;width:${sc}%;background:${dest.color};border-radius:1px;transition:width 0.6s cubic-bezier(0.34,1.1,0.64,1)"></div>
                </div>
                <div style="margin-top:5px;display:flex;justify-content:space-between;font-size:10px;color:rgba(255,255,255,0.45)">
                  <span>${dest.type}</span><span>$${(dest.budget/1000).toFixed(1)}k</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div style="font-size:9px;color:#ccc;letter-spacing:0.14em;margin:4px 0 32px;padding-left:2px">SWIPE →</div>

        <!-- FULL RANKING LIST -->
        <div style="font-size:10px;color:#aaa;letter-spacing:0.14em;margin-bottom:16px">FULL RANKING</div>
        <div class="results-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px">
          ${scored.map(({dest,sc},i)=>`
            <div class="rank-row ${state.selected?.id===dest.id?'on':''}" style="opacity:${sc<28?0.45:1}" onclick="toggleSelected(${dest.id})">
              <span style="font-family:'Playfair Display',serif;font-size:15px;color:#ccc;min-width:28px;text-align:right">#${i+1}</span>
              <img src="${dest.img}" alt="${dest.name}" style="width:44px;height:44px;object-fit:cover;border-radius:6px;opacity:0.85;transition:opacity 0.2s" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.85"/>
              <div style="flex:1;min-width:0">
                <div style="font-weight:500;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${dest.name}</div>
                <div style="font-size:10px;color:#aaa;margin-top:2px">${dest.country} ┬╖ ${dest.type}</div>
                <div style="margin-top:5px;height:2px;background:#e8e4da;border-radius:1px;overflow:hidden">
                  <div style="height:100%;width:${sc}%;background:${dest.color};border-radius:1px;transition:width 0.5s cubic-bezier(0.34,1.1,0.64,1)"></div>
                </div>
              </div>
              <div style="text-align:right">
                <div style="font-family:'Playfair Display',serif;font-size:22px;color:${dest.color};line-height:1">${sc}</div>
                <div style="font-size:10px;color:#bbb">$${(dest.budget/1000).toFixed(1)}k</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>
  `;

  mounted=true;
  updateSliderStyles();
}

function updateSliderStyles(){
  ['adventure','culture','crowd','temp'].forEach(key=>{
    const fill=document.getElementById('fill-'+key);
    if(fill) fill.style.width=state.params[key]+'%';
  });
}

function setState(key,val){
  if(key==='region') state.region=state.region===val&&val!=='All'?'All':val;
  else if(key==='type') state.type=state.type===val&&val!=='All'?'All':val;
  else if(key==='mood') state.mood=val;
  if(key==='region'||key==='type') state.selected=null;
  render();
}

function updateSliderUI(key,val){
  const fill=document.getElementById('fill-'+key);
  if(fill) fill.style.width=val+'%';
  const label=document.querySelector('[data-param="'+key+'"]');
  if(label) label.textContent=val;
}

function startSliderDrag(){
  sliderDragging=true;
}

function endSliderDrag(){
  if(!sliderDragging) return;
  sliderDragging=false;
  scheduleRender();
}

function scheduleRender(){
  clearTimeout(renderTimeout);
  renderTimeout=setTimeout(()=>render(),0);
}

function setParam(key,val){
  state.params[key]=+val;
  updateSliderUI(key,val);
  if(!sliderDragging) scheduleRender();
}

function toggleSelected(id){
  const dest=DESTINATIONS.find(d=>d.id===id);
  state.selected=state.selected?.id===id?null:dest;
  render();
}

render();

window.setState = setState;
window.toggleSelected = toggleSelected;
window.setParam = setParam;
window.startSliderDrag = startSliderDrag;
window.endSliderDrag = endSliderDrag;
