"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Qué es una plantilla deportiva personalizable?",
    answer:
      "Es una plantilla fabricada específicamente según las características de tu pie, tu deporte y tus necesidades. A diferencia de las plantillas genéricas que vienen incluidas en el calzado, las plantillas FlexSole se configuran en cuanto a soporte de arco, densidad, amortiguación y materiales para que se ajusten perfectamente a ti.",
  },
  {
    question: "¿Para qué deportes sirven las plantillas FlexSole?",
    answer:
      "Están diseñadas principalmente para voleibol, pero funcionan excelente para fútbol, baloncesto, running, gym, y uso diario. Durante la conversación con tu asesor, adaptaremos la plantilla al deporte o uso que le vayas a dar.",
  },
  {
    question: "¿Cómo sé qué plantilla necesito?",
    answer:
      "No necesitas saberlo de antemano. Nuestros asesores te hacen preguntas simples: ¿qué deporte practicas?, ¿tienes pie plano, cavo o normal?, ¿dónde sientes molestias? Con esa información configuramos la plantilla ideal para ti.",
  },
  {
    question: "¿Cómo hago el pedido?",
    answer:
      "Por WhatsApp. Haz clic en cualquier botón de contacto de esta página y te llegará un mensaje preescrito. Un asesor real te responderá para iniciar el proceso. Sin formularios, sin correos, sin complicaciones.",
  },
  {
    question: "¿Las plantillas se adaptan a cualquier calzado?",
    answer:
      "Sí. Las fabricamos tomando en cuenta tu número de calzado para que se ajusten correctamente. Simplemente retiras la plantilla original de tu zapato deportivo y colocas la FlexSole. En la mayoría de calzados deportivos esto es muy sencillo.",
  },
  {
    question: "¿Cuánto duran las plantillas?",
    answer:
      "Dependiendo del uso e intensidad del deporte, nuestras plantillas están diseñadas para durar entre 6 y 12 meses en uso regular. Los materiales de alta densidad mantienen sus propiedades de amortiguación mucho más tiempo que las plantillas de fábrica.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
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
            <span className="text-gradient-brand">saber</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Resolvemos tus dudas antes de que empecemos.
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
