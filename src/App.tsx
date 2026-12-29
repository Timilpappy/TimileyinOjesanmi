import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { CommandPalette } from './components/CommandPalette';
import { ContactPage } from './components/ContactPage';
import { HomePage } from './components/HomePage';
import { LetsConnectBanner } from './components/LetsConnectBanner';
import { LicensingPage } from './components/LicensingPage';
import { ProjectDetail } from './components/ProjectDetail';
import { ProjectManagerDrawer } from './components/ProjectManagerDrawer';
import { ProjectsPage } from './components/ProjectsPage';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Sidebar } from './components/Sidebar';
import { StackPage } from './components/StackPage';
import { useAuth } from './context/AuthContext';
import { RoutePage } from './data/portfolioData';
import { loadCvData, PortfolioCvData, saveCvData } from './utils/cvStore';
import { downloadCvDocument } from './utils/downloadCv';
import {
  deleteCloudProject,
  fetchCloudCvData,
  fetchCloudProjects,
  saveCloudCvData,
  seedProjectsToCloud,
  syncAllProjectsOrder,
  upsertCloudProject,
} from './utils/firebaseService';
import {
  loadLocalProjects,
  ManagedProject,
  resetLocalProjects,
  saveLocalProjects,
} from './utils/projectStore';

function parseHash(projects: ManagedProject[]): {
  page: RoutePage;
  slug: string | null;
} {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home') return { page: 'home', slug: null };
  if (hash.startsWith('projects/')) {
    const slug = hash.replace('projects/', '');
    if (projects.some((p) => p.slug === slug)) {
      return { page: 'projects', slug };
    }
    return { page: 'projects', slug: null };
  }
  if (
    hash === 'about' ||
    hash === 'projects' ||
    hash === 'stack' ||
    hash === 'contact' ||
    hash === 'licensing'
  ) {
    return { page: hash, slug: null };
  }
  return { page: 'home', slug: null };
}

