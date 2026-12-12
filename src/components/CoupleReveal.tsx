import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export default function CoupleReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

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
    for (let i = 0; i < 230; i++) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * .32})`; ctx.beginPath(); ctx.arc(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 1.5, 0, Math.PI * 2); ctx.fill(); }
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
    const canvas = canvasRef.current; if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out"; ctx.lineWidth = Math.max(34, canvas.clientWidth * .12);
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    if (last.current) { ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(point.x, point.y); }
    else ctx.arc(point.x, point.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.stroke(); last.current = point;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0, total = 0;
    for (let i = 3; i < pixels.length; i += 16) { total++; if (pixels[i] < 32) transparent++; }
    if (transparent / total >= .70) { revealedRef.current = true; drawing.current = false; setRevealed(true); }
  };

  const reset = () => { revealedRef.current = false; drawing.current = false; last.current = null; setRevealed(false); window.setTimeout(paint, 60); };

  return <section className="couple-reveal-section paper-section">
    <p className="eyebrow">A GLIMPSE OF US</p>
    <h2 className="script-heading">Something to cherish</h2>
    <p className="scratch-subtitle">Scratch to uncover a favourite moment.</p>
    <div className={`couple-reveal-frame ${revealed ? "is-revealed" : ""}`}>
      <div className="couple-reveal-underlay"><img src={`${import.meta.env.BASE_URL}images/couple-reveal.jpg`} alt="Guneet and Gaganjot" /></div>
      {!revealed && <canvas ref={canvasRef} onPointerDown={e => { e.preventDefault(); drawing.current = true; last.current = null; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => { drawing.current = false; last.current = null; }} onPointerCancel={() => { drawing.current = false; last.current = null; }} />}
    </div>
    <p className="scratch-hint">{revealed ? "The surprise is revealed!" : "Scratch with your finger to reveal"}</p>
    {revealed && <button className="reveal-again" type="button" onClick={reset}>↻ &nbsp; REVEAL AGAIN</button>}
  </section>;
}
