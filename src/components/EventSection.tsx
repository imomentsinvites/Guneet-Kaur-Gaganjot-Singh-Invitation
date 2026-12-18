import { useEffect, useRef, useState } from "react";
import type { WeddingEvent } from "../data/events";

export default function EventSection({ event }: { event: WeddingEvent }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Start fetching each event video as soon as the page mounts. Playback is
    // still limited to the card near the viewport so multiple videos do not
    // all play at once.
    video.load();

    let active = false;
    const tryPlay = () => {
      if (active && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        video.play().catch(() => undefined);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        tryPlay();
      } else {
        video.pause();
      }
    }, { threshold: 0.1, rootMargin: "240px 0px" });

    observer.observe(video);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    return () => {
      active = false;
      observer.disconnect();
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.pause();
    };
  }, []);

  const videoUrl = `${import.meta.env.BASE_URL}videos/events/${event.file}`;

  return (
    <article className="event-card" id={event.id} aria-label={`${event.title} event video`}>
      <div className="event-video-frame">
        {!hasFrame && !failed && (
          <div className="event-video-loading" aria-hidden="true"><span /></div>
        )}
        {failed && (
          <div className="event-video-error" role="status">
            {event.title} video unavailable
          </div>
        )}
        <video
          ref={videoRef}
          className={hasFrame ? "is-ready" : ""}
          playsInline
          muted
          loop
          preload="auto"
          onLoadedData={() => {
            setHasFrame(true);
            setFailed(false);
          }}
          onCanPlay={() => {
            setHasFrame(true);
            setFailed(false);
          }}
          onError={() => setFailed(true)}
          aria-label={`${event.title} celebration`}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      </div>
    </article>
  );
}
