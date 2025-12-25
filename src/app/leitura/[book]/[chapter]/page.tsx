"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Type,
  BookOpen,
  Sparkles,
  MoreHorizontal,
  Zap,
} from "lucide-react";
import { formatBookName } from "@/utils/formatBookName";
import { BIBLE_BOOKS_ORDER, BIBLE_MAPPING } from "@/utils/bible";
import confetti from "canvas-confetti";
import { BookCompleteModal } from "../../_components/bookCompleteModal";

// Tipos
type Verse = { verse: number; text: string };

export default function LeituraPage() {
  const params = useParams();
  const router = useRouter();
  const book = params.book as string;
  const chapter = params.chapter as string;
  const [showBookModal, setShowBookModal] = useState(false);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState(18);
  const [showSettings, setShowSettings] = useState(false);

  // Barra de Progresso Superior
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const loadingRef = useRef(false);
  useEffect(() => {
    if (loadingRef.current) return; // Se já estiver carregando, aborta a segunda chamada
    loadingRef.current = true;
    loadContent();
    window.scrollTo(0, 0);
  }, [book, chapter]);

  async function loadContent() {
    setLoading(true);
    try {
      // Fetch Bíblia
      const resBible = await fetch(`/api/bible/${book}/${chapter}`);
      if (!resBible.ok) throw new Error("Falha ao carregar bíblia");
      const bibleData = await resBible.json();
      setVerses(bibleData.verses);

      // Fetch Insights
      const versesText = bibleData.verses
        .map((v: Verse) => `${v.verse}. ${v.text}`)
        .join("\n");
      const resInsights = await fetch("/api/insight/generate", {
        method: "POST",
        body: JSON.stringify({ reference: `${book} ${chapter}`, versesText }),
      });
      const gen = await resInsights.json();
      const raw = gen.raw || gen.insight || "";
      if (raw.length > 0) {
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            // Limpeza e parse do JSON
            const cleanJson = jsonMatch[0].replace(/[\u0000-\u001F]+/g, "");
            setInsights(JSON.parse(cleanJson));
          } catch (parseErr) {
            console.error("Erro no formato do JSON da IA:", parseErr);
          }
        }
      } else {
        console.warn("A IA não retornou nenhum insight para este capítulo.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handlePrevChapter = async () => {
    const chapterNum = parseInt(String(chapter));
    const currentBook = String(book).toLowerCase();

    if (chapterNum > 1) {
      const prevChapter = chapterNum - 1;
      await fetch("/api/progress/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ book: currentBook, chapter: prevChapter }),
      });
      router.push(`/leitura/${currentBook}/${prevChapter}`);
    } else {
      const currentIndex = BIBLE_BOOKS_ORDER.indexOf(currentBook);
      const prevBook = BIBLE_BOOKS_ORDER[currentIndex - 1];

      if (prevBook) {
        const prevBookTotalChapters = BIBLE_MAPPING[prevBook];

        // CORREÇÃO AQUI: Estava salvando 'currentBook', mude para 'prevBook'
        await fetch("/api/progress/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            book: prevBook, // Antes estava currentBook
            chapter: prevBookTotalChapters,
          }),
        });

        router.push(`/leitura/${prevBook}/${prevBookTotalChapters}`);
      }
    }
  };
  const handleNextChapter = async () => {
    const chapterNum = parseInt(String(chapter));
    const currentBook = String(book).toLowerCase();
    // Salvar Progresso
    await fetch("/api/progress/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ book: currentBook, chapter: chapterNum }),
    });

    // Confete Sutil
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#F97316", "#fbbf24"],
      disableForReducedMotion: true,
    });

    const totalChapters = BIBLE_MAPPING[currentBook];

    // setTimeout(() => {
    if (chapterNum < totalChapters) {
      const nextChapter = chapterNum + 1;
      await fetch("/api/progress/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ book: currentBook, chapter: nextChapter }),
      });
      router.push(`/leitura/${currentBook}/${chapterNum + 1}`);
    } else {
      const nextBook =
        BIBLE_BOOKS_ORDER[BIBLE_BOOKS_ORDER.indexOf(currentBook) + 1];
      // if (nextBook) router.push(`/leitura/${nextBook}/1`);
      if (nextBook) {
        await fetch("/api/progress/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ book: nextBook, chapter: 1 }),
        });
        // 1. Mostra o Modal

        setShowBookModal(true);

        // 2. Confete de celebração
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });

        // 3. Aguarda 3 segundos e vai para o próximo livro
        setTimeout(() => {
          setShowBookModal(false);

          router.push(`/leitura/${nextBook}/1`);
        }, 5000);
      } else router.push("/bible-celebration");
    }
    // }, 600);
  };

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFBF7]">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-6"
        >
          <BookOpen size={48} className="text-orange-400" />
        </motion.div>
        <p className="font-serif text-slate-500 italic text-lg">
          Preparando seu café espiritual...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1a1a1a]">
      <AnimatePresence>
        {showBookModal && <BookCompleteModal bookName={book} />}
      </AnimatePresence>
      {/* BARRA DE PROGRESSO */}
      <div className="fixed top-0 left-0 right-0 h-1.5 z-[60] bg-slate-100">
        <motion.div
          className="h-full bg-orange-500 origin-left"
          style={{ scaleX }}
        />
      </div>

      {/* HEADER (Vidro) */}
      <header className="fixed top-0 inset-x-0 h-16 bg-[#FDFCF8]/80 backdrop-blur-xl z-50 border-b border-stone-200/50 flex items-center justify-between px-4 transition-all">
        <button
          onClick={() => router.push("/dashboard")}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-100 text-stone-500 transition-colors"
        >
          <X size={22} />
        </button>

        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.15em] text-orange-600/80">
            {formatBookName(book)}
          </span>
          <span className="font-serif text-lg font-bold text-stone-800 leading-none">
            Capítulo {chapter}
          </span>
        </div>

        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
            showSettings ? "bg-stone-200 text-stone-800" : "text-stone-400"
          }`}
        >
          <MoreHorizontal size={22} />
        </button>
      </header>

      {/* MENU DE CONFIGURAÇÕES */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 right-4 z-50 bg-white rounded-2xl shadow-xl border border-stone-100 p-4 w-64"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-stone-400 uppercase">
                Tamanho da Fonte
              </span>
              <span className="text-xs font-bold text-stone-800">
                {fontSize}px
              </span>
            </div>
            <div className="flex items-center gap-2 bg-stone-50 p-1 rounded-xl">
              <button
                onClick={() => setFontSize((f) => Math.max(14, f - 1))}
                className="flex-1 p-2 hover:bg-white rounded-lg shadow-sm transition-all"
              >
                <Type size={14} />
              </button>
              <button
                onClick={() => setFontSize((f) => Math.min(28, f + 1))}
                className="flex-1 p-2 hover:bg-white rounded-lg shadow-sm transition-all"
              >
                <Type size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTEÚDO */}
      <main className="max-w-2xl mx-auto pt-28 pb-40 px-5">
        {/* Intro Card */}
        {insights?.introduction && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 bg-white p-6 rounded-3xl border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
          >
            <div className="flex items-center gap-2 mb-3 opacity-80">
              <div className="bg-orange-100 p-1.5 rounded-lg">
                <Sparkles size={16} className="text-orange-600" />
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-stone-500">
                Introdução
              </span>
            </div>
            <p className="font-serif text-stone-700 italic leading-relaxed text-md md:text-base">
              {insights.introduction}
            </p>
          </motion.div>
        )}

        {/* FEED DE VERSÍCULOS + INSIGHTS */}
        <div className="space-y-8">
          {verses.map((v, index) => {
            const pv = insights?.per_verse?.[String(v.verse)];

            return (
              <motion.div
                key={v.verse}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -50px 0px" }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-[1.5rem] shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-stone-100 overflow-hidden"
              >
                {/* 1. O Versículo */}
                <div className="p-5 md:p-6 pb-2">
                  <div className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-stone-100 rounded-full text-xs font-black text-stone-500 mt-1">
                      {v.verse}
                    </span>
                    <p
                      style={{ fontSize }}
                      className="font-serif leading-[1.7] text-stone-800"
                    >
                      {v.text}
                    </p>
                  </div>
                </div>

                {/* 2. Os Insights (Sempre visíveis, estilo 'Footer do Card') */}
                {(pv?.insight || pv?.application) && (
                  <div className="mt-2 bg-stone-50/80 border-t border-stone-100 p-5 space-y-4">
                    {pv.insight && (
                      <div className="flex gap-3">
                        <div className="mt-1 flex-shrink-0">
                          <BookOpen size={16} className="text-blue-500" />
                        </div>
                        <div>
                          <h4 className="text-[10px] font-black uppercase text-blue-900/40 mb-1">
                            Entendimento
                          </h4>
                          <p className="text-lg text-stone-600 font-medium leading-relaxed">
                            {pv.insight}
                          </p>
                        </div>
                      </div>
                    )}

                    {pv.application && (
                      <div className="flex gap-3">
                        <div className="mt-1 flex-shrink-0">
                          <Zap size={16} className="text-emerald-500" />
                        </div>
                        <div>
                          <h4 className="text-[10px] font-black uppercase text-emerald-900/40 mb-1">
                            Prática
                          </h4>
                          <p className="text-lg text-stone-600 font-medium leading-relaxed">
                            {pv.application}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Ações Rápidas */}
                    {/* <div className="flex justify-end gap-2 pt-2 border-t border-stone-200/50">
                      <button className="p-2 text-stone-400 hover:text-orange-500 hover:bg-white rounded-lg transition-all">
                        <Share2 size={16} />
                      </button>
                      <button className="p-2 text-stone-400 hover:text-orange-500 hover:bg-white rounded-lg transition-all">
                        <Bookmark size={16} />
                      </button>
                    </div> */}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* DOCK NAVEGAÇÃO */}
      <div className="fixed bottom-0 inset-x-0 p-6 z-50 pointer-events-none flex justify-center">
        <div className="pointer-events-auto shadow-2xl bg-white/95 backdrop-blur-xl border border-stone-100 rounded-[2.5rem] p-2 pr-3 flex items-center gap-4 transition-transform hover:scale-[1.01]">
          <button
            onClick={handlePrevChapter}
            className="w-12 h-12 rounded-full flex items-center justify-center text-stone-400 hover:bg-stone-50 hover:text-stone-600 transition-all"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="h-6 w-px bg-stone-200" />

          <button
            onClick={handleNextChapter}
            className="pl-6 pr-8 h-12 bg-stone-900 hover:bg-black text-white rounded-[2rem] flex items-center justify-center gap-3 font-bold text-sm transition-all active:scale-95 group shadow-lg shadow-stone-500/20"
          >
            Próximo Capítulo
            <ChevronRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

// Loading Minimalista
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] flex flex-col items-center justify-center gap-6">
      <div className="relative w-16 h-16">
        <motion.span className="absolute inset-0 border-4 border-stone-100 rounded-full" />
        <motion.span
          className="absolute inset-0 border-4 border-orange-500 rounded-full border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />
      </div>
      <p className="text-stone-300 font-bold text-xs tracking-[0.3em] uppercase animate-pulse">
        Carregando...
      </p>
    </div>
  );
}
