"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Sliders, Footprints, Zap } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const benefits = [
  {
    icon: Sliders,
    title: "Configuración personalizada",
    description:
      "Cuéntanos tu deporte, tipo de pisada y molestias. Nosotros diseñamos tu plantilla a medida.",
  },
  {
    icon: Footprints,
    title: "Soporte exacto para tu pie",
    description:
      "El soporte de arco, el talón y la puntera se ajustan a las necesidades biomecánicas de tu pie.",
  },
  {
    icon: Zap,
    title: "Materiales de alto rendimiento",
    description:
      "Usamos materiales EVA y espuma de memoria seleccionados para máxima amortiguación y durabilidad.",
  },
  {
    icon: MessageCircle,
    title: "Proceso simple por WhatsApp",
    description:
      "Sin formularios complicados. Un asesor te guía por WhatsApp y en pocos pasos tienes tu plantilla lista.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Solution() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="solucion"
      className="section-padding bg-slate-950"
      aria-labelledby="solution-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
              Nuestra Solución
            </span>
            <h2
              id="solution-heading"
              className="text-3xl sm:text-4xl font-black text-white mb-6 leading-tight"
            >
              La plantilla que se adapta{" "}
              <span className="text-gradient-brand">a tu rendimiento</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              <strong className="text-white">FlexSole</strong> fabrica plantillas
              deportivas diseñadas según las características únicas de tu pie y
              tu deporte. Cada plantilla es el resultado de una conversación con
              nuestros asesores para entender exactamente qué necesitas.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Ya sea que juegues voleibol, entrenes en el gym o simplemente
              camines mucho, hay una plantilla FlexSole pensada para ti.
            </p>

            {/* Highlight box */}
            <div className="rounded-2xl bg-orange-500/10 border border-orange-500/20 p-6">
              <p className="text-orange-200 font-medium text-sm leading-relaxed">
                🏐 <strong>Especial para voleibolistas:</strong> Nuestras
                plantillas están diseñadas para absorber el impacto de los
                saltos repetitivos, darte estabilidad lateral en los desplazamientos
                y mantener tu pie fresco durante todo el partido.
              </p>
            </div>
          </motion.div>

          {/* Right: benefit list */}
          <motion.ul
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
            className="flex flex-col gap-4 list-none"
            aria-label="Características de la solución FlexSole"
          >
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <motion.li
                  key={b.title}
                  variants={itemVariants}
                  className="card-hover flex items-start gap-4 p-5 rounded-2xl border border-slate-800 bg-slate-900 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-500/20">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-black text-white mb-1">{b.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{b.description}</p>
                  </div>
                </motion.li>
              );
            })}

            {/* CTA inline */}
            <motion.li variants={itemVariants} className="list-none">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl gradient-brand text-white font-black shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all duration-200"
                aria-label="Personalizar plantilla ahora por WhatsApp"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Quiero mi plantilla personalizada
              </a>
            </motion.li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
