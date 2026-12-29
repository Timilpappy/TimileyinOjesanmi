import {
  DEFAULT_SOCIALS,
  EDUCATION,
  EducationItem,
  EXPERIENCE,
  ExperienceItem,
  PROFILE,
  SocialLinks,
} from '../data/portfolioData';

export interface PortfolioCvData {
  name: string;
  roles: string;
  email: string;
  whatsapp: string;
  availability: string;
  bio: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  socials: SocialLinks;
}

const CV_STORAGE_KEY = 'ojesanmi_portfolio_cv_v1';

export function getDefaultCvData(): PortfolioCvData {
  return {
    name: PROFILE.name,
    roles: PROFILE.roles,
    email: PROFILE.email,
    whatsapp: '',
    availability: PROFILE.availability,
    bio: PROFILE.bio,
    experience: EXPERIENCE.map((item) => ({ ...item })),
    education: EDUCATION.map((item) => ({ ...item })),
    socials: { ...DEFAULT_SOCIALS },
  };
}

export function normalizeWhatsappDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function buildWhatsappUrl(phone: string, text?: string): string | null {
  const digits = normalizeWhatsappDigits(phone);
  if (digits.length < 7) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function loadCvData(): PortfolioCvData {
  try {
    const raw = window.localStorage.getItem(CV_STORAGE_KEY);
    if (!raw) return getDefaultCvData();
    const parsed = JSON.parse(raw) as Partial<PortfolioCvData>;
    const defaults = getDefaultCvData();
    const rawName = parsed.name?.trim();
    const normalizedName =
      !rawName || rawName === 'Ojesanmi Timileyina'
        ? defaults.name
        : rawName;
    return {
      name: normalizedName,
      roles: parsed.roles?.trim() || defaults.roles,
      email: parsed.email?.trim() || defaults.email,
      whatsapp: typeof parsed.whatsapp === 'string' ? parsed.whatsapp.trim() : defaults.whatsapp,
      availability: parsed.availability?.trim() || defaults.availability,
      bio: parsed.bio?.trim() || defaults.bio,
      experience:
        Array.isArray(parsed.experience) && parsed.experience.length > 0
          ? parsed.experience
          : defaults.experience,
      education:
        Array.isArray(parsed.education) && parsed.education.length > 0
          ? parsed.education
          : defaults.education,
      socials: {
        linkedin: parsed.socials?.linkedin ?? defaults.socials.linkedin,
        github: parsed.socials?.github ?? defaults.socials.github,
        x: parsed.socials?.x ?? defaults.socials.x,
        dribbble: parsed.socials?.dribbble ?? defaults.socials.dribbble,
      },
    };
  } catch {
    return getDefaultCvData();
  }
}

export function saveCvData(data: PortfolioCvData): void {
  try {
    window.localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage write errors
  }
}

export function resetCvData(): PortfolioCvData {
  const defaults = getDefaultCvData();
  try {
    window.localStorage.removeItem(CV_STORAGE_KEY);
  } catch {
    // Ignore storage clear errors
  }
  return defaults;
}
