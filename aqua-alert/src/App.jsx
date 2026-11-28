import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, ArrowUpRightFromSquare, ChevronDown, Droplets, Globe2, Menu, Search, ShieldAlert, Waves, X } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './App.css'

const countries = [
  { name: 'Jordan', flag: 'ðŸ‡¯ðŸ‡´', region: 'Middle East', risk: 94, status: 'Critical', water: '61 mÂ³', change: '+4.2%' },
  { name: 'Lebanon', flag: 'ðŸ‡±ðŸ‡§', region: 'Middle East', risk: 87, status: 'Critical', water: '91 mÂ³', change: '+2.8%' },
  { name: 'Chile', flag: 'ðŸ‡¨ðŸ‡±', region: 'South America', risk: 78, status: 'High', water: '478 mÂ³', change: '+1.4%' },
  { name: 'India', flag: 'ðŸ‡®ðŸ‡³', region: 'South Asia', risk: 73, status: 'High', water: '1,398 mÂ³', change: '+3.1%' },
  { name: 'Morocco', flag: 'ðŸ‡²ðŸ‡¦', region: 'North Africa', risk: 66, status: 'Elevated', water: '845 mÂ³', change: '+0.9%' },
  { name: 'Spain', flag: 'ðŸ‡ªðŸ‡¸', region: 'Europe', risk: 54, status: 'Elevated', water: '2,325 mÂ³', change: 'âˆ’1.2%' },
  { name: 'South Africa', flag: 'ðŸ‡¿ðŸ‡¦', region: 'Southern Africa', risk: 48, status: 'Moderate', water: '819 mÂ³', change: 'âˆ’0.6%' },
  { name: 'Australia', flag: 'ðŸ‡¦ðŸ‡º', region: 'Oceania', risk: 31, status: 'Moderate', water: '19,635 mÂ³', change: 'âˆ’2.1%' },
]

const coordinates = {
  Jordan: [31.95, 35.93], Lebanon: [33.89, 35.50], Chile: [-33.45, -70.67], India: [28.61, 77.21],
  Morocco: [34.02, -6.84], Spain: [40.42, -3.70], 'South Africa': [-25.75, 28.19], Australia: [-35.28, 149.13],
}

