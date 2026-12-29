import { KeyboardEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

const AUTO_ADVANCE_MS = 6500;

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const count = TESTIMONIALS.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || count <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, count, userInteracted]);

  const goTo = (index: number) => {
    const next = ((index % count) + count) % count;
    setActiveIndex(next);
    setUserInteracted(true);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const active = TESTIMONIALS[activeIndex];
  if (!active) return null;

  return (
    <section
      className="flex flex-col gap-7"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Client Testimonials
          </h2>
          <p className="text-sm text-[#9aa4b8]">
            Reviews and praise from collaborators, product leads, and employers.
          </p>
        </div>

        {/* Counter + Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <span
            className="font-mono-num text-xs text-[#68738a] mr-1.5 whitespace-nowrap"
            aria-live="polite"
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
              className="w-9 h-9 rounded-xl bg-[#0c1017] border border-[#1e2636] hover:border-[#323e57] flex items-center justify-center text-[#9aa4b8] hover:text-[#edf1f7] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-xl bg-[#0c1017] border border-[#1e2636] hover:border-[#5b9bff]/70 flex items-center justify-center text-[#9aa4b8] hover:text-[#5b9bff] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-xl bg-[#0c1017] border border-[#1e2636] hover:border-[#5b9bff]/70 flex items-center justify-center text-[#9aa4b8] hover:text-[#5b9bff] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative rounded-2xl bg-[#0c1017] border border-[#1e2636] p-7 sm:p-9 select-none touch-pan-y overflow-hidden"
      >
        <div
          key={active.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${count}`}
          className="animate-page-enter flex flex-col gap-7"
        >
          <div className="flex items-start justify-between gap-4">
            <Quote className="w-6 h-6 text-[#5b9bff] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-[#5b9bff] whitespace-nowrap">
              {active.project}
            </span>
          </div>

          <blockquote className="font-display text-lg sm:text-[21px] font-normal tracking-[-0.01em] text-[#edf1f7] leading-[1.55] max-w-[660px]">
            “{active.quote}”
          </blockquote>

          <div className="pt-6 border-t border-[#1e2636] flex items-center gap-3.5">
            <div
              className="w-10 h-10 rounded-xl bg-[#141a25] border border-[#222b3d] flex items-center justify-center font-display text-xs font-semibold text-[#5b9bff] shrink-0"
              aria-hidden="true"
            >
              {active.initials}
            </div>
            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="font-display text-sm font-medium text-[#edf1f7] truncate">
                {active.author}
              </span>
              <span className="text-xs text-[#7d889e] truncate">
                {active.role} · {active.company}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Choose a testimonial"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show review from ${item.author}`}
                onClick={() => goTo(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] ${
                  isActive
                    ? 'w-7 bg-[#5b9bff]'
                    : 'w-2 bg-[#283347] hover:bg-[#475776]'
                }`}
              />
            );
          })}
        </div>

        <span className="text-[11px] text-[#68738a] hidden sm:inline">
          Swipe or use arrow keys to browse
        </span>
      </div>
    </section>
  );
}
