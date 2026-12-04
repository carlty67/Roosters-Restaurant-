import { restaurant } from '../content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="brand">{restaurant.name}</p>
          <p className="footer__muted">{restaurant.tagline}</p>
        </div>
        <div>
          <h4>Find us</h4>
          <p>
            <a href={restaurant.mapLink} target="_blank" rel="noreferrer">
              {restaurant.address}
            </a>
          </p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>
            <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a>
          </p>
          <p>
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
          </p>
          {restaurant.instagram && (
            <p>
              <a href={restaurant.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </p>
          )}
          {restaurant.tiktok && (
            <p>
              <a href={restaurant.tiktok} target="_blank" rel="noreferrer">
                TikTok
              </a>
            </p>
          )}
          {restaurant.facebook && (
            <p>
              <a href={restaurant.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </p>
          )}
        </div>
      </div>
      <p className="footer__copy">
        © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
      </p>
    </footer>
  )
}
