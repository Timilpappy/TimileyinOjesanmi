import { STACK_TOOLS } from '../data/portfolioData';

export function StackPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="pt-2">
        <h1 className="font-display text-3xl sm:text-[42px] font-medium tracking-tight text-[#edf1f7]">
          My Tech Toolbox
        </h1>
      </header>

      {/* Full-width vertical stacked horizontal cards matching Roco video */}
      <div className="flex flex-col gap-5">
        {STACK_TOOLS.map((tool) => (
          <div
            key={tool.id}
            className="flex flex-col gap-4 p-6 sm:p-8 rounded-2xl bg-[#10151e] border border-[#1e2636] hover:border-[#323e57] transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#181f2c] border border-[#2a354a] flex items-center justify-center font-mono-num text-sm font-semibold text-[#5b9bff] shrink-0">
                {tool.monogram}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-medium text-[#edf1f7]">
                  {tool.name}
                </h2>
                <p className="text-xs text-[#7d889e] mt-0.5">{tool.shortDesc}</p>
              </div>
            </div>

            <p className="text-[14px] sm:text-[15px] text-[#9aa4b8] leading-[1.65] max-w-2xl">
              {tool.details}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
