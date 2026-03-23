import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactButtons from '../components/ContactButtons';
import { calculateTotalPrice, getSelectedDays } from '../utils/pricing';
import { formatNaira } from '../utils/currency';

const detailStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-detail-page {
    min-height: 100vh;
    background: #0c0c0e;
    color: #f0f0f0;
    font-family: 'DM Sans', sans-serif;
  }

  .rrw-detail-main {
    max-width: 1280px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 5rem;
    position: relative;
    z-index: 1;
  }

  /* Ambient orbs */
  .rrw-detail-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(130px);
    opacity: 0.06;
    pointer-events: none;
    z-index: 0;
  }
  .rrw-detail-orb-1 {
    width: 500px; height: 500px;
    background: #4A9EFF;
    top: 5%; left: -8%;
  }
  .rrw-detail-orb-2 {
    width: 350px; height: 350px;
    background: #a855f7;
    bottom: 15%; right: -5%;
  }

  /* ── Back link ── */
  .rrw-detail-back {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    font-weight: 500;
    color: rgba(255,255,255,0.35);
    text-decoration: none;
    margin-bottom: 2rem;
    transition: color 0.2s;
    letter-spacing: 0.02em;
  }

  .rrw-detail-back:hover { color: rgba(255,255,255,0.75); }

  .rrw-detail-back-icon {
    font-size: 0.75rem;
    transition: transform 0.2s;
  }

  .rrw-detail-back:hover .rrw-detail-back-icon {
    transform: translateX(-3px);
  }

  /* ── Grid ── */
  .rrw-detail-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 1.5rem;
    animation: detailFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both;
  }

  @keyframes detailFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 1024px) {
    .rrw-detail-grid { grid-template-columns: 1fr; }
  }

  /* ── Image panel ── */
  .rrw-detail-img-panel {
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    background: #111114;
    border: 1px solid rgba(255,255,255,0.06);
  }

  .rrw-detail-img {
    width: 100%;
    height: 100%;
    min-height: 380px;
    object-fit: cover;
    display: block;
    transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
  }

  .rrw-detail-img-panel:hover .rrw-detail-img {
    transform: scale(1.03);
  }

  .rrw-detail-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(0,0,0,0) 50%,
      rgba(8,8,12,0.7) 100%
    );
    pointer-events: none;
  }

  /* Badges on image */
  .rrw-detail-badges {
    position: absolute;
    top: 16px;
    left: 16px;
    display: flex;
    gap: 6px;
    z-index: 2;
  }

  .rrw-detail-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 100px;
    padding: 0.28rem 0.7rem;
    font-size: 0.65rem;
    font-weight: 700;
    font-family: 'Syne', sans-serif;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    backdrop-filter: blur(8px);
  }

  .rrw-detail-badge-featured {
    background: rgba(234,179,8,0.18);
    border: 1px solid rgba(234,179,8,0.35);
    color: #fbbf24;
  }

  .rrw-detail-badge-featured::before { content: '★ '; font-size: 0.6rem; }

  .rrw-detail-badge-new {
    background: rgba(34,197,94,0.15);
    border: 1px solid rgba(34,197,94,0.3);
    color: #4ade80;
  }

  .rrw-detail-badge-new::before { content: '◆ '; font-size: 0.45rem; }

  /* ── Info panel ── */
  .rrw-detail-panel {
    background: #111114;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    animation: detailFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.2s both;
  }

  /* Name + meta */
  .rrw-detail-name {
    font-family: 'Syne', sans-serif;
    font-size: clamp(1.6rem, 3.5vw, 2.2rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.04em;
    line-height: 1.1;
    margin-bottom: 0.35rem;
  }

  .rrw-detail-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8rem;
    color: rgba(255,255,255,0.35);
  }

  .rrw-detail-meta-dot { color: rgba(255,255,255,0.15); }

  .rrw-detail-meta-loc::before {
    content: '📍';
    font-size: 0.65rem;
    margin-right: 3px;
  }

  /* Description */
  .rrw-detail-desc {
    font-size: 0.875rem;
    line-height: 1.75;
    color: rgba(255,255,255,0.4);
    font-weight: 300;
    padding-bottom: 0.25rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }

  /* Stats grid */
  .rrw-detail-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  .rrw-detail-stat {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 12px;
    padding: 0.875rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    transition: border-color 0.2s, background 0.2s;
  }

  .rrw-detail-stat:hover {
    border-color: rgba(74,158,255,0.15);
    background: rgba(74,158,255,0.03);
  }

  .rrw-detail-stat-label {
    font-size: 0.6rem;
    font-weight: 600;
    color: rgba(255,255,255,0.25);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .rrw-detail-stat-val {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 800;
    color: rgba(255,255,255,0.85);
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .rrw-detail-stat-val.accent { color: #4A9EFF; }

  /* Actions */
  .rrw-detail-actions {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-top: auto;
  }

  .rrw-detail-btn-edit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0.72rem 1rem;
    border-radius: 10px;
    border: 1px solid rgba(74,158,255,0.2);
    background: rgba(74,158,255,0.06);
    color: rgba(74,158,255,0.85);
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
  }

  .rrw-detail-btn-edit:hover {
    border-color: rgba(74,158,255,0.4);
    background: rgba(74,158,255,0.1);
    color: #4A9EFF;
  }

  .rrw-detail-btn-delete {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0.72rem 1rem;
    border-radius: 10px;
    border: 1px solid rgba(239,68,68,0.18);
    background: rgba(239,68,68,0.05);
    color: rgba(239,68,68,0.7);
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
  }

  .rrw-detail-btn-delete:hover {
    border-color: rgba(239,68,68,0.35);
    background: rgba(239,68,68,0.1);
    color: #f87171;
  }

  .rrw-detail-contact-sep {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 0.1rem 0;
  }

  /* ── 404 state ── */
  .rrw-detail-404 {
    max-width: 1280px;
    margin: 0 auto;
    padding: 5rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    animation: detailFadeUp 0.5s ease both;
  }

  .rrw-detail-404-icon {
    font-size: 3rem;
    margin-bottom: 1.25rem;
    opacity: 0.3;
  }

  .rrw-detail-404-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.75rem;
    font-weight: 800;
    color: rgba(255,255,255,0.7);
    letter-spacing: -0.03em;
    margin-bottom: 0.6rem;
  }

  .rrw-detail-404-sub {
    font-size: 0.875rem;
    color: rgba(255,255,255,0.28);
    max-width: 320px;
    line-height: 1.65;
    margin-bottom: 2rem;
  }

  .rrw-detail-404-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.75rem 1.5rem;
    border-radius: 10px;
    background: #4A9EFF;
    color: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    text-decoration: none;
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .rrw-detail-404-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(74,158,255,0.35);
  }
