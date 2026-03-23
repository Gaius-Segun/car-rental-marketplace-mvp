import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const addCarStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-addcar-page {
    min-height: 100vh;
    background: #0c0c0e;
    color: #f0f0f0;
    font-family: 'DM Sans', sans-serif;
  }

  .rrw-addcar-main {
    max-width: 800px;
    margin: 0 auto;
    padding: 3.5rem 1.5rem 5rem;
    position: relative;
    z-index: 1;
  }

  /* Ambient glow */
  .rrw-addcar-glow {
    position: fixed;
    top: -100px;
    right: -100px;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(74,158,255,0.07) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  /* ── Page header ── */
  .rrw-addcar-header {
    margin-bottom: 2.5rem;
    animation: addCarFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both;
  }

  @keyframes addCarFadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rrw-addcar-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.65rem;
    font-weight: 600;
    color: rgba(74,158,255,0.7);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 0.75rem;
  }

  .rrw-addcar-eyebrow::before {
    content: '';
    width: 20px;
    height: 1px;
    background: rgba(74,158,255,0.5);
  }

  .rrw-addcar-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.04em;
    line-height: 1.1;
    margin-bottom: 0.6rem;
  }

  .rrw-addcar-title span { color: #4A9EFF; }

  .rrw-addcar-subtitle {
    font-size: 0.875rem;
    color: rgba(255,255,255,0.35);
    font-weight: 300;
    line-height: 1.6;
  }

  /* ── Preview card ── */
  .rrw-preview-card {
    border-radius: 18px;
    border: 1px solid rgba(255,255,255,0.07);
    background: #111114;
    overflow: hidden;
    margin-bottom: 1.75rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    animation: addCarFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.2s both;
  }

  @media (max-width: 600px) {
    .rrw-preview-card { grid-template-columns: 1fr; }
  }

  .rrw-preview-img-wrap {
    position: relative;
    min-height: 220px;
    overflow: hidden;
  }

  .rrw-preview-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    min-height: 220px;
    transition: transform 0.5s ease;
  }

  .rrw-preview-card:hover .rrw-preview-img {
    transform: scale(1.03);
  }

  .rrw-preview-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,0,0,0.15) 0%, rgba(10,10,14,0.5) 100%);
    pointer-events: none;
  }

  .rrw-preview-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: rgba(74,158,255,0.15);
    border: 1px solid rgba(74,158,255,0.25);
    border-radius: 100px;
    padding: 0.25rem 0.65rem;
    font-size: 0.62rem;
    font-weight: 700;
    font-family: 'Syne', sans-serif;
    color: rgba(74,158,255,0.9);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    backdrop-filter: blur(8px);
  }

  .rrw-preview-badge-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #4A9EFF;
    animation: livePulse 2s ease-in-out infinite;
  }

  @keyframes livePulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  .rrw-preview-body {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
    justify-content: center;
  }

  .rrw-preview-name {
    font-family: 'Syne', sans-serif;
    font-size: 1.25rem;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .rrw-preview-name.placeholder { color: rgba(255,255,255,0.2); }

  .rrw-preview-meta {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.3);
  }

  .rrw-preview-desc {
    font-size: 0.8rem;
    color: rgba(255,255,255,0.3);
    line-height: 1.6;
    font-weight: 300;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .rrw-preview-price-box {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 10px;
    padding: 0.65rem 0.875rem;
  }

  .rrw-preview-price-label {
    font-size: 0.6rem;
    color: rgba(255,255,255,0.25);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .rrw-preview-price-val {
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 800;
    color: #4A9EFF;
    letter-spacing: -0.02em;
    margin-top: 0.1rem;
  }

  .rrw-preview-contact {
    font-size: 0.75rem;
    color: rgba(255,255,255,0.25);
  }

  .rrw-preview-contact span {
    color: rgba(255,255,255,0.6);
    font-weight: 500;
  }

  /* ── Form card ── */
  .rrw-form-card {
    background: #111114;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 18px;
    padding: 2rem;
    animation: addCarFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.3s both;
  }

  .rrw-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  @media (max-width: 560px) {
    .rrw-form-grid { grid-template-columns: 1fr; }
    .rrw-form-card { padding: 1.25rem; }
  }

  .rrw-form-full { grid-column: 1 / -1; }

  /* Field */
  .rrw-field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .rrw-field-label {
    font-size: 0.65rem;
    font-weight: 600;
    color: rgba(255,255,255,0.35);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .rrw-field-label.required::after {
    content: ' *';
    color: rgba(74,158,255,0.6);
  }

  .rrw-field-input,
  .rrw-field-select,
  .rrw-field-textarea {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    padding: 0.75rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    color: rgba(255,255,255,0.8);
    outline: none;
    width: 100%;
    box-sizing: border-box;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
    -webkit-appearance: none;
    appearance: none;
  }

  .rrw-field-input::placeholder,
  .rrw-field-textarea::placeholder {
    color: rgba(255,255,255,0.18);
    font-weight: 300;
  }

  .rrw-field-input:focus,
  .rrw-field-select:focus,
  .rrw-field-textarea:focus {
    border-color: rgba(74,158,255,0.4);
    background: rgba(74,158,255,0.04);
    color: #ffffff;
  }

  .rrw-field-input.has-error,
  .rrw-field-select.has-error,
  .rrw-field-textarea.has-error {
    border-color: rgba(239,68,68,0.4);
    background: rgba(239,68,68,0.04);
  }

  /* Select wrapper */
  .rrw-select-wrap {
    position: relative;
  }

  .rrw-select-wrap .rrw-field-select {
    padding-right: 2rem;
  }

  .rrw-select-icon {
    position: absolute;
    right: 0.875rem;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.2);
    font-size: 0.65rem;
    pointer-events: none;
  }

  .rrw-field-select option {
    background: #1a1a1f;
    color: #ffffff;
  }

  .rrw-field-textarea {
    resize: vertical;
    min-height: 100px;
    line-height: 1.6;
  }

  /* Error text */
  .rrw-field-error {
    font-size: 0.7rem;
    color: rgba(239,68,68,0.75);
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }

  .rrw-field-error::before { content: '⚠'; font-size: 0.65rem; }

  /* Form divider */
  .rrw-form-divider {
    grid-column: 1 / -1;
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 0.25rem 0;
  }

  /* Section label */
  .rrw-form-section-label {
    grid-column: 1 / -1;
    font-size: 0.65rem;
    font-weight: 700;
    color: rgba(255,255,255,0.2);
    text-transform: uppercase;
    letter-spacing: 0.14em;
    padding-top: 0.25rem;
  }

  /* Submit button */
  .rrw-submit-btn {
    grid-column: 1 / -1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.9rem 1.5rem;
    border-radius: 12px;
    border: none;
    background: #4A9EFF;
    color: #ffffff;
    font-family: 'Syne', sans-serif;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    cursor: pointer;
    margin-top: 0.5rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .rrw-submit-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%);
    pointer-events: none;
  }

  .rrw-submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(74,158,255,0.4);
  }

  .rrw-submit-btn:active { transform: translateY(0); }

  .rrw-submit-arrow {
    transition: transform 0.2s;
  }

  .rrw-submit-btn:hover .rrw-submit-arrow {
    transform: translateX(3px);
  }
