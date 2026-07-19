"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Footprints, Menu, X } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const navLinks = [
  { label: "El Problema", href: "#problema" },
  { label: "La Solución", href: "#solucion" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Cómo Funciona", href: "#como-funciona" },
  { label: "FAQ", href: "#faq" },
];

// Offset to account for the fixed navbar height
const NAVBAR_HEIGHT = 72;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  // Close mobile menu when viewport becomes desktop-sized
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Smooth scroll to section, closing the mobile menu first
  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      // Close the menu immediately
      setMenuOpen(false);
      // Wait for the menu close animation (200ms) then scroll
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          const top =
            target.getBoundingClientRect().top +
            window.scrollY -
            NAVBAR_HEIGHT;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 220);
    },
    []
  );

  // Desktop links: still use scrollToSection for consistent offset
  const scrollToSectionDesktop = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const top =
          target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
        window.scrollTo({ top, behavior: "smooth" });
      }
    },
    []
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-800"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 font-black text-xl"
          aria-label="V-Step – volver al inicio"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-lg gradient-brand text-white">
            <Footprints size={17} aria-hidden="true" />
          </span>
          <span className="text-white">V</span>
          <span className="text-gradient-brand">-Step</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6 list-none" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => scrollToSectionDesktop(e, link.href)}
                className="text-sm font-medium text-slate-300 hover:text-orange-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full gradient-brand text-white text-sm font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:opacity-95 transition-all duration-200"
          aria-label="Pedir mi V-Step por WhatsApp"
        >
          Pedir mi V-Step
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden bg-slate-900 border-t border-slate-800 shadow-xl overflow-hidden"
          >
            <ul
              className="flex flex-col px-4 py-3 gap-1 list-none"
              role="list"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="flex items-center py-3 px-3 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-orange-400 active:bg-slate-700 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}

              {/* Divider */}
              <li aria-hidden="true" className="border-t border-slate-800 my-1" />

              {/* WhatsApp CTA */}
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3.5 rounded-full gradient-brand text-white text-sm font-black shadow-lg shadow-orange-500/20"
                  aria-label="Pedir mi V-Step por WhatsApp"
                >
                  Pedir mi V-Step
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
