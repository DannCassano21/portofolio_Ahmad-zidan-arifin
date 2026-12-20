import { Mail, Linkedin, Phone, MapPin, Download } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolioData";

export function Contact({ onOpenPdfModal }: { onOpenPdfModal?: () => void }) {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: SITE_IDENTITY.email,
      href: `mailto:${SITE_IDENTITY.email}`,
      color: "text-red-600"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: SITE_IDENTITY.linkedinDisplay,
      href: SITE_IDENTITY.linkedinUrl,
      color: "text-blue-600"
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: SITE_IDENTITY.phone,
      href: SITE_IDENTITY.whatsappUrl,
      color: "text-green-600"
    },
    {
      icon: MapPin,
      label: "Location",
      value: SITE_IDENTITY.location,
      href: "#",
      color: "text-amber-600"
    }
  ];

  return (
    <section id="contact" className="py-8 md:py-12 px-4 md:px-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Get In Touch</h2>
          <div className="w-16 md:w-20 h-1 bg-amber-600 mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-slate-300 mt-2 md:mt-3 max-w-2xl mx-auto">
            Interested in collaborating or have any questions? Feel free to reach out!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-6">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={index}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 md:gap-4 p-3 md:p-6 bg-slate-800/50 rounded-xl border-2 border-slate-700 hover:border-amber-500 transition-all hover:bg-slate-800"
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 ${method.color}`}>
                  <Icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs md:text-sm text-slate-400 mb-0.5 md:mb-1">{method.label}</p>
                  <p className="font-medium text-white text-xs md:text-base truncate">{method.value}</p>
                </div>
              </a>
            );
          })}
        </div>

        {onOpenPdfModal && (
          <div className="print:hidden mt-6 text-center">
            <button
              type="button"
              onClick={onOpenPdfModal}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm text-slate-300 hover:text-amber-400 underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded px-2 py-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Simpan profil (PDF)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}