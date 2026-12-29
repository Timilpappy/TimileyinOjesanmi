import { FormEvent, useEffect, useState } from 'react';
import { Cloud, LogOut, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  EducationItem,
  ExperienceItem,
} from '../data/portfolioData';
import { ADMIN_EMAIL } from '../lib/firebase';
import { PortfolioCvData, resetCvData } from '../utils/cvStore';

interface CvEditorDrawerProps {
  open: boolean;
  data: PortfolioCvData;
  onClose: () => void;
  onSave: (updated: PortfolioCvData) => Promise<void> | void;
}

export function CvEditorDrawer({
  open,
  data,
  onClose,
  onSave,
}: CvEditorDrawerProps) {
  const { user, isAdmin, authBusy, authError, signIn, signOut } = useAuth();
  const [draft, setDraft] = useState<PortfolioCvData>(data);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (open) {
      setDraft({
        ...data,
        experience: data.experience.map((e) => ({ ...e })),
        education: data.education.map((e) => ({ ...e })),
        socials: { ...data.socials },
      });
    }
  }, [open, data]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const updateExperience = (
    idx: number,
    patch: Partial<ExperienceItem>
  ) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.map((item, i) =>
        i === idx ? { ...item, ...patch } : item
      ),
    }));
  };

  const addExperience = () => {
    setDraft((prev) => ({
      ...prev,
      experience: [
        {
          role: 'New Role Title',
          company: 'Company / Studio',
          location: 'Remote',
          period: '2025 — Present',
          summary: 'Brief summary of your responsibilities and impact.',
        },
        ...prev.experience,
      ],
    }));
  };

  const removeExperience = (idx: number) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== idx),
    }));
  };

  const updateEducation = (idx: number, patch: Partial<EducationItem>) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.map((item, i) =>
        i === idx ? { ...item, ...patch } : item
      ),
    }));
  };

  const addEducation = () => {
    setDraft((prev) => ({
      ...prev,
      education: [
        {
          degree: 'Degree / Certification Title',
          institution: 'Institution Name',
          period: 'Year',
          details: 'Key coursework or area of focus.',
        },
        ...prev.education,
      ],
    }));
  };

  const removeEducation = (idx: number) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaveError('');
    setSaving(true);
    try {
      await onSave(draft);
      onClose();
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'Unable to save CV changes.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    const defaults = resetCvData();
    setDraft(defaults);
    void onSave(defaults);
  };

  const inputClass =
    'w-full px-3 py-2 rounded-lg bg-[#080a0f] border border-[#1e2636] focus:border-[#5b9bff] text-xs sm:text-sm text-[#edf1f7] placeholder:text-[#68738a] focus:outline-none transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Edit CV and Profile"
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl h-full bg-[#0b0e14] border-l border-[#1e2636] flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1e2636] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-display text-lg font-medium text-[#edf1f7]">
              Edit Profile &amp; CV
            </h2>
            <p className="text-xs text-[#9aa4b8] mt-0.5">
              {isAdmin
                ? 'Synced to cloud database across devices.'
                : 'Saves locally; sign in as owner to sync to cloud.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 rounded-lg bg-[#121721] border border-[#1e2636] hover:border-[#394662] flex items-center justify-center text-[#9aa4b8] hover:text-[#edf1f7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cloud Sync Bar */}
        <div className="px-6 py-3 border-b border-[#1e2636] bg-[#080a0f] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#9aa4b8] min-w-0">
            <Cloud className={`w-3.5 h-3.5 shrink-0 ${isAdmin ? 'text-[#5b9bff]' : 'text-[#68738a]'}`} />
            {isAdmin ? (
              <span className="text-[#edf1f7] truncate">Cloud sync active</span>
            ) : user ? (
              <span className="truncate">Owner ({ADMIN_EMAIL}) required for cloud sync</span>
            ) : (
              <span>Optional: sign in to sync edits to cloud</span>
            )}
          </div>
          {user ? (
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signOut()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#121721] border border-[#1e2636] text-xs text-[#9aa4b8] hover:text-[#edf1f7] shrink-0"
            >
              <LogOut className="w-3 h-3" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signIn()}
              className="px-3 py-1.5 rounded-lg bg-[#5b9bff] text-[#080a0f] text-xs font-semibold hover:opacity-90 shrink-0"
            >
              {authBusy ? 'Signing in...' : 'Owner Sign In'}
            </button>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-8">
          {(authError || saveError) && (
            <p className="text-xs text-[#ec7979] bg-[#2d0606] px-3.5 py-2.5 rounded-lg">
              {saveError || authError}
            </p>
          )}

          {/* Core Info */}
          <section className="flex flex-col gap-3.5">
            <h3 className="font-display text-sm font-medium text-[#5b9bff]">
              Core Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">Full Name</span>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">Email</span>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className={inputClass}
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">Roles</span>
                <input
                  type="text"
                  value={draft.roles}
                  onChange={(e) => setDraft({ ...draft, roles: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">Availability Label</span>
                <input
                  type="text"
                  value={draft.availability}
                  onChange={(e) =>
                    setDraft({ ...draft, availability: e.target.value })
                  }
                  className={inputClass}
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-[#9aa4b8]">
                WhatsApp Number (international format, optional)
              </span>
              <input
                type="tel"
                value={draft.whatsapp}
                onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value })}
                placeholder="e.g. +234 800 000 0000"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-[#9aa4b8]">Introduction</span>
              <textarea
                rows={3}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className={`${inputClass} resize-y`}
              />
            </label>
          </section>

          {/* Social Links */}
          <section className="flex flex-col gap-3.5 pt-6 border-t border-[#1e2636]">
            <h3 className="font-display text-sm font-medium text-[#5b9bff]">
              Social Links
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">LinkedIn URL</span>
                <input
                  type="url"
                  value={draft.socials.linkedin}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, linkedin: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">GitHub URL</span>
                <input
                  type="url"
                  value={draft.socials.github}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, github: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">X (Twitter) URL</span>
                <input
                  type="url"
                  value={draft.socials.x}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, x: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] text-[#9aa4b8]">Dribbble URL</span>
                <input
                  type="url"
                  value={draft.socials.dribbble}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, dribbble: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          {/* Experience */}
          <section className="flex flex-col gap-4 pt-6 border-t border-[#1e2636]">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-medium text-[#5b9bff]">
                Experience
              </h3>
              <button
                type="button"
                onClick={addExperience}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#edf1f7] hover:text-[#5b9bff] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Role</span>
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {draft.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#0f131b] border border-[#1e2636] flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] text-[#68738a]">
                      Role {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      aria-label="Remove role"
                      className="text-[#68738a] hover:text-[#ec7979] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExperience(idx, { role: e.target.value })}
                    placeholder="Role Title"
                    className={inputClass}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) =>
                        updateExperience(idx, { company: e.target.value })
                      }
                      placeholder="Company"
                      className={`${inputClass} sm:col-span-2`}
                    />
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) =>
                        updateExperience(idx, { period: e.target.value })
                      }
                      placeholder="2023 — 2025"
                      className={inputClass}
                    />
                  </div>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) =>
                      updateExperience(idx, { location: e.target.value })
                    }
                    placeholder="Location"
                    className={inputClass}
                  />
                  <textarea
                    rows={2}
                    value={exp.summary}
                    onChange={(e) =>
                      updateExperience(idx, { summary: e.target.value })
                    }
                    placeholder="Summary"
                    className={`${inputClass} resize-y`}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="flex flex-col gap-4 pt-6 border-t border-[#1e2636]">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-medium text-[#5b9bff]">
                Education
              </h3>
              <button
                type="button"
                onClick={addEducation}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#edf1f7] hover:text-[#5b9bff] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Entry</span>
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {draft.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#0f131b] border border-[#1e2636] flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] text-[#68738a]">
                      Education {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeEducation(idx)}
                      aria-label="Remove education"
                      className="text-[#68738a] hover:text-[#ec7979] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) =>
                      updateEducation(idx, { degree: e.target.value })
                    }
                    placeholder="Degree / Certification"
                    className={inputClass}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        updateEducation(idx, { institution: e.target.value })
                      }
                      placeholder="Institution"
                      className={`${inputClass} sm:col-span-2`}
                    />
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) =>
                        updateEducation(idx, { period: e.target.value })
                      }
                      placeholder="Year"
                      className={inputClass}
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={edu.details}
                    onChange={(e) =>
                      updateEducation(idx, { details: e.target.value })
                    }
                    placeholder="Details"
                    className={`${inputClass} resize-y`}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 border-t border-[#1e2636] bg-[#080a0f] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9aa4b8] hover:text-[#edf1f7] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#121721] border border-[#1e2636] text-xs font-medium text-[#edf1f7] hover:border-[#394662] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-[#5b9bff] text-[#080a0f] text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
