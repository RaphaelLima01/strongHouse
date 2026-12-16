import bcrypt from 'bcryptjs';
import { prisma } from '../src/database/prisma.js';

const emailAdmin = process.env.SEED_ADMIN_EMAIL;
const senhaAdmin = process.env.SEED_ADMIN_PASSWORD;

if (!emailAdmin || !senhaAdmin) {
  throw new Error('Defina SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD no .env');
}

async function criarSeNaoExistir({ nome, email, senha, perfil, funcao }) {
  return prisma.usuario.upsert({
    where: { email },
    update: {},
    create: { nome, email, senhaHash: await bcrypt.hash(senha, 10), perfil, funcao },
  });
}

await criarSeNaoExistir({
  nome: 'Administrador',
  email: emailAdmin,
  senha: senhaAdmin,
  perfil: 'ADMIN',
});

// Conta só para desenvolvimento. Não use essa senha em produção.
await criarSeNaoExistir({
  nome: 'Personal Exemplo',
  email: 'personal@stronghouse.com',
  senha: 'personal123',
  perfil: 'PERSONAL',
  funcao: 'Personal trainer',
});

console.log('Seed concluído.');
await prisma.$disconnect();