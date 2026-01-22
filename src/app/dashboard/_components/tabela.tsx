"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMemo, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Students, Turma } from "@/generated/prisma";
import {
  Phone,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Pencil,
  Save,
  Search,
  Trash,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createStudentAction,
  deleteStudentAction,
  updateStutentAction,
} from "../actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Props {
  students: Students[];
  turmas: Turma[];
}

export const TabelaStudents = ({ students, turmas }: Props) => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // --- ESTADO DA PAGINAÇÃO ---
  const [currentPage, setCurrentPage] = useState(1);
  // --- LÓGICA DE FILTRO ---
  // Filtramos os alunos com base no nome digitado

  const [editingStudent, setEditingStudent] = useState<Students | null>(null);
  const [deleteStudent, setDeleteStudent] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalCreateOpen, setIsModalCreateOpen] = useState(false);
  const itemsPerPage = 20; // Quantos alunos por página?
  const [selectedTurma, setSelectedTurma] = useState("all"); // Filtro de Turma
  const [selectedPCD, setSelectedPCD] = useState("all");
  const [name, setName] = useState("");
  const [classRoom, setClassRoom] = useState("");
  const [mother, setMother] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [cpf, setCpf] = useState("");
  const [isPCD, setIsPCD] = useState(false);
  const [father, setFather] = useState("");
  const [responsável, setResponsável] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [secondaryPhone, setSecondaryPhone] = useState("");

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesTurma =
        selectedTurma === "all" || student.classRoom === selectedTurma;
      const matchesPCD =
        selectedPCD === "all" ||
        (selectedPCD === "sim" && student.isPCD) ||
        (selectedPCD === "nao" && !student.isPCD);

      return matchesName && matchesTurma && matchesPCD;
    });
  }, [students, searchTerm, selectedTurma, selectedPCD]);
  // Cálculos matemáticos
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const studentsTotal = filteredStudents.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Pegamos os alunos filtrados para a página atual
  const currentStudents = filteredStudents.slice(startIndex, endIndex);
  // Função para resetar página ao filtrar
  const handleFilterChange = (type: string, value: string) => {
    if (type === "name") setSearchTerm(value);
    if (type === "turma") setSelectedTurma(value);
    if (type === "pcd") setSelectedPCD(value);
    setCurrentPage(1);
  };
  // Função para limpar o número do telefone (deixa só dígitos)
  const formatPhoneForLink = (phone: string) => phone.replace(/\D/g, "");
  // Reiniciar página quando buscar algo

  // Função para abrir o modal com os dados do aluno
  const handleEditClick = (student: Students) => {
    setEditingStudent({ ...student });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    if (!id) return;
    setDeleteStudent(id);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteStudent) return;
    const result = await deleteStudentAction(deleteStudent);
    if (result.success) {
      toast.success("Aluno deletado com sucesso!");
      setIsDeleteModalOpen(false);
      router.refresh();
    }
  };
  const data = {
    name,
    classRoom,
    mother,
    birthDate,
    cpf,
    isPCD,
    father,
    responsável,
    parentPhone,
    secondaryPhone,
  };
  const handleCreateClick = () => setIsModalCreateOpen(true);
  const handleCreate = async () => {
    // 1. Validar se a turma foi selecionada
    const turmaSelecionada = turmas.find((t) => t.name === classRoom);

    if (!turmaSelecionada) {
      toast.error("Selecione uma turma válida");
      return;
    }

    // 2. Montar o objeto de acordo com o que o Prisma espera
    const studentData = {
      name: name.toUpperCase(),
      cpf: cpf,
      birthDate: birthDate ? new Date(birthDate) : new Date(),
      classRoom: classRoom,
      mother: mother.toUpperCase(),
      father: father || "",
      responsável: responsável || mother.toUpperCase(),
      parentPhone: parentPhone,
      secondaryPhone: secondaryPhone,
      isPCD: isPCD,
      // Conecta com a Turma usando o ID encontrado
      turma: {
        connect: { id: turmaSelecionada.id },
      },
    };

    const result = await createStudentAction(studentData as any);
    // O 'as any' ou tipagem correta evita o erro de TS enquanto você ajusta os campos PCD

    if (result.success) {
      setIsModalCreateOpen(false);
      toast.success("Aluno criado com sucesso!");
      router.refresh();
      // Limpar estados aqui...
      setName("");
      setClassRoom("");
      setMother("");
      setBirthDate("");
      setCpf("");
      setIsPCD(false);
      setFather("");
      setResponsável("");
      setParentPhone("");
      setSecondaryPhone("");
    } else {
      alert("Erro: " + result.error);
    }
  };
  const handleSave = async () => {
    if (!editingStudent) return;
    const result = await updateStutentAction(editingStudent);

    if (result.success) {
      setIsModalOpen(false);
      // Se você usa o sonner ou toast:
      toast.success("Aluno atualizado com sucesso!");
      router.refresh();
    } else {
      alert("Erro ao salvar: " + result.error);
    }
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 items-end">
        {/* BUSCA POR NOME */}
        <div className="relative w-full max-w-sm">
          <Label className="text-xs text-muted-foreground mb-1 block">
            Nome do Aluno
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar aluno..."
              value={searchTerm}
              onChange={(e) => handleFilterChange("name", e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* FILTRO POR TURMA */}
        <div className="w-[200px]">
          <Label className="text-xs text-muted-foreground mb-1 block">
            Filtrar por Turma
          </Label>
          <Select
            value={selectedTurma}
            onValueChange={(v) => handleFilterChange("turma", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Todas as turmas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as turmas</SelectItem>
              {turmas.map((t) => (
                <SelectItem key={t.id} value={t.name}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* FILTRO POR PCD */}
        <div className="w-[150px]">
          <Label className="text-xs text-muted-foreground mb-1 block">
            Filtrar PCD
          </Label>
          <Select
            value={selectedPCD}
            onValueChange={(v) => handleFilterChange("pcd", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="sim">Sim (PCD)</SelectItem>
              <SelectItem value="nao">Não</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleCreateClick}>
          <Plus className="mr-2 h-4 w-4" />
          Adicionar Aluno(a)
        </Button>

        {/* BOTÃO LIMPAR (OPCIONAL) */}
        {(searchTerm || selectedTurma !== "all" || selectedPCD !== "all") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setSelectedTurma("all");
              setSelectedPCD("all");
            }}
            className="text-xs text-red-500 hover:text-red-600"
          >
            Limpar Filtros
          </Button>
        )}
        <p>Total de alunos: {studentsTotal}</p>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableCaption>Lista atualizada de alunos matriculados.</TableCaption>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[300px]">Nome do Aluno</TableHead>
              <TableHead>Turma</TableHead>
              <TableHead>CPF</TableHead>
              <TableHead className="text-center">PCD</TableHead>
              <TableHead className="text-right px-4">Ações / Contato</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground"
                >
                  Nenhum aluno encontrado.
                </TableCell>
              </TableRow>
            ) : (
              currentStudents.map((student) => (
                <TableRow
                  key={student.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <TableCell className="font-semibold uppercase text-xs">
                    {student.name}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                      {student.classRoom}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {student.cpf}
                  </TableCell>
                  <TableCell className="text-center">
                    {student.isPCD ? (
                      <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                        Sim
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-xs">Não</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right space-x-2 whitespace-nowrap px-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditClick(student)}
                      className="h-8 w-8 p-0"
                    >
                      <Pencil className="h-4 w-4 text-slate-500" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteClick(student.id)}
                      className="h-8 w-8 p-0"
                    >
                      <Trash className="h-4 w-4 text-slate-500" />
                    </Button>
                    {/* Botão para WhatsApp */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 border-green-600 text-green-600 hover:bg-green-50"
                      asChild
                    >
                      <a
                        href={`https://wa.me/55${formatPhoneForLink(
                          student.parentPhone,
                        )}?text=Olá, sou da escola. Gostaria de falar sobre o aluno(a) ${
                          student.name
                        }`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-1 h-4 w-4" />
                        Zap
                      </a>
                    </Button>

                    {/* Botão para Ligação Direta */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 border-blue-600 text-blue-600 hover:bg-blue-50"
                      asChild
                    >
                      <a
                        href={`tel:${formatPhoneForLink(student.parentPhone)}`}
                      >
                        <Phone className="mr-1 h-4 w-4" />
                        Ligar
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        {/* MODAL DE EDIÇÃO */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Editar Informações do Aluno</DialogTitle>
            </DialogHeader>
            {editingStudent && (
              <>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={editingStudent.name}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          name: e.target.value.toUpperCase(),
                        })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="birthDate">Data de Nascimento</Label>
                      <Input
                        id="birthDate"
                        type="date" // Define como seletor de data
                        // Converte o Date do banco para string YYYY-MM-DD que o input exige
                        value={
                          editingStudent.birthDate
                            ? new Date(editingStudent.birthDate)
                                .toISOString()
                                .split("T")[0]
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="isPCD">PCD</Label>
                      <Select
                        value={isPCD ? "sim" : "nao"}
                        onValueChange={(v) => setIsPCD(v === "sim")}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sim">Sim</SelectItem>
                          <SelectItem value="nao">Não</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Vincular Turma</Label>
                      <Select
                        value={editingStudent.classRoom}
                        onValueChange={(value) =>
                          setEditingStudent({
                            ...editingStudent,
                            classRoom: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a turma" />
                        </SelectTrigger>
                        <SelectContent>
                          {turmas.map((t) => (
                            <SelectItem key={t.id} value={t.name}>
                              {t.name} - {t.turno}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="cpf">CPF</Label>
                      <Input
                        id="cpf"
                        value={editingStudent.cpf || ""}
                        onChange={(e) =>
                          setEditingStudent({
                            ...editingStudent,
                            cpf: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="mother">Nome da Mãe</Label>
                    <Input
                      id="mother"
                      value={editingStudent.mother || ""}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          mother: e.target.value.toUpperCase(),
                        })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="father">Nome do Pai</Label>
                    <Input
                      id="father"
                      value={editingStudent.father || ""}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          father: e.target.value.toUpperCase(),
                        })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="responsável">Nome do Responsável</Label>
                    <Input
                      id="responsável"
                      value={editingStudent.responsável || ""}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          responsável: e.target.value.toUpperCase(),
                        })
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="phone">Telefone da mãe</Label>
                    <Input
                      id="phone"
                      value={editingStudent.parentPhone || ""}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          parentPhone: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="secondaryPhone">Telefone pai</Label>
                    <Input
                      id="secondaryPhone"
                      value={editingStudent.secondaryPhone || ""}
                      onChange={(e) =>
                        setEditingStudent({
                          ...editingStudent,
                          secondaryPhone: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave} className="gap-2">
                <Save className="h-4 w-4" /> Salvar Alterações
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* MODAL DE CREAR */}
        <Dialog open={isModalCreateOpen} onOpenChange={setIsModalCreateOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Matricular Aluno</DialogTitle>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Nome Completo</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="birthDate">Data de Nascimento</Label>
                  <Input
                    id="birthDate"
                    type="date" // Define como seletor de data
                    onChange={(e) => setBirthDate(e.target.value)}
                    // Converte o Date do banco para string YYYY-MM-DD que o input exige
                    value={
                      birthDate
                        ? new Date(birthDate).toISOString().split("T")[0]
                        : ""
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="isPCD">PCD</Label>
                  <Select
                    value={isPCD ? "sim" : "nao"}
                    onValueChange={(v) => setIsPCD(v === "sim")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sim">Sim</SelectItem>
                      <SelectItem value="nao">Não</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Vincular Turma</Label>
                  <Select
                    value={classRoom}
                    onValueChange={(selected) => setClassRoom(selected)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a turma" />
                    </SelectTrigger>
                    <SelectContent>
                      {turmas.map((t) => (
                        <SelectItem key={t.id} value={t.name}>
                          {t.name} - {t.turno}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cpf">CPF</Label>
                  <Input
                    id="cpf"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mother">Nome da Mãe</Label>
                <Input
                  id="mother"
                  value={mother}
                  onChange={(e) => setMother(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="father">Nome do Pai</Label>
                <Input
                  id="father"
                  value={father}
                  onChange={(e) => setFather(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="responsável">Nome do Responsável</Label>
                <Input
                  id="responsável"
                  value={responsável}
                  onChange={(e) => setResponsável(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="phone">Telefone da mãe</Label>
                <Input
                  id="phone"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="secondaryPhone">Telefone pai</Label>
                <Input
                  id="secondaryPhone"
                  value={secondaryPhone}
                  onChange={(e) => setSecondaryPhone(e.target.value)}
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsModalCreateOpen(false)}
              >
                Cancelar
              </Button>
              <Button onClick={handleCreate} className="gap-2">
                <Save className="h-4 w-4" /> Salvar Alterações
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog open={isDeleteModalOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Alerta de exclusão</AlertDialogTitle>
              <AlertDialogDescription>
                Tem certeza de que deseja excluir esse aluno?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsDeleteModalOpen(false)}>
                Cancelar
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        {/* --- CONTROLES DE PAGINAÇÃO --- */}
        <div className="flex items-center justify-between px-2">
          <div className="text-sm text-muted-foreground">
            Mostrando {startIndex + 1} a {Math.min(endIndex, students.length)}{" "}
            de {students.length} alunos
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" /> Anterior
            </Button>

            <div className="text-sm font-medium">
              Página {currentPage} de {totalPages}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
            >
              Próximo <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
