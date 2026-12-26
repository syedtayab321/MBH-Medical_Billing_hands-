"use client";

import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { ArrowRight, UserRound, Star } from "lucide-react";
import { testimonials } from "@/content/testimonials";

export function TestimonialsSection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let frame = 0;
    let halfWidth = 0;
    const measure = () => { halfWidth = track.scrollWidth / 2; };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      resizeObserver.disconnect();
      return;
    }
    const animate = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const elapsed = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;
      if (!prefersReducedMotion && !pausedRef.current && !draggingRef.current && halfWidth > 0) {
        offsetRef.current = (offsetRef.current + elapsed * 24) % halfWidth;
        track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    pausedRef.current = true;
    lastPointerXRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add("is-dragging");
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !trackRef.current) return;
    const track = trackRef.current;
    const halfWidth = track.scrollWidth / 2;
    const delta = event.clientX - lastPointerXRef.current;
    lastPointerXRef.current = event.clientX;
    if (halfWidth > 0) {
      offsetRef.current = ((offsetRef.current - delta) % halfWidth + halfWidth) % halfWidth;
      track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
    }
  };
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    pausedRef.current = Boolean(viewportRef.current?.matches(":hover"));
    event.currentTarget.classList.remove("is-dragging");
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const cards = [...testimonials, ...testimonials];
  return (
    <section className="section testimonial-marquee-section" aria-labelledby="testimonial-heading">
      <div className="container">
        <div className="testimonial-section-heading">
          <div>
            <span className="eyebrow">THE MBH APPROACH</span>
            <h2 id="testimonial-heading">A partnership built around clarity and communication.</h2>
            <p>Illustrative feedback content currently included in this project. Replace it with approved client quotes and verified ratings before publishing as testimonials.</p>
          </div>
          <a href="/contact" className="testimonial-contact-link">Start a conversation <ArrowRight size={16}/></a>
        </div>
      </div>
      <div
        ref={viewportRef}
        className="testimonial-marquee-viewport"
        onPointerEnter={() => { pausedRef.current = true; }}
        onPointerLeave={() => { if (!draggingRef.current) pausedRef.current = false; }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        role="region"
        aria-label="Scrollable illustrative client feedback cards"
      >
        <div ref={trackRef} className="testimonial-marquee-track">
          {cards.map((item, index) => (
            <article className="testimonial-card" key={`${item.name}-${index}`} aria-label={`${item.name} feedback`} aria-hidden={index >= testimonials.length}>
              <div className="testimonial-card-top">
                <div className="testimonial-avatar" aria-hidden="true"><UserRound size={23}/></div>
                <div className="testimonial-person"><strong>{item.name}</strong><span>{item.role}</span></div>
                <span className="testimonial-quote-mark">“</span>
              </div>
              <div className="testimonial-stars" aria-label="Illustrative five-star design motif">
                {Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} size={15} fill="currentColor"/>)}
              </div>
              <p className="testimonial-quote">“{item.quote}”</p>
              <div className="testimonial-card-footer"><span>{item.location}</span><span>Illustrative content</span></div>
            </article>
          ))}
        </div>
      </div>
      <div className="container"><p className="testimonial-disclaimer">The names shown are professional role descriptions, not named individuals. No approved profile photographs or independently verified review scores were present in the supplied project, so neutral avatar icons and illustrative star motifs are used rather than fabricated customer assets or ratings.</p></div>
    </section>
  );
}