`;

export default function AddCar({
  addCar,
  updateCar,
  cars = [],
  isEditMode = false,
}) {
  const navigate = useNavigate();
  const { id } = useParams();

  const existingCar = isEditMode
    ? cars.find((car) => car.id === Number(id) && car.isNew)
    : null;

  const [formData, setFormData] = useState({
    name: '',
    type: 'Sedan',
    location: '',
    pricePerDay: '',
    image: '',
    contact: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && existingCar) {
      setFormData({
        name: existingCar.name || '',
        type: existingCar.type || 'Sedan',
        location: existingCar.location || '',
        pricePerDay: existingCar.pricePerDay || '',
        image: existingCar.image || '',
        contact: existingCar.contact || '',
        description: existingCar.description || '',
      });
    }
  }, [isEditMode, existingCar]);

  useEffect(() => {
    if (isEditMode && !existingCar) {
      navigate('/', {
        replace: true,
        state: { successMessage: 'That listing cannot be edited or no longer exists.' },
      });
    }
  }, [isEditMode, existingCar, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Car name is required';
    if (!formData.type.trim()) newErrors.type = 'Please select a car type';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.pricePerDay || Number(formData.pricePerDay) <= 0)
      newErrors.pricePerDay = 'Price must be greater than 0';
    if (!formData.contact.trim()) newErrors.contact = 'Contact number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const cleanedCar = {
      name: formData.name.trim(),
      type: formData.type,
      location: formData.location.trim(),
      pricePerDay: Number(formData.pricePerDay),
      image: formData.image.trim() || 'https://via.placeholder.com/800x500?text=Car+Image',
      contact: formData.contact.trim(),
      description: formData.description.trim() || 'User-submitted rental vehicle available for hire.',
    };

    if (isEditMode && existingCar) {
      updateCar({ ...existingCar, ...cleanedCar });
      navigate('/', { state: { successMessage: `${cleanedCar.name} was updated successfully.` } });
      return;
    }

    addCar(cleanedCar);
    navigate('/', { state: { successMessage: 'Your car was listed successfully.' } });
  };

  return (
    <>
      <style>{addCarStyles}</style>
      <div className="rrw-addcar-page">
        <div className="rrw-addcar-glow" />
        <Header />

        <main className="rrw-addcar-main">

          {/* Page header */}
          <div className="rrw-addcar-header">
            <p className="rrw-addcar-eyebrow">
              {isEditMode ? 'Edit Listing' : 'New Listing'}
            </p>
            <h1 className="rrw-addcar-title">
              {isEditMode ? 'Update Your ' : 'List Your '}
              <span>Car</span>
            </h1>
            <p className="rrw-addcar-subtitle">
              {isEditMode
                ? 'Update your vehicle listing details below.'
                : 'Add your vehicle to the marketplace and let renters contact you directly.'}
            </p>
          </div>

          {/* Live preview */}
          <div className="rrw-preview-card">
            <div className="rrw-preview-img-wrap">
              <img
                src={formData.image.trim() || 'https://via.placeholder.com/800x500?text=Car+Preview'}
                alt={formData.name || 'Car preview'}
                className="rrw-preview-img"
                onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/800x500?text=Car+Preview'; }}
              />
              <div className="rrw-preview-img-overlay" />
              <div className="rrw-preview-badge">
                <span className="rrw-preview-badge-dot" />
                Live Preview
              </div>
            </div>

            <div className="rrw-preview-body">
              <h2 className={`rrw-preview-name${!formData.name ? ' placeholder' : ''}`}>
                {formData.name || 'Your car name'}
              </h2>
              <p className="rrw-preview-meta">
                {formData.type || 'Car Type'} · {formData.location || 'Location'}
              </p>
              <p className="rrw-preview-desc">
                {formData.description || 'Your car description will appear here.'}
              </p>
              <div className="rrw-preview-price-box">
                <p className="rrw-preview-price-label">Price Per Day</p>
                <p className="rrw-preview-price-val">
                  {formData.pricePerDay ? `₦${Number(formData.pricePerDay).toLocaleString()}` : '₦ —'}
                </p>
              </div>
              <p className="rrw-preview-contact">
                Contact: <span>{formData.contact || 'No contact yet'}</span>
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rrw-form-card">
            <form onSubmit={handleSubmit}>
              <div className="rrw-form-grid">

                <p className="rrw-form-section-label">Vehicle Info</p>

                {/* Car Name */}
                <div className="rrw-field">
                  <label className="rrw-field-label required">Car Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Toyota Corolla"
                    className={`rrw-field-input${errors.name ? ' has-error' : ''}`}
                  />
                  {errors.name && <span className="rrw-field-error">{errors.name}</span>}
                </div>

                {/* Car Type */}
                <div className="rrw-field">
                  <label className="rrw-field-label required">Car Type</label>
                  <div className="rrw-select-wrap">
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className={`rrw-field-select${errors.type ? ' has-error' : ''}`}
                    >
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Truck">Truck</option>
                      <option value="Van">Van</option>
                    </select>
                    <span className="rrw-select-icon">▾</span>
                  </div>
                  {errors.type && <span className="rrw-field-error">{errors.type}</span>}
                </div>

                {/* Location */}
                <div className="rrw-field">
                  <label className="rrw-field-label required">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Ikeja or Lekki"
                    className={`rrw-field-input${errors.location ? ' has-error' : ''}`}
                  />
                  {errors.location && <span className="rrw-field-error">{errors.location}</span>}
                </div>

                {/* Price */}
                <div className="rrw-field">
                  <label className="rrw-field-label required">Price Per Day (₦)</label>
                  <input
                    type="number"
                    name="pricePerDay"
                    value={formData.pricePerDay}
                    onChange={handleChange}
                    placeholder="e.g. 50000"
                    className={`rrw-field-input${errors.pricePerDay ? ' has-error' : ''}`}
                  />
                  {errors.pricePerDay && <span className="rrw-field-error">{errors.pricePerDay}</span>}
                </div>

                <div className="rrw-form-divider" />
                <p className="rrw-form-section-label">Media & Contact</p>

                {/* Image URL */}
                <div className="rrw-field">
                  <label className="rrw-field-label">Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://image-link"
                    className="rrw-field-input"
                  />
                </div>

                {/* Contact */}
                <div className="rrw-field">
                  <label className="rrw-field-label required">Contact Number</label>
                  <input
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="e.g. 08012345678"
                    className={`rrw-field-input${errors.contact ? ' has-error' : ''}`}
                  />
                  {errors.contact && <span className="rrw-field-error">{errors.contact}</span>}
                </div>

                {/* Description */}
                <div className="rrw-field rrw-form-full">
                  <label className="rrw-field-label">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Tell renters a bit about the car…"
                    rows="4"
                    className="rrw-field-textarea"
                  />
                </div>

                {/* Submit */}
                <button type="submit" className="rrw-submit-btn">
                  {isEditMode ? 'Update Listing' : 'List My Car'}
                  <span className="rrw-submit-arrow">→</span>
                </button>

              </div>
            </form>
          </div>

        </main>

        <Footer />
      </div>
    </>
  );
}