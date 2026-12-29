import { Compass } from 'lucide-react';
import {
  CAPABILITIES,
  RoutePage,
  STACK_TOOLS,
} from '../data/portfolioData';
import { PortfolioCvData } from '../utils/cvStore';
import { ManagedProject } from '../utils/projectStore';
import { DottedDividerRow } from './DottedDividerRow';
import { FaqSection } from './FaqSection';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { TestimonialsCarousel } from './TestimonialsCarousel';

interface HomePageProps {
  cvData: PortfolioCvData;
  projects: ManagedProject[];
  onNavigate: (page: RoutePage) => void;
  onSelectProject: (slug: string) => void;
}

export function HomePage({
  cvData,
  projects,
  onNavigate,
  onSelectProject,
}: HomePageProps) {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);
  const homeDisciplines = CAPABILITIES.slice(0, 3);
  const previewStack = STACK_TOOLS.slice(0, 3);

  const quickStats = [
    { value: String(projects.length), label: 'Published Projects' },
    { value: String(CAPABILITIES.length), label: 'Core Disciplines' },
    { value: String(STACK_TOOLS.length), label: 'Tools & Technologies' },
    { value: 'End-to-End', label: 'Design to Frontend' },
  ];

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      {/* 1. Hero Section */}
      <section className="flex flex-col gap-6 pt-2">
        <h1 className="font-display text-3xl sm:text-[42px] lg:text-[46px] font-medium tracking-tight leading-[1.12] text-[#edf1f7] max-w-2xl">
          Hello Everyone! I’m {cvData.name}.
        </h1>

        <p className="text-[14px] sm:text-[15px] text-[#9aa4b8] leading-[1.65] max-w-[560px]">
          {cvData.bio}
        </p>

        <div className="pt-2">
          <DottedDividerRow
            leftContent={
              <span className="inline-flex items-center gap-2 text-[#9aa4b8]">
                <Compass className="w-3.5 h-3.5 text-[#5b9bff] shrink-0" />
                <span>Product · UI/UX · Frontend · Graphic Design</span>
              </span>
            }
            buttonLabel="More about Me"
            onAction={() => onNavigate('about')}
          />
        </div>

        {/* Clean Full-Width Quick Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 mt-2 border-t border-[#1e2636]">
          {quickStats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display font-mono-num text-xl sm:text-2xl font-semibold tracking-tight text-[#edf1f7]">
                {stat.value}
              </span>
              <span className="text-xs text-[#7d889e]">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Featured Projects (Up to 4 Projects in 2×2 Grid) */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Recent Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-10">
            {displayProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>

          <DottedDividerRow
            buttonLabel="View All Projects"
            onAction={() => onNavigate('projects')}
          />
        </section>
      </Reveal>

      {/* 3. Core Disciplines (3-Column Row) */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Core Disciplines
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {homeDisciplines.map((cap) => (
              <div
                key={cap.index}
                className="flex flex-col justify-between gap-6 p-6 rounded-2xl bg-[#0c1017] border border-[#1e2636]"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-mono-num text-xs text-[#5b9bff]">
                    {cap.index}
                  </span>
                  <p className="text-[14px] text-[#b2bdd0] leading-[1.6]">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1e2636] flex flex-col gap-0.5">
                  <h3 className="font-display text-sm font-medium text-[#edf1f7]">
                    {cap.title}
                  </h3>
                  <span className="text-xs text-[#68738a]">{cap.focus}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="roco-dotted-line w-full" aria-hidden="true" />
        </section>
      </Reveal>

      {/* 4. Client Testimonials Carousel */}
      <Reveal>
        <div className="flex flex-col gap-8">
          <TestimonialsCarousel />
          <div className="roco-dotted-line w-full" aria-hidden="true" />
        </div>
      </Reveal>

      {/* 5. Client FAQ Accordion */}
      <Reveal>
        <div className="flex flex-col gap-8">
          <FaqSection />
          <div className="roco-dotted-line w-full" aria-hidden="true" />
        </div>
      </Reveal>

      {/* 6. Stack Preview */}
      <Reveal>
        <section className="flex flex-col gap-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]">
            Stack
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {previewStack.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate('stack')}
                className="group text-left flex items-center gap-4 p-5 rounded-2xl bg-[#0c1017] border border-[#1e2636] hover:border-[#323e57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#141a25] border border-[#222b3d] flex items-center justify-center font-mono-num text-xs font-semibold text-[#edf1f7] group-hover:text-[#5b9bff] transition-colors shrink-0">
                  {tool.monogram}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-medium text-[#edf1f7] truncate">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-[#7d889e] truncate mt-0.5">
                    {tool.category}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <DottedDividerRow
            buttonLabel="View All Stack"
            onAction={() => onNavigate('stack')}
          />
        </section>
      </Reveal>
    </div>
  );
}
