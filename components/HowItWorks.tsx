"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MessageSquare,
  CalendarCheck,
  FlaskConical,
  ClipboardList,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Solicita información",
    description:
      "Contáctanos por WhatsApp o completa el formulario. Nuestro equipo te responderá a la brevedad para resolver todas tus dudas.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Agenda una evaluación",
    description:
      "Coordina una consulta inicial con nuestros especialistas para evaluar tu caso y determinar el perfil de análisis más adecuado.",
  },
  {
    number: "03",
    icon: FlaskConical,
    title: "Obtén tu muestra",
    description:
      "Se realiza una simple extracción de sangre de forma ambulatoria. Sin cirugía, sin anestesia, sin hospitalización.",
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Recibe orientación especializada",
    description:
      "Recibirás los resultados con una explicación detallada por parte de nuestro equipo médico y científico.",
  },
];

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.8, ease: "easeOut" as const, delay: 0.3 } },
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
      className="section-padding bg-white"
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
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-4">
            ¿Cómo Funciona?
          </span>
          <h2
            id="how-heading"
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
          >
            Cuatro pasos hacia un{" "}
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              diagnóstico oportuno
            </span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Hemos diseñado un proceso simple y acompañado para que puedas
            acceder a tecnología de vanguardia sin complicaciones.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-slate-100"
          >
            <motion.div
              variants={lineVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="h-full w-full origin-left gradient-blue opacity-40 rounded-full"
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
                  <div className="relative z-10 w-20 h-20 rounded-2xl gradient-blue flex items-center justify-center text-white shadow-lg shadow-blue-100">
                    <Icon size={30} aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-blue-200 text-blue-600 text-xs font-bold flex items-center justify-center shadow-sm">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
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
