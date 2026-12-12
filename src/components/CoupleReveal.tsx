import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

function ConfettiBurst({ anchorRef, trigger }: { anchorRef: { current: HTMLDivElement | null }; trigger: number }) {
  useEffect(() => {
    if (!trigger || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height * 0.42;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "fixed", inset: "0", width: "100vw", height: "100vh",
      pointerEvents: "none", zIndex: "10050"
    });
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    const colors = ["#a92f50", "#7d263f", "#d6ad57", "#f1d78b", "#f3dce0", "#d98ca1"];
    const particles = Array.from({ length: 125 }, () => ({
      x: originX, y: originY,
      vx: (Math.random() - 0.5) * 17,
      vy: (Math.random() - 0.82) * 20,
      size: 4 + Math.random() * 6,
      stretch: 0.45 + Math.random() * 0.55,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.24,
      gravity: 0.24 + Math.random() * 0.2,
      opacity: 1
    }));

    let frameId = 0;
    let disposed = false;
    const step = () => {
      if (disposed) return;
      ctx.clearRect(0, 0, width, height);
      let active = false;
      for (const p of particles) {
        if (p.opacity <= 0) continue;
        active = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.rotation += p.spin;
        p.opacity -= 0.0065;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size * p.stretch / 2, p.size, p.size * p.stretch);
        ctx.restore();
      }
      if (active) frameId = requestAnimationFrame(step);
      else canvas.remove();
    };
    frameId = requestAnimationFrame(step);
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      canvas.remove();
    };
  }, [trigger, anchorRef]);
  return null;
}

export default function CoupleReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [burst, setBurst] = useState(0);

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#b98b35"); gradient.addColorStop(.22, "#f8e99b");
    gradient.addColorStop(.48, "#c49a42"); gradient.addColorStop(.72, "#fff0a8"); gradient.addColorStop(1, "#a77a2e");
    ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = gradient; ctx.fillRect(0, 0, rect.width, rect.height);
    for (let i = 0; i < 230; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * .32})`;
      ctx.beginPath(); ctx.arc(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 1.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.textAlign = "center"; ctx.fillStyle = "#513719"; ctx.font = "600 16px Marcellus, Georgia";
    ctx.fillText("✦  SCRATCH TO REVEAL  ✦", rect.width / 2, rect.height / 2 + 5);
  }, []);

  useEffect(() => {
    paint();
    const resize = () => { if (!revealedRef.current) paint(); };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [paint]);

  const scratch = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = Math.max(34, canvas.clientWidth * .12);
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    if (last.current) { ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(point.x, point.y); }
    else ctx.arc(point.x, point.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.stroke(); last.current = point;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0, total = 0;
    for (let i = 3; i < pixels.length; i += 16) { total++; if (pixels[i] < 32) transparent++; }
    if (transparent / total >= .70) {
      revealedRef.current = true;
      drawing.current = false;
      setRevealed(true);
      setBurst(value => value + 1);
    }
  };

  const reset = () => {
    revealedRef.current = false; drawing.current = false; last.current = null;
    setRevealed(false);
    window.setTimeout(paint, 60);
  };

  return <section className="couple-reveal-section paper-section">
    <p className="eyebrow">A GLIMPSE OF US</p>
    <h2 className="script-heading">Something to cherish</h2>
    <p className="scratch-subtitle">Scratch to uncover a favourite moment.</p>
    <div ref={frameRef} className={`couple-reveal-frame ${revealed ? "is-revealed" : ""}`}>
      <div className="couple-reveal-underlay"><img src={`${import.meta.env.BASE_URL}images/couple-reveal.jpg`} alt="Guneet and Gaganjot" /></div>
      {!revealed && <canvas ref={canvasRef} onPointerDown={e => { e.preventDefault(); drawing.current = true; last.current = null; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => { drawing.current = false; last.current = null; }} onPointerCancel={() => { drawing.current = false; last.current = null; }} />}
    </div>
    <ConfettiBurst anchorRef={frameRef} trigger={burst} />
    <p className="scratch-hint">{revealed ? "The surprise is revealed!" : "Scratch with your finger to reveal"}</p>
    {revealed && <button className="reveal-again" type="button" onClick={reset}>↻ &nbsp; REVEAL AGAIN</button>}
  </section>;
}
