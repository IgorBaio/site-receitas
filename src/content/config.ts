import { defineCollection, z } from 'astro:content';

const receitas = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    data: z.date(),
    categoria: z.enum([
      'entrada',
      'prato-principal',
      'acompanhamento',
      'base',
      'massas',
      'sobremesa',
      'padaria',
      'bebida',
    ]),
    dificuldade: z.enum(['fácil', 'médio', 'difícil']),
    tempoPreparo: z.number(), // minutos
    porcoes: z.union([z.number(), z.string()]), // nº de porções ou rendimento (ex: "1 litro")
    imagemCapa: z.string().optional(),
    tags: z.array(z.string()).default([]),
    ingredientes: z.array(z.string()),
    destaque: z.boolean().default(false),
  }),
});

const estudos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    data: z.date(),
    descricao: z.string(),
    tempoTotal: z.string().optional(),
    receitas: z.array(z.string()).default([]), // slugs das receitas do cardápio, em ordem
  }),
});

export const collections = { receitas, estudos };
