import { useState } from 'react'
import { menus, currency } from '../content.js'

export default function Menu() {
  const [activeId, setActiveId] = useState(menus[0]?.id)
  const active = menus.find((m) => m.id === activeId) ?? menus[0]
  if (!active) return null

  return (
    <section id="menu" className="section">
      <div className="container container--narrow">
        <header className="section__head">
          <p className="eyebrow">Taste</p>
          <h2>The Menu</h2>
        </header>

        <div className="tabs" role="tablist" aria-label="Menus">
          {menus.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={m.id === active.id}
              className={`tab ${m.id === active.id ? 'tab--active' : ''}`}
              onClick={() => setActiveId(m.id)}
            >
              {m.name}
            </button>
          ))}
        </div>

        {active.note && <p className="menu__note">{active.note}</p>}

        {active.sections.map((section) => (
          <div className="menu__section" key={section.title}>
            <h3 className="menu__title">{section.title}</h3>
            <ul>
              {section.dishes.map((dish) => (
                <li className="dish" key={dish.name}>
                  <div className="dish__top">
                    <span className="dish__name">
                      {dish.name}
                      {dish.veg && (
                        <abbr className="badge" title="Vegetarian">
                          V
                        </abbr>
                      )}
                      {dish.gf && (
                        <abbr className="badge" title="Gluten-free">
                          GF
                        </abbr>
                      )}
                    </span>
                    <span className="dish__dots" aria-hidden="true" />
                    <span className="price">
                      {currency}
                      {dish.price}
                    </span>
                  </div>
                  {dish.description && <p className="dish__desc">{dish.description}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <p className="menu__legend">
          <span className="badge">V</span> Vegetarian &nbsp; <span className="badge">GF</span>{' '}
          Gluten-free. Please tell us about any allergies when you book.
        </p>
      </div>
    </section>
  )
}
