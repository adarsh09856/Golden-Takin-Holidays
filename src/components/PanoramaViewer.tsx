import { ChevronLeft, ChevronRight, Expand, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export type Panorama = { title: string; image: string; views?: number; note?: string };

export function PanoramaViewer({ panoramas }: { panoramas: Panorama[] }) {
  const [active, setActive] = useState(0);
  const [angle, setAngle] = useState(50);
  const [tilt, setTilt] = useState(0);
  const [zoom, setZoom] = useState(135);
  const [auto, setAuto] = useState(true);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const pano = panoramas[active];

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setAngle((a) => (a + 0.35) % 100), 60);
    return () => clearInterval(id);
  }, [auto]);

  const move = (direction: number) =>
    setActive((current) => (current + direction + panoramas.length) % panoramas.length);

  const drag = (clientX: number, clientY: number) => {
    if (startX.current === null || startY.current === null) return;
    const dx = clientX - startX.current;
    const dy = clientY - startY.current;
    setAngle((c) => (c - dx / 6 + 100) % 100);
    setTilt((t) => Math.max(-12, Math.min(12, t - dy / 14)));
    startX.current = clientX;
    startY.current = clientY;
  };

  const fullscreen = async () => {
    await viewerRef.current?.requestFullscreen?.();
  };
  const reset = () => {
    setAngle(50);
    setTilt(0);
    setZoom(135);
  };

  if (!panoramas.length) return null;

  return (
    <div className="overflow-hidden rounded-[24px] border border-[rgba(20,32,27,0.10)] bg-white shadow-xl">
      {/* Panorama View Area */}
      <div
        ref={viewerRef}
        className="relative h-[320px] sm:h-[520px] cursor-grab touch-pan-y overflow-hidden bg-[#FAF8F3] active:cursor-grabbing"
        onMouseDown={(e) => {
          setAuto(false);
          startX.current = e.clientX;
          startY.current = e.clientY;
        }}
        onMouseMove={(e) => drag(e.clientX, e.clientY)}
        onMouseUp={() => {
          startX.current = null;
          startY.current = null;
        }}
        onMouseLeave={() => {
          startX.current = null;
          startY.current = null;
        }}
        onTouchStart={(e) => {
          setAuto(false);
          startX.current = e.touches[0]?.clientX ?? null;
          startY.current = e.touches[0]?.clientY ?? null;
        }}
        onTouchMove={(e) => drag(e.touches[0]?.clientX ?? 0, e.touches[0]?.clientY ?? 0)}
        onTouchEnd={() => {
          startX.current = null;
          startY.current = null;
        }}
        onWheel={(e) => setZoom((c) => Math.max(110, Math.min(220, c + e.deltaY * -0.05)))}
        role="application"
        aria-label="Interactive 360 degree panorama viewer"
      >
        <div
          className="absolute inset-0 transition-transform duration-150 ease-out"
          style={{ transform: `rotateX(${tilt}deg)` }}
        >
          <div
            className="absolute inset-[-4%] bg-cover bg-center"
            style={{
              backgroundImage: `url(${pano.image})`,
              backgroundPosition: `${angle}% center`,
              backgroundSize: `${zoom}%`,
            }}
          />
        </div>

        {/* Soft daylight gradient overlay for readability (No heavy dark overlays) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Top Floating Badges & Frosted Controls */}
        <div className="absolute left-3 top-3 sm:left-6 sm:top-6">
          <span className="rounded-full bg-white/90 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-[#14201B] shadow-sm backdrop-blur">
            Panorama {active + 1} / {panoramas.length}
          </span>
        </div>

        <div className="absolute right-3 top-3 sm:right-6 sm:top-6 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setAuto((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#14201B] shadow-sm backdrop-blur transition hover:text-[#B98B3C]"
            aria-label={auto ? "Pause rotation" : "Play rotation"}
          >
            {auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={reset}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#14201B] shadow-sm backdrop-blur transition hover:text-[#B98B3C]"
            aria-label="Reset orientation"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={fullscreen}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#14201B] shadow-sm backdrop-blur transition hover:text-[#B98B3C]"
            aria-label="Fullscreen panorama"
          >
            <Expand className="h-4 w-4" />
          </button>
        </div>

        {/* Prev / Next navigation arrows */}
        <button
          type="button"
          onClick={() => move(-1)}
          className="absolute left-2.5 sm:left-6 top-1/2 grid h-10 w-10 sm:h-12 sm:w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#14201B] shadow-sm backdrop-blur transition hover:text-[#B98B3C]"
          aria-label="Previous panorama"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          className="absolute right-2.5 sm:right-6 top-1/2 grid h-10 w-10 sm:h-12 sm:w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#14201B] shadow-sm backdrop-blur transition hover:text-[#B98B3C]"
          aria-label="Next panorama"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Caption bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-8 text-white">
          <div className="max-w-2xl rounded-xl sm:rounded-2xl bg-black/40 p-3.5 sm:p-5 backdrop-blur-md border border-white/10">
            <h3 className="font-display text-lg sm:text-2xl font-light text-white">
              {pano.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-white/90 font-light leading-relaxed line-clamp-2 sm:line-clamp-none">
              {pano.note}
            </p>
          </div>
        </div>
      </div>

      {/* Thumbnail Rail (Tiger's Nest at dawn, Festival courtyard, Weaver's atelier) */}
      <div className="grid gap-3 p-4 bg-white sm:grid-cols-3 border-t border-[rgba(20,32,27,0.08)]">
        {panoramas.map((item, index) => (
          <button
            key={`${item.title}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            className={`flex items-center gap-3.5 rounded-xl border p-2.5 text-left transition ${
              index === active
                ? "border-[#B98B3C] bg-[#FAF8F3] shadow-sm"
                : "border-[rgba(20,32,27,0.08)] hover:bg-[#FAF8F3]"
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-14 w-20 rounded-lg object-cover"
            />
            <div className="min-w-0">
              <span className="block truncate text-sm font-medium text-[#14201B]">
                {item.title}
              </span>
              <span className="block text-xs text-[#5B6660]">
                {index === active ? "Active panorama" : "Click to view"}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
