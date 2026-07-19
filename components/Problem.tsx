"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BoneIcon, BatteryLow, AlertCircle } from "lucide-react";

const problems = [
  {
    icon: BoneIcon,
    title: "Impacto repetitivo en las articulaciones",
    description:
      "Cada salto y aterrizaje en voleibol genera fuerzas de hasta 3 veces tu peso corporal sobre tobillos, rodillas y caderas. Sin amortiguación adecuada, el impacto acumulado genera desgaste, inflamación y dolor crónico en los jugadores amateurs.",
    color: "text-red-400",
    bg: "bg-red-950/40",
    border: "border-red-800/40",
    iconBg: "bg-red-500/10",
  },
  {
    icon: BatteryLow,
    title: "Fatiga prematura y bajo rendimiento",
    description:
      "Las plantillas genéricas de fábrica no distribuyen correctamente la presión del pie. Esto se traduce en fatiga muscular prematura durante los entrenamientos, menor tiempo de juego efectivo y recuperaciones más lentas entre sesiones.",
    color: "text-yellow-400",
    bg: "bg-yellow-950/40",
    border: "border-yellow-700/40",
    iconBg: "bg-yellow-400/10",
  },
  {
    icon: AlertCircle,
    title: "Calzado especializado fuera del alcance",
    description:
      "El calzado deportivo de alto rendimiento con absorción profesional de impacto puede costar más de $150. Para la mayoría de jugadores amateurs, esto no es una opción viable, obligándolos a entrenar con equipamiento insuficiente.",
    color: "text-orange-400",
    bg: "bg-orange-950/40",
    border: "border-orange-800/40",
    iconBg: "bg-orange-500/10",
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
            Jugar voleibol debería ser disfrute,{" "}
            <span className="text-red-400">no dolor</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Los jugadores amateurs de voleibol enfrentan un problema real: el
            impacto repetitivo sobre canchas duras sin la protección adecuada
            afecta su rendimiento y, a largo plazo, su salud articular.
          </p>
        </motion.div>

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
