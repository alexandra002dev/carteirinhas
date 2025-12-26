import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth"; // Verifique se seu arquivo de auth exporta 'auth'
import { NextResponse } from "next/server";
import { headers } from "next/headers";

export async function POST(request: Request) {
  try {
    // 1. Verificar autenticação (usando o padrão do seu projeto)
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { book, chapter } = await request.json();
    console.log("Recebido para salvar:", {
      book,
      chapter,
      userId: session.user.id,
    });

    if (!book || chapter === undefined) {
      return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    }
    // --- LÓGICA DA OFENSIVA (STREAK) ---

    // 1. Buscar o progresso mais recente do usuário (de qualquer livro)
    const lastProgress = await prisma.userProgress.findFirst({
      where: { userId: session?.user?.id },
      orderBy: { lastReadAt: "desc" },
    });

    const agora = new Date();
    // Zeramos as horas para comparar apenas os dias
    const hoje = new Date(
      agora.getFullYear(),
      agora.getMonth(),
      agora.getDate()
    ).getTime();

    let novaOfensiva = 1;

    if (lastProgress && lastProgress.lastReadAt) {
      const dataUltima = new Date(lastProgress.lastReadAt);
      const ultimoDia = new Date(
        dataUltima.getFullYear(),
        dataUltima.getMonth(),
        dataUltima.getDate()
      ).getTime();

      const diferencaDias = (hoje - ultimoDia) / (1000 * 60 * 60 * 24);

      if (lastProgress) {
        const dataUltima = new Date(lastProgress.lastReadAt);
        const ultimoDia = new Date(
          dataUltima.getFullYear(),
          dataUltima.getMonth(),
          dataUltima.getDate()
        ).getTime();

        if (hoje > ultimoDia) {
          // É UM NOVO DIA! (Não importa se é amanhã ou daqui a um mês)
          // Soma +1 ao que ele já tinha guardado
          novaOfensiva = (lastProgress.currentStreak || 0) + 1;
        } else {
          // AINDA É O MESMO DIA!
          // Mantém o valor atual para não somar 20 vezes no mesmo dia
          novaOfensiva = lastProgress.currentStreak || 1;
        }
      }
    }
    // 2. Salvar ou Atualizar o progresso no banco
    // Usamos o identificador único composto que você definiu no schema
    // app/api/progress/update/route.ts
    const progress = await prisma.userProgress.upsert({
      where: {
        // Agora usamos a chave composta apenas de User e Book
        userId_bookId: {
          userId: session.user.id,
          bookId: String(book).toLowerCase().trim(),
        },
      },
      update: {
        chapter: Number(chapter), // Atualiza para o novo capítulo
        completedAt: new Date(),
        lastReadAt: agora,
        currentStreak: novaOfensiva,
        isCompleted: true,
      },
      create: {
        userId: session.user.id,
        bookId: String(book).toLowerCase().trim(),
        chapter: Number(chapter),
        completedAt: agora,
        lastReadAt: agora,
        currentStreak: novaOfensiva,
        isCompleted: true,
      },
    });

    return NextResponse.json({ success: true, progress });
  } catch (error: any) {
    console.error("Erro ao salvar progresso:", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar progresso" },
      { status: 500 }
    );
  }
}
