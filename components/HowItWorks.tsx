"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Ruler, Package, Footprints } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Escríbenos por WhatsApp",
    description:
      "Contáctanos con un mensaje. Un asesor te responde para iniciar el proceso y resolver todas tus dudas sobre el producto.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Cuéntanos tu talla y uso",
    description:
      "Indícanos tu talla de calzado, el deporte que practicas y las molestias que tienes. Con esa información configuramos tu V-Step.",
  },
  {
    number: "03",
    icon: Package,
    title: "Recibe tu V-Step",
    description:
      "Fabricamos tu suela modular con los materiales seleccionados y la enviamos lista para colocarla en tu zapatilla favorita.",
  },
  {
    number: "04",
    icon: Footprints,
    title: "Entrena con protección real",
    description:
      "Siente la diferencia desde el primer entrenamiento: menos impacto, más comodidad, mejor estabilidad en cada salto y aterrizaje.",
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
            Tu V-Step en{" "}
            <span className="text-gradient-brand">4 pasos simples</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Todo el proceso es directo y sencillo, sin filas ni trámites.
            Hablamos contigo por WhatsApp y coordinamos la entrega.
          </p>
        </motion.div>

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

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center mt-16"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full gradient-brand text-white font-black text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 transition-all duration-200"
            aria-label="Empezar el proceso de pedido por WhatsApp"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Empezar ahora por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
