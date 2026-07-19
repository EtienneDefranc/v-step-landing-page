"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Footprints, Zap, DollarSign } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const features = [
  {
    icon: Layers,
    title: "Diseño modular en 3 capas",
    description:
      "Material viscoelástico (absorción), espuma EVA de alta densidad (amortiguación y ligereza) y base de caucho antideslizante (estabilidad y agarre). Cada capa cumple una función específica.",
  },
  {
    icon: Zap,
    title: "Absorción inteligente de impacto",
    description:
      "El material viscoelástico distribuye estratégicamente las fuerzas generadas durante saltos y aterrizajes, reduciendo el estrés sobre tobillos, rodillas y articulaciones.",
  },
  {
    icon: Footprints,
    title: "Compatible con tu calzado actual",
    description:
      "V-Step viene con tallas estándar y líneas de recorte para adaptarse a diferentes modelos de zapatilla deportiva. No necesitas comprar calzado nuevo.",
  },
  {
    icon: DollarSign,
    title: "Accesible y de bajo costo",
    description:
      "Fabricada con materiales de alta calidad disponibles en el mercado nacional. Una solución real y económica frente al calzado especializado de alto costo.",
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
              La Solución
            </span>
            <h2
              id="solution-heading"
              className="text-3xl sm:text-4xl font-black text-white mb-6 leading-tight"
            >
              <span className="text-gradient-brand">V-Step:</span> la suela
              interna modular para voleibol amateur
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-5">
              <strong className="text-white">V-Step</strong> surge como respuesta
              directa a la necesidad de los jugadores amateurs de voleibol de
              contar con protección articular accesible, sin tener que invertir
              en calzado especializado de alto costo.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Su diseño incorpora materiales de absorción de energía distribuidos
              estratégicamente en las zonas de mayor carga del pie, con especial
              atención al talón y el metatarso — los puntos de mayor impacto en
              los movimientos de voleibol.
            </p>

            {/* Value statement box */}
            <div className="rounded-2xl bg-orange-500/10 border border-orange-500/20 p-6">
              <p className="text-orange-200 font-medium text-sm leading-relaxed">
                🏐 <strong>Propuesta de valor:</strong> V-Step permite que los
                jugadores amateurs de voleibol entrenen y compitan con mayor
                comodidad y menor impacto en sus articulaciones mediante una
                suela interna modular de absorción de energía, accesible,
                adaptable y fácil de usar.
              </p>
            </div>
          </motion.div>

          {/* Right: feature list */}
          <motion.ul
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
            className="flex flex-col gap-4 list-none"
            aria-label="Características de V-Step"
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.li
                  key={f.title}
                  variants={itemVariants}
                  className="card-hover flex items-start gap-4 p-5 rounded-2xl border border-slate-800 bg-slate-900"
                >
                  <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-500/20">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-black text-white mb-1">{f.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
                  </div>
                </motion.li>
              );
            })}

            <motion.li variants={itemVariants} className="list-none">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl gradient-brand text-white font-black shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all duration-200"
                aria-label="Pedir mi V-Step por WhatsApp"
              >
                Quiero mi V-Step
              </a>
            </motion.li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
