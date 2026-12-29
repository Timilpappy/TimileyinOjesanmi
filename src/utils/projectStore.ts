import { ProjectItem, PROJECTS } from '../data/portfolioData';

export interface ManagedProject extends ProjectItem {
  sortOrder: number;
  isPublic: boolean;
  afterImageUrl: string;
  beforeImageUrl: string;
  hasUploadedAssets: boolean;
  afterImageDataUrl?: string;
  beforeImageDataUrl?: string;
}

const PROJECTS_STORAGE_KEY = 'ojesanmi_portfolio_projects_v1';

export function getDefaultManagedProjects(): ManagedProject[] {
  return PROJECTS.map((p, idx) => ({
    ...p,
    deliverables: [...p.deliverables],
    tools: [...p.tools],
    highlights: [...p.highlights],
    redesignComparison: p.redesignComparison
      ? {
          ...p.redesignComparison,
          changes: p.redesignComparison.changes.map((c) => ({ ...c })),
        }
      : undefined,
    sortOrder: idx,
    isPublic: true,
    afterImageUrl: '',
    beforeImageUrl: '',
    hasUploadedAssets: false,
    afterImageDataUrl: '',
    beforeImageDataUrl: '',
  }));
}

export function resolveAfterImage(project: ManagedProject): string | null {
  if (project.afterImageDataUrl && project.afterImageDataUrl.startsWith('data:image/')) {
    return project.afterImageDataUrl;
  }
  if (project.afterImageUrl && /^https?:\/\//i.test(project.afterImageUrl)) {
    return project.afterImageUrl;
  }
  return null;
}

export function resolveBeforeImage(project: ManagedProject): string | null {
  if (project.beforeImageDataUrl && project.beforeImageDataUrl.startsWith('data:image/')) {
    return project.beforeImageDataUrl;
  }
  if (project.beforeImageUrl && /^https?:\/\//i.test(project.beforeImageUrl)) {
    return project.beforeImageUrl;
  }
  return null;
}

export function slugifyTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
}

export function loadLocalProjects(): ManagedProject[] {
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return getDefaultManagedProjects();
    const parsed = JSON.parse(raw) as ManagedProject[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return getDefaultManagedProjects();
    }
    return parsed
      .map((item, idx) => ({
        ...item,
        sortOrder: typeof item.sortOrder === 'number' ? item.sortOrder : idx,
        isPublic: item.isPublic !== false,
        afterImageUrl: item.afterImageUrl || '',
        beforeImageUrl: item.beforeImageUrl || '',
        hasUploadedAssets: Boolean(
          item.hasUploadedAssets || item.afterImageDataUrl || item.beforeImageDataUrl
        ),
        afterImageDataUrl: item.afterImageDataUrl || '',
        beforeImageDataUrl: item.beforeImageDataUrl || '',
      }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch {
    return getDefaultManagedProjects();
  }
}

export function saveLocalProjects(items: ManagedProject[]): void {
  try {
    window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage quota may be reached if many screenshots are stored locally
  }
}

export function resetLocalProjects(): ManagedProject[] {
  const defaults = getDefaultManagedProjects();
  try {
    window.localStorage.removeItem(PROJECTS_STORAGE_KEY);
  } catch {
    // Ignore storage clear errors
  }
  return defaults;
}
