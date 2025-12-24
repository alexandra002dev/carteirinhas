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
        isCompleted: true,
      },
      create: {
        userId: session.user.id,
        bookId: String(book).toLowerCase().trim(),
        chapter: Number(chapter),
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
