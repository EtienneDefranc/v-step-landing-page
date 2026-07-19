"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, Zap, ShieldCheck, Layers } from "lucide-react";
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

// Floating material layer badges
const layers = [
  { label: "Material Viscoelástico", sub: "Absorción de impacto", color: "text-blue-400", dot: "bg-blue-400" },
  { label: "Espuma EVA", sub: "Alta densidad y ligereza", color: "text-orange-400", dot: "bg-orange-400" },
  { label: "Base de Caucho", sub: "Antideslizante", color: "text-slate-300", dot: "bg-slate-400" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-900"
      aria-label="Sección principal"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-orange-500 opacity-[0.06] blur-3xl" />
        <div className="absolute -bottom-60 -left-32 w-[500px] h-[500px] rounded-full bg-blue-500 opacity-[0.05] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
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
            <span className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[11px] sm:text-xs font-bold tracking-wider uppercase">
              <Zap size={12} aria-hidden="true" className="fill-orange-400 shrink-0" />
              Suela Interna Modular · Voleibol Amateur
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] tracking-tight"
          >
            Entrena más.{" "}
            <span className="text-gradient-brand">Impacta menos.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-400 leading-relaxed max-w-xl"
          >
            <strong className="text-white">V-Step</strong> es la suela interna modular
            diseñada para jugadores amateurs de voleibol. Absorbe y distribuye el
            impacto de saltos y aterrizajes, protegiendo tobillos, rodillas y
            articulaciones — sin necesidad de comprar calzado costoso.
          </motion.p>

          {/* Material layers */}
          <motion.ul
            variants={itemVariants}
            className="flex flex-col gap-2 list-none"
            aria-label="Capas del material V-Step"
          >
            {layers.map((layer) => (
              <li key={layer.label} className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${layer.dot} shrink-0`} aria-hidden="true" />
                <span className={`text-sm font-bold ${layer.color}`}>{layer.label}</span>
                <span className="text-slate-600 text-xs">— {layer.sub}</span>
              </li>
            ))}
          </motion.ul>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 mt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full gradient-brand text-white font-black shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-200 text-base"
              aria-label="Pedir mi V-Step por WhatsApp"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Pedir mi V-Step
            </a>
            <a
              href="#solucion"
              className="inline-flex items-center justify-center px-7 py-4 rounded-full border-2 border-slate-600 text-slate-300 font-bold hover:border-orange-500 hover:text-orange-400 transition-all duration-200 text-base"
              aria-label="Conocer más sobre V-Step"
            >
              Conocer el producto
            </a>
          </motion.div>

          {/* Value proposition pills */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col xs:flex-row flex-wrap items-start xs:items-center gap-2 xs:gap-3 pt-4 border-t border-slate-800"
          >
            {[
              { icon: ShieldCheck, text: "Protege tus articulaciones" },
              { icon: Layers, text: "3 capas de absorción" },
              { icon: Zap, text: "Compatible con tu calzado" },
            ].map(({ icon: Icon, text }) => (
              <span key={text} className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Icon size={13} className="text-orange-400 shrink-0" aria-hidden="true" />
                {text}
              </span>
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
          <div className="relative w-full max-w-[540px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-slate-700">
            <Image
              src="/vstep-hero.png"
              alt="V-Step suela interna modular con capas de material viscoelástico, EVA y caucho antideslizante"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

            {/* Floating badge */}
            <div className="absolute bottom-5 left-5 bg-slate-900/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl border border-slate-700 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center text-white shrink-0">
                <Layers size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-black text-white">Suela Modular V-Step</p>
                <p className="text-xs text-slate-400">Absorción inteligente de impacto ✓</p>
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
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
          <ChevronDown size={20} aria-hidden="true" />
        </motion.div>
      </motion.a>
    </section>
  );
}
