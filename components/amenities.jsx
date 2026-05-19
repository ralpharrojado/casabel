'use client';
import { useState, useEffect } from 'react';
import { IconAc, IconWifiLg, IconDining, IconBed, IconParking, IconEvent } from './icons';

const AMENITIES_DATA = [
  {
    Icon: IconAc,
    name: 'Air Conditioning',
    desc: 'Every room is kept at your ideal temperature with reliable, whisper-quiet air conditioning for a restful night no matter the season.',
  },
  {
    Icon: IconWifiLg,
    name: 'High-Speed Wi-Fi',
    desc: 'Stay connected with fast, reliable Wi-Fi throughout the property — whether you are catching up on work or sharing your stay online.',
  },
  {
    Icon: IconDining,
    name: 'Mini Kitchen',
    desc: 'Each room is equipped with a mini kitchen, electric kettle, and mini refrigerator — all you need to feel right at home.',
  },
  {
    Icon: IconBed,
    name: 'Hot & Cold Shower',
    desc: 'Start or end your day in comfort with a full hot and cold shower system in every private bathroom.',
  },
  {
    Icon: IconParking,
    name: 'Free Parking',
    desc: 'Secure, complimentary on-site parking for all registered guests — arrive without a worry and leave whenever you are ready.',
  },
  {
    Icon: IconEvent,
    name: 'Flat-Screen TV',
    desc: 'Unwind with a wide-screen television in every room — catch your favorite shows or simply let the evening roll by.',
  },
];

const REVIEWS_DATA = [
  {
    text: '"Highly recommended when you go to Roxas! So relaxing! Looks expensive 🔥 The Best!"',
    stars: '★★★★★',
    name: 'Rach Badz',
  },
  {
    text: '"Thank you for a comfortable and relaxing accommodation. Till next time ❤"',
    stars: '★★★★★',
    name: 'Alliah',
  },
  {
    text: '"A hidden gem in Roxas City. The ambiance is unmatched — every corner feels curated with quiet intention. Will definitely be back."',
    stars: '★★★★★',
    name: 'Guest Review',
  },
];

function AmenCard({ amenity }) {
  const { Icon, name, desc } = amenity;
  return (
    <div className="amen-card reveal">
      <div className="amen-icon"><Icon /></div>
      <h3 className="amen-name">{name}</h3>
      <p className="amen-desc">{desc}</p>
    </div>
  );
}

function Reviews() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % REVIEWS_DATA.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="reviews">
      <div className="container">
        <div className="section-head reveal" style={{ marginBottom: 80 }}>
          <span className="label-spaced">Guest Stories</span>
          <div className="gold-rule" style={{ width: 60 }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 200, fontSize: 'clamp(36px, 5vw, 72px)', letterSpacing: '-0.015em', lineHeight: 1.05, textAlign: 'center' }}>
            Told in Their <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Own Words</em>
          </h2>
        </div>

        <div className="review-stage reveal">
          <div className="review-quote-mark">&ldquo;</div>
          {REVIEWS_DATA.map((r, i) => (
            <div key={i} className={`review-card${i === active ? ' active' : ''}`}>
              <div className="review-stars">{r.stars}</div>
              <p className="review-text">{r.text}</p>
              <div className="review-name">{r.name}</div>
            </div>
          ))}
        </div>

        <div className="review-dots">
          {REVIEWS_DATA.map((_, i) => (
            <button key={i} className={`review-dot${i === active ? ' active' : ''}`} aria-label={`Review ${i + 1}`} onClick={() => setActive(i)} />
          ))}
        </div>

        <div className="review-trust reveal">
          <p className="review-trust-text">Rated <b>4.9 / 5</b> across all platforms</p>
          <div className="review-trust-logos">
            {['Google Reviews', 'Booking.com', 'Airbnb'].map((b) => (
              <span key={b} className="trust-badge">{b}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Amenities() {
  return (
    <>
      <section className="amenities" id="amenities">
        <div className="container">
          <div className="section-head reveal">
            <span className="label-spaced">What Awaits You</span>
            <div className="gold-rule" style={{ width: 60 }} />
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 200, fontSize: 'clamp(36px, 5vw, 72px)', letterSpacing: '-0.015em', lineHeight: 1.05, textAlign: 'center' }}>
              Every <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Comfort</em>{' '}Considered
            </h2>
          </div>
          <div className="amen-grid">
            {AMENITIES_DATA.map((a) => <AmenCard key={a.name} amenity={a} />)}
          </div>
        </div>
      </section>
      <Reviews />
    </>
  );
}
