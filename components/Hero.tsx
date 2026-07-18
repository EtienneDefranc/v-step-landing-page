"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, Microscope } from "lucide-react";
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
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
      aria-label="Sección principal"
    >
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-blue-50 opacity-70 blur-3xl" />
        <div className="absolute -bottom-48 -left-24 w-[500px] h-[500px] rounded-full bg-sky-50 opacity-60 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-50 opacity-30 blur-3xl" />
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide uppercase">
              <Microscope size={14} aria-hidden="true" />
              Innovación en HealthTech
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight"
          >
            El futuro del{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                diagnóstico temprano
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 w-full h-3 bg-blue-100 rounded-full -z-0 opacity-60"
              />
            </span>{" "}
            comienza con una simple muestra de sangre.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-500 leading-relaxed max-w-xl"
          >
            Nuestra tecnología de biopsia líquida permite detectar marcadores
            moleculares en sangre de forma mínimamente invasiva, brindando
            resultados más rápidos para un diagnóstico más oportuno.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 mt-2"
          >
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full gradient-blue text-white font-semibold shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-200 hover:opacity-95 transition-all duration-200 text-base"
              aria-label="Solicitar información sobre biopsia líquida"
            >
              Solicitar Información
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-green-500 text-green-600 font-semibold hover:bg-green-50 transition-all duration-200 text-base"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Contactar por WhatsApp
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-6 pt-4 border-t border-slate-100"
          >
            {[
              { value: "≤30%", label: "de enfermedades detectadas a tiempo" },
              { value: "≥90%", label: "menos invasivo que biopsia tradicional" },
              { value: "<48h", label: "tiempo estimado de resultados" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold text-blue-600">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-400 max-w-[140px] leading-tight mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Image column */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[540px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-blue-100 ring-1 ring-slate-100">
            <Image
              src="/hero-lab.png"
              alt="Científico analizando muestra de sangre en laboratorio moderno de biotecnología"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />
            {/* Floating accent card */}
            <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-blue flex items-center justify-center text-white shrink-0">
                <Microscope size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  Biopsia Líquida
                </p>
                <p className="text-xs text-slate-400">
                  Mínimamente invasivo
                </p>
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 hover:text-blue-600 transition-colors"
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
