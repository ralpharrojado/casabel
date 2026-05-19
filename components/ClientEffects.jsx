'use client';
import { useEffect } from 'react';

export default function ClientEffects() {
  useEffect(() => {
    const dot  = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX  = mouseX, ringY = mouseY;
    let rafId;

    if (dot && ring) {
      const onMove = (e) => {
        mouseX = e.clientX; mouseY = e.clientY;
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

      const addHover = (e) => {
        if (e.target.closest('a, button, [role="button"]')) {
          dot.classList.add('hover'); ring.classList.add('hover');
        }
      };
      const removeHover = (e) => {
        if (e.target.closest('a, button, [role="button"]')) {
          dot.classList.remove('hover'); ring.classList.remove('hover');
        }
      };
      document.addEventListener('mousemove',  onMove,       { passive: true });
      document.addEventListener('mouseover',  addHover,     { passive: true });
      document.addEventListener('mouseout',   removeHover,  { passive: true });
    }

    // Scroll reveal via IntersectionObserver
    const targets = () => document.querySelectorAll('.reveal, .reveal-stagger, .gold-rule');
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
    targets().forEach((el) => obs.observe(el));

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      document.removeEventListener('mousemove', () => {});
    };
  }, []);

  return null;
}
