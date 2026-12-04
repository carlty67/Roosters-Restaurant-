import { restaurant } from '../content.js'

export default function Story() {
  const { story } = restaurant

  return (
    <section id="story" className="section section--alt">
      <div className="container story">
        <div
          className="story__image"
          style={story.image ? { backgroundImage: `url(${story.image})` } : undefined}
          role={story.image ? 'img' : undefined}
          aria-label={story.image ? story.imageCaption : undefined}
        >
          {!story.image && <span className="card__mark">B</span>}
        </div>
        <div>
          <p className="eyebrow">About us</p>
          <h2>{story.heading}</h2>
          {story.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {story.imageCaption && <p className="story__caption">{story.imageCaption}</p>}
        </div>
      </div>
    </section>
  )
}
