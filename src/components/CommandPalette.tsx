import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Copy,
  Download,
  FileText,
  FolderCog,
  Home,
  Layers,
  Mail,
  MessageCircle,
  Search,
  User,
  X,
} from 'lucide-react';
import { RoutePage } from '../data/portfolioData';
import { buildWhatsappUrl, PortfolioCvData } from '../utils/cvStore';
import { ManagedProject } from '../utils/projectStore';

interface CommandPaletteProps {
  open: boolean;
  cvData: PortfolioCvData;
  projects: ManagedProject[];
  onClose: () => void;
  onNavigate: (page: RoutePage) => void;
  onSelectProject: (slug: string) => void;
  onDownloadCv: () => void;
  onOpenProjectManager: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Pages' | 'Projects' | 'Actions';
  label: string;
  subtitle?: string;
  keywords: string;
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({
  open,
  cvData,
  projects,
  onClose,
  onNavigate,
  onSelectProject,
  onDownloadCv,
  onOpenProjectManager,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const whatsappUrl = buildWhatsappUrl(
      cvData.whatsapp,
      `Hi ${cvData.name.split(' ')[0]}, I'd like to discuss a project.`
    );

    const list: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'Pages',
        label: 'Home',
        subtitle: 'Overview & featured work',
        keywords: 'home start overview portfolio',
        icon: Home,
        run: () => onNavigate('home'),
      },
      {
        id: 'nav-about',
        group: 'Pages',
        label: 'About',
        subtitle: 'Experience, education & CV',
        keywords: 'about bio experience education cv resume',
        icon: User,
        run: () => onNavigate('about'),
      },
      {
        id: 'nav-projects',
        group: 'Pages',
        label: 'Projects',
        subtitle: `${projects.length} case studies`,
        keywords: 'projects work case studies redesign',
        icon: Briefcase,
        run: () => onNavigate('projects'),
      },
      {
        id: 'nav-stack',
        group: 'Pages',
        label: 'Stack',
        subtitle: 'Design & engineering tools',
        keywords: 'stack tools figma photoshop framer html css javascript vscode',
        icon: Layers,
        run: () => onNavigate('stack'),
      },
      {
        id: 'nav-contact',
        group: 'Pages',
        label: 'Contact',
        subtitle: 'Send a project brief',
        keywords: 'contact hire email inquiry brief',
        icon: Mail,
        run: () => onNavigate('contact'),
      },
      {
        id: 'nav-licensing',
        group: 'Pages',
        label: 'Licensing',
        subtitle: 'Icons, fonts & assets',
        keywords: 'licensing credits fonts icons',
        icon: FileText,
        run: () => onNavigate('licensing'),
      },
      ...projects.map<PaletteItem>((p) => ({
        id: `proj-${p.slug}`,
        group: 'Projects',
        label: `${p.title} — ${p.subtitle}`,
        subtitle: `${p.category} · ${p.year}`,
        keywords: `${p.title} ${p.subtitle} ${p.category} ${p.tools.join(' ')}`,
        icon: Briefcase,
        run: () => onSelectProject(p.slug),
      })),
      {
        id: 'act-cv',
        group: 'Actions',
        label: 'Download CV',
        subtitle: 'Save print-ready resume HTML',
        keywords: 'download cv resume export pdf html',
        icon: Download,
        run: () => onDownloadCv(),
      },
      {
        id: 'act-manager',
        group: 'Actions',
        label: 'Manage Projects',
        subtitle: 'Add, edit, reorder, or upload screenshots',
        keywords: 'manage edit add upload screenshots projects cms',
        icon: FolderCog,
        run: () => onOpenProjectManager(),
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        subtitle: cvData.email,
        keywords: 'copy email address mail',
        icon: Copy,
        run: () => {
          void navigator.clipboard?.writeText(cvData.email);
        },
      },
    ];

    if (whatsappUrl) {
      list.push({
        id: 'act-whatsapp',
        group: 'Actions',
        label: 'Chat on WhatsApp',
        subtitle: cvData.whatsapp,
        keywords: 'whatsapp chat message phone quick contact',
        icon: MessageCircle,
        run: () => {
          const a = document.createElement('a');
          a.href = whatsappUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      });
    }

    return list;
  }, [cvData, projects, onNavigate, onSelectProject, onDownloadCv, onOpenProjectManager]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#0c1017] border border-[#242e40] shadow-2xl overflow-hidden flex flex-col max-h-[72vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1e2636]">
          <Search className="w-4 h-4 text-[#5b9bff] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, or action..."
            className="flex-1 bg-transparent text-sm text-[#edf1f7] placeholder:text-[#68738a] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick navigation"
            className="w-7 h-7 rounded-md bg-[#141a25] border border-[#222b3d] flex items-center justify-center text-[#9aa4b8] hover:text-[#edf1f7]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-0.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#68738a]">
              No matching pages, projects, or actions.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-[#1a2230] text-[#edf1f7]'
                      : 'text-[#b2bdd0] hover:bg-[#141a25]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#5b9bff]' : 'text-[#68738a]'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {item.label}
                    </div>
                    {item.subtitle && (
                      <div className="text-xs text-[#68738a] truncate">
                        {item.subtitle}
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] text-[#68738a] shrink-0">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-[#1e2636] bg-[#080a0f] flex items-center justify-between text-[11px] text-[#68738a]">
          <span>Use ↑ ↓ to navigate · Enter to open</span>
          <span className="font-mono-num">Esc</span>
        </div>
      </div>
    </div>
  );
}
