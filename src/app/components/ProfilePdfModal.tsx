import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { buildProfile, type NormalizedProfile } from "@/data/buildProfile";

type PresetMode = "ringkas" | "lengkap";

type SectionKey =
  | "ringkasan"
  | "pengalaman"
  | "proyek"
  | "websiteProjects"
  | "keahlian"
  | "pendidikan"
  | "sertifikat";

interface SectionOption {
  key: SectionKey;
  label: string;
  hasData: boolean;
}

export interface ProfilePdfModalProps {
  open: boolean;
  onClose: () => void;
}

const PDF_FILENAME_TITLE = "Ahmad-Zidan-Arifin-Profile.pdf";

export default function ProfilePdfModal({ open, onClose }: ProfilePdfModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const profile = useMemo(() => buildProfile(), []);
  const [preset, setPreset] = useState<PresetMode>("ringkas");

  const sectionOptions: SectionOption[] = useMemo(
    () =>
      [
        {
          key: "ringkasan" as const,
          label: "Ringkasan",
          hasData: Boolean(profile.ringkasan.trim()),
        },
        {
          key: "pengalaman" as const,
          label: "Pengalaman",
          hasData: profile.pengalaman.length > 0,
        },
        {
          key: "proyek" as const,
          label: "Proyek",
          hasData: profile.proyek.length > 0,
        },
        {
          key: "websiteProjects" as const,
          label: "Website Projects",
          hasData: profile.websiteProjects.length > 0,
        },
        {
          key: "keahlian" as const,
          label: "Keahlian",
          hasData:
            profile.keahlian.kategori.length > 0 ||
            profile.keahlian.tambahan.length > 0,
        },
        {
          key: "pendidikan" as const,
          label: "Pendidikan",
          hasData: profile.pendidikan.length > 0,
        },
        {
          key: "sertifikat" as const,
          label: "Sertifikasi",
          hasData: profile.sertifikat.length > 0,
        },
      ].filter((opt) => opt.hasData),
    [profile]
  );

  const [selectedSections, setSelectedSections] = useState<Record<SectionKey, boolean>>({
    ringkasan: true,
    pengalaman: true,
    proyek: true,
    websiteProjects: true,
    keahlian: true,
    pendidikan: true,
    sertifikat: true,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const toggleSection = (key: SectionKey) => {
    setSelectedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const hasAnySelected = sectionOptions.some((opt) => selectedSections[opt.key]);

  const handlePrint = () => {
    const originalTitle = document.title;
    let restored = false;

    const restoreTitle = () => {
      if (!restored) {
        restored = true;
        document.title = originalTitle;
        window.removeEventListener("afterprint", restoreTitle);
      }
    };

    window.addEventListener("afterprint", restoreTitle);
    document.title = PDF_FILENAME_TITLE;

    // Defer slightly so React/DOM settles before print dialog opens
    window.setTimeout(() => {
      window.print();
      // Fallback in case afterprint does not fire in headless/certain browsers
      window.setTimeout(restoreTitle, 1500);
    }, 60);
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-labelledby="profile-pdf-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          onClose();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            onClose();
          }
        }}
        className="profile-pdf-dialog m-auto w-[min(92vw,520px)] rounded-2xl border border-amber-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3.5">
            <div>
              <h2
                id="profile-pdf-dialog-title"
                className="text-lg font-bold text-slate-900"
              >
                Simpan Profil (PDF)
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Ekspor profil ATS-friendly langsung dari data situs.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup dialog"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Preset Segmented Control */}
          <div className="mt-4">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-slate-700">
              Preset Tata Letak
            </span>
            <div
              role="radiogroup"
              aria-label="Pilih preset PDF"
              className="grid grid-cols-2 gap-2 rounded-xl bg-amber-50 p-1.5 border border-amber-200"
            >
              <button
                type="button"
                role="radio"
                aria-checked={preset === "ringkas"}
                onClick={() => setPreset("ringkas")}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                  preset === "ringkas"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-slate-700 hover:bg-amber-100/70"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span>Ringkas</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                      preset === "ringkas"
                        ? "bg-amber-700 text-white"
                        : "bg-amber-200 text-amber-900"
                    }`}
                  >
                    1 halaman A4
                  </span>
                </div>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={preset === "lengkap"}
                onClick={() => setPreset("lengkap")}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                  preset === "lengkap"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-slate-700 hover:bg-amber-100/70"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span>Lengkap</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                      preset === "lengkap"
                        ? "bg-amber-700 text-white"
                        : "bg-amber-200 text-amber-900"
                    }`}
                  >
                    Semua data
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Section Checkboxes */}
          <fieldset className="mt-4">
            <legend className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-700">
              Bagian yang Disertakan
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sectionOptions.map((opt, idx) => {
                const isLastOdd =
                  sectionOptions.length % 2 === 1 && idx === sectionOptions.length - 1;
                return (
                  <label
                    key={opt.key}
                    className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-[13px] text-slate-800 hover:bg-amber-50/60 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber-500 ${
                      isLastOdd ? "sm:col-span-2" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedSections[opt.key]}
                      onChange={() => toggleSection(opt.key)}
                      className="h-4 w-4 rounded border-slate-300 text-amber-600 accent-amber-600 focus:outline-none"
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Footer */}
          <div className="mt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 border-t border-slate-200 pt-3.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={!hasAnySelected}
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              <Download className="h-4 w-4" />
              Unduh PDF
            </button>
          </div>
        </div>
      </dialog>

      {open &&
        createPortal(
          <PrintProfileSheet
            profile={profile}
            preset={preset}
            selectedSections={selectedSections}
          />,
          document.body
        )}
    </>
  );
}

