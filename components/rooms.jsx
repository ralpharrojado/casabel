'use client';
import { useRef } from 'react';
import { IconBed, IconAc, IconWifi, IconDining, IconArrow } from './icons';
import RoomCalendar from './RoomCalendar';

const ROOMS_DATA = [
  {
    id: 'standard',
    tag: 'Most Popular',
    name: 'Standard Room',
    desc: 'Thoughtfully designed for rest and ease — a queen-size bed, hot & cold shower, mini kitchen, and all the essentials you need for an effortless stay in Roxas City.',
    amenities: [
      { Icon: IconBed,    label: 'Queen Bed' },
      { Icon: IconAc,     label: 'Air-con' },
      { Icon: IconWifi,   label: 'Fast Wi-Fi' },
      { Icon: IconDining, label: 'Mini Kitchen' },
    ],
    price: '1,199',
    photo: 'room-standard.jpg',
  },
  {
    id: 'deluxe',
    tag: 'Great Value',
    name: 'Deluxe Room',
    desc: 'A step above the ordinary — queen-size bed, hot & cold shower, flat-screen TV, mini kitchen with electric kettle, and a dedicated work desk for the discerning traveler.',
    amenities: [
      { Icon: IconBed,    label: 'Queen Bed' },
      { Icon: IconAc,     label: 'Air-con' },
      { Icon: IconWifi,   label: 'Fast Wi-Fi' },
      { Icon: IconDining, label: 'Mini Kitchen' },
    ],
    price: '1,299',
    photo: 'room-deluxe.jpg',
  },
  {
    id: 'premium',
    tag: 'Best Experience',
    name: 'Premium Room',
    desc: 'Elevated comfort in every detail — queen-size bed, mini refrigerator, mini kitchen, flat-screen TV, hot & cold shower, and all amenities for a truly memorable stay.',
    amenities: [
      { Icon: IconBed,    label: 'Queen Bed' },
      { Icon: IconAc,     label: 'Air-con' },
      { Icon: IconWifi,   label: 'Fast Wi-Fi' },
      { Icon: IconDining, label: 'Mini Ref + Kitchen' },
    ],
    price: '1,499',
    photo: 'room-premium.jpg',
  },
  {
    id: 'family',
    tag: 'Family Stay',
    name: 'Family Room',
    desc: 'Spacious and welcoming — designed for families who want room to breathe, featuring a queen-size bed, mini refrigerator, full kitchen amenities, and reliable Wi-Fi throughout.',
    amenities: [
      { Icon: IconBed,    label: 'Queen Bed' },
      { Icon: IconAc,     label: 'Air-con' },
      { Icon: IconWifi,   label: 'Fast Wi-Fi' },
      { Icon: IconDining, label: 'Mini Ref + Kitchen' },
    ],
    price: '1,399',
    photo: 'room-family.jpg',
  },
  {
    id: 'luxurious',
    tag: 'Signature Room',
    name: 'Luxurious Room',
    desc: 'Our grandest offering — two double-size beds, a 55″ flat-screen TV, 2-door mini refrigerator, full mini kitchen, powder room, and premium Wi-Fi for the ultimate Casa Bella experience.',
    amenities: [
      { Icon: IconBed,    label: '2 Double Beds' },
      { Icon: IconAc,     label: 'Air-con' },
      { Icon: IconWifi,   label: 'Fast Wi-Fi' },
      { Icon: IconDining, label: '2-Door Mini Ref' },
    ],
    price: '1,899',
    photo: 'room-luxurious.jpg',
  },
];

const STATS_DATA = [
  { num: '5',     suffix: '',  label: 'Room Types' },
  { num: '4.9',   suffix: '★', label: 'Guest Rating' },
  { num: '1,199', suffix: '+', label: 'Starting Rate (₱/night)' },
  { num: '100',   suffix: '%', label: 'Filipino Hospitality' },
];

function RoomCard({ room, unavailableDates }) {
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(1800px) rotateX(${-(y / rect.height) * 5}deg) rotateY(${(x / rect.width) * 5}deg)`;
  };
  const onMouseLeave = () => { if (cardRef.current) cardRef.current.style.transform = ''; };

  return (
    <article className="room-card reveal" ref={cardRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <div className="room-photo" style={{ backgroundImage: `url('/photos/${room.photo}')` }} />

      <div className="room-body">
        <div className="room-tag">{room.tag}</div>
        <h3 className="room-name">{room.name}</h3>
        <p className="room-desc">{room.desc}</p>

        <div className="room-amenities">
          {room.amenities.map(({ Icon, label }) => (
            <div key={label} className="room-amen"><Icon />{label}</div>
          ))}
        </div>

        <div style={{ marginBottom: 4 }}>
          <div style={{ fontFamily: 'Jost, sans-serif', fontSize: 10, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--gold-fog)', marginBottom: 12 }}>
            Availability
          </div>
          <RoomCalendar unavailableDates={unavailableDates} />
        </div>

        <div className="room-footer">
          <div className="room-price">
            <span className="room-price-from">From</span>
            <span className="room-price-num">₱{room.price}</span>
            <span className="room-price-unit">/ night</span>
          </div>
          <a href="#booking" className="room-cta">
            Book Now <IconArrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Rooms({ availability = {} }) {
  return (
    <>
      <section className="rooms" id="rooms">
        <div className="container">
          <div className="section-head reveal">
            <span className="label-spaced">Accommodations</span>
            <div className="gold-rule" style={{ width: 60 }} />
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 200, fontSize: 'clamp(36px, 5vw, 72px)', letterSpacing: '-0.015em', lineHeight: 1.05, textAlign: 'center' }}>
              Rest in{' '}<em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Refined</em>{' '}Comfort
            </h2>
          </div>

          <div className="rooms-grid">
            {ROOMS_DATA.map((room) => (
              <RoomCard key={room.id} room={room} unavailableDates={availability[room.id] || []} />
            ))}
          </div>

          <div className="rooms-foot reveal">
            <a href="#booking" className="btn-ghost">Reserve Your Room</a>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {STATS_DATA.map((s, i) => (
              <div key={i} className="stat reveal">
                <div className="stat-num"><em>{s.num}</em>{s.suffix}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
