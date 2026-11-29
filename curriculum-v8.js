/* ==========================================================================
   THINK & PLAY v8.0 — CURRÍCULO PROGRESSIVO (ESCOLA PARTICULAR FORTE + WEF 2030)
   5 Mundos Equilibrados • Marcos por Idade (4 a 9 anos) • Meu Cantinho (Avatar)
   ========================================================================== */

const WORLDS_CONFIG = [
  {
    id: 'ingles',
    title: 'Inglês no Dia a Dia',
    shortTitle: 'Inglês',
    emoji: '🗣️',
    color: '#2563EB',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    subtitleEster: 'Frases reais de conversa, rotina, restaurante e amigos',
    subtitleLiz: 'Cores, bichinhos, rotina e pedidos com som em inglês',
    wefTag: 'Comunicação Global'
  },
  {
    id: 'leitura',
    title: 'Leitura & Escrita',
    shortTitle: 'Leitura',
    emoji: '📖',
    color: '#DB2777',
    bg: '#FDF2F8',
    border: '#FBCFE8',
    subtitleEster: 'Sílabas, dígrafos, interpretação de histórias e criatividade',
    subtitleLiz: 'Rimas, sons das palavras e historinhas em ordem',
    wefTag: 'Comunicação & Curiosidade'
  },
  {
    id: 'logica',
    title: 'Números & Lógica',
    shortTitle: 'Lógica',
    emoji: '🔢',
    color: '#D97706',
    bg: '#FFFBEB',
    border: '#FDE68A',
    subtitleEster: 'Contas, dinheiro, troco, multiplicação e pensamento crítico',
    subtitleLiz: 'Contar até 10, formas mágicas e descobrir padrões',
    wefTag: 'Pensamento Analítico & Crítico'
  },
  {
    id: 'ciencias',
    title: 'Ciências & Invenções',
    shortTitle: 'Invenções',
    emoji: '🔬',
    color: '#059669',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    subtitleEster: 'Experimentos, engenharia de pontes, natureza e inovação',
    subtitleLiz: 'Plantas, mistura de cores e descobertas da natureza',
    wefTag: 'Pensamento Criativo & Inovação'
  },
  {
    id: 'futuro',
    title: 'Mundo Digital & Emoções',
    shortTitle: 'Futuro',
    emoji: '🤖',
    color: '#7C3AED',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    subtitleEster: 'Como funciona IA, segurança digital, empatia e liderança',
    subtitleLiz: 'Caminho do robozinho, emoções e trabalho em equipe',
    wefTag: 'IA, Cibersegurança, Resiliência & Liderança'
  }
];

/* Marcos progressivos por idade — Referência: Escola Particular Forte (SP/BR) + BNCC + WEF 2030 */
const AGE_MILESTONES = {
  4: {
    stageLabel: 'Infantil 4 (Pré I — Nível Forte)',
    summary: 'Base sólida em consciência fonológica, vocabulário bilíngue oral, contagem com correspondência, lógica de sequências e regulação emocional.',
    targets: {
      ingles: ['Reconhecer cores, animais e rotina ouvindo inglês', 'Usar 10+ expressões curtas ("Water, please!", "Thank you!")'],
      leitura: ['Perceber rimas e sons iniciais das palavras', 'Recontar história curta com começo, meio e fim'],
      logica: ['Contar objetos reais até 10 sem pular', 'Classificar por cor/forma/tamanho e achar intrusos'],
      ciencias: ['Observar natureza (planta, água, sol) com curiosidade', 'Dar palpites simples antes de experimentar'],
      futuro: ['Seguir sequência lógica de 3 passos (pré-algoritmo)', 'Nomear emoções básicas e praticar pedir ajuda/vez']
    }
  },
  5: {
    stageLabel: 'Infantil 5 (Pré II — Nível Forte)',
    summary: 'Preparação forte para alfabetização: sílabas simples, soma concreta até 10, frases inteiras em inglês e raciocínio de causa e efeito.',
    targets: {
      ingles: ['Responder perguntas simples em inglês sobre rotina', 'Dominar 20+ expressões do dia a dia com boa pronúncia'],
      leitura: ['Separar palavras em sílabas batendo palmas', 'Reconhecer letras, sons e escrever o próprio nome'],
      logica: ['Somar e tirar pequenas quantidades com objetos até 10', 'Completar padrões visuais e sequências lógicas'],
      ciencias: ['Explicar por que algo aconteceu em um teste simples', 'Criar pequenas construções com equilíbrio'],
      futuro: ['Montar instruções passo a passo (algoritmo lúdico)', 'Praticar paciência, empatia e regras de convivência']
    }
  },
  6: {
    stageLabel: '1º Ano Fundamental (Escola Particular Forte)',
    summary: 'Alfabetização fluente inicial, raciocínio matemático até 20, frases completas em inglês e introdução à segurança digital e trabalho em equipe.',
    targets: {
      ingles: ['Pedir itens, cumprimentar e brincar usando frases inteiras', 'Entender instruções curtas em áudio sem tradução'],
      leitura: ['Ler frases curtas com fluência e entender o sentido', 'Diferenciar sons parecidos (P/B, T/D, F/V)'],
      logica: ['Resolver somas e subtrações mentais até 20', 'Lidar com valores simples de dinheiro (R$ 1 a R$ 20)'],
      ciencias: ['Formular hipótese antes de testar um experimento', 'Entender ciclos da natureza (água, dia/noite, plantas)'],
      futuro: ['Entender o que é algoritmo (comandos em ordem)', 'Saber nunca compartilhar dados pessoais ou falar com estranhos online']
    }
  },
  7: {
    stageLabel: '2º Ano Fundamental (Escola Particular Forte + WEF 2030)',
    summary: 'Leitura interpretativa com dígrafos/pontuação, dinheiro/multiplicação inicial, conversação funcional em inglês, método científico, IA/dados e liderança empática.',
    targets: {
      ingles: ['Usar 25+ blocos reais em inglês (restaurante, amigos, rotina, clima)', 'Compreender áudio natural e responder em contexto'],
      leitura: ['Dominar dígrafos (CH, LH, NH), sílabas e pontuação (. ? !)', 'Interpretar ideias principais e criar pequenas histórias'],
      logica: ['Calcular troco e orçamentos reais até R$ 50', 'Compreender multiplicação por grupos, metades e fato vs. opinião'],
      ciencias: ['Aplicar engenharia (triângulos/estruturas) e densidade', 'Explicar causas científicas e propor melhorias criativas'],
      futuro: ['Entender como IA aprende com dados/padrões (pensamento crítico)', 'Dominar regras de segurança digital, resiliência no erro e empatia']
    }
  },
  8: {
    stageLabel: '3º Ano Fundamental (Excelência Bilíngue + WEF 2030)',
    summary: 'Produção de texto estruturado, tabuada e problemas de 2 etapas, diálogos em inglês no passado/futuro simples, projetos científicos e checagem crítica de informações.',
    targets: {
      ingles: ['Sustentar minidiálogos de 3 a 4 trocas em inglês', 'Ler pequenos textos e diálogos curtos em inglês'],
      leitura: ['Produzir textos com início, conflito e desfecho', 'Inferir informações implícitas na leitura'],
      logica: ['Resolver problemas de 2 passos, tabuada e frações', 'Avaliar evidências para tomar decisões (pensamento crítico)'],
      ciencias: ['Planejar experimento controlando 1 variável por vez', 'Relacionar tecnologia, energia e sustentabilidade'],
      futuro: ['Questionar respostas de IA e verificar fontes', 'Liderar pequenas tarefas em grupo com escuta ativa']
    }
  },
  9: {
    stageLabel: '4º Ano Fundamental (Excelência + Fluência Digital WEF 2030)',
    summary: 'Autonomia investigativa, argumentação crítica, resolução de problemas complexos, inglês comunicativo, letramento em IA/dados e protagonismo criativo.',
    targets: {
      ingles: ['Descrever rotinas, opiniões e planos em inglês', 'Compreender vídeos e histórias infantis em inglês'],
      leitura: ['Argumentar com clareza e resumir textos informativos', 'Revisar ortografia e coesão do próprio texto'],
      logica: ['Multiplicação/divisão avançada, gráficos e probabilidade simples', 'Analisar dados em tabelas para resolver problemas'],
      ciencias: ['Projetar protótipos iterativos (testar, falhar, melhorar)', 'Conectar ciência, matemática e impacto social'],
      futuro: ['Usar ferramentas digitais e IA de forma ética e criativa', 'Exercer resiliência, agilidade e liderança colaborativa']
    }
  }
};

