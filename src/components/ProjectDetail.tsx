import { useEffect } from 'react';
import { ArrowLeft, Briefcase, Clock, Palette } from 'lucide-react';
import {
  ManagedProject,
  resolveAfterImage,
  resolveBeforeImage,
} from '../utils/projectStore';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { DottedDividerRow } from './DottedDividerRow';
import { ProjectCard } from './ProjectCard';
import { ProjectPreview } from './ProjectPreview';

interface ProjectDetailProps {
  project: ManagedProject;
  allProjects: ManagedProject[];
  onBack: () => void;
  onSelectProject: (slug: string) => void;
  onContact: () => void;
}

export function ProjectDetail({
  project,
  allProjects,
  onBack,
  onSelectProject,
  onContact,
}: ProjectDetailProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const otherProjects = allProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);
  const afterImage = resolveAfterImage(project);
  const beforeImage = resolveBeforeImage(project);

  return (
    <article className="flex flex-col gap-12">
      {/* Top Action Bar matching Roco video */}
      <div className="flex items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#9aa4b8] hover:text-[#edf1f7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] rounded-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </button>

        <div className="roco-dotted-line flex-1 min-w-[20px]" aria-hidden="true" />

        <button
          type="button"
          onClick={onContact}
          className="px-4 py-2 rounded-xl bg-[#5b9bff] text-[#080a0f] text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
        >
          Start a Project
        </button>
      </div>

      {/* Case Study Title */}
      <header className="flex flex-col gap-6">
        <h1 className="font-display text-3xl sm:text-[42px] font-medium tracking-tight leading-[1.12] text-[#edf1f7]">
          {project.title} — {project.subtitle}
        </h1>

        {/* Dotted Metadata Row matching Roco video */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#9aa4b8]">
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <Briefcase className="w-3.5 h-3.5 text-[#5b9bff]" />
            <span>{project.role}</span>
          </span>
          <span className="hidden sm:block roco-dotted-line flex-1 min-w-[24px]" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono-num">
            <Clock className="w-3.5 h-3.5 text-[#5b9bff]" />
            <span>{project.year}</span>
          </span>
          <span className="hidden sm:block roco-dotted-line flex-1 min-w-[24px]" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <Palette className="w-3.5 h-3.5 text-[#5b9bff]" />
            <span>{project.category}</span>
          </span>
        </div>
      </header>

      {/* Hero Showcase: Interactive Before/After Slider for Redesigns, Standard Preview Otherwise */}
      {project.redesignComparison ? (
        <BeforeAfterSlider
          key={project.slug}
          slug={project.slug}
          title={`${project.title} — ${project.subtitle}`}
          afterImage={afterImage}
          beforeImage={beforeImage}
          beforeLabel={project.redesignComparison.beforeLabel}
          afterLabel={project.redesignComparison.afterLabel}
          beforeSummary={project.redesignComparison.beforeSummary}
          afterSummary={project.redesignComparison.afterSummary}
          changes={project.redesignComparison.changes}
        />
      ) : (
        <div
          className={`aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#1e2636] to-[#0c1017] border border-[#242e40] flex items-end ${
            afterImage ? 'p-0' : 'p-4 sm:p-6 pb-0 sm:pb-0'
          }`}
        >
          {afterImage ? (
            <img
              src={afterImage}
              alt={`${project.title} — ${project.subtitle}`}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full">
              <ProjectPreview slug={project.slug} compact={false} />
            </div>
          )}
        </div>
      )}

      {/* Narrative Prose Stack matching Roco video */}
      <div className="flex flex-col gap-10 max-w-3xl">
        <p className="text-[15px] text-[#b2bdd0] leading-[1.7]">{project.summary}</p>

        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-medium text-[#edf1f7]">
            The Challenge
          </h2>
          <p className="text-[15px] text-[#9aa4b8] leading-[1.7]">
            {project.challenge}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-medium text-[#edf1f7]">
            Approach
          </h2>
          <p className="text-[15px] text-[#9aa4b8] leading-[1.7]">
            {project.approach}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-medium text-[#edf1f7]">
            Deliverables
          </h2>
          <p className="text-[15px] text-[#9aa4b8] leading-[1.7]">
            {project.deliverables.join(' · ')}
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-medium text-[#edf1f7]">
            Key Highlights
          </h2>
          <ul className="flex flex-col gap-2 text-[15px] text-[#9aa4b8] leading-[1.65]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-[#5b9bff] shrink-0" aria-hidden="true">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-display text-xl font-medium text-[#edf1f7]">
            Tools Used
          </h2>
          <p className="text-[15px] text-[#9aa4b8]">
            {project.tools.join(' · ')}
          </p>
        </section>
      </div>

      {/* Bottom Back Row */}
      <DottedDividerRow
        leftContent={
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#9aa4b8] hover:text-[#edf1f7] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </button>
        }
        buttonLabel="Get in Touch"
        buttonVariant="mint"
        onAction={onContact}
      />

      {/* Other Projects Section matching Roco video */}
      <section className="flex flex-col gap-8 pt-6">
        <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
          Other Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {otherProjects.map((item) => (
            <ProjectCard
              key={item.slug}
              project={item}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        <DottedDividerRow buttonLabel="View All Projects" onAction={onBack} />
      </section>
    </article>
  );
}
