import { KeyboardEvent, PointerEvent, useRef, useState } from 'react';
import { Maximize2, MoveHorizontal } from 'lucide-react';
import { LegacyBeforePreview } from './LegacyBeforePreview';
import { LightboxModal } from './LightboxModal';
import { ProjectPreview } from './ProjectPreview';

interface BeforeAfterSliderProps {
  slug: string;
  title?: string;
  afterImage?: string | null;
  beforeImage?: string | null;
  beforeLabel: string;
  afterLabel: string;
  beforeSummary: string;
  afterSummary: string;
  changes: { area: string; before: string; after: string }[];
}

export function BeforeAfterSlider({
  slug,
  title = slug,
  afterImage,
  beforeImage,
  beforeLabel,
  afterLabel,
  beforeSummary,
  afterSummary,
  changes,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, raw));
    setPosition(Math.round(clamped * 10) / 10);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <section className="flex flex-col gap-6 pt-4">
      {/* Header Row + Preset Snap Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[#edf1f7]">
            Before &amp; After Redesign
          </h2>
          <p className="text-xs sm:text-sm text-[#9aa4b8]">
            Drag the divider across or use arrow keys to compare the legacy layout with the redesigned interface.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className="flex items-center gap-1 p-1 rounded-xl bg-[#10151e] border border-[#1e2636]"
            role="group"
            aria-label="Comparison view presets"
          >
            {[
              { label: 'Before', value: 100 },
              { label: 'Split', value: 50 },
              { label: 'After', value: 0 },
            ].map((preset) => {
              const isActive = Math.abs(position - preset.value) < 3;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPosition(preset.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] ${
                    isActive
                      ? 'bg-[#1e2636] text-[#edf1f7]'
                      : 'text-[#8994ab] hover:text-[#edf1f7]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open fullscreen preview"
            title="Fullscreen preview"
            className="w-9 h-9 rounded-xl bg-[#10151e] border border-[#1e2636] hover:border-[#5b9bff] flex items-center justify-center text-[#9aa4b8] hover:text-[#5b9bff] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Comparison Stage */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${slug}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% before view visible`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#242e40] bg-gradient-to-b from-[#1e2636] to-[#0c1017] select-none touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
      >
        {/* Base Layer: After (Redesigned) */}
        <div
          className={`absolute inset-0 flex items-end pointer-events-none ${
            afterImage ? 'p-0' : 'p-3 sm:p-6 pb-0 sm:pb-0'
          }`}
        >
          {afterImage ? (
            <img
              src={afterImage}
              alt={`${title} after redesign`}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full">
              <ProjectPreview slug={slug} compact={false} />
            </div>
          )}
        </div>

        {/* Overlay Layer: Before (Legacy), clipped from right */}
        <div
          className={`absolute inset-0 flex items-end pointer-events-none ${
            beforeImage ? 'p-0' : 'p-3 sm:p-6 pb-0 sm:pb-0'
          }`}
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          {beforeImage ? (
            <img
              src={beforeImage}
              alt={`${title} before redesign`}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full">
              <LegacyBeforePreview slug={slug} />
            </div>
          )}
        </div>

        {/* Corner Labels (fade softly when covered) */}
        <span
          className={`pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 px-2.5 py-1 rounded-lg bg-[#080a0f]/85 backdrop-blur-sm border border-[#323e57] text-[11px] font-medium text-[#edf1f7] transition-opacity duration-150 ${
            position < 14 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {beforeLabel}
        </span>

        <span
          className={`pointer-events-none absolute top-3.5 right-3.5 sm:top-4 sm:right-4 px-2.5 py-1 rounded-lg bg-[#10203a]/90 backdrop-blur-sm border border-[#5b9bff]/30 text-[11px] font-medium text-[#5b9bff] transition-opacity duration-150 ${
            position > 86 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {afterLabel}
        </span>

        {/* Divider Line & Grip Knob */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#5b9bff] -translate-x-1/2"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#080a0f] border-2 border-[#5b9bff] flex items-center justify-center shadow-lg transition-transform duration-150 ${
              isDragging ? 'scale-110' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="w-4 h-4 text-[#5b9bff]" />
          </div>
        </div>
      </div>

      {/* Before / After Summary & Key Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-[#10151e] border border-[#1e2636] flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#9aa4b8]">
            {beforeLabel}
          </span>
          <p className="text-sm text-[#b2bdd0] leading-relaxed">
            {beforeSummary}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#10151e] border border-[#1e2636] flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#5b9bff]">
            {afterLabel}
          </span>
          <p className="text-sm text-[#edf1f7] leading-relaxed">
            {afterSummary}
          </p>
        </div>
      </div>

      {/* Structured Redesign Diff Table */}
      <div className="border-t border-[#1e2636] divide-y divide-[#1e2636]">
        {changes.map((row) => (
          <div
            key={row.area}
            className="py-4 grid grid-cols-1 sm:grid-cols-[150px_1fr_1fr] gap-2 sm:gap-6 items-baseline text-sm"
          >
            <span className="font-display font-medium text-[#edf1f7]">
              {row.area}
            </span>
            <span className="text-[#7d889e]">{row.before}</span>
            <span className="text-[#d6ddeb]">{row.after}</span>
          </div>
        ))}
      </div>

      <LightboxModal
        open={lightboxOpen}
        slug={slug}
        title={title}
        afterImage={afterImage}
        beforeImage={beforeImage}
        beforeLabel={beforeLabel}
        afterLabel={afterLabel}
        initialPosition={position}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
