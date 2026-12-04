import { accolades } from '../content.js'

export default function Accolades() {
  if (!accolades.length) return null

  return (
    <section id="awards" className="accolades" aria-label="Awards and press">
      <div className="container accolades__row">
        {accolades.map((a) => (
          <div className="accolade" key={a.title}>
            <p className="accolade__title">{a.title}</p>
            <p className="accolade__source">{a.source}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