/* ================= MEU CANTINHO (ESTILO AVATAR WORLD — COLECIONÁVEIS) ================= */
const AVATAR_CATALOG = {
  ester: {
    baseAvatar: '👧🏽',
    roomTheme: 'Quarto dos Sonhos da Ester',
    items: [
      { id: 'av-laco-rosa', slot: 'head', emoji: '🎀', name: 'Laço Estrela', world: 'ingles', starter: true, sound: 'Que laço lindo!' },
      { id: 'av-coroa', slot: 'head', emoji: '👑', name: 'Coroa Brilhante', world: 'leitura', sound: 'Princesa da leitura!' },
      { id: 'av-oculos', slot: 'head', emoji: '🥽', name: 'Óculos de Cientista', world: 'ciencias', sound: 'Pronta para inventar!' },
      { id: 'av-fone', slot: 'head', emoji: '🎧', name: 'Fone Bilíngue', world: 'ingles', sound: 'Hello! Let us listen!' },
      { id: 'av-chapeu-robo', slot: 'head', emoji: '🤖', name: 'Tiara Robótica', world: 'futuro', sound: 'Bip bop! Modo futuro ativado!' },
      { id: 'pet-gatinho', slot: 'pet', emoji: '🐱', name: 'Gatinho Mia', world: 'leitura', starter: true, sound: 'Miau! Vamos ler juntos!' },
      { id: 'pet-cachorro', slot: 'pet', emoji: '🐶', name: 'Cachorrinho Pipoca', world: 'ingles', sound: 'Au au! Good job!' },
      { id: 'pet-coruja', slot: 'pet', emoji: '🦉', name: 'Coruja Sábia', world: 'logica', sound: 'Uhuu! Que raciocínio brilhante!' },
      { id: 'pet-robo', slot: 'pet', emoji: '🛸', name: 'Mini Drone Amigo', world: 'futuro', sound: 'Zum zum! Dados analisados!' },
      { id: 'room-livros', slot: 'room', emoji: '📚', name: 'Estante Mágica', world: 'leitura', starter: true, sound: 'Tantas histórias incríveis!' },
      { id: 'room-telescopio', slot: 'room', emoji: '🔭', name: 'Telescópio Espacial', world: 'ciencias', sound: 'Olha quantas estrelas lá no céu!' },
      { id: 'room-globo', slot: 'room', emoji: '🌍', name: 'Globo Viajante', world: 'ingles', sound: 'Para qual país vamos viajar hoje?' },
      { id: 'room-planta', slot: 'room', emoji: '🪴', name: 'Plantinha Viva', world: 'ciencias', sound: 'Cuidar da natureza faz tudo crescer!' },
      { id: 'room-guitarra', slot: 'room', emoji: '🎸', name: 'Guitarra Criativa', world: 'futuro', sound: 'Tã nã nã! Hora de criar!' },
      { id: 'room-trofeu', slot: 'room', emoji: '🏆', name: 'Troféu de Lógica', world: 'logica', sound: 'Campeã dos desafios!' },
      { id: 'room-arcoiris', slot: 'room', emoji: '🌈', name: 'Luminária Arco-Íris', world: 'futuro', sound: 'Que quarto mais aconchegante!' }
    ]
  },
  liz: {
    baseAvatar: '🧒🏽',
    roomTheme: 'Cantinho Mágico da Liz',
    items: [
      { id: 'lz-av-flor', slot: 'head', emoji: '🌸', name: 'Florzinha Rosa', world: 'ciencias', starter: true, sound: 'Que florzinha cheirosa!' },
      { id: 'lz-av-coroa', slot: 'head', emoji: '👑', name: 'Coroa da Liz', world: 'leitura', sound: 'A Liz é uma estrela!' },
      { id: 'lz-av-laco', slot: 'head', emoji: '🎀', name: 'Lacinho Roxo', world: 'ingles', sound: 'Purple and pink!' },
      { id: 'lz-av-estrela', slot: 'head', emoji: '🌟', name: 'Tiara Estrelinha', world: 'logica', sound: 'Brilha, brilha estrelinha!' },
      { id: 'lz-pet-pato', slot: 'pet', emoji: '🦆', name: 'Patinho Amarelo', world: 'ingles', starter: true, sound: 'Quá quá! Yellow duck!' },
      { id: 'lz-pet-coelho', slot: 'pet', emoji: '🐰', name: 'Coelhinho Fofo', world: 'leitura', sound: 'Pula, pula coelhinho!' },
      { id: 'lz-pet-sapo', slot: 'pet', emoji: '🐸', name: 'Sapinho Verde', world: 'ciencias', sound: 'Webet! Green frog!' },
      { id: 'lz-pet-robo', slot: 'pet', emoji: '🤖', name: 'Robozinho Bibi', world: 'futuro', sound: 'Bip bop! Vamos brincar, Liz!' },
      { id: 'lz-room-arcoiris', slot: 'room', emoji: '🌈', name: 'Tapete Arco-Íris', world: 'ingles', starter: true, sound: 'Quantas cores bonitas!' },
      { id: 'lz-room-flor', slot: 'room', emoji: '🌻', name: 'Girassol Feliz', world: 'ciencias', sound: 'A florzinha cresceu com água e sol!' },
      { id: 'lz-room-blocos', slot: 'room', emoji: '🧱', name: 'Torre de Blocos', world: 'logica', sound: 'Um, dois, três, que torre alta!' },
      { id: 'lz-room-livros', slot: 'room', emoji: '📖', name: 'Livrinho de Histórias', world: 'leitura', sound: 'Era uma vez uma aventura muito legal!' },
      { id: 'lz-room-balao', slot: 'room', emoji: '🎈', name: 'Balão Mágico', world: 'futuro', sound: 'Uhuu! Vamos comemorar!' },
      { id: 'lz-room-pincel', slot: 'room', emoji: '🎨', name: 'Aquarela Colorida', world: 'ciencias', sound: 'Vamos misturar cores!' }
    ]
  }
};

