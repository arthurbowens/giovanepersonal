/**
 * Textos e links da landing page.
 * Preencha CONTATO.instagram antes de publicar.
 */

export const CONTATO = {
  /** Usuário do Instagram, sem @ e sem o endereço. Vazio = os CTAs só rolam a página. */
  instagram: 'giovanepersonalnutri',
};

export interface Programa {
  id: string;
  nome: string;
  selo: string;
  imagem: string;
  largura: number;
  altura: number;
  alt: string;
  titulo: string;
  descricao: string;
  beneficios: { icone: string; titulo: string; texto: string }[];
  idealPara: string;
  cta: string;
}

export const PROGRAMAS: Programa[] = [
  {
    id: 'fit30',
    nome: 'Fit30 · Corpo em Evolução',
    selo: 'Treine em qualquer lugar',
    imagem: 'images/fit30.jpg',
    largura: 342,
    altura: 511,
    alt: 'Fit30 Corpo em Evolução: programa de treinos e saúde em 30 dias',
    titulo: 'Sem tempo para academia? Treine onde você estiver.',
    descricao:
      '30 dias de treinos usando apenas o peso do seu corpo. Sem aparelhos, sem deslocamento e sem esperar a rotina “acalmar” para cuidar de você.',
    beneficios: [
      {
        icone: 'dumbbell',
        titulo: 'Treinos práticos e eficientes',
        texto: 'Nenhum aparelho: só você e o seu corpo.',
      },
      {
        icone: 'salad',
        titulo: 'Guia alimentar completo',
        texto: 'Para sua alimentação jogar a favor do treino.',
      },
      {
        icone: 'calendar',
        titulo: 'Programa de 30 dias',
        texto: 'Começo, meio e fim. Você sabe o que fazer.',
      },
      {
        icone: 'chat',
        titulo: '30 dias de suporte no WhatsApp',
        texto: 'Tire dúvidas durante o programa.',
      },
      {
        icone: 'infinity',
        titulo: 'Acesso vitalício',
        texto: 'Reveja e repita os treinos quando quiser.',
      },
    ],
    idealPara: 'mulheres com a agenda cheia que querem treinar em casa, na viagem ou onde der.',
    cta: 'Quero o Fit30',
  },
  {
    id: 'voce-mais-magra',
    nome: 'Você Mais Magra',
    selo: 'Método Força e Queima',
    imagem: 'images/voce-mais-magra.jpg',
    largura: 507,
    altura: 500,
    alt: 'Você Mais Magra: programa de emagrecimento',
    titulo: 'Musculação e corrida trabalhando juntas pelo seu emagrecimento.',
    descricao:
      'Pare de escolher entre o peso e a esteira. O Método Força e Queima concilia os dois em um programa pensado para emagrecer.',
    beneficios: [
      {
        icone: 'dumbbell',
        titulo: 'Força',
        texto: 'Musculação para fortalecer e dar forma ao corpo.',
      },
      {
        icone: 'footprints',
        titulo: 'Queima',
        texto: 'Corrida para aumentar o gasto de energia.',
      },
      {
        icone: 'target',
        titulo: 'Foco no emagrecimento',
        texto: 'Os dois treinos organizados com o mesmo objetivo.',
      },
      {
        icone: 'graduation',
        titulo: 'Método de profissional',
        texto: 'Criado por um educador físico formado desde 2010.',
      },
    ],
    idealPara: 'mulheres que podem ir à academia e querem emagrecer com direção.',
    cta: 'Quero o Você Mais Magra',
  },
];

export const DORES = [
  {
    icone: 'clock',
    titulo: '“Não tenho tempo”',
    texto: 'Trabalho, casa, família… e o seu cuidado fica sempre para depois.',
  },
  {
    icone: 'refresh',
    titulo: '“Começo e paro”',
    texto: 'A empolgação dura uma ou duas semanas e você volta à estaca zero.',
  },
  {
    icone: 'help',
    titulo: '“Não sei o que fazer”',
    texto: 'Treinos soltos da internet, sem ordem e sem saber se servem para você.',
  },
  {
    icone: 'heart',
    titulo: '“Não me reconheço”',
    texto: 'A roupa aperta, a disposição some e a autoestima vai junto.',
  },
];

export const PASSOS = [
  {
    titulo: 'Escolha seu programa',
    texto: 'Fit30 ou Você Mais Magra: chame o Giovane no Direct e diga qual quer.',
  },
  {
    titulo: 'Siga o plano',
    texto: 'Faça os treinos na ordem proposta, sem precisar inventar nada.',
  },
  {
    titulo: 'Mantenha a constância',
    texto: 'Um treino de cada vez. É a repetição que transforma corpo e hábito.',
  },
];

export const DUVIDAS = [
  {
    pergunta: 'Como faço para entrar em um programa?',
    resposta:
      'É só tocar em um dos botões da página e chamar o Giovane no Direct do Instagram, dizendo qual programa você quer.',
  },
  {
    pergunta: 'Qual programa é o certo para mim?',
    resposta:
      'Se você não consegue ir à academia ou quer treinar em qualquer lugar, vá de Fit30. Se você pode treinar na academia e quer unir musculação e corrida para emagrecer, o Você Mais Magra é o seu.',
  },
  {
    pergunta: 'Preciso de algum aparelho?',
    resposta:
      'No Fit30, não: todos os treinos usam apenas o seu corpo. O Você Mais Magra combina musculação e corrida, então você precisa de acesso aos equipamentos de musculação.',
  },
  {
    pergunta: 'O Fit30 tem suporte?',
    resposta: 'Sim. São 30 dias de suporte pelo WhatsApp durante o programa.',
  },
  {
    pergunta: 'Por quanto tempo posso acessar o Fit30?',
    resposta: 'O acesso é vitalício. Você pode rever e repetir os treinos quando quiser.',
  },
  {
    pergunta: 'Em quanto tempo vou ver resultado?',
    resposta:
      'Cada corpo responde de um jeito. O resultado depende da sua constância, alimentação, sono e ponto de partida, por isso não existe prazo ou número garantido.',
  },
  {
    pergunta: 'Tenho um problema de saúde. Posso fazer?',
    resposta:
      'Antes de começar, converse com seu médico e peça liberação para a prática de exercícios. Isso vale principalmente para quem tem lesões, doenças cardíacas, pressão alta, diabetes ou está grávida.',
  },
];
