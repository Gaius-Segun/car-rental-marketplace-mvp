const filterStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-filter-wrap {
    max-width: 1280px;
    margin: 0 auto;
    padding: 1.5rem 1.5rem 0;
    font-family: 'DM Sans', sans-serif;
  }

  .rrw-filter {
    background: rgba(14, 14, 18, 0.8);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 16px;
    padding: 1.1rem 1.25rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    position: relative;
    overflow: hidden;
  }

  .rrw-filter::before {
    content: '';
    position: absolute;
    top: 0; left: 20%; right: 20%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
  }

  /* Search input */
  .rrw-filter-search-wrap {
    position: relative;
    flex: 1 1 200px;
    min-width: 160px;
  }

  .rrw-filter-search-icon {
    position: absolute;
    left: 0.85rem;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.2);
    font-size: 0.75rem;
    pointer-events: none;
  }

  .rrw-filter-input {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 0.6rem 0.85rem 0.6rem 2.1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    color: rgba(255,255,255,0.75);
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    box-sizing: border-box;
  }

  .rrw-filter-input::placeholder {
    color: rgba(255,255,255,0.18);
    font-weight: 300;
  }

  .rrw-filter-input:focus {
    border-color: rgba(74,158,255,0.35);
    background: rgba(74,158,255,0.04);
    color: rgba(255,255,255,0.9);
  }

  /* Divider */
  .rrw-filter-sep {
    width: 1px;
    height: 28px;
    background: rgba(255,255,255,0.07);
    flex-shrink: 0;
  }

  @media (max-width: 768px) {
    .rrw-filter-sep { display: none; }
  }

  /* Filter group label + select */
  .rrw-filter-group {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    flex: 1 1 120px;
    min-width: 110px;
    position: relative;
  }

  .rrw-filter-label {
    font-size: 0.58rem;
    font-weight: 600;
    color: rgba(255,255,255,0.25);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding-left: 0.1rem;
  }

  .rrw-filter-select-wrap {
    position: relative;
  }

  .rrw-filter-select {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    font-weight: 500;
    color: rgba(255,255,255,0.7);
    -webkit-appearance: none;
    appearance: none;
    padding-right: 1.2rem;
    cursor: pointer;
    transition: color 0.2s;
  }

  .rrw-filter-select:focus {
    color: #ffffff;
  }

  .rrw-filter-select option {
    background: #1a1a1f;
    color: #ffffff;
  }

  .rrw-filter-arrow {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.2);
    font-size: 0.6rem;
    pointer-events: none;
  }

  /* Active indicator — when a filter is not default */
  .rrw-filter-group.is-active .rrw-filter-label {
    color: rgba(74,158,255,0.6);
  }

  .rrw-filter-group.is-active .rrw-filter-select {
    color: #4A9EFF;
  }

  /* Reset button */
  .rrw-filter-reset {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.5rem 0.85rem;
    border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.07);
    background: transparent;
    color: rgba(255,255,255,0.25);
    font-family: 'Syne', sans-serif;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    flex-shrink: 0;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
    white-space: nowrap;
  }

  .rrw-filter-reset:hover {
    border-color: rgba(239,68,68,0.25);
    color: rgba(239,68,68,0.6);
    background: rgba(239,68,68,0.04);
  }

  @media (max-width: 640px) {
    .rrw-filter {
      flex-direction: column;
      align-items: stretch;
    }
    .rrw-filter-search-wrap { flex: none; }
    .rrw-filter-group { flex: none; }
    .rrw-filter-reset { align-self: flex-start; }
  }
`;

export default function FilterSort({
  searchTerm,
  setSearchTerm,
  selectedType,
  setSelectedType,
  selectedPriceRange,
  setSelectedPriceRange,
  showFeaturedOnly,
  setShowFeaturedOnly,
  sortOption,
  setSortOption,
}) {
  const isAnyFilterActive =
    searchTerm.trim() !== '' ||
    selectedType !== 'All' ||
    selectedPriceRange !== 'All' ||
    showFeaturedOnly ||
    sortOption !== 'FeaturedFirst';

  const handleReset = () => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedPriceRange('All');
    setShowFeaturedOnly(false);
    setSortOption('FeaturedFirst');
  };

  return (
    <>
      <style>{filterStyles}</style>
      <section className="rrw-filter-wrap">
        <div className="rrw-filter">

          {/* Search */}
          <div className="rrw-filter-search-wrap">
            <span className="rrw-filter-search-icon">🔍</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, type or location…"
              className="rrw-filter-input"
            />
          </div>

          <div className="rrw-filter-sep" />

          {/* Car Type */}
          <div className={`rrw-filter-group${selectedType !== 'All' ? ' is-active' : ''}`}>
            <span className="rrw-filter-label">Car Type</span>
            <div className="rrw-filter-select-wrap">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="rrw-filter-select"
              >
                <option value="All">All Types</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Truck">Truck</option>
                <option value="Van">Van</option>
              </select>
              <span className="rrw-filter-arrow">▾</span>
            </div>
          </div>

          <div className="rrw-filter-sep" />

          {/* Price Range */}
          <div className={`rrw-filter-group${selectedPriceRange !== 'All' ? ' is-active' : ''}`}>
            <span className="rrw-filter-label">Price Range</span>
            <div className="rrw-filter-select-wrap">
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="rrw-filter-select"
              >
                <option value="All">Any Price</option>
                <option value="Under50000">Under ₦50,000/day</option>
                <option value="50000to100000">₦50k – ₦100k/day</option>
                <option value="Above100000">Over ₦100,000/day</option>
              </select>
              <span className="rrw-filter-arrow">▾</span>
            </div>
          </div>

          <div className="rrw-filter-sep" />

          {/* Listing Type */}
          <div className={`rrw-filter-group${showFeaturedOnly ? ' is-active' : ''}`}>
            <span className="rrw-filter-label">Listing Type</span>
            <div className="rrw-filter-select-wrap">
              <select
                value={showFeaturedOnly ? 'FeaturedOnly' : 'AllListings'}
                onChange={(e) => setShowFeaturedOnly(e.target.value === 'FeaturedOnly')}
                className="rrw-filter-select"
              >
                <option value="AllListings">All Listings</option>
                <option value="FeaturedOnly">Featured Only</option>
              </select>
              <span className="rrw-filter-arrow">▾</span>
            </div>
          </div>

          <div className="rrw-filter-sep" />

          {/* Sort By */}
          <div className={`rrw-filter-group${sortOption !== 'FeaturedFirst' ? ' is-active' : ''}`}>
            <span className="rrw-filter-label">Sort By</span>
            <div className="rrw-filter-select-wrap">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="rrw-filter-select"
              >
                <option value="FeaturedFirst">Featured First</option>
                <option value="PriceLowHigh">Price: Low → High</option>
                <option value="PriceHighLow">Price: High → Low</option>
                <option value="NewestFirst">Newest First</option>
              </select>
              <span className="rrw-filter-arrow">▾</span>
            </div>
          </div>

          {/* Reset — only shows when filters are active */}
          {isAnyFilterActive && (
            <button
              type="button"
              onClick={handleReset}
              className="rrw-filter-reset"
            >
              ✕ Reset
            </button>
          )}

        </div>
      </section>
    </>
  );
}