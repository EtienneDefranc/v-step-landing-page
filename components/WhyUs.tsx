"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gem, MessageCircle, Zap, Award, Repeat, Heart } from "lucide-react";

const reasons = [
  {
    icon: Gem,
    title: "Materiales premium",
    description:
      "Trabajamos solo con materiales de calidad comprobada: EVA de alta densidad, espuma viscoelástica y tejidos transpirables.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: MessageCircle,
    title: "Atención personalizada",
    description:
      "Un asesor real te acompaña durante todo el proceso. No bots, no formularios genéricos. Tú hablas con una persona.",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    icon: Zap,
    title: "Proceso ágil",
    description:
      "Sin turnos, sin esperas. Cotización en el mismo día y entrega en plazos acordados directamente contigo.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Award,
    title: "Calidad garantizada",
    description:
      "Si tu plantilla no cumple tus expectativas, la revisamos y ajustamos hasta que quedes conforme.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Repeat,
    title: "Seguimiento post-entrega",
    description:
      "Después de recibir tu plantilla, te hacemos seguimiento para asegurarnos de que funciona perfectamente.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Heart,
    title: "Enfocados en el deportista",
    description:
      "Amamos el deporte. Sabemos lo que significa entrenar duro y queremos que tu calzado nunca sea el problema.",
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
            ¿Por qué FlexSole?
          </span>
          <h2
            id="whyus-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Calidad, velocidad y{" "}
            <span className="text-gradient-brand">trato humano</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Somos un emprendimiento deportivo apasionado por el rendimiento y
            la comodidad. Cada plantilla es importante para nosotros.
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
