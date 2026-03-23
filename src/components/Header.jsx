import { Link } from 'react-router-dom';

const headerStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-header {
    position: sticky;
    top: 0;
    z-index: 50;
    font-family: 'DM Sans', sans-serif;
    animation: headerSlideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes headerSlideDown {
    from {
      opacity: 0;
      transform: translateY(-100%);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .rrw-header-inner {
    background: rgba(8, 8, 10, 0.85);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: 0 1px 40px rgba(0, 0, 0, 0.4);
    position: relative;
  }

  .rrw-header-inner::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 10%;
    right: 10%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(74, 158, 255, 0.3), transparent);
  }

  .rrw-container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 68px;
  }

  /* Logo */
  .rrw-logo {
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 2px;
    animation: fadeInLeft 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
  }

  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-16px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .rrw-logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
  }

  .rrw-logo-accent {
    color: #4A9EFF;
    font-style: italic;
    position: relative;
  }

  .rrw-logo-sub {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.6rem;
    font-weight: 400;
    color: rgba(255,255,255,0.35);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    margin-left: 6px;
    padding-left: 6px;
    border-left: 1px solid rgba(255,255,255,0.12);
    line-height: 1;
    align-self: center;
  }

  /* Nav */
  .rrw-nav {
    display: flex;
    align-items: center;
    gap: 2rem;
    animation: fadeInRight 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
  }

  @keyframes fadeInRight {
    from { opacity: 0; transform: translateX(16px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .rrw-nav-links {
    display: flex;
    align-items: center;
    gap: 1.75rem;
  }

  .rrw-nav-link {
    text-decoration: none;
    font-size: 0.8125rem;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.5);
    letter-spacing: 0.04em;
    transition: color 0.2s ease;
    position: relative;
  }

  .rrw-nav-link::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 0;
    height: 1px;
    background: #4A9EFF;
    transition: width 0.25s ease;
  }

  .rrw-nav-link:hover {
    color: rgba(255, 255, 255, 0.95);
  }

  .rrw-nav-link:hover::after {
    width: 100%;
  }

  /* Divider */
  .rrw-nav-divider {
    width: 1px;
    height: 18px;
    background: rgba(255,255,255,0.1);
  }

  /* CTA Button */
  .rrw-cta {
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.55rem 1.25rem;
    border-radius: 8px;
    font-size: 0.8125rem;
    font-weight: 600;
    font-family: 'Syne', sans-serif;
    letter-spacing: 0.02em;
    color: #ffffff;
    background: #4A9EFF;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    box-shadow: 0 0 0 0 rgba(74, 158, 255, 0);
  }

  .rrw-cta::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
    pointer-events: none;
  }

  .rrw-cta::after {
    content: '';
    position: absolute;
    inset: 0;
    background: #2563eb;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .rrw-cta:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 24px rgba(74, 158, 255, 0.45);
  }

  .rrw-cta:hover::after {
    opacity: 1;
  }

  .rrw-cta:active {
    transform: translateY(0);
  }

  .rrw-cta-text {
    position: relative;
    z-index: 1;
  }

  .rrw-cta-icon {
    position: relative;
    z-index: 1;
    font-size: 0.75rem;
    transition: transform 0.2s ease;
  }

  .rrw-cta:hover .rrw-cta-icon {
    transform: translateX(2px);
  }

  /* Status dot */
  .rrw-status {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.7rem;
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.06em;
  }

  .rrw-status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 6px rgba(34, 197, 94, 0.7);
    animation: pulse 2.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 6px rgba(34, 197, 94, 0.7); }
    50% { opacity: 0.6; box-shadow: 0 0 10px rgba(34, 197, 94, 0.4); }
  }
`;

export default function Header() {
  return (
    <>
      <style>{headerStyles}</style>
      <header className="rrw-header">
        <div className="rrw-header-inner">
          <div className="rrw-container">

            {/* Logo */}
            <Link to="/" className="rrw-logo">
              <span className="rrw-logo-text">
                Car<span className="rrw-logo-accent">R</span>entals
              </span>
              <span className="rrw-logo-sub">Lagos</span>
            </Link>

            {/* Nav */}
            <nav className="rrw-nav">
              <div className="rrw-nav-links">
                <Link to="/" className="rrw-nav-link">Home</Link>
                <div className="rrw-status">
                  <span className="rrw-status-dot" />
                  Available now
                </div>
              </div>

              <div className="rrw-nav-divider" />

              <Link to="/add-car" className="rrw-cta">
                <span className="rrw-cta-text">List Your Car</span>
                <span className="rrw-cta-icon">→</span>
              </Link>
            </nav>

          </div>
        </div>
      </header>
    </>
  );
}