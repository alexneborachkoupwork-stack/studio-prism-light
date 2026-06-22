import { useEffect, useRef, useState } from "react";

interface HeroSlideshowProps {
  images: string[];
  interval?: number;
  className?: string;
}

export function HeroSlideshow({ images, interval = 5000, className }: HeroSlideshowProps) {
  const [current, setCurrent] = useState(0);
  const [nextIdx, setNextIdx] = useState<number | null>(null);
  const [fading, setFading] = useState(false);

  // Ref holds authoritative current index so the interval closure is never stale.
  const currentRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const crossfadeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Read preference inside the effect so it reflects the live OS setting.
    if (
      images.length <= 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const advance = () => {
      const next = (currentRef.current + 1) % images.length;
      setNextIdx(next);
      // Let the browser paint one frame at opacity:0 before starting the fade.
      requestAnimationFrame(() => requestAnimationFrame(() => setFading(true)));

      crossfadeRef.current = setTimeout(() => {
        currentRef.current = next;
        setCurrent(next);
        setNextIdx(null);
        setFading(false);
      }, 1200);
    };

    intervalRef.current = setInterval(advance, interval);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (crossfadeRef.current) clearTimeout(crossfadeRef.current);
    };
  }, [images.length, interval]);

  return (
    <div className={className}>
      <img
        src={images[current]}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover brightness-90 contrast-110"
      />
      {nextIdx !== null && (
        <img
          src={images[nextIdx]}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover brightness-90 contrast-110 transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: fading ? 1 : 0 }}
        />
      )}
    </div>
  );
}
