import { signatures } from '../content.js'

export default function Signatures() {
  if (!signatures.length) return null

  return (
    <section id="signatures" className="section">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">What we are known for</p>
          <h2>Our Signatures</h2>
        </header>
        <div className="features">
          {signatures.map((s, i) => (
            <article className={`feature ${i % 2 ? 'feature--flip' : ''}`} key={s.title}>
              <div
                className="feature__image"
                style={s.image ? { backgroundImage: `url(${s.image})` } : undefined}
                role={s.image ? 'img' : undefined}
                aria-label={s.image ? s.title : undefined}
              >
                {!s.image && <span className="card__mark">B</span>}
              </div>
              <div className="feature__text">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.cta && (
                  <a href={s.link || '#menu'} className="btn btn--ghost btn--small">
                    {s.cta}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
