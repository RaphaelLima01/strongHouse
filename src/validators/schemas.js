import { z } from 'zod';

z.config(z.locales.pt()); // mensagens de erro em português

const texto = (max = 255) => z.string().trim().min(1, 'Este campo é obrigatório').max(max);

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

export const exercicio = z.object({
  nome: texto(120),
  descricao: opcional(2000),
  imagem: z
    .string()
    .trim()
    .url()
    .max(500)
    .optional()
    .nullable()
    .or(z.literal(''))
    .transform((v) => v || null),
  grupoMuscular: opcional(60),
});