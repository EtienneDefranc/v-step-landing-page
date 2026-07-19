"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Sliders, Package, Footprints } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Escríbenos por WhatsApp",
    description:
      "Contáctanos con un simple mensaje. Un asesor te responde en menos de 24 horas para comenzar el proceso de personalización.",
  },
  {
    number: "02",
    icon: Sliders,
    title: "Cuéntanos tus necesidades",
    description:
      "Tu deporte, tipo de pisada, número de pie y cualquier molestia que tengas. Mientras más detalles, mejor será tu plantilla.",
  },
  {
    number: "03",
    icon: Package,
    title: "Recibe tu plantilla",
    description:
      "Fabricamos tu plantilla con los materiales seleccionados para tu perfil. La recibes lista para usar en tu calzado deportivo.",
  },
  {
    number: "04",
    icon: Footprints,
    title: "Entrena diferente",
    description:
      "Siente la diferencia desde el primer uso: mayor comodidad, mejor soporte y menos fatiga en cada entrenamiento.",
  },
];

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: "easeOut" as const, delay: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.15 },
  }),
};

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="como-funciona"
      className="section-padding bg-slate-950"
      aria-labelledby="how-heading"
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
            ¿Cómo Funciona?
          </span>
          <h2
            id="how-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Tu plantilla en{" "}
            <span className="text-gradient-brand">4 pasos simples</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Sin visitas a tiendas, sin complicaciones. Todo el proceso lo
            hacemos contigo directamente por WhatsApp.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-slate-800"
          >
            <motion.div
              variants={lineVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="h-full w-full origin-left gradient-brand opacity-60 rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.number}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  className="relative flex flex-col items-center text-center gap-4"
                  aria-label={`Paso ${step.number}: ${step.title}`}
                >
                  {/* Icon circle */}
                  <div className="relative z-10 w-20 h-20 rounded-2xl gradient-brand flex items-center justify-center text-white shadow-xl shadow-orange-500/20">
                    <Icon size={30} aria-hidden="true" />
                    <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-slate-900 border-2 border-orange-500 text-orange-400 text-xs font-black flex items-center justify-center shadow">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-black text-white text-lg mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