export default function App() {
  const { isAdmin } = useAuth();
  const [projects, setProjects] = useState<ManagedProject[]>(() =>
    loadLocalProjects()
  );
  const [cvData, setCvData] = useState<PortfolioCvData>(() => loadCvData());
  const [route, setRoute] = useState<{ page: RoutePage; slug: string | null }>(() =>
    parseHash(loadLocalProjects())
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);
  const [cloudSyncBusy, setCloudSyncBusy] = useState(false);

  // Hydrate public portfolio profile & projects from Firestore once on mount
  useEffect(() => {
    let active = true;
    fetchCloudCvData()
      .then((cloudCv) => {
        if (active && cloudCv) {
          setCvData(cloudCv);
          saveCvData(cloudCv);
        }
      })
      .catch(() => {
        // Silently keep local defaults/cache if profile not yet seeded or offline
      });

    fetchCloudProjects()
      .then((cloudProjects) => {
        if (active && cloudProjects && cloudProjects.length > 0) {
          setProjects(cloudProjects);
          saveLocalProjects(cloudProjects);
          setRoute(parseHash(cloudProjects));
        }
      })
      .catch(() => {
        // Silently keep local defaults/cache if projects not yet seeded or offline
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(projects));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [projects]);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleUpdateCv = async (updated: PortfolioCvData) => {
    setCvData(updated);
    saveCvData(updated);
    if (isAdmin) {
      await saveCloudCvData(updated);
    }
  };

  const handleSaveProject = async (
    project: ManagedProject,
    isNew: boolean
  ) => {
    const next = isNew
      ? [...projects, project]
      : projects.map((p) => (p.slug === project.slug ? project : p));
    const sorted = next.sort((a, b) => a.sortOrder - b.sortOrder);
    setProjects(sorted);
    saveLocalProjects(sorted);
    if (isAdmin) {
      await upsertCloudProject(project, isNew);
    }
  };

  const handleDeleteProject = async (slug: string) => {
    const next = projects
      .filter((p) => p.slug !== slug)
      .map((p, idx) => ({ ...p, sortOrder: idx }));
    setProjects(next);
    saveLocalProjects(next);
    if (route.slug === slug) {
      navigate('projects');
    }
    if (isAdmin) {
      await deleteCloudProject(slug);
    }
  };

  const handleReorderProjects = async (next: ManagedProject[]) => {
    setProjects(next);
    saveLocalProjects(next);
    if (isAdmin) {
      await syncAllProjectsOrder(next);
    }
  };

  const handleResetProjects = () => {
    const defaults = resetLocalProjects();
    setProjects(defaults);
  };

  const handleSeedToCloud = async () => {
    if (!isAdmin) return;
    setCloudSyncBusy(true);
    try {
      await seedProjectsToCloud(projects);
      await saveCloudCvData(cvData);
    } finally {
      setCloudSyncBusy(false);
    }
  };

  const navigate = (page: RoutePage) => {
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ page, slug: null });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProject = (slug: string) => {
    window.location.hash = `#projects/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeProject = route.slug
    ? projects.find((p) => p.slug === route.slug) ?? null
    : null;

  const pageKey = route.slug ? `${route.page}-${route.slug}` : route.page;

  return (
    <div className="min-h-screen w-full bg-[#080a0f] text-[#edf1f7] flex flex-col lg:flex-row">
      <ScrollProgressBar />

      <Sidebar
        cvData={cvData}
        activePage={route.page}
        onNavigate={navigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <main className="flex-1 w-full max-w-[900px] mx-auto px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-16">
          <div key={pageKey} className="animate-page-enter">
            {route.page === 'home' && (
              <HomePage
                cvData={cvData}
                projects={projects}
                onNavigate={navigate}
                onSelectProject={openProject}
              />
            )}

            {route.page === 'about' && (
              <AboutPage
                cvData={cvData}
                projects={projects}
                onUpdateCv={handleUpdateCv}
                onNavigate={navigate}
              />
            )}

            {route.page === 'projects' && !activeProject && (
              <ProjectsPage
                projects={projects}
                onSelectProject={openProject}
                onOpenManager={() => setManagerOpen(true)}
              />
            )}

            {route.page === 'projects' && activeProject && (
              <ProjectDetail
                project={activeProject}
                allProjects={projects}
                onBack={() => navigate('projects')}
                onSelectProject={openProject}
                onContact={() => navigate('contact')}
              />
            )}

            {route.page === 'stack' && <StackPage />}

            {route.page === 'contact' && (
              <ContactPage cvData={cvData} onNavigate={navigate} />
            )}

            {route.page === 'licensing' && <LicensingPage />}
          </div>
        </main>

        {/* Bottom CTA & Footer */}
        <div className="w-full max-w-[900px] mx-auto px-5 sm:px-10 lg:px-14">
          <LetsConnectBanner onClick={() => navigate('contact')} />

          <footer className="py-7 border-t border-[#1e2636] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#68738a]">
            <span>
              © <span className="font-mono-num">2026</span> {cvData.name}. All Rights Reserved.
            </span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="hover:text-[#edf1f7] transition-colors whitespace-nowrap"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => navigate('stack')}
                className="hover:text-[#edf1f7] transition-colors whitespace-nowrap"
              >
                Stack
              </button>
              <button
                type="button"
                onClick={() => navigate('licensing')}
                className="hover:text-[#edf1f7] transition-colors whitespace-nowrap"
              >
                Licensing
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="hover:text-[#5b9bff] transition-colors whitespace-nowrap"
              >
                Contact
              </button>
            </div>
          </footer>
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        cvData={cvData}
        projects={projects}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
        onSelectProject={openProject}
        onDownloadCv={() => downloadCvDocument(cvData, projects)}
        onOpenProjectManager={() => setManagerOpen(true)}
      />

      <ProjectManagerDrawer
        open={managerOpen}
        projects={projects}
        cloudSyncBusy={cloudSyncBusy}
        onClose={() => setManagerOpen(false)}
        onSaveProject={handleSaveProject}
        onDeleteProject={handleDeleteProject}
        onReorderProjects={handleReorderProjects}
        onResetDefaults={handleResetProjects}
        onSeedToCloud={handleSeedToCloud}
      />
    </div>
  );
}
