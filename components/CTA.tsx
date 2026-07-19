"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, ArrowRight, Zap } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contacto"
      className="section-padding bg-slate-900"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16 text-center gradient-energy"
        >
          {/* Decorative blobs */}
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-yellow-400 opacity-20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-red-600 opacity-20 blur-3xl" />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/90 text-xs font-bold uppercase tracking-widest">
              <Zap size={13} aria-hidden="true" className="fill-white" />
              Contacto directo por WhatsApp
            </span>

            <h2
              id="cta-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight max-w-2xl"
            >
              Entrena sin dolor.{" "}
              <span className="text-slate-900">Empieza hoy con V-Step.</span>
            </h2>

            <p className="text-white/80 text-lg max-w-xl leading-relaxed">
              Cuéntanos tu talla y cómo usas tu calzado. En menos de 24 horas
              tienes tu cotización y comenzamos a fabricar tu suela modular.
            </p>

            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-black text-lg shadow-2xl shadow-black/30 hover:bg-slate-800 transition-colors duration-200"
              aria-label="Pedir V-Step por WhatsApp ahora"
            >
              <MessageCircle size={22} aria-hidden="true" />
              Pedir mi V-Step ahora
              <ArrowRight size={18} aria-hidden="true" />
            </motion.a>

            <p className="text-white/50 text-xs mt-2">
              Sin compromiso · Respuesta en menos de 24h · Envío coordinado contigo
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
