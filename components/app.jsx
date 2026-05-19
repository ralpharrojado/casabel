// Root App — wires tweaks, cursor, scroll-reveal, and renders all sections

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "hotelName": "Casa Bella",
  "tagline": "Boutique Staycation",
  "location": "Roxas City · Capiz · Philippines",
  "currency": "₱",
  "showAvailability": true,
  "showGallery": true
}/*EDITMODE-END*/;

// ── Custom cursor ─────────────────────────────────────────────────────────────
function useCursor() {
  React.useEffect(() => {
    const dot  = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX  = mouseX;
    let ringY  = mouseY;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    // Hover expansion via event delegation
    const addHover = (e) => {
      if (e.target.closest('a, button, [role="button"], .room-cta, .avail-pill')) {
        dot.classList.add('hover');
        ring.classList.add('hover');
      }
    };
    const removeHover = (e) => {
      if (e.target.closest('a, button, [role="button"], .room-cta, .avail-pill')) {
        dot.classList.remove('hover');
        ring.classList.remove('hover');
      }
    };

    document.addEventListener('mousemove', onMove,    { passive: true });
    document.addEventListener('mouseover',  addHover, { passive: true });
    document.addEventListener('mouseout', removeHover, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover',  addHover);
      document.removeEventListener('mouseout', removeHover);
    };
  }, []);
}

// ── Scroll reveal ─────────────────────────────────────────────────────────────
function useScrollReveal() {
  React.useEffect(() => {
    const targets = () =>
      document.querySelectorAll('.reveal, .reveal-stagger, .gold-rule');

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    // Observe initial elements
    targets().forEach((el) => obs.observe(el));

    // Re-observe on tweakchange (sections may re-render)
    const onTweak = () => {
      setTimeout(() => targets().forEach((el) => {
        if (!el.classList.contains('in')) obs.observe(el);
      }), 50);
    };
    window.addEventListener('tweakchange', onTweak);

    return () => {
      obs.disconnect();
      window.removeEventListener('tweakchange', onTweak);
    };
  }, []);
}

// ── App ───────────────────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useCursor();
  useScrollReveal();

  return (
    <>
      {/* Custom cursor elements */}
      <div className="cursor-dot"  aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />

      {/* Sections */}
      <Nav      t={t} />
      <Hero     t={t} />
      <Rooms    t={t} />
      <Amenities t={t} />
      <Gallery  t={t} />
      <Booking  t={t} />

      {/* Tweaks panel */}
      <TweaksPanel title="Casa Bella">
        <TweakSection label="Content" />
        <TweakText
          label="Hotel Name"
          value={t.hotelName}
          placeholder="Casa Bella"
          onChange={(v) => setTweak('hotelName', v)}
        />
        <TweakText
          label="Tagline"
          value={t.tagline}
          placeholder="Boutique Staycation"
          onChange={(v) => setTweak('tagline', v)}
        />
        <TweakText
          label="Location"
          value={t.location}
          placeholder="Roxas City · Capiz"
          onChange={(v) => setTweak('location', v)}
        />

        <TweakSection label="Display" />
        <TweakRadio
          label="Currency"
          value={t.currency}
          options={['₱', '$', '€', '£']}
          onChange={(v) => setTweak('currency', v)}
        />
        <TweakToggle
          label="Show Availability"
          value={t.showAvailability}
          onChange={(v) => setTweak('showAvailability', v)}
        />
        <TweakToggle
          label="Show Gallery"
          value={t.showGallery}
          onChange={(v) => setTweak('showGallery', v)}
        />
      </TweaksPanel>
    </>
  );
}

// ── Bootstrap ─────────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
