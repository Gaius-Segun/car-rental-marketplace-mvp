const footerStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-footer {
    font-family: 'DM Sans', sans-serif;
    background: #08080a;
    border-top: 1px solid rgba(255,255,255,0.06);
    position: relative;
    overflow: hidden;
  }

  .rrw-footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(74, 158, 255, 0.4), transparent);
  }

  /* Subtle grid texture */
  .rrw-footer::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .rrw-footer-container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 4rem 1.5rem 2rem;
    position: relative;
    z-index: 1;
  }

  /* Top section */
  .rrw-footer-top {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr 1fr;
    gap: 3rem;
    padding-bottom: 3rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  @media (max-width: 768px) {
    .rrw-footer-top {
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
    .rrw-footer-brand {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 480px) {
    .rrw-footer-top {
      grid-template-columns: 1fr;
    }
  }

  /* Brand column */
  .rrw-footer-brand {}

  .rrw-footer-logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.2rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1rem;
  }

  .rrw-footer-logo-accent {
    color: #4A9EFF;
    font-style: italic;
  }

  .rrw-footer-logo-tag {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.55rem;
    font-weight: 400;
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding-left: 6px;
    border-left: 1px solid rgba(255,255,255,0.1);
  }

  .rrw-footer-tagline {
    font-size: 0.8125rem;
    color: rgba(255,255,255,0.4);
    line-height: 1.7;
    max-width: 240px;
    margin-bottom: 1.5rem;
  }

  /* Newsletter */
  .rrw-footer-newsletter {
    display: flex;
    gap: 0;
    max-width: 260px;
  }

  .rrw-footer-input {
    flex: 1;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-right: none;
    border-radius: 8px 0 0 8px;
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
    font-family: 'DM Sans', sans-serif;
    color: rgba(255,255,255,0.7);
    outline: none;
    transition: border-color 0.2s, background 0.2s;
  }

  .rrw-footer-input::placeholder {
    color: rgba(255,255,255,0.2);
  }

  .rrw-footer-input:focus {
    border-color: rgba(74,158,255,0.4);
    background: rgba(74,158,255,0.05);
  }

  .rrw-footer-input-btn {
    background: #4A9EFF;
    border: none;
    border-radius: 0 8px 8px 0;
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    color: white;
    font-size: 0.75rem;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    transition: background 0.2s, transform 0.15s;
    white-space: nowrap;
  }

  .rrw-footer-input-btn:hover {
    background: #2563eb;
    transform: translateX(1px);
  }

  /* Link columns */
  .rrw-footer-col-title {
    font-family: 'Syne', sans-serif;
    font-size: 0.7rem;
    font-weight: 700;
    color: rgba(255,255,255,0.9);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    margin-bottom: 1.25rem;
  }

  .rrw-footer-links {
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .rrw-footer-link {
    text-decoration: none;
    font-size: 0.8125rem;
    color: rgba(255,255,255,0.38);
    transition: color 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .rrw-footer-link:hover {
    color: rgba(255,255,255,0.85);
  }

  .rrw-footer-link:hover .rrw-link-arrow {
    transform: translateX(3px);
    color: #4A9EFF;
  }

  .rrw-link-arrow {
    font-size: 0.65rem;
    transition: transform 0.2s, color 0.2s;
    color: rgba(255,255,255,0.15);
  }

  /* Bottom bar */
  .rrw-footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1.75rem;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .rrw-footer-copy {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.22);
    letter-spacing: 0.02em;
  }

  .rrw-footer-copy span {
    color: rgba(255,255,255,0.35);
  }

  /* Status badge */
  .rrw-footer-status {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.7rem;
    color: rgba(255,255,255,0.28);
    letter-spacing: 0.04em;
  }

  .rrw-footer-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);
    animation: footerPulse 3s ease-in-out infinite;
  }

  @keyframes footerPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  /* Social icons */
  .rrw-footer-socials {
    display: flex;
    gap: 0.6rem;
  }

  .rrw-social-btn {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.03);
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(255,255,255,0.3);
    font-size: 0.75rem;
    text-decoration: none;
    transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.2s;
    cursor: pointer;
  }

  .rrw-social-btn:hover {
    border-color: rgba(74,158,255,0.35);
    background: rgba(74,158,255,0.08);
    color: #4A9EFF;
    transform: translateY(-2px);
  }
`;

const LinkItem = ({ href = '#', children }) => (
  <li>
    <a href={href} className="rrw-footer-link">
      <span className="rrw-link-arrow">›</span>
      {children}
    </a>
  </li>
);

export default function Footer() {
  return (
    <>
      <style>{footerStyles}</style>
      <footer className="rrw-footer">
        <div className="rrw-footer-container">

          {/* Top grid */}
          <div className="rrw-footer-top">

            {/* Brand */}
            <div className="rrw-footer-brand">
              <a href="/" className="rrw-footer-logo">
                Car<span className="rrw-footer-logo-accent">R</span>entals
                <span className="rrw-footer-logo-tag">Lagos</span>
              </a>
              <p className="rrw-footer-tagline">
                Helping you find premium cars and connect with owners directly across Lagos.
              </p>
              <div className="rrw-footer-newsletter">
                <input
                  type="email"
                  placeholder="Your email"
                  className="rrw-footer-input"
                />
                <button className="rrw-footer-input-btn">Subscribe</button>
              </div>
            </div>

            {/* Top Cities */}
            <div>
              <p className="rrw-footer-col-title">Top Areas</p>
              <ul className="rrw-footer-links">
                <LinkItem>Victoria Island</LinkItem>
                <LinkItem>Lekki</LinkItem>
                <LinkItem>Ikeja</LinkItem>
                <LinkItem>Surulere</LinkItem>
                <LinkItem>Ajah</LinkItem>
              </ul>
            </div>

            {/* Explore */}
            <div>
              <p className="rrw-footer-col-title">Explore</p>
              <ul className="rrw-footer-links">
                <LinkItem>All Cars</LinkItem>
                <LinkItem>List Your Car</LinkItem>
                <LinkItem>Chauffeur Service</LinkItem>
                <LinkItem>Airport Transfers</LinkItem>
                <LinkItem>Long Term Hire</LinkItem>
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="rrw-footer-col-title">Company</p>
              <ul className="rrw-footer-links">
                <LinkItem>About Us</LinkItem>
                <LinkItem>How It Works</LinkItem>
                <LinkItem>Privacy Policy</LinkItem>
                <LinkItem>Terms of Use</LinkItem>
                <LinkItem>Contact</LinkItem>
              </ul>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="rrw-footer-bottom">
            <p className="rrw-footer-copy">
              © 2026 <span>Car Rentals Lagos.</span> All rights reserved.
            </p>

            <div className="rrw-footer-status">
              <span className="rrw-footer-dot" />
              All systems operational
            </div>

            <div className="rrw-footer-socials">
              {['ig', 'tw', 'fb', 'in'].map((s) => (
                <a key={s} href="#" className="rrw-social-btn">
                  {s === 'ig' ? '📷' : s === 'tw' ? '𝕏' : s === 'fb' ? 'f' : 'in'}
                </a>
              ))}
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}