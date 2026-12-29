import { useState } from 'react';
import {
  Briefcase,
  Check,
  Compass,
  Download,
  GraduationCap,
  Layers,
  Pencil,
  Printer,
} from 'lucide-react';
import { CAPABILITIES, RoutePage, STACK_TOOLS } from '../data/portfolioData';
import { PortfolioCvData } from '../utils/cvStore';
import { downloadCvDocument } from '../utils/downloadCv';
import { ManagedProject } from '../utils/projectStore';
import { CvEditorDrawer } from './CvEditorDrawer';
import { DottedDividerRow } from './DottedDividerRow';
import { Reveal } from './Reveal';

interface AboutPageProps {
  cvData: PortfolioCvData;
  projects?: ManagedProject[];
  onUpdateCv: (updated: PortfolioCvData) => Promise<void> | void;
  onNavigate: (page: RoutePage) => void;
}

const WORKFLOW_STEPS = [
  {
    title: 'Understand & Frame',
    subtitle: 'Discovery · Research · Clear Goals',
  },
  {
    title: 'Structure & Prototype',
    subtitle: 'User Flows · Figma · Framer Prototyping',
  },
  {
    title: 'Craft Visual Identity',
    subtitle: 'Typography · Brand Systems · Adobe Photoshop',
  },
  {
    title: 'Build & Polish',
    subtitle: 'HTML · CSS · JavaScript · Responsive QA',
  },
];

export function AboutPage({
  cvData,
  projects,
  onUpdateCv,
  onNavigate,
}: AboutPageProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);

  const handleDownloadCv = () => {
    downloadCvDocument(cvData, projects);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="flex flex-col gap-16">
      {/* Intro Header */}
      <header className="flex flex-col gap-6 pt-2">
        <h1 className="font-display text-3xl sm:text-[42px] font-medium tracking-tight text-[#edf1f7]">
          Get to Know Me
        </h1>

        <p className="text-[14px] sm:text-[15px] text-[#9aa4b8] leading-[1.7] max-w-[600px]">
          {cvData.bio}
        </p>

        {/* Download CV, Edit CV & Print Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleDownloadCv}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5b9bff] hover:opacity-90 text-[#080a0f] text-sm font-semibold transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4" />
                <span>CV Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setEditorOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0c1017] border border-[#202839] hover:border-[#5b9bff]/70 text-[#edf1f7] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            <Pencil className="w-3.5 h-3.5 text-[#5b9bff]" />
            <span>Edit CV</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0c1017] border border-[#202839] hover:border-[#394662] text-[#edf1f7] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            <Printer className="w-4 h-4 text-[#9aa4b8]" />
            <span>Print Page</span>
          </button>
        </div>

        <div className="pt-2 flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#9aa4b8] whitespace-nowrap">
            <Compass className="w-3.5 h-3.5 text-[#5b9bff] shrink-0" />
            <span>{cvData.roles}</span>
          </span>
          <div className="hidden sm:block roco-dotted-line flex-1" aria-hidden="true" />
        </div>
      </header>

      {/* Experience Section */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
              Experience
            </h2>
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="text-xs text-[#5b9bff] hover:underline"
            >
              Update entries
            </button>
          </div>

          <div className="flex flex-col gap-7">
            {cvData.experience.map((item, idx) => (
              <div key={`${item.role}-${idx}`} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] flex items-center justify-center shrink-0 mt-0.5">
                  <Briefcase className="w-4 h-4 text-[#5b9bff]" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-base font-medium text-[#edf1f7]">
                      {item.role}
                    </h3>
                    <span className="font-mono-num text-xs text-[#68738a] whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#9aa4b8]">
                    {item.company} · {item.location}
                  </p>
                  <p className="text-sm text-[#8994ab] leading-relaxed mt-1">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="roco-dotted-line w-full" aria-hidden="true" />
        </section>
      </Reveal>

      {/* Education Section */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Education
          </h2>

          <div className="flex flex-col gap-7">
            {cvData.education.map((item, idx) => (
              <div key={`${item.degree}-${idx}`} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] flex items-center justify-center shrink-0 mt-0.5">
                  <GraduationCap className="w-4 h-4 text-[#5b9bff]" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-base font-medium text-[#edf1f7]">
                      {item.degree}
                    </h3>
                    <span className="font-mono-num text-xs text-[#68738a] whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#9aa4b8]">{item.institution}</p>
                  <p className="text-sm text-[#8994ab] leading-relaxed mt-1">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="roco-dotted-line w-full" aria-hidden="true" />
        </section>
      </Reveal>

      {/* Disciplines */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Disciplines
          </h2>

          <div className="flex flex-col gap-6">
            {CAPABILITIES.map((cap) => (
              <div key={cap.index} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] flex items-center justify-center shrink-0 mt-0.5">
                  <Layers className="w-4 h-4 text-[#9aa4b8]" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-base font-medium text-[#edf1f7]">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#9aa4b8]">{cap.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="roco-dotted-line w-full" aria-hidden="true" />
        </section>
      </Reveal>

      {/* Stack Summary */}
      <Reveal>
        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Stack
          </h2>

          <p className="text-[14px] sm:text-[15px] text-[#9aa4b8] leading-[1.7] max-w-[600px]">
            My technical and creative toolkit includes {STACK_TOOLS.map((t) => t.name).join(', ')}. Moving smoothly between visual design and frontend implementation lets me ship digital products that stay faithful to the original vision across devices.
          </p>

          <DottedDividerRow
            buttonLabel="View All Stack"
            onAction={() => onNavigate('stack')}
          />
        </section>
      </Reveal>

      {/* Workflow */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Workflow
          </h2>

          <div className="flex flex-col gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-[#0c1017] border border-[#1e2636] flex items-center justify-center shrink-0 mt-0.5">
                  <Briefcase className="w-4 h-4 text-[#9aa4b8]" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-base font-medium text-[#edf1f7]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9aa4b8]">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <CvEditorDrawer
        open={editorOpen}
        data={cvData}
        onClose={() => setEditorOpen(false)}
        onSave={onUpdateCv}
      />
    </div>
  );
}
