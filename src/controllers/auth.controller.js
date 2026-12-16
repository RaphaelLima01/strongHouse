import bcrypt from 'bcryptjs';
import * as schemas from '../validators/schemas.js';

const SETE_DIAS = 60 * 60 * 24 * 7;

export function buildAuthController({ usuario }, config) {
  const opcoesCookie = {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    maxAge: SETE_DIAS,
  };

  async function iniciarSessao(reply, user) {
    const token = await reply.jwtSign({ sub: user.id, perfil: user.perfil }, { expiresIn: '7d' });
    reply.setCookie('token', token, opcoesCookie);
  }

  const semSenha = ({ senhaHash, ...publico }) => publico;

  return {
    // Cadastro público: SEMPRE cria um ALUNO.
    async registrar(request, reply) {
      const dados = schemas.registro.parse(request.body);

      if (await usuario.buscarPorEmail(dados.email)) {
        return reply.code(409).send({ erro: 'Este e-mail já está cadastrado' });
      }

      const { senha, ...resto } = dados;
      const criado = await usuario.criar({
        ...resto,
        senhaHash: await bcrypt.hash(senha, 10),
        perfil: 'ALUNO',
      });

      await iniciarSessao(reply, criado);
      return reply.code(201).send(criado);
    },

    async login(request, reply) {
      const { email, senha } = schemas.login.parse(request.body);
      const user = await usuario.buscarPorEmail(email);

      // Mesma resposta para e-mail inexistente, senha errada ou conta inativa
      const ok = user && user.ativo && (await bcrypt.compare(senha, user.senhaHash));
      if (!ok) return reply.code(401).send({ erro: 'E-mail ou senha inválidos' });

      await iniciarSessao(reply, user);
      return semSenha(user);
    },

    async logout(request, reply) {
      reply.clearCookie('token', { path: '/' });
      return { ok: true };
    },

    async eu(request, reply) {
      const user = await usuario.buscarPorId(request.user.sub);
      if (!user || !user.ativo) {
        reply.clearCookie('token', { path: '/' });
        return reply.code(401).send({ erro: 'Sessão inválida' });
      }
      return user;
    },
  };
}