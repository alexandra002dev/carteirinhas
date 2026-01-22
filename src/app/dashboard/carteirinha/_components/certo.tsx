"use client";

import { useState, useMemo } from "react";
import { Students, Turma } from "@/generated/prisma";
import { Button } from "@/components/ui/button";
import { Printer, User } from "lucide-react";

interface Props {
  students: Students[];
  turmas: Turma[];
}

export function CarteirinhasCerto({ students, turmas }: Props) {
  const [selectedTurma, setSelectedTurma] = useState("TODAS");

  // 2. Filtrar alunos com trava de segurança
  const filteredStudents = useMemo(() => {
    if (!students) return [];
    if (selectedTurma === "TODAS") return students;

    // IMPORTANTE: Verifique se no banco o classRoom guarda o NOME ou o ID da turma.
    // Se guardar o nome, a comparação abaixo está correta:
    return students.filter((s) => s.classRoom === selectedTurma);
  }, [selectedTurma, students]);

  return (
    <div className="p-8 space-y-6">
      {/* HEADER - OCULTO NA IMPRESSÃO */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg border shadow-sm print:hidden">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Impressão de Carteirinhas</h1>
          <p className="text-sm text-muted-foreground">
            Selecione a turma e clique em imprimir.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <select
            className="border rounded-md p-2 text-sm"
            value={selectedTurma}
            onChange={(e) => setSelectedTurma(e.target.value)}
          >
            {turmas.map((t) => (
              <option key={t.id} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>

          <Button onClick={() => window.print()} className="gap-2">
            <Printer className="h-4 w-4" /> Imprimir {filteredStudents.length}{" "}
            unidades
          </Button>
        </div>
      </div>

      {/* GRADE DE CARTEIRINHAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print-grid">
        {filteredStudents.map((student) => (
          <div key={student.id} className="card-print">
            <Carteirinha student={student} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Carteirinha({ student }: { student: Students }) {
  // Configuração de cores por turma para a lateral
  const coresTurmas: Record<string, string> = {
    "CRE III B": "bg-sky-400",
    "CRE III C": "bg-amber-400",
    "PRÉ II B": "bg-rose-400",
    "CRE IV B": "bg-indigo-400",
    DEFAULT: "bg-slate-400",
  };

  const corFundoLateral =
    coresTurmas[student.classRoom] || coresTurmas["DEFAULT"];
  const corTextoTurma = corFundoLateral.replace("bg-", "text-");

  return (
    <div className="w-[350px] h-[200px] border border-slate-200 rounded-[20px] overflow-hidden bg-white flex relative shadow-md print:shadow-none print:border-slate-300 my-2">
      {/* 1. FUNDO INFANTIL (Padrão de bolinhas sutil) */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#444 1px, transparent 1px)`,
          backgroundSize: "15px 15px",
        }}
      ></div>

      {/* 2. ABA LATERAL COLORIDA (Identificação por Turma) */}
      <div
        className={`${corFundoLateral} w-10 flex items-center justify-center shrink-0`}
      >
        <p className="text-white text-[10px] font-black uppercase rotate-180 [writing-mode:vertical-lr] tracking-widest drop-shadow-sm">
          {student.classRoom}
        </p>
      </div>

      {/* 3. CONTEÚDO PRINCIPAL */}
      <div className="flex-1 flex flex-col p-4 relative z-10">
        {/* CABEÇALHO COM ESTILO DE ETIQUETA */}
        <div className="flex justify-between items-start mb-2">
          <div className="flex flex-col">
            <h2 className="text-[10px] font-black text-slate-800 uppercase leading-none tracking-tight">
              Escola Municipal Wanda Maria
            </h2>
            <div className="flex items-center gap-1 mt-1">
              <span
                className={`h-1.5 w-1.5 rounded-full ${corFundoLateral}`}
              ></span>
              <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">
                Educação Infantil • 2026
              </span>
            </div>
          </div>
          <div className="text-lg">🎨</div>
        </div>

        {/* ÁREA CENTRAL */}
        <div className="flex gap-4 items-center flex-1">
          {/* MOLDURA DA FOTO (Estilo arredondado infantil) */}
          <div className="relative">
            <div className="w-20 h-24 bg-slate-50 border-2 border-slate-100 rounded-[15px] flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
              <User className="h-10 w-10 text-slate-200" />
            </div>
            {/* Detalhe decorativo na foto */}
            <div
              className={`absolute -top-1 -right-1 w-4 h-4 ${corFundoLateral} rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-bold`}
            >
              ✓
            </div>
          </div>

          {/* DADOS DO PEQUENO ESTUDANTE */}
          <div className="flex flex-col gap-1.5 flex-1 overflow-hidden">
            <div>
              <p className="text-[7px] text-slate-400 font-black uppercase">
                Nome do Aluno
              </p>
              <p className="text-[12px] font-black text-slate-800 uppercase leading-tight truncate">
                {student.name}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-50 p-1 rounded-lg border border-slate-100">
                <p className="text-[6px] text-slate-400 font-bold uppercase text-center">
                  Nascimento
                </p>
                <p className="text-[9px] font-bold text-slate-700 text-center">
                  {new Date(student.birthDate).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <div
                className={`p-1 rounded-lg border ${
                  student.isPCD
                    ? "bg-rose-50 border-rose-100"
                    : "bg-slate-50 border-slate-100"
                }`}
              >
                <p className="text-[6px] text-slate-400 font-bold uppercase text-center">
                  PCD
                </p>
                <p
                  className={`text-[9px] font-bold text-center ${
                    student.isPCD ? "text-rose-600" : "text-slate-700"
                  }`}
                >
                  {student.isPCD ? "Sim" : "Não"}
                </p>
              </div>
            </div>

            <div className="mt-1">
              <p className="text-[7px] text-slate-400 font-black uppercase">
                Responsável (Mãe)
              </p>
              <p className="text-[9px] font-bold text-slate-600 truncate italic">
                {student.mother}
              </p>
            </div>
          </div>
        </div>

        {/* RODAPÉ COM DETALHES LÚDICOS */}
        <div className="mt-auto pt-2 border-t border-dashed border-slate-200 flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold text-slate-400">
              CPF: {student.cpf}
            </span>
          </div>

          {/* Ícones de "Brinquedos" discretos */}
          <div className="flex gap-1.5 pb-1 opacity-30 grayscale">
            <span>🧸</span>
            <span>🧩</span>
            <span>🖍️</span>
          </div>
        </div>
      </div>
    </div>
  );
}
