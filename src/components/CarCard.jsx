import { Link } from 'react-router-dom';
import { calculateTotalPrice } from '../utils/pricing';
import { formatNaira } from '../utils/currency';
import ContactButtons from './ContactButtons';

const cardStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-card {
    font-family: 'DM Sans', sans-serif;
    background: #111114;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 18px;
    overflow: hidden;
    transition: transform 0.3s cubic-bezier(0.16,1,0.3,1),
                box-shadow 0.3s cubic-bezier(0.16,1,0.3,1),
                border-color 0.3s ease;
    position: relative;
  }

  .rrw-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(74,158,255,0.12);
    border-color: rgba(74,158,255,0.15);
  }

  /* ── Image area ── */
  .rrw-card-img-wrap {
    position: relative;
    overflow: hidden;
  }

  .rrw-card-img {
    width: 100%;
    height: 210px;
    object-fit: cover;
    display: block;
    transition: transform 0.5s cubic-bezier(0.16,1,0.3,1);
  }

  .rrw-card:hover .rrw-card-img {
    transform: scale(1.04);
  }

  /* Image gradient overlay */
  .rrw-card-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(0,0,0,0.05) 0%,
      rgba(0,0,0,0.0) 40%,
      rgba(10,10,14,0.75) 100%
    );
    pointer-events: none;
  }

  /* Badges */
  .rrw-card-badges {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    gap: 6px;
    z-index: 2;
  }

  .rrw-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 100px;
    padding: 0.28rem 0.65rem;
    font-size: 0.65rem;
    font-weight: 700;
    font-family: 'Syne', sans-serif;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    backdrop-filter: blur(8px);
  }

  .rrw-badge-featured {
    background: rgba(234,179,8,0.18);
    border: 1px solid rgba(234,179,8,0.35);
    color: #fbbf24;
  }

  .rrw-badge-featured::before {
    content: '★';
    font-size: 0.6rem;
  }

  .rrw-badge-new {
    background: rgba(34,197,94,0.15);
    border: 1px solid rgba(34,197,94,0.3);
    color: #4ade80;
  }

  .rrw-badge-new::before {
    content: '◆';
    font-size: 0.45rem;
  }

  /* Price chip pinned bottom-right of image */
  .rrw-card-price-chip {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(8,8,10,0.85);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 0.3rem 0.65rem;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    z-index: 2;
  }

  .rrw-card-price-amount {
    font-family: 'Syne', sans-serif;
    font-size: 0.875rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  .rrw-card-price-label {
    font-size: 0.6rem;
    color: rgba(255,255,255,0.35);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* ── Body ── */
  .rrw-card-body {
    padding: 1.125rem 1.25rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  /* Name + meta */
  .rrw-card-name-row {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .rrw-card-name {
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .rrw-card-meta {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.35);
    font-weight: 400;
  }

  .rrw-card-meta-sep {
    color: rgba(255,255,255,0.15);
  }

  .rrw-card-meta-loc::before {
    content: '📍';
    font-size: 0.65rem;
    margin-right: 2px;
  }

  /* Description */
  .rrw-card-desc {
    font-size: 0.8rem;
    line-height: 1.65;
    color: rgba(255,255,255,0.32);
    font-weight: 300;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Duration + total box */
  .rrw-card-pricing-box {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 12px;
    padding: 0.875rem 1rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem 0;
  }

  .rrw-card-pricing-item {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .rrw-card-pricing-item:last-child {
    align-items: flex-end;
  }

  .rrw-pricing-label {
    font-size: 0.65rem;
    color: rgba(255,255,255,0.28);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-weight: 500;
  }

  .rrw-pricing-value {
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    color: rgba(255,255,255,0.8);
    letter-spacing: -0.01em;
  }

  .rrw-pricing-total {
    font-size: 1.1rem;
    color: #4A9EFF;
  }

  /* Divider inside box */
  .rrw-card-pricing-divider {
    grid-column: 1 / -1;
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 0.25rem 0;
  }

  /* Actions */
  .rrw-card-actions {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  /* View Details */
  .rrw-card-btn-view {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0.7rem 1rem;
    border-radius: 10px;
    background: #4A9EFF;
    color: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-decoration: none;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .rrw-card-btn-view::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%);
    pointer-events: none;
  }

  .rrw-card-btn-view:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(74,158,255,0.35);
  }

  .rrw-card-btn-view-arrow {
    transition: transform 0.2s;
    font-size: 0.9rem;
  }

  .rrw-card-btn-view:hover .rrw-card-btn-view-arrow {
    transform: translateX(3px);
  }

  /* Edit */
  .rrw-card-btn-edit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0.65rem 1rem;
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

  .rrw-card-btn-edit:hover {
    border-color: rgba(74,158,255,0.4);
    background: rgba(74,158,255,0.1);
    color: #4A9EFF;
  }

  /* Delete */
  .rrw-card-btn-delete {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0.65rem 1rem;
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

  .rrw-card-btn-delete:hover {
    border-color: rgba(239,68,68,0.35);
    background: rgba(239,68,68,0.1);
    color: #f87171;
  }

  /* Separator before contact buttons */
  .rrw-card-contact-sep {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 0.25rem 0;
  }
`;

export default function CarCard({
  car,
  selectedDuration = '1 day',
  selectedDays = 1,
  onDelete,
}) {
  const totalPrice = calculateTotalPrice(car.pricePerDay, selectedDays);
  const canManageListing = car.isNew;

  return (
    <>
      <style>{cardStyles}</style>
      <article className="rrw-card">

        {/* Image */}
        <div className="rrw-card-img-wrap">
          <img
            src={car.image}
            alt={car.name}
            className="rrw-card-img"
            onError={(e) => {
              e.currentTarget.src =
                'https://via.placeholder.com/800x500?text=Car+Image';
            }}
          />
          <div className="rrw-card-img-overlay" />

          {/* Badges */}
          <div className="rrw-card-badges">
            {car.featured && (
              <span className="rrw-badge rrw-badge-featured">Featured</span>
            )}
            {car.isNew && (
              <span className="rrw-badge rrw-badge-new">New</span>
            )}
          </div>

          {/* Price chip */}
          <div className="rrw-card-price-chip">
            <span className="rrw-card-price-amount">{formatNaira(car.pricePerDay)}</span>
            <span className="rrw-card-price-label">per day</span>
          </div>
        </div>

        {/* Body */}
        <div className="rrw-card-body">

          {/* Name + meta */}
          <div className="rrw-card-name-row">
            <h3 className="rrw-card-name">{car.name}</h3>
            <p className="rrw-card-meta">
              <span>{car.type}</span>
              <span className="rrw-card-meta-sep">·</span>
              <span className="rrw-card-meta-loc">{car.location}</span>
            </p>
          </div>

          {/* Description */}
          <p className="rrw-card-desc">{car.description}</p>

          {/* Pricing box */}
          <div className="rrw-card-pricing-box">
            <div className="rrw-card-pricing-item">
              <span className="rrw-pricing-label">Duration</span>
              <span className="rrw-pricing-value">{selectedDuration}</span>
            </div>
            <div className="rrw-card-pricing-item">
              <span className="rrw-pricing-label">Total</span>
              <span className={`rrw-pricing-value rrw-pricing-total`}>{formatNaira(totalPrice)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="rrw-card-actions">
            <Link
              to={`/car/${car.id}`}
              state={{ selectedDuration, selectedDays }}
              className="rrw-card-btn-view"
            >
              View Details
              <span className="rrw-card-btn-view-arrow">→</span>
            </Link>

            {canManageListing && (
              <>
                <Link to={`/edit-car/${car.id}`} className="rrw-card-btn-edit">
                  ✏ Edit Listing
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const confirmed = window.confirm(
                      `Delete ${car.name} from listings?`
                    );
                    if (confirmed) onDelete(car.id);
                  }}
                  className="rrw-card-btn-delete"
                >
                  ✕ Delete Listing
                </button>
              </>
            )}

            <div className="rrw-card-contact-sep" />
            <ContactButtons contact={car.contact} carName={car.name} />
          </div>

        </div>
      </article>
    </>
  );
}