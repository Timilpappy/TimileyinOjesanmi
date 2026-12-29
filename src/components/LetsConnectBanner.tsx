import { ArrowRight } from 'lucide-react';

interface LetsConnectBannerProps {
  onClick: () => void;
}

export function LetsConnectBanner({ onClick }: LetsConnectBannerProps) {
  const arrows = Array.from({ length: 16 });

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go to Contact page"
      className="group relative w-full overflow-hidden py-10 sm:py-14 px-2 flex items-center justify-center border-t border-[#1e2636] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
    >
      {/* Massive Display Heading */}
      <span className="font-display text-[clamp(2.75rem,9vw,6.25rem)] font-medium tracking-tight leading-none text-[#edf1f7] transition-opacity duration-300 group-hover:opacity-15 whitespace-nowrap select-none">
        Let’s Connect!
      </span>

      {/* Scrolling Mint Arrow Ticker Overlay on Hover */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      >
        <div className="animate-arrow-ticker flex items-center gap-10 sm:gap-14">
          {arrows.map((_, idx) => (
            <ArrowRight
              key={idx}
              className="w-10 h-10 sm:w-14 sm:h-14 text-[#5b9bff] shrink-0"
              strokeWidth={1.75}
            />
          ))}
        </div>
      </div>
    </button>
  );
}
