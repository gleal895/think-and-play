/* ==========================================================================
   THINK & PLAY v12.0 — MÓDULO 1: CONFIGURAÇÃO DOS 7 MUNDOS, MOTOR DE IDADE,
   INGLÊS CAMBRIDGE (PRÉ-STARTERS → STARTERS + INFLUX → MOVERS → FLYERS)
   E ESPANHOL DELE ESCOLAR (PRIMEROS PASOS → A1 INICIAL → A1+ → A2)
   ========================================================================== */

const LIZ_PIN_EMOJIS = ['🦋', '🌈', '⭐', '🌸', '🐶', '🍓'];

function tpHashPin(pin) {
  const s = 'tp12:' + String(pin || '');
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return 'h12_' + (h >>> 0).toString(16).padStart(8, '0');
}

const PROFILE_META = {
  ester: {
    id: 'ester',
    name: 'Ester',
    birthDate: '2019-08-01',
    defaultPinHash: 'h12_564ef258',
    defaultPinLength: 8,
    pinType: 'numeric',
    avatarImg: './avatar-ester.jpg',
    fallbackEmoji: '👧🏽',
    roomTitle: 'Casinha dos Sonhos da Ester'
  },
  liz: {
    id: 'liz',
    name: 'Liz',
    birthDate: '2022-03-01',
    defaultPinHash: 'h12_ab382591',
    defaultPinLength: 3,
    pinType: 'emoji',
    avatarImg: './avatar-liz.jpg',
    fallbackEmoji: '🧒🏽',
    roomTitle: 'Casinha Mágica da Liz'
  },
  demo7: {
    id: 'demo7',
    name: 'Visitante (7 anos)',
    birthDate: '2019-06-15',
    defaultPinHash: '',
    defaultPinLength: 0,
    pinType: 'none',
    avatarImg: './avatar-demo.jpg',
    fallbackEmoji: '🦉',
    roomTitle: 'Casinha Demo (7 anos)',
    isDemo: true
  },
  demo4: {
    id: 'demo4',
    name: 'Visitante (4 anos)',
    birthDate: '2022-06-15',
    defaultPinHash: '',
    defaultPinLength: 0,
    pinType: 'none',
    avatarImg: './avatar-demo.jpg',
    fallbackEmoji: '🦉',
    roomTitle: 'Casinha Demo (4 anos)',
    isDemo: true
  }
};

function calcAgeFromDOB(dobStr) {
  if (!dobStr) return 7;
  const parts = String(dobStr).split('-').map(Number);
  if (parts.length !== 3) return 7;
  const [y, m, d] = parts;
  const now = new Date();
  let age = now.getFullYear() - y;
  const mDiff = (now.getMonth() + 1) - m;
  if (mDiff < 0 || (mDiff === 0 && now.getDate() < d)) age--;
  return Math.max(3, Math.min(14, age));
}

function getExpectedLevelForAge(age) {
  if (age <= 5) return 1; // Infantil 4-5 / Pré-Starters / Primeros Pasos
  if (age <= 7) return 2; // 1º-2º Ano Particular Forte / Cambridge Pre-A1 Starters / DELE A1 Inicial
  if (age <= 9) return 3; // 3º-4º Ano Particular Forte / Cambridge A1 Movers / DELE A1 Completo
  return 4;               // 5º-6º Ano Excelência / Cambridge A2 Flyers / DELE A2 Comunicativo
}

const LEVEL_NAMES = {
  1: { badge: '⭐ Nível 1', label: 'Descoberta (4–5 anos)', cambridge: 'Pré-Starters', dele: 'Primeros Pasos' },
  2: { badge: '⭐⭐ Nível 2', label: 'Fundação Forte (6–7 anos)', cambridge: 'Cambridge Pre-A1 Starters', dele: 'DELE Escolar A1 Inicial' },
  3: { badge: '⭐⭐⭐ Nível 3', label: 'Avanço (8–9 anos)', cambridge: 'Cambridge A1 Movers', dele: 'DELE Escolar A1+' },
  4: { badge: '🏆 Nível 4', label: 'Excelência (10–11 anos)', cambridge: 'Cambridge A2 Flyers', dele: 'DELE Escolar A2' }
};

const WORLDS_V9 = [
  {
    id: 'ingles',
    title: 'Inglês no Dia a Dia',
    shortTitle: 'Inglês',
    emoji: '🗣️',
    color: '#2563EB',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    subtitleEster: 'Cambridge (Starters → Flyers) + Revisão inFlux',
    subtitleLiz: 'Cores, bichinhos e rotina com voz nativa!',
    wefTag: 'Comunicação Global (Cambridge YLE)',
    langCode: 'en-US'
  },
  {
    id: 'espanhol',
    title: 'Espanhol no Dia a Dia',
    shortTitle: 'Espanhol',
    emoji: '🇪🇸',
    color: '#DC2626',
    bg: '#FEF2F2',
    border: '#FECACA',
    subtitleEster: 'DELE Escolar (Primeros Pasos → A2)',
    subtitleLiz: '¡Hola! Cores, frutas e bichinhos em espanhol!',
    wefTag: 'Segundo Idioma (DELE Cervantes)',
    langCode: 'es-ES'
  },
  {
    id: 'leitura',
    title: 'Leitura & Escrita',
    shortTitle: 'Leitura',
    emoji: '📖',
    color: '#DB2777',
    bg: '#FDF2F8',
    border: '#FBCFE8',
    subtitleEster: 'Sílabas, dígrafos, ortografia e interpretação',
    subtitleLiz: 'Rimas, sons das palavras e historinhas!',
    wefTag: 'Comunicação & Interpretação',
    langCode: 'pt-BR'
  },
  {
    id: 'logica',
    title: 'Números & Lógica',
    shortTitle: 'Lógica',
    emoji: '🔢',
    color: '#D97706',
    bg: '#FFFBEB',
    border: '#FDE68A',
    subtitleEster: 'Contas, troco, tabuada, frações e pensamento crítico',
    subtitleLiz: 'Contar, formas mágicas e achar o intruso!',
    wefTag: 'Pensamento Analítico & Crítico',
    langCode: 'pt-BR'
  },
  {
    id: 'ciencias',
    title: 'Ciências & Invenções',
    shortTitle: 'Invenções',
    emoji: '🔬',
    color: '#059669',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    subtitleEster: 'Experimentos, engenharia, natureza e espaço',
    subtitleLiz: 'Plantinhas, cores mágicas e descobertas!',
    wefTag: 'Criatividade & Método Científico',
    langCode: 'pt-BR'
  },
  {
    id: 'futuro',
    title: 'Mundo Digital & IA',
    shortTitle: 'Digital & IA',
    emoji: '💻',
    color: '#7C3AED',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    subtitleEster: 'Algoritmos, IA & Dados, Escudo Digital e checar fatos',
    subtitleLiz: 'Robozinho Bibi, sequências e brincar seguro!',
    wefTag: 'WEF 2030: IA, Algoritmos & Cibersegurança',
    langCode: 'pt-BR'
  },
  {
    id: 'emocoes',
    title: 'Emoções & Mente Saudável',
    shortTitle: 'Emoções',
    emoji: '💛',
    color: '#E11D48',
    bg: '#FFF1F2',
    border: '#FECDD3',
    subtitleEster: 'Inteligência emocional, calma, empatia, autoestima e amizade',
    subtitleLiz: 'Sentimentos, respiração da florzinha e abraço amigo!',
    wefTag: 'Inteligência Emocional & Saúde Mental',
    langCode: 'pt-BR'
  }
];

