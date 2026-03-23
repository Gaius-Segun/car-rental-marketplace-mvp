import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import FilterSort from '../components/FilterSort';
import CarCard from '../components/CarCard';
import Footer from '../components/Footer';
import { getSelectedDays } from '../utils/pricing';

const homeStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-home {
    min-height: 100vh;
    background: #0c0c0e;
    color: #f0f0f0;
    font-family: 'DM Sans', sans-serif;
  }

  /* ── Success toast ── */
  .rrw-toast-wrap {
    max-width: 1280px;
    margin: 0 auto;
    padding: 1.25rem 1.5rem 0;
  }

  .rrw-toast {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    border-radius: 12px;
    border: 1px solid rgba(34,197,94,0.25);
    background: rgba(34,197,94,0.08);
    padding: 0.75rem 1rem;
    font-size: 0.8125rem;
    font-weight: 500;
    color: #86efac;
    animation: toastIn 0.4s cubic-bezier(0.16,1,0.3,1) both;
  }

  @keyframes toastIn {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rrw-toast-icon {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(34,197,94,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    flex-shrink: 0;
  }

  /* ── Main listings section ── */
  .rrw-main {
    max-width: 1280px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 5rem;
  }

  /* Section header row */
  .rrw-listings-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .rrw-listings-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.75rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1.15;
  }

  .rrw-listings-title span {
    color: #4A9EFF;
  }

  .rrw-listings-sub {
    font-size: 0.8rem;
    color: rgba(255,255,255,0.35);
    margin-top: 0.3rem;
    font-weight: 400;
  }

  .rrw-listings-count {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 0.35rem 0.85rem;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.45);
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .rrw-listings-count-num {
    color: #4A9EFF;
    font-size: 0.875rem;
  }

  /* ── Grid ── */
  .rrw-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  @media (max-width: 1024px) {
    .rrw-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 640px) {
    .rrw-grid { grid-template-columns: 1fr; }
    .rrw-listings-title { font-size: 1.35rem; }
  }

  /* Card entrance animation */
  .rrw-card-wrap {
    animation: cardFadeUp 0.5s cubic-bezier(0.16,1,0.3,1) both;
  }

  @keyframes cardFadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Stagger delays for first 9 cards */
  .rrw-card-wrap:nth-child(1)  { animation-delay: 0.05s; }
  .rrw-card-wrap:nth-child(2)  { animation-delay: 0.10s; }
  .rrw-card-wrap:nth-child(3)  { animation-delay: 0.15s; }
  .rrw-card-wrap:nth-child(4)  { animation-delay: 0.20s; }
  .rrw-card-wrap:nth-child(5)  { animation-delay: 0.25s; }
  .rrw-card-wrap:nth-child(6)  { animation-delay: 0.30s; }
  .rrw-card-wrap:nth-child(7)  { animation-delay: 0.35s; }
  .rrw-card-wrap:nth-child(8)  { animation-delay: 0.40s; }
  .rrw-card-wrap:nth-child(9)  { animation-delay: 0.45s; }

  /* ── Empty state ── */
  .rrw-empty {
    border-radius: 20px;
    border: 1px dashed rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.02);
    padding: 5rem 2rem;
    text-align: center;
    animation: cardFadeUp 0.4s ease both;
  }

  .rrw-empty-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: 0.4;
  }

  .rrw-empty-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: rgba(255,255,255,0.7);
    margin-bottom: 0.5rem;
  }

  .rrw-empty-sub {
    font-size: 0.8125rem;
    color: rgba(255,255,255,0.3);
    max-width: 320px;
    margin: 0 auto;
    line-height: 1.6;
  }

  /* ── Ambient glow behind grid ── */
  .rrw-glow-orb {
    position: fixed;
    pointer-events: none;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.06;
    z-index: 0;
  }

  .rrw-glow-orb-1 {
    width: 500px;
    height: 500px;
    background: #4A9EFF;
    top: 20%;
    left: -10%;
  }

  .rrw-glow-orb-2 {
    width: 400px;
    height: 400px;
    background: #a855f7;
    bottom: 20%;
    right: -8%;
  }
