"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contacto"
      className="section-padding"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="relative overflow-hidden rounded-3xl gradient-dark text-white p-10 sm:p-16 text-center"
        >
          {/* Decorative blobs */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-500 opacity-20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-400 opacity-20 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-semibold uppercase tracking-widest">
              <MessageCircle size={13} aria-hidden="true" />
              Estamos aquí para ayudarte
            </span>

            <h2
              id="cta-heading"
              className="text-3xl sm:text-5xl font-bold leading-tight max-w-2xl"
            >
              Da el primer paso hacia un{" "}
              <span className="bg-gradient-to-r from-blue-300 to-sky-300 bg-clip-text text-transparent">
                diagnóstico más oportuno
              </span>
            </h2>

            <p className="text-white/70 text-lg max-w-xl leading-relaxed">
              Nuestro equipo está listo para orientarte. Sin compromisos, sin
              esperas largas. Escríbenos ahora.
            </p>

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-green-500 hover:bg-green-400 text-white font-bold text-lg shadow-xl shadow-green-900/30 transition-colors duration-200"
              aria-label="Contactar a LiquidDx por WhatsApp"
            >
              <MessageCircle size={22} aria-hidden="true" />
              Escribir por WhatsApp
              <ArrowRight size={18} aria-hidden="true" />
            </motion.a>

            <p className="text-white/40 text-xs mt-2">
              Respuesta en menos de 24 horas · Sin compromisos
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
