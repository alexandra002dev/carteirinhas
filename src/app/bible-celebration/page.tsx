"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Crown, Share2, Home, ScrollText, Sparkles } from "lucide-react";
import Link from "next/link";

export default function BibleGrandFinale() {
  useEffect(() => {
    // Explosão de confetes dourados contínua
    const end = Date.now() + 5 * 1000;
    const colors = ["#FFD700", "#FFFFFF", "#B8860B"];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4 overflow-hidden relative">
      {/* Aurora Dourada de Fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[150px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-2xl w-full"
      >
        <div className="relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-[0_0_50px_rgba(0,0,0,0.5)] text-center overflow-hidden">
          {/* Brilho Animado no Topo */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

          {/* Ícone de Coroa com Animação de Brilho */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-b from-yellow-200 to-yellow-600 rounded-full mb-8 relative"
          >
            <Crown className="w-12 h-12 text-yellow-950" />
            <Sparkles className="absolute -top-2 -right-2 text-yellow-400 animate-pulse" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 mb-6 tracking-tighter">
            JORNADA CONCLUÍDA!
          </h1>

          <p className="text-slate-300 text-xl mb-10 font-medium">
            Do Gênesis ao Apocalipse. <br />
            <span className="text-yellow-500">
              Você leu todos os 1.189 capítulos.
            </span>
          </p>

          {/* Card de Estatística Master */}
          <div className="bg-gradient-to-br from-yellow-500/10 to-transparent rounded-3xl p-8 border border-yellow-500/20 mb-10">
            <div className="flex flex-col items-center">
              <ScrollText className="w-8 h-8 text-yellow-500 mb-2" />
              <p className="text-sm text-yellow-500/60 uppercase font-black tracking-[0.2em]">
                Certificado de Leitura
              </p>
              <h2 className="text-3xl font-bold text-white mt-1">
                BÍBLIA SAGRADA
              </h2>
              <div className="mt-4 flex gap-2">
                <span className="px-3 py-1 bg-yellow-500/20 rounded-full text-[10px] font-bold text-yellow-500 uppercase">
                  Antigo Testamento ✓
                </span>
                <span className="px-3 py-1 bg-yellow-500/20 rounded-full text-[10px] font-bold text-yellow-500 uppercase">
                  Novo Testamento ✓
                </span>
              </div>
            </div>
          </div>

          {/* Ações */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/dashboard">
              <button className="w-full h-16 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-200 transition-all active:scale-95">
                <Home className="w-5 h-5" />
                VOLTAR AO INÍCIO
              </button>
            </Link>

            <button className="w-full h-16 bg-yellow-600 hover:bg-yellow-500 text-white font-black rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-yellow-600/20 active:scale-95">
              <Share2 className="w-5 h-5" />
              COMPARTILHAR VITÓRIA
            </button>
          </div>

          <p className="mt-12 text-slate-500 text-sm font-medium italic">
            "Combati o bom combate, acabei a carreira, guardei a fé."
            <span className="block not-italic font-bold mt-1 text-slate-600 text-xs">
              — 2 Timóteo 4:7
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