function Particles() {
  const layer = useRef(null)
  const lastSpark = useRef(0)
  const addTrail = (event) => {
    const now = performance.now()
    if (now - lastSpark.current < 45 || !layer.current) return
    lastSpark.current = now
    const rect = layer.current.getBoundingClientRect()
    for (let i = 0; i < 2; i += 1) {
      const spark = document.createElement('i')
      spark.className = 'trail-spark'
      spark.style.left = `${event.clientX - rect.left + (Math.random() - 0.5) * 18}px`
      spark.style.top = `${event.clientY - rect.top + (Math.random() - 0.5) * 18}px`
      spark.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 44}px`)
      spark.style.setProperty('--drift-y', `${-18 - Math.random() * 32}px`)
      spark.addEventListener('animationend', () => spark.remove(), { once: true })
      layer.current.appendChild(spark)
    }
  }
  return <div ref={layer} className="particles" onPointerMove={addTrail} aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <span key={i} style={{ left: `${(i * 47 + 8) % 100}%`, top: `${(i * 71 + 6) % 100}%`, animationDelay: `${(i % 9) * -0.7}s`, animationDuration: `${4 + (i % 6)}s` }} />)}</div>
}

function WorldMap({ onSelect, selected }) {
  const pins = [
    { name: 'Jordan', x: 58, y: 40, level: 'critical' }, { name: 'India', x: 67, y: 48, level: 'high' },
    { name: 'Chile', x: 31, y: 68, level: 'high' }, { name: 'Morocco', x: 49, y: 44, level: 'elevated' },
    { name: 'Spain', x: 51, y: 36, level: 'elevated' }, { name: 'South Africa', x: 55, y: 67, level: 'moderate' },
    { name: 'Australia', x: 79, y: 72, level: 'moderate' }, { name: 'Lebanon', x: 59, y: 38, level: 'critical' },
  ]
  return <div className="map-stage">
    <div className="map-orb" />
    <svg className="world-map" viewBox="0 0 1000 460" role="img" aria-label="Stylized global map showing water stress hotspots">
      <defs><linearGradient id="land" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#4ce0cc" stopOpacity=".75"/><stop offset="1" stopColor="#1784a2" stopOpacity=".48"/></linearGradient><pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#9fffee" opacity=".18"/></pattern></defs>
      <g className="landmass" fill="url(#land)" stroke="#70eddb" strokeOpacity=".18" strokeWidth="1.5">
        <path d="M91 100 122 66 176 58 211 72 251 68 288 86 301 111 283 126 260 130 253 150 232 158 223 181 199 192 189 217 166 225 153 207 137 201 124 176 108 162 101 137 83 122Z"/>
        <path d="m226 219 25 11 25 38 5 35-15 42-8 43-18 36-15-17-5-36-15-39-5-39-15-32 11-29Z"/>
        <path d="m327 102 24-24 38 5 15 19-17 19-32-3Z"/>
        <path d="m430 105 30-25 58-12 44 10 33-4 48 17 37-5 40 20 29-1 37 20 40 6 34 23-19 20-38 2-21 15-36-5-21 19-34 5-19 26-24 6-15 27-30 4-25-18-29 9-26-9-19-27-31-7-12-23-25-5-16-22-28-11-8-29-25-11Z"/>
        <path d="m474 208 36 1 27 20 7 33-20 30-11 36-19 26-19-17-8-37-15-25 5-33-12-17Z"/>
        <path d="m773 281 45-12 51 9 46 28 14 31-28 20-49-3-31-19-33-5-26-22Z"/>
        <path d="m882 180 24-8 18 13-10 15-28-2Z"/>
      </g>
      <g opacity=".6" fill="url(#dots)"><path d="M91 100 122 66 176 58 211 72 251 68 288 86 301 111 283 126 260 130 253 150 232 158 223 181 199 192 189 217 166 225 153 207 137 201 124 176 108 162 101 137 83 122Z"/><path d="m226 219 25 11 25 38 5 35-15 42-8 43-18 36-15-17-5-36-15-39-5-39-15-32 11-29Z"/><path d="m430 105 30-25 58-12 44 10 33-4 48 17 37-5 40 20 29-1 37 20 40 6 34 23-19 20-38 2-21 15-36-5-21 19-34 5-19 26-24 6-15 27-30 4-25-18-29 9-26-9-19-27-31-7-12-23-25-5-16-22-28-11-8-29-25-11Z"/></g>
    </svg>
    {pins.map((pin, i) => <button key={pin.name} className={`map-pin ${pin.level} ${selected === pin.name ? 'selected' : ''}`} style={{ left: `${pin.x}%`, top: `${pin.y}%`, animationDelay: `${i * 0.2}s` }} onClick={() => onSelect(pin.name)} aria-label={`Show ${pin.name} water stress data`}><span className="pin-pulse"/><span className="pin-dot"/><span className="pin-label">{pin.name}</span></button>)}
    <div className="map-scale"><span>LOW STRESS</span><i/><span>EXTREME</span></div>
    <div className="map-caption"><span className="live-dot"/> ILLUSTRATIVE RISK MAP · DEMO DATA</div>
  </div>
}

function App() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All regions')
  const [selected, setSelected] = useState('Jordan')
  const [menuOpen, setMenuOpen] = useState(false)
  const [weather, setWeather] = useState(null)
  const [weatherError, setWeatherError] = useState(false)
  const [refreshedAt, setRefreshedAt] = useState(null)
  const [rainTrend, setRainTrend] = useState([])
  const filtered = useMemo(() => countries.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) && (region === 'All regions' || c.region === region)), [query, region])
  const regions = ['All regions', ...new Set(countries.map(c => c.region))]
  const activeCountry = countries.find(c => c.name === selected) || countries[0]

  useEffect(() => {
    let alive = true
    const refresh = async () => {
      const [latitude, longitude] = coordinates[selected] || coordinates.Jordan
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation&hourly=precipitation&forecast_days=1&timezone=auto`
      try {
        const response = await fetch(url, { cache: 'no-store' })
        if (!response.ok) throw new Error('Weather request failed')
        const data = await response.json()
        if (!alive) return
        setWeather(data.current)
        setRainTrend((data.hourly?.time || []).slice(0, 12).map((time, i) => ({
          month: time.slice(11, 16), rain: data.hourly.precipitation[i] ?? 0,
        })))
        setWeatherError(false)
        setRefreshedAt(new Date())
      } catch {
        if (alive) setWeatherError(true)
      }
    }
    refresh()
    const timer = window.setInterval(refresh, 60_000)
    return () => { alive = false; window.clearInterval(timer) }
  }, [selected])

  return <div className="app"><Particles/><header className="navbar"><a className="brand" href="#home"><span className="brand-icon"><Droplets size={20}/></span><span>AQUA<span className="brand-highlight">ALERT</span></span></a><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button><nav className={menuOpen ? 'nav-links show' : 'nav-links'}><a href="#map" onClick={() => setMenuOpen(false)}>Explore map</a><a href="#countries" onClick={() => setMenuOpen(false)}>Country data</a><a href="#insights" onClick={() => setMenuOpen(false)}>Insights</a><a href="#sources" onClick={() => setMenuOpen(false)}>Data sources</a></nav><div className="nav-right"><span className="live-indicator"><i className="live-dot"/> DATA-DRIVEN INSIGHTS</span><a className="nav-cta" href="#map">Explore <ArrowUpRight size={14}/></a></div></header>

    <main id="home" className="dashboard">
      <section className="hero"><div className="hero-content"><div className="hero-tag"><span className="tag-spark">âœ³</span> THE WATER CRISIS, MAPPED</div><h1>Every drop<br/>has a <span>story.</span></h1><p>Discover where water is running short. Explore global scarcity patterns, compare country risk, and see the pressure on our most vital resource.</p><div className="hero-actions"><a className="primary-btn" href="#map">Explore the map <ArrowUpRight size={16}/></a><a className="secondary-btn" href="#countries"><Globe2 size={15}/> Compare countries</a></div><div className="hero-meta"><div className="avatar-stack"><span>ðŸŒ</span><span>ðŸ’§</span><span>ðŸ›°ï¸</span></div><span>One shared resource.<br/><b>8 billion stories.</b></span><span className="meta-rule"/><span className="hero-scroll">SCROLL TO EXPLORE <span>â†“</span></span></div></div><div className="hero-visual"><div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1200&q=85" alt="Turquoise water flowing around a rocky coastline"/><div className="image-tint"/><div className="image-coordinate">31Â°57' N<br/>35Â°56' E</div><div className="image-caption"><span className="caption-icon"><Waves size={17}/></span><span><b>WATER IS A SHARED STORY</b><small>Understand the pressure. See the pattern.</small></span></div></div><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="hero-floating float-top"><span className="float-icon"><ShieldAlert size={16}/></span><span><b>WATER STRESS</b><small>Rising across regions</small></span><ArrowUpRight size={14}/></div><div className="hero-floating float-bottom"><span className="float-icon"><Activity size={16}/></span><span><b>THE GLOBAL PICTURE</b><small>One planet. Finite water.</small></span></div><span className="hero-index">01 <i/> 04</span></div></section>

      <section className="stats-grid" aria-label="Global water statistics"><article className="stat-card glass"><div className="stat-top"><span className="stat-icon"><Globe2 size={18}/></span><span className="stat-change">UNICEF / WHO</span></div><div className="stat-value">2.2<span className="stat-unit">B</span></div><div className="stat-label">people lacked safely managed drinking water</div><div className="stat-foot"><span>GLOBAL Â· 2022 ESTIMATE</span><a href="https://www.unwater.org/publications/who/unicef-joint-monitoring-program-update-report-2023" target="_blank" rel="noreferrer">SOURCE â†—</a></div></article><article className="stat-card glass"><div className="stat-top"><span className="stat-icon"><Droplets size={18}/></span><span className="stat-change">WRI AQUEDUCT</span></div><div className="stat-value">25<span className="stat-unit">%</span></div><div className="stat-label">of people live in 25 countries with extremely high annual water stress</div><div className="stat-foot"><span>WRI Â· 2023 ANALYSIS</span><a href="https://www.wri.org/insights/highest-water-stressed-countries" target="_blank" rel="noreferrer">SOURCE â†—</a></div></article><article className="stat-card glass"><div className="stat-top"><span className="stat-icon"><Waves size={18}/></span><span className="stat-change">WRI AQUEDUCT</span></div><div className="stat-value">~4<span className="stat-unit">B</span></div><div className="stat-label">people experience high water stress at least one month per year</div><div className="stat-foot"><span>GLOBAL Â· WRI 2023</span><a href="https://www.wri.org/insights/highest-water-stressed-countries" target="_blank" rel="noreferrer">SOURCE â†—</a></div></article><article className="stat-card stat-highlight"><span className="stat-kicker">LIVE Â· {activeCountry.name.toUpperCase()} WEATHER</span><div className="highlight-number">{weather ? `${Math.round(weather.temperature_2m)}Â°C` : 'â€”'}</div><div className="highlight-copy">{weather ? `${weather.precipitation} mm precipitation Â· ${weather.relative_humidity_2m}% humidity` : weatherError ? 'Live weather is temporarily unavailable.' : 'Fetching current conditionsâ€¦'}</div><div className="live-update">{refreshedAt ? `UPDATED ${refreshedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} Â· REFRESHES EVERY MIN` : 'OPEN-METEO CURRENT MODEL'}</div><div className="highlight-drop">â—Œ</div></article></section>

      <section className="section-block" id="map"><div className="section-heading"><div><span className="eyebrow">01 â€” THE GLOBAL VIEW</span><h2>A planet under <span>pressure.</span></h2><p>Water stress varies dramatically across borders. Select a marker to explore regional risk.</p></div><button className="period-select" onClick={() => setSelected('Jordan')}>2024 overview <ChevronDown size={14}/></button></div><div className="map-card glass"><div className="map-topbar"><span><i className="tiny-globe"/> LIVE SCARCITY HEATMAP</span><span>ANNUAL FRESHWATER WITHDRAWAL / AVAILABILITY</span></div><WorldMap onSelect={setSelected} selected={selected}/><div className="map-bottom"><div className="selected-region"><span className="selected-flag">{activeCountry.flag}</span><span><b>{activeCountry.name}</b><small>{activeCountry.region} Â· Risk index {activeCountry.risk}</small></span></div><div className="map-legend"><span>LOW</span><i/><span>MODERATE</span><i/><span>HIGH</span><i/><span>CRITICAL</span></div><span className="map-source">SOURCE: WRI AQUEDUCT</span></div></div></section>

      <section className="section-block" id="insights"><div className="section-heading"><div><span className="eyebrow">02 â€” LIVE LOCAL CONDITIONS</span><h2>Rainfall, <span>right now.</span></h2><p>Observed precipitation forecast for the next 12 hours in the selected location. Updates every minute.</p></div><span className="chart-badge"><i className="live-dot"/> OPEN-METEO Â· {activeCountry.name.toUpperCase()}</span></div><div className="insight-grid"><article className="chart-card glass"><div className="chart-heading"><div><span className="eyebrow">HOURLY PRECIPITATION FORECAST</span><h3>{activeCountry.name} Â· next 12 hours</h3></div><span className="chart-stat">{weather ? `${weather.precipitation} mm` : 'â€”'}<small> now</small><b>{refreshedAt ? `UPDATED ${refreshedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'WAITING FOR DATA'}</b></span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={rainTrend} margin={{ top: 14, right: 5, bottom: 0, left: -20 }}><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#50e2cf" stopOpacity={0.28}/><stop offset="100%" stopColor="#50e2cf" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#ffffff0e" vertical={false}/><XAxis dataKey="month" tick={{ fill: '#71949c', fontSize: 10 }} axisLine={false} tickLine={false}/><YAxis unit=" mm" domain={[0, 'auto']} tick={{ fill: '#71949c', fontSize: 10 }} axisLine={false} tickLine={false}/><Tooltip contentStyle={{ background: '#062630', border: '1px solid #ffffff20', borderRadius: 10, color: '#e9ffff', fontSize: 12 }} cursor={{ stroke: '#5be6d5', strokeDasharray: '4 4' }}/><Area type="monotone" dataKey="rain" name="Precipitation" unit=" mm" stroke="#55e3d0" strokeWidth={2.5} fill="url(#chartFill)" activeDot={{ r: 5, fill: '#8cfff0', stroke: '#062630', strokeWidth: 2 }}/></AreaChart></ResponsiveContainer></div><div className="chart-foot"><span>â— HOURLY PRECIPITATION Â· MILLIMETRES</span><span>MODEL DATA Â· AUTO REFRESH 60S</span></div></article><article className="insight-note"><span className="note-mark">â€œ</span><span className="eyebrow">THE BIG PICTURE</span><h3>Water scarcity isn't just about rainfall.</h3><p>Demand, infrastructure, climate, and governance all shape how much water people can access. Short-term local weather is only one part of the water story.</p><a href="https://www.wri.org/aqueduct" target="_blank" rel="noreferrer">Explore the methodology <ArrowUpRight size={14}/></a><div className="note-bottom"><Droplets size={20}/><span>WATER CONNECTS<br/><b>EVERYTHING.</b></span></div></article></div></section>

      <section className="section-block" id="countries"><div className="section-heading"><div><span className="eyebrow">03 â€” COUNTRY COMPARISON</span><h2>Where the pressure <span>is highest.</span></h2><p>Explore indicative country risk examples; open WRI Aqueduct for authoritative country-level data.</p></div><span className="data-note">DEMO RISK VALUES · NOT LIVE</span></div><div className="countries-card glass"><div className="table-toolbar"><label className="search-box"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search countries..." aria-label="Search countries"/></label><label className="filter-box"><span>REGION</span><select value={region} onChange={e => setRegion(e.target.value)}>{regions.map(r => <option key={r}>{r}</option>)}</select><ChevronDown size={13}/></label><span className="table-count">SHOWING <b>{filtered.length}</b> COUNTRIES</span></div><div className="table-scroll"><div className="table-head"><span>COUNTRY / REGION</span><span>WATER RISK INDEX</span><span>RENEWABLE WATER / CAPITA</span><span>ANNUAL CHANGE</span><span>RISK LEVEL</span></div>{filtered.length ? filtered.map(c => <button key={c.name} className={`table-row ${selected === c.name ? 'row-selected' : ''}`} onClick={() => setSelected(c.name)}><span className="country-name"><span className="country-flag">{c.flag}</span><span><b>{c.name}</b><small>{c.region}</small></span></span><span className="risk-cell"><span className="risk-number">{c.risk}</span><span className="risk-track"><i style={{ width: `${c.risk}%` }} className={c.status.toLowerCase()}/></span></span><span className="water-value">{c.water}</span><span className={c.change.startsWith('+') ? 'change-up' : 'change-down'}>{c.change}</span><span className={`status-pill ${c.status.toLowerCase()}`}><i/>{c.status}</span></button>) : <div className="empty-state">No countries match this search. Try another name or region.</div>}</div><div className="table-foot"><span>Risk index combines water stress, depletion, and seasonal variability.</span><a href="https://www.wri.org/aqueduct" target="_blank" rel="noreferrer">VIEW FULL DATASET <ArrowUpRightFromSquare size={12}/></a></div></div></section>

      <section className="sources-section" id="sources"><div className="sources-intro"><span className="eyebrow">OPEN DATA Â· OPEN SOURCES</span><h2>Follow the <span>water.</span></h2><p>Explore the public datasets behind this snapshot and build your own picture of global water security.</p></div><div className="source-links"><a href="https://www.wri.org/aqueduct" target="_blank" rel="noreferrer"><span className="source-icon">â—‰</span><span><b>WRI Aqueduct</b><small>Water risk atlas & country data</small></span><ArrowUpRightFromSquare size={14}/></a><a href="https://www.fao.org/aquastat/en/" target="_blank" rel="noreferrer"><span className="source-icon">âŒ</span><span><b>FAO AQUASTAT</b><small>Global water resources database</small></span><ArrowUpRightFromSquare size={14}/></a><a href="https://data.unicef.org/topic/water-and-sanitation/drinking-water/" target="_blank" rel="noreferrer"><span className="source-icon">âœ³</span><span><b>UNICEF / WHO JMP</b><small>Drinking water access indicators</small></span><ArrowUpRightFromSquare size={14}/></a><a href="https://open-meteo.com/en/docs" target="_blank" rel="noreferrer"><span className="source-icon">◌</span><span><b>Open-Meteo API</b><small>Live weather & precipitation feed</small></span><ArrowUpRightFromSquare size={14}/></a></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-icon"><Droplets size={17}/></span><span>AQUA<span className="brand-highlight">ALERT</span></span></a><span className="footer-center">A clearer view of our most precious resource.</span><span className="footer-right">DATA SNAPSHOT Â· 2024 <i/> BUILT FOR A WATER-WISE WORLD</span></footer>
  </div>
}

export default App



