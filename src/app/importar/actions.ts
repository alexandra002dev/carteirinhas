"use server";
import { prisma } from "@/lib/prisma";

export async function salvarNoBanco(rows: string[][]) {
  const cpfsProcessados = new Set();

  // O arquivo usa ";" como delimitador. O array 'rows' já deve vir processado.
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length < 5) continue;

    // --- MAPEAMENTO EXATO DO SEU CSV ---
    const nomeAluno = row[1]?.trim();
    const cpfLimpo = row[2]?.replace(/\D/g, "");
    const dataNasc = row[4]; // Formato 11/06/2022
    const nomeMae = row[6]?.trim();
    const nomePai = row[7]?.trim() || null;
    const situacao = row[8]; // "Ativa"
    const responsavel = row[9]?.trim();
    const nomeTurma = row[11]?.trim(); // Ex: CRE III B
    const pcdInfo = row[17]?.trim(); // "Não" ou descrição da deficiência
    const celular = row[23]?.replace(/\D/g, ""); // Celular Responsável
    const telefone = row[24]?.replace(/\D/g, ""); // Telefone Responsável

    // Validação básica
    if (!cpfLimpo || cpfsProcessados.has(cpfLimpo)) continue;

    try {
      await prisma.students.upsert({
        where: { cpf: cpfLimpo },
        update: {
          name: nomeAluno,
          birthDate: formatarData(dataNasc),
          classRoom: nomeTurma,
          mother: nomeMae,
          father: nomePai,
          responsável: responsavel,
          parentPhone: celular || "",
          secondaryPhone: telefone,
          isPCD: pcdInfo !== "Não" && pcdInfo !== "",
          pcdType: pcdInfo !== "Não" ? pcdInfo : null,
          isActive: situacao === "Ativa",
          turma: {
            connectOrCreate: {
              where: { id: nomeTurma },
              create: {
                id: nomeTurma,
                name: nomeTurma,
                turno: identificarTurno(nomeTurma), // Função auxiliar abaixo
              },
            },
          },
        },
        create: {
          cpf: cpfLimpo,
          name: nomeAluno,
          birthDate: formatarData(dataNasc),
          classRoom: nomeTurma,
          mother: nomeMae,
          father: nomePai,
          responsável: responsavel,
          parentPhone: celular || "",
          secondaryPhone: telefone,
          isPCD: pcdInfo !== "Não" && pcdInfo !== "",
          pcdType: pcdInfo !== "Não" ? pcdInfo : null,
          isActive: situacao === "Ativa",
          turma: {
            connectOrCreate: {
              where: { id: nomeTurma },
              create: {
                id: nomeTurma,
                name: nomeTurma,
                turno: identificarTurno(nomeTurma),
              },
            },
          },
        },
      });

      cpfsProcessados.add(cpfLimpo);
    } catch (error) {
      console.error(`Erro ao processar aluno ${nomeAluno}:`, error);
    }
  }
}

// Auxiliar para tratar as datas do seu CSV (11/06/2022)
function formatarData(dataStr: string) {
  if (!dataStr) return new Date();
  const partes = dataStr.split("/");
  if (partes.length === 3) {
    const dia = partes[0].padStart(2, "0");
    const mes = partes[1].padStart(2, "0");
    const ano = partes[2];
    // Usar meio-dia para evitar problemas de fuso horário que mudam o dia
    return new Date(`${ano}-${mes}-${dia}T12:00:00Z`);
  }
  return new Date();
}

// Auxiliar para definir o turno baseado no nome da turma (opcional)
function identificarTurno(nomeTurma: string) {
  if (nomeTurma.includes("M") || nomeTurma.includes("MANHÃ")) return "Manhã";
  if (nomeTurma.includes("T") || nomeTurma.includes("TARDE")) return "Tarde";
  return "Integral";
}