/* Marcos progressivos por idade (4 a 11 anos) — Escola Particular Forte + Cambridge + DELE + WEF 2030 */
const AGE_MILESTONES_V9 = {
  4: {
    stageLabel: 'Infantil 4 (Pré I — Nível Forte)',
    summary: 'Base sólida em consciência fonológica, vocabulário oral em Inglês e Espanhol, contagem real até 10, lógica visual e emoções.',
    targets: {
      ingles: ['Reconhecer cores, bichinhos e rotina ouvindo inglês', 'Usar 10+ blocos curtos ("Water, please!", "Thank you!")'],
      espanhol: ['Cumprimentar ("¡Hola!", "¡Gracias!") e reconhecer cores em espanhol', 'Associar animais e frutas simples ao som em espanhol'],
      leitura: ['Perceber rimas (gato/pato, mão/pão) e sons iniciais', 'Recontar história curta com começo, meio e fim'],
      logica: ['Contar objetos reais até 10 apontando um por um', 'Classificar por cor/forma e descobrir quem não pertence'],
      ciencias: ['Observar plantas, água e sol com curiosidade', 'Fazer misturas simples de cores e dar palpites'],
      futuro: ['Seguir sequência lógica de 3 comandos (pré-algoritmo)', 'Reconhecer telas com tempo combinado pelos pais'],
      emocoes: ['Nomear alegria, tristeza, raiva e medo', 'Praticar a respiração da florzinha para se acalmar']
    }
  },
  5: {
    stageLabel: 'Infantil 5 (Pré II — Nível Forte)',
    summary: 'Ponte para alfabetização, somas concretas até 10, blocos completos em Inglês e Espanhol e raciocínio de causa-efeito.',
    targets: {
      ingles: ['Entender instruções simples sem tradução', 'Usar 20+ frases do dia a dia com boa pronúncia'],
      espanhol: ['Dizer o próprio nome, idade e cores favoritas em espanhol', 'Usar expressões de cortesia ("Por favor", "Muchas gracias")'],
      leitura: ['Separar palavras em sílabas batendo palmas', 'Reconhecer vogais, consoantes e ler sílabas simples'],
      logica: ['Somar e tirar pequenas quantidades até 10', 'Completar padrões visuais e sequências lógicas'],
      ciencias: ['Explicar o porquê de um teste simples', 'Entender ciclos básicos da natureza (dia/noite, plantas)'],
      futuro: ['Ordenar 4 passos de um algoritmo lúdico', 'Pedir ajuda a um adulto antes de clicar em telas'],
      emocoes: ['Esperar a vez, compartilhar e pedir desculpas com sinceridade', 'Identificar o que deixa o coração calmo e seguro']
    }
  },
  6: {
    stageLabel: '1º Ano Fundamental (Escola Particular Forte + Pre-A1)',
    summary: 'Alfabetização consolidada, cálculo mental até 20, início de Cambridge Pre-A1 Starters e DELE A1 Inicial, e segurança digital básica.',
    targets: {
      ingles: ['Dominar "What is this/that?" e objetos escolares', 'Usar "There is / There are" para contar objetos'],
      espanhol: ['Usar "¿Qué es esto?" e "Hay..." para objetos do cotidiano', 'Reconhecer números até 20 e família em espanhol'],
      leitura: ['Ler frases curtas com compreensão e fluência', 'Diferenciar sons parecidos (P/B, T/D, F/V)'],
      logica: ['Resolver somas e subtrações mentais até 20', 'Lidar com valores simples de dinheiro (R$ 1 a R$ 20)'],
      ciencias: ['Formular hipótese antes de experimentar', 'Entender propriedades simples (flutua/afunda, formas fortes)'],
      futuro: ['Entender o que é algoritmo (passo a passo claro)', 'Regra do Escudo Digital: nunca passar dados a estranhos'],
      emocoes: ['Lidar com frustração sem explodir usando a pausa calma', 'Expressar sentimentos com palavras ("Eu fiquei triste porque...")']
    }
  },
  7: {
    stageLabel: '2º Ano Fundamental (Escola Particular Forte + Cambridge Starters + DELE A1 + WEF 2030)',
    summary: 'Domínio completo de Cambridge Pre-A1 Starters (incl. inFlux U1–U4), DELE A1 Inicial, alfabetização/interpretação, matemática escolar (até 110, medidas, R$), IA/cibersegurança e saúde emocional.',
    targets: {
      ingles: ['Dominar Unit 3 (Fruits & Veggies, This/That/These/Those, It\'s/They\'re) e Unit 4 (Toys, 11–20, Do you have?)', 'Usar preposições, Can, Present Continuous e diálogos reais'],
      espanhol: ['Usar ¿Qué es esto/eso?, Estos/Esos e Hay uno/dos no dia a dia (DELE A1 Inicial)', 'Pedir comida/água, falar de escola, família e rotina simples em espanhol'],
      leitura: ['Dominar sílabas, pares mínimos (P/B, F/V, T/D), dígrafos (CH, LH, NH), ordem alfabética e pontuação', 'Interpretar ideia principal, personagem e desfecho de textos curtos'],
      logica: ['Dominar dezenas/unidades até 110, medidas (tempo, dinheiro R$, comprimento) e cálculo mental', 'Entender multiplicação por grupos, metades/quartos e separar Fato vs. Opinião'],
      ciencias: ['Explicar engenharia de triângulos, densidade (flutua/afunda) e ciclo da água', 'Propor melhorias criativas após testar uma hipótese'],
      futuro: ['Entender como IA aprende por dados/padrões (e pode errar!)', 'Aplicar o Escudo Digital e não clicar em armadilhas online'],
      emocoes: ['Praticar resiliência diante de erros e desafios difíceis', 'Construir empatia, autoestima saudável e pedir ajuda aos pais']
    }
  },
  8: {
    stageLabel: '3º Ano Fundamental (Cambridge A1 Movers + DELE A1 Completo + WEF 2030)',
    summary: 'Avanço para Cambridge A1 Movers (passado simples, comparativos, rotina), DELE A1 completo, tabuada/divisão, ortografia forte e pensamento crítico digital.',
    targets: {
      ingles: ['Usar passado simples (played, went, was/were) e comparativos (bigger/faster)', 'Sustentar minidiálogos e ler pequenas histórias (A1 Movers)'],
      espanhol: ['Expressar gostos ("Me gusta / No me gusta"), horas, clima e roupas (DELE A1)', 'Descrever lugares da cidade e preposições em espanhol'],
      leitura: ['Dominar ortografia (S/Z/SS/Ç, R/RR, G/J) e sinônimos/antônimos', 'Fazer inferências sobre informações implícitas no texto'],
      logica: ['Dominar tabuada, divisão exata e problemas de 2 etapas', 'Ler relógio, medidas e resolver desafios lógicos'],
      ciencias: ['Compreender Sistema Solar, energia e cadeias alimentares', 'Relacionar ciência, tecnologia e sustentabilidade'],
      futuro: ['Criar algoritmos com decisão (Se... Então...)', 'Checar informações e combater fake news'],
      emocoes: ['Reconhecer ansiedade antes de provas e usar técnicas de calma', 'Resolver conflitos entre amigos com diálogo respeitoso']
    }
  },
  9: {
    stageLabel: '4º Ano Fundamental (Cambridge A1 Movers+ + DELE A1/A2 + WEF 2030)',
    summary: 'Autonomia bilíngue/trilíngue, raciocínio proporcional, produção textual estruturada e método científico com controle de variáveis.',
    targets: {
      ingles: ['Usar advérbios de frequência (always/sometimes/never) e "have to"', 'Compreender áudios mais longos e responder perguntas abertas'],
      espanhol: ['Contar experiências simples no passado e rotinas completas', 'Ler diálogos curtos em espanhol com compreensão autônoma'],
      leitura: ['Escrever parágrafos coesos com início, conflito e solução', 'Revisar a própria ortografia e pontuação'],
      logica: ['Resolver problemas com frações equivalentes, perímetro e gráficos', 'Tomar decisões usando dados de tabelas'],
      ciencias: ['Planejar experimentos mudando 1 variável por vez', 'Explicar fenômenos físicos (ímãs, alavancas, luz)'],
      futuro: ['Usar ferramentas digitais com ética e pensamento crítico', 'Proteger privacidade e reputação digital'],
      emocoes: ['Estabelecer limites saudáveis ("Não gostei, pare por favor")', 'Cultivar gratidão, autoconfiança e rotina equilibrada de sono']
    }
  },
  10: {
    stageLabel: '5º Ano+ (Cambridge A2 Flyers + DELE A2 + Fluência Digital WEF 2030)',
    summary: 'Excelência acadêmica internacional: Cambridge A2 Flyers, DELE A2 Comunicativo, porcentagens/dados, leitura crítica e uso criativo de IA.',
    targets: {
      ingles: ['Usar futuro (going to / will), Present Perfect e condicionais (If...)', 'Comunicar ideias e histórias completas em inglês (A2 Flyers)'],
      espanhol: ['Falar sobre passado, planos futuros ("voy a...") e viagens (DELE A2)', 'Compreender conversas naturais em espanhol'],
      leitura: ['Argumentar com clareza, resumir textos informativos e analisar fontes', 'Dominar classes gramaticais aplicadas à escrita'],
      logica: ['Calcular porcentagens do cotidiano e interpretar gráficos/estatísticas', 'Resolver problemas complexos de raciocínio dedutivo'],
      ciencias: ['Projetar protótipos iterativos (testar, falhar, aprimorar)', 'Conectar ciência, inovação e impacto no planeta'],
      futuro: ['Criar bons prompts e auditar criticamente respostas de IA', 'Exercer cidadania digital ética'],
      emocoes: ['Liderar com escuta ativa, empatia e calma sob pressão', 'Cuidar da saúde mental equilibrando estudos, lazer e família']
    }
  }
};

/* ================= BANCO PROCEDURAL CAMBRIDGE / INFLUX (ZERO REPETIÇÃO, 0 TOKENS!) ================= */
const INFLUX_OBJECTS = [
  // Unit 3 — Fruits (8)
  { sg: 'apple', pl: 'apples', art: 'an', ptSg: 'maçã', ptPl: 'maçãs', emoji: '🍎', group: 'fruit' },
  { sg: 'banana', pl: 'bananas', art: 'a', ptSg: 'banana', ptPl: 'bananas', emoji: '🍌', group: 'fruit' },
  { sg: 'pineapple', pl: 'pineapples', art: 'a', ptSg: 'abacaxi', ptPl: 'abacaxis', emoji: '🍍', group: 'fruit' },
  { sg: 'orange', pl: 'oranges', art: 'an', ptSg: 'laranja', ptPl: 'laranjas', emoji: '🍊', group: 'fruit' },
  { sg: 'grape', pl: 'grapes', art: 'a', ptSg: 'uva', ptPl: 'uvas', emoji: '🍇', group: 'fruit' },
  { sg: 'watermelon', pl: 'watermelons', art: 'a', ptSg: 'melancia', ptPl: 'melancias', emoji: '🍉', group: 'fruit' },
  { sg: 'strawberry', pl: 'strawberries', art: 'a', ptSg: 'morango', ptPl: 'morangos', emoji: '🍓', group: 'fruit' },
  { sg: 'mango', pl: 'mangoes', art: 'a', ptSg: 'manga', ptPl: 'mangas', emoji: '🥭', group: 'fruit' },
  // Unit 3 — Veggies (8)
  { sg: 'tomato', pl: 'tomatoes', art: 'a', ptSg: 'tomate', ptPl: 'tomates', emoji: '🍅', group: 'veggie' },
  { sg: 'broccoli', pl: 'broccoli', art: 'a', ptSg: 'brócolis', ptPl: 'brócolis', emoji: '🥦', group: 'veggie' },
  { sg: 'potato', pl: 'potatoes', art: 'a', ptSg: 'batata', ptPl: 'batatas', emoji: '🥔', group: 'veggie' },
  { sg: 'cucumber', pl: 'cucumbers', art: 'a', ptSg: 'pepino', ptPl: 'pepinos', emoji: '🥒', group: 'veggie' },
  { sg: 'cabbage', pl: 'cabbages', art: 'a', ptSg: 'repolho', ptPl: 'repolhos', emoji: '🥬', group: 'veggie' },
  { sg: 'lettuce', pl: 'lettuce', art: 'a', ptSg: 'alface', ptPl: 'alfaces', emoji: '🥗', group: 'veggie' },
  { sg: 'eggplant', pl: 'eggplants', art: 'an', ptSg: 'berinjela', ptPl: 'berinjelas', emoji: '🍆', group: 'veggie' },
  { sg: 'carrot', pl: 'carrots', art: 'a', ptSg: 'cenoura', ptPl: 'cenouras', emoji: '🥕', group: 'veggie' },
  // Unit 4 — Toys (10)
  { sg: 'bike', pl: 'bikes', art: 'a', ptSg: 'bicicleta', ptPl: 'bicicletas', emoji: '🚲', group: 'toy' },
  { sg: 'stuffed animal', pl: 'stuffed animals', art: 'a', ptSg: 'bicho de pelúcia', ptPl: 'bichos de pelúcia', emoji: '🧸', group: 'toy' },
  { sg: 'ball', pl: 'balls', art: 'a', ptSg: 'bola', ptPl: 'bolas', emoji: '⚽', group: 'toy' },
  { sg: 'kite', pl: 'kites', art: 'a', ptSg: 'pipa', ptPl: 'pipas', emoji: '🪁', group: 'toy' },
  { sg: 'puzzle', pl: 'puzzles', art: 'a', ptSg: 'quebra-cabeça', ptPl: 'quebra-cabeças', emoji: '🧩', group: 'toy' },
  { sg: 'car', pl: 'cars', art: 'a', ptSg: 'carrinho', ptPl: 'carrinhos', emoji: '🚗', group: 'toy' },
  { sg: 'doll', pl: 'dolls', art: 'a', ptSg: 'boneca', ptPl: 'bonecas', emoji: '🎎', group: 'toy' },
  { sg: 'puppet', pl: 'puppets', art: 'a', ptSg: 'fantoche', ptPl: 'fantoches', emoji: '🦊', group: 'toy' },
  { sg: 'skateboard', pl: 'skateboards', art: 'a', ptSg: 'skate', ptPl: 'skates', emoji: '🛹', group: 'toy' },
  { sg: 'jump rope', pl: 'jump ropes', art: 'a', ptSg: 'corda de pular', ptPl: 'cordas de pular', emoji: '🪢', group: 'toy' }
];

