const INCLUIR = {
  aluno: { select: { id: true, nome: true } },
  criador: { select: { id: true, nome: true } },
  itens: { orderBy: { ordem: "asc" }, include: { exercicio: true } },
};

export function buildTreinoModel(prisma) {
  return {
    listar: ({ alunoId, criadorId } = {}) =>
      prisma.treino.findMany({
        where: { ...(alunoId && { alunoId }), ...(criadorId && { criadorId }) },
        include: INCLUIR,
        orderBy: { criadoEm: "desc" },
      }),

    buscarPorId: (id) =>
      prisma.treino.findUnique({ where: { id }, include: INCLUIR }),

    criar: ({ itens, ...dados }) =>
      prisma.treino.create({
        data: { ...dados, itens: { create: itens } },
        include: INCLUIR,
      }),

    atualizar: (id, { itens, ...dados }) =>
      itens
        ? prisma
            .$transaction([
              prisma.treinoExercicio.deleteMany({ where: { treinoId: id } }),
              prisma.treino.update({
                where: { id },
                data: { ...dados, itens: { create: itens } },
                include: INCLUIR,
              }),
            ])
            .then(([, treino]) => treino)
        : prisma.treino.update({
            where: { id },
            data: dados,
            include: INCLUIR,
          }),

    remover: (id) =>
      prisma.treino.delete({ where: { id }, select: { id: true } }),

    contar: ({ alunoId, criadorId } = {}) =>
      prisma.treino.count({
        where: { ...(alunoId && { alunoId }), ...(criadorId && { criadorId }) },
      }),
  };
}
