import {
  ADDITIONAL_COMPETENCIES,
  CERTIFICATIONS,
  EXPERIENCES,
  PROJECTS,
  SITE_IDENTITY,
  SKILL_CATEGORIES,
  WEB_PROJECTS,
} from "./portfolioData";

export interface NormalizedProfile {
  identitas: {
    nama: string;
    headline: string;
    lokasi: string;
    diperbarui: string;
    linkedinUrl?: string;
    portofolioUrl?: string;
  };
  kontak: {
    email: string;
    telepon?: string;
    lokasi: string;
    linkedinUrl?: string;
    portofolioUrl?: string;
  };
  ringkasan: string;
  pengalaman: Array<{
    judul: string;
    instansi: string;
    departemen: string;
    jenis: string;
    periode: string;
    durasi: string;
    lokasi: string;
    poin: string[];
  }>;
  proyek: Array<{
    nama: string;
    jenis: string;
    periode: string;
    status: string;
    stack: string[];
    ringkasan: string;
    poin: string[];
  }>;
  websiteProjects: Array<{
    nama: string;
    periode: string;
    status: string;
    stack: string[];
    ringkasan: string;
    url?: string;
  }>;
  keahlian: {
    kategori: Array<{
      judul: string;
      items: string[];
    }>;
    tambahan: string[];
  };
  pendidikan: Array<{
    institusi: string;
    gelar: string;
    status: string;
    lokasi: string;
  }>;
  sertifikat: Array<{
    nama: string;
    penerbit: string;
    tahun: string;
    kategori: string;
    predikat?: string;
    nomorSertifikat?: string;
    periode?: string;
  }>;
}

export function sanitizeHttpsUrl(raw?: string): string | undefined {
  if (!raw || raw === "#") return undefined;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

function truncateBullet(text: string, maxLen = 140): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function stripEmoji(text: string): string {
  return text.replace(/[\u{1F300}-\u{1FAFF}]/gu, "").replace(/\s+/g, " ").trim();
}

export function buildProfile(): NormalizedProfile {
  const linkedinUrl = sanitizeHttpsUrl(SITE_IDENTITY.linkedinUrl);
  const portofolioUrl = sanitizeHttpsUrl(SITE_IDENTITY.portfolioUrl);

  const pengalaman = EXPERIENCES.map((exp) => {
    const jenisMap = {
      internship: "Internship",
      social: "Social Project",
      organization: "Organization",
    } as const;

    const rawPoints = exp.achievements?.length ? exp.achievements : exp.description;
    const poin = rawPoints.slice(0, 3).map((item) => truncateBullet(item));

    return {
      judul: exp.program ? `${exp.role} — ${exp.program}` : exp.role,
      instansi: exp.organization,
      departemen: exp.department,
      jenis: jenisMap[exp.type],
      periode: exp.period,
      durasi: exp.duration,
      lokasi: exp.location,
      poin,
    };
  });

  const proyek = PROJECTS.map((proj) => {
    const descText = Array.isArray(proj.description)
      ? proj.description[0] ?? ""
      : proj.description;
    const status =
      proj.duration.toLowerCase().includes("progress") ? "On-Progress" : "Selesai";
    const poin = (proj.achievements?.length ? proj.achievements : proj.highlights)
      .slice(0, 2)
      .map((item) => truncateBullet(item, 130));

    return {
      nama: proj.name,
      jenis: proj.type,
      periode: proj.year,
      status,
      stack: proj.tools,
      ringkasan: truncateBullet(descText, 160),
      poin,
    };
  });

  const websiteProjects = WEB_PROJECTS.map((wp) => ({
    nama: stripEmoji(wp.name),
    periode: wp.year,
    status: "Live",
    stack: wp.tech,
    ringkasan: truncateBullet(wp.description, 160),
    url: sanitizeHttpsUrl(wp.links.live),
  }));

  const sertifikat = CERTIFICATIONS.map((cert) => ({
    nama: cert.name,
    penerbit: cert.provider,
    tahun: cert.year,
    kategori: cert.category,
    predikat: cert.grade,
    nomorSertifikat: cert.certificateNo,
    periode: cert.period,
  }));

  return {
    identitas: {
      nama: SITE_IDENTITY.name,
      headline: SITE_IDENTITY.headline,
      lokasi: SITE_IDENTITY.location,
      diperbarui: SITE_IDENTITY.lastUpdated,
      linkedinUrl,
      portofolioUrl,
    },
    kontak: {
      email: SITE_IDENTITY.email,
      telepon: SITE_IDENTITY.phone,
      lokasi: SITE_IDENTITY.location,
      linkedinUrl,
      portofolioUrl,
    },
    ringkasan: SITE_IDENTITY.summary,
    pengalaman,
    proyek,
    websiteProjects,
    keahlian: {
      kategori: SKILL_CATEGORIES.map((cat) => ({
        judul: cat.title,
        items: cat.skills,
      })),
      tambahan: ADDITIONAL_COMPETENCIES,
    },
    pendidikan: SITE_IDENTITY.education.map((edu) => ({
      institusi: edu.institution,
      gelar: edu.degree,
      status: edu.status,
      lokasi: edu.location,
    })),
    sertifikat,
  };
}
