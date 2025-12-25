import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "../../app/globals.css";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { Header } from "../_components/header";
import {
  BIBLE_BOOKS_ORDER,
  BIBLE_MAPPING,
  TOTAL_CHAPTERS,
} from "@/utils/bible";
import { prisma } from "@/lib/prisma";

const font = Nunito({
  subsets: ["latin"],
});

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const progress = await prisma.userProgress.findMany({
    where: {
      userId: session?.user?.id,
    },
    orderBy: {
      lastReadAt: "desc",
    },
  });

  const latestEntry = progress[0] || null;

  // Pegamos o valor da ofensiva diretamente do banco de dados
  // Se o campo ainda não existir no seu Prisma, ele virá como undefined
  const streak = latestEntry?.currentStreak ?? 0;

  const currentBook = latestEntry?.bookId ?? "genesis";
  const currentChapter = latestEntry?.chapter ?? 1;

  const calculateProgressPercentage = (
    currentBook: string,
    currentChapter: number
  ) => {
    if (!currentBook) return 0;
    let chapterCount = 0;
    for (const book of BIBLE_BOOKS_ORDER) {
      if (book === currentBook) {
        chapterCount += currentChapter;
        break;
      }
      chapterCount += BIBLE_MAPPING[book];
    }
    const percentage = (chapterCount / TOTAL_CHAPTERS) * 100;
    return Math.min(100, percentage);
  };

  const percentage = calculateProgressPercentage(currentBook, currentChapter);
  const displayPercentage = Math.floor(percentage);

  return (
    <div className={font.className}>
      <Header
        name={session?.user?.name?.split(" ")[0]}
        displayPercentage={displayPercentage}
        streak={streak} // Nova prop enviada para o Header
      />
      <main>{children}</main>
    </div>
  );
}
