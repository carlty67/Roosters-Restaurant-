import { menuPdf } from '../content.js'

export default function MenuPages() {
  return (
    <section id="menu" className="section">
      <div className="container menu-wide">
        <header className="section__head">
          <p className="eyebrow">Taste</p>
          <h2>The Menu</h2>
        </header>

        {menuPdf.jumps?.length > 0 && (
          <nav className="menu-jump" aria-label="Jump to a menu section">
            {menuPdf.jumps.map((j) => (
              <a key={j.label} href={`#menu-page-${j.page}`}>
                {j.label}
              </a>
            ))}
          </nav>
        )}

        {menuPdf.pages.map((src, i) => (
          <img
            key={src}
            id={`menu-page-${i + 1}`}
            src={src}
            alt={`Menu page ${i + 1}`}
            className="menu-page"
          />
        ))}

        {menuPdf.file && (
          <p style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <a className="btn" href={menuPdf.file} target="_blank" rel="noreferrer">
              Download the menu (PDF)
            </a>
          </p>
        )}
      </div>
    </section>
  )
}