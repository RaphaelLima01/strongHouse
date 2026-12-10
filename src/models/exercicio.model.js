export function buildExercicioModel(prisma) {
  return {
    listar: () => prisma.exercicio.findMany({ orderBy: { nome: "asc" } }),
    buscarPorId: (id) => prisma.exercicio.findUnique({ where: { id } }),
    criar: (data) => prisma.exercicio.create({ data }),
    atualizar: (id, data) => prisma.exercicio.update({ where: { id }, data }),
    remover: (id) => prisma.exercicio.delete({ where: { id } }),
    contar: () => prisma.exercicio.count(),
  };
}
