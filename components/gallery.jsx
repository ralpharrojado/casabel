'use client';
import { useState, useRef } from 'react';

const GALLERY_ITEMS = [
  { w: 580, h: 520, photo: 'gallery-1.jpg', label: 'Deluxe Room',      desc: 'Warmth in every corner' },
  { w: 420, h: 520, photo: 'gallery-2.jpg', label: 'Standard Room',    desc: 'Curated for comfort' },
  { w: 480, h: 520, photo: 'gallery-3.jpg', label: 'Casa Bella',       desc: 'The little details' },
  { w: 360, h: 520, photo: 'gallery-4.jpg', label: 'Bathroom',         desc: 'Marble & rainfall' },
  { w: 480, h: 520, photo: 'gallery-5.jpg', label: 'Hot & Cold Shower',desc: 'Rain shower comfort' },
  { w: 360, h: 520, photo: 'gallery-6.jpg', label: 'Mini Kitchen',     desc: 'Home away from home' },
];

export default function Gallery() {
  const scrollRef = useRef(null);
  const [activeCaption, setActiveCaption] = useState(null);
  const drag = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const onMouseDown = (e) => {
    drag.current = { isDown: true, startX: e.pageX - scrollRef.current.offsetLeft, scrollLeft: scrollRef.current.scrollLeft };
  };
  const onMouseLeave = () => { drag.current.isDown = false; };
  const onMouseUp    = () => { drag.current.isDown = false; };
  const onMouseMove  = (e) => {
    if (!drag.current.isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    scrollRef.current.scrollLeft = drag.current.scrollLeft - (x - drag.current.startX) * 1.8;
  };

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-head reveal" style={{ marginBottom: 40 }}>
          <span className="label-spaced">Visual Journey</span>
          <div className="gold-rule" style={{ width: 60 }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 200, fontSize: 'clamp(36px, 5vw, 72px)', letterSpacing: '-0.015em', lineHeight: 1.05, textAlign: 'center' }}>
            Scenes from <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Casa Bella</em>
          </h2>
        </div>
      </div>

      <p className="gallery-hint">Drag to explore</p>

      <div
        className="gallery-scroll"
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        {GALLERY_ITEMS.map((item, i) => (
          <div
            key={i}
            className="gallery-item"
            style={{ width: item.w, height: item.h, backgroundImage: `url('/photos/${item.photo}')` }}
            onMouseEnter={() => setActiveCaption(item.desc)}
            onMouseLeave={() => setActiveCaption(null)}
          />
        ))}
      </div>

      <div className="gallery-foot reveal">
        <p className="gallery-quote">
          &ldquo;Every corner whispers of an unhurried world,
          where beauty is the only agenda.&rdquo;
        </p>
        <p className={`gallery-caption${activeCaption ? ' show' : ''}`}>
          {activeCaption || ' '}
        </p>
      </div>
    </section>
  );
}