function PrintProfileSheet({
  profile,
  preset,
  selectedSections,
}: {
  profile: NormalizedProfile;
  preset: PresetMode;
  selectedSections: Record<SectionKey, boolean>;
}) {
  const isCompact = preset === "ringkas";
  const experiences = isCompact
    ? profile.pengalaman.slice(0, 3)
    : profile.pengalaman;
  const projects = isCompact ? profile.proyek.slice(0, 3) : profile.proyek;
  const certs = isCompact
    ? profile.sertifikat.slice(0, 4)
    : profile.sertifikat;

  return (
    <div id="profile-print-root" className="profile-print-only" aria-hidden="true">
      <div className="profile-print-sheet">
        {/* Header */}
        <header className="profile-print-header">
          <h1 className="profile-print-name">{profile.identitas.nama}</h1>
          <p className="profile-print-headline">{profile.identitas.headline}</p>
          <div className="profile-print-meta">
            <span>{profile.kontak.email}</span>
            {profile.kontak.telepon && <span>{profile.kontak.telepon}</span>}
            <span>{profile.identitas.lokasi}</span>
            {profile.identitas.linkedinUrl && (
              <a href={profile.identitas.linkedinUrl}>
                {profile.identitas.linkedinUrl}
              </a>
            )}
            {profile.identitas.portofolioUrl && (
              <a href={profile.identitas.portofolioUrl}>
                {profile.identitas.portofolioUrl}
              </a>
            )}
            <span>Diperbarui: {profile.identitas.diperbarui}</span>
          </div>
        </header>

        {/* Ringkasan */}
        {selectedSections.ringkasan && profile.ringkasan && (
          <section className="profile-print-section">
            <h2 className="profile-print-section-title">Ringkasan</h2>
            <p className="profile-print-summary">{profile.ringkasan}</p>
          </section>
        )}

        {/* Pengalaman */}
        {selectedSections.pengalaman && experiences.length > 0 && (
          <section className="profile-print-section">
            <h2 className="profile-print-section-title">Pengalaman</h2>
            {experiences.map((exp, idx) => (
              <div key={idx} className="profile-print-item">
                <div className="profile-print-item-head">
                  <span className="profile-print-item-title">
                    {exp.judul} — {exp.instansi}
                  </span>
                  <span className="profile-print-item-period">{exp.periode}</span>
                </div>
                <div className="profile-print-item-sub">
                  {exp.jenis} • {exp.lokasi}
                </div>
                <ul className="profile-print-list">
                  {(isCompact ? exp.poin.slice(0, 2) : exp.poin.slice(0, 3)).map(
                    (bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </section>
        )}

        {/* Proyek */}
        {selectedSections.proyek && projects.length > 0 && (
          <section className="profile-print-section">
            <h2 className="profile-print-section-title">Proyek</h2>
            {projects.map((proj, idx) => (
              <div key={idx} className="profile-print-item">
                <div className="profile-print-item-head">
                  <span className="profile-print-item-title">{proj.nama}</span>
                  <span className="profile-print-item-period">
                    {proj.periode} • {proj.status}
                  </span>
                </div>
                <div className="profile-print-item-sub">
                  {proj.jenis} | Stack: {proj.stack.slice(0, isCompact ? 4 : 6).join(", ")}
                </div>
                {proj.ringkasan && (
                  <p className="profile-print-summary">{proj.ringkasan}</p>
                )}
                {!isCompact && proj.poin.length > 0 && (
                  <ul className="profile-print-list">
                    {proj.poin.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Website Projects */}
        {selectedSections.websiteProjects &&
          profile.websiteProjects.length > 0 && (
            <section className="profile-print-section">
              <h2 className="profile-print-section-title">Website Projects</h2>
              {profile.websiteProjects.map((wp, idx) => (
                <div key={idx} className="profile-print-item">
                  <div className="profile-print-item-head">
                    <span className="profile-print-item-title">{wp.nama}</span>
                    <span className="profile-print-item-period">
                      {wp.periode} • {wp.status}
                    </span>
                  </div>
                  <div className="profile-print-item-sub">
                    Stack: {wp.stack.join(", ")}
                    {wp.url ? ` | ${wp.url}` : ""}
                  </div>
                  {!isCompact && (
                    <p className="profile-print-summary">{wp.ringkasan}</p>
                  )}
                </div>
              ))}
            </section>
          )}

        {/* Keahlian */}
        {selectedSections.keahlian &&
          profile.keahlian.kategori.length > 0 && (
            <section className="profile-print-section">
              <h2 className="profile-print-section-title">Keahlian</h2>
              <div className="profile-print-skills-grid">
                {profile.keahlian.kategori.map((cat, idx) => (
                  <div key={idx} className="profile-print-skill-row">
                    <strong>{cat.judul}:</strong> {cat.items.join(", ")}
                  </div>
                ))}
              </div>
            </section>
          )}

        {/* Pendidikan */}
        {selectedSections.pendidikan && profile.pendidikan.length > 0 && (
          <section className="profile-print-section">
            <h2 className="profile-print-section-title">Pendidikan</h2>
            {profile.pendidikan.map((edu, idx) => (
              <div key={idx} className="profile-print-item">
                <div className="profile-print-item-head">
                  <span className="profile-print-item-title">
                    {edu.institusi} — {edu.gelar}
                  </span>
                  <span className="profile-print-item-period">{edu.status}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Sertifikasi */}
        {selectedSections.sertifikat && certs.length > 0 && (
          <section className="profile-print-section">
            <h2 className="profile-print-section-title">Sertifikasi</h2>
            <ul className="profile-print-cert-list">
              {certs.map((cert, idx) => (
                <li key={idx} className="profile-print-cert-row">
                  <span>
                    <strong>{cert.nama}</strong> — {cert.penerbit}
                    {!isCompact && cert.nomorSertifikat ? ` (No. ${cert.nomorSertifikat})` : ""}
                  </span>
                  <span className="profile-print-item-period">{cert.tahun}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
