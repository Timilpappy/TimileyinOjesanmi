import { useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  FileText,
  Home,
  Layers,
  Mail,
  Menu,
  Search,
  User,
  X,
} from 'lucide-react';
import { PROFILE, RoutePage } from '../data/portfolioData';
import { PortfolioCvData } from '../utils/cvStore';

interface SidebarProps {
  cvData: PortfolioCvData;
  activePage: RoutePage;
  onNavigate: (page: RoutePage) => void;
  onOpenPalette?: () => void;
}

const NAV_ITEMS: { id: RoutePage; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'stack', label: 'Stack', icon: Layers },
  { id: 'contact', label: 'Contact', icon: Mail },
  { id: 'licensing', label: 'Licensing', icon: FileText },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function DribbbleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 3.5c3.5 5 6 10.5 7.5 17" />
      <path d="M3 10.5c5.5 0 11-.8 16.5-3.5" />
      <path d="M4.5 18c3-4 7.5-6.5 16.5-5" />
    </svg>
  );
}

export function Sidebar({
  cvData,
  activePage,
  onNavigate,
  onOpenPalette,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (page: RoutePage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const socialItems = [
    { label: 'LinkedIn', href: cvData.socials.linkedin, icon: LinkedInIcon },
    { label: 'GitHub', href: cvData.socials.github, icon: GitHubIcon },
    { label: 'X', href: cvData.socials.x, icon: XIcon },
    { label: 'Dribbble', href: cvData.socials.dribbble, icon: DribbbleIcon },
  ];

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between gap-4 h-14 px-5 bg-[#080a0f]/95 backdrop-blur-md border-b border-[#1e2636]">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#161d29] border border-[#283347] overflow-hidden flex items-center justify-center shrink-0">
            {avatarError ? (
              <span className="font-display text-xs font-semibold text-[#5b9bff]">
                {PROFILE.initials}
              </span>
            ) : (
              <img
                src={PROFILE.avatar}
                alt={cvData.name}
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover object-[70%_20%] scale-[1.55] origin-[70%_24%]"
              />
            )}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-[#edf1f7]">
            {cvData.name}
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open quick navigation"
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#1e2636] bg-[#0c1017] text-[#9aa4b8] hover:text-[#5b9bff] hover:border-[#323e57] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
            >
              <Search className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#1e2636] bg-[#0c1017] text-[#edf1f7] hover:border-[#323e57] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Down Drawer */}
      <div
        className={`lg:hidden fixed top-14 left-0 right-0 z-40 bg-[#080a0f] border-b border-[#1e2636] px-5 py-6 transition-all duration-200 ease-out ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="mb-5 flex items-center gap-3.5 pb-5 border-b border-[#1e2636]">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#161d29] border border-[#283347] shrink-0">
            {avatarError ? (
              <div className="w-full h-full flex items-center justify-center font-display text-sm font-semibold text-[#5b9bff]">
                {PROFILE.initials}
              </div>
            ) : (
              <img
                src={PROFILE.avatar}
                alt={cvData.name}
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover object-[70%_20%] scale-[1.55] origin-[70%_24%]"
              />
            )}
          </div>
          <div className="min-w-0">
            <div className="font-display text-sm font-semibold text-[#edf1f7] truncate">
              {cvData.name}
            </div>
            <span className="mt-1.5 inline-flex items-center px-2.5 py-1 rounded-md bg-[#10203a] text-[#5b9bff] text-xs font-medium whitespace-nowrap">
              {cvData.availability}
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] ${
                  isActive
                    ? 'bg-[#1e2636] text-[#edf1f7]'
                    : 'text-[#9aa4b8] hover:text-[#edf1f7] hover:bg-[#0c1017]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#5b9bff]' : 'text-[#68738a]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-5 pt-5 border-t border-[#1e2636] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {socialItems.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] hover:border-[#5b9bff]/60 flex items-center justify-center text-[#9aa4b8] hover:text-[#5b9bff] transition-colors"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-3 py-2 rounded-lg bg-[#0c1017] border border-[#1e2636] text-xs font-medium text-[#edf1f7] whitespace-nowrap"
          >
            {copied ? 'Copied' : 'Copy Email'}
          </button>
        </div>
      </div>

      {/* Desktop Persistent Left Rail */}
      <aside className="hidden lg:flex flex-col justify-between w-[264px] shrink-0 sticky top-0 h-screen bg-[#080a0f] border-r border-[#1e2636] px-6 py-7">
        <div className="flex flex-col gap-5">
          {/* Large Square Portrait Photo */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-label="Go to home"
            className="group w-full aspect-square rounded-2xl overflow-hidden bg-[#131823] border border-[#1e2636] hover:border-[#323e57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            {avatarError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#131823]">
                <span className="font-display text-3xl font-semibold text-[#5b9bff]">
                  {PROFILE.initials}
                </span>
                <span className="text-xs text-[#9aa4b8]">{cvData.name}</span>
              </div>
            ) : (
              <img
                src={PROFILE.avatar}
                alt={`Portrait of ${cvData.name}`}
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover object-[72%_18%] scale-[1.22] origin-[72%_20%] transition-transform duration-300 ease-out group-hover:scale-[1.25]"
              />
            )}
          </button>

          {/* Availability Bar */}
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="w-full py-2 px-3 rounded-lg bg-[#10203a] hover:bg-[#162b4d] transition-colors flex items-center justify-center text-xs font-medium text-[#5b9bff] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            {cvData.availability}
          </button>

          {/* Quick Jump Trigger (Cmd+K) */}
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              className="w-full py-2 px-3 rounded-lg bg-[#0c1017] border border-[#1e2636] hover:border-[#323e57] flex items-center justify-between text-xs text-[#7d889e] hover:text-[#edf1f7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="w-3.5 h-3.5" />
                <span>Quick Jump</span>
              </span>
              <span className="font-mono-num text-[10px] text-[#68738a]">⌘K</span>
            </button>
          )}

          {/* Stacked Navigation Rail */}
          <nav className="flex flex-col gap-1 pt-4 border-t border-[#1e2636]" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] ${
                    isActive
                      ? 'bg-[#1e2636] text-[#edf1f7]'
                      : 'text-[#8994ab] hover:text-[#edf1f7] hover:bg-[#0c1017]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#5b9bff]' : 'text-[#68738a]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Social Icons + Email Copy Row */}
        <div className="pt-4 border-t border-[#1e2636] flex flex-col gap-2.5">
          <div className="grid grid-cols-4 gap-2">
            {socialItems.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  className="h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] hover:border-[#5b9bff]/60 flex items-center justify-center text-[#8994ab] hover:text-[#5b9bff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
                >
                  <Icon />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              title={copied ? 'Email copied' : 'Copy email address'}
              aria-label="Copy email address"
              className="flex-1 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] hover:border-[#394662] flex items-center justify-center gap-1.5 text-xs text-[#9aa4b8] hover:text-[#5b9bff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5b9bff]" />
                  <span className="text-[#5b9bff]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${cvData.email}`}
              title="Send email"
              aria-label="Send email"
              className="w-9 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] hover:border-[#5b9bff]/60 flex items-center justify-center text-[#8994ab] hover:text-[#5b9bff] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
