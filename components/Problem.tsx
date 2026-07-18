"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, AlertTriangle, HeartPulse } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Detección tardía",
    description:
      "Más del 70% de los diagnósticos oncológicos llegan en etapas avanzadas, cuando las opciones de tratamiento son más limitadas y los resultados menos favorables.",
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: AlertTriangle,
    title: "Métodos invasivos",
    description:
      "Las biopsias de tejido tradicionales son procedimientos quirúrgicos que implican riesgos, dolor, tiempo de recuperación y no siempre son viables según la ubicación del tumor.",
    color: "text-rose-500",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: HeartPulse,
    title: "El tiempo es clave",
    description:
      "Detectar una enfermedad en estadío temprano puede incrementar la tasa de supervivencia hasta en un 90%. El diagnóstico oportuno salva vidas.",
    color: "text-blue-500",
    bg: "bg-blue-50",
    border: "border-blue-100",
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
      className="section-padding bg-slate-50"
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
          <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold uppercase tracking-widest mb-4">
            El Problema
          </span>
          <h2
            id="problem-heading"
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
          >
            Millones de diagnósticos{" "}
            <span className="text-rose-500">llegan demasiado tarde</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Los métodos actuales de detección presentan barreras significativas
            que ponen en riesgo la vida de los pacientes.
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
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bg} border ${item.border}`}
                >
                  <Icon size={24} className={item.color} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">
                  {item.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
