import { useState } from 'react';
import { FolderCog } from 'lucide-react';
import { ProjectCategory } from '../data/portfolioData';
import { ManagedProject } from '../utils/projectStore';
import { ProjectCard } from './ProjectCard';

interface ProjectsPageProps {
  projects: ManagedProject[];
  onSelectProject: (slug: string) => void;
  onOpenManager: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Product & UI/UX',
  'Frontend',
  'Branding',
];

export function ProjectsPage({
  projects,
  onSelectProject,
  onOpenManager,
}: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl sm:text-[42px] font-medium tracking-tight text-[#edf1f7]">
            My Remarkable Projects
          </h1>
          <button
            type="button"
            onClick={onOpenManager}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c1017] border border-[#202839] hover:border-[#5b9bff]/70 text-xs font-medium text-[#edf1f7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff]"
          >
            <FolderCog className="w-3.5 h-3.5 text-[#5b9bff]" />
            <span>Manage Projects</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#10151e] border border-[#1e2636]"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] ${
                    isActive
                      ? 'bg-[#1e2636] text-[#edf1f7]'
                      : 'text-[#8994ab] hover:text-[#edf1f7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#68738a] font-mono-num">
            {filtered.length} of {projects.length} projects
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-10">
        {filtered.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </div>
  );
}
