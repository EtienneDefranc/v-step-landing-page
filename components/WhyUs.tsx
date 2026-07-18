"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lightbulb, Users, Cpu, BookOpen, Heart } from "lucide-react";

const reasons = [
  {
    icon: Lightbulb,
    title: "Innovación constante",
    description:
      "Nos mantenemos a la vanguardia de la investigación en diagnóstico molecular para ofrecerte lo mejor de la ciencia actual.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: Users,
    title: "Equipo especializado",
    description:
      "Contamos con profesionales de la salud, biotecnólogos y científicos comprometidos con la excelencia clínica.",
    gradient: "from-blue-500 to-blue-700",
  },
  {
    icon: Cpu,
    title: "Tecnología moderna",
    description:
      "Empleamos plataformas de secuenciación de nueva generación (NGS) y bioinformática avanzada en cada análisis.",
    gradient: "from-sky-400 to-blue-600",
  },
  {
    icon: BookOpen,
    title: "Enfoque científico",
    description:
      "Cada resultado se basa en evidencia científica sólida y estándares internacionales de calidad diagnóstica.",
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    icon: Heart,
    title: "Atención personalizada",
    description:
      "Cada paciente es único. Nuestro equipo te acompaña durante todo el proceso con empatía y profesionalismo.",
    gradient: "from-rose-400 to-pink-600",
  },
];

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="por-que-elegirnos"
      className="section-padding bg-slate-50"
      aria-labelledby="whyus-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-widest mb-4">
            ¿Por qué elegirnos?
          </span>
          <h2
            id="whyus-heading"
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
          >
            Ciencia, tecnología y{" "}
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              compromiso humano
            </span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            No somos solo un laboratorio. Somos un equipo comprometido con
            transformar el diagnóstico médico en Ecuador y la región.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.article
                key={r.title}
                variants={cardVariants}
                className={`card-hover bg-white rounded-2xl border border-slate-100 shadow-sm p-7 flex flex-col gap-4 ${
                  i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                aria-label={r.title}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-white shadow`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">{r.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {r.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
