"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, Zap, Star } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95, x: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const, delay: 0.4 },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-900"
      aria-label="Sección principal"
    >
      {/* Decorative background elements */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Orange glow top-right */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-orange-500 opacity-[0.07] blur-3xl" />
        {/* Yellow glow bottom-left */}
        <div className="absolute -bottom-60 -left-32 w-[600px] h-[600px] rounded-full bg-yellow-400 opacity-[0.06] blur-3xl" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold tracking-widest uppercase">
              <Zap size={13} aria-hidden="true" className="fill-orange-400" />
              Plantillas 100% Personalizables
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
          >
            Entrena con una{" "}
            <span className="text-gradient-brand">plantilla diseñada</span>{" "}
            para ti.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-400 leading-relaxed max-w-xl"
          >
            Las plantillas genéricas no se adaptan a tu pie. Las nuestras sí.
            Personaliza tu soporte, amortiguación y comodidad según tu deporte
            y necesidades. Ideal para voleibol, deportes recreativos y uso diario.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 mt-2"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full gradient-brand text-white font-black shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-200 text-base"
              aria-label="Personalizar mi plantilla deportiva por WhatsApp"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Personalizar mi Plantilla
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center px-7 py-4 rounded-full border-2 border-slate-600 text-slate-300 font-bold hover:border-orange-500 hover:text-orange-400 transition-all duration-200 text-base"
              aria-label="Ver cómo funciona el proceso"
            >
              ¿Cómo funciona?
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800"
          >
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" aria-hidden="true" />
              ))}
            </div>
            <span className="text-sm text-slate-400">
              <span className="text-white font-bold">+100 deportistas</span> ya entrenan con FlexSole
            </span>
            <span className="text-slate-700">·</span>
            <span className="text-sm text-slate-400">
              Respuesta en{" "}
              <span className="text-orange-400 font-bold">menos de 24h</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Image column */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[540px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-slate-700">
            <Image
              src="/hero-insoles.png"
              alt="Plantilla deportiva personalizada FlexSole con soporte de arco y materiales premium"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />
            {/* Dark overlay at bottom for text */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

            {/* Floating accent card */}
            <div className="absolute bottom-5 left-5 bg-slate-900/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl border border-slate-700 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center text-white shrink-0 shadow">
                <Zap size={18} aria-hidden="true" className="fill-white" />
              </div>
              <div>
                <p className="text-xs font-black text-white">Plantilla Personalizada</p>
                <p className="text-xs text-slate-400">Hecha para tu pie ✓</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#problema"
        aria-label="Ir a la siguiente sección"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-orange-400 transition-colors"
      >
        <span className="text-xs font-medium">Descubre más</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
        >
          <ChevronDown size={20} aria-hidden="true" />
        </motion.div>
      </motion.a>
    </section>
  );
}
