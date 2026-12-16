import 'dotenv/config';

function verificarEnv(nomeEnv) {
  const valor = process.env[nomeEnv];
  if (!valor) {
    throw new Error(`Variável ambiente ausente: ${nomeEnv}`);
  }
  return valor;
}

export const env = {
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: verificarEnv('DATABASE_URL'),
  jwtSecret: verificarEnv('JWT_SECRET'),
};