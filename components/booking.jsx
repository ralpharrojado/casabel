import { IconArrow, IconPhone, IconMapPin, IconClock, IconMail, IconHome, IconPinFill } from './icons';

export default function Booking() {
  return (
    <>
      {/* ── Booking CTA ── */}
      <section className="booking" id="booking">
        <div className="booking-bg" />
        <div className="booking-content">
          <span className="label-spaced">Reserve Your Stay</span>
          <h2>Begin Your<br /><em>Story</em> Here</h2>
          <div className="booking-ctas">
            <a href="mailto:casabellarxs@gmail.com" className="btn-gold">
              Reserve a Room <IconArrow />
            </a>
            <a href="https://wa.me/639175800238" className="btn-ghost">
              Inquire via WhatsApp
            </a>
          </div>
          <div className="booking-phones">
            <a href="tel:+639175800238"><IconPhone />0917-5800-238</a>
            <a href="tel:+639613954060"><IconPhone />0961-395-4060</a>
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section className="location" id="contact">
        <div className="loc-map">
          <div className="loc-map-canvas" />
          <div className="loc-pin">
            <IconPinFill />
            <span className="loc-pin-label">Casa Bella · Tanque Ilawod</span>
            <div className="loc-pin-ring" />
          </div>
          <div className="loc-map-overlay">11.5833° N · 122.7500° E</div>
        </div>

        <div className="loc-info reveal">
          <h3>Find Us in<br /><em>Roxas City</em></h3>

          <div className="loc-row">
            <IconMapPin />
            <div>
              <div className="loc-row-title">Address</div>
              <div className="loc-row-body">
                Tanque Ilawod, Roxas City
                <span>Capiz 5800, Philippines</span>
              </div>
            </div>
          </div>

          <div className="loc-row">
            <IconClock />
            <div>
              <div className="loc-row-title">Check-in / Check-out</div>
              <div className="loc-row-body">
                Check-in from 2:00 PM
                <span>Check-out by 12:00 PM noon</span>
              </div>
            </div>
          </div>

          <div className="loc-row">
            <IconPhone />
            <div>
              <div className="loc-row-title">Reservations</div>
              <div className="loc-row-body">
                0917-5800-238
                <span>0961-395-4060</span>
              </div>
            </div>
          </div>

          <div className="loc-row">
            <IconMail />
            <div>
              <div className="loc-row-title">Email</div>
              <div className="loc-row-body">casabellarxs@gmail.com</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-logo reveal">
            <IconHome />
            <span>Casa Bella</span>
          </div>

          <div className="footer-grid reveal-stagger">
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#rooms">Rooms</a></li>
                <li><a href="#amenities">Amenities</a></li>
                <li><a href="#gallery">Gallery</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Stay</h4>
              <ul>
                <li><a href="#booking">Reserve a Room</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#">Policies</a></li>
                <li><a href="#">Packages</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="https://www.facebook.com/CasaBellaRxs" target="_blank" rel="noopener">Facebook</a></li>
                <li><a href="https://www.instagram.com/casabella.rxs" target="_blank" rel="noopener">Instagram</a></li>
                <li><a href="mailto:casabellarxs@gmail.com">Email Us</a></li>
                <li><a href="https://wa.me/639175800238">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            © {new Date().getFullYear()} Casa Bella · Roxas City, Capiz &nbsp;·&nbsp; All rights reserved
          </div>
        </div>
      </footer>
    </>
  );
}
