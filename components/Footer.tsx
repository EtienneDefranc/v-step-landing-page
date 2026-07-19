"use client";

import { Footprints, MessageCircle, Share2 } from "lucide-react";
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
      className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800"
      role="contentinfo"
      aria-label="Pie de página"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a
              href="#"
              className="flex items-center gap-2 font-black text-xl"
              aria-label="FlexSole – inicio"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg gradient-brand text-white">
                <Footprints size={16} aria-hidden="true" />
              </span>
              <span className="text-white">Flex</span>
              <span className="text-gradient-brand">Sole</span>
            </a>
            <p className="text-xs text-slate-600 text-center md:text-left max-w-xs">
              Emprendimiento deportivo especializado en plantillas personalizadas
              para voleibol y deporte recreativo. Ecuador.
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
                    className="text-sm text-slate-500 hover:text-orange-400 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social / WhatsApp */}
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-orange-700/50 text-orange-400 text-sm font-bold hover:bg-orange-500/10 transition-colors duration-200"
              aria-label="Contactar FlexSole por WhatsApp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-slate-700 text-slate-500 hover:text-orange-400 hover:border-orange-700/50 flex items-center justify-center transition-colors duration-200"
              aria-label="FlexSole en Instagram"
            >
              <Share2 size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-700">
          © {currentYear} FlexSole. Todos los derechos reservados. ·{" "}
          <span className="text-slate-600">Plantillas deportivas personalizadas · Ecuador</span>
        </div>
      </div>
    </footer>
  );
}
