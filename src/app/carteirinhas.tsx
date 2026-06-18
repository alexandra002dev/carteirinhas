"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Printer, User, Plus, Trash2, FilePlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Tipagem básica para evitar erros de TS
interface StudentManual {
  id: string;
  name: string;
  classRoom: string;
  mother: string;
  father?: string;
  birthDate: string | Date;
  responsável?: string;
  turnoDisplay?: string;
}

export default function Carteirinhas() {
  const router = useRouter();
  const [extraCards, setExtraCards] = useState<StudentManual[]>([]);
const [anoGlobal, setAnoGlobal] = useState("2026");
  const adicionarNovaMatricula = () => {
    const nova: StudentManual = {
      id: `new-${Date.now()}`,
      name: "NOME DO ALUNO",
      classRoom: "TURMA",
      mother: "NOME DA MÃE",
      father: "NOME DO PAI",
      birthDate: new Date().toLocaleDateString("pt-BR"),
      responsável: "NOME DO RESPONSÁVEL",
      turnoDisplay: "MATUTINO",
    };
    setExtraCards([...extraCards, nova]);
  };

  return (
    <div className="p-8 space-y-4">
      <Card className="print:hidden border-blue-100 shadow-lg">
        <CardContent className="py-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <div>
              <h1 className="font-black text-2xl text-slate-800 flex items-center gap-2">
                Gerador Manual de Carteirinhas
              </h1>
              <p className="text-sm text-muted-foreground italic">
                Crie e edite carteirinhas avulsas diretamente na folha.
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={adicionarNovaMatricula}
                className="gap-2 bg-emerald-600 hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" /> Adicionar Aluno
              </Button>
              <Button
                onClick={() => window.print()}
                disabled={extraCards.length === 0}
                className="gap-2 bg-blue-600 hover:bg-blue-700"
              >
                <Printer className="h-4 w-4" /> Imprimir ({extraCards.length})
              </Button>
            </div>
              <div className="flex flex-col gap-1">
  <label className="text-xs font-semibold text-slate-600">
    Ano Letivo
  </label>

  <input
    type="text"
    value={anoGlobal}
    onChange={(e) => setAnoGlobal(e.target.value)}
    placeholder="Digite o ano letivo"
    className="border rounded-md px-3 py-2 w-[180px]"
  />
</div>
          </div>

          {extraCards.length > 0 && (
            <Button
              variant="ghost"
              onClick={() => setExtraCards([])}
              className="text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4 mr-2" /> Limpar Toda a Folha
            </Button>
          )}
        </CardContent>
      </Card>

      {/* GRADE DE IMPRESSÃO */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 print:grid-cols-2 print:gap-x-4 print:gap-y-3">
        {extraCards.map((extra, index) => (
          <div
            key={extra.id}
            className="card-print relative flex justify-center group"
          >
         <CarteirinhaEditable
  initialData={extra}
  anoGlobal={anoGlobal}
  onUpdate={(updatedData) => {
    const newCards = [...extraCards];
    newCards[index] = updatedData;
    setExtraCards(newCards);
  }}
/>
            <button
              onClick={() =>
                setExtraCards(extraCards.filter((_, i) => i !== index))
              }
              className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 print:hidden shadow-xl hover:scale-110 transition-transform"
              title="Remover"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}

        {extraCards.length === 0 && (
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

function CarteirinhaEditable({
  initialData,
  onUpdate,
  anoGlobal,
}: {
  initialData: StudentManual;
  onUpdate: (data: StudentManual) => void;
  anoGlobal: string;
}) {
  // Sincroniza o estado interno com o dado inicial
  const data = initialData;
  const setData = onUpdate;

  return (
    <div
      className="w-[360px] h-[245px] border border-slate-200 overflow-hidden bg-white flex relative shadow-sm print:shadow-none print:border-slate-300"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.3)),url('/fundo1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute right-4 bottom-10 opacity-[0.04] pointer-events-none">
        <Image src="/logo.webp" alt="" width={100} height={100} />
      </div>

      <div className="bg-sky-400 w-6 flex items-center justify-center shrink-0">
        <h1 className="text-white text-[14px] font-black rotate-180 [writing-mode:vertical-lr] tracking-[0.2em] text-center">
           {anoGlobal}
        </h1>
      </div>

      <div className="flex-1 flex flex-col p-3 relative z-10">
        <div className="flex justify-between items-start mb-0.4 border-b border-slate-100">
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
            width={50}
            height={50}
            className="object-contain shrink-0"
          />
        </div>

        <div className="flex gap-3 items-start flex-1 mt-2">
          <div className="flex flex-col items-center gap-1">
            <div
              className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-md flex flex-col items-center justify-center shrink-0"
              style={{ width: "28mm", height: "36mm" }}
            >
              <User className="h-8 w-8 text-slate-200" />
              <p className="text-[6px] text-slate-300 font-bold uppercase">
                Foto 3x4
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 flex-1 min-w-0">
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

            <div className="grid grid-cols-2 gap-1.5">
              <div className="bg-slate-50/80 p-1 rounded border border-slate-100">
                <p className="text-[6px] text-slate-500 font-bold uppercase text-center">
                  Nascimento
                </p>
                <input
                  type="text"
                  value={String(data.birthDate)}
                  onChange={(e) =>
                    setData({ ...data, birthDate: e.target.value })
                  }
                  className="text-[9px] font-bold text-slate-700 text-center w-full bg-transparent border-none p-0 focus:ring-0"
                />
              </div>

              <div className="bg-slate-50/80 p-1 rounded border border-slate-100 flex flex-col justify-center">
                <input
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

            <div className=" bg-slate-50/90 rounded-md p-1">
              <p className="text-[6px] text-slate-400 font-black uppercase leading-none">
                Filiação:
              </p>
              <textarea
                value={data.mother}
                onChange={(e) =>
                  setData({ ...data, mother: e.target.value.toUpperCase() })
                }
                className="text-[10px] font-bold text-slate-600 w-full bg-transparent border-none p-0 focus:ring-0 leading-tight uppercase"
              />
              <textarea
                value={data.father}
                onChange={(e) =>
                  setData({ ...data, father: e.target.value.toUpperCase() })
                }
                className="text-[10px] font-bold text-slate-600 w-full bg-transparent border-none p-0 focus:ring-0 leading-tight uppercase"
              />
            </div>
          </div>
        </div>

        <div className="mt-auto px-3 border-t border-dashed bg-slate-50/90 border-slate-200 flex justify-between items-center flex-1">
          <div className="flex flex-col w-full h-full justify-center">
            <p className="text-[7px] text-slate-900 font-black uppercase leading-none mb-1">
              Responsável
            </p>
            <input
              value={data.responsável}
              onChange={(e) =>
                setData({ ...data, responsável: e.target.value.toUpperCase() })
              }
              className="text-[10px] text-slate-700 font-bold bg-transparent border-none p-0 focus:ring-0 w-full"
              placeholder="NOME DO RESPONSÁVEL"
            />
          </div>
          <div className="flex gap-1 opacity-30 text-[12px] shrink-0 self-center">
            🖍️ 🧩 🧸
          </div>
        </div>
      </div>
    </div>
  );
}
