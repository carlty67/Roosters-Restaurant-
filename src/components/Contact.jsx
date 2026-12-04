import { restaurant, booking } from '../content.js'

export default function Contact() {
  const { hours, address, phone, email, mapEmbed, mapLink, privateEvents } = restaurant

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">Visit us</p>
          <h2>Find Roosters Restaurant</h2>
        </header>

        <div className="contact">
          <div className="contact__info">
            <div>
              <h3>Opening Hours</h3>
              <ul className="hours-list">
                {hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Get in touch</h3>
              <p>
                <a href={mapLink} target="_blank" rel="noreferrer">
                  {address}
                </a>
              </p>
              <p>
                <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
              </p>
              <p>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
              {booking.whatsapp && (
                <p>
                  <a href={`https://wa.me/${booking.whatsapp}`} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                </p>
              )}
            </div>

            {privateEvents && (
              <div>
                <h3>Private events</h3>
                <p className="contact__muted">{privateEvents}</p>
              </div>
            )}
          </div>

          <div className="contact__map">
            {mapEmbed ? (
              <iframe
                title="Map to Roosters Restaurant"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <a href={mapLink} target="_blank" rel="noreferrer" className="contact__mapfallback">
                <span>Open in Google Maps</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
