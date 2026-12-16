// Exige login. Se o cookie for válido, preenche request.user com { sub, perfil }.
export async function autenticar(request, reply) {
  try {
    await request.jwtVerify();
  } catch {
    return reply.code(401).send({ erro: 'Não autenticado' });
  }
}

// Exige que o perfil esteja entre os permitidos. Use sempre depois de "autenticar".
export const autorizar = (...perfis) =>
  async function (request, reply) {
    if (!perfis.includes(request.user.perfil)) {
      return reply.code(403).send({ erro: 'Sem permissão para esta ação' });
    }
  };