`;

export default function CarDetails({ cars, deleteCar }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const car = cars.find((item) => item.id === Number(id));
  const canManageListing = car?.isNew;

  const selectedDuration = location.state?.selectedDuration || '1 day';
  const selectedDays = location.state?.selectedDays || getSelectedDays(selectedDuration);

  if (!car) {
    return (
      <>
        <style>{detailStyles}</style>
        <div className="rrw-detail-page">
          <Header />
          <main className="rrw-detail-404">
            <div className="rrw-detail-404-icon">🚗</div>
            <h1 className="rrw-detail-404-title">Car not found</h1>
            <p className="rrw-detail-404-sub">
              The car you are looking for does not exist or may have been removed.
            </p>
            <Link to="/" className="rrw-detail-404-btn">
              ← Back to Home
            </Link>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  const totalPrice = calculateTotalPrice(car.pricePerDay, selectedDays);

  return (
    <>
      <style>{detailStyles}</style>
      <div className="rrw-detail-page">
        {/* Ambient orbs */}
        <div className="rrw-detail-orb rrw-detail-orb-1" />
        <div className="rrw-detail-orb rrw-detail-orb-2" />

        <Header />

        <main className="rrw-detail-main">

          {/* Back link */}
          <Link to="/" className="rrw-detail-back">
            <span className="rrw-detail-back-icon">←</span>
            Back to listings
          </Link>

          <div className="rrw-detail-grid">

            {/* Image panel */}
            <div className="rrw-detail-img-panel">
              <img
                src={car.image}
                alt={car.name}
                className="rrw-detail-img"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/1000x700?text=Car+Image';
                }}
              />
              <div className="rrw-detail-img-overlay" />
              <div className="rrw-detail-badges">
                {car.featured && (
                  <span className="rrw-detail-badge rrw-detail-badge-featured">Featured</span>
                )}
                {car.isNew && (
                  <span className="rrw-detail-badge rrw-detail-badge-new">New</span>
                )}
              </div>
            </div>

            {/* Info panel */}
            <div className="rrw-detail-panel">

              {/* Name + meta */}
              <div>
                <h1 className="rrw-detail-name">{car.name}</h1>
                <p className="rrw-detail-meta">
                  <span>{car.type}</span>
                  <span className="rrw-detail-meta-dot">·</span>
                  <span className="rrw-detail-meta-loc">{car.location}</span>
                </p>
              </div>

              {/* Description */}
              <p className="rrw-detail-desc">{car.description}</p>

              {/* Stats grid */}
              <div className="rrw-detail-stats">
                <div className="rrw-detail-stat">
                  <span className="rrw-detail-stat-label">Price Per Day</span>
                  <span className="rrw-detail-stat-val accent">{formatNaira(car.pricePerDay)}</span>
                </div>

                <div className="rrw-detail-stat">
                  <span className="rrw-detail-stat-label">Rental Duration</span>
                  <span className="rrw-detail-stat-val">{selectedDuration}</span>
                </div>

                <div className="rrw-detail-stat">
                  <span className="rrw-detail-stat-label">Estimated Total</span>
                  <span className="rrw-detail-stat-val accent">{formatNaira(totalPrice)}</span>
                </div>

                <div className="rrw-detail-stat">
                  <span className="rrw-detail-stat-label">Contact Number</span>
                  <span className="rrw-detail-stat-val">{car.contact}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="rrw-detail-actions">
                {canManageListing && (
                  <>
                    <Link to={`/edit-car/${car.id}`} className="rrw-detail-btn-edit">
                      ✏ Edit Listing
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        const confirmed = window.confirm(`Delete ${car.name} from listings?`);
                        if (confirmed) {
                          deleteCar(car.id);
                          navigate('/', {
                            state: { successMessage: `${car.name} was deleted successfully.` },
                          });
                        }
                      }}
                      className="rrw-detail-btn-delete"
                    >
                      ✕ Delete Listing
                    </button>
                  </>
                )}

                <div className="rrw-detail-contact-sep" />
                <ContactButtons contact={car.contact} carName={car.name} />
              </div>

            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}