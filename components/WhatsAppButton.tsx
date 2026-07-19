"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.93 }}
      // bottom-20 on mobile keeps it above system nav bars; sm:bottom-6 restores normal position
      className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-green-500 text-white shadow-xl shadow-green-500/40 hover:bg-green-400 transition-colors duration-200"
      aria-label="Contactar con V-Step por WhatsApp"
    >
      <MessageCircle size={24} aria-hidden="true" />
      {/* Pulse ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping"
      />
    </motion.a>
  );
}
