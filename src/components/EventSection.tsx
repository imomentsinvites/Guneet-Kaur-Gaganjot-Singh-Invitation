import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MapPin, ExternalLink, X, ChevronUp } from "lucide-react";
import type { CSSProperties } from "react";
import type { WeddingEvent } from "../data/events";

export default function EventSection({ event }: { event: WeddingEvent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [wardrobeOpen, setWardrobeOpen] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.14, rootMargin: "-8% 0px -8% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!wardrobeOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setWardrobeOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("wardrobe-open");
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.classList.remove("wardrobe-open"); };
  }, [wardrobeOpen]);

  // Show each venue immediately after its final ceremony in this chapter.
  // This keeps shared venues together without repeating the venue for every ceremony.
  const lastVenueIndex = useMemo(() => {
    const lastIndex = new Map<string, number>();
    let index = 0;
    event.days.forEach(day => {
      day.ceremonies.forEach(ceremony => {
        if (ceremony.venue && ceremony.address && ceremony.mapUrl) {
          lastIndex.set(`${ceremony.venue}|${ceremony.address}`, index);
        }
        index += 1;
      });
    });
    return lastIndex;
  }, [event]);

  return (
    <section ref={sectionRef} className={`event-scene event-${event.id} ${active ? "is-active" : ""}`} id={event.id} aria-labelledby={`${event.id}-title`}>
      <div className={`scene-background event-background event-background-${event.id}`} aria-hidden="true" />
      <div className="event-image-wash" aria-hidden="true" />
      <div className={`event-particles particles-${event.particle}`} aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ left: `${(i * 43 + 7) % 100}%`, animationDelay: `${(i * 2.1) % 13}s`, animationDuration: `${15 + (i % 4) * 2.5}s`, ["--drift" as string]: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 9)}px`, ["--scale" as string]: `${0.55 + (i % 3) * 0.15}` } as CSSProperties} />)}
      </div>

      <div className="event-content-wrap">
        <div className="event-info-panel">
          <span className="eyebrow event-eyebrow">{event.eyebrow}</span>
          <h2 id={`${event.id}-title`}>{event.title}</h2>
          <div className="event-divider"><i>✦</i></div>
          <div className="event-day-list">
            {event.days.map((day, dayIndex) => {
              const firstCeremonyIndex = event.days
                .slice(0, dayIndex)
                .reduce((total, previousDay) => total + previousDay.ceremonies.length, 0);

              return (
                <div className="event-day-block" key={day.dateLabel}>
                  <span className="event-date">{day.dateLabel}</span>
                  <div className="ceremony-list">
                    {day.ceremonies.map((ceremony, ceremonyIndex) => {
                      const globalIndex = firstCeremonyIndex + ceremonyIndex;
                      const venueKey = `${ceremony.venue}|${ceremony.address}`;
                      const showVenue = Boolean(
                        ceremony.venue && ceremony.address && ceremony.mapUrl &&
                        lastVenueIndex.get(venueKey) === globalIndex
                      );

                      return (
                        <div className="ceremony-entry" key={`${ceremony.name}-${ceremonyIndex}`}>
                          <div className="ceremony-item">
                            <h3>{ceremony.name}</h3>
                            {ceremony.subtitle && <p className="ceremony-subtitle">{ceremony.subtitle}</p>}
                            <p className="ceremony-time">{ceremony.time}</p>
                          </div>
                          {showVenue && (
                            <div className="chapter-venues ceremony-venue-group">
                              <span className="venue-caption">VENUE</span>
                              <div className="chapter-venue">
                                <strong>{ceremony.venue}</strong>
                                <span>{ceremony.address}</span>
                                <a className="event-map-link" href={ceremony.mapUrl} target="_blank" rel="noreferrer">
                                  <MapPin size={14} /> VIEW LOCATION <ExternalLink size={12} />
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <button className="wardrobe-trigger" type="button" onClick={() => setWardrobeOpen(true)}>DRESS CODE <ChevronUp size={16} /></button>
        </div>
      </div>
      <span className="event-side-note" aria-hidden="true">A DAY TO REMEMBER</span>

      {wardrobeOpen && createPortal((
        <div className="wardrobe-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setWardrobeOpen(false); }}>
          <section className="wardrobe-modal" role="dialog" aria-modal="true" aria-labelledby={`wardrobe-${event.id}`}>
            <button className="wardrobe-close-icon" type="button" aria-label="Close wardrobe" onClick={() => setWardrobeOpen(false)}><X size={22} /></button>
            <span className="wardrobe-kicker">DRESS CODE</span>
            <h2 id={`wardrobe-${event.id}`}>{event.title}</h2>
            <p className="wardrobe-note">{event.paletteTitle}</p>
            <div className="palette-grid">
              {event.palette.map(color => <div className="palette-item" key={color.name}><span className="palette-swatch" style={{ backgroundColor: color.color }} /><span>{color.name}</span></div>)}
            </div>
            <button className="wardrobe-close-button" type="button" onClick={() => setWardrobeOpen(false)}>CLOSE</button>
          </section>
        </div>
      ), document.body)}
    </section>
  );
}
