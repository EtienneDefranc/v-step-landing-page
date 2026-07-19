"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, DollarSign, Scissors, Wrench, Repeat, Heart } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "3 materiales, 1 suela que trabaja por ti",
    description:
      "Viscoelástico + EVA alta densidad + caucho antideslizante. Cada capa tiene un propósito específico: absorber, amortiguar y estabilizar.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: DollarSign,
    title: "Accesible sin sacrificar calidad",
    description:
      "Todos los materiales se obtienen de proveedores nacionales. Una alternativa real para quien no puede pagar $150+ en calzado especializado.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Scissors,
    title: "Diseño adaptable",
    description:
      "Líneas de recorte incorporadas para ajustar la talla a tu calzado exacto. Sin modificaciones, sin pegamentos adicionales.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Wrench,
    title: "Fácil instalación y mantenimiento",
    description:
      "Sin herramientas. La colocas, la retiras y la limpias en segundos. Diseñada para encajar en tu rutina deportiva.",
    gradient: "from-amber-500 to-yellow-400",
  },
  {
    icon: Repeat,
    title: "Probada en múltiples superficies",
    description:
      "Cemento, madera, baldosa o sintético. V-Step mantiene su desempeño de amortiguación y estabilidad en cualquier cancha.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Heart,
    title: "Hecha para el voleibolista amateur",
    description:
      "No somos una marca global. Somos un equipo que entiende los problemas reales de quienes entrenan y juegan de forma recreativa.",
    gradient: "from-rose-500 to-pink-500",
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
      className="section-padding bg-slate-900"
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
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
            ¿Por qué V-Step?
          </span>
          <h2
            id="whyus-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Tecnología pensada para{" "}
            <span className="text-gradient-brand">el jugador real</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            V-Step no es solo una plantilla. Es una solución diseñada desde las
            necesidades reales de los jugadores amateurs de voleibol.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <motion.article
                key={r.title}
                variants={cardVariants}
                className="card-hover bg-slate-800/50 border border-slate-700/50 rounded-2xl p-7 flex flex-col gap-4"
                aria-label={r.title}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-white shadow-lg`}>
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-black text-white text-lg">{r.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{r.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
