import { FormEvent, useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  Cloud,
  Copy,
  Layers,
  LogOut,
  Mail,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PROFILE, RoutePage } from '../data/portfolioData';
import { buildWhatsappUrl, PortfolioCvData } from '../utils/cvStore';
import {
  CloudInquiry,
  deleteCloudInquiry,
  fetchCloudInquiries,
  submitCloudInquiry,
  updateCloudInquiryStatus,
} from '../utils/firebaseService';

interface ContactPageProps {
  cvData?: PortfolioCvData;
  onNavigate?: (page: RoutePage) => void;
}

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  sentAt: string;
  synced?: boolean;
}

const STORAGE_KEY = 'ojesanmi_portfolio_inquiries';

const PROJECT_TYPES = [
  'Product / UI/UX Design',
  'Frontend Development',
  'Graphic Design & Branding',
  'Full Design & Build',
  'Redesign & Audit',
];

const BUDGET_RANGES = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500+',
  'To be discussed',
];

const TIMELINES = [
  'ASAP (1–2 weeks)',
  'Standard (3–6 weeks)',
  'Extended (2–3 months)',
  'Flexible',
];

export function ContactPage({ cvData, onNavigate }: ContactPageProps) {
  const { user, authReady, isAdmin, authBusy, signIn, signOut } = useAuth();
  const activeEmail = cvData?.email || PROFILE.email;
  const activeWhatsapp = cvData?.whatsapp || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);
  const [cloudInquiries, setCloudInquiries] = useState<CloudInquiry[]>([]);
  const [loadingInbox, setLoadingInbox] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry[];
        if (Array.isArray(parsed)) setSavedInquiries(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (!authReady || !isAdmin) {
      setCloudInquiries([]);
      return;
    }
    let active = true;
    setLoadingInbox(true);
    fetchCloudInquiries()
      .then((rows) => {
        if (active) setCloudInquiries(rows);
      })
      .catch(() => {
        // Error already logged by handleFirestoreError
      })
      .finally(() => {
        if (active) setLoadingInbox(false);
      });
    return () => {
      active = false;
    };
  }, [authReady, isAdmin]);

  const persistInquiries = (items: SavedInquiry[]) => {
    setSavedInquiries(items);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(activeEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const prefilledWhatsappText = [
    `Hi ${cvData?.name?.split(' ')[0] || 'Ojesanmi'}, I'd like to discuss a ${projectType} project.`,
    `Budget: ${budget}`,
    `Timeline: ${timeline}`,
    message.trim() ? `\n${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsappUrl(activeWhatsapp, prefilledWhatsappText);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmittedMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and project message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    let synced = false;
    let docId = String(Date.now());
    try {
      docId = await submitCloudInquiry({
        name,
        email,
        projectType,
        budget,
        timeline,
        message,
      });
      synced = true;
    } catch {
      // Fall back gracefully to local save so the visitor never loses their draft
    }

    const entry: SavedInquiry = {
      id: docId,
      name: name.trim(),
      email: email.trim(),
      projectType,
      budget,
      timeline,
      message: message.trim(),
      sentAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      synced,
    };

    persistInquiries([entry, ...savedInquiries].slice(0, 5));
    if (isAdmin && synced) {
      try {
        const latest = await fetchCloudInquiries();
        setCloudInquiries(latest);
      } catch {
        // Ignore refresh error
      }
    }

    setName('');
    setEmail('');
    setMessage('');
    setProjectType(PROJECT_TYPES[0]);
    setBudget(BUDGET_RANGES[1]);
    setTimeline(TIMELINES[1]);
    setSubmittedMsg(
      synced
        ? 'Your project brief has been sent securely to the inbox and saved below.'
        : 'Saved locally below. You can also send it via email or WhatsApp.'
    );
    setSubmitting(false);
  };

  const handleRemoveInquiry = (id: string) => {
    persistInquiries(savedInquiries.filter((item) => item.id !== id));
  };

  const handleToggleStatus = async (inq: CloudInquiry) => {
    const nextStatus = inq.status === 'new' ? 'reviewed' : 'new';
    await updateCloudInquiryStatus(inq.id, nextStatus);
    setCloudInquiries((prev) =>
      prev.map((row) =>
        row.id === inq.id ? { ...row, status: nextStatus } : row
      )
    );
  };

  const handleDeleteCloudInquiry = async (id: string) => {
    await deleteCloudInquiry(id);
    setCloudInquiries((prev) => prev.filter((row) => row.id !== id));
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-[#0c1017] border border-[#1e2636] focus:border-[#5b9bff] text-sm text-[#edf1f7] placeholder:text-[#68738a] focus:outline-none transition-colors';

  return (
    <div className="flex flex-col gap-12">
      <header className="pt-2 flex flex-col gap-3">
        <h1 className="font-display text-3xl sm:text-[42px] font-medium tracking-tight text-[#edf1f7]">
          Let’s Connect!
        </h1>
        <p className="text-sm sm:text-[15px] text-[#9aa4b8] max-w-xl leading-relaxed">
          Share your project scope, estimated budget, and preferred timeline—or start a quick chat via email or WhatsApp.
        </p>
      </header>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.85fr] gap-12 items-start">
        {/* Left: Structured Brief Form */}
        <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-5" noValidate>
          <h2 className="font-display text-lg font-medium text-[#edf1f7]">
            Message Me
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#9aa4b8]">Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#9aa4b8]">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#9aa4b8]">Project Type</span>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className={inputClass}
              >
                {PROJECT_TYPES.map((item) => (
                  <option key={item} value={item} className="bg-[#0c1017] text-[#edf1f7]">
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#9aa4b8]">Budget Range</span>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={inputClass}
              >
                {BUDGET_RANGES.map((item) => (
                  <option key={item} value={item} className="bg-[#0c1017] text-[#edf1f7]">
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#9aa4b8]">Timeline</span>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className={inputClass}
              >
                {TIMELINES.map((item) => (
                  <option key={item} value={item} className="bg-[#0c1017] text-[#edf1f7]">
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#9aa4b8]">Project Details</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              placeholder="Write a message about your goals, scope, or links..."
              className={`${inputClass} resize-y`}
            />
          </label>

          {error && (
            <p className="text-xs text-[#ec7979] bg-[#2d0606] px-4 py-2.5 rounded-xl" role="alert">
              {error}
            </p>
          )}

          {submittedMsg && (
            <p className="text-xs text-[#5b9bff] bg-[#10203a] px-4 py-2.5 rounded-xl" role="status">
              {submittedMsg}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-3.5 rounded-xl bg-[#5b9bff] hover:opacity-90 text-[#080a0f] text-sm font-semibold transition-opacity disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
            >
              {submitting ? 'Sending...' : 'Send Project Brief'}
            </button>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0c1017] border border-[#242e40] hover:border-[#5b9bff] text-sm font-medium text-[#edf1f7] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#5b9bff]" />
                <span>WhatsApp Chat</span>
              </a>
            )}
          </div>
        </form>

        {/* Right: Direct Contact & Quick Links */}
        <aside className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-medium text-[#edf1f7]">
              Direct Channels
            </h2>

            <div className="flex flex-col gap-3.5 text-sm text-[#9aa4b8]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-3 hover:text-[#5b9bff] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] rounded-md"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#5b9bff] shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-[#68738a] shrink-0" />
                )}
                <span className={copied ? 'text-[#5b9bff]' : 'break-all'}>
                  {copied ? 'Copied to clipboard' : activeEmail}
                </span>
              </button>

              <a
                href={`mailto:${activeEmail}`}
                className="flex items-center gap-3 hover:text-[#edf1f7] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#68738a] shrink-0" />
                <span>Send Direct Email</span>
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#5b9bff] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#5b9bff] shrink-0" />
                  <span>Quick Chat on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate?.('about')}
                  className="flex items-center gap-3 text-left text-[#68738a] hover:text-[#9aa4b8] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Add WhatsApp number in Edit CV</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-medium text-[#edf1f7]">
              Explore Portfolio
            </h2>

            <div className="flex flex-col gap-3 text-sm text-[#9aa4b8]">
              <button
                type="button"
                onClick={() => onNavigate?.('projects')}
                className="flex items-center gap-3 hover:text-[#edf1f7] transition-colors text-left"
              >
                <Briefcase className="w-4 h-4 text-[#68738a] shrink-0" />
                <span>View All Projects</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate?.('stack')}
                className="flex items-center gap-3 hover:text-[#edf1f7] transition-colors text-left"
              >
                <Layers className="w-4 h-4 text-[#68738a] shrink-0" />
                <span>View Tech Toolbox</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Owner Cloud Inbox (Private — Visible Only to Verified Admin) */}
      <section className="flex flex-col gap-4 pt-8 border-t border-[#1e2636]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Cloud className={`w-4 h-4 ${isAdmin ? 'text-[#5b9bff]' : 'text-[#68738a]'}`} />
            <h2 className="font-display text-lg font-medium text-[#edf1f7]">
              Owner Inquiry Inbox
            </h2>
          </div>

          {user ? (
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signOut()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c1017] border border-[#1e2636] text-xs text-[#9aa4b8] hover:text-[#edf1f7]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signIn()}
              className="px-3.5 py-1.5 rounded-lg bg-[#0c1017] border border-[#1e2636] hover:border-[#5b9bff] text-xs font-medium text-[#edf1f7]"
            >
              {authBusy ? 'Signing in...' : 'Owner Sign In'}
            </button>
          )}
        </div>

        {!isAdmin ? (
          <p className="text-xs text-[#68738a]">
            Submitted client briefs are stored privately. Sign in with the owner Google account to review incoming inquiries.
          </p>
        ) : loadingInbox ? (
          <p className="text-xs text-[#9aa4b8]">Loading cloud inquiries...</p>
        ) : cloudInquiries.length === 0 ? (
          <p className="text-xs text-[#68738a]">No cloud inquiries received yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {cloudInquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-5 rounded-2xl bg-[#0c1017] border border-[#1e2636] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9aa4b8]">
                    <span className="font-medium text-[#edf1f7]">{inq.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{inq.email}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5b9bff]">{inq.projectType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{inq.budget}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{inq.createdAtLabel}</span>
                  </div>
                  <p className="text-sm text-[#b2bdd0] leading-relaxed">
                    {inq.message}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleToggleStatus(inq)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                      inq.status === 'reviewed'
                        ? 'bg-[#10203a] border-[#5b9bff]/40 text-[#5b9bff]'
                        : 'bg-[#141a25] border-[#222b3d] text-[#edf1f7] hover:border-[#5b9bff]/60'
                    }`}
                  >
                    {inq.status === 'reviewed' ? 'Reviewed' : 'Mark Reviewed'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteCloudInquiry(inq.id)}
                    aria-label="Delete inquiry"
                    className="p-2 rounded-lg text-[#68738a] hover:text-[#ec7979] hover:bg-[#2d0606]/50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Locally Saved Copy of Briefs Submitted on This Browser */}
      {savedInquiries.length > 0 && (
        <section className="flex flex-col gap-4 pt-8 border-t border-[#1e2636]">
          <h2 className="font-display text-lg font-medium text-[#edf1f7]">
            Your Recent Sent Briefs
          </h2>
          <div className="flex flex-col gap-3">
            {savedInquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-5 rounded-2xl bg-[#0c1017] border border-[#1e2636] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9aa4b8]">
                    <span className="font-medium text-[#edf1f7]">{inq.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5b9bff]">{inq.projectType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{inq.budget}</span>
                    <span aria-hidden="true">·</span>
                    <span>{inq.timeline}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{inq.sentAt}</span>
                  </div>
                  <p className="text-sm text-[#9aa4b8] leading-relaxed">
                    {inq.message}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`mailto:${activeEmail}?subject=${encodeURIComponent(
                      `${inq.projectType || 'Project Inquiry'} — ${inq.name}`
                    )}&body=${encodeURIComponent(
                      `Project Type: ${inq.projectType || 'N/A'}\nBudget: ${inq.budget || 'N/A'}\nTimeline: ${inq.timeline || 'N/A'}\n\n${inq.message}\n\nFrom: ${inq.name} (${inq.email})`
                    )}`}
                    className="px-3 py-1.5 rounded-lg bg-[#141a25] border border-[#222b3d] hover:border-[#5b9bff]/60 text-xs font-medium text-[#edf1f7] whitespace-nowrap transition-colors"
                  >
                    Email Copy
                  </a>
                  <button
                    type="button"
                    onClick={() => handleRemoveInquiry(inq.id)}
                    aria-label="Remove saved brief"
                    className="p-2 rounded-lg text-[#68738a] hover:text-[#ec7979] hover:bg-[#2d0606]/50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
