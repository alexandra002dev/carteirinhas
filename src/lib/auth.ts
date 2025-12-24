import { betterAuth } from "better-auth";
import { prisma } from "./prisma";
import { prismaAdapter } from "better-auth/adapters/prisma";
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          // Cria o progresso inicial automaticamente
          await prisma.userProgress.create({
            data: {
              userId: user.id,
              bookId: "genesis", // ID do livro
              chapter: 1, // Capítulo inicial
              isCompleted: false,
            },
          });
        },
      },
    },
  },
});
