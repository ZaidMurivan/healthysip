'use client';
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    const onEnter = () => ring.classList.add('ring-hover');
    const onLeave = () => ring.classList.remove('ring-hover');

    document.addEventListener('mousemove', onMove);

    // Add hover effect to all interactive elements
    const interactives = document.querySelectorAll('a, button, [role="button"], input, label');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    // Smooth ring follow
    let raf: number;
    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Inner dot — snappy */}
      <div
        ref={dotRef}
        data-cursor
        style={{
          position: 'fixed', top: -4, left: -4,
          width: 8, height: 8,
          background: '#3B6D11',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
          cursor: 'none',
        }}
      />
      {/* Outer ring — laggy/smooth */}
      <div
        ref={ringRef}
        data-cursor
        style={{
          position: 'fixed', top: -20, left: -20,
          width: 40, height: 40,
          border: '1.5px solid rgba(59,109,17,0.5)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          willChange: 'transform',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, top 0.3s, left 0.3s',
          cursor: 'none',
        }}
      />
      <style>{`
        .ring-hover {
          width: 56px !important;
          height: 56px !important;
          top: -28px !important;
          left: -28px !important;
          border-color: rgba(59,109,17,0.8) !important;
          background: rgba(59,109,17,0.06) !important;
        }
      `}</style>
    </>
  );
}
