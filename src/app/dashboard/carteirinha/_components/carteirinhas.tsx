"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Students, Turma } from "@/generated/prisma";
import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Printer, User, Plus, Trash2, Users, FilePlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface Props {
  students: Students[];
  turmas: Turma[];
}

export function Carteirinhas({ students, turmas }: Props) {
  const router = useRouter();
  const [selectedTurma, setSelectedTurma] = useState("TODAS");
  const [extraCards, setExtraCards] = useState<Partial<Students>[]>([]);
  const [abaAtiva, setAbaAtiva] = useState("turmas");

  const filteredStudents = useMemo(() => {
    if (!students || abaAtiva === "manual") return [];
    if (selectedTurma === "TODAS") return students;
    return students.filter((s) => s.classRoom === selectedTurma);
  }, [selectedTurma, students, abaAtiva]);

  const adicionarNovaMatricula = () => {
    const nova: Partial<Students> = {
      id: `new-${Date.now()}`,
      name: "NOME DO ALUNO",
      classRoom: "TURMA",
      mother: "NOME DA MÃE",
      birthDate: new Date(),
      cpf: "000.000.000-00",
      isPCD: false,
    };
    setExtraCards([...extraCards, nova]);
  };
  const turnoPorTurma = useMemo(() => {
    const mapa: Record<string, string> = {};
    turmas.forEach((t) => {
      mapa[t.name] = t.turno; // Mapeia: "CRE III B" -> "MATUTINO"
    });
    return mapa;
  }, [turmas]);
  return (
    <div className="p-8 space-y-4">
      <Card className="print:hidden border-blue-100 shadow-lg">
        <CardContent className="py-6">
          <Tabs
            defaultValue="turmas"
            onValueChange={setAbaAtiva}
            className="w-full"
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
              <Button onClick={() => router.back()}>Voltar</Button>
              <div>
                <h1 className="font-black text-2xl text-slate-800 flex items-center gap-2">
                  Central de Carteirinhas
                </h1>
                <p className="text-sm text-muted-foreground italic">
                  {abaAtiva === "turmas"
                    ? "Imprima as turmas completas vindas do sistema."
                    : "Crie carteirinhas avulsas para matrículas novas."}
                </p>
              </div>

              <TabsList className="grid grid-cols-2 w-[300px]">
                <TabsTrigger value="turmas" className="gap-2">
                  <Users className="h-4 w-4" /> Turmas
                </TabsTrigger>
                <TabsTrigger value="manual" className="gap-2">
                  <FilePlus className="h-4 w-4" /> Manual
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="turmas" className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <Select value={selectedTurma} onValueChange={setSelectedTurma}>
                  <SelectTrigger className="w-[250px] bg-white">
                    <SelectValue placeholder="Escolha a Turma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="TODAS">Todas as Turmas</SelectItem>
                      {turmas.map((t) => (
                        <SelectItem key={t.id} value={t.name}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>

                <Button
                  onClick={() => window.print()}
                  className="gap-2 bg-blue-600 hover:bg-blue-700 ml-auto"
                >
                  <Printer className="h-4 w-4" /> Imprimir Turma (
                  {filteredStudents.length})
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="manual" className="space-y-4">
              <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
                <Button
                  onClick={adicionarNovaMatricula}
                  className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                >
                  <Plus className="h-4 w-4" /> Adicionar Aluno na Folha
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setExtraCards([])}
                  disabled={extraCards.length === 0}
                  className="text-red-500 border-red-200 hover:bg-red-50"
                >
                  Limpar Tudo
                </Button>

                <Button
                  onClick={() => window.print()}
                  disabled={extraCards.length === 0}
                  className="gap-2 bg-blue-600 hover:bg-blue-700 ml-auto"
                >
                  <Printer className="h-4 w-4" /> Imprimir Folha Manual (
                  {extraCards.length})
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* GRADE DE IMPRESSÃO */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 print:grid-cols-2 print:gap-x-4 print:gap-y-3">
        {/* Se estiver na aba Turmas, mostra os alunos do banco */}
        {abaAtiva === "turmas" &&
          filteredStudents.map((student) => (
            <div key={student.id} className="card-print flex justify-center">
              <CarteirinhaEditable
                initialData={student}
                turnoReal={turnoPorTurma[student.classRoom] || "NÃO DEFINIDO"}
              />
            </div>
          ))}

        {/* Se estiver na aba Manual, mostra apenas as novas matrículas */}
        {abaAtiva === "manual" &&
          extraCards.map((extra, index) => (
            <div
              key={extra.id}
              className="card-print relative flex justify-center group"
            >
              <CarteirinhaEditable initialData={extra as Students} />
              <button
                onClick={() =>
                  setExtraCards(extraCards.filter((_, i) => i !== index))
                }
                className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 print:hidden shadow-xl hover:scale-110 transition-transform"
                title="Remover desta folha"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}

        {abaAtiva === "manual" && extraCards.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 rounded-3xl print:hidden">
            <p className="text-slate-400 font-medium">
              Sua folha de impressão está vazia.
            </p>
            <p className="text-slate-400 text-sm">
              Clique em "Adicionar Aluno" para começar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
interface CarteirinhaProps {
  initialData: Students;
  turnoReal?: string; // Nova prop
}
function CarteirinhaEditable({ initialData, turnoReal }: CarteirinhaProps) {
  const [data, setData] = useState({
    ...initialData,
    // Aqui usamos o turnoReal que veio do banco, ou o padrão "TURNO"
    turnoDisplay: turnoReal || "TURNO",
  });

  const coresTurmas: Record<string, string> = {
    "CRE III B": "bg-sky-400",
    "CRE III C": "bg-amber-400",
    "PRÉ II B": "bg-rose-400",
    "CRE IV B": "bg-indigo-400",
    DEFAULT: "bg-slate-500",
  };

  const corFundoLateral = coresTurmas[data.classRoom] || coresTurmas["DEFAULT"];

  return (
    <div
      className="w-[360px] h-[245px] border border-slate-200 overflow-hidden bg-white flex relative shadow-sm print:shadow-none print:border-slate-300 "
      style={{
        backgroundImage:
          "linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.3)),url('/fundo1.jpg')", // Caminho relativo à pasta public
        backgroundSize: "cover", // Garante que a imagem cubra a tela toda
        backgroundPosition: "center", // Centraliza a imagem
        backgroundRepeat: "no-repeat", // Evita que a imagem se repita
      }}
    >
      {/* LOGO MARCA D'ÁGUA */}
      <div className="absolute right-4 bottom-10 opacity-[0.04] pointer-events-none">
        <Image src="/logo.webp" alt="" width={100} height={100} />
      </div>

      {/* ABA LATERAL */}
      <div
        className={`bg-sky-400 w-6 flex items-center justify-center shrink-0`}
      >
        <h1 className="text-white text-[14px] font-black rotate-180 [writing-mode:vertical-lr] tracking-[0.2em] text-center outline-none">
          2026
        </h1>
      </div>

      <div className="flex-1 flex flex-col p-3 relative z-10">
        {/* CABEÇALHO */}
        <div className="flex justify-between items-start mb-0.4 border-b border-slate-100 ">
          <div className="flex flex-col">
            <h2 className="text-[10px] font-black text-slate-800 uppercase leading-tight max-w-[250px]">
              C.E.M Wanda Maria Nogueira Gonçalves
            </h2>
            <p className="text-[7px] font-bold text-slate-900 uppercase">
              Educação Infantil
            </p>
          </div>
          <Image
            src="/logo.webp"
            alt="Logo"
            width={60}
            height={60}
            className="object-contain shrink-0"
          />
        </div>

        {/* CONTEÚDO PRINCIPAL */}
        <div className="flex gap-3 items-start flex-1">
          {/* BOX PARA FOTO 3X4 COM SOBRA */}
          <div className="flex flex-col items-center gap-1">
            <div
              className=" bg-slate-50 border-2 border-dashed border-slate-200 rounded-md flex flex-col items-center justify-center shrink-0 relative"
              style={{ width: "30mm", height: "40mm" }}
            >
              <User className="h-8 w-8 text-slate-200" />
              <p className="text-[6px] text-slate-300 font-bold uppercase mt-1">
                Foto 3x4
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 flex-1 min-w-0">
            {/* NOME */}
            <div>
              <p className="text-[7px] text-slate-500 font-black uppercase leading-none">
                Aluno(a)
              </p>
              <textarea
                rows={2}
                value={data.name}
                onChange={(e) =>
                  setData({ ...data, name: e.target.value.toUpperCase() })
                }
                className="text-[11px] font-black text-slate-800 uppercase leading-tight w-full bg-transparent resize-none border-none p-0 focus:ring-0"
              />
            </div>

            {/* INFO TURMA E NASCIMENTO */}
            <div className="grid grid-cols-2 gap-1.5">
              <div className="bg-slate-50/80 p-1 rounded border border-slate-100">
                <p className="text-[6px] text-slate-500 font-bold uppercase text-center">
                  Nascimento
                </p>
                <input
                  type="text"
                  value={
                    typeof data.birthDate === "string"
                      ? data.birthDate
                      : new Date(data.birthDate).toLocaleDateString("pt-BR")
                  }
                  onChange={(e) =>
                    setData({ ...data, birthDate: e.target.value as any })
                  }
                  className="text-[9px] font-bold text-slate-700 text-center w-full bg-transparent border-none p-0 focus:ring-0"
                />
              </div>

              <div className="bg-slate-50/80 p-1 rounded border border-slate-100 flex flex-col justify-center">
                <input
                  type="text"
                  value={data.classRoom}
                  onChange={(e) =>
                    setData({
                      ...data,
                      classRoom: e.target.value.toUpperCase(),
                    })
                  }
                  className="text-[9px] font-black text-slate-800 text-center w-full bg-transparent border-none p-0 focus:ring-0 leading-tight"
                />
                <input
                  type="text"
                  value={data.turnoDisplay}
                  onChange={(e) =>
                    setData({
                      ...data,
                      turnoDisplay: e.target.value.toUpperCase(),
                    })
                  }
                  className="text-[8px] font-bold text-blue-600 text-center w-full bg-transparent border-none p-0 focus:ring-0 leading-tight"
                />
              </div>
            </div>

            {/* FILIAÇÃO */}
            <div className="space-y-0.5 bg-slate-50/90 rounded-md">
              <p className="text-[6px] text-slate-400 font-black uppercase leading-none">
                Filiação:
              </p>
              <div className="flex items-center gap-1">
                <textarea
                  value={data.mother}
                  onChange={(e) =>
                    setData({ ...data, mother: e.target.value.toUpperCase() })
                  }
                  rows={2} // Define a quantidade inicial de linhas
                  className="text-[11px] font-bold text-slate-600 w-full bg-transparent border-none p-0 focus:ring-0 leading-tight resize-none overflow-hidden uppercase"
                />
              </div>
              <div className="flex items-center gap-1">
                <textarea
                  value={data.father || ""}
                  onChange={(e) =>
                    setData({ ...data, father: e.target.value.toUpperCase() })
                  }
                  rows={2} // Define a quantidade inicial de linhas
                  className="text-[11px] font-bold text-slate-600 w-full bg-transparent border-none p-0 focus:ring-0 leading-tight resize-none overflow-hidden uppercase"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RODAPÉ COM RESPONSÁVEL */}
        <div className="p-3 border-t border-dashed bg-slate-50 border-slate-200 w-[300px] flex justify-between mb-2 items-center">
          <div className="flex flex-col w-full">
            <p className="text-[8px] text-slate-900 font-black uppercase leading-none">
              Responsável
            </p>
            <input
              value={data.responsável?.toUpperCase() || ""}
              onChange={(e) =>
                setData({ ...data, responsável: e.target.value.toUpperCase() })
              }
              className="text-[10px] text-slate-700 font-bold bg-transparent border-none p-0 focus:ring-0 w-full "
            />
          </div>
          <div className="flex gap-1 opacity-20 text-[10px]">🖍️ 🧩 🧸</div>
        </div>
      </div>
    </div>
  );
}
