import { headers } from "next/headers";
import { auth } from "../../lib/auth";
import { redirect } from "next/navigation";
import { NEW_TESTAMENT, OLD_TESTAMENT } from "@/data/bible";
import { LessonButton } from "./_components/lesson-button";
import { prisma } from "@/lib/prisma";

export default async function Dashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/");
  }
  const progress = await prisma.userProgress.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      completedAt: "desc", // Pega o último modificado primeiro
    },
  });
  const currentProgress = progress[0] || null;
  return (
    <main
      className="min-h-screen w-full pb-40"
      style={{
        backgroundImage: "url('/fundo.jpg')", // Caminho relativo à pasta public
        backgroundSize: "cover", // Garante que a imagem cubra a tela toda
        backgroundPosition: "center", // Centraliza a imagem
        backgroundAttachment: "fixed", // Mantém o efeito de fundo travado ao scroll
        backgroundRepeat: "no-repeat", // Evita que a imagem se repita
      }}
    >
      <div className="max-w-md mt-5 mx-auto pt-20 px-4">
        {/* CABEÇALHO ANTIGO TESTAMENTO */}
        <div className="relative mb-16 group">
          {/* Brilho de fundo (Glow) */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

          <div className="relative bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 rounded-2xl px-10 py-4 rotate-[-1deg] transition-transform hover:rotate-0">
            <div className="flex items-center gap-x-3">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <h1 className="text-xl font-extrabold text-orange-900 uppercase tracking-widest">
                Antigo Testamento
              </h1>
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          {OLD_TESTAMENT.map((book, index) => (
            <LessonButton
              key={book.book}
              title={book.code} // Certifique-each que o ID do livro bate com o bookId do progresso
              index={index}
              isNewTestament={false}
              currentBookId={currentProgress?.bookId}
              currentChapter={currentProgress?.chapter}
            />
          ))}
        </div>

        {/* DIVISOR ÉPICO */}
        <div className="my-24 relative overflow-hidden text-center py-16 px-8 bg-gradient-to-b from-slate-800 to-slate-900 rounded-[3rem] border-4 border-slate-700 shadow-2xl text-white">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl">
            ?
          </div>
          <p className="font-bold text-orange-400 uppercase tracking-widest text-xs mb-3">
            Linha do Tempo
          </p>
          <h2 className="font-black text-3xl leading-tight">
            400 ANOS DE
            <br />
            SILÊNCIO
          </h2>
        </div>

        {/* CABEÇALHO NOVO TESTAMENTO */}
        <div className="relative mb-16 group">
          {/* Brilho de fundo (Glow) */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

          <div className="relative bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 rounded-2xl px-10 py-4 rotate-[-1deg] transition-transform hover:rotate-0">
            <div className="flex items-center gap-x-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <h1 className="text-xl font-extrabold text-blue-900 uppercase tracking-widest">
                Novo Testamento
              </h1>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          {NEW_TESTAMENT.map((book, index) => (
            <LessonButton
              key={book.book}
              title={book.code} // Certifique-each que o ID do livro bate com o bookId do progresso
              index={index}
              isNewTestament={false}
              currentBookId={currentProgress?.bookId}
              currentChapter={currentProgress?.chapter}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
