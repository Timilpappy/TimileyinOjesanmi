import { useEffect, useState } from 'react';
import { MoveHorizontal, X, ZoomIn, ZoomOut } from 'lucide-react';
import { LegacyBeforePreview } from './LegacyBeforePreview';
import { ProjectPreview } from './ProjectPreview';

interface LightboxModalProps {
  open: boolean;
  slug: string;
  title: string;
  afterImage?: string | null;
  beforeImage?: string | null;
  beforeLabel: string;
  afterLabel: string;
  initialPosition?: number;
  onClose: () => void;
}

export function LightboxModal({
  open,
  slug,
  title,
  afterImage,
  beforeImage,
  beforeLabel,
  afterLabel,
  initialPosition = 50,
  onClose,
}: LightboxModalProps) {
  const [position, setPosition] = useState(initialPosition);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (open) {
      setPosition(initialPosition);
      setZoomed(false);
    }
  }, [open, initialPosition, slug]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
      else if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#05070c]/95 backdrop-blur-md flex flex-col p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen preview for ${title}`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1e2636] shrink-0">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h2 className="font-display text-base sm:text-lg font-medium text-[#edf1f7] truncate">
            {title}
          </h2>
          <span className="text-xs text-[#9aa4b8]">
            {position === 100
              ? beforeLabel
              : position === 0
              ? afterLabel
              : `${Math.round(position)}% before · ${Math.round(100 - position)}% after`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* View Presets */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0c1017] border border-[#1e2636]">
            {[
              { label: 'Before', value: 100 },
              { label: 'Split', value: 50 },
              { label: 'After', value: 0 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.value)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  Math.abs(position - preset.value) < 3
                    ? 'bg-[#1e2636] text-[#edf1f7]'
                    : 'text-[#8994ab] hover:text-[#edf1f7]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Reset zoom' : 'Zoom in'}
            className="w-9 h-9 rounded-xl bg-[#0c1017] border border-[#1e2636] hover:border-[#394662] flex items-center justify-center text-[#9aa4b8] hover:text-[#edf1f7] transition-colors"
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen preview"
            className="w-9 h-9 rounded-xl bg-[#121721] border border-[#283347] hover:border-[#5b9bff] flex items-center justify-center text-[#edf1f7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Preview Stage */}
      <div className="flex-1 min-h-0 flex items-center justify-center overflow-auto py-6">
        <div
          className={`relative w-full max-w-5xl aspect-[16/10] rounded-2xl overflow-hidden border border-[#283347] bg-gradient-to-b from-[#1a2230] to-[#0c1017] transition-transform duration-200 ease-out ${
            zoomed ? 'scale-[1.22] origin-center' : 'scale-100'
          }`}
        >
          {/* After Base Layer */}
          <div
            className={`absolute inset-0 flex items-end pointer-events-none ${
              afterImage ? 'p-0' : 'p-4 sm:p-8 pb-0 sm:pb-0'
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

          {/* Before Clipped Layer */}
          <div
            className={`absolute inset-0 flex items-end pointer-events-none ${
              beforeImage ? 'p-0' : 'p-4 sm:p-8 pb-0 sm:pb-0'
            }`}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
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

          {/* Handle Line */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#5b9bff] -translate-x-1/2"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#080a0f] border-2 border-[#5b9bff] flex items-center justify-center">
              <MoveHorizontal className="w-4 h-4 text-[#5b9bff]" />
            </div>
          </div>

          {/* Invisible Range Input for Smooth Pointer + Touch + Keyboard Control */}
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            aria-label="Adjust before and after split"
            onChange={(e) => setPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>
      </div>

      {/* Footer Hint */}
      <div className="text-center text-xs text-[#68738a] shrink-0">
        Drag across preview, use arrow keys to adjust split, or press Escape to close.
      </div>
    </div>
  );
}
