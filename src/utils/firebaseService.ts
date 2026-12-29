import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { PortfolioCvData } from './cvStore';
import { ManagedProject } from './projectStore';

export interface CloudInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  recipientEmail: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAtLabel: string;
  createdAtMs: number;
}

const PROFILE_PATH = 'portfolioProfile/main';
const PROJECTS_COLL = 'projects';
const ASSETS_COLL = 'projectAssets';
const INQUIRIES_COLL = 'inquiries';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WHATSAPP_REGEX = /^[0-9+()\s-]*$/;

function safeUrl(val: string): string {
  const trimmed = (val || '').trim().slice(0, 300);
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

function safeImageUrl(val: string): string {
  const trimmed = (val || '').trim().slice(0, 500);
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

function safeDataUrl(val?: string): string {
  const trimmed = (val || '').trim();
  if (!trimmed) return '';
  if (trimmed.length > 380000) return '';
  return /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(trimmed) ? trimmed : '';
}

function formatTimestamp(ts: unknown): { label: string; ms: number } {
  if (ts instanceof Timestamp) {
    const date = ts.toDate();
    return {
      ms: date.getTime(),
      label: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
  }
  return { ms: Date.now(), label: 'Just now' };
}

/* -------------------- PORTFOLIO PROFILE / CV -------------------- */

export async function fetchCloudCvData(): Promise<PortfolioCvData | null> {
  try {
    const snap = await getDoc(doc(db, 'portfolioProfile', 'main'));
    if (!snap.exists()) return null;
    const d = snap.data() as Record<string, unknown>;
    const socials = (d.socials as Record<string, unknown>) || {};
    const rawName = String(d.name || '').slice(0, 120);
    return {
      name: rawName === 'Ojesanmi Timileyina' ? 'Ojesanmi Timileyin' : rawName,
      roles: String(d.roles || '').slice(0, 200),
      email: String(d.email || '').slice(0, 160),
      whatsapp: String(d.whatsapp || '').slice(0, 32),
      availability: String(d.availability || '').slice(0, 80),
      bio: String(d.bio || '').slice(0, 1200),
      experience: Array.isArray(d.experience)
        ? (d.experience as PortfolioCvData['experience']).slice(0, 20)
        : [],
      education: Array.isArray(d.education)
        ? (d.education as PortfolioCvData['education']).slice(0, 20)
        : [],
      socials: {
        linkedin: String(socials.linkedin || ''),
        github: String(socials.github || ''),
        x: String(socials.x || ''),
        dribbble: String(socials.dribbble || ''),
      },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, PROFILE_PATH);
  }
}

export async function saveCloudCvData(data: PortfolioCvData): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in as the portfolio owner to sync changes.');

  const email = data.email.trim().slice(0, 160);
  if (!EMAIL_REGEX.test(email)) {
    throw new Error('Please enter a valid contact email address.');
  }

  const whatsapp = data.whatsapp.trim().slice(0, 32);
  if (!WHATSAPP_REGEX.test(whatsapp)) {
    throw new Error('WhatsApp number can only include digits, +, spaces, hyphens, and parentheses.');
  }

  const payload = {
    name: data.name.trim().slice(0, 120) || 'Ojesanmi Timileyin',
    roles: data.roles.trim().slice(0, 200) || 'Product Designer',
    email,
    whatsapp,
    availability: data.availability.trim().slice(0, 80) || 'Available for Work',
    bio: data.bio.trim().slice(0, 1200) || 'Digital creative.',
    experience: data.experience.slice(0, 20).map((e) => ({
      role: String(e.role || '').trim().slice(0, 160),
      company: String(e.company || '').trim().slice(0, 160),
      location: String(e.location || '').trim().slice(0, 80),
      period: String(e.period || '').trim().slice(0, 60),
      summary: String(e.summary || '').trim().slice(0, 600),
    })),
    education: data.education.slice(0, 20).map((e) => ({
      degree: String(e.degree || '').trim().slice(0, 160),
      institution: String(e.institution || '').trim().slice(0, 160),
      period: String(e.period || '').trim().slice(0, 60),
      details: String(e.details || '').trim().slice(0, 600),
    })),
    socials: {
      linkedin: safeUrl(data.socials.linkedin),
      github: safeUrl(data.socials.github),
      x: safeUrl(data.socials.x),
      dribbble: safeUrl(data.socials.dribbble),
    },
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };

  try {
    await setDoc(doc(db, 'portfolioProfile', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PROFILE_PATH);
  }
}

/* -------------------- PROJECTS & SCREENSHOT ASSETS -------------------- */

export async function fetchCloudProjects(): Promise<ManagedProject[] | null> {
  try {
    const pq = query(
      collection(db, PROJECTS_COLL),
      where('isPublic', '==', true),
      limit(50)
    );
    const snap = await getDocs(pq);
    if (snap.empty) return null;

    const aq = query(
      collection(db, ASSETS_COLL),
      where('isPublic', '==', true),
      limit(50)
    );
    const assetSnap = await getDocs(aq);
    const assetsMap = new Map<
      string,
      { afterImageDataUrl: string; beforeImageDataUrl: string }
    >();
    assetSnap.forEach((docSnap) => {
      const a = docSnap.data() as Record<string, unknown>;
      assetsMap.set(docSnap.id, {
        afterImageDataUrl: String(a.afterImageDataUrl || ''),
        beforeImageDataUrl: String(a.beforeImageDataUrl || ''),
      });
    });

    const items: ManagedProject[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      const asset = assetsMap.get(docSnap.id);
      items.push({
        slug: String(d.slug || docSnap.id),
        title: String(d.title || 'Untitled Project'),
        subtitle: String(d.subtitle || ''),
        category:
          d.category === 'Frontend' || d.category === 'Branding'
            ? d.category
            : 'Product & UI/UX',
        role: String(d.role || ''),
        scope: String(d.scope || ''),
        year: String(d.year || '2026'),
        summary: String(d.summary || ''),
        challenge: String(d.challenge || ''),
        approach: String(d.approach || ''),
        deliverables: Array.isArray(d.deliverables)
          ? (d.deliverables as string[]).map(String)
          : [],
        tools: Array.isArray(d.tools) ? (d.tools as string[]).map(String) : [],
        highlights: Array.isArray(d.highlights)
          ? (d.highlights as string[]).map(String)
          : [],
        featured: Boolean(d.featured),
        isPublic: d.isPublic !== false,
        sortOrder: typeof d.sortOrder === 'number' ? d.sortOrder : 0,
        afterImageUrl: String(d.afterImageUrl || ''),
        beforeImageUrl: String(d.beforeImageUrl || ''),
        hasUploadedAssets: Boolean(d.hasUploadedAssets),
        afterImageDataUrl: asset?.afterImageDataUrl || '',
        beforeImageDataUrl: asset?.beforeImageDataUrl || '',
        redesignComparison: d.redesignComparison
          ? (d.redesignComparison as ManagedProject['redesignComparison'])
          : undefined,
      });
    });

    return items.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, PROJECTS_COLL);
  }
}

export async function upsertCloudProject(
  project: ManagedProject,
  isNew: boolean
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in as the portfolio owner to save projects.');

  const slug = project.slug.toLowerCase().trim().slice(0, 80);
  const afterDataUrl = safeDataUrl(project.afterImageDataUrl);
  const beforeDataUrl = safeDataUrl(project.beforeImageDataUrl);
  const hasUploadedAssets = Boolean(afterDataUrl || beforeDataUrl);

  const projectPayload: Record<string, unknown> = {
    slug,
    title: project.title.trim().slice(0, 120),
    subtitle: project.subtitle.trim().slice(0, 160),
    category: project.category,
    role: project.role.trim().slice(0, 120) || 'Product Designer',
    scope: project.scope.trim().slice(0, 120) || 'Web Application',
    year: project.year.trim().slice(0, 16) || '2026',
    summary: project.summary.trim().slice(0, 1200),
    challenge: (project.challenge || '').trim().slice(0, 1200),
    approach: (project.approach || '').trim().slice(0, 1200),
    deliverables: project.deliverables
      .map((s) => s.trim().slice(0, 160))
      .filter(Boolean)
      .slice(0, 12),
    tools: project.tools
      .map((s) => s.trim().slice(0, 80))
      .filter(Boolean)
      .slice(0, 12),
    highlights: project.highlights
      .map((s) => s.trim().slice(0, 240))
      .filter(Boolean)
      .slice(0, 12),
    featured: Boolean(project.featured),
    isPublic: true,
    sortOrder: Math.max(0, Math.min(1000, Math.round(project.sortOrder))),
    afterImageUrl: safeImageUrl(project.afterImageUrl),
    beforeImageUrl: safeImageUrl(project.beforeImageUrl),
    hasUploadedAssets,
    updatedAt: serverTimestamp(),
  };

  if (project.redesignComparison) {
    projectPayload.redesignComparison = {
      beforeLabel: project.redesignComparison.beforeLabel.trim().slice(0, 120) || 'Before',
      afterLabel: project.redesignComparison.afterLabel.trim().slice(0, 120) || 'After',
      beforeSummary: project.redesignComparison.beforeSummary.trim().slice(0, 600),
      afterSummary: project.redesignComparison.afterSummary.trim().slice(0, 600),
      changes: project.redesignComparison.changes.slice(0, 10),
    };
  }

  const projectRef = doc(db, PROJECTS_COLL, slug);
  try {
    if (isNew) {
      await setDoc(projectRef, {
        ...projectPayload,
        ownerId: uid,
        createdAt: serverTimestamp(),
      });
    } else {
      const existing = await getDoc(projectRef);
      if (existing.exists()) {
        const updatePayload = { ...projectPayload };
        delete updatePayload.slug;
        await updateDoc(projectRef, updatePayload);
      } else {
        await setDoc(projectRef, {
          ...projectPayload,
          ownerId: uid,
          createdAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `${PROJECTS_COLL}/${slug}`
    );
  }

  // Save or remove separated screenshot asset doc
  const assetRef = doc(db, ASSETS_COLL, slug);
  try {
    if (hasUploadedAssets) {
      const existingAsset = await getDoc(assetRef);
      if (existingAsset.exists()) {
        await updateDoc(assetRef, {
          afterImageDataUrl: afterDataUrl,
          beforeImageDataUrl: beforeDataUrl,
          isPublic: true,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(assetRef, {
          projectId: slug,
          afterImageDataUrl: afterDataUrl,
          beforeImageDataUrl: beforeDataUrl,
          isPublic: true,
          ownerId: uid,
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      await deleteDoc(assetRef);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${ASSETS_COLL}/${slug}`);
  }
}

export async function deleteCloudProject(slug: string): Promise<void> {
  try {
    await deleteDoc(doc(db, PROJECTS_COLL, slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${PROJECTS_COLL}/${slug}`);
  }
  try {
    await deleteDoc(doc(db, ASSETS_COLL, slug));
  } catch {
    // Asset doc may not exist
  }
}

export async function syncAllProjectsOrder(items: ManagedProject[]): Promise<void> {
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    try {
      const ref = doc(db, PROJECTS_COLL, item.slug);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          sortOrder: i,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.UPDATE,
        `${PROJECTS_COLL}/${item.slug}`
      );
    }
  }
}

export async function seedProjectsToCloud(items: ManagedProject[]): Promise<void> {
  for (let i = 0; i < items.length; i++) {
    await upsertCloudProject({ ...items[i], sortOrder: i }, false);
  }
}

/* -------------------- CONTACT INQUIRIES (PII ISOLATED) -------------------- */

export async function submitCloudInquiry(input: {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}): Promise<string> {
  const payload = {
    name: input.name.trim().slice(0, 120),
    email: input.email.trim().slice(0, 160),
    projectType: input.projectType.trim().slice(0, 80),
    budget: input.budget.trim().slice(0, 80),
    timeline: input.timeline.trim().slice(0, 80),
    message: input.message.trim().slice(0, 3000),
    recipientEmail: ADMIN_EMAIL,
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  try {
    const ref = await addDoc(collection(db, INQUIRIES_COLL), payload);
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, INQUIRIES_COLL);
  }
}

export async function fetchCloudInquiries(): Promise<CloudInquiry[]> {
  try {
    const q = query(
      collection(db, INQUIRIES_COLL),
      where('recipientEmail', '==', ADMIN_EMAIL),
      limit(50)
    );
    const snap = await getDocs(q);
    const rows: CloudInquiry[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      const ts = formatTimestamp(d.createdAt);
      rows.push({
        id: docSnap.id,
        name: String(d.name || ''),
        email: String(d.email || ''),
        projectType: String(d.projectType || ''),
        budget: String(d.budget || ''),
        timeline: String(d.timeline || ''),
        message: String(d.message || ''),
        recipientEmail: String(d.recipientEmail || ADMIN_EMAIL),
        status:
          d.status === 'reviewed' || d.status === 'archived' ? d.status : 'new',
        createdAtLabel: ts.label,
        createdAtMs: ts.ms,
      });
    });
    return rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQUIRIES_COLL);
  }
}

export async function updateCloudInquiryStatus(
  inquiryId: string,
  status: 'new' | 'reviewed' | 'archived'
): Promise<void> {
  try {
    await updateDoc(doc(db, INQUIRIES_COLL, inquiryId), { status });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `${INQUIRIES_COLL}/${inquiryId}`
    );
  }
}

export async function deleteCloudInquiry(inquiryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, INQUIRIES_COLL, inquiryId));
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `${INQUIRIES_COLL}/${inquiryId}`
    );
  }
}
