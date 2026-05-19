import { IconArrow } from './icons';

function MarqueeTrack() {
  const items = [
    'Boutique Staycation', 'Roxas City', 'Air-Conditioned Rooms',
    'Mini Kitchen', 'Flat-Screen TV', 'Capiz, Philippines',
    'Boutique Staycation', 'Roxas City', 'Air-Conditioned Rooms',
    'Mini Kitchen', 'Flat-Screen TV', 'Capiz, Philippines',
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <span className="hero-eyebrow">Boutique Staycation</span>
          <h1 className="hero-h1">
            Where <em>Luxury</em>
            <br />Finds Its Rest
          </h1>
          <p className="hero-sub">Tanque Ilawod · Roxas City · Capiz · Philippines</p>
          <div className="hero-cta-row">
            <a href="#booking" className="btn-gold">
              Reserve Your Stay <IconArrow />
            </a>
            <a href="#rooms" className="btn-ghost">Explore Rooms</a>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="hero-scroll-line" />
          <span>Scroll</span>
        </div>
        <div className="hero-marquee">
          <MarqueeTrack />
        </div>
      </section>

      <section className="brand">
        <div className="container">
          <div className="reveal">
            <h2>Where Every <em>Detail</em><br />Tells a Story</h2>
            <div className="brand-divider" />
            <p className="brand-italic">An intimate sanctuary in the heart of Roxas City</p>
          </div>
        </div>
      </section>
    </>
  );
}
