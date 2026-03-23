import { Link } from 'react-router-dom';

const heroStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-hero {
    position: relative;
    background: #08080a;
    overflow: hidden;
    font-family: 'DM Sans', sans-serif;
    padding: 6rem 0 5rem;
  }

  /* ── Background layers ── */
  .rrw-hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }

  /* Grid lines */
  .rrw-hero-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  /* Bottom fade */
  .rrw-hero-bg::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 180px;
    background: linear-gradient(to bottom, transparent, #0c0c0e);
  }

  /* Radial glow */
  .rrw-hero-glow {
    position: absolute;
    top: -100px;
    left: -80px;
    width: 700px;
    height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(74,158,255,0.1) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  .rrw-hero-glow-2 {
    position: absolute;
    top: 40%;
    right: -100px;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  /* Animated grain overlay */
  .rrw-hero-grain {
    position: absolute;
    inset: 0;
    opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-repeat: repeat;
    background-size: 128px;
    pointer-events: none;
    z-index: 0;
  }

  /* ── Content ── */
  .rrw-hero-container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
    position: relative;
    z-index: 1;
  }

  .rrw-hero-inner {
    max-width: 780px;
  }

  /* Badge */
  .rrw-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    border-radius: 100px;
    border: 1px solid rgba(74,158,255,0.2);
    background: rgba(74,158,255,0.07);
    padding: 0.35rem 0.9rem 0.35rem 0.5rem;
    margin-bottom: 1.75rem;
    animation: heroBadgeIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both;
  }

  @keyframes heroBadgeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rrw-hero-badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #4A9EFF;
    box-shadow: 0 0 8px rgba(74,158,255,0.8);
    animation: badgePulse 2s ease-in-out infinite;
    flex-shrink: 0;
  }

  @keyframes badgePulse {
    0%, 100% { box-shadow: 0 0 8px rgba(74,158,255,0.8); }
    50% { box-shadow: 0 0 14px rgba(74,158,255,0.4); }
  }

  .rrw-hero-badge-text {
    font-size: 0.72rem;
    font-weight: 500;
    color: rgba(74,158,255,0.9);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* Heading */
  .rrw-hero-heading {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.5rem, 5.5vw, 4.25rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.04em;
    color: #ffffff;
    margin-bottom: 1.5rem;
    animation: heroHeadIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s both;
  }

  @keyframes heroHeadIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rrw-hero-heading-muted {
    color: rgba(255,255,255,0.35);
  }

  .rrw-hero-heading-accent {
    position: relative;
    display: inline-block;
    color: #4A9EFF;
  }

  /* Underline squiggle on accent */
  .rrw-hero-heading-accent::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    right: 0;
    height: 3px;
    border-radius: 2px;
    background: linear-gradient(90deg, #4A9EFF, rgba(74,158,255,0.2));
    animation: underlineGrow 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s both;
    transform-origin: left;
  }

  @keyframes underlineGrow {
    from { transform: scaleX(0); opacity: 0; }
    to   { transform: scaleX(1); opacity: 1; }
  }

  /* Subtext */
  .rrw-hero-sub {
    font-size: 1rem;
    line-height: 1.75;
    color: rgba(255,255,255,0.42);
    max-width: 520px;
    margin-bottom: 2.5rem;
    font-weight: 300;
    animation: heroSubIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.35s both;
  }

  @keyframes heroSubIn {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* CTA row */
  .rrw-hero-ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.875rem;
    align-items: center;
    animation: heroCtaIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s both;
  }

  @keyframes heroCtaIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Primary CTA */
  .rrw-hero-btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.6rem;
    border-radius: 10px;
    background: #4A9EFF;
    color: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    text-decoration: none;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    box-shadow: 0 0 0 rgba(74,158,255,0);
  }

  .rrw-hero-btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
    pointer-events: none;
  }

  .rrw-hero-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(74,158,255,0.4);
  }

  .rrw-hero-btn-primary:active { transform: translateY(0); }

  .rrw-hero-btn-arrow {
    transition: transform 0.2s ease;
    font-size: 1rem;
  }

  .rrw-hero-btn-primary:hover .rrw-hero-btn-arrow {
    transform: translateX(3px);
  }

  /* Secondary CTA */
  .rrw-hero-btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.6rem;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.04);
    color: rgba(255,255,255,0.65);
    font-family: 'Syne', sans-serif;
    font-size: 0.875rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    text-decoration: none;
    transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.2s;
  }

  .rrw-hero-btn-secondary:hover {
    border-color: rgba(74,158,255,0.3);
    background: rgba(74,158,255,0.06);
    color: rgba(255,255,255,0.9);
    transform: translateY(-2px);
  }

  /* Stats row */
  .rrw-hero-stats {
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-top: 3.5rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(255,255,255,0.05);
    animation: heroStatsIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.55s both;
    flex-wrap: wrap;
  }

  @keyframes heroStatsIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .rrw-hero-stat {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .rrw-hero-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  .rrw-hero-stat-num span {
    color: #4A9EFF;
  }

  .rrw-hero-stat-label {
    font-size: 0.7rem;
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-weight: 400;
  }

  .rrw-hero-stat-divider {
    width: 1px;
    height: 32px;
    background: rgba(255,255,255,0.07);
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    .rrw-hero { padding: 4rem 0 3.5rem; }
    .rrw-hero-stats { gap: 1.25rem; }
    .rrw-hero-stat-divider { display: none; }
  }
`;

export default function Hero() {
  return (
    <>
      <style>{heroStyles}</style>
      <section className="rrw-hero">

        {/* Background */}
        <div className="rrw-hero-bg" />
        <div className="rrw-hero-glow" />
        <div className="rrw-hero-glow-2" />
        <div className="rrw-hero-grain" />

        <div className="rrw-hero-container">
          <div className="rrw-hero-inner">

            {/* Badge */}
            <div className="rrw-hero-badge">
              <span className="rrw-hero-badge-dot" />
              <span className="rrw-hero-badge-text">Lagos Car Rental Marketplace</span>
            </div>

            {/* Heading */}
            <h1 className="rrw-hero-heading">
              Find rental cars{' '}
              <span className="rrw-hero-heading-muted">near you</span>
              <br />
              in <span className="rrw-hero-heading-accent">Lagos</span>
            </h1>

            {/* Subtext */}
            <p className="rrw-hero-sub">
              Rent cars for errands, trips, or business — and contact owners directly
              through call or WhatsApp.
            </p>

            {/* CTAs */}
            <div className="rrw-hero-ctas">
              <a href="#car-listings" className="rrw-hero-btn-primary">
                Browse Cars
                <span className="rrw-hero-btn-arrow">→</span>
              </a>
              <Link to="/add-car" className="rrw-hero-btn-secondary">
                List Your Car
                <span style={{ opacity: 0.5, fontSize: '0.75rem' }}>↗</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="rrw-hero-stats">
              <div className="rrw-hero-stat">
                <span className="rrw-hero-stat-num">100<span>+</span></span>
                <span className="rrw-hero-stat-label">Cars Listed</span>
              </div>
              <div className="rrw-hero-stat-divider" />
              <div className="rrw-hero-stat">
                <span className="rrw-hero-stat-num">20<span>+</span></span>
                <span className="rrw-hero-stat-label">Locations</span>
              </div>
              <div className="rrw-hero-stat-divider" />
              <div className="rrw-hero-stat">
                <span className="rrw-hero-stat-num">24<span>/7</span></span>
                <span className="rrw-hero-stat-label">Available</span>
              </div>
              <div className="rrw-hero-stat-divider" />
              <div className="rrw-hero-stat">
                <span className="rrw-hero-stat-num">Direct<span>.</span></span>
                <span className="rrw-hero-stat-label">Owner Contact</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}