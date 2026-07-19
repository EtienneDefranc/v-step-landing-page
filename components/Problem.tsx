"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Footprints, BatteryLow, ShieldOff } from "lucide-react";

const problems = [
  {
    icon: Footprints,
    title: "Dolor en los pies",
    description:
      "El uso prolongado de calzado sin soporte adecuado genera puntos de presión dolorosos, especialmente en el talón y el arco del pie durante entrenamientos intensos.",
    color: "text-orange-500",
    bg: "bg-orange-950/40",
    border: "border-orange-800/40",
    iconBg: "bg-orange-500/10",
  },
  {
    icon: BatteryLow,
    title: "Fatiga y rendimiento bajo",
    description:
      "Una plantilla genérica no distribuye correctamente el impacto. Esto provoca fatiga muscular prematura, menor resistencia y una recuperación más lenta entre sesiones.",
    color: "text-yellow-400",
    bg: "bg-yellow-950/40",
    border: "border-yellow-700/40",
    iconBg: "bg-yellow-400/10",
  },
  {
    icon: ShieldOff,
    title: "Riesgo de lesiones",
    description:
      "Las plantillas estándar no se adaptan a la biomecánica individual de cada deportista. La falta de soporte y amortiguación aumenta el riesgo de torceduras, tendinitis y fascitis plantar.",
    color: "text-red-400",
    bg: "bg-red-950/40",
    border: "border-red-800/40",
    iconBg: "bg-red-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Problem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="problema"
      className="section-padding bg-slate-900"
      aria-labelledby="problem-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest mb-4">
            El Problema
          </span>
          <h2
            id="problem-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Una plantilla genérica{" "}
            <span className="text-red-400">te está frenando</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Cada pie es único. Usar una plantilla de talla única afecta tu
            rendimiento, aumenta la fatiga y puede causarte lesiones que te
            sacan del juego.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={cardVariants}
                className={`card-hover rounded-2xl border ${item.border} ${item.bg} p-8 flex flex-col gap-4`}
                aria-label={item.title}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                  <Icon size={24} className={item.color} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-black text-white">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{item.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
