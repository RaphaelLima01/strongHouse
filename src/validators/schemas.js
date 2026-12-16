import { z } from 'zod';

z.config(z.locales.pt()); // mensagens de erro em português

const texto = (max = 255) => z.string().trim().min(1).max(max);

const opcional = (max = 255) =>
  z.string().trim().max(max).optional().nullable().transform((v) => v || null);

export const idParam = z.object({ id: z.coerce.number().int().positive() });

export const registro = z.object({
  nome: texto(120),
  email: z.string().trim().toLowerCase().email().max(190),
  senha: z.string().min(8, 'A senha precisa ter pelo menos 8 caracteres').max(72),
  telefone: opcional(30),
});

export const login = z.object({
  email: z.string().trim().toLowerCase().email(),
  senha: z.string().min(1),
});