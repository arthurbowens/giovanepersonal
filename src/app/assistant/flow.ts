/** Roteiro do assistente: perguntas, validações, indicação e mensagem final. */

export type Chave =
  | 'nome'
  | 'idade'
  | 'altura'
  | 'peso'
  | 'objetivo'
  | 'experiencia'
  | 'local'
  | 'tempo'
  | 'frequencia'
  | 'saude'
  | 'dificuldade';

export type Respostas = Partial<Record<Chave, string>>;

export interface Pergunta {
  chave: Chave;
  rotulo: string;
  texto: (primeiroNome: string) => string;
  placeholder: string;
  opcoes?: string[];
  /** Opções que abrem o campo de texto para a pessoa detalhar. */
  detalhar?: string[];
  numero?: { min: number; max: number; unidade: string };
}

export const SAUDACAO =
  'Oi! Eu sou o assistente virtual do Giovane Resende 💪 Vou fazer algumas perguntas rápidas para entender seu objetivo e indicar o melhor caminho.';

export const LOCAL_CASA = 'Em casa ou em qualquer lugar';
export const LOCAL_ACADEMIA = 'Na academia';
export const LOCAL_PRESENCIAL = 'Presencial na Evolução Academia';
export const OBJETIVO_EMAGRECER = 'Emagrecer';
export const OBJETIVO_MASSA = 'Ganhar massa muscular';

export const PERGUNTAS: Pergunta[] = [
  {
    chave: 'nome',
    rotulo: 'Nome',
    texto: () => 'Para começar, como você se chama?',
    placeholder: 'Seu nome',
  },
  {
    chave: 'idade',
    rotulo: 'Idade',
    texto: (nome) => `Prazer, ${nome}! Qual é a sua idade?`,
    placeholder: 'Ex: 32',
    numero: { min: 12, max: 99, unidade: 'anos' },
  },
  {
    chave: 'altura',
    rotulo: 'Altura',
    texto: () => 'Qual é a sua altura, em centímetros?',
    placeholder: 'Ex: 165',
    numero: { min: 100, max: 230, unidade: 'cm' },
  },
  {
    chave: 'peso',
    rotulo: 'Peso',
    texto: () => 'E o seu peso atual, em kg?',
    placeholder: 'Ex: 70',
    numero: { min: 30, max: 300, unidade: 'kg' },
  },
  {
    chave: 'objetivo',
    rotulo: 'Objetivo',
    texto: () => 'Qual é o seu principal objetivo?',
    placeholder: 'Conte seu objetivo',
    opcoes: [OBJETIVO_EMAGRECER, OBJETIVO_MASSA, 'Saúde e qualidade de vida', 'Outro'],
    detalhar: ['Outro'],
  },
  {
    chave: 'experiencia',
    rotulo: 'Experiência',
    texto: () => 'Você já treina?',
    placeholder: 'Sua experiência',
    opcoes: [
      'Nunca treinei',
      'Estou parado(a) há um tempo',
      'Treino há menos de 1 ano',
      'Treino há mais de 1 ano',
    ],
  },
  {
    chave: 'local',
    rotulo: 'Onde quer treinar',
    texto: () => 'Onde você prefere treinar?',
    placeholder: 'Local de treino',
    opcoes: [LOCAL_CASA, LOCAL_ACADEMIA, LOCAL_PRESENCIAL],
  },
  {
    chave: 'tempo',
    rotulo: 'Tempo por treino',
    texto: () => 'Quanto tempo você tem para cada treino?',
    placeholder: 'Tempo disponível',
    opcoes: ['Até 20 minutos', '30 minutos', '45 minutos', '1 hora ou mais'],
  },
  {
    chave: 'frequencia',
    rotulo: 'Frequência',
    texto: () => 'Quantas vezes por semana você consegue treinar?',
    placeholder: 'Frequência semanal',
    opcoes: ['2x', '3x', '4x', '5x ou mais'],
  },
  {
    chave: 'saude',
    rotulo: 'Saúde',
    texto: () => 'Você tem alguma lesão, dor ou problema de saúde?',
    placeholder: 'Descreva em poucas palavras',
    opcoes: ['Nenhum', 'Lesão', 'Dor', 'Problema de saúde'],
    detalhar: ['Lesão', 'Dor', 'Problema de saúde'],
  },
  {
    chave: 'dificuldade',
    rotulo: 'Maior dificuldade',
    texto: (nome) => `Por último, ${nome}: qual é a sua maior dificuldade hoje?`,
    placeholder: 'Conte sua dificuldade',
    opcoes: ['Falta de tempo', 'Constância', 'Alimentação', 'Motivação', 'Outro'],
    detalhar: ['Outro'],
  },
];

/** Devolve o valor pronto para exibir ou a mensagem de erro. */
export function validar(pergunta: Pergunta, entrada: string): { valor?: string; erro?: string } {
  const texto = entrada.trim();
  if (pergunta.numero) {
    const { min, max, unidade } = pergunta.numero;
    // Aceita "1,65" ou "1.65" para altura, convertendo para centímetros.
    let n = Number(texto.replace(',', '.').replace(/[^\d.]/g, ''));
    if (pergunta.chave === 'altura' && n > 0 && n < 3) n = Math.round(n * 100);
    if (!texto || !(n >= min && n <= max)) {
      return { erro: `Digite um número entre ${min} e ${max}.` };
    }
    return { valor: `${n} ${unidade}` };
  }
  return texto.length < 2 ? { erro: 'Escreva sua resposta para continuar.' } : { valor: texto };
}

export interface Indicacao {
  texto: string;
  /** Id da seção do programa indicado, quando houver. */
  programaId?: string;
}

export function indicar(r: Respostas): Indicacao {
  if (r.local === LOCAL_PRESENCIAL) {
    return { texto: 'Para você, o caminho é o treino com personal presencial na Evolução Academia.' };
  }
  // Os dois programas são voltados a emagrecimento e saúde; massa muscular vai direto ao Giovane.
  if (r.objetivo === OBJETIVO_MASSA) {
    return { texto: 'Para ganho de massa muscular, o melhor é o Giovane avaliar seu caso e orientar você.' };
  }
  if (r.local === LOCAL_CASA) {
    return {
      texto: 'Pelo que você contou, o Fit30 combina com você: treinos sem aparelhos, onde estiver.',
      programaId: 'fit30',
    };
  }
  return {
    texto: 'Pelo que você contou, o Você Mais Magra combina com você: musculação e corrida juntas.',
    programaId: 'voce-mais-magra',
  };
}

export function montarMensagem(r: Respostas): string {
  return [
    'Olá, Giovane! Respondi o assistente do site.',
    '',
    ...PERGUNTAS.map((p) => `${p.rotulo}: ${r[p.chave] ?? '-'}`),
    '',
    `Indicação do assistente: ${indicar(r).texto}`,
  ].join('\n');
}
