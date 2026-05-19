"use client";

import { useRouter } from "next/navigation";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');
  *{margin:0;padding:0;box-sizing:border-box}
  :root{
    --green:#007549;--red:#E03C31;--blue:#0057FF;
    --bg:#F5F4F0;--card:#FFFFFF;--text:#0A0A0A;--muted:#6B6B6B;
    --border:rgba(0,0,0,0.08);
  }
  body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);overflow-x:hidden}

  .cs-nav{display:flex;align-items:center;justify-content:space-between;padding:20px 40px;background:rgba(245,244,240,0.85);backdrop-filter:blur(12px);position:sticky;top:0;z-index:100;border-bottom:1px solid var(--border)}
  .cs-logo{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;letter-spacing:-0.5px}
  .cs-logo .g{color:var(--green)}.cs-logo .r{color:var(--red)}
  .cs-nav-cta{background:var(--text);color:#fff;border:none;padding:10px 22px;border-radius:100px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;cursor:pointer;transition:transform 0.2s,background 0.2s}
  .cs-nav-cta:hover{background:var(--green);transform:scale(1.04)}

  .cs-hero{padding:80px 40px 60px;max-width:900px;margin:0 auto;text-align:center;position:relative}
  .cs-hero-pill{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--border);border-radius:100px;padding:6px 16px 6px 6px;font-size:13px;color:var(--muted);margin-bottom:36px;font-weight:500}
  .cs-hero-pill-dot{width:24px;height:24px;background:var(--green);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff}
  .cs-h1{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,60px);font-weight:800;line-height:1.0;letter-spacing:-2px;margin-bottom:28px;color:var(--text)}
  .cs-h1 em{font-style:normal;color:var(--blue)}
  .cs-hero-sub{font-size:18px;color:var(--muted);line-height:1.7;max-width:580px;margin:0 auto 44px;font-weight:400}
  .cs-hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
  .cs-btn-primary{background:var(--blue);color:#fff;border:none;padding:16px 32px;border-radius:14px;font-size:16px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all 0.25s;display:flex;align-items:center;gap:10px}
  .cs-btn-primary:hover{background:#0040CC;transform:translateY(-2px)}
  .cs-btn-ghost{background:#fff;color:var(--text);border:1.5px solid var(--border);padding:16px 32px;border-radius:14px;font-size:16px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all 0.25s;display:flex;align-items:center;gap:10px}
  .cs-btn-ghost:hover{border-color:var(--blue);color:var(--blue);transform:translateY(-2px)}

  .cs-strip{background:var(--text);padding:16px 0;overflow:hidden;white-space:nowrap;margin:40px 0 0}
  .cs-strip-inner{display:inline-flex;gap:48px;animation:cs-marquee 20s linear infinite}
  .cs-strip-inner span{font-size:13px;font-weight:500;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:1.5px;display:flex;align-items:center;gap:10px}
  .cs-strip-dot{width:5px;height:5px;background:var(--green);border-radius:50%;display:inline-block;flex-shrink:0}
  @keyframes cs-marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

  .cs-cards-section{padding:80px 40px;max-width:1100px;margin:0 auto}
  .cs-section-label{font-size:12px;font-weight:600;letter-spacing:2px;color:var(--muted);text-transform:uppercase;margin-bottom:14px}
  .cs-section-title{font-family:'Syne',sans-serif;font-size:clamp(28px,4vw,44px);font-weight:700;letter-spacing:-1px;margin-bottom:56px;line-height:1.15;max-width:460px}
  .cs-cards-grid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto;gap:20px}

  .cs-card{border-radius:24px;padding:36px;position:relative;overflow:hidden;cursor:pointer;transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1)}
  .cs-card:hover{transform:translateY(-6px) scale(1.015)}
  .cs-card-number{font-family:'Syne',sans-serif;font-size:72px;font-weight:800;line-height:1;opacity:0.08;position:absolute;top:20px;right:24px;letter-spacing:-4px;pointer-events:none}
  .cs-card-icon-wrap{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;margin-bottom:24px}
  .cs-card h3{font-family:'Syne',sans-serif;font-size:22px;font-weight:700;letter-spacing:-0.5px;margin-bottom:12px;line-height:1.2}
  .cs-card p{font-size:14px;line-height:1.7;font-weight:400}
  .cs-card-arrow{position:absolute;bottom:28px;right:28px;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform 0.2s}
  .cs-card:hover .cs-card-arrow{transform:translate(3px,-3px)}
  .cs-card-tag{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;padding:5px 10px;border-radius:100px;margin-bottom:18px}

  .cs-card-1{background:linear-gradient(135deg,#0A0A0A 0%,#1a1a2e 100%);color:#fff;grid-column:1;grid-row:1 / 3}
  .cs-card-1 .cs-card-number{color:#fff;opacity:0.06}
  .cs-card-1 .cs-card-icon-wrap{background:rgba(0,87,255,0.25)}
  .cs-card-1 h3{color:#fff}
  .cs-card-1 p{color:rgba(255,255,255,0.6)}
  .cs-card-1 .cs-card-tag{background:rgba(0,87,255,0.2);color:#6699FF}
  .cs-card-1-glow{position:absolute;width:200px;height:200px;background:radial-gradient(circle,rgba(0,87,255,0.25) 0%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}
  .cs-card-1-cta{margin-top:32px;display:inline-flex;align-items:center;gap:8px;background:var(--blue);color:#fff;border:none;padding:12px 22px;border-radius:100px;font-size:14px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all 0.2s}
  .cs-card-1-cta:hover{background:#0040CC}

  .cs-card-2{background:#FFF7F0;border:1.5px solid #FFE0C8}
  .cs-card-2 .cs-card-number{color:#E03C31}
  .cs-card-2 .cs-card-icon-wrap{background:#FFE5D5}
  .cs-card-2 h3{color:#1a0a00}
  .cs-card-2 p{color:#7a4030}
  .cs-card-2 .cs-card-arrow{background:#E03C31;color:#fff}
  .cs-card-2 .cs-card-tag{background:#FFD5CC;color:#C0251A}

  .cs-card-3{background:#F0FAF5;border:1.5px solid #B6E8D0}
  .cs-card-3 .cs-card-number{color:#007549}
  .cs-card-3 .cs-card-icon-wrap{background:#C8F0DF}
  .cs-card-3 h3{color:#002e1c}
  .cs-card-3 p{color:#1a5c3a}
  .cs-card-3 .cs-card-arrow{background:#007549;color:#fff}
  .cs-card-3 .cs-card-tag{background:#B6E8D0;color:#004d2e}

  .cs-stats-section{background:var(--text);padding:64px 40px;margin-top:40px}
  .cs-stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;max-width:1100px;margin:0 auto}
  .cs-stat-item{padding:40px 28px;border-right:1px solid rgba(255,255,255,0.06);text-align:center}
  .cs-stat-item:last-child{border-right:none}
  .cs-stat-num{font-family:'Syne',sans-serif;font-size:48px;font-weight:800;color:#fff;letter-spacing:-2px;line-height:1;margin-bottom:10px}
  .cs-stat-label{font-size:13px;color:rgba(255,255,255,0.45);line-height:1.5}
  .cs-stat-accent{color:var(--green)}

  .cs-pmb-section{padding:80px 40px;max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
  .cs-pmb-badge{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--border);border-radius:100px;padding:8px 16px;font-size:13px;font-weight:500;margin-bottom:28px;color:var(--muted)}
  .cs-pmb-h2{font-family:'Syne',sans-serif;font-size:36px;font-weight:700;letter-spacing:-1px;line-height:1.2;margin-bottom:20px}
  .cs-pmb-p{font-size:16px;color:var(--muted);line-height:1.75;margin-bottom:32px}
  .cs-pmb-right{background:#fff;border:1px solid var(--border);border-radius:24px;padding:32px}
  .cs-pmb-item{display:flex;align-items:center;gap:16px;padding:18px 0;border-bottom:1px solid var(--border)}
  .cs-pmb-item:last-child{border-bottom:none;padding-bottom:0}
  .cs-pmb-icon{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .cs-pmb-item-text strong{display:block;font-size:14px;font-weight:500;margin-bottom:2px}
  .cs-pmb-item-text span{font-size:13px;color:var(--muted)}

  .cs-quote-section{background:#fff;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:72px 40px;text-align:center}
  .cs-quote-mark{font-family:'Syne',sans-serif;font-size:80px;line-height:0.5;color:#E5E3DE;display:block;margin-bottom:24px}
  .cs-quote-text{font-size:22px;line-height:1.65;color:var(--text);max-width:640px;margin:0 auto 24px;font-weight:400;font-style:italic}
  .cs-quote-author{font-size:14px;color:var(--muted);font-weight:500}

  .cs-footer{padding:32px 40px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border)}
  .cs-footer-disc{font-size:11px;color:rgba(0,0,0,0.3);max-width:420px;text-align:center;line-height:1.6}
  .cs-footer-flag{font-size:13px;color:var(--muted);display:flex;align-items:center;gap:6px}

  @media(max-width:700px){
    .cs-nav{padding:16px 20px}
    .cs-hero{padding:48px 20px 40px}
    .cs-cards-section{padding:48px 20px}
    .cs-cards-grid{grid-template-columns:1fr;grid-template-rows:auto}
    .cs-card-1{grid-column:1;grid-row:auto}
    .cs-stats-grid{grid-template-columns:1fr 1fr}
    .cs-stat-item{border-right:none;border-bottom:1px solid rgba(255,255,255,0.06);padding:28px 20px}
    .cs-pmb-section{grid-template-columns:1fr;padding:48px 20px;gap:32px}
    .cs-footer{flex-direction:column;gap:16px;text-align:center}
  }
`;

// Inline SVG icons (replacing react-icons with zero-dependency inline SVGs)
const IconCheck = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
);
const IconClipboard = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 12h6M9 16h4"/></svg>
);
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
);
const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" width="26" height="26"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
);
const IconArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
);
const IconArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
);
const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const IconActivity = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#0057FF" strokeWidth="2" width="20" height="20"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);
const IconHeart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#007549" strokeWidth="2" width="20" height="20"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
);
const IconAlert = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#E03C31" strokeWidth="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
);
const IconFile = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#6644CC" strokeWidth="2" width="20" height="20"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
);
const IconClock = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const IconZap = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
const IconSearchSm = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
);
const IconMapPin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
);

const marqueeItems = [
  "Discovery Health", "Bonitas", "Momentum Health", "271 PMB Conditions",
  "ICD Code Decoder", "CMS 2024", "Prescribed Minimum Benefits", "Claims Appeal Writer",
  "Discovery Health", "Bonitas", "Momentum Health", "271 PMB Conditions",
  "ICD Code Decoder", "CMS 2024", "Prescribed Minimum Benefits", "Claims Appeal Writer",
];

export default function LandingPage() {
  const router = useRouter();

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="cs-nav">
        <div className="cs-logo"><span className="g">Clear</span><span className="r">Scheme</span></div>
        <button className="cs-nav-cta" onClick={() => router.push("/member")}>
          Get Started →
        </button>
      </nav>

      {/* HERO */}
      <section className="cs-hero">
        <div className="cs-hero-pill">
          <div className="cs-hero-pill-dot"><IconCheck /></div>
          Built for South Africans
        </div>
        <h1 className="cs-h1">
          Your medical scheme,<br /><em>finally explained.</em>
        </h1>
        <p className="cs-hero-sub">
          Medical scheme jargon is confusing by design. ClearScheme translates your benefits,
          decodes rejection letters, and finds the right plan in plain English.
        </p>
        <div className="cs-hero-btns">
          <button className="cs-btn-primary" onClick={() => router.push("/member")}>
            <IconClipboard />
            Understand my benefits
          </button>
          <button className="cs-btn-ghost" onClick={() => router.push("/claims")}>
            <IconMail />
            Translate my rejection
          </button>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="cs-strip">
        <div className="cs-strip-inner">
          {marqueeItems.map((item, i) => (
            <span key={i}>
              <span className="cs-strip-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* CARDS SECTION */}
      <section className="cs-cards-section">
        <p className="cs-section-label">Three tools. One mission.</p>
        <h2 className="cs-section-title">Make SA healthcare accessible to everyone.</h2>
        <div className="cs-cards-grid">

          {/* CARD 1 — Benefits (tall, dark) */}
          <div className="cs-card cs-card-1" onClick={() => router.push("/member")}>
            <div className="cs-card-1-glow" />
            <span className="cs-card-number">01</span>
            <div className="cs-card-tag">
              <IconClock /> Most popular
            </div>
            <div className="cs-card-icon-wrap">
              <IconClipboard />
            </div>
            <h3>Benefits Explainer</h3>
            <p>
              Ask anything about your plan in plain English. Am I covered for this?
              What is my annual limit? We read the 200-page benefit guide so you never have to.
            </p>
            <button className="cs-card-1-cta" onClick={(e) => { e.stopPropagation(); router.push("/member"); }}>
              Try it now <IconArrowRight />
            </button>
            <div className="cs-card-arrow" style={{ background: "rgba(255,255,255,0.1)" }}>
              <IconArrowUpRight />
            </div>
          </div>

          {/* CARD 2 — Claims Translator */}
          <div className="cs-card cs-card-2" onClick={() => router.push("/claims")}>
            <span className="cs-card-number">02</span>
            <div className="cs-card-tag">
              <IconZap /> Instant decode
            </div>
            <div className="cs-card-icon-wrap">
              <IconMail />
            </div>
            <h3>Claims Translator</h3>
            <p>
              Paste your rejection letter. We decode every ICD code, explain exactly
              why it was rejected, and write your appeal letter if it&apos;s worth fighting.
            </p>
            <div className="cs-card-arrow">
              <IconArrowUpRight />
            </div>
          </div>

          {/* CARD 3 — Plan Comparator */}
          <div className="cs-card cs-card-3" onClick={() => router.push("/compare")}>
            <span className="cs-card-number">03</span>
            <div className="cs-card-tag">
              <IconSearchSm /> Smart match
            </div>
            <div className="cs-card-icon-wrap">
              <IconSearch />
            </div>
            <h3>Plan Comparator</h3>
            <p>
              Tell us your age, family size, budget and conditions. We recommend the
              best plan from Discovery, Bonitas and Momentum for your life.
            </p>
            <div className="cs-card-arrow">
              <IconArrowUpRight />
            </div>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="cs-stats-section">
        <div className="cs-stats-grid">
          <div className="cs-stat-item">
            <div className="cs-stat-num"><span className="cs-stat-accent">9.17</span>M</div>
            <div className="cs-stat-label">South Africans on medical schemes</div>
          </div>
          <div className="cs-stat-item">
            <div className="cs-stat-num">80<span className="cs-stat-accent">+</span></div>
            <div className="cs-stat-label">Registered schemes to navigate</div>
          </div>
          <div className="cs-stat-item">
            <div className="cs-stat-num">95<span className="cs-stat-accent">.</span>8%</div>
            <div className="cs-stat-label">CMS complaints resolved via appeals</div>
          </div>
          <div className="cs-stat-item">
            <div className="cs-stat-num"><span className="cs-stat-accent">271</span></div>
            <div className="cs-stat-label">PMB conditions schemes must cover by law</div>
          </div>
        </div>
      </section>

      {/* PMB CALLOUT */}
      <section className="cs-pmb-section">
        <div>
          <div className="cs-pmb-badge">
            <IconShield />
            Your legal rights
          </div>
          <h2 className="cs-pmb-h2">Your scheme must legally cover 271 conditions.</h2>
          <p className="cs-pmb-p">
            Prescribed Minimum Benefits exist to protect you — but most South Africans have
            never heard of them. If your claim was rejected and your condition is a PMB,
            your scheme cannot legally refuse it. ClearScheme always checks.
          </p>
          <button className="cs-btn-primary" style={{ width: "fit-content" }} onClick={() => router.push("/claims")}>
            <IconShield />
            Check my rejection now
          </button>
        </div>
        <div className="cs-pmb-right">
          <div className="cs-pmb-item">
            <div className="cs-pmb-icon" style={{ background: "#EBF5FF" }}><IconActivity /></div>
            <div className="cs-pmb-item-text">
              <strong>Chronic Disease List (CDL)</strong>
              <span>27 conditions guaranteed full cover</span>
            </div>
          </div>
          <div className="cs-pmb-item">
            <div className="cs-pmb-icon" style={{ background: "#F0FAF5" }}><IconHeart /></div>
            <div className="cs-pmb-item-text">
              <strong>Emergency treatment</strong>
              <span>Always covered, no pre-auth needed</span>
            </div>
          </div>
          <div className="cs-pmb-item">
            <div className="cs-pmb-icon" style={{ background: "#FFF7F0" }}><IconAlert /></div>
            <div className="cs-pmb-item-text">
              <strong>Wrongful rejections</strong>
              <span>We identify and escalate PMB violations</span>
            </div>
          </div>
          <div className="cs-pmb-item">
            <div className="cs-pmb-icon" style={{ background: "#F5F0FF" }}><IconFile /></div>
            <div className="cs-pmb-item-text">
              <strong>Appeal letter generator</strong>
              <span>Written in 60 seconds, ready to send</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="cs-quote-section">
        <span className="cs-quote-mark">"</span>
        <p className="cs-quote-text">
          I once received a rejection letter so full of ICD codes and actuarial jargon that
          I had no idea why my claim was rejected or what to do next. I built ClearScheme
          so no one else has to feel that confused and powerless.
        </p>
        <p className="cs-quote-author">— Builder of ClearScheme TL</p>
      </section>

      {/* FOOTER */}
      <footer className="cs-footer">
        <div className="cs-logo"><span className="g">Clear</span><span className="r">Scheme</span></div>
        <p className="cs-footer-disc">
          ClearScheme provides guidance only and is not a registered financial services provider.
          Always verify benefit information directly with your medical scheme.
          Data sourced from CMS 2024 Industry Report.
        </p>
        <div className="cs-footer-flag">
          <IconMapPin />
          Built in South Africa 🇿🇦
        </div>
      </footer>
    </main>
  );
}