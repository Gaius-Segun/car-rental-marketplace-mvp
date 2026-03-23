import { durationOptions } from '../utils/pricing';

const searchBarStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-searchbar-wrap {
    max-width: 1280px;
    margin: 0 auto;
    margin-top: -40px;
    padding: 0 1.5rem;
    position: relative;
    z-index: 10;
  }

  .rrw-searchbar {
    font-family: 'DM Sans', sans-serif;
    background: rgba(18, 18, 22, 0.95);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 1.25rem 1.5rem;
    box-shadow:
      0 24px 60px rgba(0,0,0,0.5),
      0 0 0 1px rgba(255,255,255,0.03) inset;
    position: relative;
    overflow: hidden;
    animation: searchBarRise 0.6s cubic-bezier(0.16,1,0.3,1) 0.3s both;
  }

  @keyframes searchBarRise {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Top accent line */
  .rrw-searchbar::before {
    content: '';
    position: absolute;
    top: 0;
    left: 15%;
    right: 15%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(74,158,255,0.4), transparent);
  }

  /* Inner grid */
  .rrw-searchbar-grid {
    display: grid;
    grid-template-columns: 1fr 1fr auto;
    gap: 0;
    align-items: stretch;
  }

  @media (max-width: 768px) {
    .rrw-searchbar-grid {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .rrw-searchbar-divider {
      display: none !important;
    }
    .rrw-searchbar-field {
      border-right: none !important;
      border-bottom: 1px solid rgba(255,255,255,0.06) !important;
    }
    .rrw-searchbar-field:last-of-type {
      border-bottom: none !important;
    }
    .rrw-searchbar-btn-wrap {
      padding-top: 1rem;
    }
  }

  /* Field wrapper */
  .rrw-searchbar-field {
    padding: 0.5rem 1.25rem;
    border-right: 1px solid rgba(255,255,255,0.06);
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    min-width: 0;
  }

  .rrw-searchbar-field:first-child {
    padding-left: 0.25rem;
  }

  /* Label */
  .rrw-searchbar-label {
    font-size: 0.62rem;
    font-weight: 600;
    color: rgba(255,255,255,0.3);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .rrw-searchbar-label-icon {
    font-size: 0.7rem;
    opacity: 0.7;
  }

  /* Inputs & select */
  .rrw-searchbar-input,
  .rrw-searchbar-select {
    background: transparent;
    border: none;
    outline: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    color: rgba(255,255,255,0.85);
    width: 100%;
    padding: 0;
    transition: color 0.2s;
    -webkit-appearance: none;
    appearance: none;
  }

  .rrw-searchbar-input::placeholder {
    color: rgba(255,255,255,0.2);
    font-weight: 300;
  }

  .rrw-searchbar-input:focus,
  .rrw-searchbar-select:focus {
    color: #ffffff;
  }

  .rrw-searchbar-select option {
    background: #1a1a1f;
    color: #ffffff;
  }

  /* Select wrapper for custom arrow */
  .rrw-select-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  .rrw-select-arrow {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.25);
    font-size: 0.65rem;
    pointer-events: none;
  }

  /* Button wrapper */
  .rrw-searchbar-btn-wrap {
    padding-left: 1.25rem;
    display: flex;
    align-items: center;
  }

  /* Search button */
  .rrw-searchbar-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.6rem;
    border-radius: 12px;
    background: #4A9EFF;
    border: none;
    color: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    cursor: pointer;
    white-space: nowrap;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .rrw-searchbar-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
    pointer-events: none;
  }

  .rrw-searchbar-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 24px rgba(74,158,255,0.4);
  }

  .rrw-searchbar-btn:active {
    transform: translateY(0);
    box-shadow: none;
  }

  .rrw-searchbar-btn-icon {
    font-size: 0.85rem;
    transition: transform 0.2s;
  }

  .rrw-searchbar-btn:hover .rrw-searchbar-btn-icon {
    transform: translateX(2px);
  }

  /* Focus ring on field */
  .rrw-searchbar-field:focus-within .rrw-searchbar-label {
    color: rgba(74,158,255,0.7);
  }

  .rrw-searchbar-field:focus-within {
    background: rgba(74,158,255,0.03);
    border-radius: 12px;
  }
`;

export default function SearchBar({
  locationSearch,
  setLocationSearch,
  selectedDuration,
  setSelectedDuration,
}) {
  return (
    <>
      <style>{searchBarStyles}</style>
      <section className="rrw-searchbar-wrap">
        <div className="rrw-searchbar">
          <div className="rrw-searchbar-grid">

            {/* Location field */}
            <div className="rrw-searchbar-field">
              <label className="rrw-searchbar-label">
                <span className="rrw-searchbar-label-icon">📍</span>
                Location
              </label>
              <input
                type="text"
                value={locationSearch}
                onChange={(e) => setLocationSearch(e.target.value)}
                placeholder="Ikeja, Lekki, VI…"
                className="rrw-searchbar-input"
              />
            </div>

            {/* Duration field */}
            <div className="rrw-searchbar-field">
              <label className="rrw-searchbar-label">
                <span className="rrw-searchbar-label-icon">🕐</span>
                Rental Duration
              </label>
              <div className="rrw-select-wrap">
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="rrw-searchbar-select"
                >
                  {durationOptions.map((option) => (
                    <option key={option.label} value={option.label}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <span className="rrw-select-arrow">▾</span>
              </div>
            </div>

            {/* Search button */}
            <div className="rrw-searchbar-btn-wrap">
              <button
                type="button"
                onClick={() => {
                  const listingsSection = document.getElementById('car-listings');
                  listingsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rrw-searchbar-btn"
              >
                Search
                <span className="rrw-searchbar-btn-icon">→</span>
              </button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}