"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Microscope,
  Smile,
  Activity,
  User,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Menor invasividad",
    description: "Solo una muestra de sangre, sin riesgos quirúrgicos.",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Zap,
    title: "Diagnóstico oportuno",
    description: "Detección en estadíos más tempranos de la enfermedad.",
    gradient: "from-sky-500 to-blue-500",
  },
  {
    icon: Microscope,
    title: "Tecnología innovadora",
    description: "Análisis de biomarcadores moleculares de última generación.",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    icon: Smile,
    title: "Mayor comodidad",
    description: "Procedimiento ambulatorio, sin hospitalización ni recuperación.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Activity,
    title: "Seguimiento continuo",
    description: "Monitoreo periódico de la respuesta al tratamiento.",
    gradient: "from-blue-500 to-sky-400",
  },
  {
    icon: User,
    title: "Enfoque personalizado",
    description: "Orientación profesional adaptada a cada perfil del paciente.",
    gradient: "from-violet-500 to-indigo-500",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="beneficios"
      className="section-padding bg-slate-50"
      aria-labelledby="benefits-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-600 text-xs font-semibold uppercase tracking-widest mb-4">
            Beneficios
          </span>
          <h2
            id="benefits-heading"
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
          >
            Todo lo que la biopsia líquida{" "}
            <span className="text-green-500">puede hacer por ti</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Una tecnología pensada para el paciente: simple, rápida y centrada
            en resultados que importan.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <motion.article
                key={b.title}
                variants={cardVariants}
                className="card-hover group bg-white rounded-2xl border border-slate-100 shadow-sm p-7 flex flex-col gap-4"
                aria-label={b.title}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${b.gradient} flex items-center justify-center text-white shadow-md`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {b.description}
                  </p>
                </div>
                {/* Subtle bottom accent on hover */}
                <div
                  aria-hidden="true"
                  className={`h-1 w-0 group-hover:w-full rounded-full bg-gradient-to-r ${b.gradient} transition-all duration-500`}
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
