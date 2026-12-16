import { env } from './config/env.js';
import { prisma } from './database/prisma.js';
import { buildModels } from './models/index.js';
import { buildApp } from './app.js';

const app = await buildApp({
  models: buildModels(prisma),
  config: { isProd: env.isProd, jwtSecret: env.jwtSecret, trustProxy: env.isProd },
  logger: true,
});

const encerrar = async (sinal) => {
  app.log.info(`${sinal} recebido, encerrando...`);
  await app.close();
  await prisma.$disconnect();
  process.exit(0);
};
process.on('SIGINT', () => encerrar('SIGINT'));
process.on('SIGTERM', () => encerrar('SIGTERM'));

try {
  await app.listen({ port: env.port, host: '127.0.0.1' });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}