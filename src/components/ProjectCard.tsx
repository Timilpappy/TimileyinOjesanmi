import { ArrowRight } from 'lucide-react';
import { ManagedProject, resolveAfterImage } from '../utils/projectStore';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: ManagedProject;
  onSelect: (slug: string) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const uploadedImage = resolveAfterImage(project);

  return (
    <button
      type="button"
      onClick={() => onSelect(project.slug)}
      className="group w-full text-left flex flex-col gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] rounded-2xl"
    >
      {/* Framed Showcase Box with Uploaded Screenshot or Coded Product UI Mockup */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#1e2636] to-[#0c1017] border border-[#242e40] group-hover:border-[#3f4d6b] transition-colors flex items-end ${
          uploadedImage ? 'p-0' : 'p-3 sm:p-4 pb-0 sm:pb-0'
        }`}
      >
        {uploadedImage ? (
          <img
            src={uploadedImage}
            alt={`${project.title} — ${project.subtitle}`}
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02] origin-bottom">
            <ProjectPreview slug={project.slug} compact />
          </div>
        )}
      </div>

      {/* Clean Text Metadata Below Card */}
      <div className="flex flex-col gap-1 px-1">
        <span className="text-[11px] font-medium tracking-wide text-[#5b9bff]">
          {project.category}
        </span>

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[17px] font-medium tracking-tight text-[#edf1f7] leading-snug group-hover:text-white transition-colors">
            {project.title} — {project.subtitle}
          </h3>
          <ArrowRight className="w-4 h-4 text-[#68738a] group-hover:text-[#5b9bff] group-hover:translate-x-1 transition-all shrink-0 mt-1" />
        </div>
      </div>
    </button>
  );
}
