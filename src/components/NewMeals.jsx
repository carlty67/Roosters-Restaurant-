import { newMeals, currency } from '../content.js'

export default function NewMeals() {
  if (!newMeals.length) return null

  return (
    <section id="new" className="section section--alt">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">Fresh from the kitchen</p>
          <h2>New on the Menu</h2>
        </header>
        <div className="cards">
          {newMeals.map((meal) => (
            <article className="card" key={meal.name}>
              <div
                className="card__image"
                style={meal.image ? { backgroundImage: `url(${meal.image})` } : undefined}
                role={meal.image ? 'img' : undefined}
                aria-label={meal.image ? meal.name : undefined}
              >
                {meal.tag && <span className="card__tag">{meal.tag}</span>}
                {!meal.image && <span className="card__mark">B</span>}
              </div>
              <div className="card__body">
                <div className="card__row">
                  <h3>{meal.name}</h3>
                  <span className="price">
                    {currency}
                    {meal.price}
                  </span>
                </div>
                <p>{meal.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
