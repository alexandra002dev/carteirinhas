import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

// Função auxiliar para datas (sem o "new" na frente depois)
function createDate(year: number, month: number, day: number) {
  return new Date(year, month - 1, day);
}

async function main() {
  console.log("🚀 Iniciando Seed...");

  // Limpar dados para evitar duplicados ao testar
  await prisma.attendance.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.member.deleteMany();
  await prisma.ebdClass.deleteMany();

  // 1. Criar Classes da EBD
  const classAdultos = await prisma.ebdClass.create({
    data: { name: "Classe de Adultos", teacherName: "Rev. Carlos" },
  });

  // 2. Criar Membros
  // Note: Não importamos os Enums, passamos como String e o Prisma valida
  const membro1 = await prisma.member.create({
    data: {
      name: "Ricardo Oliveira",
      email: "ricardo@email.com",
      phone: "11999999999",
      office: "PRESBITERO",
      society: "UPH",
      birthday: createDate(1985, 5, 15),
    },
  });

  const membro2 = await prisma.member.create({
    data: {
      name: "Amanda Souza",
      email: "amanda@email.com",
      office: "MEMBRO",
      society: "SAF",
      birthday: createDate(1990, 8, 20),
    },
  });

  // 3. Criar Transações (Financeiro)
  await prisma.transaction.create({
    data: {
      type: "INCOME",
      category: "TITHE",
      amount: 500.0,
      description: "Dízimo Ricardo Oliveira",
      memberId: membro1.id,
      date: new Date(),
    },
  });

  await prisma.transaction.create({
    data: {
      type: "EXPENSE",
      category: "MAINTENANCE",
      amount: 300.0,
      description: "Conta de Luz Templo",
      date: new Date(),
    },
  });

  // 4. Criar Chamada da EBD
  await prisma.attendance.create({
    data: {
      date: new Date(),
      isPresent: true,
      hasBible: true,
      hasMagazine: true,
      offering: 10.0,
      memberId: membro1.id,
      classId: classAdultos.id,
    },
  });

  console.log("✅ Seed finalizado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
