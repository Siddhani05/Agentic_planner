import { useState, useEffect, useRef, useCallback } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const PALETTE = {
  rose: "#f43f5e",
  roseLight: "#fda4af",
  roseDark: "#be123c",
  orange: "#fb923c",
  amber: "#f59e0b",
  indigo: "#6366f1",
  sky: "#38bdf8",
  emerald: "#10b981",
  slate50: "#f8fafc",
  slate100: "#f1f5f9",
  slate200: "#e2e8f0",
  slate300: "#cbd5e1",
  slate400: "#94a3b8",
  slate500: "#64748b",
  slate600: "#475569",
  slate700: "#334155",
  slate800: "#1e293b",
  slate900: "#0f172a",
  white: "#ffffff",
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --rose: #f43f5e;
    --rose-light: #fda4af;
    --orange: #fb923c;
    --indigo: #6366f1;
    --sky: #38bdf8;
    --emerald: #10b981;
    --bg: #050a14;
    --surface: rgba(255,255,255,0.04);
    --surface-hover: rgba(255,255,255,0.08);
    --border: rgba(255,255,255,0.08);
    --border-hover: rgba(244,63,94,0.4);
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --text-muted: #475569;
    --font-display: 'Sora', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
    --radius-sm: 8px;
    --radius-md: 14px;
    --radius-lg: 20px;
    --radius-xl: 28px;
    --radius-2xl: 36px;
    --glow-rose: 0 0 60px rgba(244,63,94,0.15), 0 0 120px rgba(244,63,94,0.05);
    --glow-rose-strong: 0 0 30px rgba(244,63,94,0.4);
    --shadow-card: 0 8px 32px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.04) inset;
  }

  html, body, #root { height: 100%; }

  body {
    font-family: var(--font-display);
    background: var(--bg);
    color: var(--text-primary);
    overflow-x: hidden;
    line-height: 1.6;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(244,63,94,0.3); border-radius: 2px; }

  /* Noise texture overlay */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.6;
  }

  /* ─── ANIMATIONS ── */
  @keyframes float-slow { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-18px) rotate(1deg)} 66%{transform:translateY(-8px) rotate(-1deg)} }
  @keyframes float-medium { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-24px) scale(1.02)} }
  @keyframes breathe { 0%,100%{transform:scale(1);opacity:0.4} 50%{transform:scale(1.08);opacity:0.7} }
  @keyframes spin-slow { to { transform: rotate(360deg); } }
  @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.2);opacity:0} }
  @keyframes slide-up { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fade-in { from{opacity:0} to{opacity:1} }
  @keyframes tug-slide { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes count-up { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes card-enter { from{opacity:0;transform:translateY(20px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes glow-pulse { 0%,100%{box-shadow:0 0 20px rgba(244,63,94,0.2)} 50%{box-shadow:0 0 40px rgba(244,63,94,0.5), 0 0 80px rgba(244,63,94,0.2)} }

  /* ─── BASE COMPONENTS ── */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow: var(--shadow-card);
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    animation: card-enter 0.6s ease both;
  }
  .card:hover {
    transform: translateY(-2px);
    border-color: var(--border-hover);
    box-shadow: var(--shadow-card), var(--glow-rose);
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 28px;
    background: linear-gradient(135deg, var(--rose) 0%, #e11d48 100%);
    color: white;
    border: none;
    border-radius: var(--radius-md);
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(244,63,94,0.35);
  }
  .btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(244,63,94,0.5); }
  .btn-primary:hover::before { opacity: 1; }
  .btn-primary:active { transform: translateY(0); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 24px;
    background: var(--surface);
    color: var(--text-secondary);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    backdrop-filter: blur(10px);
  }
  .btn-ghost:hover {
    color: var(--text-primary);
    border-color: var(--border-hover);
    background: var(--surface-hover);
  }

  .input-field {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    color: var(--text-primary);
    font-family: var(--font-display);
    font-size: 15px;
    padding: 14px 18px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .input-field::placeholder { color: var(--text-muted); }
  .input-field:focus {
    border-color: rgba(244,63,94,0.5);
    box-shadow: 0 0 0 3px rgba(244,63,94,0.1);
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 12px;
    background: rgba(244,63,94,0.1);
    border: 1px solid rgba(244,63,94,0.2);
    border-radius: 100px;
    font-size: 12px;
    font-weight: 600;
    color: var(--rose-light);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  /* ─── NAV ── */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 32px;
    background: rgba(5,10,20,0.7);
    backdrop-filter: blur(24px);
    border-bottom: 1px solid var(--border);
    animation: fade-in 0.6s ease;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    cursor: pointer;
  }

  .nav-logo-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, var(--rose), var(--orange));
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    box-shadow: 0 0 20px rgba(244,63,94,0.4);
  }

  .nav-tabs {
    display: flex;
    gap: 4px;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 4px;
  }

  .nav-tab {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 8px 16px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
    background: transparent;
    font-family: var(--font-display);
  }

  .nav-tab:hover { color: var(--text-secondary); background: var(--surface-hover); }
  .nav-tab.active { background: rgba(244,63,94,0.15); color: var(--rose-light); border: 1px solid rgba(244,63,94,0.2); }

  /* ─── HERO ── */
  .hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; overflow: hidden; padding: 100px 20px 60px; text-align: center; }

  .hero-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    pointer-events: none;
  }

  .hero-title {
    font-size: clamp(48px, 8vw, 96px);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.03em;
    margin-bottom: 24px;
    animation: slide-up 0.8s ease both;
  }

  .hero-gradient-text {
    background: linear-gradient(135deg, #f43f5e 0%, #fb923c 50%, #f59e0b 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-sub {
    font-size: 18px;
    color: var(--text-secondary);
    max-width: 560px;
    animation: slide-up 0.8s 0.15s ease both;
    line-height: 1.7;
    font-weight: 300;
  }

  .hero-actions {
    display: flex;
    gap: 12px;
    margin-top: 36px;
    animation: slide-up 0.8s 0.3s ease both;
    flex-wrap: wrap;
    justify-content: center;
  }

  .hero-stats {
    display: flex;
    gap: 32px;
    margin-top: 64px;
    animation: slide-up 0.8s 0.45s ease both;
    flex-wrap: wrap;
    justify-content: center;
  }

  .hero-stat { text-align: center; }
  .hero-stat-num { font-size: 32px; font-weight: 800; background: linear-gradient(135deg, var(--rose), var(--orange)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .hero-stat-label { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 2px; }

  /* ─── SECTION ── */
  .section { padding: 80px 20px; position: relative; z-index: 1; }
  .section-inner { max-width: 1200px; margin: 0 auto; }
  .section-label { margin-bottom: 48px; }
  .section-tag { display: inline-flex; }
  .section-title { font-size: clamp(32px, 4vw, 48px); font-weight: 800; letter-spacing: -0.02em; margin-top: 12px; line-height: 1.15; }
  .section-sub { color: var(--text-secondary); font-size: 16px; margin-top: 12px; font-weight: 300; }

  /* ─── FEATURE CARDS ── */
  .feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }

  .feature-card {
    padding: 28px;
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }

  .feature-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--c, var(--rose)) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.4s ease;
    border-radius: inherit;
  }
  .feature-card:hover::before { opacity: 0.06; }

  .feature-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: rgba(244,63,94,0.12);
    border: 1px solid rgba(244,63,94,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    margin-bottom: 16px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .feature-card:hover .feature-icon {
    transform: scale(1.1) rotate(-4deg);
    box-shadow: 0 0 20px rgba(244,63,94,0.3);
  }

  .feature-title { font-size: 17px; font-weight: 700; margin-bottom: 8px; }
  .feature-desc { font-size: 14px; color: var(--text-secondary); line-height: 1.65; font-weight: 300; }

  /* ─── DASHBOARD PREVIEW ── */
  .dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  @media (max-width: 768px) { .dashboard-grid { grid-template-columns: 1fr; } }

  /* ─── CHAT DEMO ── */
  .chat-bubble { display: flex; gap: 10px; animation: slide-up 0.4s ease both; }
  .chat-bubble.user { flex-direction: row-reverse; }
  .chat-msg {
    max-width: 75%;
    padding: 12px 16px;
    border-radius: 16px;
    font-size: 14px;
    line-height: 1.6;
    font-weight: 400;
  }
  .chat-msg.user { background: linear-gradient(135deg, var(--rose), #e11d48); color: white; border-bottom-right-radius: 4px; }
  .chat-msg.ai { background: var(--surface); border: 1px solid var(--border); color: var(--text-primary); border-bottom-left-radius: 4px; }
  .chat-avatar { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }

  /* ─── DEBATE ── */
  .tug-bar-container { background: rgba(255,255,255,0.06); border-radius: 100px; overflow: hidden; height: 10px; position: relative; }
  .tug-segment { height: 100%; display: inline-block; transition: width 1s cubic-bezier(0.4,0,0.2,1); }

  /* ─── FLOW TIMER ── */
  .timer-display {
    font-size: clamp(72px, 15vw, 130px);
    font-weight: 800;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    background: linear-gradient(180deg, #fff 40%, rgba(255,255,255,0.4) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ─── GRAPH ── */
  .node-bubble {
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    position: absolute;
    transform: translate(-50%, -50%);
  }
  .node-bubble:hover { transform: translate(-50%, -50%) scale(1.2); box-shadow: 0 0 20px rgba(244,63,94,0.4); }

  /* ─── INTERVIEW TERMINAL ── */
  .terminal {
    background: #0a0f1a;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: var(--radius-lg);
    overflow: hidden;
    font-family: var(--font-mono);
  }
  .terminal-header {
    background: rgba(255,255,255,0.04);
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .terminal-dot { width: 10px; height: 10px; border-radius: 50%; }

  /* ─── MOOD ── */
  .mood-result {
    background: linear-gradient(135deg, rgba(99,102,241,0.15), rgba(244,63,94,0.1));
    border: 1px solid rgba(99,102,241,0.25);
    border-radius: var(--radius-xl);
    padding: 32px;
    text-align: center;
    animation: card-enter 0.5s ease;
  }

  /* ─── 3D TILT CARD ── */
  .tilt-card {
    transform-style: preserve-3d;
    transition: transform 0.15s ease;
  }

  /* ─── RESPONSIVE ── */
  @media (max-width: 640px) {
    .nav-tabs { display: none; }
    .hero-stats { gap: 20px; }
    .nav { padding: 14px 20px; }
  }
`;

// ─── ICONS ────────────────────────────────────────────────────────────────────
const icons = {
  sparkles: "✦",
  brain: "◈",
  zap: "⚡",
  target: "◎",
  activity: "≋",
  swords: "⚔",
  flame: "⬡",
  network: "⬡",
  play: "▶",
  pause: "⏸",
  reset: "↺",
  send: "→",
  check: "✓",
  x: "✕",
  chevron: "›",
  feynman: "⬡",
};

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────
function AnimatedCounter({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = typeof value === "string" ? parseInt(value) : value;
    const dur = 1500;
    const step = Math.ceil(end / (dur / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setDisplay(start);
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{display}{suffix}</span>;
}

// ─── 3D TILT WRAPPER ──────────────────────────────────────────────────────────
function TiltCard({ children, style, className = "", onClick }) {
  const ref = useRef(null);
  const handleMouseMove = useCallback((e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    ref.current.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateZ(8px)`;
  }, []);
  const handleMouseLeave = useCallback(() => {
    ref.current.style.transform = "perspective(800px) rotateX(0) rotateY(0) translateZ(0)";
  }, []);
  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ transformStyle: "preserve-3d", transition: "transform 0.15s ease", ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

// ─── HERO ORBS ────────────────────────────────────────────────────────────────
function HeroOrbs() {
  return (
    <>
      <div className="hero-orb" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(244,63,94,0.18) 0%, transparent 70%)", top: "10%", left: "50%", transform: "translateX(-50%)", animation: "breathe 8s ease-in-out infinite" }} />
      <div className="hero-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", top: "40%", left: "10%", animation: "float-slow 12s ease-in-out infinite" }} />
      <div className="hero-orb" style={{ width: 350, height: 350, background: "radial-gradient(circle, rgba(251,146,60,0.1) 0%, transparent 70%)", top: "20%", right: "5%", animation: "float-medium 10s ease-in-out infinite 2s" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 50% 50%, rgba(244,63,94,0.03) 0%, transparent 70%), radial-gradient(circle at 80% 20%, rgba(99,102,241,0.04) 0%, transparent 50%)", pointerEvents: "none" }} />
      {/* Grid lines */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "80px 80px", maskImage: "radial-gradient(ellipse at center, black 20%, transparent 80%)", pointerEvents: "none" }} />
    </>
  );
}

// ─── MICRO LINE CHART ─────────────────────────────────────────────────────────
function MiniLineChart({ data, color = "#f43f5e", height = 60 }) {
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 280;
    const y = height - (v / Math.max(...data)) * height * 0.85 - 4;
    return `${x},${y}`;
  }).join(" ");
  const fill = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 280;
    const y = height - (v / Math.max(...data)) * height * 0.85 - 4;
    return `${x},${y}`;
  }).join(" ") + ` 280,${height} 0,${height}`;
  return (
    <svg width="100%" viewBox={`0 0 280 ${height}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="lgrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fill} fill="url(#lgrad)" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * 280;
        const y = height - (v / Math.max(...data)) * height * 0.85 - 4;
        return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
      })}
    </svg>
  );
}

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────
function DashboardPage() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Revise Big-O notation", done: true },
    { id: 2, text: "Practice SQL joins", done: false },
    { id: 3, text: "Feynman: Recursion", done: false },
    { id: 4, text: "Mock debate: OOP", done: true },
  ]);
  const [newTask, setNewTask] = useState("");
  const productivity = [62, 75, 58, 88, 92, 76, 95];
  const completed = tasks.filter(t => t.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Welcome Header */}
      <div className="card" style={{ padding: "32px 36px", background: "linear-gradient(135deg, rgba(244,63,94,0.1) 0%, rgba(251,146,60,0.05) 100%)", borderColor: "rgba(244,63,94,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Welcome back</div>
            <div style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              Deep Work <span style={{ background: "linear-gradient(135deg,#f43f5e,#fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Dashboard</span>
            </div>
            <div style={{ color: "var(--text-secondary)", marginTop: 8, fontWeight: 300 }}>Your neural command centre for academic mastery.</div>
          </div>
          <button className="btn-primary" style={{ animation: "glow-pulse 3s ease infinite" }}>
            ▶ Enter Flow State
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 16 }}>
        {[
          { label: "Focus Score", value: "92", suffix: "%", color: "#f43f5e" },
          { label: "Tasks Done", value: `${completed}/${tasks.length}`, suffix: "", color: "#fb923c" },
          { label: "Streak", value: "7", suffix: " days", color: "#10b981" },
          { label: "Mastery %", value: `${progress}`, suffix: "%", color: "#6366f1" },
        ].map((s, i) => (
          <TiltCard key={i} className="card" style={{ padding: 20, animationDelay: `${i * 0.1}s` }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 32, fontWeight: 800, background: `linear-gradient(135deg, ${s.color}, white)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {s.value}{s.suffix}
            </div>
            <div style={{ marginTop: 10, height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${Math.random() * 40 + 55}%`, background: `linear-gradient(90deg, ${s.color}, transparent)`, borderRadius: 100, transition: "width 1s ease" }} />
            </div>
          </TiltCard>
        ))}
      </div>

      {/* Charts Row */}
      <div className="dashboard-grid">
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Focus Trajectory</div>
            <span className="tag">Live</span>
          </div>
          <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
            {["M","T","W","T","F","S","S"].map((d, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 11, color: "var(--text-muted)" }}>{d}</div>
            ))}
          </div>
          <MiniLineChart data={productivity} height={80} />
        </div>
        <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 15, width: "100%", marginBottom: 20 }}>Session Mastery</div>
          <div style={{ position: "relative", width: 120, height: 120 }}>
            <svg viewBox="0 0 120 120" style={{ width: "100%", transform: "rotate(-90deg)" }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="url(#donut-grad)" strokeWidth="10"
                strokeDasharray={`${(progress / 100) * 314} 314`} strokeLinecap="round" />
              <defs>
                <linearGradient id="donut-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#fb923c" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
              <div style={{ fontSize: 28, fontWeight: 800, background: "linear-gradient(135deg,#f43f5e,#fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{progress}%</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 16 }}>{completed} of {tasks.length} tasks conquered</div>
        </div>
      </div>

      {/* Tasks */}
      <div className="card" style={{ padding: 28 }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.3)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>◎</div>
          Target Objectives
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (!newTask.trim()) return; setTasks(p => [...p, { id: Date.now(), text: newTask, done: false }]); setNewTask(""); }} style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <input className="input-field" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="What are we conquering today?" style={{ flex: 1 }} />
          <button className="btn-primary" type="submit" style={{ padding: "14px 20px" }}>→</button>
        </form>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {tasks.map(task => (
            <div key={task.id}
              onClick={() => setTasks(p => p.map(t => t.id === task.id ? { ...t, done: !t.done } : t))}
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderRadius: 14, background: task.done ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)", border: `1px solid ${task.done ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.08)"}`, cursor: "pointer", transition: "all 0.3s ease" }}
            >
              <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${task.done ? "#f43f5e" : "rgba(255,255,255,0.2)"}`, background: task.done ? "rgba(244,63,94,0.2)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", flexShrink: 0, fontSize: 11, color: "#f43f5e" }}>
                {task.done ? "✓" : ""}
              </div>
              <span style={{ fontSize: 14, color: task.done ? "var(--text-muted)" : "var(--text-primary)", textDecoration: task.done ? "line-through" : "none", transition: "all 0.3s" }}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CHAT PAGE ────────────────────────────────────────────────────────────────
function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi! I'm LifeLens AI. What are you studying today? I can explain concepts, quiz you, or help debug code." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg = input;
    setInput("");
    setMessages(p => [...p, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are LifeLens AI, an empathetic and brilliant student tutor. Be concise, encouraging, and insightful. Format responses clearly.",
          messages: [{ role: "user", content: userMsg }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "Let me think about that...";
      setMessages(p => [...p, { role: "ai", text }]);
    } catch {
      setMessages(p => [...p, { role: "ai", text: "Having a brain break — try again in a second! 🧠" }]);
    }
    setLoading(false);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <div className="card" style={{ height: "calc(100vh - 200px)", display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", background: "rgba(244,63,94,0.05)" }}>
        <div style={{ fontWeight: 700, fontSize: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
          LifeLens AI Tutor
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>Powered by Claude · Always learning</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`} style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="chat-avatar" style={{ background: msg.role === "ai" ? "rgba(244,63,94,0.15)" : "rgba(99,102,241,0.15)", border: `1px solid ${msg.role === "ai" ? "rgba(244,63,94,0.2)" : "rgba(99,102,241,0.2)"}` }}>
              {msg.role === "ai" ? "✦" : "◉"}
            </div>
            <div className={`chat-msg ${msg.role}`} style={{ whiteSpace: "pre-wrap" }}>{msg.text}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-bubble ai">
            <div className="chat-avatar" style={{ background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.2)" }}>✦</div>
            <div className="chat-msg ai" style={{ display: "flex", gap: 6, alignItems: "center", padding: "16px 20px" }}>
              {[0, 0.2, 0.4].map((d, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#f43f5e", animation: `breathe 1.2s ${d}s ease-in-out infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={sendMessage} style={{ padding: "16px 20px", borderTop: "1px solid var(--border)", display: "flex", gap: 10 }}>
        <input className="input-field" value={input} onChange={e => setInput(e.target.value)} placeholder="Ask me to explain a topic, quiz you, or debug code..." disabled={loading} style={{ flex: 1 }} />
        <button className="btn-primary" type="submit" disabled={loading || !input.trim()} style={{ padding: "14px 20px" }}>→</button>
      </form>
    </div>
  );
}

// ─── DEBATE PAGE ──────────────────────────────────────────────────────────────
function DebatePage() {
  const [topic, setTopic] = useState("");
  const [topicSet, setTopicSet] = useState(false);
  const [argument, setArgument] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [advantage, setAdvantage] = useState(50);
  const bottomRef = useRef(null);

  const handleStart = (e) => { e.preventDefault(); if (topic.trim()) setTopicSet(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!argument.trim() || loading) return;
    const arg = argument;
    setArgument("");
    setLoading(true);
    setHistory(p => [...p, { role: "user", text: arg }]);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are a ruthless, intellectually sharp Devil's Advocate in a debate. Topic: "${topic}". Return JSON only: {"rebuttal":"string (max 3 sentences, be sharp and persuasive)","logicScore":number(-15 to 15, negative=user was weak, positive=user was strong)}`,
          messages: [{ role: "user", content: arg }]
        })
      });
      const data = await res.json();
      let text = data.content?.map(b => b.text || "").join("") || "{}";
      text = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(text);
      setHistory(p => [...p, { role: "ai", text: parsed.rebuttal }]);
      setAdvantage(p => Math.min(100, Math.max(0, p + (parsed.logicScore || 0))));
    } catch {
      setHistory(p => [...p, { role: "ai", text: "Connection error. Make your argument count next time!" }]);
    }
    setLoading(false);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  if (!topicSet) return (
    <div style={{ maxWidth: 560, margin: "0 auto", paddingTop: 40 }}>
      <TiltCard className="card" style={{ padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚔</div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Devil's Advocate</div>
        <div style={{ color: "var(--text-secondary)", marginBottom: 32, fontWeight: 300 }}>Set a topic. Defend it. Watch your logic get destroyed (or prevail).</div>
        <form onSubmit={handleStart} style={{ display: "flex", gap: 10, flexDirection: "column" }}>
          <input className="input-field" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g., OOP is outdated, Remote work kills culture..." />
          <button className="btn-primary" type="submit" style={{ justifyContent: "center" }}>Enter the Arena →</button>
        </form>
      </TiltCard>
    </div>
  );

  return (
    <div className="card" style={{ height: "calc(100vh - 200px)", display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
      {/* Tug bar */}
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10, color: "var(--text-secondary)" }}>
          <span>AI Advantage</span>
          <span style={{ color: "#f43f5e" }}>Your Advantage</span>
        </div>
        <div className="tug-bar-container">
          <div className="tug-segment" style={{ width: `${100 - advantage}%`, background: "linear-gradient(90deg, #475569, #64748b)" }} />
          <div className="tug-segment" style={{ width: `${advantage}%`, background: "linear-gradient(90deg, #f43f5e, #fb923c)" }} />
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
          Topic: <span style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>"{topic}"</span>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
        {history.length === 0 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", gap: 8 }}>
            <div style={{ fontSize: 40 }}>🏆</div>
            <div style={{ fontSize: 15, color: "var(--text-secondary)" }}>Make your opening statement</div>
          </div>
        )}
        {history.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`}>
            <div className="chat-avatar" style={{ background: msg.role === "ai" ? "rgba(71,85,105,0.3)" : "rgba(244,63,94,0.15)", border: `1px solid ${msg.role === "ai" ? "rgba(255,255,255,0.1)" : "rgba(244,63,94,0.2)"}` }}>
              {msg.role === "ai" ? "⚔" : "◉"}
            </div>
            <div className={`chat-msg ${msg.role}`}>{msg.text}</div>
          </div>
        ))}
        {loading && <div className="chat-bubble ai"><div className="chat-avatar" style={{ background: "rgba(71,85,105,0.3)", border: "1px solid rgba(255,255,255,0.1)" }}>⚔</div><div className="chat-msg ai" style={{ fontStyle: "italic", color: "var(--text-muted)" }}>Dismantling your argument...</div></div>}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleSubmit} style={{ padding: "16px 20px", borderTop: "1px solid var(--border)", display: "flex", gap: 10 }}>
        <input className="input-field" value={argument} onChange={e => setArgument(e.target.value)} placeholder="State your argument..." disabled={loading} style={{ flex: 1 }} />
        <button className="btn-primary" type="submit" disabled={loading || !argument.trim()} style={{ padding: "14px 20px" }}>→</button>
      </form>
    </div>
  );
}

// ─── FEYNMAN PAGE ─────────────────────────────────────────────────────────────
function FeynmanPage() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic || !explanation.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are an expert professor grading a Feynman Technique explanation. Return JSON only: {"score":number(0-100),"feedback":"encouraging 2-3 sentence paragraph","gaps":["specific gap 1","specific gap 2"]}`,
          messages: [{ role: "user", content: `Topic: "${topic}"\nExplanation: "${explanation}"` }]
        })
      });
      const data = await res.json();
      let text = data.content?.map(b => b.text || "").join("") || "{}";
      text = text.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(text));
    } catch { setResult({ score: 0, feedback: "Evaluation error. Try again.", gaps: [] }); }
    setLoading(false);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div className="card" style={{ padding: 28 }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>◈</span> Feynman Simulator
        </div>
        <div style={{ color: "var(--text-secondary)", fontSize: 13, marginBottom: 24, fontWeight: 300 }}>You don't understand it until you can explain it simply.</div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>Topic to Master</label>
            <input className="input-field" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g., How does a CPU cache work?" />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>Your Explanation</label>
            <textarea className="input-field" value={explanation} onChange={e => setExplanation(e.target.value)} placeholder="Explain this to a 10-year-old in your own words..." rows={8} style={{ resize: "vertical" }} />
          </div>
          <button className="btn-primary" type="submit" disabled={loading || !topic || !explanation.trim()} style={{ justifyContent: "center" }}>
            {loading ? "Grading..." : "Submit to Professor AI →"}
          </button>
        </form>
      </div>
      <div>
        {!result && !loading && (
          <div className="card" style={{ padding: 40, textAlign: "center", minHeight: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <div style={{ fontSize: 48, opacity: 0.3 }}>◈</div>
            <div style={{ color: "var(--text-muted)", fontWeight: 300 }}>Your evaluation will appear here</div>
          </div>
        )}
        {loading && (
          <div className="card" style={{ padding: 40, textAlign: "center", minHeight: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <div style={{ width: 48, height: 48, border: "3px solid rgba(244,63,94,0.3)", borderTopColor: "#f43f5e", borderRadius: "50%", animation: "spin-slow 1s linear infinite" }} />
            <div style={{ color: "var(--text-secondary)", fontWeight: 300, animation: "breathe 2s ease-in-out infinite" }}>Analyzing your logic...</div>
          </div>
        )}
        {result && (
          <div className="card" style={{ padding: 28, animation: "card-enter 0.6s ease" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Mastery Score</div>
                <div style={{ fontSize: 56, fontWeight: 900, background: result.score >= 80 ? "linear-gradient(135deg,#10b981,#38bdf8)" : result.score >= 60 ? "linear-gradient(135deg,#f59e0b,#fb923c)" : "linear-gradient(135deg,#f43f5e,#be123c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {result.score}%
                </div>
              </div>
              <div style={{ fontSize: 48 }}>{result.score >= 90 ? "🏆" : result.score >= 70 ? "📚" : "📖"}</div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Professor's Notes</div>
              <div style={{ background: "rgba(244,63,94,0.05)", border: "1px solid rgba(244,63,94,0.1)", borderRadius: 12, padding: 16, fontSize: 14, lineHeight: 1.7, color: "var(--text-secondary)", fontWeight: 300 }}>
                {result.feedback}
              </div>
            </div>
            {result.gaps?.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em" }}>⚠ Knowledge Gaps</div>
                {result.gaps.map((gap, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, padding: "10px 14px", background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 10, marginBottom: 8, fontSize: 13, color: "var(--text-secondary)", fontWeight: 300 }}>
                    <span style={{ color: "#f59e0b", flexShrink: 0 }}>◆</span>
                    {gap}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FLOW TIMER PAGE ──────────────────────────────────────────────────────────
function FlowPage() {
  const [mode, setMode] = useState("work");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active || timeLeft <= 0) { if (timeLeft <= 0) setActive(false); return; }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [active, timeLeft]);

  const switchMode = (m) => { setMode(m); setActive(false); setTimeLeft(m === "work" ? 25 * 60 : 5 * 60); };
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const progress = mode === "work" ? 1 - timeLeft / (25 * 60) : 1 - timeLeft / (5 * 60);
  const radius = 130;
  const circ = 2 * Math.PI * radius;

  return (
    <div style={{ minHeight: "calc(100vh - 140px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 }}>
      {/* Ambient background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: mode === "work" ? "radial-gradient(ellipse at 50% 40%, rgba(99,102,241,0.15) 0%, transparent 70%)" : "radial-gradient(ellipse at 50% 40%, rgba(16,185,129,0.12) 0%, transparent 70%)", transition: "background 1s ease" }} />
        <div style={{ position: "absolute", top: "30%", left: "20%", width: 400, height: 400, borderRadius: "50%", background: mode === "work" ? "rgba(99,102,241,0.05)" : "rgba(16,185,129,0.05)", filter: "blur(80px)", animation: "breathe 8s ease-in-out infinite", transition: "background 1s ease" }} />
      </div>

      {/* Mode switch */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 4, background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", borderRadius: 100, padding: 4 }}>
        {["work", "break"].map(m => (
          <button key={m} onClick={() => switchMode(m)} style={{ padding: "10px 32px", borderRadius: 100, border: "none", cursor: "pointer", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, transition: "all 0.3s ease", background: mode === m ? (m === "work" ? "linear-gradient(135deg,#6366f1,#818cf8)" : "linear-gradient(135deg,#10b981,#34d399)") : "transparent", color: mode === m ? "white" : "var(--text-muted)", boxShadow: mode === m ? "0 4px 20px rgba(0,0,0,0.3)" : "none" }}>
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Ring timer */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <svg width="320" height="320" viewBox="0 0 320 320">
          {/* Pulse rings when active */}
          {active && [1, 2].map(i => (
            <circle key={i} cx="160" cy="160" r="150" fill="none" stroke={mode === "work" ? "#6366f1" : "#10b981"} strokeWidth="1" opacity="0.3" style={{ animation: `pulse-ring 2s ${i * 0.6}s ease-out infinite` }} />
          ))}
          {/* Track */}
          <circle cx="160" cy="160" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
          {/* Progress arc */}
          <circle cx="160" cy="160" r={radius} fill="none" stroke={mode === "work" ? "url(#work-grad)" : "url(#break-grad)"} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${progress * circ} ${circ}`} transform="rotate(-90 160 160)" style={{ transition: "stroke-dasharray 1s ease, stroke 1s ease" }} />
          <defs>
            <linearGradient id="work-grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#6366f1" /><stop offset="100%" stopColor="#a78bfa" /></linearGradient>
            <linearGradient id="break-grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#34d399" /></linearGradient>
          </defs>
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div className="timer-display" style={{ fontSize: "clamp(52px,10vw,72px)" }}>{fmt(timeLeft)}</div>
          <div style={{ fontSize: 12, color: mode === "work" ? "#a78bfa" : "#34d399", textTransform: "uppercase", letterSpacing: "0.2em", marginTop: 8, fontWeight: 600 }}>
            {mode === "work" ? "Stay Focused" : "Rest Your Mind"}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 16, alignItems: "center" }}>
        <button className="btn-ghost" onClick={() => { setActive(false); setTimeLeft(mode === "work" ? 25 * 60 : 5 * 60); }} style={{ borderRadius: "50%", width: 52, height: 52, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>↺</button>
        <button onClick={() => setActive(p => !p)} style={{ width: 72, height: 72, borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, transition: "all 0.3s ease", background: active ? "rgba(244,63,94,0.8)" : "linear-gradient(135deg,#f8fafc,#e2e8f0)", color: active ? "white" : "#0f172a", boxShadow: active ? "0 0 30px rgba(244,63,94,0.4)" : "0 4px 20px rgba(0,0,0,0.3)" }}>
          {active ? "⏸" : "▶"}
        </button>
      </div>
    </div>
  );
}

// ─── HOTSEAT PAGE ─────────────────────────────────────────────────────────────
function HotseatPage() {
  const [status, setStatus] = useState("setup");
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (status !== "active") return;
    if (timeLeft <= 0) { handleEvaluate(); return; }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [status, timeLeft]);

  const startInterview = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are a senior technical interviewer at a top tech company. Return JSON only: {"question":"one challenging technical question about the topic"}`,
          messages: [{ role: "user", content: `Topic: ${topic}` }]
        })
      });
      const data = await res.json();
      let text = data.content?.map(b => b.text || "").join("") || '{"question":"Explain the difference between a mutex and a semaphore."}';
      text = text.replace(/```json|```/g, "").trim();
      setQuestion(JSON.parse(text).question);
      setTimeLeft(60); setAnswer(""); setStatus("active");
    } catch { setStatus("setup"); }
  };

  const handleEvaluate = async () => {
    setStatus("evaluating");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are a strict technical interviewer. Return JSON only: {"score":number(0-100),"feedback":"2 blunt sentences","hired":boolean(true if score>=75)}`,
          messages: [{ role: "user", content: `Question: "${question}"\nAnswer: "${answer || "[Time ran out - no answer]"}"` }]
        })
      });
      const data = await res.json();
      let text = data.content?.map(b => b.text || "").join("") || "{}";
      text = text.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(text));
    } catch { setResult({ score: 0, feedback: "Error evaluating.", hired: false }); }
    setStatus("result");
  };

  if (status === "setup" || status === "loading") return (
    <div style={{ maxWidth: 560, margin: "0 auto", paddingTop: 40 }}>
      <TiltCard className="card" style={{ padding: 40, textAlign: "center" }}>
        <div style={{ width: 64, height: 64, background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.3)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 20px", animation: status === "loading" ? "glow-pulse 2s ease infinite" : "none" }}>⬡</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>The Hot Seat</div>
        <div style={{ color: "var(--text-secondary)", marginBottom: 32, fontWeight: 300, lineHeight: 1.6 }}>60 seconds. One brutal technical question. Prove your mastery under pressure.</div>
        <form onSubmit={startInterview} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input className="input-field" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g., Data Structures, React.js, C++..." disabled={status === "loading"} />
          <button className="btn-primary" type="submit" disabled={!topic.trim() || status === "loading"} style={{ justifyContent: "center" }}>
            {status === "loading" ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin-slow 1s linear infinite" }} /> Generating...</> : "Enter the Hot Seat →"}
          </button>
        </form>
      </TiltCard>
    </div>
  );

  if (status === "active" || status === "evaluating") return (
    <div className="terminal" style={{ maxWidth: 760, margin: "0 auto", height: "calc(100vh - 180px)", display: "flex", flexDirection: "column" }}>
      <div className="terminal-header" style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div className="terminal-dot" style={{ background: "#ff5f57" }} />
          <div className="terminal-dot" style={{ background: "#febc2e" }} />
          <div className="terminal-dot" style={{ background: "#28c840" }} />
          <span style={{ marginLeft: 12, fontSize: 12, color: "var(--text-muted)" }}>interview.session — active</span>
        </div>
        {status === "active" && (
          <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 22, color: timeLeft <= 10 ? "#f43f5e" : "#10b981", display: "flex", alignItems: "center", gap: 6, animation: timeLeft <= 10 ? "breathe 0.5s ease-in-out infinite" : "none" }}>
            ⏱ 00:{String(timeLeft).padStart(2, "0")}
          </div>
        )}
      </div>
      <div style={{ flex: 1, padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
        {status === "evaluating" ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <div style={{ width: 60, height: 60, border: "3px solid rgba(244,63,94,0.3)", borderTopColor: "#f43f5e", borderRadius: "50%", animation: "spin-slow 1s linear infinite" }} />
            <div style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)", animation: "breathe 2s ease-in-out infinite" }}>EVALUATING_PARAMETERS...</div>
          </div>
        ) : (
          <>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#f43f5e", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12 }}>▸ QUESTION:</div>
              <div style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.5, color: "var(--text-primary)" }}>{question}</div>
            </div>
            <textarea autoFocus value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your answer here. Don't freeze..." style={{ flex: 1, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, color: "#4ade80", fontFamily: "var(--font-mono)", fontSize: 14, padding: 20, resize: "none", outline: "none", lineHeight: 1.7 }} />
            <button onClick={handleEvaluate} className="btn-primary" style={{ alignSelf: "flex-end" }}>Submit Answer →</button>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", paddingTop: 40 }}>
      <div className="card" style={{ padding: 40, textAlign: "center", animation: "card-enter 0.6s ease" }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>{result?.hired ? "✅" : "❌"}</div>
        <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 6, color: result?.hired ? "#10b981" : "#f43f5e" }}>
          {result?.hired ? "HIRED" : "REJECTED"}
        </div>
        <div style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)", fontSize: 13, marginBottom: 24 }}>Technical Score: {result?.score}/100</div>
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, marginBottom: 24, fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7, textAlign: "left" }}>
          {result?.feedback}
        </div>
        <button className="btn-ghost" onClick={() => { setStatus("setup"); setTopic(""); setResult(null); }}>Try Again</button>
      </div>
    </div>
  );
}

// ─── PLANNER PAGE ─────────────────────────────────────────────────────────────
function PlannerPage() {
  const [subjects, setSubjects] = useState("");
  const [examDate, setExamDate] = useState("");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(new Set());

  const generate = async (e) => {
    e.preventDefault();
    if (!subjects || !examDate) return;
    setLoading(true);
    setPlan(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are an expert academic planner. Return JSON only: {"plan":[{"day":"Day 1","focus":"subject theme","tasks":["task 1","task 2","task 3"]},...]}`,
          messages: [{ role: "user", content: `Subjects: ${subjects}\nExam: ${examDate}` }]
        })
      });
      const data = await res.json();
      let text = data.content?.map(b => b.text || "").join("") || "{}";
      text = text.replace(/```json|```/g, "").trim();
      setPlan(JSON.parse(text).plan);
      setDone(new Set());
    } catch { setPlan(null); }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div className="card" style={{ padding: 28 }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>📅 Smart Study Planner</div>
        <form onSubmit={generate} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>What are you studying?</label>
            <input className="input-field" value={subjects} onChange={e => setSubjects(e.target.value)} placeholder="e.g., Database Management, Java..." />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>When is the exam?</label>
            <input className="input-field" value={examDate} onChange={e => setExamDate(e.target.value)} placeholder="e.g., Next Friday" />
          </div>
          <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
            <button className="btn-primary" type="submit" disabled={loading || !subjects || !examDate}>
              {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin-slow 1s linear infinite" }} /> Crafting your plan...</> : "Generate Plan →"}
            </button>
          </div>
        </form>
      </div>
      {plan && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
          {plan.map((day, di) => (
            <TiltCard key={di} className="card" style={{ padding: 22, animationDelay: `${di * 0.1}s` }}>
              <div style={{ display: "inline-block", padding: "4px 12px", background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.2)", borderRadius: 100, fontSize: 11, fontWeight: 700, color: "var(--rose-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>{day.day}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>{day.focus}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {day.tasks.map((task, ti) => {
                  const id = `${di}-${ti}`;
                  const isDone = done.has(id);
                  return (
                    <div key={ti} onClick={() => setDone(p => { const n = new Set(p); isDone ? n.delete(id) : n.add(id); return n; })} style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", opacity: isDone ? 0.5 : 1, transition: "opacity 0.3s" }}>
                      <div style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isDone ? "#10b981" : "rgba(255,255,255,0.2)"}`, background: isDone ? "rgba(16,185,129,0.2)" : "transparent", flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#10b981", transition: "all 0.3s" }}>
                        {isDone ? "✓" : ""}
                      </div>
                      <span style={{ fontSize: 13, color: "var(--text-secondary)", textDecoration: isDone ? "line-through" : "none", lineHeight: 1.5, fontWeight: 300 }}>{task}</span>
                    </div>
                  );
                })}
              </div>
            </TiltCard>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── LANDING / HOME PAGE ──────────────────────────────────────────────────────
function LandingPage({ onNavigate }) {
  const features = [
    { icon: "🧠", title: "AI Tutor Chat", desc: "Ask anything. Get clear, adaptive explanations tailored to your level in real-time.", page: "chat", color: "#f43f5e" },
    { icon: "⚔", title: "Devil's Advocate", desc: "Test your ideas against an AI trained to find every logical flaw in your argument.", page: "debate", color: "#6366f1" },
    { icon: "◈", title: "Feynman Simulator", desc: "Prove mastery by explaining concepts simply. The AI grades your depth of understanding.", page: "feynman", color: "#10b981" },
    { icon: "▶", title: "Flow State Timer", desc: "Pomodoro-style deep work mode with ambient visuals designed to lock you in.", page: "flow", color: "#38bdf8" },
    { icon: "⬡", title: "The Hot Seat", desc: "60 seconds. One brutal technical question. Crack under pressure or dominate it.", page: "hotseat", color: "#fb923c" },
    { icon: "📅", title: "Smart Planner", desc: "AI-generated day-by-day study plans customized to your subjects and deadlines.", page: "planner", color: "#a78bfa" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <HeroOrbs />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="tag" style={{ marginBottom: 24, display: "inline-flex" }}>✦ AI-Powered Learning · Built for Hackathon</span>
          <h1 className="hero-title">
            Your Neural<br />
            <span className="hero-gradient-text">Command Centre</span>
          </h1>
          <p className="hero-sub">
            LifeLens AI fuses cutting-edge language models with immersive design to transform how students learn, debate, and master complex topics.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => onNavigate("dashboard")} style={{ fontSize: 16, padding: "16px 36px" }}>
              Launch Dashboard →
            </button>
            <button className="btn-ghost" onClick={() => onNavigate("chat")} style={{ fontSize: 16, padding: "16px 28px" }}>
              Try AI Chat
            </button>
          </div>
          <div className="hero-stats">
            {[["6", "AI Modules"], ["60s", "Hot Seat Timer"], ["∞", "Debates Won"], ["100%", "Mastery Score"]].map(([n, l]) => (
              <div key={l} className="hero-stat">
                <div className="hero-stat-num">{n}</div>
                <div className="hero-stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="section-inner">
          <div className="section-label">
            <span className="tag section-tag">Features</span>
            <h2 className="section-title">Everything you need to<br /><span className="hero-gradient-text">dominate academics</span></h2>
            <p className="section-sub">Six precision-engineered learning tools, each powered by state-of-the-art AI.</p>
          </div>
          <div className="feature-grid">
            {features.map((f, i) => (
              <TiltCard key={i} className={`card feature-card`} style={{ "--c": f.color, animationDelay: `${i * 0.08}s`, cursor: "pointer" }} onClick={() => onNavigate(f.page)}>
                <div className="feature-icon" style={{ background: `${f.color}18`, borderColor: `${f.color}30` }}>{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
                <div style={{ marginTop: 16, fontSize: 13, color: f.color, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                  Open module <span>→</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3D showcase section */}
      <section className="section" style={{ overflow: "hidden" }}>
        <div className="section-inner">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
            <div>
              <span className="tag">Devil's Advocate Mode</span>
              <h2 className="section-title" style={{ fontSize: "clamp(28px,3vw,40px)" }}>Your logic<br /><span className="hero-gradient-text">stress-tested</span></h2>
              <p style={{ color: "var(--text-secondary)", marginTop: 16, lineHeight: 1.8, fontWeight: 300 }}>
                Enter an arena where an AI debates against your every argument. Watch the Tug of War bar shift as your reasoning strengthens or crumbles. Built to make you unbeatable.
              </p>
              <button className="btn-primary" onClick={() => onNavigate("debate")} style={{ marginTop: 24 }}>Start a Debate →</button>
            </div>
            <div>
              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>
                  <span style={{ color: "var(--text-muted)" }}>AI Advantage</span>
                  <span style={{ color: "#f43f5e" }}>Your Advantage</span>
                </div>
                <div className="tug-bar-container" style={{ height: 12 }}>
                  <div className="tug-segment" style={{ width: "35%", background: "linear-gradient(90deg,#475569,#64748b)" }} />
                  <div className="tug-segment" style={{ width: "65%", background: "linear-gradient(90deg,#f43f5e,#fb923c)" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <div className="chat-msg user" style={{ maxWidth: "80%", fontSize: 13 }}>Functional programming is superior to OOP because it eliminates shared state entirely.</div>
                  </div>
                  <div style={{ display: "flex" }}>
                    <div className="chat-msg ai" style={{ maxWidth: "80%", fontSize: 13, background: "rgba(71,85,105,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      Eliminating shared state adds complexity in I/O-heavy systems where managing monadic chains becomes more burdensome than encapsulated OOP state.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="section-inner" style={{ textAlign: "center" }}>
          <TiltCard className="card" style={{ padding: "60px 40px", background: "linear-gradient(135deg, rgba(244,63,94,0.08) 0%, rgba(99,102,241,0.05) 100%)", borderColor: "rgba(244,63,94,0.2)" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 16 }}>
              Ready to <span className="hero-gradient-text">dominate your exams?</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 16, marginBottom: 32, fontWeight: 300 }}>Join thousands of students using LifeLens AI to learn faster and deeper.</p>
            <button className="btn-primary" onClick={() => onNavigate("dashboard")} style={{ fontSize: 17, padding: "18px 48px", animation: "glow-pulse 3s ease infinite" }}>
              Enter LifeLens AI →
            </button>
          </TiltCard>
        </div>
      </section>
    </>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
const PAGES = [
  { id: "home", label: "Home", icon: "✦" },
  { id: "dashboard", label: "Dashboard", icon: "◈" },
  { id: "chat", label: "AI Chat", icon: "◎" },
  { id: "debate", label: "Debate", icon: "⚔" },
  { id: "feynman", label: "Feynman", icon: "⬡" },
  { id: "flow", label: "Flow", icon: "▶" },
  { id: "hotseat", label: "Hot Seat", icon: "⬡" },
  { id: "planner", label: "Planner", icon: "📅" },
];

export default function App() {
  const [page, setPage] = useState("home");

  const PageContent = () => {
    switch (page) {
      case "home": return <LandingPage onNavigate={setPage} />;
      case "dashboard": return <DashboardPage />;
      case "chat": return <ChatPage />;
      case "debate": return <DebatePage />;
      case "feynman": return <FeynmanPage />;
      case "flow": return <FlowPage />;
      case "hotseat": return <HotseatPage />;
      case "planner": return <PlannerPage />;
      default: return <LandingPage onNavigate={setPage} />;
    }
  };

  return (
    <>
      <style>{globalStyle}</style>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => setPage("home")}>
          <div className="nav-logo-icon">✦</div>
          LifeLens AI
        </div>
        <div className="nav-tabs">
          {PAGES.slice(1, 6).map(p => (
            <button key={p.id} className={`nav-tab ${page === p.id ? "active" : ""}`} onClick={() => setPage(p.id)}>
              <span style={{ fontSize: 13 }}>{p.icon}</span> {p.label}
            </button>
          ))}
          {["hotseat", "planner"].map(id => (
            <button key={id} className={`nav-tab ${page === id ? "active" : ""}`} onClick={() => setPage(id)}>
              {PAGES.find(p => p.id === id)?.icon} {PAGES.find(p => p.id === id)?.label}
            </button>
          ))}
        </div>
        <button className="btn-primary" onClick={() => setPage("dashboard")} style={{ padding: "10px 20px", fontSize: 13 }}>
          Dashboard →
        </button>
      </nav>

      {/* MAIN */}
      <main style={{ position: "relative", zIndex: 1, paddingTop: page === "home" ? 0 : 80 }}>
        {page !== "home" && (
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px 80px" }}>
            <PageContent />
          </div>
        )}
        {page === "home" && <PageContent />}
      </main>
    </>
  );
}