const SPANISH_OBJECTS = [
  { sg: 'manzana', pl: 'manzanas', art: 'una', ptSg: 'maçã', ptPl: 'maçãs', emoji: '🍎' },
  { sg: 'libro', pl: 'libros', art: 'un', ptSg: 'livro', ptPl: 'livros', emoji: '📕' },
  { sg: 'lápiz', pl: 'lápices', art: 'un', ptSg: 'lápis', ptPl: 'lápis', emoji: '✏️' },
  { sg: 'pelota', pl: 'pelotas', art: 'una', ptSg: 'bola', ptPl: 'bolas', emoji: '⚽' },
  { sg: 'gato', pl: 'gatos', art: 'un', ptSg: 'gato', ptPl: 'gatos', emoji: '🐱' },
  { sg: 'perro', pl: 'perros', art: 'un', ptSg: 'cachorro', ptPl: 'cachorros', emoji: '🐶' },
  { sg: 'estrella', pl: 'estrellas', art: 'una', ptSg: 'estrela', ptPl: 'estrelas', emoji: '⭐' },
  { sg: 'flor', pl: 'flores', art: 'una', ptSg: 'flor', ptPl: 'flores', emoji: '🌸' },
  { sg: 'silla', pl: 'sillas', art: 'una', ptSg: 'cadeira', ptPl: 'cadeiras', emoji: '🪑' },
  { sg: 'mochila', pl: 'mochilas', art: 'una', ptSg: 'mochila', ptPl: 'mochilas', emoji: '🎒' }
];

/* Gerador Procedural Visual para Prova inFlux (what / is / this / that / these / those / there is / there are) */
function generateInfluxQuizQuestions(count = 4, seenSet = new Set()) {
  const numWords = { 2: 'two', 3: 'three', 4: 'four' };
  const pool = [...INFLUX_OBJECTS].sort(() => Math.random() - 0.5);
  const out = [];

  for (let i = 0; i < count; i++) {
    const obj = pool[i % pool.length];
    const mode = i % 4; // 0: this/that, 1: these/those, 2: there is/are (1), 3: there is/are (plural)

    if (mode === 0) {
      const isNear = Math.random() > 0.5;
      const correct = isNear ? 'What is this?' : 'What is that?';
      const sceneHTML = isNear
        ? `<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">${obj.emoji}</span><div class="scene-caption">1 ${obj.ptSg} bem PERTO</div></div>`
        : `<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">${obj.emoji}</span><div class="scene-caption">1 ${obj.ptSg} lá LONGE</div></div>`;
      out.push({
        qId: `inf-dt-${obj.sg}-${isNear ? 'n' : 'f'}`,
        sceneHTML,
        q: isNear ? `Tem 1 ${obj.ptSg} bem PERTO da mão! Como perguntar "O que é isto?"` : `Tem 1 ${obj.ptSg} lá LONGE! Como perguntar "O que é aquilo?"`,
        qLang: 'pt-BR',
        options: [
          { text: 'What is this?', speak: 'What is this?', lang: 'en-US', pt: 'O que é isto? (1 perto)' },
          { text: 'What is that?', speak: 'What is that?', lang: 'en-US', pt: 'O que é aquilo? (1 longe)' },
          { text: 'What are these?', speak: 'What are these?', lang: 'en-US', pt: 'O que são estes? (vários perto)' }
        ],
        correctText: correct,
        why: isNear
          ? `Usamos "What is this?" para 1 coisa PERTO! Resposta: "It is ${obj.art} ${obj.sg}."`
          : `Usamos "What is that?" para 1 coisa LONGE! Resposta: "It is ${obj.art} ${obj.sg}."`,
        enAudio: `${correct} It is ${obj.art} ${obj.sg}.`,
        ptMeaning: isNear ? `O que é isto? É um(a) ${obj.ptSg}.` : `O que é aquilo? É um(a) ${obj.ptSg}.`
      });
    } else if (mode === 1) {
      const isNear = Math.random() > 0.5;
      const qty = 3;
      const correct = isNear ? 'What are these?' : 'What are those?';
      const itemsStr = obj.emoji.repeat(qty);
      const sceneHTML = isNear
        ? `<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">${itemsStr}</span><div class="scene-caption">${qty} ${obj.ptPl} bem PERTO</div></div>`
        : `<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">${itemsStr}</span><div class="scene-caption">${qty} ${obj.ptPl} lá LONGE</div></div>`;
      out.push({
        qId: `inf-pl-${obj.pl}-${isNear ? 'n' : 'f'}`,
        sceneHTML,
        q: isNear ? `Tem ${qty} ${obj.ptPl} bem PERTO! Qual pergunta usar?` : `Tem ${qty} ${obj.ptPl} lá LONGE! Qual pergunta usar?`,
        qLang: 'pt-BR',
        options: [
          { text: 'What are these?', speak: 'What are these?', lang: 'en-US', pt: 'O que são estes? (vários perto)' },
          { text: 'What are those?', speak: 'What are those?', lang: 'en-US', pt: 'O que são aqueles? (vários longe)' },
          { text: 'What is this?', speak: 'What is this?', lang: 'en-US', pt: 'O que é isto? (só 1 perto)' }
        ],
        correctText: correct,
        why: isNear
          ? `Para VÁRIAS coisas PERTO usamos "What are these?" → "They are ${obj.pl}!"`
          : `Para VÁRIAS coisas LONGE usamos "What are those?" → "They are ${obj.pl}!"`,
        enAudio: `${correct} They are ${obj.pl}.`,
        ptMeaning: isNear ? `O que são estes? São ${obj.ptPl}.` : `O que são aqueles? São ${obj.ptPl}.`
      });
    } else if (mode === 2) {
      const correct = `There is ${obj.art} ${obj.sg}.`;
      out.push({
        qId: `inf-ti-${obj.sg}`,
        sceneHTML: `<div class="visual-scene"><span class="scene-item" style="font-size:2.8em;">${obj.emoji}</span><div class="scene-caption">Existe apenas 1 ${obj.ptSg} aqui!</div></div>`,
        q: `Olhe a figura! Como dizer "Há 1 ${obj.ptSg}" em inglês?`,
        qLang: 'pt-BR',
        options: [
          { text: correct, speak: correct, lang: 'en-US', pt: `Há um(a) ${obj.ptSg}.` },
          { text: `There are ${obj.art} ${obj.sg}.`, speak: `There are ${obj.art} ${obj.sg}.`, lang: 'en-US', pt: 'Errado: are é para vários!' },
          { text: `Those is ${obj.art} ${obj.sg}.`, speak: `Those is ${obj.art} ${obj.sg}.`, lang: 'en-US', pt: 'Errado: those é plural longe!' }
        ],
        correctText: correct,
        why: `Quando existe APENAS 1 coisa, usamos sempre "There is"!`,
        enAudio: correct,
        ptMeaning: `Há um(a) ${obj.ptSg}.`
      });
    } else {
      const qty = [2, 3, 4][Math.floor(Math.random() * 3)];
      const nWord = numWords[qty];
      const correct = `There are ${nWord} ${obj.pl}.`;
      out.push({
        qId: `inf-ta-${obj.pl}-${qty}`,
        sceneHTML: `<div class="visual-scene"><span class="scene-item">${obj.emoji.repeat(qty)}</span><div class="scene-caption">Existem ${qty} ${obj.ptPl} aqui!</div></div>`,
        q: `Conte na figura! Como dizer "Há ${qty} ${obj.ptPl}" em inglês?`,
        qLang: 'pt-BR',
        options: [
          { text: correct, speak: correct, lang: 'en-US', pt: `Há ${qty} ${obj.ptPl}.` },
          { text: `There is ${nWord} ${obj.pl}.`, speak: `There is ${nWord} ${obj.pl}.`, lang: 'en-US', pt: 'Errado: is é só para 1!' },
          { text: `This are ${nWord} ${obj.pl}.`, speak: `This are ${nWord} ${obj.pl}.`, lang: 'en-US', pt: 'Errado: para existir usamos There are!' }
        ],
        correctText: correct,
        why: `Para 2 ou mais coisas usamos sempre "There are" + plural (${obj.pl})!`,
        enAudio: correct,
        ptMeaning: `Há ${qty} ${obj.ptPl}.`
      });
    }
  }
  return out;
}

