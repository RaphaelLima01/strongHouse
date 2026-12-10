const PUBLICO = {
  id: true,
  nome: true,
  email: true,
  telefone: true,
  foto: true,
  perfil: true,
  funcao: true,
  dataContrato: true,
  ativo: true,
  criadoEm: true,
};

export function buildUsuarioModel(prisma) {
  return {
    buscarPorEmail: (email) => prisma.usuario.findUnique({ where: { email } }),
    buscarPorId: (id) =>
      prisma.usuario.findUnique({ where: { id }, select: PUBLICO }),
    listar: ({ perfil } = {}) =>
      prisma.usuario.findMany({
        where: perfil ? { perfil } : {},
        select: PUBLICO,
        orderBy: { nome: "asc" },
      }),
    criar: (data) => prisma.usuario.create({ data, select: PUBLICO }),
    atualizar: (id, data) =>
      prisma.usuario.update({ where: { id }, data, select: PUBLICO }),
    remover: (id) =>
      prisma.usuario.delete({ where: { id }, select: { id: true } }),
    contar: (perfil) =>
      prisma.usuario.count({ where: perfil ? { perfil } : {} }),
  };
}
