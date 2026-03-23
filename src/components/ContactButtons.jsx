import { formatWhatsAppNumber } from '../utils/phone';

const contactStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .rrw-contact-btns {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  @media (min-width: 480px) {
    .rrw-contact-btns { flex-direction: row; }
    .rrw-contact-btn  { flex: 1; }
  }

  /* Shared button base */
  .rrw-contact-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.1rem;
    border-radius: 10px;
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-decoration: none;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    white-space: nowrap;
  }

  .rrw-contact-btn:active { transform: scale(0.98); }

  /* Shimmer layer */
  .rrw-contact-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 55%);
    pointer-events: none;
  }

  /* Icon wrapper */
  .rrw-contact-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 6px;
    flex-shrink: 0;
    font-size: 0.85rem;
    transition: transform 0.2s ease;
  }

  .rrw-contact-btn:hover .rrw-contact-icon {
    transform: scale(1.15);
  }

  /* ── Call button ── */
  .rrw-contact-btn-call {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.85);
  }

  .rrw-contact-btn-call:hover {
    background: rgba(255,255,255,0.11);
    border-color: rgba(255,255,255,0.18);
    color: #ffffff;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.3);
  }

  .rrw-contact-icon-call {
    background: rgba(255,255,255,0.08);
  }

  /* ── WhatsApp button ── */
  .rrw-contact-btn-wa {
    background: rgba(37,211,102,0.12);
    border: 1px solid rgba(37,211,102,0.22);
    color: rgba(37,211,102,0.9);
  }

  .rrw-contact-btn-wa:hover {
    background: rgba(37,211,102,0.18);
    border-color: rgba(37,211,102,0.4);
    color: #25d366;
    transform: translateY(-1px);
    box-shadow: 0 6px 22px rgba(37,211,102,0.2);
  }

  .rrw-contact-icon-wa {
    background: rgba(37,211,102,0.1);
  }

  /* WhatsApp SVG icon */
  .rrw-wa-svg {
    width: 13px;
    height: 13px;
    fill: currentColor;
  }

  /* Phone SVG icon */
  .rrw-phone-svg {
    width: 12px;
    height: 12px;
    fill: currentColor;
  }
`;

export default function ContactButtons({ contact, carName = 'this car' }) {
  const whatsappNumber = formatWhatsAppNumber(contact);
  const message = encodeURIComponent(
    `Hi, I'm interested in your ${carName} listed on Car Rentals Lagos.`
  );

  return (
    <>
      <style>{contactStyles}</style>
      <div className="rrw-contact-btns">

        {/* Call */}
        <a href={`tel:${contact}`} className="rrw-contact-btn rrw-contact-btn-call">
          <span className="rrw-contact-icon rrw-contact-icon-call">
            <svg className="rrw-phone-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
          </span>
          Call Owner
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${message}`}
          target="_blank"
          rel="noreferrer"
          className="rrw-contact-btn rrw-contact-btn-wa"
        >
          <span className="rrw-contact-icon rrw-contact-icon-wa">
            <svg className="rrw-wa-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </span>
          WhatsApp Owner
        </a>

      </div>
    </>
  );
}