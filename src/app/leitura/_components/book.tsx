"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BookProps {
  bibleData: any;
  book: string;
  chapter: string;
}

export function Book({ bibleData, book, chapter }: BookProps) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<any>(null);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/insights/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: `${book} ${chapter}`,
          versesText: bibleData.text,
        }),
      });
      const data = await response.json();
      const parsed =
        typeof data.insight === "string"
          ? JSON.parse(data.insight)
          : data.insight;
      setInsights(parsed);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto pb-32 bg-[#F8F6F0] min-h-screen font-sans">
      {/* HEADER ESTILO DUOLINGO */}
      <header className="sticky top-0 z-50 bg-[#F8F6F0] border-b-2 border-gray-200 px-6 py-4 flex flex-col items-center">
        <h1 className="text-[#4A433D] text-lg font-black uppercase tracking-wider">
          {book} {chapter}
        </h1>
        <p className="text-[#878581] text-sm font-bold">
          📖 Guia de Estudo Bíblico
        </p>
      </header>

      <main className="px-5 py-8 space-y-6">
        {/* CARD DE INTRODUÇÃO */}
        {insights?.introduction && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#DDF4FF] border-b-4 border-[#84D7FB] p-6 rounded-3xl shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 bg-[#1CB0F6] rounded-xl flex items-center justify-center text-xl">
                📚
              </span>
              <h2 className="text-[#1CB0F6] font-black text-xl">Introdução</h2>
            </div>
            <p className="text-[#1A4D6D] leading-relaxed font-medium">
              {insights.introduction}
            </p>
          </motion.div>
        )}

        {/* LISTA DE VERSÍCULOS + INSIGHTS */}
        {bibleData.verses.map((v: any, index: number) => {
          const pv = insights?.per_verse?.[String(v.number)];

          return (
            <motion.div
              key={v.number}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="space-y-3"
            >
              {/* Card do Versículo */}
              <div className="bg-white border-b-4 border-gray-200 p-5 rounded-3xl flex gap-4">
                <div className="min-w-[40px] h-10 bg-[#FFC800] border-b-4 border-[#E5A500] rounded-xl flex items-center justify-center text-white font-black">
                  {v.number}
                </div>
                <p className="text-[#4A433D] text-lg leading-relaxed font-medium">
                  {v.text}
                </p>
              </div>

              {/* Insights Dinâmicos (aparecem se existirem) */}
              {pv && (
                <div className="ml-4 space-y-3">
                  {pv.insight && (
                    <div className="bg-[#DDF4FF] border-b-4 border-[#1CB0F6] p-4 rounded-2xl flex gap-3">
                      <span>💡</span>
                      <div>
                        <p className="text-[#1CB0F6] font-black text-xs uppercase tracking-widest">
                          Insight
                        </p>
                        <p className="text-[#1A4D6D] font-medium">
                          {pv.insight}
                        </p>
                      </div>
                    </div>
                  )}
                  {pv.application && (
                    <div className="bg-[#D7FFB8] border-b-4 border-[#58CC02] p-4 rounded-2xl flex gap-3">
                      <span>✨</span>
                      <div>
                        <p className="text-[#58CC02] font-black text-xs uppercase tracking-widest">
                          Aplicação
                        </p>
                        <p className="text-[#2D4A1F] font-medium">
                          {pv.application}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </main>

      {/* BOTÃO FLUTUANTE DE AÇÃO */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t-2 border-gray-200 flex justify-center">
        <button
          onClick={generateInsight}
          disabled={loading || insights}
          className={`
            w-full max-w-md py-4 rounded-2xl font-black text-white tracking-widest transition-all
            ${
              insights
                ? "bg-gray-300 border-b-0"
                : "bg-[#58CC02] border-b-8 border-[#46A302] hover:brightness-110 active:border-b-0 active:translate-y-2"
            }
          `}
        >
          {loading
            ? "ESTUDANDO..."
            : insights
            ? "CONCLUÍDO ✨"
            : "GERAR INSIGHTS"}
        </button>
      </footer>
    </div>
  );
}
