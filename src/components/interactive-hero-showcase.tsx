import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

import heroImage from "@/assets/optimized/hero.jpg";
import { company } from "@/config/site";

type Tilt = { x: number; y: number; depth: number };

const CENTER: Tilt = { x: 0, y: 0, depth: 0 };

/** A single textured photo plane with a framed, pointer-lit 3D presentation. */
export function InteractiveHeroShowcase() {
  const frameRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef<Tilt>(CENTER);
  const currentRef = useRef<Tilt>(CENTER);
  const draggingRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const paint = useCallback(() => {
    rafRef.current = null;
    const el = visualRef.current;
    const frame = frameRef.current;
    if (!el) return;
    const target = reducedMotion ? CENTER : targetRef.current;
    const current = currentRef.current;
    current.x += (target.x - current.x) * 0.14;
    current.y += (target.y - current.y) * 0.14;
    current.depth += (target.depth - current.depth) * 0.14;
    el.style.setProperty("--tilt-x", `${current.x.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${current.y.toFixed(2)}deg`);
    el.style.setProperty("--depth", `${current.depth.toFixed(3)}`);
    frame?.style.setProperty("--depth", `${current.depth.toFixed(3)}`);
    if (
      !reducedMotion &&
      (Math.abs(target.x - current.x) > 0.04 ||
        Math.abs(target.y - current.y) > 0.04 ||
        Math.abs(target.depth - current.depth) > 0.004)
    ) {
      rafRef.current = window.requestAnimationFrame(paint);
    }
  }, [reducedMotion]);

  const schedulePaint = useCallback(() => {
    if (rafRef.current === null) rafRef.current = window.requestAnimationFrame(paint);
  }, [paint]);

  useEffect(
    () => () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const updateFromPoint = (clientX: number, clientY: number) => {
    const frame = frameRef.current;
    if (!frame || reducedMotion) return;
    const bounds = frame.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((clientX - bounds.left) / bounds.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((clientY - bounds.top) / bounds.height) * 2 - 1));
    targetRef.current = { x: -y * 7, y: x * 9, depth: 1 };
    frame.style.setProperty("--light-x", `${(x + 1) * 50}%`);
    frame.style.setProperty("--light-y", `${(y + 1) * 50}%`);
    schedulePaint();
  };

  const reset = () => {
    targetRef.current = CENTER;
    draggingRef.current = false;
    if (frameRef.current) {
      frameRef.current.style.setProperty("--light-x", "50%");
      frameRef.current.style.setProperty("--light-y", "50%");
    }
    schedulePaint();
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || draggingRef.current)
      updateFromPoint(event.clientX, event.clientY);
  };

  return (
    <div className="hero-showcase-wrap">
      <div
        ref={frameRef}
        className="hero-showcase"
        role="img"
        aria-label="Interactive arrangement: crystal trophy, wooden memento, navy gift box and gold round award"
        aria-describedby="hero-showcase-help"
        tabIndex={0}
        onPointerMove={onPointerMove}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") {
            draggingRef.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromPoint(event.clientX, event.clientY);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={reset}
        onPointerLeave={() => {
          if (!draggingRef.current) reset();
        }}
        onKeyDown={(event) => {
          const amount = event.shiftKey ? 6 : 3;
          if (event.key === "ArrowLeft")
            targetRef.current = {
              ...targetRef.current,
              y: Math.max(-10, targetRef.current.y - amount),
              depth: 1,
            };
          else if (event.key === "ArrowRight")
            targetRef.current = {
              ...targetRef.current,
              y: Math.min(10, targetRef.current.y + amount),
              depth: 1,
            };
          else if (event.key === "ArrowUp")
            targetRef.current = {
              ...targetRef.current,
              x: Math.max(-8, targetRef.current.x - amount),
              depth: 1,
            };
          else if (event.key === "ArrowDown")
            targetRef.current = {
              ...targetRef.current,
              x: Math.min(8, targetRef.current.x + amount),
              depth: 1,
            };
          else return;
          event.preventDefault();
          schedulePaint();
        }}
        onBlur={reset}
      >
        <div className="hero-showcase-shadow" aria-hidden="true" />
        <div ref={visualRef} className="hero-showcase-plane">
          <img
            src={heroImage}
            alt=""
            width={1024}
            height={1280}
            fetchPriority="high"
            draggable={false}
          />
          <div className="hero-showcase-glint" aria-hidden="true" />
          <div className="hero-showcase-caption" aria-hidden="true">
            <p className="eyebrow text-[0.6rem] text-champagne">{company.name}</p>
            <p className="mt-1 font-display text-lg italic">{company.tagline}</p>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <p id="hero-showcase-help" className="text-xs text-muted-foreground">
          Move, drag or use arrow keys to inspect
        </p>
        <button
          type="button"
          onClick={reset}
          className="shrink-0 text-xs font-semibold text-gold-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
        >
          Reset view
        </button>
      </div>
    </div>
  );
}
