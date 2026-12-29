import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Cloud,
  ImagePlus,
  LogOut,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_EMAIL } from '../lib/firebase';
import { compressImageToDataUrl } from '../utils/imageCompress';
import {
  ManagedProject,
  resolveAfterImage,
  resolveBeforeImage,
  slugifyTitle,
} from '../utils/projectStore';

interface ProjectManagerDrawerProps {
  open: boolean;
  projects: ManagedProject[];
  cloudSyncBusy: boolean;
  onClose: () => void;
  onSaveProject: (project: ManagedProject, isNew: boolean) => Promise<void>;
  onDeleteProject: (slug: string) => Promise<void>;
  onReorderProjects: (next: ManagedProject[]) => Promise<void>;
  onResetDefaults: () => void;
  onSeedToCloud: () => Promise<void>;
}

const CATEGORIES: ManagedProject['category'][] = [
  'Product & UI/UX',
  'Frontend',
  'Branding',
];

function createBlankProject(sortOrder: number): ManagedProject {
  return {
    slug: '',
    title: '',
    subtitle: '',
    category: 'Product & UI/UX',
    role: 'Product & UI/UX Designer',
    scope: 'Web Application',
    year: '2026',
    summary: '',
    challenge: '',
    approach: '',
    deliverables: ['UI/UX Design', 'Interactive Prototype'],
    tools: ['Figma'],
    highlights: ['Clean visual hierarchy and responsive spacing.'],
    featured: false,
    isPublic: true,
    sortOrder,
    afterImageUrl: '',
    beforeImageUrl: '',
    hasUploadedAssets: false,
    afterImageDataUrl: '',
    beforeImageDataUrl: '',
    redesignComparison: {
      beforeLabel: 'Before · Legacy View',
      afterLabel: 'After · Redesign',
      beforeSummary: 'Original layout before hierarchy and visual polish improvements.',
      afterSummary: 'Refined modern interface focused on clarity and usability.',
      changes: [
        {
          area: 'Layout',
          before: 'Unstructured spacing and dense visual elements.',
          after: 'Clear modular grid with generous breathing room.',
        },
      ],
    },
  };
}

