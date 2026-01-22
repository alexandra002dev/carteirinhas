"use server";
import { Prisma, Students } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";

export async function updateStutentAction(data: Students) {
  try {
    const updated = await prisma.students.update({
      where: { id: data.id },
      data: {
        name: data.name,
        birthDate: data.birthDate,
        classRoom: data.classRoom,
        mother: data.mother,
        father: data.father,
        isPCD: data.isPCD,
        responsável: data.responsável,
        parentPhone: data.parentPhone,
        secondaryPhone: data.secondaryPhone,
        cpf: data.cpf,
        turmaId: data.turmaId,
      },
    });
    return { success: true, data: updated };
  } catch (e) {
    console.log(e);
    return { success: false, error: "Falha ao atualizar os dados." };
  }
}

export async function deleteStudentAction(id: string) {
  try {
    const deleted = await prisma.students.delete({
      where: { id },
    });
    return { success: true, data: deleted };
  } catch (e) {
    console.log(e);
    return { success: false, error: "Falha ao atualizar os dados." };
  }
}

export async function createStudentAction(data: Prisma.StudentsCreateInput) {
  try {
    const created = await prisma.students.create({
      data: data,
    });
    return { success: true, data: created };
  } catch (e) {
    console.log(e);
    return { success: false, error: "Falha ao criar o estudante." };
  }
}
