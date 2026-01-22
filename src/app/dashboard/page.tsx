import { auth } from "../../lib/auth";
import { redirect } from "next/navigation";
import { TabelaStudents } from "./_components/tabela";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Dashboard() {
  const { headers } = await import("next/headers");
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/");
  }
  const students = await prisma.students.findMany({
    orderBy: {
      turma: {
        name: "asc",
      },
    },
  });
  const turmas = await prisma.turma.findMany();

  return (
    <div className="w-full h-screen p-4">
      <h1>Dashboard</h1>
      <div>{/* Seacher */}</div>
      {/* Cards */}
      <div className="grid grid-cols-3 gap-4 mb-2">
        <Link href="/dashboard/carteirinha">
          <Card className="p-4">
            <h1>Carteirinha</h1>
          </Card>
        </Link>
        <Card className="p-4">
          <h1>Diário de Secretaria</h1>
        </Card>
        <Card className="p-4">
          <h1>Atas</h1>
        </Card>
      </div>
      {/* Tabela */}
      <TabelaStudents students={students} turmas={turmas} />
    </div>
  );
}
