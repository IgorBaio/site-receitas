/**
 * Cortes clássicos da cozinha. Medidas em milímetros (as de referência da
 * cozinha francesa; variam um pouco entre escolas).
 *
 * forma:
 *  - { tipo: 'caixa', c, l, a }  → prisma: comprimento, largura, altura (mm)
 *  - { tipo: ... }                → desenhos fixos (ver CutShape.astro)
 */

export type Forma =
  | { tipo: 'caixa'; c: number; l: number; a: number }
  | { tipo: 'lamina' | 'quadradinhos' | 'rodela' | 'biais' | 'losango' | 'fitas' | 'tourne' | 'bolinha' | 'picado' | 'cubinhos' | 'concasse' };

export interface Corte {
  id: string;
  nome: string;
  pronuncia?: string;
  medida: string;
  forma: Forma;
  descricao: string;
  comoFazer: string;
  usos: string;
  exemplos: string[];
  /** receitas do site que usam o corte */
  receitas?: { slug: string; titulo: string; onde: string }[];
}

export interface GrupoCortes {
  id: string;
  titulo: string;
  intro: string;
  cortes: Corte[];
}

export const grupos: GrupoCortes[] = [
  {
    id: 'cubos',
    titulo: 'Cubos',
    intro:
      'Todos começam do mesmo jeito: transformar o legume num bloco retangular, cortar em lâminas da espessura desejada, depois em bastões e, por fim, em cubos. A espessura da lâmina define o cubo.',
    cortes: [
      {
        id: 'brunoise',
        nome: 'Brunoise',
        pronuncia: 'brunuáz',
        medida: '3 × 3 × 3 mm (fine brunoise: 1,5 mm)',
        forma: { tipo: 'caixa', c: 3, l: 3, a: 3 },
        descricao: 'O menor cubo clássico. Cozinha rápido e quase some no preparo, deixando só o sabor e a cor.',
        comoFazer: 'Corte primeiro uma julienne (3 mm) e depois corte os bastões transversalmente, a cada 3 mm.',
        usos: 'Guarnição de consommés e sopas claras, molhos, recheios, vinagretes e finalização de pratos.',
        exemplos: ['Brunoise de cenoura, salsão e alho-poró num consommé', 'Pimentão em brunoise num vinagrete', 'Chalota em brunoise num beurre blanc'],
      },
      {
        id: 'macedoine',
        nome: 'Macédoine',
        pronuncia: 'macedoán',
        medida: '5 × 5 × 5 mm (small dice: 6 mm)',
        forma: { tipo: 'caixa', c: 5, l: 5, a: 5 },
        descricao: 'Cubo pequeno, maior que o brunoise. O nome também batiza a salada de legumes cozidos cortados nesse tamanho.',
        comoFazer: 'Lâminas de 5 mm → bastões de 5 mm → cubos de 5 mm.',
        usos: 'Saladas de legumes, recheios, guarnições salteadas e sopas com pedaços.',
        exemplos: ['Salada macedônia (cenoura, batata, vagem e ervilha)', 'Legumes salteados na manteiga para acompanhar peixe'],
      },
      {
        id: 'parmentier',
        nome: 'Parmentier',
        pronuncia: 'parmantiê',
        medida: '12 × 12 × 12 mm (medium dice)',
        forma: { tipo: 'caixa', c: 12, l: 12, a: 12 },
        descricao: 'Cubo médio, batizado em homenagem a Antoine Parmentier, que popularizou a batata na França.',
        comoFazer: 'Lâminas de 1,2 cm → bastões → cubos.',
        usos: 'Batatas salteadas ou assadas, ensopados, sopas rústicas e caponata.',
        exemplos: ['Pommes parmentier (batata em cubos dourada na manteiga)', 'Abobrinha e berinjela para uma caponata'],
      },
      {
        id: 'carre',
        nome: 'Carré',
        pronuncia: 'carrê',
        medida: '20 × 20 × 20 mm (large dice)',
        forma: { tipo: 'caixa', c: 20, l: 20, a: 20 },
        descricao: 'O cubo grande. Aguenta cozimentos longos sem desmanchar.',
        comoFazer: 'Lâminas de 2 cm → bastões → cubos.',
        usos: 'Cozidos, guisados, assados de panela e legumes assados no forno.',
        exemplos: ['Cenoura e batata num bœuf bourguignon', 'Abóbora assada com alecrim'],
      },
    ],
  },
  {
    id: 'bastoes',
    titulo: 'Bastões e tiras',
    intro:
      'Cortes alongados de seção quadrada. Mudam a espessura e o comprimento, mas a lógica é a mesma: lâminas, depois bastões.',
    cortes: [
      {
        id: 'julienne',
        nome: 'Julienne',
        pronuncia: 'julién',
        medida: '3 × 3 mm, 5 a 6 cm de comprimento (fine julienne: 1,5 mm)',
        forma: { tipo: 'caixa', c: 55, l: 3, a: 3 },
        descricao: 'Palitos bem finos e regulares. É a base do brunoise. Na batata, o mesmo corte se chama allumette (palito de fósforo).',
        comoFazer: 'Corte o legume em blocos de 5 a 6 cm, depois em lâminas de 3 mm; empilhe as lâminas e corte em palitos de 3 mm.',
        usos: 'Salteados rápidos, saladas, finalizações, guarnições de sopas e de peixes.',
        exemplos: ['Cenoura e abobrinha em julienne num stir-fry', 'Alho-poró em julienne frito para finalizar', 'Batata allumette (batata palha grossa)'],
      },
      {
        id: 'batonnet',
        nome: 'Bâtonnet',
        pronuncia: 'batonê',
        medida: '6 × 6 mm, 6 cm de comprimento',
        forma: { tipo: 'caixa', c: 60, l: 6, a: 6 },
        descricao: 'Bastão médio, o dobro da espessura da julienne. É o ponto de partida da macédoine e do small dice.',
        comoFazer: 'Lâminas de 6 mm → bastões de 6 mm, com 6 cm de comprimento.',
        usos: 'Crudités, legumes cozidos no vapor, batata frita fina.',
        exemplos: ['Palitos de cenoura e pepino para servir com homus', 'Batata frita tipo palito'],
      },
      {
        id: 'jardiniere',
        nome: 'Jardinière',
        pronuncia: 'jardiniér',
        medida: '4 a 5 mm × 4 a 5 mm, 2 a 4 cm de comprimento',
        forma: { tipo: 'caixa', c: 30, l: 5, a: 5 },
        descricao: 'Bastõezinhos curtos, "à moda da jardineira". Bonitos em guarnições de legumes mistos.',
        comoFazer: 'Lâminas de 4 a 5 mm → bastões → corte em pedaços de 2 a 4 cm.',
        usos: 'Guarnição de assados, legumes glaceados, sopas e refogados.',
        exemplos: ['Cenoura, nabo e vagem glaceados para acompanhar um assado', 'Legumes de uma sopa de legumes clássica'],
      },
      {
        id: 'pont-neuf',
        nome: 'Pont-neuf',
        pronuncia: 'pon-nêf',
        medida: '12 a 20 mm × 12 a 20 mm, 6 a 7,5 cm de comprimento',
        forma: { tipo: 'caixa', c: 70, l: 15, a: 15 },
        descricao: 'O bastão grosso, quase sempre de batata. O nome vem da ponte mais antiga de Paris, onde se vendia batata frita.',
        comoFazer: 'Apare a batata num bloco retangular e corte bastões de 1,2 a 2 cm de lado.',
        usos: 'Batata frita grossa (de preferência em duas frituras: 150 °C e depois 180 °C).',
        exemplos: ['Batata frita grossa para acompanhar um steak', 'Mandioca frita'],
      },
    ],
  },
  {
    id: 'laminas',
    titulo: 'Lâminas e formas',
    intro: 'Cortes finos e planos. Aqui a espessura importa mais do que o formato, para tudo cozinhar por igual.',
    cortes: [
      {
        id: 'emince',
        nome: 'Émincé (fatiar)',
        pronuncia: 'emanssê',
        medida: '1 a 3 mm de espessura',
        forma: { tipo: 'lamina' },
        descricao: 'Fatias finas e regulares, no sentido que o preparo pedir. Na cebola, corta-se do topo à raiz para ela manter a estrutura.',
        comoFazer: 'Corte o legume ao meio, apoie o lado reto na tábua e fatie com movimentos longos, guiando a faca com os nós dos dedos.',
        usos: 'Cebola caramelizada, cogumelos salteados, alho-poró refogado, carnes em tiras.',
        exemplos: ['Cebola fatiada caramelizada', 'Cogumelos fatiados salteados'],
        receitas: [
          { slug: 'bife-escoces-cebolas-cogumelos', titulo: 'Bife Escocês com Cebolas e Cogumelos', onde: 'cebola e cogumelos fatiados' },
          { slug: 'risoto-alho-poro-carne', titulo: 'Risoto de Alho-poró com Carne', onde: 'alho-poró fatiado' },
          { slug: 'yakissoba-carne-cogumelos', titulo: 'Yakissoba de Carne com Cogumelos', onde: 'carne em tiras finas e cogumelos fatiados' },
        ],
      },
      {
        id: 'rondelle',
        nome: 'Rondelle (rodelas)',
        pronuncia: 'rondél',
        medida: '3 a 10 mm de espessura',
        forma: { tipo: 'rodela' },
        descricao: 'Discos de legumes cilíndricos, cortados perpendicularmente ao comprimento. Cortado ao meio, vira meia-lua.',
        comoFazer: 'Corte reto, a 90° do legume, mantendo a mesma espessura em todas as rodelas.',
        usos: 'Cenoura cozida ou glaceada, abobrinha grelhada, pepino em saladas, linguiça.',
        exemplos: ['Cenoura glaceada em rodelas', 'Abobrinha em meia-lua salteada'],
      },
      {
        id: 'biais',
        nome: 'Biais (em diagonal)',
        pronuncia: 'biê',
        medida: '3 a 10 mm, cortado a cerca de 45°',
        forma: { tipo: 'biais' },
        descricao: 'Rodelas ovais cortadas na diagonal. Aumentam a superfície em contato com a panela e ficam mais elegantes.',
        comoFazer: 'Incline a faca a uns 45° em relação ao legume e corte fatias de espessura constante.',
        usos: 'Salteados orientais, aspargos, cebolinha, baguete para bruschetta.',
        exemplos: ['Cenoura e salsão em diagonal num yakissoba', 'Cebolinha em diagonal para finalizar'],
      },
      {
        id: 'paysanne',
        nome: 'Paysanne',
        pronuncia: 'peizán',
        medida: '10 a 12 mm de lado, 1 a 3 mm de espessura',
        forma: { tipo: 'quadradinhos' },
        descricao: 'Lâminas finas "à camponesa", que seguem o formato do legume: quadradas, triangulares ou redondas.',
        comoFazer: 'Corte bastões de 1,2 cm de lado e depois fatie em lâminas finas de 1 a 3 mm.',
        usos: 'Sopas camponesas e caldos de cozimento rápido; o corte fino cozinha em poucos minutos.',
        exemplos: ['Sopa paysanne de legumes', 'Repolho e cenoura num caldo rápido'],
      },
      {
        id: 'losange',
        nome: 'Losange (losango)',
        pronuncia: 'lozânj',
        medida: '10 a 12 mm de lado, 3 mm de espessura',
        forma: { tipo: 'losango' },
        descricao: 'Lâminas em forma de losango. Corte decorativo para guarnições.',
        comoFazer: 'Corte tiras de 1 cm de largura e 3 mm de espessura; depois corte as tiras na diagonal.',
        usos: 'Guarnições decorativas, legumes glaceados, vagem.',
        exemplos: ['Vagem em losango salteada', 'Pimentão em losango para decorar'],
      },
    ],
  },
  {
    id: 'ervas',
    titulo: 'Folhas, ervas e cebola',
    intro: 'Técnicas para ingredientes que não viram bloco: folhas, ervas e a cebola, que tem camadas.',
    cortes: [
      {
        id: 'chiffonade',
        nome: 'Chiffonade',
        pronuncia: 'chifonád',
        medida: 'Fitas de 1 a 2 mm de largura',
        forma: { tipo: 'fitas' },
        descricao: 'Fitas bem finas de folhas. "Chiffon" é trapo em francês: as fitinhas lembram retalhos de tecido.',
        comoFazer: 'Empilhe as folhas, enrole como um charutinho apertado e corte fatias finas com a faca bem afiada (faca cega escurece a folha).',
        usos: 'Manjericão, hortelã, sálvia, couve, alface e repolho.',
        exemplos: ['Couve à mineira', 'Manjericão por cima de uma massa ao sugo'],
        receitas: [
          { slug: 'frango-com-veloute-e-concasse', titulo: 'Frango com Velouté e Concassê', onde: 'chiffonade de manjericão' },
          { slug: 'yakissoba-carne-cogumelos', titulo: 'Yakissoba de Carne com Cogumelos', onde: 'couve em chiffonade' },
        ],
      },
      {
        id: 'ciseler',
        nome: 'Ciseler',
        pronuncia: 'sizlê',
        medida: 'Cubinhos de 2 a 3 mm',
        forma: { tipo: 'cubinhos' },
        descricao: 'Picar a cebola (ou chalota) em cubinhos bem regulares sem esmagar, aproveitando as camadas dela. Nas ervas, ciseler é cortar fino sem amassar.',
        comoFazer: 'Corte a cebola ao meio mantendo a raiz. Faça cortes verticais finos sem chegar na raiz, depois 1 ou 2 cortes horizontais e, por fim, corte transversalmente.',
        usos: 'Base de refogados, risotos, molhos e vinagretes.',
        exemplos: ['Cebola em ciseler para o refogado de um risoto', 'Chalota em ciseler num molho bercy'],
        receitas: [
          { slug: 'risoto-de-parmesao', titulo: 'Risoto de Parmesão', onde: 'cebola em ciseler no refogado' },
          { slug: 'risoto-de-funghi', titulo: 'Risoto de Funghi', onde: 'cebola picada no refogado' },
        ],
      },
      {
        id: 'hacher',
        nome: 'Hacher (picar)',
        pronuncia: 'achê',
        medida: 'Pedaços pequenos e irregulares',
        forma: { tipo: 'picado' },
        descricao: 'Picar fino, sem a preocupação de regularidade. É o corte do alho, das ervas e do chocolate.',
        comoFazer: 'Segure a ponta da faca na tábua com a outra mão e balance a lâmina para cima e para baixo, juntando o que se espalha.',
        usos: 'Alho, gengibre, salsinha, cebolinha, chocolate, nozes.',
        exemplos: ['Salsinha picada para finalizar', 'Chocolate picado para derreter'],
        receitas: [
          { slug: 'yakissoba-carne-cogumelos', titulo: 'Yakissoba de Carne com Cogumelos', onde: 'alho picado' },
          { slug: 'chocolate-quente', titulo: 'Chocolate Quente', onde: 'chocolate picado' },
          { slug: 'ovos-benedict', titulo: 'Ovos Benedict', onde: 'cebolinha picada' },
        ],
      },
    ],
  },
  {
    id: 'especiais',
    titulo: 'Preparos e cortes especiais',
    intro: 'Não são só formatos: alguns são preparos com nome próprio, que aparecem nas receitas e nas provas.',
    cortes: [
      {
        id: 'mirepoix',
        nome: 'Mirepoix',
        pronuncia: 'mirpuá',
        medida: 'Cubos rústicos de 1 a 2 cm (maiores para cozimentos longos)',
        forma: { tipo: 'caixa', c: 20, l: 20, a: 20 },
        descricao: 'Mistura aromática de 50% cebola, 25% cenoura e 25% salsão. O corte é rústico porque os legumes são coados no final; o tamanho acompanha o tempo de cozimento.',
        comoFazer: 'Corte em pedaços de tamanho parecido, sem preocupação estética. Fundos rápidos pedem cubos menores; fundos longos, maiores.',
        usos: 'Fundos, caldos, molhos e assados de panela.',
        exemplos: ['Base de um fundo escuro de vitela', 'Cama de legumes para assar um frango'],
        receitas: [{ slug: 'fundo-claro-de-frango', titulo: 'Fundo Claro de Frango', onde: 'mirepoix de cebola, cenoura e salsão' }],
      },
      {
        id: 'concasse',
        nome: 'Concassé (concassê)',
        pronuncia: 'concassê',
        medida: 'Cubos de 5 mm a 1 cm, sem pele e sem sementes',
        forma: { tipo: 'concasse' },
        descricao: 'Tomate pelado, sem sementes e picado. "Concasser" é quebrar grosseiramente.',
        comoFazer: 'Faça um X na base, mergulhe 15 a 20 s em água fervendo, passe para água com gelo, tire a pele, abra, retire as sementes e corte a polpa em cubos.',
        usos: 'Molhos, guarnições frescas, bruschettas, sopas.',
        exemplos: ['Tomate concassê com azeite e manjericão', 'Bruschetta de tomate'],
        receitas: [{ slug: 'frango-com-veloute-e-concasse', titulo: 'Frango com Velouté e Concassê', onde: 'concassê de tomate' }],
      },
      {
        id: 'tourne',
        nome: 'Tourné',
        pronuncia: 'turnê',
        medida: 'Cerca de 5 cm, 7 faces, formato de barril',
        forma: { tipo: 'tourne' },
        descricao: 'Corte clássico de prova: o legume vira um pequeno barril de sete faces iguais, com as pontas mais finas. Cozinha por igual e fica elegante no prato.',
        comoFazer: 'Corte blocos de 5 cm. Com uma faca de legumes (ou bico de pássaro), tire faixas curvas do topo à base, girando o legume, até formar sete faces.',
        usos: 'Batatas, cenouras e abobrinhas para guarnição de pratos clássicos.',
        exemplos: ['Batata tourné cozida e passada na manteiga', 'Cenoura tourné glaceada'],
      },
      {
        id: 'parisienne',
        nome: 'Parisienne',
        pronuncia: 'parizién',
        medida: 'Bolinhas de 2 a 3 cm',
        forma: { tipo: 'bolinha' },
        descricao: 'Bolinhas feitas com boleador. Na batata, viram as pommes parisiennes, douradas na manteiga.',
        comoFazer: 'Encoste o boleador na superfície, gire o pulso para afundar e tire uma esfera inteira.',
        usos: 'Batata, melão, cenoura e frutas para sobremesas.',
        exemplos: ['Pommes parisiennes douradas na manteiga', 'Bolinhas de melão para salada de frutas'],
      },
    ],
  },
];

export const dicas = [
  'Faca afiada corta; faca cega esmaga. Ervas escurecem e cebola faz chorar mais com faca cega.',
  'Mão em garra: dedos dobrados, segurando o alimento, com os nós dos dedos guiando a lateral da lâmina.',
  'Tábua firme: coloque um pano úmido embaixo pra ela não escorregar.',
  'Crie uma base plana antes de cortar legumes redondos: corte uma fatia fina de um lado e apoie esse lado na tábua.',
  'Uniformidade é o objetivo: pedaços do mesmo tamanho cozinham no mesmo tempo.',
  'Guarde as aparas: as sobras dos cortes regulares vão pro fundo, sopa ou purê.',
];
