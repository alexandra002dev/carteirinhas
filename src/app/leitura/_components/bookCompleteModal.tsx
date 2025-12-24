"use client";

import { motion } from "framer-motion";
import { BookCheck, Sparkles } from "lucide-react";
import { formatBookName } from "@/utils/formatBookName";

export function BookCompleteModal({ bookName }: { bookName: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FDFCF8]/90 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="text-center p-8"
      >
        <div className="inline-flex items-center justify-center w-24 h-24 bg-orange-100 rounded-full mb-6 relative">
          <BookCheck className="w-12 h-12 text-orange-500" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 border-2 border-dashed border-orange-200 rounded-full"
          />
        </div>

        <h2 className="text-orange-600 font-black uppercase tracking-[0.3em] text-xs mb-2">
          Livro Concluído
        </h2>
        <h1 className="text-5xl font-serif font-bold text-stone-900 mb-4">
          {formatBookName(bookName)}
        </h1>
        <div className="flex items-center justify-center gap-2 text-stone-400 font-medium">
          <Sparkles size={16} />
          <span>Preparando o próximo livro...</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