`;

export default function Home({ cars, deleteCar }) {
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const location = useLocation();
  const [successMessage, setSuccessMessage] = useState(location.state?.successMessage || '');
  const [locationSearch, setLocationSearch] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('1 day');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState('All');
  const [sortOption, setSortOption] = useState('FeaturedFirst');

  const selectedDays = getSelectedDays(selectedDuration);

  useEffect(() => {
    if (location.state?.successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
        window.history.replaceState({}, document.title);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const filteredCars = useMemo(() => {
    let updatedCars = [...cars];

    if (locationSearch.trim()) {
      updatedCars = updatedCars.filter((car) =>
        car.location.toLowerCase().includes(locationSearch.toLowerCase())
      );
    }

    if (searchTerm.trim()) {
      updatedCars = updatedCars.filter((car) => {
        const query = searchTerm.toLowerCase();
        return (
          car.name.toLowerCase().includes(query) ||
          car.type.toLowerCase().includes(query) ||
          car.location.toLowerCase().includes(query)
        );
      });
    }

    if (selectedType !== 'All') {
      updatedCars = updatedCars.filter((car) => car.type === selectedType);
    }

    if (selectedPriceRange !== 'All') {
      updatedCars = updatedCars.filter((car) => {
        if (selectedPriceRange === 'Under50000') return car.pricePerDay < 50000;
        if (selectedPriceRange === '50000to100000') return car.pricePerDay >= 50000 && car.pricePerDay <= 100000;
        if (selectedPriceRange === 'Above100000') return car.pricePerDay > 100000;
        return true;
      });
    }

    if (showFeaturedOnly) {
      updatedCars = updatedCars.filter((car) => car.featured);
    }

    if (sortOption === 'FeaturedFirst') {
      updatedCars.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
    }
    if (sortOption === 'PriceLowHigh') updatedCars.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sortOption === 'PriceHighLow') updatedCars.sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sortOption === 'NewestFirst') updatedCars.sort((a, b) => b.id - a.id);

    return updatedCars;
  }, [cars, locationSearch, searchTerm, selectedType, selectedPriceRange, sortOption, showFeaturedOnly]);

  return (
    <>
      <style>{homeStyles}</style>

      <div className="rrw-home">
        {/* Ambient background orbs */}
        <div className="rrw-glow-orb rrw-glow-orb-1" />
        <div className="rrw-glow-orb rrw-glow-orb-2" />

        <Header />
        <Hero />

        <SearchBar
          locationSearch={locationSearch}
          setLocationSearch={setLocationSearch}
          selectedDuration={selectedDuration}
          setSelectedDuration={setSelectedDuration}
        />

        <FilterSort
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedPriceRange={selectedPriceRange}
          setSelectedPriceRange={setSelectedPriceRange}
          showFeaturedOnly={showFeaturedOnly}
          setShowFeaturedOnly={setShowFeaturedOnly}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        {/* Success toast */}
        {successMessage && (
          <div className="rrw-toast-wrap">
            <div className="rrw-toast">
              <div className="rrw-toast-icon">✓</div>
              {successMessage}
            </div>
          </div>
        )}

        {/* Listings */}
        <main id="car-listings" className="rrw-main" style={{ position: 'relative', zIndex: 1 }}>
          <div className="rrw-listings-header">
            <div>
              <h2 className="rrw-listings-title">
                Available <span>Cars</span>
              </h2>
              <p className="rrw-listings-sub">Browse rental cars available across Lagos</p>
            </div>
            <div className="rrw-listings-count">
              <span className="rrw-listings-count-num">{filteredCars.length}</span>
              listings
            </div>
          </div>

          {filteredCars.length === 0 ? (
            <div className="rrw-empty">
              <div className="rrw-empty-icon">🚗</div>
              <h3 className="rrw-empty-title">No cars found</h3>
              <p className="rrw-empty-sub">
                Try changing your location, search term, or filters to find available cars.
              </p>
            </div>
          ) : (
            <div className="rrw-grid">
              {filteredCars.map((car) => (
                <div key={car.id} className="rrw-card-wrap">
                  <CarCard
                    car={car}
                    selectedDuration={selectedDuration}
                    selectedDays={selectedDays}
                    onDelete={deleteCar || (() => {})}
                  />
                </div>
              ))}
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}