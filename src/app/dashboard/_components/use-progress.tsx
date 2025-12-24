"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

type Props = {
  points: number; // Agora representa a porcentagem real
};

export const UserProgress = ({ points }: Props) => {
  return (
    <div className="flex items-center gap-x-4 w-full max-w-[200px]">
      <Button
        variant="ghost"
        className="relative h-12 w-full bg-white/50 hover:bg-white/80 border-2 border-slate-200/60 rounded-2xl flex items-center gap-x-3 px-3 transition-all group"
      >
        {/* Ícone Animado */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <Image
            src="/flash.png"
            alt="Progresso"
            width={24}
            height={24}
            className="drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]"
          />
        </motion.div>

        <div className="flex flex-col flex-1 items-start gap-y-1">
          <div className="flex justify-between w-full items-center gap-2">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">
              Progresso Bíblico
            </span>
            <span className="text-xs font-black text-orange-600">
              {points}%
            </span>
          </div>

          {/* Container da Barra */}
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            {/* Preenchimento da Barra com Animação */}
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 to-yellow-400"
              initial={{ width: 0 }}
              animate={{ width: `${points}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </Button>
    </div>
  );
};
