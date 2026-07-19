"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Qué materiales tiene la suela V-Step?",
    answer:
      "V-Step está fabricada con tres capas específicas: (1) material viscoelástico, que absorbe y distribuye el impacto de saltos y aterrizajes; (2) espuma EVA de alta densidad, que aporta amortiguación, ligereza y resistencia a la compresión; y (3) base de caucho de alta densidad, que brinda agarre, estabilidad y resistencia al desgaste en diferentes superficies.",
  },
  {
    question: "¿Para qué tipo de jugador está diseñada V-Step?",
    answer:
      "V-Step está diseñada específicamente para jugadores amateurs de voleibol que practican en canchas de cemento, madera, baldosa o superficies sintéticas, y que experimentan molestias o fatiga en tobillos, rodillas o pies durante sus entrenamientos. También es útil para deportistas recreativos que buscan mayor comodidad sin invertir en calzado especializado costoso.",
  },
  {
    question: "¿Se adapta a mi zapatilla actual?",
    answer:
      "Sí. V-Step viene con tallas estándar y líneas de recorte incorporadas para ajustarse a la mayoría de modelos de zapatilla deportiva. Simplemente retiras la plantilla original de tu calzado y colocas la V-Step. El proceso no requiere herramientas ni conocimientos especiales.",
  },
  {
    question: "¿Funciona en cemento? ¿Y en madera o sintético?",
    answer:
      "Sí. V-Step mantiene sus propiedades de amortiguación y agarre en cemento, madera, baldosa y superficies sintéticas. Los materiales seleccionados conservan su rendimiento independientemente del tipo de cancha donde entrenes.",
  },
  {
    question: "¿Cuánto tiempo duran las plantillas V-Step?",
    answer:
      "Los materiales de V-Step están seleccionados para conservar sus propiedades durante toda la temporada deportiva con uso regular. El EVA de alta densidad y el caucho mantienen su estructura y capacidad de amortiguación por más tiempo que las plantillas genéricas de fábrica. La duración exacta varía según la intensidad de uso.",
  },
  {
    question: "¿Cómo hago mi pedido?",
    answer:
      "Todo el proceso es por WhatsApp. Haz clic en el botón de contacto, indícanos tu talla de calzado, el deporte que practicas y cualquier molestia específica que tengas. Un asesor te atenderá, te dará la cotización y coordinará la entrega directamente contigo. Sin formularios ni intermediarios.",
  },
];

function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-slate-700/50 rounded-2xl bg-slate-800/40 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-700/30 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className="font-bold text-white text-base">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 text-orange-400"
          aria-hidden="true"
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
          >
            <p className="px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-slate-700/50 pt-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section-padding bg-slate-950"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
            Preguntas Frecuentes
          </span>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-black text-white mb-4"
          >
            Todo lo que necesitas{" "}
            <span className="text-gradient-brand">saber sobre V-Step</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Respondemos las dudas más comunes antes de tu pedido.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-3"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
