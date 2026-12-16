import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import cookie from '@fastify/cookie';
import jwt from '@fastify/jwt';
import fastifyStatic from '@fastify/static';
import { ZodError } from 'zod';
import { buildControllers } from './controllers/index.js';
import { registrarRotas } from './routes/index.js';

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));

// "models" e "config" chegam de fora: o server.js passa os reais, os testes passam falsos.
export async function buildApp({ models, config, logger = false }) {
  const app = Fastify({ logger, trustProxy: config.trustProxy ?? false });

  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: { 'upgrade-insecure-requests': config.isProd ? [] : null },
    },
  });
  await app.register(rateLimit, { max: 300, timeWindow: '1 minute' });
  await app.register(cookie);
  await app.register(jwt, {
    secret: config.jwtSecret,
    cookie: { cookieName: 'token', signed: false },
  });
  await app.register(fastifyStatic, {
    root: path.join(pastaAtual, '../public'),
    index: false,
  });

  app.setErrorHandler((err, request, reply) => {
    if (err instanceof ZodError) {
      return reply.code(400).send({
        erro: err.issues[0]?.message ?? 'Dados inválidos',
        detalhes: err.issues.map((i) => ({ campo: i.path.join('.'), mensagem: i.message })),
      });
    }
    if (err.code === 'P2002') return reply.code(409).send({ erro: 'Já existe um registro com este valor' });
    if (err.code === 'P2025') return reply.code(404).send({ erro: 'Registro não encontrado' });
    if (err.code === 'P2003') {
      return reply.code(409).send({
        erro: 'Operação bloqueada: o registro está vinculado a outros dados (ou a referência não existe)',
      });
    }
    if (err.statusCode && err.statusCode < 500) {
      return reply.code(err.statusCode).send({ erro: err.message });
    }
    request.log.error(err);
    return reply.code(500).send({ erro: 'Erro interno do servidor' });
  });

  app.setNotFoundHandler((request, reply) => {
    if (request.url.startsWith('/api/')) return reply.code(404).send({ erro: 'Rota não encontrada' });
    return reply.code(404).type('text/html').sendFile('pages/404.html');
  });

  await registrarRotas(app, buildControllers(models, config));
  return app;
}