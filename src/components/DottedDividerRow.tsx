import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface DottedDividerRowProps {
  leftContent?: ReactNode;
  buttonLabel: string;
  onAction: () => void;
  buttonVariant?: 'outline' | 'mint';
  leftButtonLabel?: string;
  onLeftAction?: () => void;
}

export function DottedDividerRow({
  leftContent,
  buttonLabel,
  onAction,
  buttonVariant = 'outline',
}: DottedDividerRowProps) {
  return (
    <div className="flex items-center gap-4 sm:gap-6 w-full">
      {leftContent && (
        <div className="shrink-0 text-xs sm:text-sm text-[#9aa4b8] whitespace-nowrap">
          {leftContent}
        </div>
      )}

      <div className="roco-dotted-line flex-1 min-w-[24px]" aria-hidden="true" />

      <button
        type="button"
        onClick={onAction}
        className={`group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] ${
          buttonVariant === 'mint'
            ? 'bg-[#5b9bff] text-[#080a0f] font-semibold hover:opacity-90'
            : 'bg-[#10151e] border border-[#283347] hover:border-[#4c5c7d] text-[#edf1f7]'
        }`}
      >
        <span>{buttonLabel}</span>
        <ArrowRight
          className={`w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 ${
            buttonVariant === 'mint' ? 'text-[#080a0f]' : 'text-[#9aa4b8] group-hover:text-[#edf1f7]'
          }`}
        />
      </button>
    </div>
  );
}
