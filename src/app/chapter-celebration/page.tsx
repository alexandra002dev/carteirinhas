"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { BookCheck, ArrowRight, Share2, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { formatBookName } from "@/utils/formatBookName";

export default function ChapterCelebration() {
  const searchParams = useSearchParams();
  const finishedBook = searchParams.get("book") || "";
  const nextBook = searchParams.get("next") || "";

  useEffect(() => {
    // Confetes mais leves e coloridos para cada livro
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f97316", "#3b82f6", "#10b981"],
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white border border-stone-100 rounded-[3rem] p-8 shadow-xl text-center"
      >
        {/* Ícone de Conclusão */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-50 rounded-3xl mb-6">
          <BookCheck className="w-10 h-10 text-orange-500" />
        </div>

        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-orange-600 mb-2">
          Livro Concluído!
        </h2>
        <h1 className="text-4xl font-bold text-stone-900 mb-4">
          {formatBookName(finishedBook)}
        </h1>

        <p className="text-stone-500 mb-8 leading-relaxed">
          Você finalizou todos os capítulos de {formatBookName(finishedBook)}.
          Sua constância na leitura é um passo valioso no seu crescimento.
        </p>

        {/* Ações */}
        <div className="space-y-3">
          {nextBook && (
            <Link href={`/leitura/${nextBook}/1`}>
              <button className="w-full py-5 bg-stone-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all active:scale-95">
                LER {formatBookName(nextBook).toUpperCase()}
                <ArrowRight size={18} />
              </button>
            </Link>
          )}

          <Link href="/dashboard">
            <button className="w-full py-4 bg-stone-100 text-stone-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-stone-200 transition-all">
              <LayoutDashboard size={18} />
              VOLTAR AO MAPA
            </button>
          </Link>

          <button className="w-full py-4 text-stone-400 font-bold text-sm flex items-center justify-center gap-2 hover:text-orange-500 transition-colors">
            <Share2 size={16} />
            Compartilhar progresso
          </button>
        </div>
      </motion.div>
    </div>
  );
}
