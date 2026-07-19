"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Smile, Shield, Zap, Target, Sliders, Gem } from "lucide-react";

const benefits = [
  {
    icon: Smile,
    title: "Mayor comodidad",
    description:
      "Adiós a las ampollas y puntos de presión. Cada milímetro de la plantilla está donde lo necesitas.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Shield,
    title: "Mejor soporte",
    description:
      "Arco, talón y metatarso con soporte exacto para tu tipo de pie y biomecánica.",
    gradient: "from-amber-500 to-yellow-400",
  },
  {
    icon: Zap,
    title: "Distribución del impacto",
    description:
      "Amortiguación inteligente que reduce el estrés articular en cada salto y paso.",
    gradient: "from-yellow-400 to-lime-400",
  },
  {
    icon: Target,
    title: "Estabilidad mejorada",
    description:
      "Mayor control en desplazamientos laterales, fundamentales en el voleibol y otros deportes de cancha.",
    gradient: "from-orange-600 to-red-500",
  },
  {
    icon: Sliders,
    title: "100% personalizable",
    description:
      "Configura densidad, altura de arco, material y zona de amortiguación según tus preferencias.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Gem,
    title: "Materiales resistentes",
    description:
      "EVA de alta densidad y espuma de memoria seleccionados para durar temporadas completas.",
    gradient: "from-purple-500 to-indigo-500",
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
      className="section-padding bg-slate-900"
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
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
            Beneficios
          </span>
          <h2
            id="benefits-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Diseñadas para{" "}
            <span className="text-gradient-brand">rendir al máximo</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Cada característica de FlexSole está pensada para que entrenes
            mejor, te lesiones menos y disfrutes más el deporte.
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
                className="card-hover group bg-slate-800/50 border border-slate-700/50 rounded-2xl p-7 flex flex-col gap-4"
                aria-label={b.title}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${b.gradient} flex items-center justify-center text-white shadow-lg`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-black text-white text-lg mb-1.5">{b.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{b.description}</p>
                </div>
                {/* Bottom accent on hover */}
                <div
                  aria-hidden="true"
                  className={`h-0.5 w-0 group-hover:w-full rounded-full bg-gradient-to-r ${b.gradient} transition-all duration-500`}
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
