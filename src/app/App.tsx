import { lazy, Suspense, useState } from "react";
import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { Experience } from "@/app/components/Experience";
import { Projects } from "@/app/components/Projects";
import { WebProjects } from "@/app/components/WebProjects";
import { Certifications } from "@/app/components/Certifications";
import { Contact } from "@/app/components/Contact";

const ProfilePdfModal = lazy(() => import("@/app/components/ProfilePdfModal"));

export default function App() {
  const [hasOpenedPdfModal, setHasOpenedPdfModal] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const handleOpenPdfModal = () => {
    setHasOpenedPdfModal(true);
    setPdfModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About onOpenPdfModal={handleOpenPdfModal} />
      <Experience />
      <Projects />
      <WebProjects />
      <Certifications />
      <Contact />
      {hasOpenedPdfModal && (
        <Suspense fallback={null}>
          <ProfilePdfModal
            open={pdfModalOpen}
            onClose={() => setPdfModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}