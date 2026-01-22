import { prisma } from "@/lib/prisma";
import { Carteirinhas } from "./_components/carteirinhas";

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
