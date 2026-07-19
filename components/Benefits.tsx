"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Clock, Target, Footprints, Sliders, Gem } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Reduce el impacto articular",
    description:
      "Disminuye el impacto que reciben pies, tobillos y rodillas durante los saltos y aterrizajes, reduciendo la fatiga y el riesgo de molestias por entrenamientos frecuentes en superficies duras.",
    gradient: "from-orange-500 to-amber-500",
    tag: "Beneficio principal",
  },
  {
    icon: Clock,
    title: "Más tiempo de entrenamiento",
    description:
      "Mayor comodidad durante el juego: el usuario puede entrenar más tiempo al sentir que la presión del pie se distribuye mejor y los impactos repetitivos se amortiguan.",
    gradient: "from-blue-500 to-indigo-500",
    tag: "Rendimiento",
  },
  {
    icon: Target,
    title: "Funciona en cualquier superficie",
    description:
      "V-Step mantiene sus propiedades de amortiguación y estabilidad en canchas de cemento, madera, baldosas o superficies sintéticas, sin deteriorarse ni perder agarre.",
    gradient: "from-emerald-500 to-teal-500",
    tag: "Versatilidad",
  },
  {
    icon: Footprints,
    title: "Compatible con tu zapatilla",
    description:
      "Se adapta a la mayoría de modelos de zapatilla deportiva sin modificaciones. Simplemente retiras la plantilla original y colocas tu V-Step.",
    gradient: "from-amber-500 to-yellow-400",
    tag: "Compatibilidad",
  },
  {
    icon: Sliders,
    title: "Fácil de usar y limpiar",
    description:
      "Colocación, remoción y limpieza en segundos, sin herramientas ni conocimientos especiales. Diseñada para encajar en tu rutina deportiva.",
    gradient: "from-orange-600 to-red-500",
    tag: "Facilidad",
  },
  {
    icon: Gem,
    title: "Accesible y duradera",
    description:
      "Una alternativa económica al calzado especializado. Materiales EVA, viscoelástico y caucho seleccionados para mantener sus propiedades durante toda la temporada.",
    gradient: "from-violet-500 to-purple-600",
    tag: "Valor",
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
            Propuesta de Valor
          </span>
          <h2
            id="benefits-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Lo que V-Step{" "}
            <span className="text-gradient-brand">hace por ti</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Cada beneficio está pensado para que entrenes más, te lastimes
            menos y disfrutes el voleibol como mereces.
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
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${b.gradient} flex items-center justify-center text-white shadow-lg shrink-0`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-slate-600 bg-slate-800 px-2 py-1 rounded-full">
                    {b.tag}
                  </span>
                </div>
                <div>
                  <h3 className="font-black text-white text-lg mb-1.5">{b.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{b.description}</p>
                </div>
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
