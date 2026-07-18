"use client";

import { Droplets, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const footerLinks = [
  { label: "Política de Privacidad", href: "#" },
  { label: "Términos de Uso", href: "#" },
  { label: "Contacto", href: WHATSAPP_URL },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-slate-900 text-slate-400 py-12"
      role="contentinfo"
      aria-label="Pie de página"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="#"
              className="flex items-center gap-2 font-bold text-xl text-white"
              aria-label="LiquidDx – inicio"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg gradient-blue text-white">
                <Droplets size={16} aria-hidden="true" />
              </span>
              <span className="text-white">Liquid</span>
              <span className="text-blue-400">Dx</span>
            </a>
            <p className="text-xs text-slate-500 text-center md:text-left max-w-xs">
              Prototipo académico desarrollado para fines de validación. No
              constituye un servicio médico formal.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Enlaces del pie de página">
            <ul className="flex flex-wrap justify-center gap-4 list-none" role="list">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("https") ? "_blank" : undefined}
                    rel={link.href.startsWith("https") ? "noopener noreferrer" : undefined}
                    className="text-sm text-slate-500 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* WhatsApp shortcut */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-green-700 text-green-400 text-sm font-medium hover:bg-green-900/30 transition-colors duration-200"
            aria-label="Contactar por WhatsApp desde el pie de página"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-600">
          © {currentYear} LiquidDx. Todos los derechos reservados. ·{" "}
          <span className="text-slate-700">Prototipo académico</span>
        </div>
      </div>
    </footer>
  );
}