/* Gerador Procedural de Espanhol DELE (Hay / Esto / Eso / Plural) */
function generateSpanishQuizQuestions(count = 3, seenSet = new Set()) {
  const numEs = { 2: 'dos', 3: 'tres', 4: 'cuatro' };
  const pool = [...SPANISH_OBJECTS].sort(() => Math.random() - 0.5);
  const candidates = [];
  pool.forEach((obj, idx) => {
    const qty = [2, 3, 4][(idx + Math.floor(Math.random() * 3)) % 3];
    const correctHay = `Hay ${numEs[qty]} ${obj.pl}.`;
    candidates.push({
      qId: `es-hay-${obj.pl}-${qty}`,
      sceneHTML: `<div class="visual-scene"><span class="scene-item">${obj.emoji.repeat(qty)}</span><div class="scene-caption">${qty} ${obj.ptPl}</div></div>`,
      q: `Como dizer "Há ${qty} ${obj.ptPl}" em espanhol?`,
      qLang: 'pt-BR',
      options: [
        { text: correctHay, speak: correctHay, lang: 'es-ES', pt: `Há ${qty} ${obj.ptPl}.` },
        { text: `Hay ${obj.art} ${obj.sg}.`, speak: `Hay ${obj.art} ${obj.sg}.`, lang: 'es-ES', pt: `Há 1 ${obj.ptSg}.` },
        { text: `¡Buenas noches!`, speak: `Buenas noches`, lang: 'es-ES', pt: 'Boa noite!' }
      ],
      correctText: correctHay,
      why: `Em espanhol usamos "Hay" tanto para 1 quanto para vários: "${correctHay}"!`,
      enAudio: correctHay,
      enAudioLang: 'es-ES',
      ptMeaning: `Há ${qty} ${obj.ptPl}.`
    });
    const correctQue = `Es ${obj.art} ${obj.sg}.`;
    candidates.push({
      qId: `es-que-${obj.sg}`,
      sceneHTML: `<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">${obj.emoji}</span><div class="scene-caption">¿Qué es esto?</div></div>`,
      q: `Alguém apontou para a figura e perguntou em espanhol o que é isso. Qual é a resposta certa?`,
      qLang: 'pt-BR',
      options: [
        { text: correctQue, speak: correctQue, lang: 'es-ES', pt: `É um(a) ${obj.ptSg}.` },
        { text: 'Me llamo Ester.', speak: 'Me llamo Ester.', lang: 'es-ES', pt: 'Meu nome é Ester.' },
        { text: 'Muchas gracias.', speak: 'Muchas gracias.', lang: 'es-ES', pt: 'Muito obrigada.' }
      ],
      correctText: correctQue,
      why: `"¿Qué es esto?" significa "O que é isto?" e respondemos "${correctQue}"!`,
      enAudio: `¿Qué es esto? ${correctQue}`,
      enAudioLang: 'es-ES',
      ptMeaning: `O que é isto? É um(a) ${obj.ptSg}.`
    });
  });
  const fresh = candidates.filter(c => !seenSet.has(c.qId)).sort(() => Math.random() - 0.5);
  const seen = candidates.filter(c => seenSet.has(c.qId)).sort(() => Math.random() - 0.5);
  return [...fresh, ...seen].slice(0, count);
}

