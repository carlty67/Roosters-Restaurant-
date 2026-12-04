import { restaurant } from '../content.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <p className="eyebrow">Modern Fine Dining</p>
        <h1>{restaurant.name}</h1>
        <p className="hero__tagline">{restaurant.tagline}</p>
        {restaurant.heroBadge && <p className="hero__badge">{restaurant.heroBadge}</p>}
        <div className="hero__actions">
          <a href="#menu" className="btn">
            View the menu
          </a>
          <a href="#book" className="btn btn--ghost">
            Reserve a table
          </a>
        </div>
      </div>
      <a href="#awards" className="hero__scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}