/* ================= CATÁLOGO EQUILIBRADO DE AULAS v8.0 ================= */
function buildDefaultTopicsV8(now, DAY_MS) {
  return {
    ester: [
      /* ========== MUNDO 1: INGLÊS NO DIA A DIA (3 AULAS) ========== */
      {
        id: 'est-ing-1',
        legacyId: 'est-1',
        world: 'ingles',
        mode: 'english',
        order: 1,
        subtopic: 'Restaurante & Cortesia',
        skillTag: 'Inglês Funcional + Orçamento',
        title: 'Restaurante & Pedidos em Inglês',
        emoji: '🍽️',
        status: 'yellow',
        nextReviewAt: now - 3600000,
        miniLesson: {
          title: 'Como fazer um pedido educado em inglês?',
          concept: 'Quando queremos pedir água, suco ou comida fora do Brasil, usamos o bloco mágico "Can I have ..., please?" (Posso pegar ..., por favor?) ou "I\'d like ..." (Eu gostaria de ...). Nunca precisamos traduzir palavra por palavra — falamos a frase inteira como música!',
          example: 'Exemplo real: "Can I have water, please?" e depois "It\'s delicious!"',
          speak: 'Quando queremos pedir algo com educação em inglês, usamos a frase inteira: Can I have water, please?'
        },
        warmups: [
          {
            q: 'Você está com sede em um restaurante fora do Brasil. Como pedir água educadamente em inglês?',
            a: 'Can I have water, please?',
            englishPhrase: 'Can I have water, please?',
            why: 'Usamos "Can I have ... , please?" sempre que queremos pedir algo com educação.'
          }
        ],
        chunks: [
          { en: 'Can I have water, please?', pt: 'Posso beber água, por favor?' },
          { en: "I'd like some juice.", pt: 'Eu gostaria de um pouco de suco.' },
          { en: 'How much is it?', pt: 'Quanto custa?' },
          { en: "It's delicious!", pt: 'Está delicioso!' }
        ],
        enigma: {
          title: 'Monte seu Lanche com R$ 20,00',
          hypothesisPrompt: 'Se um sanduíche custa R$ 9, um suco custa R$ 6 e um sorvete custa R$ 8, dá para comprar os três com R$ 20? Por quê?',
          challenge: 'Toque nos itens abaixo para escolher exatamente 3 coisas sem passar de R$ 20. Depois faça o pedido em inglês usando "I\'d like..."!',
          dadTip: 'Deixe a Ester somar primeiro em voz alta. Se passar de R$ 20, pergunte qual item ela trocaria.'
        },
        interactive: {
          type: 'budget',
          title: 'Monte seu Pedido (Exatamente 3 itens • Máximo R$ 20)',
          maxBudget: 20,
          requiredCount: 3,
          items: [
            { id: 'sandwich', label: '🥪 Sandwich', price: 9 },
            { id: 'juice', label: '🧃 Juice', price: 6 },
            { id: 'fruit', label: '🍓 Strawberries', price: 5 },
            { id: 'water', label: '💧 Water', price: 3 },
            { id: 'icecream', label: '🍦 Ice cream', price: 8 }
          ],
          successSpeech: "I'd like some juice, please!"
        },
        quiz: [
          {
            q: 'Você tem R$ 20 e pediu um sanduíche (R$ 9) e um suco (R$ 6). Quanto sobra de troco?',
            options: ['R$ 5', 'R$ 6', 'R$ 4'],
            correctText: 'R$ 5',
            why: '9 + 6 = 15 reais gastos. Tirando 15 de 20, sobram R$ 5 de troco!'
          },
          {
            q: 'Quando a comida chega e você ama o sabor, qual frase em inglês você fala?',
            options: ["It's delicious!", 'Where is my backpack?', 'Brush your teeth!'],
            correctText: "It's delicious!",
            why: '"It\'s delicious!" significa "Está delicioso!" — perfeita para elogiar uma comida.'
          }
        ]
      },
      {
        id: 'est-ing-2',
        legacyId: 'est-2',
        world: 'ingles',
        mode: 'english',
        order: 2,
        subtopic: 'Brincadeira & Amigos',
        skillTag: 'Conversação Social (inFlux)',
        title: 'Brincando com Amigos em Inglês',
        emoji: '🤝',
        status: 'yellow',
        nextReviewAt: now + 2 * DAY_MS,
        miniLesson: {
          title: 'Como entrar na brincadeira e combinar a vez em inglês?',
          concept: 'Com amigos no parque ou em jogos, quatro frases resolvem quase tudo: "Can I play too?" (Posso brincar também?), "It\'s my turn!" (É minha vez!), "Wait for me!" (Espera por mim!) e "I need help, please." (Preciso de ajuda).',
          example: 'Dica de craque: fale com sorriso e gesto — inglês é ferramenta para fazer amigos!',
          speak: 'Com quatro frases simples você consegue brincar com amigos do mundo todo!'
        },
        warmups: [
          {
            q: 'Você viu crianças brincando no parque e quer participar. Como perguntar "Posso brincar também?" em inglês?',
            a: 'Can I play too?',
            englishPhrase: 'Can I play too?',
            why: '"Can I ... ?" pede permissão e "too" no final significa "também".'
          }
        ],
        chunks: [
          { en: 'Can I play too?', pt: 'Posso brincar também?' },
          { en: "It's my turn!", pt: 'É a minha vez!' },
          { en: 'Wait for me!', pt: 'Espera por mim!' },
          { en: 'I need help, please.', pt: 'Preciso de ajuda, por favor.' }
        ],
        enigma: {
          title: 'Detetive das Frases do Parque',
          hypothesisPrompt: 'Se um amigo estiver correndo muito rápido na sua frente, qual frase ajuda ele a te esperar?',
          challenge: 'Ouça as 2 pistas abaixo, descubra a frase certa e depois encene com o papai ou a mamãe!',
          dadTip: 'Troquem de papel: peça para a Ester dizer "Wait for me!" enquanto você caminha devagar.'
        },
        interactive: {
          type: 'deduce',
          title: 'Ouça as pistas e toque na frase certa para a situação:',
          clues: [
            { label: '🔊 Pista 1 (Inglês)', speak: 'Wait for me!', lang: 'en-US' },
            { label: '🔊 Pista 2 (Situação)', speak: 'Seu amigo saiu andando na frente e você quer pedir para ele te esperar!', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'c-wait', label: '🏃 Wait for me!', speak: 'Wait for me!', correct: true },
            { id: 'c-bed', label: '😴 Time for bed!', speak: 'Time for bed!', correct: false },
            { id: 'c-rain', label: "🌧️ It's raining!", speak: "It's raining!", correct: false }
          ]
        },
        quiz: [
          {
            q: 'Em um jogo de tabuleiro, chegou a sua hora de jogar o dado. Como dizer "É a minha vez!"?',
            options: ["It's my turn!", 'See you later!', 'Wash your hands!'],
            correctText: "It's my turn!",
            why: '"It\'s my turn!" é a frase usada em jogos para avisar que chegou a sua vez.'
          },
          {
            q: 'Se um desafio estiver difícil e você quiser chamar ajuda, o que dizer em inglês?',
            options: ['I need help, please.', 'Good morning!', 'How much is it?'],
            correctText: 'I need help, please.',
            why: '"I need help, please." significa "Preciso de ajuda, por favor."'
          }
        ]
      },
      {
        id: 'est-ing-3',
        legacyId: 'est-3',
        world: 'ingles',
        mode: 'english',
        order: 3,
        subtopic: 'Rotina & Clima',
        skillTag: 'Vocabulário de Casa & Tempo',
        title: 'Rotina da Manhã & Clima em Inglês',
        emoji: '🌦️',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Falando da sua manhã e do tempo em inglês!',
          concept: 'Aprender inglês fica 3x mais fácil quando usamos nas coisas que fazemos todo dia: acordar ("Time to wake up!"), escovar os dentes ("Brush your teeth!"), procurar a mochila ("Where is my backpack?") e olhar o clima lá fora ("It\'s raining outside!").',
          example: 'Olhou pela janela e está frio? Diga: "It\'s cold, get a jacket!"',
          speak: 'Quando falamos inglês na nossa rotina da manhã, o cérebro guarda as frases para sempre!'
        },
        warmups: [
          {
            q: 'Antes de sair em um dia frio, como falamos "Está frio, pegue um casaco!" em inglês?',
            a: "It's cold, get a jacket!",
            englishPhrase: "It's cold, get a jacket!",
            why: '"It\'s cold" fala do tempo frio e "get a jacket" lembra do casaco.'
          }
        ],
        chunks: [
          { en: 'Time to wake up!', pt: 'Hora de acordar!' },
          { en: 'Brush your teeth!', pt: 'Escove os dentes!' },
          { en: 'Where is my backpack?', pt: 'Onde está minha mochila?' },
          { en: "It's raining outside!", pt: 'Está chovendo lá fora!' }
        ],
        enigma: {
          title: 'Missão: Organizar a Manhã',
          hypothesisPrompt: 'O que acontece se a gente colocar o sapato ANTES de trocar de pijama? A ordem dos passos importa?',
          challenge: 'Toque nos 3 passos abaixo na ordem certa da manhã (1º → 2º → 3º) e fale cada frase em inglês!',
          dadTip: 'Depois de ordenar, pergunte qual é o passo favorito da Ester de manhã.'
        },
        interactive: {
          type: 'sequence',
          title: 'Toque nos passos da manhã na ordem certa (1º → 2º → 3º):',
          steps: [
            { id: 'm1', order: 1, text: '⏰ Acordar (Time to wake up!)', speak: 'Acordar' },
            { id: 'm2', order: 2, text: '🪥 Escovar os dentes (Brush your teeth!)', speak: 'Escovar os dentes' },
            { id: 'm3', order: 3, text: '🎒 Pegar a mochila (Where is my backpack?)', speak: 'Pegar a mochila' }
          ]
        },
        quiz: [
          {
            q: 'Você olhou pela janela e viu gotas caindo do céu. O que falar em inglês?',
            options: ["It's raining outside!", "It's my turn!", "It's delicious!"],
            correctText: "It's raining outside!",
            why: '"Raining" vem de chuva (rain): "It\'s raining outside!" = Está chovendo lá fora!'
          }
        ]
      },

      /* ========== MUNDO 2: LEITURA & ESCRITA (3 AULAS) ========== */
      {
        id: 'est-lei-1',
        legacyId: 'est-6',
        world: 'leitura',
        mode: 'school',
        order: 1,
        subtopic: 'Sílabas & Dígrafos',
        skillTag: 'Alfabetização Forte (CH, LH, NH)',
        title: 'Código das Sílabas & Sons (CH, LH, NH)',
        emoji: '🔍',
        status: 'yellow',
        nextReviewAt: now + 2 * DAY_MS,
        miniLesson: {
          title: 'O segredo das sílabas e dos dígrafos!',
          concept: 'Cada vez que abrimos a boca para falar um pedacinho da palavra, temos uma SÍLABA (como bater palmas!). E quando duas letras se juntam para fazer UM único som — como CH (chave), LH (abelha) e NH (ninho) — chamamos de DÍGRAFO.',
          example: 'Bata palmas falando: cho - co - la - te (4 sílabas!).',
          speak: 'Cada vez que abrimos a boca para falar um pedacinho da palavra, temos uma sílaba. Como em chô, cô, lá, te!'
        },
        warmups: [
          {
            q: 'Que palavra nova aparece quando trocamos a letra P pela letra B em PATO?',
            a: 'BATO (do verbo bater)!',
            englishPhrase: '',
            why: 'P e B são parecidos na boca, mas trocar um pelo outro muda o sentido da palavra.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Detetive de Sílabas & Palmas',
          hypothesisPrompt: 'Qual palavra você acha que tem MAIS sílabas (palmas): CHAVE ou CHOCOLATE?',
          challenge: 'Monte a palavra chocolate na ordem certa abaixo e depois encontre 2 objetos com CH, LH ou NH em casa!',
          dadTip: 'Bater uma palma para cada sílaba ajuda a ouvir claramente as partes da palavra.'
        },
        interactive: {
          type: 'sequence',
          title: 'Toque nos pedacinhos na ordem certa para formar CHOCOLATE:',
          steps: [
            { id: 'ch1', order: 1, text: '👏 1º pedaço: CHO', speak: 'primeira sílaba: chô' },
            { id: 'ch2', order: 2, text: '👏 2º pedaço: CO', speak: 'segunda sílaba: cô' },
            { id: 'ch3', order: 3, text: '👏 3º pedaço: LA-TE', speak: 'final da palavra: lá te' }
          ]
        },
        quiz: [
          {
            q: 'Quantas sílabas (palmas) tem a palavra abacaxi?',
            options: ['4 sílabas', '3 sílabas', '2 sílabas'],
            correctText: '4 sílabas',
            why: 'Abrimos a boca 4 vezes: a - ba - ca - xi!'
          },
          {
            q: 'Qual dessas palavras tem o dígrafo LH?',
            options: ['🐝 Abelha', '🐱 Gato', '⚽ Bola'],
            correctText: '🐝 Abelha',
            why: 'Em a-be-lha, as letras L e H se juntam para fazer o som "lhá"!'
          }
        ]
      },
      {
        id: 'est-lei-2',
        world: 'leitura',
        mode: 'school',
        order: 2,
        subtopic: 'Interpretação de Texto',
        skillTag: 'Compreensão Leitora (2º Ano)',
        title: 'Detetive de Histórias (Quem, Onde & Por quê)',
        emoji: '🕵️‍♀️',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Como ler como uma detetive?',
          concept: 'Bons leitores não passam só os olhos pelas palavras — eles fazem 3 perguntas secretas enquanto leem: 1) QUEM é o personagem? 2) ONDE a história acontece? 3) QUAL problema precisou ser resolvido?',
          example: 'Leia com atenção: "No jardim, a formiguinha Nina encontrou uma folha enorme, mas não conseguia carregar sozinha. Ela chamou três amigas e juntas levaram até o formigueiro!"',
          speak: 'Bons leitores fazem três perguntas secretas: quem é o personagem, onde acontece a história, e qual foi a solução?'
        },
        warmups: [
          {
            q: 'Na mini-história: "No jardim, a formiguinha Nina chamou três amigas para carregar uma folha enorme." Onde essa história acontece?',
            a: 'No jardim!',
            englishPhrase: '',
            why: 'A primeira pista do texto já diz o lugar: "No jardim".'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Desvendando a Pista da História',
          hypothesisPrompt: 'Por que você acha que a formiguinha Nina chamou as amigas em vez de desistir da folha?',
          challenge: 'Ouça as pistas abaixo e descubra qual é a IDEIA PRINCIPAL da história da formiguinha Nina!',
          dadTip: 'Peça para a Ester inventar um final diferente para a história da Nina em 2 frases.'
        },
        interactive: {
          type: 'deduce',
          title: 'Qual é a ideia principal (lição) da história da formiguinha Nina?',
          clues: [
            { label: '🔊 Ouvir a História', speak: 'No jardim, a formiguinha Nina encontrou uma folha pesada. Ela chamou três amigas e juntas conseguiram levar a folha para casa!', lang: 'pt-BR' },
            { label: '🔊 Dica de Detetive', speak: 'Pense no que resolveu o problema da folha pesada!', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'lei-c1', label: '🤝 Trabalhar em equipe ajuda a vencer desafios grandes', speak: 'Trabalhar em equipe ajuda a vencer desafios grandes', correct: true },
            { id: 'lei-c2', label: '🌧️ Estava chovendo muito forte no parque', speak: 'Estava chovendo muito forte no parque', correct: false },
            { id: 'lei-c3', label: '😴 A formiguinha foi dormir sem jantar', speak: 'A formiguinha foi dormir sem jantar', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Em uma história, qual parte conta COMO o problema foi resolvido?',
            options: ['O final (desfecho)', 'A capa do livro', 'Só o nome do autor'],
            correctText: 'O final (desfecho)',
            why: 'Toda história bem contada tem começo (apresentação), meio (problema) e fim (solução)!'
          }
        ]
      },
      {
        id: 'est-lei-3',
        world: 'leitura',
        mode: 'school',
        order: 3,
        subtopic: 'Pontuação & Expressão',
        skillTag: 'Escrita Criativa (. ? !)',
        title: 'Pontuação Mágica (. ? !) na Leitura',
        emoji: '✍️',
        status: 'yellow',
        nextReviewAt: now + 4 * DAY_MS,
        miniLesson: {
          title: 'Os sinais de pontuação dão voz ao texto!',
          concept: 'Sem pontuação, o texto parece um robô sem emoção! O ponto final (.) avisa que a frase terminou. A interrogação (?) faz uma pergunta. A exclamação (!) mostra alegria, surpresa ou susto!',
          example: 'Teste em voz alta: "Você vai brincar." • "Você vai brincar?" • "Você vai brincar!"',
          speak: 'A pontuação muda o jeito que a nossa voz lê a frase: ponto final para afirmar, interrogação para perguntar, e exclamação para mostrar emoção!'
        },
        warmups: [
          {
            q: 'Qual sinal colocamos no final da frase: "Que dia maravilhoso__"?',
            a: 'Ponto de exclamação (!)',
            englishPhrase: '',
            why: 'A frase mostra empolgação e alegria, por isso usamos "!" no final.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Atriz da Pontuação',
          hypothesisPrompt: 'Como muda a sua voz quando você lê "Olha o cachorro!" em vez de "Cadê o cachorro?"',
          challenge: 'Ouça a frase abaixo e toque no sinal de pontuação que combina certinho com ela!',
          dadTip: 'Peça para a Ester falar a mesma frase ("Vamos comer pizza") nos 3 tons: afirmando, perguntando e comemorando!'
        },
        interactive: {
          type: 'deduce',
          title: 'Ouça a frase e escolha qual sinal de pontuação vai no final:',
          clues: [
            { label: '🔊 Ouvir a Frase', speak: 'Qual é o seu livro favorito?', lang: 'pt-BR' },
            { label: '🔊 Dica', speak: 'A voz sobe no final porque estamos querendo descobrir uma resposta!', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'pt-q', label: '❓ Ponto de Interrogação (?)', speak: 'Ponto de interrogação', correct: true },
            { id: 'pt-f', label: '⚫ Ponto Final (.)', speak: 'Ponto final', correct: false },
            { id: 'pt-e', label: '❗ Ponto de Exclamação (!)', speak: 'Ponto de exclamação', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Qual frase usa a pontuação CERTA para fazer uma pergunta?',
            options: ['Onde está a minha mochila?', 'Onde está a minha mochila.', 'Onde está a minha mochila!'],
            correctText: 'Onde está a minha mochila?',
            why: 'Sempre que fazemos uma pergunta, usamos o ponto de interrogação (?) no final.'
          }
        ]
      },

      /* ========== MUNDO 3: NÚMEROS & LÓGICA (3 AULAS) ========== */
      {
        id: 'est-log-1',
        world: 'logica',
        mode: 'school',
        order: 1,
        subtopic: 'Dinheiro & Troco',
        skillTag: 'Cálculo Mental até R$ 50',
        title: 'Troco na Padaria & Orçamento de R$ 30',
        emoji: '🪙',
        status: 'yellow',
        nextReviewAt: now + 1 * DAY_MS,
        miniLesson: {
          title: 'O truque rápido do troco!',
          concept: 'Para calcular o troco sem errar, podemos usar o truque de COMPLETAR até o valor da nota! Se a compra deu R$ 17 e pagamos com R$ 20, contamos quanto falta do 17 para chegar no 20: 18, 19, 20 → faltam R$ 3!',
          example: 'Compra de R$ 24 paga com R$ 30 → de 24 até 30 faltam R$ 6 de troco!',
          speak: 'O segredo para calcular troco de cabeça é contar quanto falta do preço da compra até chegar no valor da nota!'
        },
        warmups: [
          {
            q: 'Se um bolo custa R$ 16 e você paga com uma nota de R$ 20, quanto deve receber de troco?',
            a: 'R$ 4 de troco!',
            englishPhrase: '',
            why: 'De 16 até 20 faltam 4 (16 + 4 = 20).'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Compras Inteligentes na Padaria (R$ 30)',
          hypothesisPrompt: 'Com R$ 30,00, você prefere comprar 1 coisa muito cara ou combinar 3 itens para dividir com a família?',
          challenge: 'Escolha exatamente 3 itens da padaria gastando no máximo R$ 30 e calcule quanto sobra de troco!',
          dadTip: 'Peça para ela somar primeiro os dois números maiores e depois somar o terceiro.'
        },
        interactive: {
          type: 'budget',
          title: 'Monte a Cesta da Padaria (Exatamente 3 itens • Máximo R$ 30)',
          maxBudget: 30,
          requiredCount: 3,
          items: [
            { id: 'pao-queijo', label: '🧀 Pão de Queijo', price: 11 },
            { id: 'bolo-cenoura', label: '🥕 Bolo de Cenoura', price: 14 },
            { id: 'suco-laranja', label: '🍊 Suco Natural', price: 8 },
            { id: 'pao-frances', label: '🥖 Pão Francês', price: 6 },
            { id: 'torta', label: '🥧 Torta Especial', price: 18 }
          ]
        },
        quiz: [
          {
            q: 'Você comprou pão (R$ 8) e queijo (R$ 15). Pagou com R$ 30. Quanto sobrou de troco?',
            options: ['R$ 7', 'R$ 8', 'R$ 5'],
            correctText: 'R$ 7',
            why: '8 + 15 = 23 reais gastos. De 23 até 30 faltam R$ 7!'
          },
          {
            q: 'Qual combinação custa EXATAMENTE R$ 20?',
            options: ['R$ 12 + R$ 8', 'R$ 13 + R$ 9', 'R$ 11 + R$ 7'],
            correctText: 'R$ 12 + R$ 8',
            why: '12 + 8 = 20 exatos!'
          }
        ]
      },
      {
        id: 'est-log-2',
        world: 'logica',
        mode: 'school',
        order: 2,
        subtopic: 'Multiplicação & Frações',
        skillTag: 'Grupos Iguais & Metade/Quarto',
        title: 'Segredo da Multiplicação & Fração da Pizza',
        emoji: '🍕',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Multiplicar é somar grupos iguais bem rápido!',
          concept: 'Em vez de somar 3 + 3 + 3 + 3 devagar, dizemos "4 grupos de 3" (4 × 3 = 12)! E dividir em partes iguais cria FRAÇÕES: cortar uma pizza de 8 fatias ao meio deixa 4 fatias de cada lado (metade!).',
          example: '3 caixas com 4 lápis cada = 4 + 4 + 4 = 12 lápis (3 × 4 = 12).',
          speak: 'Multiplicar é um atalho super esperto para somar grupos iguais! Quatro grupos de três dá doze!'
        },
        warmups: [
          {
            q: 'Se 3 crianças ganharem 4 adesivos cada uma, quantos adesivos foram entregues no total?',
            a: '12 adesivos (3 × 4 = 12)!',
            englishPhrase: '',
            why: 'Somamos 4 + 4 + 4 = 12.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Chef da Pizzaria Matemática',
          hypothesisPrompt: 'Se uma pizza tem 8 fatias e 4 pessoas vão dividir igualmente, quantas fatias cada pessoa come?',
          challenge: 'Ordene os passos abaixo para resolver qualquer problema de multiplicação ou divisão sem chutar!',
          dadTip: 'Se tiver moedas, tampinhas ou lápis por perto, faça 3 grupinhos de 4 na mesa para ela ver o número 12.'
        },
        interactive: {
          type: 'sequence',
          title: 'Ordene o passo a passo para resolver um desafio de grupos iguais:',
          steps: [
            { id: 'ml1', order: 1, text: '👀 Descobrir quantos grupos existem', speak: 'Descobrir quantos grupos existem' },
            { id: 'ml2', order: 2, text: '🔢 Contar quantos itens há em cada grupo', speak: 'Contar quantos itens há em cada grupo' },
            { id: 'ml3', order: 3, text: '✨ Multiplicar ou somar os grupos para achar o total', speak: 'Multiplicar ou somar os grupos para achar o total' }
          ]
        },
        quiz: [
          {
            q: 'Uma caixa tem 5 bombons. Quantos bombons há em 4 caixas iguais?',
            options: ['20 bombons', '15 bombons', '9 bombons'],
            correctText: '20 bombons',
            why: '4 grupos de 5: 5 + 5 + 5 + 5 = 20 (4 × 5 = 20)!'
          },
          {
            q: 'Uma pizza tem 8 fatias. Você comeu METADE da pizza. Quantas fatias você comeu?',
            options: ['4 fatias', '2 fatias', '6 fatias'],
            correctText: '4 fatias',
            why: 'Metade significa dividir em 2 partes iguais: 8 dividido por 2 = 4 fatias.'
          }
        ]
      },
      {
        id: 'est-log-3',
        world: 'logica',
        mode: 'school',
        order: 3,
        subtopic: 'Pensamento Crítico & Padrões',
        skillTag: 'WEF 2030: Pensamento Analítico',
        title: 'Detetive de Padrões & Fato vs. Opinião',
        emoji: '🧠',
        status: 'yellow',
        nextReviewAt: now + 4 * DAY_MS,
        miniLesson: {
          title: 'Pensar criticamente é checar as provas!',
          concept: 'No mundo cheio de vídeos e notícias, uma super-habilidade do futuro é separar FATO (algo que podemos provar e medir, como "a água ferve quando esquenta muito") de OPINIÃO (gosto pessoal, como "sorvete de morango é o melhor do mundo").',
          example: '"O Brasil fica na América do Sul" = FATO. "Futebol é o esporte mais legal" = OPINIÃO.',
          speak: 'Pensar criticamente é diferenciar o que é um fato provado do que é apenas a opinião ou o gosto de alguém!'
        },
        warmups: [
          {
            q: 'Na sequência de números 2, 4, 6, 8, ___ : qual número vem depois e qual é a regra secreta?',
            a: '10! A regra é somar +2 a cada passo.',
            englishPhrase: '',
            why: 'Achar o padrão escondido permite prever o próximo número com segurança!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Radar Fato ou Opinião?',
          hypothesisPrompt: 'Se um vídeo na internet disser "comer só bala deixa super forte", você acreditaria logo ou checaria a verdade? Como?',
          challenge: 'Ouça as pistas abaixo e toque na frase que é um FATO (que podemos comprovar)!',
          dadTip: 'Depois, brinque no jantar: diga uma frase e peça para a Ester levantar a mão se for FATO ou OPINIÃO.'
        },
        interactive: {
          type: 'deduce',
          title: 'Qual das frases abaixo é um FATO que podemos comprovar?',
          clues: [
            { label: '🔊 Dica do Cientista', speak: 'Um fato é verdadeiro para todo mundo e pode ser medido ou observado na realidade!', lang: 'pt-BR' },
            { label: '🔊 Atenção à Opinião', speak: 'Palavras como mais bonito ou melhor costumam mostrar opinião pessoal.', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'ft-1', label: '🔺 Um triângulo sempre tem 3 lados', speak: 'Um triângulo sempre tem três lados', correct: true },
            { id: 'ft-2', label: '🍦 Sorvete de chocolate é o melhor de todos', speak: 'Sorvete de chocolate é o melhor de todos', correct: false },
            { id: 'ft-3', label: '💜 Roxo é a cor mais bonita do universo', speak: 'Roxo é a cor mais bonita do universo', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Na sequência 5, 10, 15, 20, ___, qual é o próximo número?',
            options: ['25', '22', '30'],
            correctText: '25',
            why: 'O padrão soma +5 toda vez: 20 + 5 = 25!'
          },
          {
            q: 'Qual destas frases é uma OPINIÃO (e não um fato)?',
            options: ['Gatos são mais fofos que cachorros', 'Uma semana tem 7 dias', 'Plantas precisam de água'],
            correctText: 'Gatos são mais fofos que cachorros',
            why: 'Achar mais fofo depende do gosto de cada pessoa — é uma opinião!'
          }
        ]
      },

      /* ========== MUNDO 4: CIÊNCIAS & INVENÇÕES (3 AULAS) ========== */
      {
        id: 'est-cie-1',
        legacyId: 'est-4',
        world: 'ciencias',
        mode: 'steam',
        order: 1,
        subtopic: 'Engenharia & Estruturas',
        skillTag: 'Pensamento Criativo & Inovação',
        title: 'Engenharia de Pontes & Formas Fortes',
        emoji: '🌉',
        status: 'yellow',
        nextReviewAt: now + 2 * DAY_MS,
        miniLesson: {
          title: 'Por que pontes e torres usam tantos triângulos?',
          concept: 'Quando você aperta um quadrado de palitos, ele entorta facilmente. Já o TRIÂNGULO trava os três lados e espalha o peso por igual! Por isso engenheiros usam triângulos em pontes, guindastes e até na Torre Eiffel.',
          example: 'Uma folha de papel lisa cai com o peso de um carrinho; dobrada em sanfona (cheia de triângulos), ela aguenta!',
          speak: 'O triângulo é a forma mais forte da engenharia porque divide o peso pelos três lados sem entortar!'
        },
        warmups: [
          {
            q: 'Na engenharia, qual forma deixa pontes e telhados mais firmes sem entortar: quadrado ou triângulo?',
            a: 'Triângulo!',
            englishPhrase: '',
            why: 'O triângulo distribui o peso pelos três lados, impedindo que a estrutura dobre.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Ponte de Papel Super Forte',
          hypothesisPrompt: 'Uma folha lisa entre dois livros aguenta um carrinho? E se dobrarmos a folha em sanfona formando triângulos?',
          challenge: 'Ordene os 3 passos de engenharia abaixo e depois teste com uma folha de papel e dois livros!',
          dadTip: 'Peça para ela testar primeiro a folha lisa (que cai) e depois a sanfona (que aguenta!) para ver a diferença.'
        },
        interactive: {
          type: 'sequence',
          title: 'Toque nos passos da ponte na ordem certa (1º → 2º → 3º):',
          steps: [
            { id: 's1', order: 1, text: '📚 Posicionar dois livros como pilares', speak: 'Posicionar dois livros como pilares' },
            { id: 's2', order: 2, text: '📐 Dobrar o papel em sanfona (triângulos)', speak: 'Dobrar o papel em sanfona formando triângulos' },
            { id: 's3', order: 3, text: '🚗 Colocar brinquedos leves para testar', speak: 'Colocar brinquedos leves para testar' }
          ]
        },
        quiz: [
          {
            q: 'Por que dobrar o papel em sanfona deixou a ponte muito mais forte?',
            options: ['Criou triângulos que dividem o peso', 'Deixou o papel mais molhado', 'Mudou a cor da folha'],
            correctText: 'Criou triângulos que dividem o peso',
            why: 'Cada dobra forma pequenos triângulos que repartem a força do peso.'
          }
        ]
      },
      {
        id: 'est-cie-2',
        legacyId: 'est-5',
        world: 'ciencias',
        mode: 'steam',
        order: 2,
        subtopic: 'Método Científico',
        skillTag: 'Hipótese, Teste & Densidade',
        title: 'Flutua ou Afunda? Laboratório na Bacia',
        emoji: '💧',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Por que um navio gigante flutua e uma moeda afunda?',
          concept: 'Não depende só de ser pesado ou leve — depende da DENSIDADE (quanto peso está apertado em um espaço) e do FORMATO! Um navio de ferro tem muito ar lá dentro, ficando menos denso que a água.',
          example: 'Uma bolinha fechada de massinha afunda, mas a MESMA massinha moldada como canoa flutua!',
          speak: 'Um navio gigante flutua porque tem formato oco cheio de ar por dentro, ficando mais leve que a água que ele empurra!'
        },
        warmups: [
          {
            q: 'Se colocarmos uma moeda e uma tampinha plástica na água, qual delas flutua?',
            a: 'A tampinha plástica flutua e a moeda afunda!',
            englishPhrase: '',
            why: 'A tampinha é menos densa e segura ar; o metal da moeda é bem mais denso que a água.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Previsão de Cientista na Água',
          hypothesisPrompt: 'Uma bola de massinha afunda. Se moldarmos a MESMA massinha como um barquinho, será que flutua?',
          challenge: 'Ordene os passos do experimento abaixo e teste em uma bacia com água usando 3 objetos da casa!',
          dadTip: 'Anote o palpite dela antes de colocar cada objeto na água — errar uma hipótese faz parte da ciência!'
        },
        interactive: {
          type: 'sequence',
          title: 'Ordene os 3 passos do experimento científico (1º → 2º → 3º):',
          steps: [
            { id: 'f1', order: 1, text: '🤔 Dar o palpite: flutua ou afunda?', speak: 'Dar o palpite: flutua ou afunda' },
            { id: 'f2', order: 2, text: '💧 Colocar o objeto na água com cuidado', speak: 'Colocar o objeto na água com cuidado' },
            { id: 'f3', order: 3, text: '🧠 Explicar por que aconteceu assim', speak: 'Explicar por que aconteceu assim' }
          ]
        },
        quiz: [
          {
            q: 'Por que um navio gigante de ferro consegue flutuar no mar?',
            options: ['Porque tem muito ar por dentro e formato de barco', 'Porque o mar é feito de cola', 'Porque o ferro não tem peso'],
            correctText: 'Porque tem muito ar por dentro e formato de barco',
            why: 'O formato oco guarda muito ar dentro do casco, diminuindo a densidade total do navio!'
          }
        ]
      },
      {
        id: 'est-cie-3',
        world: 'ciencias',
        mode: 'steam',
        order: 3,
        subtopic: 'Natureza & Planeta',
        skillTag: 'Ciclo da Água & Causa-Efeito',
        title: 'A Viagem da Gotinha (Ciclo da Água)',
        emoji: '🌦️',
        status: 'yellow',
        nextReviewAt: now + 4 * DAY_MS,
        miniLesson: {
          title: 'De onde vem a chuva que cai do céu?',
          concept: 'A água da Terra faz uma viagem sem fim! Primeiro o Sol esquenta rios e mares e a água sobe como vapor invisível (evaporação). Lá no alto esfria e vira nuvem (condensação). Quando fica pesada, cai como chuva (precipitação)!',
          example: 'É o mesmo que acontece quando o espelho do banheiro fica embaçado no banho quente!',
          speak: 'O sol esquenta a água dos rios, ela sobe como vapor, forma as nuvens no céu e volta para a terra em forma de chuva!'
        },
        warmups: [
          {
            q: 'O que faz a água de uma poça no chão "sumir" depois de um dia bem ensolarado?',
            a: 'O calor do Sol transforma a água em vapor que sobe para o céu (evaporação)!',
            englishPhrase: '',
            why: 'A água não desaparece — ela muda de estado líquido para gasoso e sobe!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'A Viagem Completa da Gotinha',
          hypothesisPrompt: 'Se não existisse o calor do Sol, você acha que ainda formaria nuvens de chuva? Por quê?',
          challenge: 'Coloque as 3 etapas da viagem da água na ordem certa abaixo!',
          dadTip: 'Na próxima chuva ou banho quente, pergunte à Ester em qual etapa do ciclo da água aquelas gotinhas estão.'
        },
        interactive: {
          type: 'sequence',
          title: 'Ordene o Ciclo da Água (1º → 2º → 3º):',
          steps: [
            { id: 'ag1', order: 1, text: '☀️ O Sol esquenta a água e ela sobe como vapor', speak: 'O sol esquenta a água e ela sobe como vapor' },
            { id: 'ag2', order: 2, text: '☁️ No alto, o vapor esfria e forma nuvens', speak: 'No alto, o vapor esfria e forma nuvens' },
            { id: 'ag3', order: 3, text: '🌧️ A nuvem fica pesada e cai como chuva', speak: 'A nuvem fica pesada e cai como chuva' }
          ]
        },
        quiz: [
          {
            q: 'O que forma as nuvens lá no alto do céu?',
            options: ['Gotinhas de água que esfriaram lá no alto', 'Algodão doce gigante', 'Fumaça de carros'],
            correctText: 'Gotinhas de água que esfriaram lá no alto',
            why: 'O vapor sobe, encontra ar frio lá em cima e se junta em milhões de microgotinhas!'
          }
        ]
      },

      /* ========== MUNDO 5: MUNDO DIGITAL & EMOÇÕES — WEF 2030 (3 AULAS) ========== */
      {
        id: 'est-fut-1',
        world: 'futuro',
        mode: 'steam',
        order: 1,
        subtopic: 'IA, Dados & Algoritmos',
        skillTag: 'WEF 2030: IA & Letramento Digital',
        title: 'Como Pensa um Robô & uma Inteligência Artificial?',
        emoji: '🤖',
        status: 'yellow',
        nextReviewAt: now + 1 * DAY_MS,
        miniLesson: {
          title: 'A IA não tem mágica — ela aprende com DADOS e PADRÕES!',
          concept: 'Um robô comum segue uma receita exata de passos chamada ALGORITMO. Já a Inteligência Artificial (IA) aprende olhando milhares de exemplos (DADOS) para descobrir padrões — como reconhecer gatos em fotos! Mas atenção: IA também pode errar e precisa de humanos críticos conferindo.',
          example: 'Se mostrarmos só fotos de gatos pretos para uma IA, ela pode achar que um gato branco não é gato! Por isso bons dados importam.',
          speak: 'A inteligência artificial não faz mágica: ela aprende olhando muitos exemplos, chamados dados, para encontrar padrões. Mas ela também pode errar!'
        },
        warmups: [
          {
            q: 'Como uma Inteligência Artificial aprende a reconhecer um cachorro em uma foto?',
            a: 'Analisando milhares de fotos (dados) até notar padrões como orelhas, focinho e patas!',
            englishPhrase: '',
            why: 'Quanto mais variados e corretos forem os exemplos (dados), melhor a IA aprende.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Treinadora de Robôs em Casa',
          hypothesisPrompt: 'Se você mandar um robô "fazer um sanduíche" sem explicar a ordem dos passos, o que pode dar errado?',
          challenge: 'Monte o ALGORITMO (ordem exata de passos) para o robô preparar um sanduíche sem fazer bagunça!',
          dadTip: 'Brinque de "Papai Robô": só faça literalmente o que a Ester mandar — ela vai rir muito e entender algoritmos na prática!'
        },
        interactive: {
          type: 'sequence',
          title: 'Monte o Algoritmo do Sanduíche para o Robô (1º → 2º → 3º):',
          steps: [
            { id: 'ia1', order: 1, text: '🍞 Pegar duas fatias de pão no prato', speak: 'Pegar duas fatias de pão no prato' },
            { id: 'ia2', order: 2, text: '🧀 Colocar o recheio no meio do pão', speak: 'Colocar o recheio no meio do pão' },
            { id: 'ia3', order: 3, text: '🥪 Fechar as fatias para servir', speak: 'Fechar as fatias para servir' }
          ]
        },
        quiz: [
          {
            q: 'Uma Inteligência Artificial respondeu uma curiosidade escolar. O que uma criança esperta faz?',
            options: ['Confere se faz sentido com os pais, livros ou professores', 'Acredita em tudo sem pensar', 'Nunca mais faz perguntas'],
            correctText: 'Confere se faz sentido com os pais, livros ou professores',
            why: 'A IA ajuda muito a aprender, mas pode cometer erros — nosso pensamento crítico é insubstituível!'
          }
        ]
      },
      {
        id: 'est-fut-2',
        world: 'futuro',
        mode: 'steam',
        order: 2,
        subtopic: 'Segurança Cibernética',
        skillTag: 'WEF 2030: Cibersegurança Infantil',
        title: 'Escudo Digital: Segurança na Internet',
        emoji: '🛡️',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'As 3 Regras de Ouro do Escudo Digital!',
          concept: 'A internet é incrível para aprender e jogar, mas precisamos usar nosso Escudo Digital: 1) NUNCA contar nome completo, endereço, escola ou senha em jogos/chats; 2) NÃO clicar em prêmios estranhos ("ganhe moedas grátis!"); 3) Na dúvida, SEMPRE chamar o papai ou a mamãe antes de clicar.',
          example: 'Seu nome completo, escola e endereço são tesouros privados da família!',
          speak: 'No escudo digital, nunca compartilhamos nome completo, endereço, escola ou senhas na internet, e sempre chamamos o papai ou a mamãe antes de clicar em algo estranho!'
        },
        warmups: [
          {
            q: 'Um jogador desconhecido em um jogo online pergunta em qual escola você estuda. O que você faz?',
            a: 'Não respondo e aviso o papai ou a mamãe na hora!',
            englishPhrase: '',
            why: 'Dados pessoais (escola, endereço, telefone, foto) são privados e nunca devem ir para desconhecidos.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Missão Guardiã do Escudo Digital',
          hypothesisPrompt: 'Por que uma senha como "1234" é fraca e fácil de alguém adivinhar?',
          challenge: 'Ouça a situação abaixo e toque na atitude SEGURA de quem tem Escudo Digital!',
          dadTip: 'Reforce que ela NUNCA vai levar bronca se mostrar uma mensagem estranha para vocês — confiança é a maior proteção.'
        },
        interactive: {
          type: 'deduce',
          title: 'Apareceu uma janela piscando: "Clique aqui para ganhar 10.000 moedas grátis!". O que fazer?',
          clues: [
            { label: '🔊 Pista de Segurança', speak: 'Ofertas boas demais para ser verdade costumam ser armadilhas na internet!', lang: 'pt-BR' },
            { label: '🔊 Regra do Escudo', speak: 'Quando algo parecer estranho ou pedir senha, pare e chame um adulto de confiança.', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'sec-1', label: '🛡️ Não clicar e chamar o papai ou a mamãe', speak: 'Não clicar e chamar o papai ou a mamãe', correct: true },
            { id: 'sec-2', label: '🔓 Digitar a senha do celular para ganhar moedas', speak: 'Digitar a senha do celular para ganhar moedas', correct: false },
            { id: 'sec-3', label: '🏠 Mandar o endereço de casa pelo chat', speak: 'Mandar o endereço de casa pelo chat', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Qual informação abaixo NÃO podemos contar para estranhos em jogos online?',
            options: ['Endereço de casa, nome da escola e senhas', 'Que gostamos de cor roxa', 'Que gostamos de desenhar'],
            correctText: 'Endereço de casa, nome da escola e senhas',
            why: 'Informações que identificam onde você mora ou estuda são sempre privadas!'
          }
        ]
      },
      {
        id: 'est-fut-3',
        world: 'futuro',
        mode: 'steam',
        order: 3,
        subtopic: 'Empatia, Resiliência & Liderança',
        skillTag: 'WEF 2030: Habilidades Humanas',
        title: 'Superpoder das Emoções, Erro & Liderança',
        emoji: '💛',
        status: 'yellow',
        nextReviewAt: now + 4 * DAY_MS,
        miniLesson: {
          title: 'Errar faz o cérebro crescer + Liderar é cuidar!',
          concept: 'No futuro, robôs fazem contas rápidas, mas NENHUM robô substitui empatia, coragem para recomeçar (resiliência) e liderança bondosa! Quando erramos, em vez de dizer "eu não consigo", dizemos "eu AINDA não consigo — vou tentar de outro jeito!".',
          example: 'Um bom líder não manda nos amigos: ele escuta ideias, ajuda quem travou e comemora junto!',
          speak: 'Errar faz o cérebro crescer! Em vez de dizer eu não consigo, diga eu ainda não consigo e tente de outro jeito!'
        },
        warmups: [
          {
            q: 'Você tentou montar um quebra-cabeça difícil e errou duas vezes. Qual pensamento mostra RESILIÊNCIA?',
            a: '"Ainda não acertei, vou respirar fundo e tentar de outro jeito!"',
            englishPhrase: '',
            why: 'Resiliência é não desistir quando algo fica difícil e aprender com cada tentativa.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Líder que Inspira',
          hypothesisPrompt: 'Quando a Liz (ou uma amiga) fica triste porque não conseguiu fazer algo, o que ajuda mais: rir ou incentivar?',
          challenge: 'Ordene os 3 passos de quem transforma um erro ou frustração em superpoder!',
          dadTip: 'Conte para a Ester uma vez em que VOCÊ errou no trabalho e aprendeu tentando de novo — crianças amam ver exemplos reais.'
        },
        interactive: {
          type: 'sequence',
          title: 'Ordene os passos para vencer uma dificuldade com calma (1º → 2º → 3º):',
          steps: [
            { id: 'em1', order: 1, text: '🌬️ Respirar fundo e acalmar o coração', speak: 'Respirar fundo e acalmar o coração' },
            { id: 'em2', order: 2, text: '🔍 Olhar o que deu errado e pensar em outro jeito', speak: 'Olhar o que deu errado e pensar em outro jeito' },
            { id: 'em3', order: 3, text: '🚀 Tentar de novo ou pedir uma dica', speak: 'Tentar de novo ou pedir uma dica' }
          ]
        },
        quiz: [
          {
            q: 'Como age uma verdadeira líder em uma brincadeira em equipe?',
            options: ['Escuta todos os amigos e ajuda quem precisa', 'Só deixa fazer do jeito dela', 'Desiste se alguém errar'],
            correctText: 'Escuta todos os amigos e ajuda quem precisa',
            why: 'Liderança e influência positiva nascem da empatia, escuta e colaboração!'
          }
        ]
      }
    ],

    liz: [
      /* ========== MUNDO 1: INGLÊS NO DIA A DIA (2 AULAS) ========== */
      {
        id: 'liz-ing-1',
        legacyId: 'liz-1',
        world: 'ingles',
        mode: 'english',
        order: 1,
        subtopic: 'Cores em Inglês',
        skillTag: 'Vocabulário Auditivo (inFlux)',
        title: 'Caça às Cores (Purple, Pink & Blue)',
        emoji: '🎨',
        status: 'yellow',
        nextReviewAt: now - 3600000,
        miniLesson: {
          title: 'Vamos ouvir e brincar com as cores em inglês!',
          concept: 'Hoje vamos descobrir três cores lindas em inglês: Purple (roxo como a uva), Pink (rosa como o flamingo) e Blue (azul como o peixinho)!',
          example: 'Toque no botão de som e repita junto bem feliz!',
          speak: 'Oi Liz! Hoje vamos brincar com as cores em inglês: roxo é purple, rosa é pink, e azul é blue!'
        },
        warmups: [
          {
            q: 'Como falamos ROXO e ROSA em inglês?',
            a: 'Purple (roxo) e Pink (rosa)!',
            englishPhrase: 'Purple and pink!',
            why: 'Purple é roxo e Pink é rosa.'
          }
        ],
        chunks: [
          { en: 'Purple and pink!', pt: 'Roxo e rosa!' },
          { en: 'Blue fish!', pt: 'Peixe azul!' },
          { en: 'Yellow sun!', pt: 'Sol amarelo!' }
        ],
        enigma: {
          title: 'Missão Detetive das Cores',
          hypothesisPrompt: 'Olhe em volta: tem mais coisas ROSAS ou ROXAS aqui na sala?',
          challenge: 'Ouça as 2 pistas abaixo e toque na figura certa! Depois corra e toque em 1 coisa ROXA e 1 ROSA na sala!',
          dadTip: 'Comemore cada objeto encontrado e repita a cor em inglês junto com a Liz.'
        },
        interactive: {
          type: 'deduce',
          title: 'Ouça as pistas e toque na figura certa:',
          clues: [
            { label: '🔊 Pista 1 (Inglês)', speak: 'It is purple and yummy!', lang: 'en-US' },
            { label: '🔊 Pista 2 (Português)', speak: 'É uma frutinha roxa bem docinha!', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'uva', label: '🍇 Uva (Purple)', speak: 'Uva roxa', correct: true },
            { id: 'banana', label: '🍌 Banana (Yellow)', speak: 'Banana amarela', correct: false },
            { id: 'flamingo', label: '🦩 Flamingo (Pink)', speak: 'Flamingo rosa', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Qual dessas frutas é roxa (Purple)?',
            options: ['🍇 Uva', '🍌 Banana'],
            correctText: '🍇 Uva',
            why: 'A uva é roxa (purple) e a banana é amarela (yellow)!'
          }
        ]
      },
      {
        id: 'liz-ing-2',
        legacyId: 'liz-2',
        world: 'ingles',
        mode: 'english',
        order: 2,
        subtopic: 'Rotina & Pedidos',
        skillTag: 'Frases do Dia a Dia',
        title: 'Rotina Divertida & Pedir com Educação',
        emoji: '🧼',
        status: 'yellow',
        nextReviewAt: now + 2 * DAY_MS,
        miniLesson: {
          title: 'Palavras mágicas da rotina em inglês!',
          concept: 'Antes de comer falamos "Wash your hands!" (lave as mãos). Para pedir água falamos "Water, please!" (água, por favor). E para agradecer sorrindo: "Thank you!" (obrigada!).',
          example: 'Vamos fazer gestos de lavar as mãos e escovar os dentes enquanto ouvimos!',
          speak: 'Antes de comer lavamos as mãos, pedimos água dizendo water please, e agradecemos dizendo thank you!'
        },
        warmups: [
          {
            q: 'Quando a Liz está com sede, como pedir água em inglês?',
            a: 'Water, please!',
            englishPhrase: 'Water, please!',
            why: '"Water" é água e "please" é por favor!'
          }
        ],
        chunks: [
          { en: 'Wash your hands!', pt: 'Lave as mãos!' },
          { en: 'Brush your teeth!', pt: 'Escove os dentes!' },
          { en: 'Water, please!', pt: 'Água, por favor!' },
          { en: 'Thank you!', pt: 'Obrigada!' }
        ],
        enigma: {
          title: 'Ordem da Hora do Lanche',
          hypothesisPrompt: 'A gente lava as mãos ANTES ou DEPOIS de pegar a fruta para comer?',
          challenge: 'Toque nas figuras abaixo na ordem certa: do 1º até o 3º passo!',
          dadTip: 'Toque no botão 🔊 ao lado de cada passo para a Liz ouvir e decidir a ordem sozinha.'
        },
        interactive: {
          type: 'sequence',
          title: 'Toque na ordem certa (1º → 2º → 3º):',
          steps: [
            { id: 'lr1', order: 1, text: '🧼 Lavar as mãozinhas', speak: 'Lavar as mãozinhas' },
            { id: 'lr2', order: 2, text: '🍓 Comer a frutinha', speak: 'Comer a frutinha' },
            { id: 'lr3', order: 3, text: '🪥 Escovar os dentinhos', speak: 'Escovar os dentinhos' }
          ]
        },
        quiz: [
          {
            q: 'O que usamos para "Brush your teeth" (escovar os dentes)?',
            options: ['🪥 Escova de dentes', '👟 Sapato'],
            correctText: '🪥 Escova de dentes',
            why: 'Usamos a escova de dentes para deixar o sorriso limpinho!'
          }
        ]
      },

      /* ========== MUNDO 2: LEITURA & SONS (2 AULAS) ========== */
      {
        id: 'liz-lei-1',
        world: 'leitura',
        mode: 'school',
        order: 1,
        subtopic: 'Rimas & Sons',
        skillTag: 'Consciência Fonológica (Pré I)',
        title: 'Brincadeira das Rimas Divertidas',
        emoji: '🎵',
        status: 'yellow',
        nextReviewAt: now + 1 * DAY_MS,
        miniLesson: {
          title: 'Palavras que terminam com o mesmo som fazem RIMA!',
          concept: 'Ouça bem o finalzinho das palavras: GATO rima com PATO! MÃO rima com PÃO! BOLA rima com MOLA! Brincar de rimas prepara os ouvidos para ler super bem.',
          example: 'Fale bem alto: ga-to... pa-to! Os dois terminam em "ato"!',
          speak: 'Palavras que terminam com o mesmo som fazem rima! Gato rima com pato! Mão rima com pão!'
        },
        warmups: [
          {
            q: 'Qual palavra rima com GATO: PATO ou SOL?',
            a: 'PATO! Gato e pato terminam igual!',
            englishPhrase: '',
            why: 'Gato e pato terminam com o mesmo som "-ato"!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Caça-Rimas da Liz',
          hypothesisPrompt: 'Pense no som final de MÃO... combina com PÃO ou com BOLA?',
          challenge: 'Ouça as pistas e toque na figura que RIMA com a palavra mágica!',
          dadTip: 'Depois da atividade, invente rimas engraçadas com o nome da Liz (Liz rima com feliz, nariz!).'
        },
        interactive: {
          type: 'deduce',
          title: 'Ouça a palavra e toque na figura que RIMA com ela:',
          clues: [
            { label: '🔊 Ouvir a Palavra', speak: 'Qual palavra rima com GATO?', lang: 'pt-BR' },
            { label: '🔊 Dica do Som', speak: 'Termina com ato! Gato combina com...', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'rm-pato', label: '🦆 Pato', speak: 'Pato', correct: true },
            { id: 'rm-flor', label: '🌸 Flor', speak: 'Flor', correct: false },
            { id: 'rm-sol', label: '☀️ Sol', speak: 'Sol', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Qual palavra rima com MÃO?',
            options: ['🥖 Pão', '🐟 Peixe'],
            correctText: '🥖 Pão',
            why: 'Mão e pão terminam com o mesmo sonzinho "ão"!'
          }
        ]
      },
      {
        id: 'liz-lei-2',
        world: 'leitura',
        mode: 'school',
        order: 2,
        subtopic: 'Contar Histórias',
        skillTag: 'Narrativa (Começo, Meio e Fim)',
        title: 'Histórias em Ordem (Começo, Meio e Fim)',
        emoji: '📖',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Toda história tem começo, meio e fim!',
          concept: 'Quando contamos o que fizemos no dia, colocamos as coisas na ordem certinha: o que aconteceu primeiro, o que veio depois e como terminou!',
          example: 'Antes de dormir: 1º banho quentinho, 2º historinha, 3º dormir na caminha!',
          speak: 'Toda história tem começo, meio e fim! Vamos descobrir o que acontece primeiro e o que acontece por último!'
        },
        warmups: [
          {
            q: 'Para passear na chuva, a gente abre o guarda-chuva ANTES ou DEPOIS de sair de casa?',
            a: 'Na hora de sair para a chuva (depois de colocar a capa)!',
            englishPhrase: '',
            why: 'Seguir a ordem certa faz a história fazer sentido!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Montando a História da Hora de Dormir',
          hypothesisPrompt: 'O que a Liz faz primeiro à noite: toma banho quentinho ou dorme na caminha?',
          challenge: 'Toque nas figuras na ordem certa da história da noite!',
          dadTip: 'Peça para a Liz contar a história usando as próprias palavras depois de acertar a ordem.'
        },
        interactive: {
          type: 'sequence',
          title: 'Toque na ordem certa da história (1º → 2º → 3º):',
          steps: [
            { id: 'hd1', order: 1, text: '🛁 Tomar banho quentinho', speak: 'Tomar banho quentinho' },
            { id: 'hd2', order: 2, text: '📖 Ouvir uma historinha', speak: 'Ouvir uma historinha' },
            { id: 'hd3', order: 3, text: '😴 Dormir na caminha', speak: 'Dormir na caminha' }
          ]
        },
        quiz: [
          {
            q: 'O que acontece PRIMEIRO quando vai nascer um pintinho?',
            options: ['🥚 O ovinho fica no ninho', '🐔 A galinha já está grande'],
            correctText: '🥚 O ovinho fica no ninho',
            why: 'Primeiro vem o ovinho, depois o pintinho nasce e depois cresce!'
          }
        ]
      },

      /* ========== MUNDO 3: NÚMEROS & LÓGICA (2 AULAS) ========== */
      {
        id: 'liz-log-1',
        legacyId: 'liz-4',
        world: 'logica',
        mode: 'steam',
        order: 1,
        subtopic: 'Classificação & Lógica',
        skillTag: 'Pensamento Analítico Lúdico',
        title: 'Quem Não Pertence? (Lógica & Animais)',
        emoji: '🧩',
        status: 'yellow',
        nextReviewAt: now + 2 * DAY_MS,
        miniLesson: {
          title: 'Vamos agrupar o que combina!',
          concept: 'Nosso cérebro adora organizar coisas em grupos: frutas com frutas, brinquedos com brinquedos, animais que nadam juntos! Quando aparece algo diferente no meio, descobrimos o intruso!',
          example: 'Maçã, banana e bola → a bola não é de comer!',
          speak: 'Quando olhamos um grupo de coisas parecidas, podemos descobrir qual objeto é o diferente!'
        },
        warmups: [
          {
            q: 'Entre Maçã, Banana e Bola, qual deles NÃO é de comer?',
            a: 'A Bola!',
            englishPhrase: '',
            why: 'Maçã e banana são frutas; a bola é um brinquedo!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'O Intruso dos Brinquedos',
          hypothesisPrompt: 'Se juntarmos 2 carrinhos e 1 colher, qual objeto não combina com o grupo?',
          challenge: 'Ouça as pistas e toque na figura que NÃO combina com as frutas!',
          dadTip: 'Depois pegue 3 objetos na sala onde 1 seja diferente e deixe a Liz desafiar você também!'
        },
        interactive: {
          type: 'deduce',
          title: 'Toque no objeto que NÃO é uma fruta:',
          clues: [
            { label: '🔊 Ouvir a Pergunta', speak: 'Duas figuras são frutas gostosas de comer e uma é um brinquedo. Qual é o intruso?', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'int-1', label: '⚽ Bola', speak: 'Bola', correct: true },
            { id: 'int-2', label: '🍓 Morango', speak: 'Morango', correct: false },
            { id: 'int-3', label: '🍌 Banana', speak: 'Banana', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Qual desses animais vive nadando na água?',
            options: ['🐟 Peixinho', '🐶 Cachorrinho'],
            correctText: '🐟 Peixinho',
            why: 'O peixinho nada na água e o cachorrinho corre na terra!'
          }
        ]
      },
      {
        id: 'liz-log-2',
        world: 'logica',
        mode: 'school',
        order: 2,
        subtopic: 'Números & Formas',
        skillTag: 'Contagem Real & Geometria',
        title: 'Contando Estrelas & Formas Mágicas',
        emoji: '⭐',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Contar apontando com o dedinho + descobrir formas!',
          concept: 'Para contar certinho, apontamos 1 objeto para cada número (1, 2, 3, 4, 5!). E olhando em volta vemos formas mágicas: o CÍRCULO é redondinho como o sol, e o TRIÂNGULO tem 3 pontinhas como uma fatia de pizza!',
          example: 'Conte nos dedinhos de uma mão: 1, 2, 3, 4, 5 dedinhos!',
          speak: 'Para contar certinho, apontamos um de cada vez: um, dois, três, quatro, cinco! E o círculo é bem redondinho como o sol!'
        },
        warmups: [
          {
            q: 'Quantos dedinhos temos em UMA mãozinha?',
            a: '5 dedinhos!',
            englishPhrase: '',
            why: 'Contando um por um na mão: 1, 2, 3, 4, 5!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Detetive das Formas',
          hypothesisPrompt: 'A roda da bicicleta parece mais com um CÍRCULO redondinho ou com um TRIÂNGULO pontudo?',
          challenge: 'Ouça a pista e toque na forma mágica certa! Depois procure 1 círculo aqui na sala!',
          dadTip: 'Conte junto com a Liz 5 brinquedos ou almofadas encostando o dedinho em cada um.'
        },
        interactive: {
          type: 'deduce',
          title: 'Qual forma tem 3 pontinhas parecendo uma fatia de pizza?',
          clues: [
            { label: '🔊 Ouvir a Dica', speak: 'Eu tenho três lados e três pontinhas, igual uma fatia de pizza! Quem sou eu?', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'fm-tri', label: '🔺 Triângulo', speak: 'Triângulo', correct: true },
            { id: 'fm-cir', label: '🟡 Círculo', speak: 'Círculo', correct: false },
            { id: 'fm-qua', label: '🟦 Quadrado', speak: 'Quadrado', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Quantas maçãs tem aqui? 🍎🍎🍎🍎',
            options: ['4 maçãs', '2 maçãs'],
            correctText: '4 maçãs',
            why: 'Contando uma por uma: 1, 2, 3, 4 maçãs vermelhinhas!'
          }
        ]
      },

      /* ========== MUNDO 4: CIÊNCIAS & INVENÇÕES (2 AULAS) ========== */
      {
        id: 'liz-cie-1',
        world: 'ciencias',
        mode: 'steam',
        order: 1,
        subtopic: 'Natureza & Plantas',
        skillTag: 'Curiosidade Científica',
        title: 'Da Semente à Florzinha',
        emoji: '🌸',
        status: 'yellow',
        nextReviewAt: now + 2 * DAY_MS,
        miniLesson: {
          title: 'Do que uma plantinha precisa para crescer?',
          concept: 'As plantas são seres vivos! Para uma sementinha virar uma flor bem bonita, ela precisa de terra fofinha, aguinha e luz do sol.',
          example: 'Primeiro plantamos a semente, depois regamos com água, e com o sol a florzinha nasce!',
          speak: 'Para uma sementinha virar uma florzinha bonita, ela precisa de terra, aguinha e luz do sol!'
        },
        warmups: [
          {
            q: 'O que precisamos colocar na plantinha quando a terra está seca?',
            a: 'Água!',
            englishPhrase: '',
            why: 'A plantinha "bebe" a água pelas raízes para crescer forte!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Jardim da Liz',
          hypothesisPrompt: 'Se uma plantinha ficar escondida no escuro sem sol e sem água, ela vai crescer feliz?',
          challenge: 'Toque nas figuras na ordem certa de como nasce a florzinha!',
          dadTip: 'Se tiver uma planta em casa, deixe a Liz ajudar a regar com um copinho de água hoje.'
        },
        interactive: {
          type: 'sequence',
          title: 'Toque na ordem de como cresce a florzinha (1º → 2º → 3º):',
          steps: [
            { id: 'fl1', order: 1, text: '🌱 Plantar a sementinha', speak: 'Plantar a sementinha' },
            { id: 'fl2', order: 2, text: '🌧️ Regar com aguinha', speak: 'Regar com aguinha' },
            { id: 'fl3', order: 3, text: '🌸 A florzinha nasce!', speak: 'A florzinha nasce' }
          ]
        },
        quiz: [
          {
            q: 'O que ajuda a plantinha a crescer forte?',
            options: ['💧 Água e ☀️ Sol', '👟 Sapato e ⚽ Bola'],
            correctText: '💧 Água e ☀️ Sol',
            why: 'Água e luz do sol são o "alimento" das plantas!'
          }
        ]
      },
      {
        id: 'liz-cie-2',
        world: 'ciencias',
        mode: 'steam',
        order: 2,
        subtopic: 'Cores & Misturas',
        skillTag: 'Criatividade & Experiência',
        title: 'Mistura Mágica das Cores',
        emoji: '🌈',
        status: 'yellow',
        nextReviewAt: now + 4 * DAY_MS,
        miniLesson: {
          title: 'Cores novas nascem quando misturamos tintas!',
          concept: 'Amarelo, azul e vermelho são cores mágicas! Quando misturamos AMARELO com AZUL nasce o VERDE! E quando misturamos VERMELHO com AMARELO nasce o LARANJA!',
          example: 'Azul + Amarelo = Verde igual ao sapinho!',
          speak: 'Quando misturamos tinta azul com tinta amarela, acontece uma mágica e nasce a cor verde!'
        },
        warmups: [
          {
            q: 'Que cor bonita aparece quando misturamos tinta AZUL com tinta AMARELA?',
            a: 'VERDE!',
            englishPhrase: '',
            why: 'Azul + Amarelo sempre forma a cor Verde!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Laboratório de Cores da Liz',
          hypothesisPrompt: 'Se misturarmos tinta vermelha com tinta branca, você acha que fica mais claro (rosa) ou mais escuro?',
          challenge: 'Ouça a pista mágica e toque na cor que nasce da mistura!',
          dadTip: 'Se tiver tinta guache ou giz de cera, façam a mistura no papel para ela ver acontecendo de verdade!'
        },
        interactive: {
          type: 'deduce',
          title: 'Qual cor nasce quando misturamos Azul + Amarelo?',
          clues: [
            { label: '🔊 Ouvir a Mágica', speak: 'Misturando azul com amarelo, nasce a cor das folhas e do sapinho!', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'cor-v', label: '🐸 Verde (Green)', speak: 'Verde', correct: true },
            { id: 'cor-p', label: '🍇 Roxo (Purple)', speak: 'Roxo', correct: false },
            { id: 'cor-r', label: '🦩 Rosa (Pink)', speak: 'Rosa', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Misturando vermelho com amarelo, nasce a cor da laranja. Qual cor é?',
            options: ['🧡 Laranja', '💙 Azul'],
            correctText: '🧡 Laranja',
            why: 'Vermelho + Amarelo = Laranja!'
          }
        ]
      },

      /* ========== MUNDO 5: MUNDO DIGITAL & EMOÇÕES — WEF 2030 (2 AULAS) ========== */
      {
        id: 'liz-fut-1',
        world: 'futuro',
        mode: 'steam',
        order: 1,
        subtopic: 'Caminho do Robozinho',
        skillTag: 'WEF 2030: Pensamento Computacional',
        title: 'O Caminho do Robozinho Bibi',
        emoji: '🤖',
        status: 'yellow',
        nextReviewAt: now + 1 * DAY_MS,
        miniLesson: {
          title: 'Robozinhos precisam de comandos passo a passo!',
          concept: 'O robozinho Bibi não sabe adivinhar sozinho — nós somos os chefes que damos as instruções na ordem certinha: 1º passo, 2º passo, 3º passo! Isso se chama programar!',
          example: 'Para sair na chuva: 1º ver a chuva, 2º vestir a capa, 3º abrir o guarda-chuva!',
          speak: 'O robozinho Bibi precisa das suas instruções na ordem certinha: primeiro passo, segundo passo e terceiro passo!'
        },
        warmups: [
          {
            q: 'Antes de calçar o tênis, o que o robozinho precisa colocar no pé primeiro?',
            a: 'A meia!',
            englishPhrase: '',
            why: 'A ordem importa! Primeiro a meia, depois o tênis.'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Comandando o Robozinho na Chuva',
          hypothesisPrompt: 'O que acontece se o robozinho abrir o guarda-chuva dentro do guarda-roupa antes de vestir a capa?',
          challenge: 'Dê os 3 comandos na ordem certa para o robozinho passear na chuva!',
          dadTip: 'Brinque de "Robô do Papai": peça para a Liz te guiar pela sala dizendo "anda para frente, vira, para!".'
        },
        interactive: {
          type: 'sequence',
          title: 'Dê os comandos para o Robozinho passear na chuva (1º → 2º → 3º):',
          steps: [
            { id: 'rb1', order: 1, text: '🌧️ Olhar a chuva na janela', speak: 'Olhar a chuva na janela' },
            { id: 'rb2', order: 2, text: '🧥 Vestir a capa e a galocha', speak: 'Vestir a capa e a galocha' },
            { id: 'rb3', order: 3, text: '☂️ Abrir o guarda-chuva!', speak: 'Abrir o guarda-chuva' }
          ]
        },
        quiz: [
          {
            q: 'Quem dá os comandos para um robô saber o que fazer?',
            options: ['👧 As pessoas (como você!)', '🌧️ As nuvens'],
            correctText: '👧 As pessoas (como você!)',
            why: 'Robôs e computadores seguem as instruções criadas pelas pessoas!'
          }
        ]
      },
      {
        id: 'liz-fut-2',
        world: 'futuro',
        mode: 'steam',
        order: 2,
        subtopic: 'Emoções & Empatia',
        skillTag: 'WEF 2030: Empatia & Resiliência',
        title: 'Termômetro das Emoções & Ajudar o Amigo',
        emoji: '💛',
        status: 'yellow',
        nextReviewAt: now + 3 * DAY_MS,
        miniLesson: {
          title: 'Todas as emoções têm nome — e podemos nos acalmar!',
          concept: 'Às vezes ficamos felizes, às vezes tristes ou bravos quando um brinquedo cai. Tudo bem sentir! Quando ficamos bravos, fazemos a respiração da florzinha (cheira a flor... assopra a velinha!) e pedimos um abraço.',
          example: 'E quando um amigo está triste, um abraço e "posso ajudar?" fazem mágica!',
          speak: 'Quando ficamos bravos ou tristes, podemos cheirar a florzinha, assoprar a velinha bem devagar e pedir um abraço!'
        },
        warmups: [
          {
            q: 'Quando a torre de blocos cai e dá vontade de chorar, o que ajuda o coração a ficar calmo?',
            a: 'Respirar fundo (cheirar a flor e soprar a velinha) e tentar montar de novo!',
            englishPhrase: '',
            why: 'Respirar fundo acalma o corpo e dá coragem para tentar de novo!'
          }
        ],
        chunks: [],
        enigma: {
          title: 'Amiga do Coração',
          hypothesisPrompt: 'Se um coleguinha deixar o brinquedo cair e ficar triste, o que você faria para ajudar?',
          challenge: 'Ouça a historinha e toque na atitude que faz o amigo sorrir de novo!',
          dadTip: 'Pratique agora mesmo com a Liz: "cheira a florzinha... assopra a velinha!" 2 vezes.'
        },
        interactive: {
          type: 'deduce',
          title: 'O amiguinho caiu e ficou triste. O que ajuda ele a se sentir melhor?',
          clues: [
            { label: '🔊 Ouvir a Situação', speak: 'Um amiguinho deixou a torre cair e ficou muito triste. Qual atitude mostra carinho e empatia?', lang: 'pt-BR' }
          ],
          candidates: [
            { id: 'emp-1', label: '🤝 Dar um abraço e ajudar a montar de novo', speak: 'Dar um abraço e ajudar a montar de novo', correct: true },
            { id: 'emp-2', label: '😤 Sair correndo e rir dele', speak: 'Sair correndo e rir dele', correct: false },
            { id: 'emp-3', label: '🧱 Jogar os outros blocos no chão', speak: 'Jogar os outros blocos no chão', correct: false }
          ]
        },
        quiz: [
          {
            q: 'Qual carinha mostra que estamos felizes ("I\'m happy!")?',
            options: ['😄 Feliz e sorridente', '😴 Com sono'],
            correctText: '😄 Feliz e sorridente',
            why: 'Saber reconhecer nossas emoções e as dos amigos é um superpoder!'
          }
        ]
      }
    ]
  };
}

/* ================= BANCOS DE JOGOS MULTIDISCIPLINARES ================= */
const MEMORY_MULTI_BANKS = {
  school: [
    { pairId: 'ms-1', a: { emoji: '🧮', label: '15 - 7' }, b: { emoji: '✅', label: '8' } },
    { pairId: 'ms-2', a: { emoji: '🧮', label: '3 × 4' }, b: { emoji: '✅', label: '12' } },
    { pairId: 'ms-3', a: { emoji: '💵', label: 'R$ 20 - R$ 13' }, b: { emoji: '🪙', label: 'R$ 7' } },
    { pairId: 'ms-4', a: { emoji: '🍕', label: 'Metade de 8' }, b: { emoji: '✅', label: '4' } },
    { pairId: 'ms-5', a: { emoji: '👏', label: 'BO-NE-CA' }, b: { emoji: '3️⃣', label: '3 sílabas' } },
    { pairId: 'ms-6', a: { emoji: '👏', label: 'A-BA-CA-XI' }, b: { emoji: '4️⃣', label: '4 sílabas' } },
    { pairId: 'ms-7', a: { emoji: '❓', label: 'Pergunta' }, b: { emoji: '✍️', label: 'Interrogação (?)' } },
    { pairId: 'ms-8', a: { emoji: '🐝', label: 'Abelha' }, b: { emoji: '🔍', label: 'Dígrafo LH' } }
  ],
  cienciasFuturo: [
    { pairId: 'cf-1', a: { emoji: '🔺', label: 'Forma mais forte' }, b: { emoji: '🌉', label: 'Triângulo' } },
    { pairId: 'cf-2', a: { emoji: '☀️', label: 'Sol esquenta água' }, b: { emoji: '☁️', label: 'Evaporação' } },
    { pairId: 'cf-3', a: { emoji: '🚢', label: 'Navio flutua' }, b: { emoji: '💨', label: 'Ar no casco' } },
    { pairId: 'cf-4', a: { emoji: '🤖', label: 'Ordem de passos' }, b: { emoji: '📋', label: 'Algoritmo' } },
    { pairId: 'cf-5', a: { emoji: '🧠', label: 'Como a IA aprende' }, b: { emoji: '📊', label: 'Dados e Padrões' } },
    { pairId: 'cf-6', a: { emoji: '🛡️', label: 'Escudo Digital' }, b: { emoji: '🔒', label: 'Não passar senhas' } },
    { pairId: 'cf-7', a: { emoji: '💛', label: 'Errar e tentar de novo' }, b: { emoji: '🚀', label: 'Resiliência' } },
    { pairId: 'cf-8', a: { emoji: '🤝', label: 'Ouvir e ajudar o amigo' }, b: { emoji: '🌟', label: 'Empatia' } }
  ]
};
