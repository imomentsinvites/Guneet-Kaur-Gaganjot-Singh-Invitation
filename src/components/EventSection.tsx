import { useEffect, useRef, useState } from "react";
import type { WeddingEvent } from "../data/events";

export default function EventSection({ event }: { event: WeddingEvent }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let active = false;
    const tryPlay = () => {
      if (active && video.readyState >= 2) video.play().catch(() => undefined);
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      if (active) {
        if (video.readyState === 0) video.load();
        tryPlay();
      } else {
        video.pause();
      }
    }, { threshold: [0, 0.2, 0.5], rootMargin: "120px 0px" });
    observer.observe(video);
    video.addEventListener("loadeddata", tryPlay);
    return () => {
      active = false;
      observer.disconnect();
      video.removeEventListener("loadeddata", tryPlay);
      video.pause();
    };
  }, []);

  return (
    <article className="event-card" id={event.id} aria-label={`${event.title} event video`}>
      <div className="event-video-frame">
        {!hasFrame && !failed && <div className="event-video-loading" aria-hidden="true"><span /></div>}
        {failed && <div className="event-video-error">Video will be added soon</div>}
        <video
          ref={videoRef}
          className={hasFrame ? "is-ready" : ""}
          playsInline
          muted
          loop
          preload="metadata"
          onLoadedData={() => setHasFrame(true)}
          onError={() => setFailed(true)}
          aria-label={`${event.title} celebration`}
        >
          <source src={`${import.meta.env.BASE_URL}videos/events/${event.file}`} type="video/mp4" />
        </video>
      </div>
    </article>
  );
}
