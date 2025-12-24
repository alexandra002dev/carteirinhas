"use client";

import { motion } from "framer-motion";
import { formatBookName } from "@/utils/formatBookName";
import Link from "next/link";
import { CheckCircle2, Lock, Star } from "lucide-react";
import { BIBLE_BOOKS_ORDER } from "@/utils/bible"; // Importe a ordem oficial
import { useEffect, useRef } from "react";

interface LessonButtonProps {
  title: string;
  index: number;
  isNewTestament: boolean;
  currentBookId: string;
  currentChapter: number;
}

export const LessonButton = ({
  title,
  currentBookId,
  currentChapter,
  index,
  isNewTestament,
}: LessonButtonProps) => {
  const cycleIndex = index % 4;
  const positions = [0, 60, 0, -60];
  const xTranslation = positions[cycleIndex];

  // Lógica de Estados
  const currentIndex = BIBLE_BOOKS_ORDER.indexOf(currentBookId);
  const thisBookIndex = BIBLE_BOOKS_ORDER.indexOf(title);

  const isCompleted = thisBookIndex < currentIndex;
  const isActive = currentBookId === title;
  const isLocked = thisBookIndex > currentIndex;

  // Cores e Temas
  const colorAT = { main: "#E76F51", dark: "#BC482B" };
  const colorNT = { main: "#135bec", dark: "#0b42b1" };
  const colorCompleted = { main: "#22c55e", dark: "#16a34a" }; // Verde para concluídos

  const theme = isCompleted
    ? colorCompleted
    : isNewTestament
    ? colorNT
    : colorAT;
  // 1. Cria a referência para o elemento
  const buttonRef = useRef<HTMLDivElement>(null);
  // Link dinâmico: Concluídos levam ao Cap 1, Ativo ao atual
  const href = isLocked
    ? "#"
    : `/leitura/${title}/${isActive ? currentChapter : 1}`;
  // 3. Efeito para rolar até o botão ativo
  useEffect(() => {
    if (isActive && buttonRef.current) {
      buttonRef.current.scrollIntoView({
        behavior: "smooth", // Rola de forma suave
        block: "center", // Centraliza o livro na tela
      });
    }
  }, [isActive]);

  return (
    <motion.div
      ref={buttonRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="relative mb-12 w-full flex justify-center"
      style={{ x: xTranslation }}
    >
      <Link
        href={href}
        className={!isLocked ? "cursor-pointer" : "cursor-not-allowed"}
      >
        <div className="relative">
          {/* Badge "Lendo agora" para o Ativo */}
          {isActive && (
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg border-2 border-slate-200 font-black text-[10px] uppercase text-orange-600 whitespace-nowrap z-20"
            >
              VOCÊ ESTÁ AQUI
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 border-b-2 border-r-2 border-slate-200" />
            </motion.div>
          )}

          <button
            disabled={isLocked}
            className="group relative px-8 py-6 rounded-[2.5rem] font-black text-white text-xl uppercase tracking-tighter transition-all active:scale-95 disabled:opacity-90 shadow-md"
            style={{
              backgroundColor: isLocked ? "#E5E7EB" : theme.main,
              borderBottom: `8px solid ${isLocked ? "#D1D5DB" : theme.dark}`,
              minWidth: "160px",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              {isCompleted && <Star className="w-5 h-5 mb-1 fill-white" />}
              {isActive && <CheckCircle2 className="w-5 h-5 mb-1" />}
              {isLocked && <Lock className="w-5 h-5 mb-1 text-white" />}

              <span className={isCompleted ? "opacity-90" : ""}>
                {formatBookName(title)}
              </span>
            </div>
          </button>
        </div>
      </Link>

      {/* Linha de conexão dinâmica */}
      <div
        className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3 h-12 -z-10 opacity-80 rounded-full"
        style={{ backgroundColor: !isLocked ? theme.main : "#3b3631" }}
      />
    </motion.div>
  );
};