export function ProjectManagerDrawer({
  open,
  projects,
  cloudSyncBusy,
  onClose,
  onSaveProject,
  onDeleteProject,
  onReorderProjects,
  onResetDefaults,
  onSeedToCloud,
}: ProjectManagerDrawerProps) {
  const { user, isAdmin, authBusy, authError, signIn, signOut } = useAuth();
  const [editing, setEditing] = useState<ManagedProject | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deliverablesText, setDeliverablesText] = useState('');
  const [toolsText, setToolsText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (editing) setEditing(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, editing, onClose]);

  useEffect(() => {
    if (!open) {
      setEditing(null);
      setUploadError('');
      setSaveMessage('');
    }
  }, [open]);

  if (!open) return null;

  const startEdit = (project: ManagedProject) => {
    setEditing({
      ...project,
      redesignComparison: project.redesignComparison
        ? {
            ...project.redesignComparison,
            changes: project.redesignComparison.changes.map((c) => ({ ...c })),
          }
        : undefined,
    });
    setIsNew(false);
    setDeliverablesText(project.deliverables.join('\n'));
    setToolsText(project.tools.join(', '));
    setHighlightsText(project.highlights.join('\n'));
    setUploadError('');
    setSaveMessage('');
  };

  const startCreate = () => {
    const blank = createBlankProject(projects.length);
    setEditing(blank);
    setIsNew(true);
    setDeliverablesText(blank.deliverables.join('\n'));
    setToolsText(blank.tools.join(', '));
    setHighlightsText(blank.highlights.join('\n'));
    setUploadError('');
    setSaveMessage('');
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reindexed = copy.map((p, idx) => ({ ...p, sortOrder: idx }));
    await onReorderProjects(reindexed);
  };

  const handleToggleFeatured = async (project: ManagedProject) => {
    await onSaveProject({ ...project, featured: !project.featured }, false);
  };

  const handleFileUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    slot: 'after' | 'before'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editing) return;
    setUploadError('');
    try {
      const compressed = await compressImageToDataUrl(file);
      setEditing((prev) =>
        prev
          ? {
              ...prev,
              afterImageDataUrl:
                slot === 'after' ? compressed : prev.afterImageDataUrl || '',
              beforeImageDataUrl:
                slot === 'before' ? compressed : prev.beforeImageDataUrl || '',
              hasUploadedAssets: true,
            }
          : null
      );
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to process screenshot.'
      );
    }
  };

  const handleSaveForm = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setUploadError('');
    setSaveMessage('');

    if (!editing.title.trim()) {
      setUploadError('Please enter a project title.');
      return;
    }

    const finalSlug = isNew
      ? slugifyTitle(editing.slug || editing.title) || `project-${Date.now()}`
      : editing.slug;

    if (isNew && projects.some((p) => p.slug === finalSlug)) {
      setUploadError(`A project with slug "${finalSlug}" already exists.`);
      return;
    }

    const updated: ManagedProject = {
      ...editing,
      slug: finalSlug,
      title: editing.title.trim(),
      subtitle: editing.subtitle.trim() || 'Case Study',
      summary: editing.summary.trim() || 'Project overview and key outcomes.',
      deliverables: deliverablesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12),
      tools: toolsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12),
      highlights: highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 12),
      hasUploadedAssets: Boolean(
        editing.afterImageDataUrl || editing.beforeImageDataUrl
      ),
    };

    setSaving(true);
    try {
      await onSaveProject(updated, isNew);
      setSaveMessage(
        isAdmin ? 'Saved locally and synced to cloud.' : 'Saved locally.'
      );
      setEditing(null);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Could not save project.'
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2 rounded-lg bg-[#080a0f] border border-[#1e2636] focus:border-[#5b9bff] text-xs sm:text-sm text-[#edf1f7] placeholder:text-[#68738a] focus:outline-none transition-colors';

  const afterPreview = editing ? resolveAfterImage(editing) : null;
  const beforePreview = editing ? resolveBeforeImage(editing) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Manage Projects"
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />

      <div className="w-full max-w-2xl h-full bg-[#0b0e14] border-l border-[#1e2636] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1e2636] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-display text-lg font-medium text-[#edf1f7]">
              {editing
                ? isNew
                  ? 'Add New Project'
                  : `Edit ${editing.title}`
                : 'Manage Projects'}
            </h2>
            <p className="text-xs text-[#9aa4b8] mt-0.5">
              Reorder case studies, toggle Featured, and upload real screenshots.
            </p>
          </div>
          <button
            type="button"
            onClick={() => (editing ? setEditing(null) : onClose())}
            aria-label={editing ? 'Back to project list' : 'Close project manager'}
            className="w-9 h-9 rounded-lg bg-[#121721] border border-[#1e2636] hover:border-[#394662] flex items-center justify-center text-[#9aa4b8] hover:text-[#edf1f7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cloud Sync Bar */}
        <div className="px-6 py-3 border-b border-[#1e2636] bg-[#080a0f] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#9aa4b8] min-w-0">
            <Cloud className={`w-3.5 h-3.5 shrink-0 ${isAdmin ? 'text-[#5b9bff]' : 'text-[#68738a]'}`} />
            {isAdmin ? (
              <span className="truncate text-[#edf1f7]">
                Cloud sync active ({user?.email})
              </span>
            ) : user ? (
              <span className="truncate">
                Signed in as {user.email}. Owner email ({ADMIN_EMAIL}) required for cloud writes.
              </span>
            ) : (
              <span>Sign in with Google to sync projects to cloud.</span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAdmin && (
              <button
                type="button"
                disabled={cloudSyncBusy}
                onClick={() => void onSeedToCloud()}
                className="px-3 py-1.5 rounded-lg bg-[#10203a] hover:bg-[#162b4d] text-[#5b9bff] text-xs font-medium disabled:opacity-50 whitespace-nowrap"
              >
                {cloudSyncBusy ? 'Syncing...' : 'Push All to Cloud'}
              </button>
            )}
            {user ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signOut()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121721] border border-[#1e2636] text-xs text-[#9aa4b8] hover:text-[#edf1f7] whitespace-nowrap"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void signIn()}
                className="px-3 py-1.5 rounded-lg bg-[#5b9bff] text-[#080a0f] text-xs font-semibold hover:opacity-90 whitespace-nowrap"
              >
                {authBusy ? 'Signing in...' : 'Owner Sign In'}
              </button>
            )}
          </div>
        </div>

        {(authError || saveMessage) && (
          <div className="px-6 pt-3 shrink-0">
            {authError && (
              <p className="text-xs text-[#ec7979] bg-[#2d0606] px-3.5 py-2 rounded-lg">
                {authError}
              </p>
            )}
            {saveMessage && !authError && (
              <p className="text-xs text-[#5b9bff] bg-[#10203a] px-3.5 py-2 rounded-lg">
                {saveMessage}
              </p>
            )}
          </div>
        )}

        {/* Body */}
        {!editing ? (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-3">
              {projects.map((proj, idx) => {
                const thumb = resolveAfterImage(proj);
                return (
                  <div
                    key={proj.slug}
                    className="p-3.5 rounded-xl bg-[#0f131b] border border-[#1e2636] flex items-center gap-3.5"
                  >
                    <div className="w-16 h-12 rounded-lg bg-[#141a25] border border-[#222b3d] overflow-hidden shrink-0 flex items-center justify-center">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-mono-num text-[10px] text-[#68738a]">
                          UI
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#edf1f7] truncate">
                        {proj.title}
                      </div>
                      <div className="text-xs text-[#7d889e] truncate">
                        {proj.category} · {proj.year}
                        {thumb ? ' · Screenshot uploaded' : ' · Coded mockup'}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleToggleFeatured(proj)}
                        title={proj.featured ? 'Featured on Home' : 'Feature on Home'}
                        aria-label={`Toggle featured for ${proj.title}`}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          proj.featured
                            ? 'bg-[#10203a] border-[#5b9bff]/40 text-[#5b9bff]'
                            : 'bg-[#0c1017] border-[#1e2636] text-[#68738a] hover:text-[#edf1f7]'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" fill={proj.featured ? 'currentColor' : 'none'} />
                      </button>

                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => void handleMove(idx, -1)}
                        aria-label={`Move ${proj.title} up`}
                        className="p-1.5 rounded-lg bg-[#0c1017] border border-[#1e2636] text-[#9aa4b8] hover:text-[#edf1f7] disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === projects.length - 1}
                        onClick={() => void handleMove(idx, 1)}
                        aria-label={`Move ${proj.title} down`}
                        className="p-1.5 rounded-lg bg-[#0c1017] border border-[#1e2636] text-[#9aa4b8] hover:text-[#edf1f7] disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => startEdit(proj)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#141a25] border border-[#242e40] hover:border-[#5b9bff] text-xs font-medium text-[#edf1f7]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeleteProject(proj.slug)}
                        aria-label={`Delete ${proj.title}`}
                        className="p-1.5 rounded-lg text-[#68738a] hover:text-[#ec7979] hover:bg-[#2d0606]/50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-4 border-t border-[#1e2636] bg-[#080a0f] flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9aa4b8] hover:text-[#edf1f7]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={startCreate}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5b9bff] text-[#080a0f] text-xs font-semibold hover:opacity-90"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={(e) => void handleSaveForm(e)} className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-6">
              {uploadError && (
                <p className="text-xs text-[#ec7979] bg-[#2d0606] px-3.5 py-2.5 rounded-lg">
                  {uploadError}
                </p>
              )}

              {/* Screenshots Upload Section */}
              <section className="flex flex-col gap-4">
                <h3 className="font-display text-sm font-medium text-[#5b9bff]">
                  Screenshots (Optional)
                </h3>
                <p className="text-xs text-[#7d889e] leading-relaxed">
                  Upload real PNG, JPG, or WebP screenshots. They are automatically compressed for fast loading and cloud sync. Leave empty to keep the coded UI preview.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* After Screenshot */}
                  <div className="p-3.5 rounded-xl bg-[#0f131b] border border-[#1e2636] flex flex-col gap-2.5">
                    <span className="text-xs font-medium text-[#edf1f7]">
                      After / Main Screenshot
                    </span>
                    <div className="aspect-[16/10] w-full rounded-lg bg-[#080a0f] border border-[#1e2636] overflow-hidden flex items-center justify-center">
                      {afterPreview ? (
                        <img
                          src={afterPreview}
                          alt="After screenshot preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[11px] text-[#68738a]">
                          Using coded preview
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#141a25] border border-[#242e40] hover:border-[#5b9bff] text-xs text-[#edf1f7]">
                        <ImagePlus className="w-3.5 h-3.5 text-[#5b9bff]" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => void handleFileUpload(e, 'after')}
                          className="sr-only"
                        />
                      </label>
                      {afterPreview && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              afterImageDataUrl: '',
                              afterImageUrl: '',
                            })
                          }
                          className="px-2.5 py-2 rounded-lg text-xs text-[#9aa4b8] hover:text-[#ec7979] border border-[#1e2636]"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <input
                      type="url"
                      value={editing.afterImageUrl}
                      onChange={(e) =>
                        setEditing({ ...editing, afterImageUrl: e.target.value })
                      }
                      placeholder="Or paste HTTPS image URL"
                      className={inputClass}
                    />
                  </div>

                  {/* Before Screenshot */}
                  <div className="p-3.5 rounded-xl bg-[#0f131b] border border-[#1e2636] flex flex-col gap-2.5">
                    <span className="text-xs font-medium text-[#edf1f7]">
                      Before Screenshot (Slider)
                    </span>
                    <div className="aspect-[16/10] w-full rounded-lg bg-[#080a0f] border border-[#1e2636] overflow-hidden flex items-center justify-center">
                      {beforePreview ? (
                        <img
                          src={beforePreview}
                          alt="Before screenshot preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[11px] text-[#68738a]">
                          Using coded legacy view
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#141a25] border border-[#242e40] hover:border-[#5b9bff] text-xs text-[#edf1f7]">
                        <ImagePlus className="w-3.5 h-3.5 text-[#5b9bff]" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(e) => void handleFileUpload(e, 'before')}
                          className="sr-only"
                        />
                      </label>
                      {beforePreview && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              beforeImageDataUrl: '',
                              beforeImageUrl: '',
                            })
                          }
                          className="px-2.5 py-2 rounded-lg text-xs text-[#9aa4b8] hover:text-[#ec7979] border border-[#1e2636]"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <input
                      type="url"
                      value={editing.beforeImageUrl}
                      onChange={(e) =>
                        setEditing({ ...editing, beforeImageUrl: e.target.value })
                      }
                      placeholder="Or paste HTTPS image URL"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {/* Core Fields */}
              <section className="flex flex-col gap-3 pt-5 border-t border-[#1e2636]">
                <h3 className="font-display text-sm font-medium text-[#5b9bff]">
                  Project Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-[#9aa4b8]">Title</span>
                    <input
                      type="text"
                      value={editing.title}
                      onChange={(e) =>
                        setEditing({ ...editing, title: e.target.value })
                      }
                      placeholder="e.g. FinFlow Dashboard"
                      className={inputClass}
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-[#9aa4b8]">Subtitle</span>
                    <input
                      type="text"
                      value={editing.subtitle}
                      onChange={(e) =>
                        setEditing({ ...editing, subtitle: e.target.value })
                      }
                      placeholder="e.g. SaaS Analytics Platform"
                      className={inputClass}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-[#9aa4b8]">Category</span>
                    <select
                      value={editing.category}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          category: e.target.value as ManagedProject['category'],
                        })
                      }
                      className={inputClass}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c} className="bg-[#0c1017]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-[#9aa4b8]">Year</span>
                    <input
                      type="text"
                      value={editing.year}
                      onChange={(e) =>
                        setEditing({ ...editing, year: e.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                  <label className="flex items-end gap-2 pb-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.featured}
                      onChange={(e) =>
                        setEditing({ ...editing, featured: e.target.checked })
                      }
                      className="accent-[#5b9bff] w-4 h-4"
                    />
                    <span className="text-xs text-[#edf1f7]">Feature on Home</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-[#9aa4b8]">Role</span>
                    <input
                      type="text"
                      value={editing.role}
                      onChange={(e) =>
                        setEditing({ ...editing, role: e.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-[#9aa4b8]">Scope</span>
                    <input
                      type="text"
                      value={editing.scope}
                      onChange={(e) =>
                        setEditing({ ...editing, scope: e.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#9aa4b8]">Summary</span>
                  <textarea
                    rows={3}
                    value={editing.summary}
                    onChange={(e) =>
                      setEditing({ ...editing, summary: e.target.value })
                    }
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#9aa4b8]">Challenge</span>
                  <textarea
                    rows={2}
                    value={editing.challenge}
                    onChange={(e) =>
                      setEditing({ ...editing, challenge: e.target.value })
                    }
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#9aa4b8]">Approach</span>
                  <textarea
                    rows={2}
                    value={editing.approach}
                    onChange={(e) =>
                      setEditing({ ...editing, approach: e.target.value })
                    }
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#9aa4b8]">
                    Tools (comma-separated)
                  </span>
                  <input
                    type="text"
                    value={toolsText}
                    onChange={(e) => setToolsText(e.target.value)}
                    placeholder="Figma, HTML & CSS, JavaScript"
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#9aa4b8]">
                    Deliverables (one per line)
                  </span>
                  <textarea
                    rows={3}
                    value={deliverablesText}
                    onChange={(e) => setDeliverablesText(e.target.value)}
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-[#9aa4b8]">
                    Key Highlights (one per line)
                  </span>
                  <textarea
                    rows={3}
                    value={highlightsText}
                    onChange={(e) => setHighlightsText(e.target.value)}
                    className={`${inputClass} resize-y`}
                  />
                </label>
              </section>
            </div>

            <div className="px-6 py-4 border-t border-[#1e2636] bg-[#080a0f] flex items-center justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl bg-[#121721] border border-[#1e2636] text-xs font-medium text-[#edf1f7]"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl bg-[#5b9bff] text-[#080a0f] text-xs font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {saving ? 'Saving...' : isNew ? 'Create Project' : 'Save Project'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