/* ================= TRILHA COMPLETA: INGLÊS (CAMBRIDGE 1-4) & ESPANHOL (DELE 1-4) ================= */
function buildLanguageLessonsV9() {
  return [
    /* ---------- INGLÊS — NÍVEL 1: PRÉ-STARTERS (4–5 ANOS) ---------- */
    {
      id: 'ing-1-1', world: 'ingles', level: 1, order: 1,
      subtopic: 'Saudações & Cores', skillTag: 'Pré-Starters',
      title: 'Hello! Cores & Amigos', emoji: '🎨',
      sceneEmoji: '👋 🍇 🦩 🦆',
      concept: { title: 'Cumprimentar e falar cores em inglês!', text: 'Usamos "Hello!" para dizer Oi, e nomes alegres para as cores: Purple (roxo), Pink (rosa), Blue (azul) e Yellow (amarelo).', speak: 'Usamos Hello para dizer oi, e aprendemos as cores roxo, rosa, azul e amarelo em inglês!' },
      chunks: [
        { emoji: '👋', target: 'Hello! How are you?', lang: 'en-US', pt: 'Oi! Como você está?' },
        { emoji: '🟣🩷', target: 'Purple and pink!', lang: 'en-US', pt: 'Roxo e rosa!' },
        { emoji: '🐟🔵', target: 'Blue fish!', lang: 'en-US', pt: 'Peixe azul!' },
        { emoji: '☀️🟡', target: 'Yellow sun!', lang: 'en-US', pt: 'Sol amarelo!' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Ouça o áudio em inglês e toque na fruta certa!',
        clues: [{ label: '🇺🇸 Ouvir em Inglês', speak: 'It is purple and yummy!', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'É roxo e muito gostoso!', lang: 'pt-BR' }],
        candidates: [
          { id: 'c1', emoji: '🍇', label: 'Uva (Purple)', speak: 'Purple grape', lang: 'en-US', pt: 'Uva roxa', correct: true },
          { id: 'c2', emoji: '🍌', label: 'Banana (Yellow)', speak: 'Yellow banana', lang: 'en-US', pt: 'Banana amarela', correct: false },
          { id: 'c3', emoji: '🍓', label: 'Morango (Red)', speak: 'Red strawberry', lang: 'en-US', pt: 'Morango vermelho', correct: false }
        ]
      },
      quizPool: [
        { qId: 'i11-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍇</span></div>', q: 'Qual é a cor desta uva em inglês?', qLang: 'pt-BR', options: [{ text: '🟣 Purple', speak: 'Purple', lang: 'en-US', pt: 'Roxo' }, { text: '🟡 Yellow', speak: 'Yellow', lang: 'en-US', pt: 'Amarelo' }, { text: '🔵 Blue', speak: 'Blue', lang: 'en-US', pt: 'Azul' }], correctText: '🟣 Purple', why: 'Purple significa roxo!', enAudio: 'Purple!', ptMeaning: 'Roxo!' },
        { qId: 'i11-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🦩</span></div>', q: 'Como falamos ROSA em inglês?', qLang: 'pt-BR', options: [{ text: '🩷 Pink', speak: 'Pink', lang: 'en-US', pt: 'Rosa' }, { text: '🟢 Green', speak: 'Green', lang: 'en-US', pt: 'Verde' }, { text: '🔵 Blue', speak: 'Blue', lang: 'en-US', pt: 'Azul' }], correctText: '🩷 Pink', why: 'Pink significa rosa!', enAudio: 'Pink!', ptMeaning: 'Rosa!' },
        { qId: 'i11-3', sceneHTML: '<div class="visual-scene"><span class="scene-item">👋</span></div>', q: 'Como cumprimentar um amigo em inglês?', qLang: 'pt-BR', options: [{ text: '👋 Hello!', speak: 'Hello!', lang: 'en-US', pt: 'Oi / Olá!' }, { text: '👟 Shoes!', speak: 'Shoes!', lang: 'en-US', pt: 'Sapatos!' }, { text: '🪑 Chair!', speak: 'Chair!', lang: 'en-US', pt: 'Cadeira!' }], correctText: '👋 Hello!', why: 'Hello significa Oi ou Olá!', enAudio: 'Hello!', ptMeaning: 'Oi!' }
      ]
    },
    {
      id: 'ing-1-2', world: 'ingles', level: 1, order: 2,
      subtopic: 'Rotina & Cortesia', skillTag: 'Pré-Starters',
      title: 'Pedir Água, Mãos & Dentes', emoji: '🧼',
      sceneEmoji: '💧 🧼 🪥 🙏',
      concept: { title: 'Palavras mágicas do dia a dia!', text: 'Para pedir água falamos "Water, please!". Para agradecer, "Thank you!". E antes de comer, "Wash your hands!"', speak: 'Hoje vamos praticar frases mágicas da rotina: pedir água, agradecer e lavar as mãos!' },
      chunks: [
        { emoji: '💧', target: 'Water, please!', lang: 'en-US', pt: 'Água, por favor!' },
        { emoji: '🙏', target: 'Thank you!', lang: 'en-US', pt: 'Obrigada!' },
        { emoji: '🧼', target: 'Wash your hands!', lang: 'en-US', pt: 'Lave as mãos!' },
        { emoji: '🪥', target: 'Brush your teeth!', lang: 'en-US', pt: 'Escove os dentes!' }
      ],
      practice: {
        type: 'sequence',
        prompt: 'Coloque a hora do lanche na ordem certa (1º → 2º → 3º):',
        steps: [
          { id: 's1', order: 1, emoji: '🧼', text: 'Lavar as mãos', speak: 'Wash your hands!', lang: 'en-US', pt: 'Lavar as mãos' },
          { id: 's2', order: 2, emoji: '🍓', text: 'Comer a fruta', speak: 'Eat the fruit!', lang: 'en-US', pt: 'Comer a fruta' },
          { id: 's3', order: 3, emoji: '🪥', text: 'Escovar os dentes', speak: 'Brush your teeth!', lang: 'en-US', pt: 'Escovar os dentes' }
        ]
      },
      quizPool: [
        { qId: 'i12-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">💧</span></div>', q: 'Você está com sede. Como pedir água educadamente em inglês?', qLang: 'pt-BR', options: [{ text: '💧 Water, please!', speak: 'Water, please!', lang: 'en-US', pt: 'Água, por favor!' }, { text: '🌙 Good night!', speak: 'Good night!', lang: 'en-US', pt: 'Boa noite!' }, { text: '🐟 Blue fish!', speak: 'Blue fish!', lang: 'en-US', pt: 'Peixe azul!' }], correctText: '💧 Water, please!', why: '"Water" é água e "please" é por favor!', enAudio: 'Water, please!', ptMeaning: 'Água, por favor!' },
        { qId: 'i12-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🙏</span></div>', q: 'Como agradecer dizendo "Obrigada" em inglês?', qLang: 'pt-BR', options: [{ text: '🙏 Thank you!', speak: 'Thank you!', lang: 'en-US', pt: 'Obrigada!' }, { text: '👟 Put on your shoes!', speak: 'Put on your shoes!', lang: 'en-US', pt: 'Coloque os sapatos!' }, { text: '☀️ Yellow sun!', speak: 'Yellow sun!', lang: 'en-US', pt: 'Sol amarelo!' }], correctText: '🙏 Thank you!', why: '"Thank you!" significa obrigada!', enAudio: 'Thank you!', ptMeaning: 'Obrigada!' },
        { qId: 'i12-3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🪥</span></div>', q: 'Qual frase significa "Escove os dentes!"?', qLang: 'pt-BR', options: [{ text: '🪥 Brush your teeth!', speak: 'Brush your teeth!', lang: 'en-US', pt: 'Escove os dentes!' }, { text: '🧼 Wash your hands!', speak: 'Wash your hands!', lang: 'en-US', pt: 'Lave as mãos!' }, { text: '🐶 Happy puppy!', speak: 'Happy puppy!', lang: 'en-US', pt: 'Cachorrinho feliz!' }], correctText: '🪥 Brush your teeth!', why: 'Teeth são dentes — Brush your teeth!', enAudio: 'Brush your teeth!', ptMeaning: 'Escove os dentes!' }
      ]
    },
    {
      id: 'ing-1-3', world: 'ingles', level: 1, order: 3,
      subtopic: 'Bichinhos & Família', skillTag: 'Pré-Starters',
      title: 'Pets & Minha Família', emoji: '🐶',
      sceneEmoji: '🐶 🐱 🐦 👧🏽',
      concept: { title: 'Apresentando pets e família!', text: 'Falamos "This is my mom" (Esta é minha mãe) e adoramos os pets: puppy/dog (cachorro), cat (gato), bird (passarinho) e frog (sapo)!', speak: 'Vamos conhecer os nomes dos bichinhos e da família em inglês!' },
      chunks: [
        { emoji: '👩🏽', target: 'This is my mom!', lang: 'en-US', pt: 'Esta é a minha mamãe!' },
        { emoji: '👨🏽', target: 'This is my dad!', lang: 'en-US', pt: 'Este é o meu papai!' },
        { emoji: '🐶', target: 'I have a happy dog!', lang: 'en-US', pt: 'Eu tenho um cachorro feliz!' },
        { emoji: '🐦', target: 'Look at the little bird!', lang: 'en-US', pt: 'Olhe o passarinho pequeno!' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Ouça em inglês e toque no bichinho certo!',
        clues: [{ label: '🇺🇸 Ouvir em Inglês', speak: 'It is a green frog!', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'É um sapinho verde!', lang: 'pt-BR' }],
        candidates: [
          { id: 'c1', emoji: '🐸', label: 'Green frog', speak: 'Green frog', lang: 'en-US', pt: 'Sapo verde', correct: true },
          { id: 'c2', emoji: '🐶', label: 'Happy dog', speak: 'Happy dog', lang: 'en-US', pt: 'Cachorro feliz', correct: false },
          { id: 'c3', emoji: '🐱', label: 'Sleepy cat', speak: 'Sleepy cat', lang: 'en-US', pt: 'Gato com sono', correct: false }
        ]
      },
      quizPool: [
        { qId: 'i13-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐱</span></div>', q: 'Como falamos GATO em inglês?', qLang: 'pt-BR', options: [{ text: '🐱 Cat', speak: 'Cat', lang: 'en-US', pt: 'Gato' }, { text: '🐶 Dog', speak: 'Dog', lang: 'en-US', pt: 'Cachorro' }, { text: '🐟 Fish', speak: 'Fish', lang: 'en-US', pt: 'Peixe' }], correctText: '🐱 Cat', why: 'Cat significa gato!', enAudio: 'It is a cat!', ptMeaning: 'É um gato!' },
        { qId: 'i13-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐦</span></div>', q: 'Qual animal é "Little bird"?', qLang: 'pt-BR', options: [{ text: '🐦 Passarinho', speak: 'Passarinho', lang: 'pt-BR' }, { text: '🐸 Sapo', speak: 'Sapo', lang: 'pt-BR' }, { text: '🐶 Cachorro', speak: 'Cachorro', lang: 'pt-BR' }], correctText: '🐦 Passarinho', why: 'Bird significa pássaro / passarinho!', enAudio: 'Little bird!', ptMeaning: 'Passarinho pequeno!' },
        { qId: 'i13-3', sceneHTML: '<div class="visual-scene"><span class="scene-item">👨🏽</span></div>', q: 'Como apresentar o papai em inglês?', qLang: 'pt-BR', options: [{ text: '👨🏽 This is my dad!', speak: 'This is my dad!', lang: 'en-US', pt: 'Este é meu papai!' }, { text: '💧 Water, please!', speak: 'Water, please!', lang: 'en-US', pt: 'Água, por favor!' }, { text: '🟣 Purple!', speak: 'Purple!', lang: 'en-US', pt: 'Roxo!' }], correctText: '👨🏽 This is my dad!', why: '"This is my dad!" apresenta o papai!', enAudio: 'This is my dad!', ptMeaning: 'Este é o meu papai!' }
      ]
    },

    /* ---------- INGLÊS — NÍVEL 2: CAMBRIDGE PRE-A1 STARTERS (+ PROVA INFLUX!) ---------- */
    {
      id: 'ing-2-1', world: 'ingles', level: 2, order: 1,
      subtopic: '🔥 Prova inFlux: Perto × Longe', skillTag: 'Cambridge Pre-A1 Starters',
      title: 'What is This/That? • These & Those', emoji: '👆',
      sceneEmoji: '👆🍎  👉🌳  👆📚📚  👉⭐⭐',
      proceduralType: 'influx',
      concept: {
        title: 'O Segredo de Perto × Longe e 1 × Vários!',
        text: '1 coisa PERTO → "What is this?" (It is a...). 1 coisa LONGE → "What is that?". VÁRIAS PERTO → "What are these?" (They are...). VÁRIAS LONGE → "What are those?"!',
        speak: 'Para uma coisa perto perguntamos What is this. Para várias perto, What are these. Para várias longe, What are those!'
      },
      chunks: [
        { target: 'What is this? It is a pencil.', lang: 'en-US', pt: 'O que é isto? É um lápis. (1 perto)' },
        { target: 'What is that? It is a star.', lang: 'en-US', pt: 'O que é aquilo? É uma estrela. (1 longe)' },
        { target: 'What are these? They are books.', lang: 'en-US', pt: 'O que são estes? São livros. (vários perto)' },
        { target: 'What are those? They are birds.', lang: 'en-US', pt: 'O que são aqueles? São pássaros. (vários longe)' }
      ],
      practice: {
        type: 'deduce',
        prompt: '👆 A mão está bem PERTO de 3 livros (📚📚📚). Qual pergunta em inglês está certa?',
        clues: [{ label: '🇺🇸 Ouvir Pista', speak: 'What are these? They are books!', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'O que são estes? São livros! Usamos these para vários bem perto.', lang: 'pt-BR' }],
        candidates: [
          { id: 'd1', emoji: '👆📚', label: 'What are these?', speak: 'What are these?', lang: 'en-US', pt: 'Vários PERTO', correct: true },
          { id: 'd2', emoji: '👉📚', label: 'What are those?', speak: 'What are those?', lang: 'en-US', pt: 'Vários LONGE', correct: false },
          { id: 'd3', emoji: '👆📕', label: 'What is this?', speak: 'What is this?', lang: 'en-US', pt: 'Apenas 1 PERTO', correct: false }
        ]
      },
      quizPool: [] // Alimentado dinamicamente por generateInfluxQuizQuestions(4)!
    },
    {
      id: 'ing-2-2', world: 'ingles', level: 2, order: 2,
      subtopic: '🔥 Prova inFlux: Quantidades', skillTag: 'Cambridge Pre-A1 Starters',
      title: 'There is × There are (No Quarto & Sala)', emoji: '🏠',
      sceneEmoji: '🏠 1🐱 = There is • 3🐶 = There are',
      proceduralType: 'influx',
      concept: {
        title: 'Existe 1 ou Existem Vários?',
        text: 'Para dizer que EXISTE 1 coisa em um lugar usamos "There is a..." (Ex.: There is a cat). Para 2 ou mais coisas usamos "There are..." (Ex.: There are three dogs)!',
        speak: 'Quando existe apenas uma coisa usamos There is. Quando existem duas ou mais coisas usamos There are!'
      },
      chunks: [
        { target: 'There is a cat on the bed.', lang: 'en-US', pt: 'Há um gato na cama. (1 coisa)' },
        { target: 'There is a lamp next to the sofa.', lang: 'en-US', pt: 'Há um abajur perto do sofá. (1 coisa)' },
        { target: 'There are two books on the desk.', lang: 'en-US', pt: 'Há dois livros na escrivaninha. (vários)' },
        { target: 'There are four toys in the box.', lang: 'en-US', pt: 'Há quatro brinquedos na caixa. (vários)' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Olhe: 🐱🐱🐱 (3 gatos na sala!). Qual frase está CERTA?',
        clues: [{ label: '🇺🇸 Ouvir em Inglês', speak: 'There are three cats!', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'Há três gatos! Como é mais de um, usamos There are.', lang: 'pt-BR' }],
        candidates: [
          { id: 't1', emoji: '✅', label: 'There are three cats.', speak: 'There are three cats.', lang: 'en-US', pt: 'Há três gatos.', correct: true },
          { id: 't2', emoji: '❌', label: 'There is three cats.', speak: 'There is three cats.', lang: 'en-US', pt: 'Errado: is é para 1 só!', correct: false },
          { id: 't3', emoji: '❌', label: 'This is three cats.', speak: 'This is three cats.', lang: 'en-US', pt: 'Errado!', correct: false }
        ]
      },
      quizPool: [] // Alimentado dinamicamente por generateInfluxQuizQuestions(4)!
    },
    {
      id: 'ing-2-3', world: 'ingles', level: 2, order: 3,
      subtopic: 'Onde está? & Restaurante', skillTag: 'Cambridge Pre-A1 Starters',
      title: 'Preposições (In, On, Under) & Pedidos', emoji: '🍽️',
      sceneEmoji: '📦 IN • 🪑 ON • 👇 UNDER • 🧃',
      concept: {
        title: 'Onde estão as coisas + Pedir com educação!',
        text: 'IN = dentro; ON = em cima; UNDER = embaixo! E no restaurante usamos "Can I have..., please?" e "It\'s delicious!"',
        speak: 'Usamos in para dentro, on para em cima, e under para embaixo!'
      },
      chunks: [
        { target: 'The ball is under the chair.', lang: 'en-US', pt: 'A bola está embaixo da cadeira.' },
        { target: 'The book is on the table.', lang: 'en-US', pt: 'O livro está em cima da mesa.' },
        { target: 'Can I have water, please?', lang: 'en-US', pt: 'Posso beber água, por favor?' },
        { target: 'It is delicious!', lang: 'en-US', pt: 'Está delicioso!' }
      ],
      practice: {
        type: 'budget',
        prompt: 'Monte um lanche com 3 itens sem passar de R$ 20 e diga seu pedido em inglês!',
        maxBudget: 20, requiredCount: 3,
        items: [
          { id: 'sw', label: '🥪 Sandwich', price: 9 },
          { id: 'jc', label: '🧃 Juice', price: 6 },
          { id: 'fr', label: '🍓 Strawberries', price: 5 },
          { id: 'wt', label: '💧 Water', price: 3 },
          { id: 'ic', label: '🍦 Ice cream', price: 8 }
        ],
        successSpeech: "Can I have a sandwich and juice, please?"
      },
      quizPool: [
        { qId: 'i23-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🪑 ⬇️ ⚽</span></div>', q: 'A bola está EMBAIXO da cadeira. Qual palavra usamos?', qLang: 'pt-BR', options: [{ text: 'Under', speak: 'Under', lang: 'en-US', pt: 'Embaixo' }, { text: 'On', speak: 'On', lang: 'en-US', pt: 'Em cima' }, { text: 'In', speak: 'In', lang: 'en-US', pt: 'Dentro' }], correctText: 'Under', why: 'Under significa embaixo!', enAudio: 'The ball is under the chair.', ptMeaning: 'A bola está embaixo da cadeira.' },
        { qId: 'i23-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">📦 🧸</span></div>', q: 'O ursinho está DENTRO da caixa. Como dizer?', qLang: 'pt-BR', options: [{ text: 'In the box', speak: 'In the box', lang: 'en-US', pt: 'Dentro da caixa' }, { text: 'Under the box', speak: 'Under the box', lang: 'en-US', pt: 'Embaixo da caixa' }, { text: 'Next to the box', speak: 'Next to the box', lang: 'en-US', pt: 'Ao lado da caixa' }], correctText: 'In the box', why: 'In significa dentro!', enAudio: 'The teddy bear is in the box.', ptMeaning: 'O ursinho está dentro da caixa.' },
        { qId: 'i23-3', sceneHTML: '<div class="visual-scene"><span class="scene-item">😋🍕</span></div>', q: 'Você amou o sabor da comida! Qual frase falar?', qLang: 'pt-BR', options: [{ text: "It's delicious!", speak: "It's delicious!", lang: 'en-US', pt: 'Está delicioso!' }, { text: 'Where is my bag?', speak: 'Where is my bag?', lang: 'en-US', pt: 'Onde está minha mochila?' }, { text: 'Time for bed!', speak: 'Time for bed!', lang: 'en-US', pt: 'Hora de dormir!' }], correctText: "It's delicious!", why: '"It\'s delicious!" elogia uma comida gostosa!', enAudio: "It's delicious!", ptMeaning: 'Está delicioso!' }
      ]
    },
    {
      id: 'ing-2-4', world: 'ingles', level: 2, order: 4,
      subtopic: 'Ações Agora (-ing) & Can', skillTag: 'Cambridge Pre-A1 Starters',
      title: 'What are you doing? & I can!', emoji: '🏃‍♀️',
      sceneEmoji: '🏊‍♀️ 🎵 📖 😴',
      concept: {
        title: 'Contando o que sabe fazer e o que acontece agora!',
        text: 'Para habilidades usamos "I can..." (Eu consigo/sei). Para o que está acontecendo AGORA colocamos "-ing": "She is reading!" (Ela está lendo!).',
        speak: 'Usamos I can para dizer o que sabemos fazer, e a terminação ing para o que está acontecendo agora!'
      },
      chunks: [
        { target: 'I can swim very well!', lang: 'en-US', pt: 'Eu sei nadar muito bem!' },
        { target: 'Can you draw a cat?', lang: 'en-US', pt: 'Você consegue desenhar um gato?' },
        { target: 'The cat is sleeping.', lang: 'en-US', pt: 'O gato está dormindo.' },
        { target: 'What are you doing?', lang: 'en-US', pt: 'O que você está fazendo?' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Olhe o gatinho dormindo (🐱💤)! Qual frase descreve o que está acontecendo AGORA?',
        clues: [{ label: '🇺🇸 Ouvir em Inglês', speak: 'The cat is sleeping.', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'O gato está dormindo agora.', lang: 'pt-BR' }],
        candidates: [
          { id: 'a1', emoji: '🐱💤', label: 'The cat is sleeping.', speak: 'The cat is sleeping.', lang: 'en-US', pt: 'O gato está dormindo.', correct: true },
          { id: 'a2', emoji: '🐶🏃', label: 'The dog is running.', speak: 'The dog is running.', lang: 'en-US', pt: 'O cachorro está correndo.', correct: false },
          { id: 'a3', emoji: '🐟🏊', label: 'The fish is swimming.', speak: 'The fish is swimming.', lang: 'en-US', pt: 'O peixe está nadando.', correct: false }
        ]
      },
      quizPool: [
        { qId: 'i24-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐦 ✈️</span></div>', q: 'Um passarinho consegue voar! Qual frase está certa?', qLang: 'pt-BR', options: [{ text: 'A bird can fly.', speak: 'A bird can fly.', lang: 'en-US', pt: 'Um pássaro consegue voar.' }, { text: 'A fish can fly.', speak: 'A fish can fly.', lang: 'en-US', pt: 'Um peixe consegue voar.' }, { text: 'A chair can swim.', speak: 'A chair can swim.', lang: 'en-US', pt: 'Uma cadeira consegue nadar.' }], correctText: 'A bird can fly.', why: '"Can fly" significa consegue voar!', enAudio: 'A bird can fly.', ptMeaning: 'Um pássaro consegue voar.' },
        { qId: 'i24-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">👧🏽📖</span></div>', q: 'A menina está lendo um livro agora. Como falar?', qLang: 'pt-BR', options: [{ text: 'She is reading a book.', speak: 'She is reading a book.', lang: 'en-US', pt: 'Ela está lendo um livro.' }, { text: 'She is sleeping.', speak: 'She is sleeping.', lang: 'en-US', pt: 'Ela está dormindo.' }, { text: 'It is raining.', speak: 'It is raining.', lang: 'en-US', pt: 'Está chovendo.' }], correctText: 'She is reading a book.', why: 'Reading = lendo agora!', enAudio: 'She is reading a book.', ptMeaning: 'Ela está lendo um livro.' }
      ]
    },

    /* ---------- INGLÊS — NÍVEL 3: CAMBRIDGE A1 MOVERS (8–9 ANOS) ---------- */
    {
      id: 'ing-3-1', world: 'ingles', level: 3, order: 1,
      subtopic: 'Passado Simples & Comparativos', skillTag: 'Cambridge A1 Movers',
      title: 'Yesterday & Bigger/Faster!', emoji: '🚀',
      sceneEmoji: '🐘 > 🐭 • 🗓️ Yesterday',
      concept: {
        title: 'Contando o que aconteceu ontem e comparando!',
        text: 'Para falar de ONTEM (Yesterday) mudamos o verbo: play → played, go → went! E para comparar 2 coisas colocamos "-er + than": "An elephant is bigger than a mouse!"',
        speak: 'No nível Movers contamos o que fizemos ontem e comparamos tamanhos e velocidades!'
      },
      chunks: [
        { target: 'Yesterday I played with my sister.', lang: 'en-US', pt: 'Ontem eu brinquei com minha irmã.' },
        { target: 'We went to the park.', lang: 'en-US', pt: 'Nós fomos ao parque.' },
        { target: 'An elephant is bigger than a mouse.', lang: 'en-US', pt: 'Um elefante é maior que um rato.' },
        { target: 'A cheetah is faster than a turtle.', lang: 'en-US', pt: 'Um guepardo é mais rápido que uma tartaruga.' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Compare 🐘 e 🐭! Qual frase em inglês está correta?',
        clues: [{ label: '🇺🇸 Ouvir em Inglês', speak: 'An elephant is bigger than a mouse.', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'Um elefante é maior que um rato.', lang: 'pt-BR' }],
        candidates: [
          { id: 'm1', emoji: '🐘>🐭', label: 'An elephant is bigger than a mouse.', speak: 'An elephant is bigger than a mouse.', lang: 'en-US', pt: 'Elefante maior que rato', correct: true },
          { id: 'm2', emoji: '🐭>🐘', label: 'A mouse is bigger than an elephant.', speak: 'A mouse is bigger than an elephant.', lang: 'en-US', pt: 'Rato maior que elefante', correct: false }
        ]
      },
      quizPool: [
        { qId: 'i31-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🌳🗓️</span></div>', q: 'Como dizer "Nós fomos ao parque ontem"?', qLang: 'pt-BR', options: [{ text: 'We went to the park yesterday.', speak: 'We went to the park yesterday.', lang: 'en-US', pt: 'Fomos ao parque ontem.' }, { text: 'We go to the park tomorrow.', speak: 'We go to the park tomorrow.', lang: 'en-US', pt: 'Vamos ao parque amanhã.' }, { text: 'There is a park.', speak: 'There is a park.', lang: 'en-US', pt: 'Há um parque.' }], correctText: 'We went to the park yesterday.', why: '"Went" é o passado de "go" (ir)!', enAudio: 'We went to the park yesterday.', ptMeaning: 'Nós fomos ao parque ontem.' },
        { qId: 'i31-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐆 ⚡ 🐢</span></div>', q: 'Complete: "A cheetah is ___ than a turtle."', qLang: 'pt-BR', options: [{ text: 'faster', speak: 'faster', lang: 'en-US', pt: 'mais rápido' }, { text: 'slower', speak: 'slower', lang: 'en-US', pt: 'mais devagar' }, { text: 'smaller', speak: 'smaller', lang: 'en-US', pt: 'menor' }], correctText: 'faster', why: 'Fast + er = faster (mais rápido)!', enAudio: 'A cheetah is faster than a turtle.', ptMeaning: 'Um guepardo é mais rápido que uma tartaruga.' }
      ]
    },
    {
      id: 'ing-3-2', world: 'ingles', level: 3, order: 2,
      subtopic: 'Frequência & Rotina', skillTag: 'Cambridge A1 Movers',
      title: 'Always, Sometimes & Never + Have to', emoji: '⏰',
      sceneEmoji: '100% Always • 50% Sometimes • 0% Never',
      concept: {
        title: 'Com que frequência você faz algo?',
        text: 'ALWAYS = sempre (100%). SOMETIMES = às vezes (50%). NEVER = nunca (0%). E "I have to..." mostra um combinado importante (Ex.: I have to do my homework!).',
        speak: 'Always significa sempre, sometimes significa às vezes, e never significa nunca!'
      },
      chunks: [
        { target: 'I always brush my teeth.', lang: 'en-US', pt: 'Eu sempre escovo meus dentes.' },
        { target: 'I sometimes eat ice cream.', lang: 'en-US', pt: 'Eu às vezes como sorvete.' },
        { target: 'I never share my password.', lang: 'en-US', pt: 'Eu nunca compartilho minha senha.' },
        { target: 'I have to clean my room.', lang: 'en-US', pt: 'Eu preciso arrumar meu quarto.' }
      ],
      practice: {
        type: 'sequence',
        prompt: 'Ordene do MENOS frequente (0%) até o MAIS frequente (100%):',
        steps: [
          { id: 'f1', order: 1, emoji: '0️⃣', text: 'Never (Nunca)', speak: 'Never', lang: 'en-US', pt: 'Nunca' },
          { id: 'f2', order: 2, emoji: '🌗', text: 'Sometimes (Às vezes)', speak: 'Sometimes', lang: 'en-US', pt: 'Às vezes' },
          { id: 'f3', order: 3, emoji: '💯', text: 'Always (Sempre)', speak: 'Always', lang: 'en-US', pt: 'Sempre' }
        ]
      },
      quizPool: [
        { qId: 'i32-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">💯 🪥</span></div>', q: 'Você faz isso TODOS os dias (100%). Qual palavra usar?', qLang: 'pt-BR', options: [{ text: 'Always', speak: 'Always', lang: 'en-US', pt: 'Sempre' }, { text: 'Never', speak: 'Never', lang: 'en-US', pt: 'Nunca' }, { text: 'Yesterday', speak: 'Yesterday', lang: 'en-US', pt: 'Ontem' }], correctText: 'Always', why: 'Always = sempre (100% das vezes)!', enAudio: 'I always brush my teeth.', ptMeaning: 'Eu sempre escovo os dentes.' },
        { qId: 'i32-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🛡️🔒</span></div>', q: 'Sobre senhas na internet: "I ___ share my password with strangers."', qLang: 'pt-BR', options: [{ text: 'never', speak: 'never', lang: 'en-US', pt: 'nunca' }, { text: 'always', speak: 'always', lang: 'en-US', pt: 'sempre' }, { text: 'every day', speak: 'every day', lang: 'en-US', pt: 'todo dia' }], correctText: 'never', why: 'Segurança digital: NUNCA (never) dividimos senhas com estranhos!', enAudio: 'I never share my password.', ptMeaning: 'Eu nunca compartilho minha senha.' }
      ]
    },

    /* ---------- INGLÊS — NÍVEL 4: CAMBRIDGE A2 FLYERS (10–11 ANOS) ---------- */
    {
      id: 'ing-4-1', world: 'ingles', level: 4, order: 1,
      subtopic: 'Futuro & Condicionais (If)', skillTag: 'Cambridge A2 Flyers',
      title: 'Going to, Will & If-Clauses', emoji: '🌟',
      sceneEmoji: '🔮 Future • 🌧️ If it rains → ☂️',
      concept: {
        title: 'Planejando o futuro e pensando em consequências!',
        text: 'Para planos futuros usamos "I am going to..." (Eu vou...). E para causa e consequência usamos "If..." (Se...): "If it rains, I will take an umbrella!"',
        speak: 'No nível Flyers falamos de planos futuros com going to e previsões com If e will!'
      },
      chunks: [
        { target: 'I am going to travel next month.', lang: 'en-US', pt: 'Eu vou viajar no mês que vem.' },
        { target: 'If it rains, I will take an umbrella.', lang: 'en-US', pt: 'Se chover, eu vou levar guarda-chuva.' },
        { target: 'You should drink more water.', lang: 'en-US', pt: 'Você deveria beber mais água.' },
        { target: 'Have you ever seen a dolphin?', lang: 'en-US', pt: 'Você já viu um golfinho alguma vez?' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Complete a lógica: "If you study every day, ___"',
        clues: [{ label: '🇺🇸 Ouvir em Inglês', speak: 'If you study every day, you will learn fast!', lang: 'en-US' }, { label: '🇧🇷 Significado', speak: 'Se você estudar todo dia, vai aprender rápido!', lang: 'pt-BR' }],
        candidates: [
          { id: 'fl1', emoji: '🚀', label: 'you will learn fast!', speak: 'you will learn fast!', lang: 'en-US', pt: 'você vai aprender rápido!', correct: true },
          { id: 'fl2', emoji: '😴', label: 'you went to sleep yesterday.', speak: 'you went to sleep yesterday.', lang: 'en-US', pt: 'você dormiu ontem.', correct: false }
        ]
      },
      quizPool: [
        { qId: 'i41-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">✈️🗓️</span></div>', q: 'Qual frase fala de um PLANO para o futuro?', qLang: 'pt-BR', options: [{ text: 'I am going to visit grandma.', speak: 'I am going to visit grandma.', lang: 'en-US', pt: 'Eu vou visitar a vovó.' }, { text: 'I visited grandma yesterday.', speak: 'I visited grandma yesterday.', lang: 'en-US', pt: 'Eu visitei a vovó ontem.' }, { text: 'There is a book.', speak: 'There is a book.', lang: 'en-US', pt: 'Há um livro.' }], correctText: 'I am going to visit grandma.', why: '"Going to" expressa planos para o futuro!', enAudio: 'I am going to visit grandma.', ptMeaning: 'Eu vou visitar a vovó.' },
        { qId: 'i41-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐬🌊</span></div>', q: 'Como perguntar "Você já viu um golfinho na vida?" (Present Perfect)', qLang: 'pt-BR', options: [{ text: 'Have you ever seen a dolphin?', speak: 'Have you ever seen a dolphin?', lang: 'en-US', pt: 'Você já viu um golfinho?' }, { text: 'What is this?', speak: 'What is this?', lang: 'en-US', pt: 'O que é isto?' }, { text: 'I like apples.', speak: 'I like apples.', lang: 'en-US', pt: 'Eu gosto de maçãs.' }], correctText: 'Have you ever seen a dolphin?', why: '"Have you ever...?" pergunta sobre experiências de vida!', enAudio: 'Have you ever seen a dolphin?', ptMeaning: 'Você já viu um golfinho?' }
      ]
    },

    /* ---------- ESPANHOL — NÍVEL 1: PRIMEROS PASOS (DELE INFANTIL, 4–5 ANOS) ---------- */
    {
      id: 'esp-1-1', world: 'espanhol', level: 1, order: 1,
      subtopic: 'Saludos y Colores', skillTag: 'DELE Primeros Pasos',
      title: '¡Hola! Cores & Saudações em Espanhol', emoji: '🌈',
      sceneEmoji: '👋 🔴 Rojo • 🔵 Azul • 🟡 Amarillo',
      concept: {
        title: 'Primeiros passos no Espanhol!',
        text: 'Em espanhol dizemos "¡Hola!" (Oi), "¡Gracias!" (Obrigada) e cores super musicais: Rojo (vermelho), Amarillo (amarelo), Morado (roxo) e Rosa!',
        speak: 'Vamos dar os primeiros passos no espanhol com saudações e cores alegres!'
      },
      chunks: [
        { emoji: '👋', target: '¡Hola! ¿Cómo estás?', lang: 'es-ES', pt: 'Oi! Como você está?' },
        { emoji: '🙏', target: '¡Muchas gracias!', lang: 'es-ES', pt: 'Muito obrigada!' },
        { emoji: '🔴🟡', target: 'Rojo y amarillo', lang: 'es-ES', pt: 'Vermelho e amarelo' },
        { emoji: '🟣🩷', target: 'Morado y rosa', lang: 'es-ES', pt: 'Roxo e rosa' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Ouça em espanhol e toque na fruta da cor certa!',
        clues: [{ label: '🇪🇸 Ouvir em Espanhol', speak: '¡Es una fresa roja!', lang: 'es-ES' }, { label: '🇧🇷 Significado', speak: 'É um morango vermelho!', lang: 'pt-BR' }],
        candidates: [
          { id: 'e1', emoji: '🍓', label: 'Fresa roja', speak: 'Fresa roja', lang: 'es-ES', pt: 'Morango vermelho', correct: true },
          { id: 'e2', emoji: '🍌', label: 'Plátano amarillo', speak: 'Plátano amarillo', lang: 'es-ES', pt: 'Banana amarela', correct: false },
          { id: 'e3', emoji: '🍇', label: 'Uva morada', speak: 'Uva morada', lang: 'es-ES', pt: 'Uva roxa', correct: false }
        ]
      },
      quizPool: [
        { qId: 'e11-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">👋</span></div>', q: 'Como dizer "Oi!" em espanhol?', qLang: 'pt-BR', options: [{ text: '👋 ¡Hola!', speak: 'Hola', lang: 'es-ES', pt: 'Oi!' }, { text: '🌙 ¡Adiós!', speak: 'Adiós', lang: 'es-ES', pt: 'Tchau!' }, { text: '🐶 Perro', speak: 'Perro', lang: 'es-ES', pt: 'Cachorro' }], correctText: '👋 ¡Hola!', why: '"¡Hola!" significa Oi em espanhol!', enAudio: '¡Hola!', enAudioLang: 'es-ES', ptMeaning: 'Oi!' },
        { qId: 'e11-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍎</span></div>', q: 'Qual é a cor VERMELHA em espanhol?', qLang: 'pt-BR', options: [{ text: '🔴 Rojo', speak: 'Rojo', lang: 'es-ES', pt: 'Vermelho' }, { text: '🔵 Azul', speak: 'Azul', lang: 'es-ES', pt: 'Azul' }, { text: '🟢 Verde', speak: 'Verde', lang: 'es-ES', pt: 'Verde' }], correctText: '🔴 Rojo', why: 'Atenção ao "falso amigo": Rojo em espanhol é VERMELHO (não roxo)!', enAudio: 'Rojo', enAudioLang: 'es-ES', ptMeaning: 'Vermelho!' },
        { qId: 'e11-3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🙏</span></div>', q: 'Como agradecer em espanhol?', qLang: 'pt-BR', options: [{ text: '🙏 ¡Muchas gracias!', speak: 'Muchas gracias', lang: 'es-ES', pt: 'Muito obrigada!' }, { text: '☀️ ¡Buenos días!', speak: 'Buenos días', lang: 'es-ES', pt: 'Bom dia!' }, { text: '🟡 Amarillo', speak: 'Amarillo', lang: 'es-ES', pt: 'Amarelo' }], correctText: '🙏 ¡Muchas gracias!', why: '"Muchas gracias" significa muito obrigada!', enAudio: 'Muchas gracias', enAudioLang: 'es-ES', ptMeaning: 'Muito obrigada!' }
      ]
    },
    {
      id: 'esp-1-2', world: 'espanhol', level: 1, order: 2,
      subtopic: 'Animales y Familia', skillTag: 'DELE Primeros Pasos',
      title: 'Bichinhos & Família em Espanhol', emoji: '🐶',
      sceneEmoji: '🐶 Perro • 🐱 Gato • 🐦 Pájaro',
      concept: {
        title: 'Animais e pessoas que amamos em espanhol!',
        text: 'Cachorro é "Perro", gato é "Gato", passarinho é "Pájaro", mamãe é "Mamá", papai é "Papá" e irmã é "Hermana"!',
        speak: 'Em espanhol, cachorro é perro, passarinho é pájaro, e irmã é hermana!'
      },
      chunks: [
        { emoji: '🐶', target: 'El perro es muy feliz.', lang: 'es-ES', pt: 'O cachorro é muito feliz.' },
        { emoji: '👧🏽', target: 'Mi hermana es genial.', lang: 'es-ES', pt: 'Minha irmã é demais.' },
        { emoji: '🐦', target: '¡Mira el pájaro!', lang: 'es-ES', pt: 'Olhe o passarinho!' },
        { emoji: '💧', target: 'Agua, por favor.', lang: 'es-ES', pt: 'Água, por favor.' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Ouça em espanhol e toque no bichinho certo!',
        clues: [{ label: '🇪🇸 Ouvir em Espanhol', speak: 'El perro feliz', lang: 'es-ES' }, { label: '🇧🇷 Significado', speak: 'O cachorro feliz!', lang: 'pt-BR' }],
        candidates: [
          { id: 'ep1', emoji: '🐶', label: 'El perro', speak: 'El perro', lang: 'es-ES', pt: 'O cachorro', correct: true },
          { id: 'ep2', emoji: '🐟', label: 'El pez', speak: 'El pez', lang: 'es-ES', pt: 'O peixe', correct: false },
          { id: 'ep3', emoji: '🐸', label: 'La rana', speak: 'La rana', lang: 'es-ES', pt: 'O sapo', correct: false }
        ]
      },
      quizPool: [
        { qId: 'e12-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐶</span></div>', q: 'Como se fala CACHORRO em espanhol?', qLang: 'pt-BR', options: [{ text: '🐶 Perro', speak: 'Perro', lang: 'es-ES', pt: 'Cachorro' }, { text: '🐱 Gato', speak: 'Gato', lang: 'es-ES', pt: 'Gato' }, { text: '🐟 Pez', speak: 'Pez', lang: 'es-ES', pt: 'Peixe' }], correctText: '🐶 Perro', why: 'Perro significa cachorro em espanhol!', enAudio: 'El perro', enAudioLang: 'es-ES', ptMeaning: 'O cachorro' },
        { qId: 'e12-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">👧🏽👧🏽</span></div>', q: 'Como se fala IRMÃ em espanhol?', qLang: 'pt-BR', options: [{ text: '👧🏽 Hermana', speak: 'Hermana', lang: 'es-ES', pt: 'Irmã' }, { text: '🍎 Manzana', speak: 'Manzana', lang: 'es-ES', pt: 'Maçã' }, { text: '🪑 Mesa', speak: 'Mesa', lang: 'es-ES', pt: 'Mesa' }], correctText: '👧🏽 Hermana', why: 'Hermana significa irmã!', enAudio: 'Mi hermana', enAudioLang: 'es-ES', ptMeaning: 'Minha irmã' }
      ]
    },

    /* ---------- ESPANHOL — NÍVEL 2: DELE ESCOLAR A1 INICIAL (6–7 ANOS) ---------- */
    {
      id: 'esp-2-1', world: 'espanhol', level: 2, order: 1,
      subtopic: '¿Qué es esto? & Hay', skillTag: 'DELE Escolar A1 Inicial',
      title: '¿Qué es esto? & Contando com "Hay"', emoji: '🎒',
      sceneEmoji: '👆📕 ¿Qué es esto? • 📚📚📚 Hay tres libros',
      proceduralType: 'spanish',
      concept: {
        title: 'Perguntando o que é e contando com "Hay"!',
        text: 'Em espanhol, "Hay" serve tanto para 1 quanto para vários ("Hay un gato" / "Hay tres libros")! E para apontar perto perguntamos "¿Qué es esto?"',
        speak: 'Em espanhol a palavra Hay serve para dizer que existe um ou vários objetos!'
      },
      chunks: [
        { target: '¿Qué es esto? Es un libro.', lang: 'es-ES', pt: 'O que é isto? É um livro.' },
        { target: 'Hay una manzana roja.', lang: 'es-ES', pt: 'Há uma maçã vermelha.' },
        { target: 'Hay tres lápices en la mochila.', lang: 'es-ES', pt: 'Há três lápis na mochila.' },
        { target: '¿Puedo beber agua, por favor?', lang: 'es-ES', pt: 'Posso beber água, por favor?' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Olhe a mochila com 3 livros (📚)! Como falar em espanhol?',
        clues: [{ label: '🇪🇸 Ouvir em Espanhol', speak: 'Hay tres libros.', lang: 'es-ES' }, { label: '🇧🇷 Significado', speak: 'Há três livros.', lang: 'pt-BR' }],
        candidates: [
          { id: 'es1', emoji: '📚', label: 'Hay tres libros.', speak: 'Hay tres libros.', lang: 'es-ES', pt: 'Há três livros.', correct: true },
          { id: 'es2', emoji: '📕', label: 'Hay un libro.', speak: 'Hay un libro.', lang: 'es-ES', pt: 'Há um livro.', correct: false }
        ]
      },
      quizPool: [] // Alimentado dinamicamente por generateSpanishQuizQuestions(3)!
    },

    /* ---------- ESPANHOL — NÍVEL 3: DELE ESCOLAR A1 COMPLETO (8–9 ANOS) ---------- */
    {
      id: 'esp-3-1', world: 'espanhol', level: 3, order: 1,
      subtopic: 'Me gusta & Rutina', skillTag: 'DELE Escolar A1+',
      title: 'Me gusta, Clima & Rotina', emoji: '☀️',
      sceneEmoji: '❤️ Me gusta • 🌧️ Llueve • ⏰ Rutina',
      concept: {
        title: 'Falando do que você gosta e do clima!',
        text: 'Usamos "Me gusta..." (Eu gosto de...) para 1 coisa e "Me gustan..." para várias! Ex.: "Me gusta jugar" e "Me gustan las frutas".',
        speak: 'Para dizer do que gostamos em espanhol usamos Me gusta ou Me gustan!'
      },
      chunks: [
        { target: 'Me gusta leer historias.', lang: 'es-ES', pt: 'Eu gosto de ler histórias.' },
        { target: 'Me gustan las frutas dulces.', lang: 'es-ES', pt: 'Eu gosto das frutas doces.' },
        { target: 'Hoy hace mucho sol.', lang: 'es-ES', pt: 'Hoje faz muito sol.' },
        { target: 'Me cepillo los dientes por la mañana.', lang: 'es-ES', pt: 'Eu escovo os dentes de manhã.' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Você ama ler livros! Como dizer em espanhol?',
        clues: [{ label: '🇪🇸 Ouvir em Espanhol', speak: 'Me gusta leer libros.', lang: 'es-ES' }, { label: '🇧🇷 Significado', speak: 'Eu gosto de ler livros.', lang: 'pt-BR' }],
        candidates: [
          { id: 'eg1', emoji: '📖', label: 'Me gusta leer libros.', speak: 'Me gusta leer libros.', lang: 'es-ES', pt: 'Gosto de ler livros.', correct: true },
          { id: 'eg2', emoji: '🌧️', label: 'Está lloviendo hoy.', speak: 'Está lloviendo hoy.', lang: 'es-ES', pt: 'Está chovendo hoje.', correct: false }
        ]
      },
      quizPool: [
        { qId: 'e31-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍓🍌🍇</span></div>', q: 'Como dizer "Eu gosto de frutas" (plural) em espanhol?', qLang: 'pt-BR', options: [{ text: 'Me gustan las frutas.', speak: 'Me gustan las frutas.', lang: 'es-ES', pt: 'Eu gosto de frutas.' }, { text: 'Me llamo fruta.', speak: 'Me llamo fruta.', lang: 'es-ES', pt: 'Eu me chamo fruta.' }, { text: 'Hasta mañana.', speak: 'Hasta mañana.', lang: 'es-ES', pt: 'Até amanhã.' }], correctText: 'Me gustan las frutas.', why: 'Com plural usamos "Me gustan"!', enAudio: 'Me gustan las frutas.', enAudioLang: 'es-ES', ptMeaning: 'Eu gosto das frutas.' }
      ]
    },

    /* ---------- ESPANHOL — NÍVEL 4: DELE ESCOLAR A2 (10–11 ANOS) ---------- */
    {
      id: 'esp-4-1', world: 'espanhol', level: 4, order: 1,
      subtopic: 'Pasado y Futuro', skillTag: 'DELE Escolar A2',
      title: 'Ayer (Ontem) & Voy a... (Planos)', emoji: '✈️',
      sceneEmoji: '🗓️ Ayer jugué • 🔮 Mañana voy a...',
      concept: {
        title: 'Contando histórias no passado e planos no futuro!',
        text: 'Para ontem usamos "Ayer..." ("Ayer jugué en el parque"). Para planos futuros usamos "Voy a..." ("Mañana voy a estudiar español!").',
        speak: 'No nível A2 já contamos o que fizemos ontem com ayer e planejamos o amanhã com voy a!'
      },
      chunks: [
        { target: 'Ayer jugué con mi familia.', lang: 'es-ES', pt: 'Ontem eu brinquei com minha família.' },
        { target: 'Mañana voy a aprender algo nuevo.', lang: 'es-ES', pt: 'Amanhã eu vou aprender algo novo.' },
        { target: '¿Dónde está la biblioteca?', lang: 'es-ES', pt: 'Onde fica a biblioteca?' }
      ],
      practice: {
        type: 'deduce',
        prompt: 'Qual frase conta um PLANO PARA AMANHÃ em espanhol?',
        clues: [{ label: '🇪🇸 Ouvir em Espanhol', speak: 'Mañana voy a visitar el parque.', lang: 'es-ES' }, { label: '🇧🇷 Significado', speak: 'Amanhã vou visitar o parque.', lang: 'pt-BR' }],
        candidates: [
          { id: 'ef1', emoji: '🔮', label: 'Mañana voy a visitar el parque.', speak: 'Mañana voy a visitar el parque.', lang: 'es-ES', pt: 'Amanhã vou visitar o parque.', correct: true },
          { id: 'ef2', emoji: '⏪', label: 'Ayer comí una manzana.', speak: 'Ayer comí una manzana.', lang: 'es-ES', pt: 'Ontem comi uma maçã.', correct: false }
        ]
      },
      quizPool: [
        { qId: 'e41-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🔮✈️</span></div>', q: 'Como dizer "Amanhã vou viajar" em espanhol?', qLang: 'pt-BR', options: [{ text: 'Mañana voy a viajar.', speak: 'Mañana voy a viajar.', lang: 'es-ES', pt: 'Amanhã vou viajar.' }, { text: 'Ayer viajé.', speak: 'Ayer viajé.', lang: 'es-ES', pt: 'Ontem viajei.' }, { text: 'Tengo frío.', speak: 'Tengo frío.', lang: 'es-ES', pt: 'Estou com frio.' }], correctText: 'Mañana voy a viajar.', why: '"Voy a..." indica planos no futuro!', enAudio: 'Mañana voy a viajar.', enAudioLang: 'es-ES', ptMeaning: 'Amanhã eu vou viajar.' }
      ]
    }
  ];
}
