import {
  BarChart3,
  CheckCircle2,
  Clock,
  CreditCard,
  Home,
  MessageSquare,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';

interface ProjectPreviewProps {
  slug: string;
  compact?: boolean;
}

export function ProjectPreview({ slug, compact = true }: ProjectPreviewProps) {
  switch (slug) {
    case 'bizflow':
      return <BizFlowPreview compact={compact} />;
    case 'techtrail':
      return <TechTrailPreview compact={compact} />;
    case 'washmate':
      return <WashMatePreview compact={compact} />;
    case 'yusfook-digital':
      return <YusfookPreview compact={compact} />;
    case 'personal-portfolio':
      return <PortfolioPreview compact={compact} />;
    case 'pappyautos':
      return <PappyAutosPreview compact={compact} />;
    default:
      return <BizFlowPreview compact={compact} />;
  }
}

function BrowserFrame({
  url,
  children,
  compact,
}: {
  url: string;
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="w-full h-full flex flex-col rounded-t-xl bg-[#0d1119] border border-b-0 border-[#2d384f] overflow-hidden shadow-2xl">
      <div
        className={`flex items-center justify-between gap-2 border-b border-[#202839] bg-[#121721] shrink-0 ${
          compact ? 'px-3 py-1.5' : 'px-4 py-2.5'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#41506e]" />
          <span className="w-2 h-2 rounded-full bg-[#41506e]" />
          <span className="w-2 h-2 rounded-full bg-[#41506e]" />
        </div>
        <div className="px-2.5 py-0.5 rounded bg-[#1b2331] text-[9px] sm:text-[10px] font-mono-num text-[#768197] truncate max-w-[60%]">
          {url}
        </div>
        <div className="w-8" />
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function BizFlowPreview({ compact }: { compact?: boolean }) {
  return (
    <BrowserFrame url="app.bizflow.workspace" compact={compact}>
      <div className="w-full h-full flex bg-[#0c1017] text-[#edf1f7]">
        {/* Mini Sidebar */}
        <div
          className={`shrink-0 border-r border-[#1e2636] bg-[#0b0e14] flex flex-col gap-2 ${
            compact ? 'w-[22%] p-2.5' : 'w-[20%] p-4'
          }`}
        >
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#5b9bff]" />
            <span
              className={`font-display font-semibold tracking-tight ${
                compact ? 'text-[9px]' : 'text-xs'
              }`}
            >
              BizFlow
            </span>
          </div>
          {[
            { icon: Home, label: 'Overview', active: true },
            { icon: BarChart3, label: 'Analytics', active: false },
            { icon: Users, label: 'Clients', active: false },
            { icon: CreditCard, label: 'Invoices', active: false },
          ].map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-1.5 rounded-md ${
                compact ? 'px-1.5 py-1 text-[8px]' : 'px-2.5 py-1.5 text-[11px]'
              } ${
                active
                  ? 'bg-[#11223d] text-[#5b9bff] font-medium'
                  : 'text-[#717c92]'
              }`}
            >
              <Icon className={compact ? 'w-2.5 h-2.5 shrink-0' : 'w-3.5 h-3.5 shrink-0'} />
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>

        {/* Main Dashboard Area */}
        <div
          className={`flex-1 min-w-0 flex flex-col ${
            compact ? 'p-2.5 gap-2' : 'p-5 gap-4'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-display font-medium ${
                compact ? 'text-[10px]' : 'text-sm'
              }`}
            >
              Operations Overview
            </span>
            <span
              className={`font-mono-num text-[#5b9bff] bg-[#10203a] rounded px-1.5 py-0.5 ${
                compact ? 'text-[7px]' : 'text-[10px]'
              }`}
            >
              Q4 Active
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
            {[
              { label: 'Revenue', val: '$48.2k', delta: '+14%' },
              { label: 'Clients', val: '1,248', delta: '+8%' },
              { label: 'Completion', val: '94%', delta: '+3%' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className={`rounded-lg bg-[#141a25] border border-[#242e40] ${
                  compact ? 'p-1.5' : 'p-3'
                }`}
              >
                <div
                  className={`text-[#768197] ${
                    compact ? 'text-[7px]' : 'text-[10px]'
                  }`}
                >
                  {kpi.label}
                </div>
                <div className="flex items-baseline justify-between gap-1 mt-0.5">
                  <span
                    className={`font-mono-num font-semibold text-[#edf1f7] ${
                      compact ? 'text-[10px]' : 'text-sm'
                    }`}
                  >
                    {kpi.val}
                  </span>
                  <span
                    className={`font-mono-num text-[#5b9bff] ${
                      compact ? 'text-[6px]' : 'text-[9px]'
                    }`}
                  >
                    {kpi.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Crisp SVG Area Chart */}
          <div
            className={`flex-1 min-h-0 rounded-lg bg-[#121721] border border-[#222b3d] flex flex-col justify-between ${
              compact ? 'p-2' : 'p-3.5'
            }`}
          >
            <div className="flex items-center justify-between text-[#768197]">
              <span className={compact ? 'text-[7px]' : 'text-[10px]'}>
                Monthly Cashflow
              </span>
              <span className={`font-mono-num ${compact ? 'text-[6px]' : 'text-[9px]'}`}>
                Jan — Dec
              </span>
            </div>
            <svg
              viewBox="0 0 320 72"
              className="w-full h-full max-h-24 mt-1"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bizflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5b9bff" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#5b9bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 58 C30 52, 48 40, 78 44 C108 48, 128 24, 162 28 C196 32, 215 16, 250 18 C280 20, 298 10, 320 6 L320 72 L0 72 Z"
                fill="url(#bizflowGrad)"
              />
              <path
                d="M0 58 C30 52, 48 40, 78 44 C108 48, 128 24, 162 28 C196 32, 215 16, 250 18 C280 20, 298 10, 320 6"
                fill="none"
                stroke="#5b9bff"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function TechTrailPreview({ compact }: { compact?: boolean }) {
  const threads = [
    {
      title: 'Building scalable design tokens in Figma',
      meta: 'UI Systems · 24 replies',
      author: 'AK',
    },
    {
      title: 'React layout patterns for dark dashboards',
      meta: 'Frontend · 18 replies',
      author: 'OT',
    },
    {
      title: 'Structuring UX case studies that convert',
      meta: 'Product · 31 replies',
      author: 'DM',
    },
    {
      title: 'Fast responsive grids with modern CSS',
      meta: 'CSS · 15 replies',
      author: 'SL',
    },
  ];

  return (
    <BrowserFrame url="techtrail.community/feed" compact={compact}>
      <div className="w-full h-full flex flex-col bg-[#0c1017] text-[#edf1f7]">
        {/* Top Bar */}
        <div
          className={`flex items-center justify-between border-b border-[#1e2636] shrink-0 ${
            compact ? 'px-3 py-2' : 'px-5 py-3'
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`font-display font-semibold tracking-tight ${
                compact ? 'text-[9px]' : 'text-xs'
              }`}
            >
              Tech<span className="text-[#5b9bff]">Trail</span>
            </span>
            <div
              className={`flex items-center gap-2.5 text-[#717c92] ${
                compact ? 'text-[7px]' : 'text-[10px]'
              }`}
            >
              <span className="text-[#edf1f7]">Discussions</span>
              <span>Topics</span>
              <span>Resources</span>
            </div>
          </div>
          <div
            className={`flex items-center gap-1 rounded bg-[#161d29] border border-[#283347] text-[#717c92] ${
              compact ? 'px-1.5 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[10px]'
            }`}
          >
            <Search className={compact ? 'w-2 h-2' : 'w-3 h-3'} />
            <span>Search</span>
          </div>
        </div>

        {/* Thread Cards */}
        <div
          className={`flex-1 min-h-0 grid grid-cols-2 ${
            compact ? 'gap-2 p-2.5' : 'gap-3.5 p-5'
          }`}
        >
          {threads.map((t) => (
            <div
              key={t.title}
              className={`rounded-lg bg-[#131823] border border-[#242e40] flex flex-col justify-between ${
                compact ? 'p-2' : 'p-3.5'
              }`}
            >
              <div
                className={`font-display font-medium leading-snug text-[#edf1f7] line-clamp-2 ${
                  compact ? 'text-[8px]' : 'text-xs'
                }`}
              >
                {t.title}
              </div>
              <div className="flex items-center justify-between gap-2 mt-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`rounded-full bg-[#1e2636] border border-[#34415b] flex items-center justify-center font-mono-num text-[#5b9bff] shrink-0 ${
                      compact ? 'w-4 h-4 text-[6px]' : 'w-5 h-5 text-[8px]'
                    }`}
                  >
                    {t.author}
                  </span>
                  <span
                    className={`text-[#717c92] truncate ${
                      compact ? 'text-[6.5px]' : 'text-[10px]'
                    }`}
                  >
                    {t.meta}
                  </span>
                </div>
                <MessageSquare
                  className={`text-[#586278] shrink-0 ${
                    compact ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

function WashMatePreview({ compact }: { compact?: boolean }) {
  return (
    <div
      className={`w-full h-full flex items-end justify-center gap-3 sm:gap-5 overflow-hidden bg-gradient-to-b from-[#181f2c] to-[#0c1017] ${
        compact ? 'px-4 pt-3' : 'px-8 pt-6'
      }`}
    >
      {/* Left Dark Phone */}
      <div className="w-[46%] max-w-[200px] h-[94%] rounded-t-[20px] bg-[#0e121a] border border-b-0 border-[#34415b] p-2.5 sm:p-3.5 flex flex-col gap-2 shadow-2xl">
        <div className="w-10 h-1 rounded-full bg-[#2d384f] mx-auto shrink-0" />
        <div className="flex items-center justify-between mt-1">
          <span
            className={`font-display font-semibold text-[#edf1f7] ${
              compact ? 'text-[9px]' : 'text-xs'
            }`}
          >
            Wash<span className="text-[#5b9bff]">Mate</span>
          </span>
          <Sparkles className="w-3 h-3 text-[#5b9bff]" />
        </div>

        <div className={`text-[#9aa4b8] ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
          Choose a service
        </div>

        <div className="flex flex-col gap-1.5 flex-1">
          {[
            { name: 'Wash & Fold', price: '$12' },
            { name: 'Dry Cleaning', price: '$18' },
            { name: 'Home Bedding', price: '$22' },
          ].map((item, idx) => (
            <div
              key={item.name}
              className={`rounded-lg border flex items-center justify-between ${
                compact ? 'px-2 py-1.5 text-[7.5px]' : 'px-3 py-2 text-[11px]'
              } ${
                idx === 0
                  ? 'bg-[#102039] border-[#5b9bff]/40 text-[#edf1f7]'
                  : 'bg-[#161d29] border-[#283347] text-[#a0a0a0]'
              }`}
            >
              <span className="font-medium truncate">{item.name}</span>
              <span className="font-mono-num text-[#5b9bff]">{item.price}</span>
            </div>
          ))}
        </div>

        <div
          className={`w-full rounded-lg bg-[#5b9bff] text-[#080a0f] font-semibold text-center ${
            compact ? 'py-1.5 text-[7.5px]' : 'py-2 text-[11px]'
          }`}
        >
          Schedule Pickup
        </div>
      </div>

      {/* Right Crisp Light Phone */}
      <div className="w-[46%] max-w-[200px] h-[86%] rounded-t-[20px] bg-[#f4f5f4] border border-b-0 border-[#d6ddeb] p-2.5 sm:p-3.5 flex flex-col gap-2 text-[#131823] shadow-2xl">
        <div className="w-10 h-1 rounded-full bg-[#d6ddeb] mx-auto shrink-0" />
        <div className="flex items-center justify-between mt-1">
          <span
            className={`font-display font-semibold ${
              compact ? 'text-[9px]' : 'text-xs'
            }`}
          >
            Pickup Slot
          </span>
          <Clock className="w-3 h-3 text-[#2563eb]" />
        </div>

        <div className="grid grid-cols-2 gap-1.5 mt-1">
          {['09:00 AM', '11:30 AM', '02:00 PM', '05:00 PM'].map((slot, idx) => (
            <div
              key={slot}
              className={`rounded-md text-center font-mono-num border ${
                compact ? 'py-1.5 text-[6.5px]' : 'py-2 text-[10px]'
              } ${
                idx === 1
                  ? 'bg-[#10203a] border-[#10203a] text-[#5b9bff]'
                  : 'bg-white border-[#e2e2e2] text-[#586278]'
              }`}
            >
              {slot}
            </div>
          ))}
        </div>

        <div className="mt-auto rounded-lg bg-white border border-[#e5e5e5] p-2 flex items-center justify-between">
          <span className={`font-medium ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
            Express Wash
          </span>
          <CheckCircle2 className="w-3 h-3 text-[#2563eb]" />
        </div>

        <div
          className={`w-full rounded-lg bg-[#080a0f] text-[#5b9bff] font-semibold text-center ${
            compact ? 'py-1.5 text-[7.5px]' : 'py-2 text-[11px]'
          }`}
        >
          Confirm Order
        </div>
      </div>
    </div>
  );
}

function YusfookPreview({ compact }: { compact?: boolean }) {
  return (
    <div
      className={`w-full h-full grid grid-cols-[1.1fr_1fr] gap-2.5 sm:gap-3.5 bg-[#0c1017] ${
        compact ? 'p-3' : 'p-6'
      }`}
    >
      {/* Left Monogram Identity Tile */}
      <div className="rounded-xl bg-[#131823] border border-[#283347] flex flex-col justify-between p-3.5 sm:p-5">
        <span
          className={`font-mono-num text-[#68738a] ${
            compact ? 'text-[7px]' : 'text-[10px]'
          }`}
        >
          Identity System · 01
        </span>
        <div className="flex flex-col gap-1">
          <span
            className={`font-display font-bold tracking-tighter text-[#edf1f7] leading-none ${
              compact ? 'text-4xl' : 'text-6xl'
            }`}
          >
            YD<span className="text-[#5b9bff]">.</span>
          </span>
          <span
            className={`font-display font-medium text-[#9aa4b8] ${
              compact ? 'text-[8px]' : 'text-xs'
            }`}
          >
            Yusfook Digital
          </span>
        </div>
        <div className="h-px w-full bg-[#2a354a]" />
      </div>

      {/* Right Stacked Brand Guidelines Tiles */}
      <div className="flex flex-col gap-2.5 sm:gap-3.5">
        <div className="flex-1 rounded-xl bg-[#edf1f7] text-[#080a0f] p-3 sm:p-4 flex flex-col justify-between">
          <span
            className={`font-mono-num text-[#586278] ${
              compact ? 'text-[6.5px]' : 'text-[9px]'
            }`}
          >
            Typography
          </span>
          <div>
            <div
              className={`font-display font-semibold tracking-tight leading-none ${
                compact ? 'text-base' : 'text-2xl'
              }`}
            >
              Aa Bb Cc
            </div>
            <div
              className={`text-[#586278] mt-1 ${
                compact ? 'text-[7px]' : 'text-[10px]'
              }`}
            >
              Plus Jakarta Sans · DM Sans
            </div>
          </div>
        </div>

        <div className="flex-1 rounded-xl bg-[#131823] border border-[#283347] p-3 sm:p-4 flex flex-col justify-between">
          <span
            className={`font-mono-num text-[#717c92] ${
              compact ? 'text-[6.5px]' : 'text-[9px]'
            }`}
          >
            Palette Tokens
          </span>
          <div className="grid grid-cols-3 gap-1.5 h-8 sm:h-10">
            <div className="rounded bg-[#080a0f] border border-[#34415b]" />
            <div className="rounded bg-[#edf1f7]" />
            <div className="rounded bg-[#5b9bff]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioPreview({ compact }: { compact?: boolean }) {
  return (
    <BrowserFrame url="ojesanmi.design" compact={compact}>
      <div className="w-full h-full flex bg-[#080a0f] text-[#edf1f7]">
        {/* Left Mini Rail */}
        <div
          className={`shrink-0 border-r border-[#1e2636] flex flex-col gap-2 ${
            compact ? 'w-[28%] p-2.5' : 'w-[26%] p-4'
          }`}
        >
          <div className="aspect-square w-full rounded-lg bg-[#181f2c] border border-[#2a354a] flex items-center justify-center">
            <span
              className={`font-display font-semibold text-[#5b9bff] ${
                compact ? 'text-[10px]' : 'text-sm'
              }`}
            >
              OT
            </span>
          </div>
          <div
            className={`w-full rounded bg-[#10203a] text-[#5b9bff] text-center font-medium ${
              compact ? 'py-0.5 text-[6px]' : 'py-1 text-[9px]'
            }`}
          >
            Available
          </div>
          <div className="flex flex-col gap-1 mt-0.5">
            {['Home', 'About', 'Projects', 'Stack'].map((item, i) => (
              <div
                key={item}
                className={`rounded px-1.5 ${
                  compact ? 'py-0.5 text-[6.5px]' : 'py-1 text-[10px]'
                } ${i === 0 ? 'bg-[#1e2636] text-[#edf1f7]' : 'text-[#6e6e6e]'}`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Preview */}
        <div
          className={`flex-1 min-w-0 flex flex-col ${
            compact ? 'p-3 gap-2.5' : 'p-6 gap-4'
          }`}
        >
          <div>
            <div
              className={`font-display font-semibold leading-tight text-[#edf1f7] ${
                compact ? 'text-[10px]' : 'text-base'
              }`}
            >
              Hello Everyone! I’m Ojesanmi.
            </div>
            <div
              className={`text-[#717c92] mt-1 leading-snug ${
                compact ? 'text-[6.5px]' : 'text-[11px]'
              }`}
            >
              Multidisciplinary Product Designer & Frontend Developer.
            </div>
          </div>

          <div className="roco-dotted-line w-full" />

          <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
            <div className="rounded-lg bg-gradient-to-b from-[#1e2636] to-[#0f131b] border border-[#283347] p-2 flex flex-col justify-end">
              <div className={`text-[#5b9bff] ${compact ? 'text-[6px]' : 'text-[8px]'}`}>
                UI/UX
              </div>
              <div className={`font-medium ${compact ? 'text-[7.5px]' : 'text-[11px]'}`}>
                BizFlow
              </div>
            </div>
            <div className="rounded-lg bg-gradient-to-b from-[#1e2636] to-[#0f131b] border border-[#283347] p-2 flex flex-col justify-end">
              <div className={`text-[#5b9bff] ${compact ? 'text-[6px]' : 'text-[8px]'}`}>
                Platform
              </div>
              <div className={`font-medium ${compact ? 'text-[7.5px]' : 'text-[11px]'}`}>
                TechTrail
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function PappyAutosPreview({ compact }: { compact?: boolean }) {
  return (
    <BrowserFrame url="pappyautos.concept/showroom" compact={compact}>
      <div className="w-full h-full flex bg-[#0c1017] text-[#edf1f7]">
        {/* Left Filter Rail */}
        <div
          className={`shrink-0 border-r border-[#1e2636] bg-[#0b0e14] flex flex-col gap-2 ${
            compact ? 'w-[28%] p-2.5' : 'w-[25%] p-4'
          }`}
        >
          <span
            className={`font-display font-semibold tracking-tight ${
              compact ? 'text-[9px]' : 'text-xs'
            }`}
          >
            Pappy<span className="text-[#5b9bff]">Autos</span>
          </span>
          {['Body: Coupe', 'Fuel: Petrol', 'Gear: Auto', 'Year: 2024'].map(
            (filter) => (
              <div
                key={filter}
                className={`rounded bg-[#151b27] border border-[#283347] text-[#9aa4b8] truncate ${
                  compact ? 'px-1.5 py-1 text-[6.5px]' : 'px-2.5 py-1.5 text-[10px]'
                }`}
              >
                {filter}
              </div>
            )
          )}
        </div>

        {/* Right Featured Vehicle Card */}
        <div
          className={`flex-1 min-w-0 flex flex-col justify-between ${
            compact ? 'p-2.5 gap-2' : 'p-5 gap-3'
          }`}
        >
          <div className="flex-1 min-h-0 rounded-lg bg-gradient-to-br from-[#1e2636] via-[#131823] to-[#0b0e14] border border-[#283347] flex items-center justify-center p-3">
            {/* Minimalist Coupe Silhouette SVG */}
            <svg
              viewBox="0 0 260 90"
              className="w-full h-full max-h-28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 62 L24 48 C34 44, 58 41, 78 39 L106 20 C124 14, 158 14, 178 24 L208 40 L236 45 C244 47, 246 53, 244 62 L222 62 C222 50, 204 42, 192 50 C186 54, 184 58, 184 62 L84 62 C84 50, 66 42, 54 50 C48 54, 46 58, 46 62 Z"
                fill="#283347"
                stroke="#5b9bff"
                strokeWidth="1.5"
                strokeOpacity="0.65"
              />
              <path
                d="M90 38 L112 22 C126 18, 154 18, 170 25 L190 38 Z"
                fill="#0f131b"
                stroke="#4c5c7d"
                strokeWidth="1"
              />
              <circle cx="65" cy="62" r="14" fill="#0f131b" stroke="#7d889e" strokeWidth="2.5" />
              <circle cx="65" cy="62" r="6" fill="#323e57" />
              <circle cx="203" cy="62" r="14" fill="#0f131b" stroke="#7d889e" strokeWidth="2.5" />
              <circle cx="203" cy="62" r="6" fill="#323e57" />
            </svg>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <div
                className={`font-display font-semibold text-[#edf1f7] ${
                  compact ? 'text-[9px]' : 'text-sm'
                }`}
              >
                GT Coupe Concept
              </div>
              <div
                className={`font-mono-num text-[#717c92] ${
                  compact ? 'text-[6.5px]' : 'text-[10px]'
                }`}
              >
                2024 · Automatic · Showroom
              </div>
            </div>
            <span
              className={`rounded-md bg-[#5b9bff] text-[#080a0f] font-semibold whitespace-nowrap ${
                compact ? 'px-2 py-1 text-[7px]' : 'px-3 py-1.5 text-[11px]'
              }`}
            >
              Details
            </span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
