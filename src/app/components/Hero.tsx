import { Button } from "@/app/components/ui/button";
import { Linkedin, MessageCircle } from "lucide-react";
import CSSLanyard from "./CSSLanyard";
import { CERTIFICATIONS, EXPERIENCES, PROJECTS, SITE_IDENTITY, WEB_PROJECTS } from "@/data/portfolioData";

export function Hero() {
  const certificationsCount = CERTIFICATIONS.length;
  const projectsCount = PROJECTS.length + WEB_PROJECTS.length;
  const internshipsCount = EXPERIENCES.filter((exp) => exp.type === "internship").length;

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 md:px-6 py-12 md:py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
      {/* CSS Lanyard - Hidden on mobile */}
      <div className="hidden lg:block">
        <CSSLanyard />
      </div>
      
      <div className="max-w-7xl w-full mx-auto relative z-10">
        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center">
          
          {/* LEFT SIDE - Perkenalan */}
          <div className="space-y-4 md:space-y-6 text-left">
            <div className="space-y-2 md:space-y-3">
              <p className="text-amber-700 font-medium tracking-wide text-sm md:text-base">Hello, I'm</p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
                Ahmad Zidan Arifin
              </h1>
              <h2 className="text-lg md:text-2xl lg:text-3xl text-amber-800 font-light">
                Business Analyst & Data Enthusiast
              </h2>
            </div>
            
            <p className="text-sm md:text-lg text-slate-700 leading-relaxed">
              Mahasiswa S1 Sistem Informasi Telkom University dengan fokus pada <span className="font-semibold text-amber-800">Business Analysis</span>. Berpengalaman dalam analisis data, identifikasi kebutuhan bisnis, dan perancangan solusi berbasis teknologi untuk mendukung efisiensi proses dan pengambilan keputusan strategis.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              <Button
                size="default"
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg text-sm md:text-base w-full sm:w-auto"
                onClick={() => window.open(SITE_IDENTITY.linkedinUrl, '_blank', 'noopener,noreferrer')}
              >
                <Linkedin className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Connect on LinkedIn
              </Button>
              <Button
                size="default"
                variant="outline"
                className="border-2 border-green-600 text-green-700 hover:bg-green-50 shadow-lg text-sm md:text-base w-full sm:w-auto"
                onClick={() => window.open(SITE_IDENTITY.whatsappUrl, '_blank', 'noopener,noreferrer')}
              >
                <MessageCircle className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Contact Me
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4 md:pt-6 border-t border-amber-200">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-amber-600">{certificationsCount}</div>
                <div className="text-xs md:text-sm text-slate-600">Certifications</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-green-600">{projectsCount}</div>
                <div className="text-xs md:text-sm text-slate-600">Projects</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600">{internshipsCount}</div>
                <div className="text-xs md:text-sm text-slate-600">Internship</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Reserved for Lanyard */}
          <div className="hidden lg:block relative h-[600px]">
            {/* Placeholder for lanyard - actual lanyard is positioned absolutely */}
          </div>

        </div>
      </div>
    </section>
  );
}