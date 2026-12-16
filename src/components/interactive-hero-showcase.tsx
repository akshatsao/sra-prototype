import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { TrophyViewerControls } from "@/lib/trophy-viewer";

import heroImage from "@/assets/optimized/hero.jpg";
import { company } from "@/config/site";

type ViewerStatus = "waiting" | "loading" | "ready" | "fallback";

/** Lazily renders the supplied trophy GLB. The existing hero photograph is the fallback. */
export function InteractiveHeroShowcase() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewerRef = useRef<TrophyViewerControls | null>(null);
  const pointerRef = useRef({ active: false, x: 0, y: 0 });
  const [status, setStatus] = useState<ViewerStatus>("waiting");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let disposed = false;
    let started = false;
    let isVisible = false;
    let observer: IntersectionObserver | undefined;

    const startViewer = async () => {
      setStatus("loading");
      try {
        const { createTrophyViewer } = await import("@/lib/trophy-viewer");
        if (disposed) return;
        viewerRef.current = createTrophyViewer(
          canvas,
          host,
          reducedMotion,
          () => {
            if (!disposed) setStatus("ready");
          },
          () => {
            if (!disposed) {
              viewerRef.current = null;
              setStatus("fallback");
            }
          },
        );
        viewerRef.current.setVisible(isVisible);
      } catch {
        if (!disposed) setStatus("fallback");
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const inViewport = entries.some((entry) => entry.isIntersecting);
          isVisible = inViewport;
          if (inViewport && !started) {
            started = true;
            void startViewer();
          } else if (started) {
            viewerRef.current?.setVisible(inViewport);
          }
        },
        { rootMargin: "160px" },
      );
      observer.observe(host);
    } else {
      started = true;
      isVisible = true;
      void startViewer();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      viewerRef.current?.dispose();
      viewerRef.current = null;
    };
  }, [reducedMotion]);

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    pointerRef.current = { active: true, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!pointerRef.current.active) return;
    const dx = event.clientX - pointerRef.current.x;
    const dy = event.clientY - pointerRef.current.y;
    pointerRef.current.x = event.clientX;
    pointerRef.current.y = event.clientY;
    viewerRef.current?.rotate(dx, dy);
  };

  const onPointerUp = () => {
    pointerRef.current.active = false;
  };

  const resetView = () => {
    pointerRef.current.active = false;
    viewerRef.current?.reset();
  };

  return (
    <div className="hero-showcase-wrap">
      <div ref={hostRef} className="trophy-stage">
        {status !== "ready" && (
          <img
            src={heroImage}
            alt={status === "fallback" ? "A selection of SRA trophy and award designs" : ""}
            aria-hidden={status !== "fallback"}
            width={1024}
            height={1280}
            className="trophy-fallback"
            fetchPriority="low"
          />
        )}
        {status !== "fallback" && (
          <>
            <div className="trophy-stage-glow" aria-hidden="true" />
            <div className="trophy-stage-shadow" aria-hidden="true" />
            <canvas
              ref={canvasRef}
              className="trophy-canvas"
              style={{ opacity: status === "ready" ? 1 : 0 }}
              role="img"
              aria-label="Interactive three-dimensional SRA trophy. Drag or use arrow keys to rotate."
              tabIndex={0}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onLostPointerCapture={onPointerUp}
              onKeyDown={(event) => {
                const step = event.shiftKey ? 0.18 : 0.08;
                if (event.key === "ArrowLeft") viewerRef.current?.rotate(-step / 0.008, 0);
                else if (event.key === "ArrowRight") viewerRef.current?.rotate(step / 0.008, 0);
                else if (event.key === "ArrowUp") viewerRef.current?.rotate(0, -step / 0.004);
                else if (event.key === "ArrowDown") viewerRef.current?.rotate(0, step / 0.004);
                else return;
                event.preventDefault();
              }}
            />
            {status !== "ready" && (
              <div className="trophy-loading" role="status" aria-live="polite">
                <span className="trophy-loading-mark" aria-hidden="true">
                  SRA
                </span>
                <span>
                  {status === "waiting"
                    ? "Preparing the trophy display…"
                    : "Loading the 3D trophy…"}
                </span>
              </div>
            )}
          </>
        )}
        <div className="hero-showcase-caption">
          <p className="eyebrow text-[0.6rem] text-champagne">{company.name}</p>
          <p className="mt-1 font-display text-lg italic text-ivory">{company.tagline}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <p className="text-xs text-muted-foreground">
          {reducedMotion
            ? "Drag or use arrow keys to inspect"
            : "Slow rotation · drag or use arrow keys to inspect"}
        </p>
        <button
          type="button"
          onClick={resetView}
          className="shrink-0 text-xs font-semibold text-gold-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
        >
          Reset view
        </button>
      </div>
    </div>
  );
}
