/* ==========================================================================
   THINK & PLAY v10.0 — EXPANSÃO PEDAGÓGICA COMPLETA:
   1. TRILHA ESPECIAL "PROVA DE SÁBADO" (inFlux Fluxie & Friends — Unit 3 & Unit 4)
   2. 7º MUNDO DEDICADO: 💛 EMOÇÕES & MENTE SAUDÁVEL (Níveis 1–4)
   3. MOTOR DE 12 MESES (48 MISSÕES POR MUNDO × 7 MUNDOS = 336 MISSÕES NO ANO!)
   4. NOVOS JOGOS INSPIRADOS NO LIVRO INFLUX: UNSCRAMBLE, WORD SEARCH & DIALOG/PERTO-LONGE
   ========================================================================== */

/* ================= 1. TRILHA ESPECIAL DA PROVA DE SÁBADO (inFlux U3 + U4) ================= */
const EXAM_TRACK_V10 = [
  {
    id: 'exam-u3-1',
    world: 'exam',
    level: 2,
    order: 1,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 3 • Lições 15–16 (pp. 58–65)',
    skillTag: 'Prova Sábado • Etapa 1/8',
    title: 'Frutas, Verduras & "Do you like...?"',
    emoji: '🍓',
    sceneEmoji: '🍎🍌🍍🍊🍇🍉🍓🥭 • 🍅🥦🥔🥒🥬🥗🍆🥕',
    concept: {
      title: '16 Frutas e Verduras + Do you like...? / What\'s your favorite...?',
      text: 'Na Unidade 3 aprendemos 8 frutas (apple, banana, pineapple, orange, grapes, watermelon, strawberry, mango) e 8 verduras (tomato, broccoli, potato, cucumber, cabbage, lettuce, eggplant, carrot). Para perguntar gostos: "Do you like apples?" → "Yes, I do. Yummy!" ou "No, I don\'t. Yuck!"',
      speak: 'Na etapa um da prova vamos dominar as dezesseis frutas e verduras da unidade três e as respostas Yes, I do e No, I don\'t!'
    },
    chunks: [
      { target: 'Do you like apples? Yes, I do. Yummy!', lang: 'en-US', pt: 'Você gosta de maçãs? Sim, eu gosto. Que delícia!' },
      { target: "Do you like broccoli? No, I don't. Yuck!", lang: 'en-US', pt: 'Você gosta de brócolis? Não, eu não gosto. Eca!' },
      { target: "What's your favorite fruit? I like grapes. How about you?", lang: 'en-US', pt: 'Qual é sua fruta favorita? Eu gosto de uvas. E você?' },
      { target: 'I like mangoes and strawberries too.', lang: 'en-US', pt: 'Eu gosto de mangas e morangos também.' },
      { target: "What's your favorite veggie? I like carrots and lettuce.", lang: 'en-US', pt: 'Qual é sua verdura favorita? Eu gosto de cenouras e alface.' },
      { target: 'Pineapple, watermelon, cucumber, cabbage, eggplant, potato.', lang: 'en-US', pt: 'Abacaxi, melancia, pepino, repolho, berinjela, batata.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'Ouça o diálogo da Lição 15 (p. 58) e descubra se Suzie gosta de brócolis! 👍 ou 👎?',
      clues: [
        { label: '🇺🇸 Ouvir Diálogo', speak: "Do you like broccoli? No, I don't. Yuck!", lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'No, I don\'t. Yuck significa que ela não gosta!', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex1-a', emoji: '👎🥦', label: "No, I don't. Yuck!", speak: "No, I don't. Yuck!", lang: 'en-US', pt: 'Não gosto! Eca!', correct: true },
        { id: 'ex1-b', emoji: '👍🥦', label: 'Yes, I do. Yummy!', speak: 'Yes, I do. Yummy!', lang: 'en-US', pt: 'Sim, eu gosto! Delícia!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex1-q1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🥒</span></div>', q: 'Qual é o nome em inglês desta verdura da Lição 15?', qLang: 'pt-BR', options: [{ text: 'Cucumber', speak: 'Cucumber', lang: 'en-US', pt: 'Pepino' }, { text: 'Cabbage', speak: 'Cabbage', lang: 'en-US', pt: 'Repolho' }, { text: 'Eggplant', speak: 'Eggplant', lang: 'en-US', pt: 'Berinjela' }], correctText: 'Cucumber', why: 'Cucumber = pepino! (Cabbage = repolho, Eggplant = berinjela.)', enAudio: 'Cucumber', ptMeaning: 'Pepino' },
      { qId: 'ex1-q2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍆</span></div>', q: 'Como se escreve e fala BERINJELA em inglês (Lição 16)?', qLang: 'pt-BR', options: [{ text: 'Eggplant', speak: 'Eggplant', lang: 'en-US', pt: 'Berinjela' }, { text: 'Pineapple', speak: 'Pineapple', lang: 'en-US', pt: 'Abacaxi' }, { text: 'Lettuce', speak: 'Lettuce', lang: 'en-US', pt: 'Alface' }], correctText: 'Eggplant', why: 'Eggplant = berinjela! Lembre: an eggplant (começa com vogal E).', enAudio: 'An eggplant', ptMeaning: 'Uma berinjela' },
      { qId: 'ex1-q3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍓 👍</span></div>', q: 'Pergunta da prova: "Do you like strawberries?" Como responder SIM corretamente?', qLang: 'pt-BR', options: [{ text: 'Yes, I do.', speak: 'Yes, I do.', lang: 'en-US', pt: 'Sim, eu gosto.' }, { text: 'Yes, it is.', speak: 'Yes, it is.', lang: 'en-US', pt: 'Sim, é.' }, { text: 'Yes, they are.', speak: 'Yes, they are.', lang: 'en-US', pt: 'Sim, eles são.' }], correctText: 'Yes, I do.', why: 'Pergunta com "Do you...?" SEMPRE responde "Yes, I do." ou "No, I don\'t."!', enAudio: 'Do you like strawberries? Yes, I do.', ptMeaning: 'Você gosta de morangos? Sim, eu gosto.' },
      { qId: 'ex1-q4', sceneHTML: '<div class="visual-scene"><span class="scene-item">🥬 🥗</span></div>', q: 'Na Lição 16 temos REPOLHO e ALFACE. Qual par está certo?', qLang: 'pt-BR', options: [{ text: 'Cabbage (repolho) e Lettuce (alface)', speak: 'Cabbage and lettuce', lang: 'en-US' }, { text: 'Carrot (repolho) e Potato (alface)', speak: 'Carrot and potato', lang: 'en-US' }, { text: 'Mango (repolho) e Grapes (alface)', speak: 'Mango and grapes', lang: 'en-US' }], correctText: 'Cabbage (repolho) e Lettuce (alface)', why: 'Cabbage = repolho e Lettuce = alface!', enAudio: 'Cabbage and lettuce', ptMeaning: 'Repolho e alface' }
    ]
  },

  {
    id: 'exam-u3-2',
    world: 'exam',
    level: 2,
    order: 2,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 3 • Lição 17 (pp. 66–69) • FOCO TOTAL!',
    skillTag: 'Prova Sábado • Etapa 2/8',
    title: 'Perto ou Longe? This is / That\'s / These are / Those are',
    emoji: '👉',
    sceneEmoji: '👆 1 Perto = THIS IS • 👆 2+ Perto = THESE ARE • 👉 1 Longe = THAT\'S • 👉 2+ Longe = THOSE ARE',
    concept: {
      title: 'A Regra de Ouro da Lição 17 (Nunca mais esquecer o ARE!)',
      text: '1 coisa: PERTO = "This is a/an..." | LONGE = "That\'s a/an..." (nunca "That\'s is"!).\n2 ou mais coisas (PLURAL): PERTO = "These ARE..." | LONGE = "Those ARE..." — no plural, SEMPRE vem ARE junto! Nunca "Those is" e nunca sozinho sem ARE!',
      speak: 'Atenção super especial para a prova! Para uma coisa usamos This is perto e That\'s longe. Para várias coisas sempre usamos ARE junto: These are perto e Those are longe!'
    },
    chunks: [
      { target: 'This is an eggplant.', lang: 'en-US', pt: 'Isto é uma berinjela. (1 PERTO)' },
      { target: "That's a watermelon.", lang: 'en-US', pt: 'Aquilo é uma melancia. (1 LONGE — sem "is" repetido!)' },
      { target: 'These are grapes.', lang: 'en-US', pt: 'Estas são uvas. (VÁRIAS PERTO — com ARE!)' },
      { target: 'Those are strawberries.', lang: 'en-US', pt: 'Aquelas são morangos. (VÁRIAS LONGE — com ARE!)' },
      { target: "Is that a pineapple? No, it isn't.", lang: 'en-US', pt: 'Aquilo é um abacaxi? Não, não é.' },
      { target: 'Are those carrots? Yes, they are.', lang: 'en-US', pt: 'Aquelas são cenouras? Sim, são.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'EXERCÍCIO DA p. 68! Mãozinha PERTO de várias UVAS (🍇🍇). Qual frase está 100% CORRETA?',
      clues: [
        { label: '🇺🇸 Ouvir Correta', speak: 'These are grapes.', lang: 'en-US' },
        { label: '🇧🇷 Lembrete', speak: 'Várias uvas perto: plural usa These are!', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex2-a', emoji: '👆🍇🍇', label: 'These are grapes.', speak: 'These are grapes.', lang: 'en-US', pt: 'Estas são uvas. (CORRETO!)', correct: true },
        { id: 'ex2-b', emoji: '❌', label: 'This is grapes.', speak: 'This is grapes.', lang: 'en-US', pt: 'Errado! Grapes é plural!', correct: false },
        { id: 'ex2-c', emoji: '❌', label: 'Those is grapes.', speak: 'Those is grapes.', lang: 'en-US', pt: 'Errado! Plural nunca usa "is"!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex2-q1', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">🍓🍓🍓</span><div class="scene-caption">Vários morangos lá LONGE (p. 68!)</div></div>', q: 'Complete corretamente: "________ strawberries." (vários morangos LONGE)', qLang: 'pt-BR', options: [{ text: 'Those are', speak: 'Those are strawberries.', lang: 'en-US', pt: 'Aquelas são (várias longe)' }, { text: 'Those is', speak: 'Those is', lang: 'en-US', pt: 'Errado!' }, { text: 'These are', speak: 'These are strawberries.', lang: 'en-US', pt: 'Estas são (perto)' }], correctText: 'Those are', why: 'Vários LONGE = "Those are"! Nunca "Those is" e nunca esqueça o "are"!', enAudio: 'Those are strawberries.', ptMeaning: 'Aqueles são morangos.' },
      { qId: 'ex2-q2', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">🍉</span><div class="scene-caption">1 melancia lá LONGE (p. 68!)</div></div>', q: 'Complete corretamente: "________ a watermelon." (1 melancia LONGE)', qLang: 'pt-BR', options: [{ text: "That's", speak: "That's a watermelon.", lang: 'en-US', pt: 'Aquilo é (That + is)' }, { text: "That's is", speak: 'That is is', lang: 'en-US', pt: 'Repetiu o "is"!' }, { text: 'This is', speak: 'This is a watermelon.', lang: 'en-US', pt: 'Isto é (perto)' }], correctText: "That's", why: '"That\'s" já é "That is" juntinho! Nunca escrevemos "That\'s is"!', enAudio: "That's a watermelon.", ptMeaning: 'Aquilo é uma melancia.' },
      { qId: 'ex2-q3', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">🥕🥕🥕</span><div class="scene-caption">Várias cenouras PERTO (p. 68!)</div></div>', q: 'Complete corretamente: "________ carrots." (várias cenouras PERTO)', qLang: 'pt-BR', options: [{ text: 'These are', speak: 'These are carrots.', lang: 'en-US', pt: 'Estas são (várias perto)' }, { text: 'Those are', speak: 'Those are carrots.', lang: 'en-US', pt: 'Aquelas são (longe)' }, { text: 'This is', speak: 'This is', lang: 'en-US', pt: 'Só para 1!' }], correctText: 'These are', why: 'Atenção à escrita: T-H-E-S-E A-R-E (These are) = várias PERTO!', enAudio: 'These are carrots.', ptMeaning: 'Estas são cenouras.' },
      { qId: 'ex2-q4', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">🥔</span><div class="scene-caption">Pergunta: "Is that a carrot?" (Mas é uma batata!)</div></div>', q: 'Olhe a foto (é uma BATATA 🥔): "Is that a carrot?"', qLang: 'pt-BR', options: [{ text: "No, it isn't.", speak: "No, it isn't.", lang: 'en-US', pt: 'Não, não é.' }, { text: 'Yes, it is.', speak: 'Yes, it is.', lang: 'en-US', pt: 'Sim, é.' }, { text: "No, they aren't.", speak: "No, they aren't.", lang: 'en-US', pt: 'Só para plural!' }], correctText: "No, it isn't.", why: 'É só 1 objeto (Is that...?), então respondemos "No, it isn\'t."!', enAudio: "Is that a carrot? No, it isn't.", ptMeaning: 'Aquilo é uma cenoura? Não, não é.' }
    ]
  },

  {
    id: 'exam-u3-3',
    world: 'exam',
    level: 2,
    order: 3,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 3 • Lições 18–19 (pp. 70–76) • FOCO TOTAL!',
    skillTag: 'Prova Sábado • Etapa 3/8',
    title: 'Responder com "It\'s a/an..." e "They\'re..." + Plurais!',
    emoji: '💬',
    sceneEmoji: '❓ What\'s this/that? → It\'s a/an... • ❓ What are these/those? → They\'re...',
    concept: {
      title: 'Como Responder Perguntas com WHAT na Prova (pp. 72 e 74)!',
      text: '• Quando a pergunta é para 1 coisa ("What\'s this?" ou "What\'s that?"), respondemos: "It\'s a..." (ou "It\'s an..." antes de vogal: an apple, an orange, an eggplant).\n• Quando a pergunta é para 2+ coisas ("What are these?" ou "What are those?"), respondemos: "They\'re..." (Ex.: "They\'re grapes.", "They\'re strawberries.", "They\'re potatoes.").',
      speak: 'Guarde esse segredo de campeã! What is this ou What is that responde com It\'s a ou It\'s an. What are these ou What are those responde com They\'re!'
    },
    chunks: [
      { target: "What's this? It's an orange.", lang: 'en-US', pt: 'O que é isto? É uma laranja.' },
      { target: "What's that? It's a cabbage.", lang: 'en-US', pt: 'O que é aquilo? É um repolho.' },
      { target: "What are these? They're potatoes.", lang: 'en-US', pt: 'O que são estes? São batatas.' },
      { target: "What are those? They're grapes.", lang: 'en-US', pt: 'O que são aqueles? São uvas.' },
      { target: "They're strawberries. They're mangoes. They're tomatoes.", lang: 'en-US', pt: 'São morangos. São mangas. São tomates.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'EXERCÍCIO DA p. 72! Alguém aponta longe para uvas (🍇) e pergunta: "What are those?" Qual é a resposta perfeita do livro?',
      clues: [
        { label: '🇺🇸 Ouvir Resposta', speak: "They're grapes.", lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'Para plural respondemos They\'re mais a fruta no plural: grapes com E antes do S!', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex3-a', emoji: '🍇✅', label: "They're grapes.", speak: "They're grapes.", lang: 'en-US', pt: 'São uvas. (CORRETO!)', correct: true },
        { id: 'ex3-b', emoji: '❌', label: "It's a grape.", speak: "It's a grape.", lang: 'en-US', pt: 'Só para 1!', correct: false },
        { id: 'ex3-c', emoji: '❌', label: 'Tho are graps.', speak: 'Those grapes', lang: 'en-US', pt: 'Faltou escrever They\'re e grapes!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex3-q1', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">🥭</span><div class="scene-caption">p. 74: "What\'s this?"</div></div>', q: 'Como responder "What\'s this?" segurando 1 manga (🥭)?', qLang: 'pt-BR', options: [{ text: "It's a mango.", speak: "It's a mango.", lang: 'en-US', pt: 'É uma manga.' }, { text: "They're mangoes.", speak: "They're mangoes.", lang: 'en-US', pt: 'São mangas.' }, { text: "It's an mango.", speak: 'It is mango', lang: 'en-US', pt: 'Usa "a" antes de M!' }], correctText: "It's a mango.", why: '1 manga = "It\'s a mango."!', enAudio: "What's this? It's a mango.", ptMeaning: 'O que é isto? É uma manga.' },
      { qId: 'ex3-q2', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">🍆🍆</span><div class="scene-caption">p. 74: "What are these?"</div></div>', q: 'Como responder "What are these?" vendo berinjelas (🍆🍆)?', qLang: 'pt-BR', options: [{ text: "They're eggplants.", speak: "They're eggplants.", lang: 'en-US', pt: 'São berinjelas.' }, { text: "It's an eggplant.", speak: "It's an eggplant.", lang: 'en-US', pt: 'É uma berinjela.' }, { text: 'These eggplant.', speak: 'Eggplant', lang: 'en-US', pt: 'Faltou are e plural!' }], correctText: "They're eggplants.", why: 'Pergunta com "What are these/those?" → responda "They\'re + plural"!', enAudio: "What are these? They're eggplants.", ptMeaning: 'O que são estes? São berinjelas.' },
      { qId: 'ex3-q3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍓🍓🍓</span></div>', q: 'Atenção à escrita (p. 65)! Qual plural de MORANGOS está escrito certinho?', qLang: 'pt-BR', options: [{ text: 'STRAWBERRIES', speak: 'Strawberries', lang: 'en-US', pt: 'Morangos' }, { text: 'SRAWBERRV', speak: 'Strawberry', lang: 'en-US' }, { text: 'STRAWBERRYS', speak: 'Strawberries', lang: 'en-US' }], correctText: 'STRAWBERRIES', why: 'ST-RAW-BER-RIES! O Y vira IES no plural: STRAWBERRIES!', enAudio: 'Strawberries', ptMeaning: 'Morangos' },
      { qId: 'ex3-q4', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍎 🍊 🍆</span></div>', q: 'Qual destas frutas/verduras usa "AN" (em vez de "A") porque começa com vogal?', qLang: 'pt-BR', options: [{ text: 'It\'s an apple / an orange / an eggplant.', speak: "It's an apple, an orange, an eggplant.", lang: 'en-US' }, { text: 'It\'s an banana / an carrot.', speak: 'Banana and carrot', lang: 'en-US' }, { text: 'It\'s an potato / an tomato.', speak: 'Potato and tomato', lang: 'en-US' }], correctText: 'It\'s an apple / an orange / an eggplant.', why: 'Apple (A), Orange (O) e Eggplant (E) começam com vogal → usamos AN!', enAudio: "It's an apple.", ptMeaning: 'É uma maçã.' }
    ]
  },

  {
    id: 'exam-u3-4',
    world: 'exam',
    level: 2,
    order: 4,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 3 • Lições 20–21 (pp. 77–83)',
    skillTag: 'Prova Sábado • Etapa 4/8',
    title: '🏔️ Montanha das Frutas & Revisão Unit 3',
    emoji: '🏔️',
    sceneEmoji: '🏔️ START 1 → 10 FINISH • The Fruits & Veggies Mountain!',
    concept: {
      title: 'Subindo a Montanha da Unidade 3 (pp. 80–83)!',
      text: 'Vamos revisar tudo da Unidade 3 igual ao tabuleiro "The Fruits and Veggies Mountain" e às questões em branco da p. 82: "What fruits do you like?", "What veggies do you like?", "Are these mangoes? Yes, they are." e "Is this a cucumber? Yes, it is."!',
      speak: 'Hora de subir a montanha das frutas e verduras e fechar a unidade três com nota dez!'
    },
    chunks: [
      { target: 'What fruits do you like? I like strawberries.', lang: 'en-US', pt: 'De quais frutas você gosta? Eu gosto de morangos.' },
      { target: 'What veggies do you like? I like lettuce.', lang: 'en-US', pt: 'De quais verduras você gosta? Eu gosto de alface.' },
      { target: 'Are these mangoes? Yes, they are.', lang: 'en-US', pt: 'Estas são mangas? Sim, são.' },
      { target: 'Is this a cucumber? Yes, it is.', lang: 'en-US', pt: 'Isto é um pepino? Sim, é.' },
      { target: 'Are those tomatoes? Yes, they are.', lang: 'en-US', pt: 'Aqueles são tomates? Sim, são.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'TAREFA DA p. 82! Olhe as mangas bem PERTO (👆🥭🥭). "Are these mangoes?" Qual resposta escrever?',
      clues: [
        { label: '🇺🇸 Ouvir Pergunta', speak: 'Are these mangoes? Yes, they are.', lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'Perguntou com Are these no plural, então respondemos Yes, they are!', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex4-a', emoji: '✅🥭🥭', label: 'Yes, they are.', speak: 'Yes, they are.', lang: 'en-US', pt: 'Sim, eles são.', correct: true },
        { id: 'ex4-b', emoji: '❌', label: 'Yes, it is.', speak: 'Yes, it is.', lang: 'en-US', pt: 'Só para 1!', correct: false },
        { id: 'ex4-c', emoji: '❌', label: 'Yes, I do.', speak: 'Yes, I do.', lang: 'en-US', pt: 'Só para "Do you..."!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex4-q1', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">🥒</span><div class="scene-caption">p. 82: "Is this a cucumber?"</div></div>', q: 'Responda (p. 82): "Is this a cucumber?"', qLang: 'pt-BR', options: [{ text: 'Yes, it is.', speak: 'Yes, it is.', lang: 'en-US', pt: 'Sim, é.' }, { text: 'Yes, they are.', speak: 'Yes, they are.', lang: 'en-US', pt: 'Sim, são.' }, { text: "No, it isn't.", speak: "No, it isn't.", lang: 'en-US', pt: 'Não, não é.' }], correctText: 'Yes, it is.', why: 'É 1 pepino (cucumber) → "Yes, it is."!', enAudio: 'Is this a cucumber? Yes, it is.', ptMeaning: 'Isto é um pepino? Sim, é.' },
      { qId: 'ex4-q2', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">🍅🍅🍅</span><div class="scene-caption">p. 82: "Are those tomatoes?"</div></div>', q: 'Responda (p. 82): "Are those tomatoes?"', qLang: 'pt-BR', options: [{ text: 'Yes, they are.', speak: 'Yes, they are.', lang: 'en-US', pt: 'Sim, são.' }, { text: 'Yes, it is.', speak: 'Yes, it is.', lang: 'en-US', pt: 'Sim, é.' }, { text: "No, they aren't.", speak: "No, they aren't.", lang: 'en-US', pt: 'Não, não são.' }], correctText: 'Yes, they are.', why: 'São vários tomates → "Yes, they are."!', enAudio: 'Are those tomatoes? Yes, they are.', ptMeaning: 'Aqueles são tomates? Sim, são.' },
      { qId: 'ex4-q3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍇 🍌 🍓</span></div>', q: 'Qual pergunta serve para perguntar "De quais frutas você gosta?"', qLang: 'pt-BR', options: [{ text: 'What fruits do you like?', speak: 'What fruits do you like?', lang: 'en-US', pt: 'De quais frutas você gosta?' }, { text: 'What is that fruit?', speak: 'What is that fruit?', lang: 'en-US', pt: 'O que é aquela fruta?' }, { text: 'How old are you?', speak: 'How old are you?', lang: 'en-US', pt: 'Quantos anos você tem?' }], correctText: 'What fruits do you like?', why: '"What fruits do you like?" → "I like..."!', enAudio: 'What fruits do you like? I like strawberries.', ptMeaning: 'De quais frutas você gosta? Eu gosto de morangos.' }
    ]
  },

  {
    id: 'exam-u4-1',
    world: 'exam',
    level: 2,
    order: 5,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 4 • Lições 22–23 (pp. 84–91)',
    skillTag: 'Prova Sábado • Etapa 5/8',
    title: '🎂 Aniversário & Os 10 Brinquedos da Unidade 4',
    emoji: '🎁',
    sceneEmoji: '🎂 Happy Birthday! • 🚲🧸⚽🪁🧩🚗🎎🦊🛹🪢',
    concept: {
      title: 'Festa de Aniversário + 10 Brinquedos (sempre com "a")!',
      text: 'Lição 22: "Happy birthday!" / "Thank you!" / "How old are you?" → "I\'m seven." / "I\'m eight." / "I have a present for you!"\nLição 23 (10 brinquedos): a bike, a stuffed animal, a ball, a kite, a puzzle, a car, a doll, a puppet, a skateboard, a jump rope. Pergunta: "What is it?" → "Wow! It\'s a stuffed animal!"',
      speak: 'Agora começa a unidade quatro! Festa de aniversário, idade com How old are you, e todos os dez brinquedos do livro!'
    },
    chunks: [
      { target: "Happy birthday! How old are you? I'm seven.", lang: 'en-US', pt: 'Feliz aniversário! Quantos anos você tem? Eu tenho sete.' },
      { target: 'I have a present for you! Wow, thank you!', lang: 'en-US', pt: 'Eu tenho um presente para você! Uau, obrigado!' },
      { target: "What is it? It's a stuffed animal!", lang: 'en-US', pt: 'O que é? É um bichinho de pelúcia!' },
      { target: 'A bike, a ball, a kite, a puzzle, a car.', lang: 'en-US', pt: 'Uma bicicleta, bola, pipa, quebra-cabeça, carrinho.' },
      { target: 'A doll, a puppet, a skateboard, a jump rope.', lang: 'en-US', pt: 'Uma boneca, fantoche, skate, corda de pular.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'Ouça o diálogo do presente (p. 88) e descubra qual brinquedo está dentro da caixa!',
      clues: [
        { label: '🇺🇸 Ouvir Diálogo', speak: "I have a present for you! What is it? Wow! It's a skateboard!", lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'Qual brinquedo ela falou no final?', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex5-a', emoji: '🛹', label: 'A skateboard', speak: 'A skateboard', lang: 'en-US', pt: 'Um skate', correct: true },
        { id: 'ex5-b', emoji: '🪁', label: 'A kite', speak: 'A kite', lang: 'en-US', pt: 'Uma pipa', correct: false },
        { id: 'ex5-c', emoji: '🧩', label: 'A puzzle', speak: 'A puzzle', lang: 'en-US', pt: 'Um quebra-cabeça', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex5-q1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🎂 7️⃣</span></div>', q: 'Na Lição 22 (p. 87), como responder: "How old are you?" se você tem 7 anos?', qLang: 'pt-BR', options: [{ text: "I'm seven.", speak: "I'm seven.", lang: 'en-US', pt: 'Eu tenho sete (anos).' }, { text: 'I have seven.', speak: 'I have seven', lang: 'en-US', pt: 'Em inglês usamos I\'m para idade!' }, { text: 'Yes, I do.', speak: 'Yes, I do.', lang: 'en-US', pt: 'Sim, eu tenho.' }], correctText: "I'm seven.", why: 'Em inglês, idade SEMPRE usa "I\'m + número" (I\'m seven / I\'m eight)!', enAudio: "How old are you? I'm seven.", ptMeaning: 'Quantos anos você tem? Eu tenho sete.' },
      { qId: 'ex5-q2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🦊🖐️</span></div>', q: 'Qual é o nome em inglês de FANTOCHE na Unidade 4?', qLang: 'pt-BR', options: [{ text: 'A puppet', speak: 'A puppet', lang: 'en-US', pt: 'Um fantoche' }, { text: 'A puzzle', speak: 'A puzzle', lang: 'en-US', pt: 'Um quebra-cabeça' }, { text: 'A doll', speak: 'A doll', lang: 'en-US', pt: 'Uma boneca' }], correctText: 'A puppet', why: 'Puppet = fantoche! Puzzle = quebra-cabeça! Não confunda os dois!', enAudio: 'A puppet', ptMeaning: 'Um fantoche' },
      { qId: 'ex5-q3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🪢</span></div>', q: 'Como se chama CORDA DE PULAR em inglês (Lição 23)?', qLang: 'pt-BR', options: [{ text: 'A jump rope', speak: 'A jump rope', lang: 'en-US', pt: 'Uma corda de pular' }, { text: 'A stuffed animal', speak: 'A stuffed animal', lang: 'en-US', pt: 'Um bicho de pelúcia' }, { text: 'A kite', speak: 'A kite', lang: 'en-US', pt: 'Uma pipa' }], correctText: 'A jump rope', why: 'Jump (pular) + rope (corda) = A jump rope!', enAudio: 'A jump rope', ptMeaning: 'Uma corda de pular' },
      { qId: 'ex5-q4', sceneHTML: '<div class="visual-scene"><span class="scene-item">🧸</span></div>', q: 'Como se chama BICHINHO DE PELÚCIA em inglês (Lição 23)?', qLang: 'pt-BR', options: [{ text: 'A stuffed animal', speak: 'A stuffed animal', lang: 'en-US', pt: 'Um bicho de pelúcia' }, { text: 'A puppet', speak: 'A puppet', lang: 'en-US', pt: 'Um fantoche' }, { text: 'A bike', speak: 'A bike', lang: 'en-US', pt: 'Uma bicicleta' }], correctText: 'A stuffed animal', why: 'Stuffed animal = bichinho de pelúcia (e no plural: stuffed animals)!', enAudio: 'A stuffed animal', ptMeaning: 'Um bicho de pelúcia' }
    ]
  },

  {
    id: 'exam-u4-2',
    world: 'exam',
    level: 2,
    order: 6,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 4 • Lições 24–25 (pp. 92–99)',
    skillTag: 'Prova Sábado • Etapa 6/8',
    title: '📦 Caixa de Brinquedos & "Do you have...?"',
    emoji: '📦',
    sceneEmoji: '📦 What do you have in your toy box? • ❓ Do you have a...?',
    concept: {
      title: 'Falando o que você TEM: "I have..." e "Do you have...?"',
      text: 'Lição 24: "What do you have in your toy box?" → "I have a doll and a stuffed animal."\nLição 25: "Do you have a skateboard?" → "Yes, I do." (tenho!) ou "No, I don\'t." (não tenho!).',
      speak: 'Para perguntar o que alguém tem na caixa de brinquedos usamos What do you have in your toy box. E para perguntar se tem um brinquedo: Do you have a...'
    },
    chunks: [
      { target: 'What do you have in your toy box?', lang: 'en-US', pt: 'O que você tem na sua caixa de brinquedos?' },
      { target: 'I have a doll and a stuffed animal.', lang: 'en-US', pt: 'Eu tenho uma boneca e um bicho de pelúcia.' },
      { target: "Do you have a skateboard? No, I don't.", lang: 'en-US', pt: 'Você tem um skate? Não, eu não tenho.' },
      { target: 'Do you have a bike? Yes, I do. I have a bike and a kite too.', lang: 'en-US', pt: 'Você tem uma bicicleta? Sim! Eu tenho uma bicicleta e uma pipa também.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'EXERCÍCIO DA p. 98! Dentro da TOY BOX há: 🧩 puzzle, ⚽ ball, 🧸 stuffed animal, 🪢 jump rope. Pergunta: "Do you have a kite?"',
      clues: [
        { label: '🇺🇸 Ouvir Pergunta', speak: 'Do you have a kite?', lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'Olhe a lista da caixa: tem pipa (kite) dentro?', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex6-a', emoji: '❌🪁', label: "No, I don't.", speak: "No, I don't.", lang: 'en-US', pt: 'Não, eu não tenho!', correct: true },
        { id: 'ex6-b', emoji: '✅🪁', label: 'Yes, I do.', speak: 'Yes, I do.', lang: 'en-US', pt: 'Sim, eu tenho!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex6-q1', sceneHTML: '<div class="visual-scene"><span class="scene-item">📦 🧩 ⚽ 🧸 🪢</span><div class="scene-caption">Toy Box da p. 98</div></div>', q: 'Olhando esta Toy Box: "Do you have a puzzle?"', qLang: 'pt-BR', options: [{ text: 'Yes, I do.', speak: 'Yes, I do.', lang: 'en-US', pt: 'Sim, eu tenho.' }, { text: "No, I don't.", speak: "No, I don't.", lang: 'en-US', pt: 'Não, não tenho.' }, { text: 'Yes, it is.', speak: 'Yes, it is.', lang: 'en-US', pt: 'Só para "Is it...?"' }], correctText: 'Yes, I do.', why: 'Tem quebra-cabeça (🧩 puzzle) na caixa! E pergunta com "Do you have...?" responde "Yes, I do."!', enAudio: 'Do you have a puzzle? Yes, I do.', ptMeaning: 'Você tem um quebra-cabeça? Sim, eu tenho.' },
      { qId: 'ex6-q2', sceneHTML: '<div class="visual-scene"><span class="scene-item">📦 🚲 + 🛹</span></div>', q: 'Complete a resposta: "What do you have in your toy box?"', qLang: 'pt-BR', options: [{ text: 'I have a bike and a skateboard.', speak: 'I have a bike and a skateboard.', lang: 'en-US', pt: 'Eu tenho uma bicicleta e um skate.' }, { text: 'I like a bike.', speak: 'I like a bike.', lang: 'en-US' }, { text: "I'm a bike.", speak: 'Bike', lang: 'en-US' }], correctText: 'I have a bike and a skateboard.', why: 'Para dizer o que você TEM, usamos "I have a ... and a ..."!', enAudio: 'I have a bike and a skateboard.', ptMeaning: 'Eu tenho uma bicicleta e um skate.' },
      { qId: 'ex6-q3', sceneHTML: '<div class="visual-scene"><span class="scene-item">📦 🧩 ⚽ 🧸 🪢</span><div class="scene-caption">Toy Box da p. 98</div></div>', q: 'Olhando esta Toy Box: "Do you have a puppet?"', qLang: 'pt-BR', options: [{ text: "No, I don't.", speak: "No, I don't.", lang: 'en-US', pt: 'Não, não tenho.' }, { text: 'Yes, I do.', speak: 'Yes, I do.', lang: 'en-US', pt: 'Sim, eu tenho.' }, { text: "No, it isn't.", speak: "No, it isn't.", lang: 'en-US' }], correctText: "No, I don't.", why: 'Não há fantoche (puppet) na caixa → "No, I don\'t."!', enAudio: "Do you have a puppet? No, I don't.", ptMeaning: 'Você tem um fantoche? Não, não tenho.' }
    ]
  },

  {
    id: 'exam-u4-3',
    world: 'exam',
    level: 2,
    order: 7,
    month: 1,
    trimester: 1,
    subtopic: 'Unit 4 • Lições 26–27 (pp. 100–105)',
    skillTag: 'Prova Sábado • Etapa 7/8',
    title: '🔢 Coleções 11–20 & Cores com "a / an"',
    emoji: '🎨',
    sceneEmoji: '11 eleven → 20 twenty • 🎨 a pink bike / an orange car!',
    concept: {
      title: 'Contando Coleções (11–20) + Cor ANTES do Brinquedo!',
      text: 'Lição 26: "How many puppets do you have?" → "I have twenty puppets!"\nNúmeros 11–20: eleven (11), twelve (12), thirteen (13), fourteen (14), fifteen (15), sixteen (16), seventeen (17), eighteen (18), nineteen (19), twenty (20).\nLição 27 (p. 105): Em inglês a COR vem ANTES do brinquedo! E antes de ORANGE usamos AN ("I have AN orange and yellow car.")!',
      speak: 'Na lição vinte e seis perguntamos quantos brinquedos com How many, usando os números de onze até vinte. E na lição vinte e sete a cor vem sempre antes do brinquedo!'
    },
    chunks: [
      { target: 'How many puppets do you have? I have twenty puppets.', lang: 'en-US', pt: 'Quantos fantoches você tem? Eu tenho vinte fantoches.' },
      { target: 'How many jump ropes do you have? I have eleven jump ropes.', lang: 'en-US', pt: 'Quantas cordas de pular você tem? Eu tenho onze.' },
      { target: 'Eleven, twelve, thirteen, fourteen, fifteen.', lang: 'en-US', pt: '11, 12, 13, 14, 15.' },
      { target: 'Sixteen, seventeen, eighteen, nineteen, twenty.', lang: 'en-US', pt: '16, 17, 18, 19, 20.' },
      { target: 'I have a pink and yellow bike.', lang: 'en-US', pt: 'Eu tenho uma bicicleta rosa e amarela.' },
      { target: 'I have an orange and yellow car.', lang: 'en-US', pt: 'Eu tenho um carrinho laranja e amarelo. (AN antes de orange!)' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'EXERCÍCIO DA p. 105! Qual frase está 100% certa para "um carrinho laranja e amarelo"?',
      clues: [
        { label: '🇺🇸 Ouvir Correta', speak: 'I have an orange and yellow car.', lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'Orange começa com a vogal O, então usamos AN!', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex7-a', emoji: '🧡💛🚗', label: 'I have an orange and yellow car.', speak: 'I have an orange and yellow car.', lang: 'en-US', pt: 'CORRETO! AN antes de orange!', correct: true },
        { id: 'ex7-b', emoji: '❌', label: 'I have a car orange and yellow.', speak: 'Car orange', lang: 'en-US', pt: 'Em inglês a cor vem ANTES!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'ex7-q1', sceneHTML: '<div class="visual-scene"><span class="scene-item">1️⃣3️⃣ • 1️⃣8️⃣ • 2️⃣0️⃣</span></div>', q: 'Como se escrevem os números 13, 18 e 20 em inglês (p. 109)?', qLang: 'pt-BR', options: [{ text: 'thirteen, eighteen, twenty', speak: 'Thirteen, eighteen, twenty', lang: 'en-US', pt: '13, 18, 20' }, { text: 'twelve, fifteen, eleven', speak: 'Twelve, fifteen, eleven', lang: 'en-US', pt: '12, 15, 11' }, { text: 'thirty, eighty, two', speak: 'Thirty, eighty, two', lang: 'en-US' }], correctText: 'thirteen, eighteen, twenty', why: '13 = thirteen, 18 = eighteen, 20 = twenty!', enAudio: 'Thirteen, eighteen, twenty', ptMeaning: 'Treze, dezoito, vinte' },
      { qId: 'ex7-q2', sceneHTML: '<div class="visual-scene"><span class="scene-item">1️⃣2️⃣ 🧸</span></div>', q: 'Como dizer "Eu tenho DOZE bichos de pelúcia" (p. 109)?', qLang: 'pt-BR', options: [{ text: 'I have twelve stuffed animals.', speak: 'I have twelve stuffed animals.', lang: 'en-US', pt: 'Eu tenho doze bichos de pelúcia.' }, { text: 'I have twenty stuffed animals.', speak: 'I have twenty stuffed animals.', lang: 'en-US', pt: 'Vinte!' }, { text: 'I have eleven stuffed animals.', speak: 'I have eleven stuffed animals.', lang: 'en-US', pt: 'Onze!' }], correctText: 'I have twelve stuffed animals.', why: '12 = TWELVE! (11 = eleven, 20 = twenty.)', enAudio: 'I have twelve stuffed animals.', ptMeaning: 'Eu tenho doze bichos de pelúcia.' },
      { qId: 'ex7-q3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🚲❓</span></div>', q: 'Como perguntar "Quantas bicicletas você tem?" (p. 108)?', qLang: 'pt-BR', options: [{ text: 'How many bikes do you have?', speak: 'How many bikes do you have?', lang: 'en-US', pt: 'Quantas bicicletas você tem?' }, { text: 'How old are bikes?', speak: 'How old', lang: 'en-US' }, { text: 'What is bikes?', speak: 'What is', lang: 'en-US' }], correctText: 'How many bikes do you have?', why: 'Para perguntar QUANTOS(AS), usamos "How many + plural + do you have?"!', enAudio: 'How many bikes do you have?', ptMeaning: 'Quantas bicicletas você tem?' },
      { qId: 'ex7-q4', sceneHTML: '<div class="visual-scene"><span class="scene-item">🔵🔘 🪁</span></div>', q: 'Na p. 105, qual cor significa CINZA em inglês?', qLang: 'pt-BR', options: [{ text: 'Grey', speak: 'Grey', lang: 'en-US', pt: 'Cinza' }, { text: 'Green', speak: 'Green', lang: 'en-US', pt: 'Verde' }, { text: 'Purple', speak: 'Purple', lang: 'en-US', pt: 'Roxo' }], correctText: 'Grey', why: 'Blue and grey = azul e cinza! (Green = verde, Purple = roxo.)', enAudio: 'I have a blue and grey kite.', ptMeaning: 'Eu tenho uma pipa azul e cinza.' }
    ]
  },

  {
    id: 'exam-u4-4',
    world: 'exam',
    level: 2,
    order: 8,
    month: 1,
    trimester: 1,
    subtopic: 'Simulado Oficial • Unit 3 + Unit 4 + Review 3&4 (pp. 106–111)',
    skillTag: '🏆 PROVA COMPLETA • Etapa 8/8',
    title: '🏆 Simulado Oficial da Prova de Sábado!',
    emoji: '🏆',
    sceneEmoji: '🍓 Unit 3 + 🎁 Unit 4 + 🏔️ Toys Mountain!',
    concept: {
      title: 'Você está pronta para arrasar no sábado, Ester!',
      text: 'Este simulado mistura TODOS os tipos de questão da prova: Frutas e Verduras, Perto/Longe (This/That/These/Those), respostas com It\'s/They\'re, Diálogo de Aniversário (p. 108), Desembaralhar Frases (p. 108), Toy Box e Números 11–20!',
      speak: 'Parabéns por chegar à etapa final, Ester! Vamos fazer o simulado oficial da prova de sábado!'
    },
    chunks: [
      { target: "It's my birthday today! Happy birthday! How old are you? I'm eight.", lang: 'en-US', pt: 'É meu aniversário hoje! Feliz aniversário! Quantos anos você tem? Tenho oito.' },
      { target: 'I have a present for you! Wow, thanks!', lang: 'en-US', pt: 'Eu tenho um presente para você! Uau, obrigado!' },
      { target: 'Do you have a puzzle? I have twenty dolls.', lang: 'en-US', pt: 'Você tem um quebra-cabeça? Eu tenho vinte bonecas.' },
      { target: 'I have a bike and a skateboard too.', lang: 'en-US', pt: 'Eu tenho uma bicicleta e um skate também.' }
    ],
    practice: {
      type: 'deduce',
      prompt: 'UNSCRAMBLE DA p. 108! Coloque em ordem: "HAVE? / HOW MANY / DO YOU / BIKES"',
      clues: [
        { label: '🇺🇸 Ouvir Frase Certa', speak: 'How many bikes do you have?', lang: 'en-US' },
        { label: '🇧🇷 Dica', speak: 'Começa com How many mais o brinquedo no plural!', lang: 'pt-BR' }
      ],
      candidates: [
        { id: 'ex8-a', emoji: '✅🚲', label: 'How many bikes do you have?', speak: 'How many bikes do you have?', lang: 'en-US', pt: 'Quantas bicicletas você tem?', correct: true },
        { id: 'ex8-b', emoji: '❌', label: 'Do you bikes how many have?', speak: 'Bikes', lang: 'en-US', pt: 'Ordem embaralhada!', correct: false }
      ]
    },
    quizPool: [
      { qId: 'sim-e1', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👆</span><span class="scene-item">🍓🍓🍓</span><div class="scene-caption">p. 110 Review: PERTO, vários</div></div>', q: 'Review 3&4 (p. 110): "What are ________?" → "________ strawberries."', qLang: 'pt-BR', options: [{ text: "these / They're", speak: "What are these? They're strawberries.", lang: 'en-US' }, { text: "those / It's", speak: 'What are those', lang: 'en-US' }, { text: "this / These", speak: 'What is this', lang: 'en-US' }], correctText: "these / They're", why: 'Perto + plural = "What are these?" → "They\'re strawberries."!', enAudio: "What are these? They're strawberries.", ptMeaning: 'O que são estes? São morangos.' },
      { qId: 'sim-e2', sceneHTML: '<div class="visual-scene"><span class="scene-hand">👉</span><span class="scene-dots">• • • • •</span><span class="scene-item">🥒</span><div class="scene-caption">p. 110 Review: LONGE, 1 item</div></div>', q: 'Review 3&4 (p. 110): "What\'s ________?" → "________ a cucumber."', qLang: 'pt-BR', options: [{ text: "that / It's", speak: "What's that? It's a cucumber.", lang: 'en-US' }, { text: "this / They're", speak: 'What is this', lang: 'en-US' }, { text: "those / That's", speak: 'What are those', lang: 'en-US' }], correctText: "that / It's", why: 'Longe + singular = "What\'s that?" → "It\'s a cucumber."!', enAudio: "What's that? It's a cucumber.", ptMeaning: 'O que é aquilo? É um pepino.' },
      { qId: 'sim-e3', sceneHTML: '<div class="visual-scene"><span class="scene-item">🎂🎈🎁</span><div class="scene-caption">Diálogo p. 108</div></div>', q: 'Complete o diálogo (p. 108): "It\'s my ____ today! / ____ birthday! / How ____ are you? / I have a ____ for you!"', qLang: 'pt-BR', options: [{ text: 'birthday / Happy / old / present', speak: "It's my birthday today! Happy birthday! How old are you? I have a present for you!", lang: 'en-US' }, { text: 'present / old / birthday / Happy', speak: 'Present', lang: 'en-US' }, { text: 'toy / Yummy / many / cake', speak: 'Toy', lang: 'en-US' }], correctText: 'birthday / Happy / old / present', why: 'Diálogo exato da p. 108 nota 10!', enAudio: "It's my birthday today! Happy birthday!", ptMeaning: 'É meu aniversário hoje! Feliz aniversário!' },
      { qId: 'sim-e4', sceneHTML: '<div class="visual-scene"><span class="scene-item">🧩 ❓</span><div class="scene-caption">Unscramble p. 108</div></div>', q: 'Desembaralhe (p. 108): "A PUZZLE? / HAVE / DO YOU"', qLang: 'pt-BR', options: [{ text: 'Do you have a puzzle?', speak: 'Do you have a puzzle?', lang: 'en-US', pt: 'Você tem um quebra-cabeça?' }, { text: 'Have do you a puzzle?', speak: 'Puzzle', lang: 'en-US' }, { text: 'You do have a puzzle?', speak: 'Puzzle', lang: 'en-US' }], correctText: 'Do you have a puzzle?', why: 'Perguntas com HAVE sempre começam com "Do you have...?"!', enAudio: 'Do you have a puzzle?', ptMeaning: 'Você tem um quebra-cabeça?' },
      { qId: 'sim-e5', sceneHTML: '<div class="visual-scene"><span class="scene-item">🎎 × 20</span><div class="scene-caption">Unscramble p. 108</div></div>', q: 'Desembaralhe (p. 108): "DOLLS. / I HAVE / TWENTY"', qLang: 'pt-BR', options: [{ text: 'I have twenty dolls.', speak: 'I have twenty dolls.', lang: 'en-US', pt: 'Eu tenho vinte bonecas.' }, { text: 'I twenty have dolls.', speak: 'Dolls', lang: 'en-US' }, { text: 'Twenty dolls I have.', speak: 'Dolls', lang: 'en-US' }], correctText: 'I have twenty dolls.', why: 'Ordem certa: Sujeito (I) + verbo (have) + número (twenty) + brinquedo (dolls)!', enAudio: 'I have twenty dolls.', ptMeaning: 'Eu tenho vinte bonecas.' },
      { qId: 'sim-e6', sceneHTML: '<div class="visual-scene"><span class="scene-item">👉 🍇🍇</span></div>', q: 'Qual frase está 100% CERTA para várias uvas lá LONGE?', qLang: 'pt-BR', options: [{ text: 'Those are grapes.', speak: 'Those are grapes.', lang: 'en-US', pt: 'Aquelas são uvas.' }, { text: 'Those is grapes.', speak: 'Grapes', lang: 'en-US' }, { text: 'Those grapes.', speak: 'Grapes', lang: 'en-US' }], correctText: 'Those are grapes.', why: 'Sempre "Those ARE" no plural longe!', enAudio: 'Those are grapes.', ptMeaning: 'Aquelas são uvas.' },
      { qId: 'sim-e7', sceneHTML: '<div class="visual-scene"><span class="scene-item">🥦 👎</span></div>', q: '"Do you like broccoli?" (Você NÃO gosta)', qLang: 'pt-BR', options: [{ text: "No, I don't. Yuck!", speak: "No, I don't. Yuck!", lang: 'en-US', pt: 'Não, eu não gosto. Eca!' }, { text: "No, it isn't.", speak: "No, it isn't.", lang: 'en-US' }, { text: "No, they aren't.", speak: "No, they aren't.", lang: 'en-US' }], correctText: "No, I don't. Yuck!", why: '"Do you like...?" → "No, I don\'t."!', enAudio: "No, I don't. Yuck!", ptMeaning: 'Não, eu não gosto!' },
      { qId: 'sim-e8', sceneHTML: '<div class="visual-scene"><span class="scene-item">🧡💛 🚗</span></div>', q: 'Qual frase usa A / AN corretamente para "carrinho laranja e amarelo"?', qLang: 'pt-BR', options: [{ text: 'I have an orange and yellow car.', speak: 'I have an orange and yellow car.', lang: 'en-US' }, { text: 'I have a orange and yellow car.', speak: 'Orange car', lang: 'en-US' }, { text: 'I have an yellow and orange car.', speak: 'Yellow car', lang: 'en-US' }], correctText: 'I have an orange and yellow car.', why: 'Antes de som de vogal (Orange) usamos AN!', enAudio: 'I have an orange and yellow car.', ptMeaning: 'Eu tenho um carrinho laranja e amarelo.' }
    ]
  }
];

/* ================= 2. 7º MUNDO DEDICADO: 💛 EMOÇÕES & MENTE SAUDÁVEL (NÍVEIS 1–4) ================= */
const EMOTIONS_CORE_LESSONS_V10 = [
  {
    id: 'emo-1-1', world: 'emocoes', level: 1, order: 1, month: 1, trimester: 1,
    subtopic: 'Reconhecendo Sentimentos', skillTag: 'Saúde Emocional (4–5 anos)',
    title: 'O Mapa das Emoções & Respiração da Flor', emoji: '🌸', sceneEmoji: '😄 Alegria • 😢 Tristeza • 😠 Raiva • 😨 Medo',
    concept: {
      title: 'Todas as emoções têm um recado importante!',
      text: 'Sentir alegria, tristeza, medo ou raiva é normal! Quando o coração fica agitado, fazemos a Respiração da Flor: cheira a florzinha devagarinho pelo nariz e sopra a velinha bem suave pela boca!',
      speak: 'Todas as emoções são normais! Quando ficar brava ou com medo, cheire a florzinha bem devagar e sopre a velinha para o coração acalmar!'
    },
    chunks: [],
    practice: {
      type: 'deduce', prompt: 'O brinquedo quebrou e o coração ficou muito bravo! O que ajuda a acalmar primeiro?',
      clues: [{ label: '🔊 Ouvir Dica', speak: 'Respirar devagar ajuda o cérebro a voltar a pensar com calma!', lang: 'pt-BR' }],
      candidates: [
        { id: 'em1-a', emoji: '🌸💨', label: 'Cheirar a florzinha, soprar a velinha e pedir ajuda', speak: 'Cheirar a florzinha, soprar a velinha e pedir ajuda', lang: 'pt-BR', correct: true },
        { id: 'em1-b', emoji: '💥', label: 'Jogar outros brinquedos no chão', speak: 'Jogar outros brinquedos no chão', lang: 'pt-BR', correct: false }
      ]
    },
    quizPool: [
      { qId: 'em11-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">😢 🤝 💛</span></div>', q: 'Um amiguinho está chorando porque caiu. O que mostra EMPATIA?', qLang: 'pt-BR', options: [{ text: '🤝 Perguntar se está bem e chamar um adulto', speak: 'Perguntar se está bem e chamar um adulto', lang: 'pt-BR' }, { text: '😤 Virar as costas e rir', speak: 'Virar as costas e rir', lang: 'pt-BR' }], correctText: '🤝 Perguntar se está bem e chamar um adulto', why: 'Empatia é perceber o sentimento do outro e ajudar com carinho!' },
      { qId: 'em11-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🌸 🕯️</span></div>', q: 'Quando estamos muito nervosos, o que acalma nosso corpo rapidinho?', qLang: 'pt-BR', options: [{ text: '🌸 Respirar fundo e devagar 3 vezes', speak: 'Respirar fundo e devagar três vezes', lang: 'pt-BR' }, { text: '📢 Gritar mais alto', speak: 'Gritar mais alto', lang: 'pt-BR' }], correctText: '🌸 Respirar fundo e devagar 3 vezes', why: 'Respirar fundo envia uma mensagem de calma para o nosso cérebro!' }
    ]
  },
  {
    id: 'emo-2-1', world: 'emocoes', level: 2, order: 1, month: 4, trimester: 2,
    subtopic: 'Frustração & Resiliência', skillTag: 'Inteligência Emocional (6–7 anos)',
    title: 'O Poder do "Ainda Não!" & Lidando com Erros', emoji: '🌱', sceneEmoji: '❌ Erro → 🧠 Aprendizado → 🚀 Crescimento',
    concept: {
      title: 'Errar não significa que você não consegue — significa "AINDA NÃO"!',
      text: 'Quando erramos uma lição ou perdemos um jogo, pode dar vontade de desistir. Mas trocar "Eu não consigo" por "Eu AINDA não consegui, vou tentar de novo!" faz o cérebro criar caminhos mais fortes!',
      speak: 'Quando algo estiver difícil, troque Eu não consigo por Eu ainda não consegui! Cada tentativa deixa seu cérebro mais forte!'
    },
    chunks: [],
    practice: {
      type: 'deduce', prompt: 'Você errou 2 perguntas difíceis na revisão da prova. Qual pensamento ajuda sua mente a ficar forte?',
      clues: [{ label: '🔊 Ouvir Dica', speak: 'Descobrir o que precisamos treinar antes da prova é uma ótima notícia!', lang: 'pt-BR' }],
      candidates: [
        { id: 'em2-a', emoji: '🌱🚀', label: 'Que bom que descobri agora! Vou treinar mais uma vez!', speak: 'Que bom que descobri agora! Vou treinar mais uma vez!', lang: 'pt-BR', correct: true },
        { id: 'em2-b', emoji: '☁️', label: 'Eu sou ruim nisso e nunca vou aprender', speak: 'Eu sou ruim nisso e nunca vou aprender', lang: 'pt-BR', correct: false }
      ]
    },
    quizPool: [
      { qId: 'em21-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">💬 💛</span></div>', q: 'Você ficou chateada porque uma amiga pegou seu lápis sem pedir. Qual é o jeito mais saudável de falar?', qLang: 'pt-BR', options: [{ text: '"Eu não gostei quando você pegou sem pedir. Pode pedir antes?"', speak: 'Eu não gostei quando você pegou sem pedir. Pode pedir antes?', lang: 'pt-BR' }, { text: 'Empurrar a amiga sem falar nada', speak: 'Empurrar a amiga sem falar nada', lang: 'pt-BR' }], correctText: '"Eu não gostei quando você pegou sem pedir. Pode pedir antes?"', why: 'Usar palavras claras e respeitosas ("Eu senti...") coloca limites saudáveis sem machucar!' },
      { qId: 'em21-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">😴 🌙</span></div>', q: 'Como o sono e o descanso cuidam da nossa saúde mental?', qLang: 'pt-BR', options: [{ text: 'Organizam a memória e deixam nosso humor mais calmo', speak: 'Organizam a memória e deixam nosso humor mais calmo', lang: 'pt-BR' }, { text: 'Não fazem nenhuma diferença', speak: 'Não fazem nenhuma diferença', lang: 'pt-BR' }], correctText: 'Organizam a memória e deixam nosso humor mais calmo', why: 'Dormir bem recarrega o cérebro, melhora o humor e fixa tudo o que aprendemos!' }
    ]
  },
  {
    id: 'emo-3-1', world: 'emocoes', level: 3, order: 1, month: 7, trimester: 3,
    subtopic: 'Ansiedade & Coragem', skillTag: 'Saúde Mental (8–9 anos)',
    title: 'Acalmando o Friozinho na Barriga (Ansiedade)', emoji: '🦋', sceneEmoji: '🦋 Friozinho → 🌬️ Pausa 4-4-4 → 💪 Coragem!',
    concept: {
      title: 'Coragem não é não ter medo — é respirar e seguir com calma!',
      text: 'Antes de uma prova ou apresentação, sentir friozinho na barriga (ansiedade) é o corpo querendo te preparar. A técnica 5-4-3-2-1 (olhar 5 coisas ao redor, respirar 4 tempos) traz a mente de volta para o presente!',
      speak: 'Sentir friozinho na barriga antes de uma prova é normal! Respirar em quatro tempos ajuda seu corpo a relaxar e lembrar de tudo o que estudou.'
    },
    chunks: [],
    practice: {
      type: 'deduce', prompt: 'Antes de uma prova importante, o coração começa a bater rápido. O que fazer primeiro?',
      clues: [{ label: '🔊 Dica', speak: 'Acalmar a respiração limpa a mente para lembrar das respostas.', lang: 'pt-BR' }],
      candidates: [
        { id: 'em3-a', emoji: '🌬️✨', label: 'Respirar devagar, lembrar que estudei e ler 1 questão por vez', speak: 'Respirar devagar, lembrar que estudei e ler uma questão por vez', lang: 'pt-BR', correct: true },
        { id: 'em3-b', emoji: '⚡', label: 'Correr e marcar qualquer resposta sem ler', speak: 'Correr e marcar qualquer resposta sem ler', lang: 'pt-BR', correct: false }
      ]
    },
    quizPool: [
      { qId: 'em31-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🧠 💛</span></div>', q: 'Quando uma preocupação grande não sai da cabeça, o que ajuda muito?', qLang: 'pt-BR', options: [{ text: 'Conversar com papai, mamãe ou um adulto de confiança', speak: 'Conversar com papai, mamãe ou um adulto de confiança', lang: 'pt-BR' }, { text: 'Guardar segredo e sofrer sozinha', speak: 'Guardar segredo e sofrer sozinha', lang: 'pt-BR' }], correctText: 'Conversar com papai, mamãe ou um adulto de confiança', why: 'Compartilhar preocupações com quem nos ama deixa o peso bem menor!' }
    ]
  },
  {
    id: 'emo-4-1', world: 'emocoes', level: 4, order: 1, month: 10, trimester: 4,
    subtopic: 'Autoestima, Limites & Gratidão', skillTag: 'Liderança Emocional (10+ anos)',
    title: 'Autoestima, Gratidão & Diálogo Gentil', emoji: '🌟', sceneEmoji: '💖 Respeito • 📓 Gratidão • 🤝 Diálogo',
    concept: {
      title: 'Fale consigo mesma como falaria com sua melhor amiga!',
      text: 'Saúde mental forte nasce de 3 hábitos: (1) falar com gentileza consigo mesma, (2) praticar gratidão por 3 coisas boas do dia e (3) saber dizer "não" com respeito quando algo não faz bem.',
      speak: 'Trate a si mesma com o mesmo carinho com que trata sua melhor amiga! Gratidão e limites saudáveis protegem sua mente.'
    },
    chunks: [],
    practice: {
      type: 'deduce', prompt: 'Qual hábito diário de 2 minutos comprovadamente melhora o bem-estar e a alegria?',
      clues: [{ label: '🔊 Dica', speak: 'Perceber coisas boas do dia treina o cérebro a notar alegria!', lang: 'pt-BR' }],
      candidates: [
        { id: 'em4-a', emoji: '📓💛', label: 'Agradecer por 3 coisas boas que aconteceram hoje', speak: 'Agradecer por três coisas boas que aconteceram hoje', lang: 'pt-BR', correct: true },
        { id: 'em4-b', emoji: '📱', label: 'Ficar se comparando com pessoas na tela', speak: 'Ficar se comparando com pessoas na tela', lang: 'pt-BR', correct: false }
      ]
    },
    quizPool: [
      { qId: 'em41-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🤝 🌟</span></div>', q: 'O que significa ter "limites saudáveis" com amigos?', qLang: 'pt-BR', options: [{ text: 'Ser gentil, mas saber dizer "não" quando algo te deixa desconfortável', speak: 'Ser gentil, mas saber dizer não quando algo te deixa desconfortável', lang: 'pt-BR' }, { text: 'Fazer tudo o que mandam mesmo sem querer', speak: 'Fazer tudo o que mandam mesmo sem querer', lang: 'pt-BR' }], correctText: 'Ser gentil, mas saber dizer "não" quando algo te deixa desconfortável', why: 'Respeitar os próprios limites é essencial para amizades verdadeiras e saúde mental!' }
    ]
  }
];

/* ================= 3. MOTOR DE 12 MESES (48 MISSÕES POR MUNDO × 7 MUNDOS = 336 MISSÕES!) ================= */
const YEAR_MONTH_THEMES_V10 = {
  ingles: [
    { m: 1, title: 'Cores, Bichinhos & Escola', emoji: '🎒', sub: 'Fluxie U1 • Hello & School', proc: 'influx' },
    { m: 2, title: 'Minha Família & Casa', emoji: '👨‍👩‍👧‍👧', sub: 'Fluxie U2 • Family & Who is this?', proc: 'influx' },
    { m: 3, title: 'Frutas, Verduras & Perto/Longe', emoji: '🍓', sub: 'Fluxie U3 • This/That/These/Those', proc: 'influx' },
    { m: 4, title: 'Aniversário, Brinquedos & 11–20', emoji: '🎁', sub: 'Fluxie U4 • Toys & How many?', proc: 'influx' },
    { m: 5, title: 'Rotina da Manhã & Pedidos', emoji: '☀️', sub: 'Cambridge Starters • Daily Routine', proc: 'influx' },
    { m: 6, title: 'Preposições (In, On, Under, Next to)', emoji: '📦', sub: 'Cambridge Starters • Where is it?', proc: 'influx' },
    { m: 7, title: 'Ações com Can & Present Continuous', emoji: '🏃', sub: 'Cambridge Starters • Can / -ing', proc: 'influx' },
    { m: 8, title: 'Comidas, Restaurante & Mercado', emoji: '🍽️', sub: 'Cambridge Starters+ • Food & Ordering', proc: 'influx' },
    { m: 9, title: 'Animais da Fazenda & Selva', emoji: '🦁', sub: 'Cambridge Movers • Habitats & Facts', proc: 'influx' },
    { m: 10, title: 'Clima, Roupas & Estações', emoji: '🌦️', sub: 'Cambridge Movers • Weather & Clothes', proc: 'influx' },
    { m: 11, title: 'Passado Simples & Comparativos', emoji: '⏪', sub: 'Cambridge Movers • Yesterday & Bigger', proc: 'influx' },
    { m: 12, title: 'Viagens, Futuro & Histórias', emoji: '✈️', sub: 'Cambridge Flyers • Going to & Stories', proc: 'influx' }
  ],
  espanhol: [
    { m: 1, title: '¡Hola! Saudações & Cores', emoji: '🌈', sub: 'DELE Primeros Pasos • Mês 1', proc: 'spanish' },
    { m: 2, title: 'Animais & Família (Perro, Hermana)', emoji: '🐶', sub: 'DELE Primeros Pasos • Mês 2', proc: 'spanish' },
    { m: 3, title: 'Frutas, Comidas & "Por favor"', emoji: '🍓', sub: 'DELE Primeros Pasos • Mês 3', proc: 'spanish' },
    { m: 4, title: '¿Qué es esto? & Contando com Hay', emoji: '🎒', sub: 'DELE A1 Inicial • Mês 4', proc: 'spanish' },
    { m: 5, title: 'Números 1–20 & Escola', emoji: '✏️', sub: 'DELE A1 Inicial • Mês 5', proc: 'spanish' },
    { m: 6, title: 'Minha Casa & Brinquedos', emoji: '🏠', sub: 'DELE A1 Inicial • Mês 6', proc: 'spanish' },
    { m: 7, title: 'Me gusta / Me gustan & Hobbies', emoji: '🎨', sub: 'DELE A1+ • Mês 7', proc: 'spanish' },
    { m: 8, title: 'Clima, Dias da Semana & Rotina', emoji: '☀️', sub: 'DELE A1+ • Mês 8', proc: 'spanish' },
    { m: 9, title: 'Roupas, Corpo & Esportes', emoji: '⚽', sub: 'DELE A1+ • Mês 9', proc: 'spanish' },
    { m: 10, title: 'Na Cidade & Transporte', emoji: '🚌', sub: 'DELE A2 • Mês 10', proc: 'spanish' },
    { m: 11, title: 'Ayer (Ontem) & Histórias', emoji: '📖', sub: 'DELE A2 • Mês 11', proc: 'spanish' },
    { m: 12, title: 'Voy a... (Planos & Viagens)', emoji: '✈️', sub: 'DELE A2 • Mês 12', proc: 'spanish' }
  ],
  leitura: [
    { m: 1, title: 'Vogais, Rimas & Sons Iniciais', emoji: '🎵', sub: 'Livro Escolar U1 • A, E, I, O, U', proc: 'phonics1' },
    { m: 2, title: 'Letra M, Nomes & Palavras com -ÃO', emoji: '✋', sub: 'Livro Escolar U1 • M & -ÃO', proc: 'phonics1' },
    { m: 3, title: 'Letras J, N, Z & Ordem Alfabética', emoji: '🔤', sub: 'Livro Escolar U2 • Alfabeto', proc: 'phonics1' },
    { m: 4, title: 'Listas, Letras F/V & Vogais/Consoantes', emoji: '📝', sub: 'Livro Escolar U3 • F vs V', proc: 'phonics2' },
    { m: 5, title: 'Letra X, Masculino/Feminino & Sílabas', emoji: '👏', sub: 'Livro Escolar U3 • X & Gênero', proc: 'phonics2' },
    { m: 6, title: 'Letras R, L, S & Formação de Palavras', emoji: '🚀', sub: 'Livro Escolar U4 • R, L, S', proc: 'phonics2' },
    { m: 7, title: 'Pares Mínimos (P/B, T/D) & Dígrafos', emoji: '🐝', sub: '2º Ano • CH, LH, NH', proc: 'phonics2' },
    { m: 8, title: 'Pontuação (. ? !) & Leitura de Frases', emoji: '❓', sub: '2º Ano • Entonação & Sentido', proc: 'phonics2' },
    { m: 9, title: 'Ortografia Forte (RR, SS, Ç, G/J)', emoji: '🚗', sub: '3º Ano • Escrita Segura', proc: 'phonics3' },
    { m: 10, title: 'Sinônimos, Antônimos & Inferências', emoji: '🔍', sub: '3º Ano • Vocabulário Rico', proc: 'phonics3' },
    { m: 11, title: 'Verbos, Adjetivos & Parágrafos', emoji: '✍️', sub: '4º Ano • Produção Textual', proc: 'phonics4' },
    { m: 12, title: 'Leitura Crítica, Resumo & Argumentos', emoji: '📚', sub: '5º Ano • Excelência Leitora', proc: 'phonics4' }
  ],
  logica: [
    { m: 1, title: 'Sólidos Geométricos, Formas & Sequências', emoji: '🔺', sub: 'Livro Escolar Cap. 1 • Geometria', proc: 'math1' },
    { m: 2, title: 'Números de 0 a 10 & Comparações', emoji: '🔢', sub: 'Livro Escolar Cap. 2 • Base 10', proc: 'math1' },
    { m: 3, title: 'Adição com 2 e 3 Números & Subtração', emoji: '➕', sub: 'Livro Escolar Cap. 3 • Trilha', proc: 'math1' },
    { m: 4, title: 'Números 1–20, Unidades & Dezenas', emoji: '🧱', sub: 'Livro Escolar Cap. 4 • Dezenas', proc: 'math2' },
    { m: 5, title: 'Contagem por Agrupamento & Até 110', emoji: '💯', sub: 'Livro Escolar Cap. 4 • Até 110', proc: 'math2' },
    { m: 6, title: 'Medidas (Tempo, Comprimento, Massa & R$)', emoji: '🕰️', sub: 'Livro Escolar Cap. 5 • Medidas', proc: 'math2' },
    { m: 7, title: 'Cálculo Mental, Troco & Orçamentos', emoji: '💵', sub: '2º Ano • Educação Financeira', proc: 'math2' },
    { m: 8, title: 'Multiplicação por Grupos & Metades', emoji: '📦', sub: '2º Ano • Grupos & Frações', proc: 'math2' },
    { m: 9, title: 'Tabuada Completa & Divisão Exata', emoji: '🧮', sub: '3º Ano • Multiplicação & Divisão', proc: 'math3' },
    { m: 10, title: 'Problemas em 2 Etapas & Gráficos', emoji: '📊', sub: '3º Ano • Leitura de Dados', proc: 'math3' },
    { m: 11, title: 'Frações Equivalentes & Perímetro', emoji: '🍕', sub: '4º Ano • Proporções', proc: 'math4' },
    { m: 12, title: 'Porcentagens, Descontos & Lógica', emoji: '🏆', sub: '5º Ano • Pensamento Analítico', proc: 'math4' }
  ],
  ciencias: [
    { m: 1, title: 'Cores Mágicas, Água & Sol', emoji: '🌈', sub: 'Descobertas • Mês 1', facts: ['Misturar azul e amarelo cria verde!', 'O Sol ilumina e aquece a Terra!'] },
    { m: 2, title: 'Plantinhas, Sementes & Jardim', emoji: '🌱', sub: 'Botânica • Mês 2', facts: ['As plantas precisam de água, luz do Sol e terra para crescer!', 'As raízes absorvem água do solo!'] },
    { m: 3, title: 'Animais, Habitats & Borboletas', emoji: '🦋', sub: 'Zoologia • Mês 3', facts: ['A lagarta vira casulo e depois borboleta (metamorfose)!', 'Peixes respiram debaixo da água pelas brânquias!'] },
    { m: 4, title: 'Nosso Corpo & 5 Sentidos', emoji: '👀', sub: 'Corpo Humano • Mês 4', facts: ['Os 5 sentidos são visão, audição, olfato, paladar e tato!', 'O coração bombeia sangue para todo o corpo!'] },
    { m: 5, title: 'Flutua ou Afunda? & Materiais', emoji: '⛵', sub: 'Física Lúdica • Mês 5', facts: ['Objetos menos densos que a água flutuam!', 'Reciclar papel, plástico e vidro protege o planeta!'] },
    { m: 6, title: 'Engenharia de Pontes & Triângulos', emoji: '🌉', sub: 'Engenharia STEAM • Mês 6', facts: ['O triângulo é a forma geométrica mais resistente para pontes!', 'Engenheiros testam e melhoram protótipos!'] },
    { m: 7, title: 'Ciclo da Água & Clima', emoji: '☁️', sub: 'Terra & Clima • Mês 7', facts: ['O calor do Sol faz a água evaporar e formar nuvens!', 'Quando a nuvem fica pesada, cai a chuva!'] },
    { m: 8, title: 'Alimentação Saudável & Energia', emoji: '🥗', sub: 'Saúde • Mês 8', facts: ['Frutas e verduras coloridas dão vitaminas e energia!', 'Beber água mantém o cérebro acordado e saudável!'] },
    { m: 9, title: 'Sistema Solar, Dia, Noite & Lua', emoji: '🪐', sub: 'Astronomia • Mês 9', facts: ['A Terra gira em torno de si mesma criando dia e noite!', 'A Terra dá uma volta ao redor do Sol em 365 dias!'] },
    { m: 10, title: 'Energias Limpas & Sustentabilidade', emoji: '☀️', sub: 'Ecologia • Mês 10', facts: ['Energia solar e eólica são limpas e renováveis!', 'Economizar água e luz ajuda toda a natureza!'] },
    { m: 11, title: 'Ímãs, Luz, Som & Alavancas', emoji: '🧲', sub: 'Física • Mês 11', facts: ['Ímãs atraem metais como ferro e aço!', 'O som viaja pelo ar através de vibrações!'] },
    { m: 12, title: 'Método Científico & Grandes Inventoras', emoji: '🔬', sub: 'Inovação • Mês 12', facts: ['Um teste científico justo muda apenas 1 variável por vez!', 'Toda grande invenção começa com uma pergunta curiosa!'] }
  ],
  futuro: [
    { m: 1, title: 'O Robozinho Segue Passos (Ordem)', emoji: '🤖', sub: 'Pré-Algoritmos • Mês 1', facts: ['Robôs obedecem instruções passo a passo criadas por pessoas!', 'A ordem dos comandos muda o resultado!'] },
    { m: 2, title: 'Tempo de Tela Saudável & Regras', emoji: '⏰', sub: 'Hábitos Digitais • Mês 2', facts: ['Combinamos o tempo de tela com os pais para sobrar tempo de brincar!', 'Antes de dormir, descansamos os olhos longe das telas!'] },
    { m: 3, title: 'Padrões & Quebra-Cabeças Lógicos', emoji: '🧩', sub: 'Pensamento Computacional • Mês 3', facts: ['Encontrar padrões ajuda a resolver problemas mais rápido!', 'Dividir um problema grande em partes pequenas facilita tudo!'] },
    { m: 4, title: 'Escudo Digital: Senhas & Privacidade', emoji: '🛡️', sub: 'Cibersegurança • Mês 4', facts: ['Nunca compartilhamos endereço, escola ou senha com estranhos na internet!', 'Prêmios fáceis demais na tela costumam ser armadilhas!'] },
    { m: 5, title: 'Como a IA Aprende com Exemplos', emoji: '🧠', sub: 'IA & Dados • Mês 5', facts: ['A IA aprende observando muitos exemplos (dados) e pode cometer erros!', 'Sempre conferimos respostas da IA com livros ou adultos!'] },
    { m: 6, title: 'Algoritmos no Dia a Dia (Receitas)', emoji: '📋', sub: 'Algoritmos • Mês 6', facts: ['Uma receita de bolo é como um algoritmo passo a passo!', 'Testar e corrigir um erro no passo a passo chama-se debug!'] },
    { m: 7, title: 'Decisões: SE... ENTÃO... (Lógica)', emoji: '🔀', sub: 'Programação • Mês 7', facts: ['Computadores usam SE... ENTÃO... para tomar decisões!', 'SE chover, ENTÃO abro o guarda-chuva!'] },
    { m: 8, title: 'Repetições (Loops) & Eficiência', emoji: '🔁', sub: 'Programação • Mês 8', facts: ['Loops repetem uma ação automaticamente sem precisar escrever 10 vezes!', 'Programar economiza tempo e esforço!'] },
    { m: 9, title: 'Caçadora de Fake News & Fontes', emoji: '🔍', sub: 'Pensamento Crítico • Mês 9', facts: ['Antes de acreditar ou compartilhar algo online, checamos a fonte!', 'Fotos e vídeos podem ser editados por IA!'] },
    { m: 10, title: 'Gentileza Online & Cidadania Digital', emoji: '💬', sub: 'Ética Digital • Mês 10', facts: ['Tratamos as pessoas online com o mesmo respeito da vida real!', 'Se algo online te incomodar, conte logo para papai ou mamãe!'] },
    { m: 11, title: 'Criando Bons Prompts para IA', emoji: '✨', sub: 'IA Criativa • Mês 11', facts: ['Um bom prompt explica claramente o objetivo e pede explicação passo a passo!', 'A IA é copiloto para aprender, nunca para copiar sem pensar!'] },
    { m: 12, title: 'Projetando o Futuro com Tecnologia', emoji: '🚀', sub: 'WEF 2030 • Mês 12', facts: ['Tecnologia boa resolve problemas reais das pessoas e do planeta!', 'Criatividade, ética e empatia humanas são insubstituíveis!'] }
  ],
  emocoes: [
    { m: 1, title: 'Conhecendo as 4 Emoções Básicas', emoji: '😄', sub: 'Autoconhecimento • Mês 1', facts: ['Alegria, tristeza, raiva e medo são emoções normais de todo ser humano!', 'Dar nome ao que sentimos já ajuda a ficar mais calma!'] },
    { m: 2, title: 'Respiração da Flor & Pausa Calma', emoji: '🌸', sub: 'Autorregulação • Mês 2', facts: ['Cheirar a florzinha e soprar a velinha acalma o batimento do coração!', 'Fazer uma pausa antes de reagir evita palavras que machucam!'] },
    { m: 3, title: 'Empatia, Abraço & Ajudar o Amigo', emoji: '🤝', sub: 'Empatia • Mês 3', facts: ['Empatia é perceber como o outro se sente e oferecer cuidado!', 'Compartilhar e esperar a vez torna as brincadeiras mais felizes!'] },
    { m: 4, title: 'Lidando com a Frustração e o "Não"', emoji: '🌧️', sub: 'Resiliência • Mês 4', facts: ['Ouvir "não" ou perder um jogo pode chatear, e está tudo bem sentir isso!', 'Depois de respirar, podemos escolher outra solução legal!'] },
    { m: 5, title: 'O Poder do "Ainda Não!" nos Estudos', emoji: '🌱', sub: 'Mentalidade de Crescimento • Mês 5', facts: ['Cada erro mostra exatamente o que o cérebro está aprendendo agora!', 'Trocar "não consigo" por "ainda não consegui" dá superpoderes!'] },
    { m: 6, title: 'Expressando Sentimentos com Palavras', emoji: '💬', sub: 'Comunicação Gentil • Mês 6', facts: ['Usar frases com "Eu me senti..." ajuda os outros a entenderem você!', 'Pedir desculpas sinceras conserta pontes entre amigos!'] },
    { m: 7, title: 'Acalmando o Medo & o Friozinho na Barriga', emoji: '🦋', sub: 'Coragem & Ansiedade • Mês 7', facts: ['Coragem não é ausência de medo, é dar um passinho mesmo com friozinho na barriga!', 'Contar nossos medos para papai e mamãe deixa tudo mais leve!'] },
    { m: 8, title: 'Amizades Saudáveis & Resolver Conflitos', emoji: '💛', sub: 'Relacionamentos • Mês 8', facts: ['Bons amigos escutam, respeitam e celebram nossas conquistas!', 'Conversar com calma resolve conflitos muito melhor do que brigar!'] },
    { m: 9, title: 'Limites Saudáveis: Saber Dizer "Não"', emoji: '🛡️', sub: 'Autoproteção • Mês 9', facts: ['Podemos ser gentis e ainda assim dizer "não gostei, pare por favor"!', 'Nosso corpo e nossos sentimentos merecem respeito sempre!'] },
    { m: 10, title: 'Sono, Rotina & Mente Descansada', emoji: '🌙', sub: 'Saúde Mental • Mês 10', facts: ['Dormir bem, brincar ao ar livre e beber água protegem nosso humor!', 'Descansar faz parte de aprender melhor!'] },
    { m: 11, title: 'Autoestima: Celebrar Quem Você É', emoji: '🌟', sub: 'Autoestima • Mês 11', facts: ['Cada pessoa tem talentos únicos — não precisamos nos comparar!', 'Fale consigo mesma com o mesmo carinho que usa com sua melhor amiga!'] },
    { m: 12, title: 'Gratidão, Propósito & Liderança Gentil', emoji: '🏆', sub: 'Bem-Estar Completo • Mês 12', facts: ['Agradecer por 3 coisas boas do dia treina a mente para a alegria!', 'Líderes admiráveis unem coragem, escuta ativa e bondade!'] }
  ]
};

const MISSION_SLOT_META = [
  { slot: 1, tag: 'Descoberta', verb: 'Explorar', emoji: '🔍' },
  { slot: 2, tag: 'Prática Guiada', verb: 'Treinar', emoji: '🎯' },
  { slot: 3, tag: 'Desafio Prático', verb: 'Aplicar', emoji: '⚡' },
  { slot: 4, tag: 'Fechamento do Mês', verb: 'Dominar', emoji: '🏅' }
];

function buildYearExpansionLessonsV10(existingLessons) {
  const expanded = [...existingLessons, ...EMOTIONS_CORE_LESSONS_V10];
  // Tag existing lessons with month/trimester defaults if missing
  expanded.forEach(l => {
    if (!l.month) l.month = Math.min(12, Math.max(1, ((l.level || 1) - 1) * 3 + 1));
    if (!l.trimester) l.trimester = Math.ceil(l.month / 3);
  });

  // For each of the 7 worlds, guarantee 48 progressive milestones (12 months × 4 missions/month)
  const worlds = ['ingles', 'espanhol', 'leitura', 'logica', 'ciencias', 'futuro', 'emocoes'];
  worlds.forEach(wid => {
    const existingForWorld = expanded.filter(l => l.world === wid);
    const themes = YEAR_MONTH_THEMES_V10[wid] || [];
    let orderCounter = 10;

    themes.forEach(th => {
      const m = th.m;
      const tri = Math.ceil(m / 3); // 1..4 (also maps cleanly to level 1..4!)
      const existingInMonth = existingForWorld.filter(l => l.month === m);
      const needed = Math.max(0, 4 - existingInMonth.length);

      for (let s = 4 - needed + 1; s <= 4; s++) {
        orderCounter++;
        const sm = MISSION_SLOT_META[s - 1] || MISSION_SLOT_META[0];
        const facts = th.facts || [
          `Neste capítulo (Mês ${m}), vamos ${sm.verb.toLowerCase()} "${th.title}" com atenção e diversão!`,
          `Treinar um pouquinho todo dia transforma "${th.title}" em um superpoder!`
        ];
        const lessonObj = {
          id: `yr-${wid}-m${m}-s${s}`,
          world: wid,
          level: tri,
          order: m * 10 + s,
          month: m,
          trimester: tri,
          subtopic: `Mês ${m} • ${th.sub} (${sm.tag})`,
          skillTag: `Trimestre ${tri} • Mês ${m}/12`,
          title: `${th.title} — ${sm.tag}`,
          emoji: s === 4 ? '🏅' : th.emoji,
          sceneEmoji: `${th.emoji} Mês ${m}/12 • ${sm.emoji} ${sm.tag}`,
          proceduralType: th.proc || null,
          concept: {
            title: `${th.emoji} ${th.title} (${sm.tag})`,
            text: `${facts[0]} ${facts[1]}`,
            speak: `${th.title}. ${facts[0]}`
          },
          chunks: wid === 'ingles'
            ? [
                { target: "What's this? It's a strawberry.", lang: 'en-US', pt: 'O que é isto? É um morango.' },
                { target: "What are those? They're puppets.", lang: 'en-US', pt: 'O que são aqueles? São fantoches.' },
                { target: 'Do you have a bike? Yes, I do!', lang: 'en-US', pt: 'Você tem uma bicicleta? Sim, eu tenho!' }
              ]
            : (wid === 'espanhol'
              ? [
                  { target: '¡Hola! ¿Cómo estás hoy?', lang: 'es-ES', pt: 'Oi! Como você está hoje?' },
                  { target: 'Me gustan mucho las frutas.', lang: 'es-ES', pt: 'Eu gosto muito de frutas.' },
                  { target: 'Hay tres libros en mi mochila.', lang: 'es-ES', pt: 'Há três livros na minha mochila.' }
                ]
              : []),
          practice: {
            type: 'deduce',
            prompt: `${sm.emoji} Missão ${s}/4 de "${th.title}": qual afirmação é VERDADEIRA?`,
            clues: [{ label: '🔊 Ouvir Pista', speak: facts[0], lang: 'pt-BR' }],
            candidates: [
              { id: `yrp-${wid}-${m}-${s}-ok`, emoji: th.emoji, label: facts[0], speak: facts[0], lang: 'pt-BR', correct: true },
              { id: `yrp-${wid}-${m}-${s}-no`, emoji: '🙈', label: 'Não precisamos pensar nem observar para aprender isso', speak: 'Não precisamos pensar nem observar', lang: 'pt-BR', correct: false }
            ]
          },
          quizPool: [
            {
              qId: `yrq-${wid}-m${m}-s${s}-1`,
              sceneHTML: `<div class="visual-scene"><span class="scene-item">${th.emoji}</span><div class="scene-caption">Mês ${m} • ${th.title}</div></div>`,
              q: `Sobre "${th.title}", qual ideia está CERTA?`,
              qLang: 'pt-BR',
              options: [
                { text: facts[0], speak: facts[0], lang: 'pt-BR' },
                { text: 'O oposto disso é sempre verdade', speak: 'O oposto disso é sempre verdade', lang: 'pt-BR' }
              ],
              correctText: facts[0],
              why: `Excelente! ${facts[0]}`
            },
            {
              qId: `yrq-${wid}-m${m}-s${s}-2`,
              sceneHTML: `<div class="visual-scene"><span class="scene-item">${sm.emoji} ${th.emoji}</span></div>`,
              q: `Qual frase completa melhor o que aprendemos em "${th.title}"?`,
              qLang: 'pt-BR',
              options: [
                { text: facts[1], speak: facts[1], lang: 'pt-BR' },
                { text: 'Desistir na primeira tentativa sem tentar entender', speak: 'Desistir na primeira tentativa', lang: 'pt-BR' }
              ],
              correctText: facts[1],
              why: `Muito bem! ${facts[1]}`
            }
          ]
        };
        expanded.push(lessonObj);
      }
    });
  });

  return expanded;
}

/* ================= 4. NOVOS JOGOS INSPIRADOS NO LIVRO INFLUX ================= */

/* A) 🧩 DESEMBARALHE A FRASE (UNSCRAMBLE — Direto da p. 108 + Unit 3 Demonstratives!) */
const UNSCRAMBLE_PUZZLES_V10 = [
  // Exatas da p. 108 (Homework Lesson 28)!
  { id: 'un-1', cat: 'influx', lang: 'en-US', emoji: '🧩', hintPt: 'Você tem um quebra-cabeça? (p. 108)', words: ['DO', 'YOU', 'HAVE', 'A', 'PUZZLE?'] },
  { id: 'un-2', cat: 'influx', lang: 'en-US', emoji: '🎎', hintPt: 'Eu tenho vinte bonecas. (p. 108)', words: ['I', 'HAVE', 'TWENTY', 'DOLLS.'] },
  { id: 'un-3', cat: 'influx', lang: 'en-US', emoji: '🚲🛹', hintPt: 'Eu tenho uma bicicleta e um skate também. (p. 108)', words: ['I', 'HAVE', 'A BIKE', 'AND', 'A SKATEBOARD', 'TOO.'] },
  { id: 'un-4', cat: 'influx', lang: 'en-US', emoji: '🚲❓', hintPt: 'Quantas bicicletas você tem? (p. 108)', words: ['HOW MANY', 'BIKES', 'DO YOU', 'HAVE?'] },
  // Unit 3 Demonstratives (foco cirúrgico no ARE e It's / They're!)
  { id: 'un-5', cat: 'influx', lang: 'en-US', emoji: '👆🍇🍇', hintPt: 'Estas são uvas. (várias perto — com ARE!)', words: ['THESE', 'ARE', 'GRAPES.'] },
  { id: 'un-6', cat: 'influx', lang: 'en-US', emoji: '👉🍓🍓', hintPt: 'Aqueles são morangos. (vários longe — com ARE!)', words: ['THOSE', 'ARE', 'STRAWBERRIES.'] },
  { id: 'un-7', cat: 'influx', lang: 'en-US', emoji: '👆🍆', hintPt: 'Isto é uma berinjela. (1 perto)', words: ['THIS', 'IS', 'AN', 'EGGPLANT.'] },
  { id: 'un-8', cat: 'influx', lang: 'en-US', emoji: '👉🍉', hintPt: 'Aquilo é uma melancia. (1 longe)', words: ["THAT'S", 'A', 'WATERMELON.'] },
  { id: 'un-9', cat: 'influx', lang: 'en-US', emoji: '👆🥔🥔', hintPt: 'O que são estes? São batatas.', words: ['WHAT', 'ARE', 'THESE?', "THEY'RE", 'POTATOES.'] },
  { id: 'un-10', cat: 'influx', lang: 'en-US', emoji: '🍎👍', hintPt: 'Você gosta de maçãs? Sim, eu gosto.', words: ['DO YOU', 'LIKE', 'APPLES?', 'YES,', 'I DO.'] },
  // Unit 4 Birthday, Toy Box & Colors (a/an)
  { id: 'un-11', cat: 'influx', lang: 'en-US', emoji: '🎂', hintPt: 'Quantos anos você tem? Eu tenho sete.', words: ['HOW', 'OLD', 'ARE', 'YOU?', "I'M", 'SEVEN.'] },
  { id: 'un-12', cat: 'influx', lang: 'en-US', emoji: '🎁', hintPt: 'Eu tenho um presente para você!', words: ['I', 'HAVE', 'A PRESENT', 'FOR', 'YOU!'] },
  { id: 'un-13', cat: 'influx', lang: 'en-US', emoji: '🧡🚗', hintPt: 'Eu tenho um carrinho laranja e amarelo.', words: ['I HAVE', 'AN', 'ORANGE', 'AND YELLOW', 'CAR.'] },
  { id: 'un-14', cat: 'influx', lang: 'en-US', emoji: '🦊', hintPt: 'Quantos fantoches você tem?', words: ['HOW', 'MANY', 'PUPPETS', 'DO YOU', 'HAVE?'] },
  // Espanhol & Emoções
  { id: 'un-15', cat: 'espanhol', lang: 'es-ES', emoji: '🍓', hintPt: 'Eu gosto muito de morangos! (Espanhol)', words: ['ME', 'GUSTAN', 'LAS', 'FRESAS.'] },
  { id: 'un-16', cat: 'espanhol', lang: 'es-ES', emoji: '📚', hintPt: 'Há três livros na mochila. (Espanhol)', words: ['HAY', 'TRES', 'LIBROS', 'AQUÍ.'] },
  { id: 'un-17', cat: 'emocoes', lang: 'pt-BR', emoji: '🌸', hintPt: 'Regra de calma das emoções!', words: ['EU', 'RESPIRO', 'FUNDO', 'E FICO', 'CALMA.'] },
  { id: 'un-18', cat: 'emocoes', lang: 'pt-BR', emoji: '🌱', hintPt: 'Frase da resiliência!', words: ['EU', 'AINDA', 'NÃO', 'CONSEGUI,', 'VOU TREINAR!'] }
];

/* B) 🔍 CAÇA-PALAVRAS INTERATIVO (WORD SEARCH — Inspirado na Lição 1 do livro!) */
const WORDSEARCH_PUZZLES_V10 = [
  {
    id: 'ws-1', cat: '🔥 Prova Unit 3', title: 'Frutas da Prova (Unit 3)', lang: 'en-US',
    size: 7,
    words: [
      { word: 'APPLE', clue: '🍎 Maçã', speak: 'Apple' },
      { word: 'MANGO', clue: '🥭 Manga', speak: 'Mango' },
      { word: 'GRAPES', clue: '🍇 Uvas', speak: 'Grapes' },
      { word: 'ORANGE', clue: '🍊 Laranja', speak: 'Orange' }
    ]
  },
  {
    id: 'ws-2', cat: '🔥 Prova Unit 3', title: 'Verduras da Prova (Unit 3)', lang: 'en-US',
    size: 8,
    words: [
      { word: 'CARROT', clue: '🥕 Cenoura', speak: 'Carrot' },
      { word: 'TOMATO', clue: '🍅 Tomate', speak: 'Tomato' },
      { word: 'POTATO', clue: '🥔 Batata', speak: 'Potato' },
      { word: 'LETTUCE', clue: '🥗 Alface', speak: 'Lettuce' }
    ]
  },
  {
    id: 'ws-3', cat: '🔥 Prova Unit 3', title: 'Demonstrativos Perto/Longe', lang: 'en-US',
    size: 6,
    words: [
      { word: 'THIS', clue: '👆 1 Perto', speak: 'This' },
      { word: 'THAT', clue: '👉 1 Longe', speak: 'That' },
      { word: 'THESE', clue: '👆 2+ Perto', speak: 'These' },
      { word: 'THOSE', clue: '👉 2+ Longe', speak: 'Those' }
    ]
  },
  {
    id: 'ws-4', cat: '🔥 Prova Unit 4', title: 'Brinquedos da Prova #1', lang: 'en-US',
    size: 7,
    words: [
      { word: 'BIKE', clue: '🚲 Bicicleta', speak: 'Bike' },
      { word: 'BALL', clue: '⚽ Bola', speak: 'Ball' },
      { word: 'KITE', clue: '🪁 Pipa', speak: 'Kite' },
      { word: 'DOLL', clue: '🎎 Boneca', speak: 'Doll' },
      { word: 'PUZZLE', clue: '🧩 Quebra-cabeça', speak: 'Puzzle' }
    ]
  },
  {
    id: 'ws-5', cat: '🔥 Prova Unit 4', title: 'Brinquedos & Festa #2', lang: 'en-US',
    size: 8,
    words: [
      { word: 'PUPPET', clue: '🦊 Fantoche', speak: 'Puppet' },
      { word: 'CAR', clue: '🚗 Carrinho', speak: 'Car' },
      { word: 'PRESENT', clue: '🎁 Presente', speak: 'Present' },
      { word: 'TOYBOX', clue: '📦 Caixa de brinquedos', speak: 'Toy box' }
    ]
  },
  {
    id: 'ws-6', cat: '🔥 Prova Unit 4', title: 'Números 11–20 da Prova', lang: 'en-US',
    size: 8,
    words: [
      { word: 'ELEVEN', clue: '11', speak: 'Eleven' },
      { word: 'TWELVE', clue: '12', speak: 'Twelve' },
      { word: 'FIFTEEN', clue: '15', speak: 'Fifteen' },
      { word: 'TWENTY', clue: '20', speak: 'Twenty' }
    ]
  },
  {
    id: 'ws-7', cat: '🔥 Prova Unit 4', title: 'Cores da Lição 27 (p. 105)', lang: 'en-US',
    size: 7,
    words: [
      { word: 'PINK', clue: '🩷 Rosa', speak: 'Pink' },
      { word: 'PURPLE', clue: '💜 Roxo', speak: 'Purple' },
      { word: 'ORANGE', clue: '🧡 Laranja', speak: 'Orange' },
      { word: 'GREY', clue: '🔘 Cinza', speak: 'Grey' }
    ]
  },
  {
    id: 'ws-8', cat: '🇪🇸 Espanhol', title: 'Palavras em Espanhol', lang: 'es-ES',
    size: 7,
    words: [
      { word: 'HOLA', clue: '👋 Oi', speak: 'Hola' },
      { word: 'PERRO', clue: '🐶 Cachorro', speak: 'Perro' },
      { word: 'FRESA', clue: '🍓 Morango', speak: 'Fresa' },
      { word: 'AZUL', clue: '💙 Azul', speak: 'Azul' }
    ]
  },
  {
    id: 'ws-9', cat: '💛 Emoções', title: 'Mente Saudável & Calma', lang: 'pt-BR',
    size: 8,
    words: [
      { word: 'CALMA', clue: '🌸 Coração tranquilo', speak: 'Calma' },
      { word: 'ALEGRIA', clue: '😄 Felicidade', speak: 'Alegria' },
      { word: 'EMPATIA', clue: '🤝 Cuidar do outro', speak: 'Empatia' },
      { word: 'CORAGEM', clue: '💪 Seguir em frente', speak: 'Coragem' }
    ]
  },
  {
    id: 'ws-10', cat: '📖 Português', title: 'Letras do Livro Escolar', lang: 'pt-BR',
    size: 7,
    words: [
      { word: 'RIMA', clue: '🎵 Sons finais iguais', speak: 'Rima' },
      { word: 'CHUVA', clue: '🌧️ Dígrafo CH', speak: 'Chuva' },
      { word: 'BALAO', clue: '🎈 Termina com -ÃO', speak: 'Balão' },
      { word: 'FACA', clue: '🔪 Letra F', speak: 'Faca' }
    ]
  }
];

/* C) 💬 COMPLETE O DIÁLOGO & PERTO/LONGE (Direto das pp. 68, 72, 76, 108, 110!) */
const DIALOG_NEARFAR_V10 = [
  {
    id: 'dn-1', tag: '🎂 Diálogo p. 108', lang: 'en-US',
    scene: '🎂🎈🎁 Sophie & Ellen conversam no aniversário!',
    lines: [
      { speaker: 'Sophie', text: "It's my ____ today!", blank: 'BIRTHDAY' },
      { speaker: 'Ellen', text: '____ birthday!', blank: 'HAPPY' },
      { speaker: 'Ellen', text: 'How ____ are you?', blank: 'OLD' },
      { speaker: 'Ellen', text: 'I have a ____ for you!', blank: 'PRESENT' }
    ],
    wordBank: ['OLD', 'BIRTHDAY', 'PRESENT', 'HAPPY'],
    fullSpeak: "It's my birthday today! Happy birthday! How old are you? I'm eight. I have a present for you!"
  },
  {
    id: 'dn-2', tag: '👆👉 Perto/Longe p. 68 (Singular)', lang: 'en-US',
    scene: '🍉(longe) • 🍆(perto) • 🥭(perto) • 🥔(longe)',
    lines: [
      { speaker: '👉 1 Longe 🍉', text: '____ a watermelon.', blank: "THAT'S" },
      { speaker: '👆 1 Perto 🍆', text: '____ an eggplant.', blank: 'THIS IS' },
      { speaker: '👆 1 Perto 🥭', text: '____ a mango.', blank: 'THIS IS' },
      { speaker: '👉 1 Longe 🥔', text: '____ a potato.', blank: "THAT'S" }
    ],
    wordBank: ['THIS IS', "THAT'S"],
    fullSpeak: "That's a watermelon. This is an eggplant. This is a mango. That's a potato."
  },
  {
    id: 'dn-3', tag: '👆👉 Perto/Longe p. 68 (Plural!)', lang: 'en-US',
    scene: '🍇🍇(perto) • 🥕🥕(perto) • 🍓🍓(longe) • 🍅🍅(longe)',
    lines: [
      { speaker: '👆 2+ Perto 🍇🍇', text: '____ grapes.', blank: 'THESE ARE' },
      { speaker: '👆 2+ Perto 🥕🥕', text: '____ carrots.', blank: 'THESE ARE' },
      { speaker: '👉 2+ Longe 🍓🍓', text: '____ strawberries.', blank: 'THOSE ARE' },
      { speaker: '👉 2+ Longe 🍅🍅', text: '____ tomatoes.', blank: 'THOSE ARE' }
    ],
    wordBank: ['THESE ARE', 'THOSE ARE'],
    fullSpeak: 'These are grapes. These are carrots. Those are strawberries. Those are tomatoes.'
  },
  {
    id: 'dn-4', tag: '❓ Perguntas & Respostas p. 76', lang: 'en-US',
    scene: '🥬(longe) • 🍊🍊(longe) • 🥔🥔(perto) • 🍎(perto)',
    lines: [
      { speaker: '👉 1 Longe 🥬', text: "What's ____? It's a cabbage.", blank: 'THAT' },
      { speaker: '👉 2+ Longe 🍊🍊', text: "What are ____? They're oranges.", blank: 'THOSE' },
      { speaker: '👆 2+ Perto 🥔🥔', text: "What are ____? They're potatoes.", blank: 'THESE' },
      { speaker: '👆 1 Perto 🍎', text: "What's ____? It's an apple.", blank: 'THIS' }
    ],
    wordBank: ['THIS', 'THAT', 'THESE', 'THOSE'],
    fullSpeak: "What's that? It's a cabbage. What are those? They're oranges. What are these? They're potatoes. What's this? It's an apple."
  },
  {
    id: 'dn-5', tag: '💬 Responder It\'s / They\'re (p. 74)', lang: 'en-US',
    scene: 'Respondendo What\'s this/that? e What are these/those?',
    lines: [
      { speaker: '👆 1 🥭', text: "What's this? ____ a mango.", blank: "IT'S" },
      { speaker: '👆 2+ 🍆🍆', text: 'What are these? ____ eggplants.', blank: "THEY'RE" },
      { speaker: '👉 1 🥔', text: "What's that? ____ a potato.", blank: "IT'S" },
      { speaker: '👉 2+ 🍎🍎', text: 'What are those? ____ apples.', blank: "THEY'RE" }
    ],
    wordBank: ["IT'S", "THEY'RE"],
    fullSpeak: "It's a mango. They're eggplants. It's a potato. They're apples."
  },
  {
    id: 'dn-6', tag: '📦 Diálogo dos Brinquedos (L25–26)', lang: 'en-US',
    scene: 'Charlie & Suzie conversam sobre skate, bicicleta e fantoches!',
    lines: [
      { speaker: 'Charlie', text: 'Do you ____ a skateboard?', blank: 'HAVE' },
      { speaker: 'Johnny', text: "No, I ____.", blank: "DON'T" },
      { speaker: 'Charlie', text: 'How ____ puppets do you have?', blank: 'MANY' },
      { speaker: 'Suzie', text: 'I have ____ puppets!', blank: 'TWENTY' }
    ],
    wordBank: ['HAVE', "DON'T", 'MANY', 'TWENTY'],
    fullSpeak: "Do you have a skateboard? No, I don't. How many puppets do you have? I have twenty puppets!"
  }
];
