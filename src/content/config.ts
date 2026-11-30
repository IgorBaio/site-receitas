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

// Apostilas de aula (resumo, tabelas, o que cai na prova, perguntas de revisão).
// Servidas em /estudos/<slug>/, junto com os cardápios de treino.
const materiais = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    descricao: z.string(),
    tema: z.string(),
    fonte: z.string(),
    paginas: z.string().optional(),
    ordem: z.number().default(99),
    categoria: z.string().optional(),
  }),
});

export const collections = { receitas, estudos, materiais };
