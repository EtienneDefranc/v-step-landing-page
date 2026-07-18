"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Droplets, Timer, TrendingUp, UserCheck } from "lucide-react";

const benefits = [
  {
    icon: Droplets,
    title: "Mínimamente invasivo",
    description:
      "Una simple extracción de sangre es suficiente. Sin cirugías, sin recuperación prolongada.",
  },
  {
    icon: Timer,
    title: "Resultados más rápidos",
    description:
      "El análisis de biomarcadores en sangre permite acortar significativamente los tiempos diagnósticos.",
  },
  {
    icon: TrendingUp,
    title: "Seguimiento continuo",
    description:
      "Permite monitorear la evolución del paciente y la respuesta al tratamiento de forma periódica.",
  },
  {
    icon: UserCheck,
    title: "Diagnóstico oportuno",
    description:
      "Detectar alteraciones moleculares en estadíos tempranos aumenta las posibilidades de tratamiento exitoso.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Solution() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="solucion"
      className="section-padding bg-white"
      aria-labelledby="solution-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-4">
              Nuestra Solución
            </span>
            <h2
              id="solution-heading"
              className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6 leading-tight"
            >
              Biopsia líquida:{" "}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                el análisis del futuro
              </span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-6">
              La <strong className="text-slate-700">biopsia líquida</strong> es
              una técnica de diagnóstico molecular que analiza material genético
              liberado por células tumorales o enfermas directamente en el
              torrente sanguíneo.
            </p>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              A diferencia de las biopsias de tejido convencionales, no requiere
              procedimientos quirúrgicos. Con una simple muestra de sangre, es
              posible detectar ADN tumoral circulante (ctDNA), células tumorales
              circulantes (CTCs) y otros biomarcadores de relevancia clínica.
            </p>

            {/* Highlight box */}
            <div className="rounded-2xl gradient-blue-soft border border-blue-100 p-6">
              <p className="text-blue-700 font-medium text-sm leading-relaxed">
                💡 <strong>¿Sabías que?</strong> La biopsia líquida puede
                detectar marcadores de enfermedad antes de que sean visibles en
                estudios de imagen, abriendo una ventana de oportunidad única
                para la intervención temprana.
              </p>
            </div>
          </motion.div>

          {/* Right: benefit list */}
          <motion.ul
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
            className="flex flex-col gap-4 list-none"
            aria-label="Beneficios de la biopsia líquida"
          >
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <motion.li
                  key={b.title}
                  variants={itemVariants}
                  className="card-hover flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl gradient-blue flex items-center justify-center text-white shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">
                      {b.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
