import { prisma } from "@/lib/prisma";
import { Carteirinhas } from "./_components/carteirinhas";
export const dynamic = "force-dynamic";
export default async function CarteirinhaPage() {
  const students = await prisma.students.findMany({
    orderBy: {
      turma: {
        name: "asc",
      },
    },
  });
  const turmas = await prisma.turma.findMany();
  return (
    <div>
      <Carteirinhas students={students} turmas={turmas} />
    </div>
  );
}
