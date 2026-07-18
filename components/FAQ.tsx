"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Qué es una biopsia líquida?",
    answer:
      "Es una técnica diagnóstica no invasiva que analiza material biológico —como ADN tumoral circulante (ctDNA), células tumorales circulantes (CTCs) y exosomas— presente en la sangre u otros fluidos corporales. Permite detectar y monitorear enfermedades sin necesidad de biopsias de tejido convencionales.",
  },
  {
    question: "¿Es dolorosa la biopsia líquida?",
    answer:
      "No. El procedimiento consiste únicamente en una extracción de sangre venosa rutinaria, igual a cualquier análisis de laboratorio convencional. No se requiere anestesia, incisiones ni tiempo de recuperación.",
  },
  {
    question: "¿Qué enfermedades puede ayudar a detectar?",
    answer:
      "La biopsia líquida es especialmente útil en oncología para la detección, seguimiento y evaluación de respuesta al tratamiento en cánceres como pulmón, colon, mama, próstata, entre otros. También tiene aplicaciones en el seguimiento de trasplantes y en el diagnóstico de enfermedades genéticas.",
  },
  {
    question: "¿En cuánto tiempo obtengo resultados?",
    answer:
      "El tiempo varía según el tipo de análisis, pero en general los resultados pueden estar disponibles en un plazo estimado de 24 a 72 horas desde la recepción de la muestra, dependiendo del panel de biomarcadores solicitado.",
  },
  {
    question: "¿Cómo solicito información o una evaluación?",
    answer:
      "Puedes contactarnos directamente por WhatsApp haciendo clic en cualquiera de los botones de contacto en esta página. Nuestro equipo te responderá para orientarte y coordinar una evaluación inicial personalizada.",
  },
  {
    question: "¿Este servicio reemplaza a mi médico tratante?",
    answer:
      "No. LiquidDx ofrece un análisis de apoyo diagnóstico basado en biomarcadores moleculares. Los resultados siempre deben ser interpretados e integrados por el médico tratante del paciente dentro de su contexto clínico completo.",
  },
];

function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-slate-100 rounded-2xl bg-white overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-slate-800 text-base">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 text-blue-500"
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
            <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">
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
      className="section-padding bg-white"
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
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-4">
            Preguntas Frecuentes
          </span>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
          >
            Resolvemos tus{" "}
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              dudas
            </span>
          </h2>
          <p className="text-slate-500 text-lg">
            ¿Tienes preguntas? Aquí encontrarás las respuestas más comunes.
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
