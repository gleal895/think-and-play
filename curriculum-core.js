/* ==========================================================================
   THINK & PLAY v9.0 — MÓDULO 2: CURRÍCULO PROGRESSIVO (4 NÍVEIS)
   LEITURA, NÚMEROS & LÓGICA, CIÊNCIAS & INVENÇÕES, MUNDO DIGITAL & EMOÇÕES (WEF 2030)
   + MOTORES PROCEDURAIS ANTI-REPETIÇÃO (0 TOKENS!) + REVISÃO DIÁRIA + SIMULADO SEMANAL
   ========================================================================== */

/* ================= MOTOR PROCEDURAL DE PORTUGUÊS / FONÉTICA (SEM REPETIR PATO/BATO!) ================= */
const PHONICS_BANK = {
  level1: [
    { id: 'ph1-1', emoji: '🐱', q: 'Qual palavra rima com GATO?', opts: ['🦆 Pato', '☀️ Sol', '⚽ Bola'], ans: '🦆 Pato', why: 'Gato e pato terminam com o mesmo som "-ato"!' },
    { id: 'ph1-2', emoji: '✋', q: 'Qual palavra rima com MÃO?', opts: ['🥖 Pão', '🐟 Peixe', '🌸 Flor'], ans: '🥖 Pão', why: 'Mão e pão terminam com o mesmo som "-ão"!' },
    { id: 'ph1-3', emoji: '⚽', q: 'Qual palavra rima com BOLA?', opts: ['🎒 Cola', '🐶 Cão', '🍎 Maçã'], ans: '🎒 Cola', why: 'Bola e cola terminam com "-ola"!' },
    { id: 'ph1-4', emoji: '🐝', q: 'Qual palavra rima com ABELHA?', opts: ['🐑 Ovelha', '🚗 Carro', '⭐ Estrela'], ans: '🐑 Ovelha', why: 'Abelha e ovelha terminam com "-elha"!' },
    { id: 'ph1-5', emoji: '🏠', q: 'Com qual letra começa a palavra CASA?', opts: ['Letra C', 'Letra M', 'Letra S'], ans: 'Letra C', why: 'CASA começa com a letra C!' },
    { id: 'ph1-6', emoji: '🐘', q: 'Com qual vogal começa a palavra ELEFANTE?', opts: ['Letra E', 'Letra A', 'Letra U'], ans: 'Letra E', why: 'E-le-fan-te começa com a vogal E!' },
    { id: 'ph1-7', emoji: '🦷', q: 'Qual palavra rima com DENTE?', opts: ['🎁 Presente', '🍌 Banana', '🌙 Lua'], ans: '🎁 Presente', why: 'Dente e presente terminam com "-ente"!' },
    { id: 'ph1-8', emoji: '🐔', q: 'Qual palavra rima com GALINHA?', opts: ['🍳 Cozinha', '📚 Livro', '🚌 Ônibus'], ans: '🍳 Cozinha', why: 'Galinha e cozinha terminam com "-inha"!' },
    { id: 'ph1-9', emoji: '🦴', q: 'Qual palavra rima com OSSO?', opts: ['🍯 Poço', '🍓 Morango', '🌳 Árvore'], ans: '🍯 Poço', why: 'Osso e poço têm o mesmo som final!' },
    { id: 'ph1-10', emoji: '⛵', q: 'Qual palavra rima com JANELA?', opts: ['🍲 Panela', '🐸 Sapo', '🎨 Tinta'], ans: '🍲 Panela', why: 'Janela e panela terminam com "-ela"!' },
    { id: 'ph1-11', emoji: '☀️', q: 'Qual palavra rima com ANEL?', opts: ['🍯 Mel', '🍇 Uva', '🧸 Urso'], ans: '🍯 Mel', why: 'Anel e mel terminam com o som "-el"!' },
    { id: 'ph1-12', emoji: '🦁', q: 'Qual palavra rima com LEÃO?', opts: ['🎈 Balão', '🧀 Queijo', '🚲 Bicicleta'], ans: '🎈 Balão', why: 'Leão e balão terminam com "-ão"!' },
    { id: 'ph1-13', emoji: '🍇', q: 'Com qual vogal começa a palavra UVA?', opts: ['Letra U', 'Letra O', 'Letra I'], ans: 'Letra U', why: 'U-va começa com a vogal U!' },
    { id: 'ph1-14', emoji: '⛪', q: 'Com qual vogal começa a palavra IGREJA?', opts: ['Letra I', 'Letra A', 'Letra E'], ans: 'Letra I', why: 'I-gre-ja começa com a vogal I!' },
    { id: 'ph1-15', emoji: '👀', q: 'Com qual vogal começa a palavra OLHO?', opts: ['Letra O', 'Letra U', 'Letra A'], ans: 'Letra O', why: 'O-lho começa com a vogal O!' },
    { id: 'ph1-16', emoji: '🍎', q: 'Com qual letra começa a palavra MAÇÃ?', opts: ['Letra M', 'Letra P', 'Letra B'], ans: 'Letra M', why: 'MA-ÇÃ começa com a letra M!' },
    { id: 'ph1-17', emoji: '🐸', q: 'Quantas palmas (sílabas) tem a palavra SAPO?', opts: ['2 sílabas (sa-po)', '4 sílabas', '1 sílaba'], ans: '2 sílabas (sa-po)', why: 'Abrimos a boca duas vezes: SA - PO!' },
    { id: 'ph1-18', emoji: '🦋', q: 'Quantas palmas (sílabas) tem BORBOLETA?', opts: ['4 sílabas (bor-bo-le-ta)', '2 sílabas', '6 sílabas'], ans: '4 sílabas (bor-bo-le-ta)', why: 'São 4 pedacinhos: bor - bo - le - ta!' }
  ],
  level2: [
    { id: 'ph2-1', emoji: '🔪', q: 'Se trocarmos o F pelo V na palavra FACA, qual palavra nasce?', opts: ['🐄 VACA', '🦆 PATO', '🏠 CASA'], ans: '🐄 VACA', why: 'F e V são parecidos na boca, mas trocando F por V nasce VACA!' },
    { id: 'ph2-2', emoji: '🦆', q: 'Se trocarmos o P pelo B em PATO, qual palavra nova aparece?', opts: ['🥁 BATO', '🐱 GATO', '⚽ BOLA'], ans: '🥁 BATO', why: 'Trocando P por B em PATO formamos BATO!' },
    { id: 'ph2-3', emoji: '🍍', q: 'Quantas sílabas (palmas) tem a palavra ABACAXI?', opts: ['4 sílabas', '3 sílabas', '2 sílabas'], ans: '4 sílabas', why: 'Abrimos a boca 4 vezes: a - ba - ca - xi!' },
    { id: 'ph2-4', emoji: '🍫', q: 'Quantas sílabas (palmas) tem a palavra CHOCOLATE?', opts: ['4 sílabas', '2 sílabas', '5 sílabas'], ans: '4 sílabas', why: 'Abrimos a boca 4 vezes: cho - co - la - te!' },
    { id: 'ph2-5', emoji: '🐝', q: 'Qual destas palavras tem o dígrafo LH?', opts: ['🐝 Abelha', '🔑 Chave', '🐣 Ninho'], ans: '🐝 Abelha', why: 'Em a-be-lha, L e H se juntam para fazer o som "lhá"!' },
    { id: 'ph2-6', emoji: '🔑', q: 'Qual destas palavras tem o dígrafo CH?', opts: ['🌧️ Chuva', '🐝 Abelha', '🐟 Peixe'], ans: '🌧️ Chuva', why: 'Chu-va começa com o dígrafo CH!' },
    { id: 'ph2-7', emoji: '🐣', q: 'Qual destas palavras tem o dígrafo NH?', opts: ['🐔 Galinha', '🔑 Chave', '🚗 Carro'], ans: '🐔 Galinha', why: 'Ga-li-nha tem o dígrafo NH!' },
    { id: 'ph2-8', emoji: '❓', q: 'Qual frase usa a pontuação CERTA para fazer uma pergunta?', opts: ['Onde está meu livro?', 'Onde está meu livro.', 'Onde está meu livro!'], ans: 'Onde está meu livro?', why: 'Perguntas sempre terminam com ponto de interrogação (?)!' },
    { id: 'ph2-9', emoji: '🎉', q: 'Qual sinal mostra alegria ou surpresa em "Que legal__"?', opts: ['Exclamação (!)', 'Interrogação (?)', 'Vírgula (,)'], ans: 'Exclamação (!)', why: 'O ponto de exclamação (!) expressa emoção e surpresa!' },
    { id: 'ph2-10', emoji: '🥁', q: 'Qual palavra se escreve com M antes de P e B?', opts: ['🥁 Tambor', '🥁 Tanbor', '🥁 Tamdor'], ans: '🥁 Tambor', why: 'Antes de P e B usamos sempre a letra M (tam-bor)!' },
    { id: 'ph2-11', emoji: '🌧️', q: 'Qual palavra está escrita certa com M antes de P?', opts: ['⛺ Acampar', '⛺ Acanpar', '⛺ Acampah'], ans: '⛺ Acampar', why: 'Antes de P usamos M: a-cam-par!' },
    { id: 'ph2-12', emoji: '🧶', q: 'Se trocarmos o C pelo G em COLA, qual palavra nasce?', opts: ['⚽ GOLA', '🎒 BOLA', '🌳 MOLA'], ans: '⚽ GOLA', why: 'Trocando C por G em COLA formamos GOLA!' },
    { id: 'ph2-13', emoji: '🌊', q: 'Qual palavra tem a sílaba mais forte (tônica) no FINAL?', opts: ['☕ Café', '🏠 Casa', '🌸 Rosa'], ans: '☕ Café', why: 'Em ca-FÉ, a última sílaba é a mais forte (oxítona)!' },
    { id: 'ph2-14', emoji: '🎹', q: 'Qual destas palavras começa com o encontro consonantal PR?', opts: ['🎁 Presente', '🌳 Árvore', '🥣 Prato'], ans: '🎁 Presente', why: 'Pre-sen-te começa com P + R juntinhos!' },
    { id: 'ph2-15', emoji: '🦋', q: 'Qual palavra está no PLURAL corretamente?', opts: ['🌸 Flores', '🌸 Flors', '🌸 Floreis'], ans: '🌸 Flores', why: 'Palavras terminadas em R ganham -ES no plural: flor -> flores!' },
    { id: 'ph2-16', emoji: '🍞', q: 'Qual é o plural correto de PÃO?', opts: ['🥖 Pães', '🥖 Pãos', '🥖 Pãoes'], ans: '🥖 Pães', why: 'O plural de pão é pães!' }
  ],
  level3: [
    { id: 'ph3-1', emoji: '🚗', q: 'Qual palavra está escrita corretamente com RR?', opts: ['🚗 Carro', '🚗 Caro (veículo)', '🚗 Carho'], ans: '🚗 Carro', why: 'Entre vogais, para som forte do R usamos RR (carro)!' },
    { id: 'ph3-2', emoji: '🐦', q: 'Qual palavra está escrita corretamente com SS?', opts: ['🐦 Pássaro', '🐦 Pásaro', '🐦 Páçaro'], ans: '🐦 Pássaro', why: 'Entre vogais, o som de S forte usa SS: pássaro!' },
    { id: 'ph3-3', emoji: '😊', q: 'Qual é um SINÔNIMO (mesmo sentido) de ALEGRE?', opts: ['😄 Feliz', '😢 Triste', '😠 Bravo'], ans: '😄 Feliz', why: 'Alegre e feliz têm sentidos parecidos — são sinônimos!' },
    { id: 'ph3-4', emoji: '❄️', q: 'Qual é o ANTÔNIMO (contrário) de QUENTE?', opts: ['🧊 Frio', '☀️ Calor', '🔥 Morno'], ans: '🧊 Frio', why: 'Antônimo é o contrário: o oposto de quente é frio!' },
    { id: 'ph3-5', emoji: '🍎', q: 'Qual palavra está escrita corretamente com Ç?', opts: ['🍎 Maçã', '🍎 Masã', '🍎 Massã'], ans: '🍎 Maçã', why: 'Maçã escreve-se com C-cedilha (ç)!' },
    { id: 'ph3-6', emoji: '🐢', q: 'Qual é o ANTÔNIMO de RÁPIDO?', opts: ['🐢 Lento', '🚀 Veloz', '⚡ Ágil'], ans: '🐢 Lento', why: 'O oposto de rápido é lento (ou devagar)!' },
    { id: 'ph3-7', emoji: '📖', q: 'Qual palavra é um SINÔNIMO de BONITO?', opts: ['✨ Lindo', '🌧️ Feio', '🌑 Escuro'], ans: '✨ Lindo', why: 'Bonito e lindo têm o mesmo significado!' },
    { id: 'ph3-8', emoji: '🎸', q: 'Qual palavra tem acento agudo mostrando som aberto?', opts: ['☕ Café', '🌳 Lâmpada', '🤖 Robô'], ans: '☕ Café', why: 'O acento agudo (´) em café deixa o som da vogal E aberto!' },
    { id: 'ph3-9', emoji: '🦉', q: 'Quantas sílabas tem a palavra PARALELEPÍPEDO?', opts: ['7 sílabas', '5 sílabas', '4 sílabas'], ans: '7 sílabas', why: 'Pa-ra-le-le-pí-pe-do tem 7 sílabas!' }
  ],
  level4: [
    { id: 'ph4-1', emoji: '📖', q: 'Em "A menina correu rápido para o parque", qual palavra indica a AÇÃO (verbo)?', opts: ['correu', 'menina', 'parque'], ans: 'correu', why: 'Verbo é a palavra que indica ação — "correu" vem do verbo correr!' },
    { id: 'ph4-2', emoji: '🌟', q: 'Em "O cachorro peludo latiu alto", qual palavra é uma característica (adjetivo)?', opts: ['peludo', 'cachorro', 'latiu'], ans: 'peludo', why: 'Adjetivo dá característica ao substantivo: "peludo" caracteriza o cachorro!' },
    { id: 'ph4-3', emoji: '🧠', q: 'Em um texto informativo, qual é o melhor jeito de resumir uma página?', opts: ['Destacar a ideia principal com suas próprias palavras', 'Copiar todas as palavras sem ler', 'Escrever só a primeira frase'], ans: 'Destacar a ideia principal com suas próprias palavras', why: 'Resumir é capturar o essencial entendendo o sentido global!' },
    { id: 'ph4-4', emoji: '✏️', q: 'Em "As estrelas brilham no céu", qual é o substantivo?', opts: ['estrelas', 'brilham', 'no'], ans: 'estrelas', why: 'Substantivo dá nome aos seres e coisas: estrelas!' },
    { id: 'ph4-5', emoji: '🔗', q: 'Qual conectivo indica OPOSIÇÃO de ideia entre duas frases?', opts: ['mas / porém', 'e / também', 'porque'], ans: 'mas / porém', why: '"Mas" e "porém" ligam ideias contrastantes!' },
    { id: 'ph4-6', emoji: '💬', q: 'Qual sinal abre a fala de um personagem em um diálogo?', opts: ['Travessão (—)', 'Ponto final (.)', 'Vírgula (,)'], ans: 'Travessão (—)', why: 'O travessão (—) marca quando um personagem começa a falar!' }
  ]
};

function generatePhonicsQuizQuestions(level = 2, count = 3, seenSet = new Set()) {
  const key = `level${Math.min(4, Math.max(1, level))}`;
  const bank = PHONICS_BANK[key] || PHONICS_BANK.level2;
  const fresh = bank.filter(item => !seenSet.has(item.id));
  const pool = [...fresh.sort(() => Math.random() - 0.5), ...bank.filter(item => seenSet.has(item.id)).sort(() => Math.random() - 0.5)];
  return pool.slice(0, count).map(item => ({
    qId: item.id,
    sceneHTML: `<div class="visual-scene"><span class="scene-item">${item.emoji}</span></div>`,
    q: item.q,
    qLang: 'pt-BR',
    options: item.opts.map(o => ({ text: o, speak: o, lang: 'pt-BR' })),
    correctText: item.ans,
    why: item.why
  }));
}

/* ================= MOTOR PROCEDURAL DE MATEMÁTICA & LÓGICA (INFINITO, 0 TOKENS!) ================= */
function generateMathQuizQuestions(level = 2, count = 3) {
  const out = [];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  for (let i = 0; i < count; i++) {
    if (level === 1) {
      const n = rand(3, 8);
      const emojis = ['🍎', '⭐', '🌸', '🦆', '🍓'];
      const em = emojis[rand(0, emojis.length - 1)];
      const wrong1 = n + 1;
      const wrong2 = Math.max(1, n - 1);
      out.push({
        qId: `m1-${n}-${i}`,
        sceneHTML: `<div class="visual-scene"><span class="scene-item">${em.repeat(n)}</span></div>`,
        q: `Conte com o dedinho! Quantas figuras aparecem aqui?`,
        qLang: 'pt-BR',
        options: [
          { text: `${n}`, speak: `${n}`, lang: 'pt-BR' },
          { text: `${wrong1}`, speak: `${wrong1}`, lang: 'pt-BR' },
          { text: `${wrong2}`, speak: `${wrong2}`, lang: 'pt-BR' }
        ],
        correctText: `${n}`,
        why: `Contando uma por uma, temos exatamente ${n}!`
      });
    } else if (level === 2) {
      if (i % 3 === 0) {
        // Troco real até R$ 30 / R$ 50
        const note = rand(0, 1) ? 20 : 30;
        const cost = rand(7, note - 3);
        const change = note - cost;
        out.push({
          qId: `m2-ch-${note}-${cost}`,
          sceneHTML: `<div class="visual-scene"><span class="scene-item">💵 R$ ${note} − 🛒 R$ ${cost}</span></div>`,
          q: `Você comprou algo de R$ ${cost} e pagou com R$ ${note}. Quanto volta de troco?`,
          qLang: 'pt-BR',
          options: [
            { text: `R$ ${change}`, speak: `${change} reais`, lang: 'pt-BR' },
            { text: `R$ ${change + 2}`, speak: `${change + 2} reais`, lang: 'pt-BR' },
            { text: `R$ ${Math.max(1, change - 1)}`, speak: `${Math.max(1, change - 1)} reais`, lang: 'pt-BR' }
          ],
          correctText: `R$ ${change}`,
          why: `De ${cost} até ${note} faltam R$ ${change} (${cost} + ${change} = ${note})!`
        });
      } else if (i % 3 === 1) {
        // Multiplicação inicial (grupos iguais)
        const groups = rand(2, 5);
        const each = rand(2, 5);
        const ans = groups * each;
        out.push({
          qId: `m2-mul-${groups}x${each}`,
          sceneHTML: `<div class="visual-scene"><span class="scene-item">📦 × ${groups} (com ${each} ⭐ cada)</span></div>`,
          q: `Existem ${groups} caixas e cada caixa tem ${each} estrelas. Quantas estrelas há no total?`,
          qLang: 'pt-BR',
          options: [
            { text: `${ans} estrelas`, speak: `${ans} estrelas`, lang: 'pt-BR' },
            { text: `${groups + each} estrelas`, speak: `${groups + each} estrelas`, lang: 'pt-BR' },
            { text: `${ans + each} estrelas`, speak: `${ans + each} estrelas`, lang: 'pt-BR' }
          ],
          correctText: `${ans} estrelas`,
          why: `${groups} grupos de ${each} dá ${groups} × ${each} = ${ans}!`
        });
      } else {
        // Sequência lógica
        const step = [2, 3, 5][rand(0, 2)];
        const start = rand(1, 5) * step;
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const ans = start + step * 4;
        out.push({
          qId: `m2-seq-${start}-${step}`,
          sceneHTML: `<div class="visual-scene"><span class="scene-item">${seq.join(' , ')} , ❓</span></div>`,
          q: `Descubra o padrão! Qual é o próximo número da sequência?`,
          qLang: 'pt-BR',
          options: [
            { text: `${ans}`, speak: `${ans}`, lang: 'pt-BR' },
            { text: `${ans + 1}`, speak: `${ans + 1}`, lang: 'pt-BR' },
            { text: `${ans - 2}`, speak: `${ans - 2}`, lang: 'pt-BR' }
          ],
          correctText: `${ans}`,
          why: `A regra secreta soma +${step} a cada passo: ${seq[3]} + ${step} = ${ans}!`
        });
      }
    } else if (level === 3) {
      if (i % 2 === 0) {
        const a = rand(6, 9), b = rand(4, 9), ans = a * b;
        out.push({
          qId: `m3-tab-${a}x${b}`,
          sceneHTML: `<div class="visual-scene"><span class="scene-item">🧮 ${a} × ${b} = ❓</span></div>`,
          q: `Quanto é ${a} × ${b}?`,
          qLang: 'pt-BR',
          options: [
            { text: `${ans}`, speak: `${ans}`, lang: 'pt-BR' },
            { text: `${ans + a}`, speak: `${ans + a}`, lang: 'pt-BR' },
            { text: `${ans - b}`, speak: `${ans - b}`, lang: 'pt-BR' }
          ],
          correctText: `${ans}`,
          why: `${a} × ${b} = ${ans}!`
        });
      } else {
        const div = rand(3, 6), quo = rand(4, 9), tot = div * quo;
        out.push({
          qId: `m3-div-${tot}/${div}`,
          sceneHTML: `<div class="visual-scene"><span class="scene-item">🍕 ${tot} ÷ ${div} = ❓</span></div>`,
          q: `Se dividirmos ${tot} figurinhas igualmente entre ${div} amigos, quantas cada amigo recebe?`,
          qLang: 'pt-BR',
          options: [
            { text: `${quo} figurinhas`, speak: `${quo} figurinhas`, lang: 'pt-BR' },
            { text: `${quo + 2} figurinhas`, speak: `${quo + 2} figurinhas`, lang: 'pt-BR' },
            { text: `${Math.max(1, quo - 1)} figurinhas`, speak: `${Math.max(1, quo - 1)} figurinhas`, lang: 'pt-BR' }
          ],
          correctText: `${quo} figurinhas`,
          why: `${div} × ${quo} = ${tot}, então ${tot} ÷ ${div} = ${quo}!`
        });
      }
    } else {
      // Nível 4: Porcentagem e lógica de dados
      const pct = [10, 25, 50][rand(0, 2)];
      const base = pct === 25 ? [40, 80, 120][rand(0, 2)] : [60, 80, 100, 200][rand(0, 3)];
      const ans = Math.round((base * pct) / 100);
      out.push({
        qId: `m4-pct-${pct}-${base}`,
        sceneHTML: `<div class="visual-scene"><span class="scene-item">🏷️ ${pct}% de R$ ${base}</span></div>`,
        q: `Um jogo custa R$ ${base} e está com ${pct}% de desconto. Quantos reais é esse desconto?`,
        qLang: 'pt-BR',
        options: [
          { text: `R$ ${ans}`, speak: `${ans} reais`, lang: 'pt-BR' },
          { text: `R$ ${ans + 5}`, speak: `${ans + 5} reais`, lang: 'pt-BR' },
          { text: `R$ ${Math.max(2, ans - 4)}`, speak: `${Math.max(2, ans - 4)} reais`, lang: 'pt-BR' }
        ],
        correctText: `R$ ${ans}`,
        why: `${pct}% de ${base} equivale a R$ ${ans}!`
      });
    }
  }
  return out;
}

/* ================= TRILHAS COMPLETAS: LEITURA, LÓGICA, CIÊNCIAS & MUNDO DIGITAL (NÍVEIS 1–4) ================= */
function buildCoreLessonsV9() {
  return [
    /* ========== LEITURA & ESCRITA (NÍVEIS 1–4) ========== */
    {
      id: 'lei-1-1', world: 'leitura', level: 1, order: 1,
      subtopic: 'Rimas & Sons', skillTag: 'Consciência Fonológica',
      title: 'Brincadeira das Rimas', emoji: '🎵', sceneEmoji: '🐱 Gato • 🦆 Pato',
      proceduralType: 'phonics1',
      concept: { title: 'Palavras com final igual fazem RIMA!', text: 'Ouça o finalzinho: GATO rima com PATO! MÃO rima com PÃO! BOLA rima com COLA!', speak: 'Palavras que terminam com o mesmo som fazem rima! Gato rima com pato, e mão rima com pão!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Qual figura RIMA com GATO?',
        clues: [{ label: '🔊 Ouvir Pista', speak: 'Termina com ato! Gato rima com...', lang: 'pt-BR' }],
        candidates: [
          { id: 'r1', emoji: '🦆', label: 'Pato', speak: 'Pato', lang: 'pt-BR', correct: true },
          { id: 'r2', emoji: '☀️', label: 'Sol', speak: 'Sol', lang: 'pt-BR', correct: false },
          { id: 'r3', emoji: '🌸', label: 'Flor', speak: 'Flor', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: []
    },
    {
      id: 'lei-1-2', world: 'leitura', level: 1, order: 2,
      subtopic: 'Histórias em Ordem', skillTag: 'Começo, Meio e Fim',
      title: 'Começo, Meio e Fim', emoji: '📖', sceneEmoji: '🛁 → 📖 → 😴',
      concept: { title: 'Toda história tem ordem certinha!', text: 'Primeiro acontece o começo, depois o meio, e por último o final da história!', speak: 'Toda história tem começo, meio e fim! Vamos colocar os momentos na ordem certa!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Coloque a história da noite em ordem (1º → 2º → 3º):',
        steps: [
          { id: 'h1', order: 1, emoji: '🛁', text: 'Tomar banho quentinho', speak: 'Tomar banho quentinho', lang: 'pt-BR' },
          { id: 'h2', order: 2, emoji: '📖', text: 'Ouvir uma historinha', speak: 'Ouvir uma historinha', lang: 'pt-BR' },
          { id: 'h3', order: 3, emoji: '😴', text: 'Dormir na caminha', speak: 'Dormir na caminha', lang: 'pt-BR' }
        ]
      },
      quizPool: [
        { qId: 'l12-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🥚 🐣 🐔</span></div>', q: 'O que acontece PRIMEIRO quando nasce um pintinho?', qLang: 'pt-BR', options: [{ text: '🥚 Ovinho no ninho', speak: 'Ovinho no ninho', lang: 'pt-BR' }, { text: '🐔 Galinha crescida', speak: 'Galinha crescida', lang: 'pt-BR' }], correctText: '🥚 Ovinho no ninho', why: 'Tudo começa no ovinho!' },
        { qId: 'l12-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🌱 🌧️ 🌸</span></div>', q: 'O que acontece POR ÚLTIMO quando plantamos uma semente?', qLang: 'pt-BR', options: [{ text: '🌸 A florzinha nasce', speak: 'A florzinha nasce', lang: 'pt-BR' }, { text: '🌱 Plantar a semente', speak: 'Plantar a semente', lang: 'pt-BR' }], correctText: '🌸 A florzinha nasce', why: 'A florzinha desabrocha no final!' }
      ]
    },
    {
      id: 'lei-2-1', world: 'leitura', level: 2, order: 1,
      subtopic: 'Sílabas & Dígrafos', skillTag: 'Alfabetização Forte (CH, LH, NH)',
      title: 'Código das Sílabas & Dígrafos', emoji: '🔍', sceneEmoji: '👏 CHO - CO - LA - TE',
      proceduralType: 'phonics2',
      concept: { title: 'Palmas nas sílabas + Dígrafos!', text: 'Cada palma é uma sílaba! E duas letras juntas formando UM som (CH em chave, LH em abelha, NH em galinha) são dígrafos.', speak: 'Cada palma é uma sílaba! E quando duas letras fazem um único som, como em chave, abelha e galinha, temos um dígrafo!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Monte a palavra CHOCOLATE na ordem certa:',
        steps: [
          { id: 'ch1', order: 1, emoji: '👏', text: '1º pedaço: CHO', speak: 'primeira sílaba: chô', lang: 'pt-BR' },
          { id: 'ch2', order: 2, emoji: '👏', text: '2º pedaço: CO', speak: 'segunda sílaba: cô', lang: 'pt-BR' },
          { id: 'ch3', order: 3, emoji: '👏', text: '3º pedaço: LA-TE', speak: 'final da palavra: lá te', lang: 'pt-BR' }
        ]
      },
      quizPool: []
    },
    {
      id: 'lei-2-2', world: 'leitura', level: 2, order: 2,
      subtopic: 'Interpretação & Pontuação', skillTag: 'Leitura Compreensiva (. ? !)',
      title: 'Detetive de Histórias & Pontuação', emoji: '🕵️‍♀️', sceneEmoji: '📖 . ? !',
      proceduralType: 'phonics2',
      concept: { title: 'Leia fazendo 3 perguntas + use . ? !', text: 'Quem é o personagem? Onde acontece? Como resolveu o problema? E lembre: (?) pergunta, (!) emoção, (.) afirmação!', speak: 'Bons leitores descobrem quem, onde e como o problema foi resolvido — e usam a pontuação certa!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Ouça a frase e escolha qual sinal de pontuação vai no final:',
        clues: [{ label: '🔊 Ouvir a Frase', speak: 'Qual é o seu animal favorito?', lang: 'pt-BR' }],
        candidates: [
          { id: 'p1', emoji: '❓', label: 'Interrogação (?)', speak: 'Ponto de interrogação', lang: 'pt-BR', correct: true },
          { id: 'p2', emoji: '⚫', label: 'Ponto Final (.)', speak: 'Ponto final', lang: 'pt-BR', correct: false },
          { id: 'p3', emoji: '❗', label: 'Exclamação (!)', speak: 'Ponto de exclamação', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: []
    },
    {
      id: 'lei-3-1', world: 'leitura', level: 3, order: 1,
      subtopic: 'Ortografia & Sinônimos', skillTag: '3º–4º Ano Particular',
      title: 'Ortografia Forte (RR, SS, Ç) & Sinônimos', emoji: '✍️', sceneEmoji: '🚗 RR • 🐦 SS • 🍎 Ç',
      proceduralType: 'phonics3',
      concept: { title: 'Segredos da escrita nota 10!', text: 'Entre vogais, o som forte usa RR (carro) e SS (pássaro). Sinônimos têm sentido parecido (alegre/feliz); antônimos são contrários (quente/frio)!', speak: 'Entre vogais usamos dois erres em carro e dois esses em pássaro!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Qual palavra é o ANTÔNIMO (contrário) de RÁPIDO?',
        clues: [{ label: '🔊 Dica', speak: 'Antônimo é o oposto: uma tartaruga anda...', lang: 'pt-BR' }],
        candidates: [
          { id: 'o1', emoji: '🐢', label: 'Devagar / Lento', speak: 'Devagar ou lento', lang: 'pt-BR', correct: true },
          { id: 'o2', emoji: '⚡', label: 'Veloz', speak: 'Veloz', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: []
    },
    {
      id: 'lei-4-1', world: 'leitura', level: 4, order: 1,
      subtopic: 'Leitura Crítica & Gramática', skillTag: '5º Ano Excelência',
      title: 'Verbos, Adjetivos & Resumo Inteligente', emoji: '📚', sceneEmoji: '🏃 Verbo • 🌟 Adjetivo',
      proceduralType: 'phonics4',
      concept: { title: 'Dominando a estrutura do texto!', text: 'Verbos indicam ações (correr, criar), adjetivos dão qualidades (brilhante, veloz) e bons leitores resumem ideias com as próprias palavras.', speak: 'Verbos mostram ações e adjetivos dão características às palavras!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Em "A cientista inventou um robô inteligente", qual é o VERBO?',
        clues: [{ label: '🔊 Dica', speak: 'Procure a palavra que mostra a ação feita pela cientista!', lang: 'pt-BR' }],
        candidates: [
          { id: 'v1', emoji: '⚡', label: 'inventou', speak: 'inventou', lang: 'pt-BR', correct: true },
          { id: 'v2', emoji: '🤖', label: 'robô', speak: 'robô', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: []
    },

    /* ========== NÚMEROS & LÓGICA (NÍVEIS 1–4) ========== */
    {
      id: 'log-1-1', world: 'logica', level: 1, order: 1,
      subtopic: 'Contagem & Formas', skillTag: 'Infantil 4–5 Forte',
      title: 'Contando Estrelas & Formas Mágicas', emoji: '⭐', sceneEmoji: '🟡 🔺 🟦 ⭐',
      proceduralType: 'math1',
      concept: { title: 'Contar apontando + Formas ao redor!', text: 'Apontamos um objeto para cada número! Círculo é redondinho como o sol; Triângulo tem 3 pontinhas como uma fatia de pizza!', speak: 'Vamos contar apontando um de cada vez e descobrir o círculo, o quadrado e o triângulo!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Qual forma tem 3 pontinhas igual a uma fatia de pizza?',
        clues: [{ label: '🔊 Ouvir Dica', speak: 'Tem três lados e três pontinhas!', lang: 'pt-BR' }],
        candidates: [
          { id: 'f1', emoji: '🔺', label: 'Triângulo', speak: 'Triângulo', lang: 'pt-BR', correct: true },
          { id: 'f2', emoji: '🟡', label: 'Círculo', speak: 'Círculo', lang: 'pt-BR', correct: false },
          { id: 'f3', emoji: '🟦', label: 'Quadrado', speak: 'Quadrado', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: []
    },
    {
      id: 'log-1-2', world: 'logica', level: 1, order: 2,
      subtopic: 'Quem Não Pertence?', skillTag: 'Classificação & Lógica',
      title: 'Descobrir o Intruso', emoji: '🧩', sceneEmoji: '🍓 🍌 ⚽',
      concept: { title: 'Agrupar o que combina!', text: 'Frutas combinam com frutas; brinquedos combinam com brinquedos! Olhando bem, achamos quem é diferente!', speak: 'Quando olhamos um grupo de coisas parecidas, descobrimos rapidinho qual é o intruso!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Toque na figura que NÃO é uma fruta:',
        clues: [{ label: '🔊 Ouvir Pista', speak: 'Duas figuras são frutas de comer e uma é um brinquedo!', lang: 'pt-BR' }],
        candidates: [
          { id: 'i1', emoji: '⚽', label: 'Bola', speak: 'Bola', lang: 'pt-BR', correct: true },
          { id: 'i2', emoji: '🍓', label: 'Morango', speak: 'Morango', lang: 'pt-BR', correct: false },
          { id: 'i3', emoji: '🍌', label: 'Banana', speak: 'Banana', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'lg12-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🐟 🐶 🐱</span></div>', q: 'Qual bichinho vive NADANDO na água?', qLang: 'pt-BR', options: [{ text: '🐟 Peixinho', speak: 'Peixinho', lang: 'pt-BR' }, { text: '🐶 Cachorro', speak: 'Cachorro', lang: 'pt-BR' }], correctText: '🐟 Peixinho', why: 'O peixinho nada na água!' },
        { qId: 'lg12-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🚗 🚌 🍎</span></div>', q: 'Entre Carro, Ônibus e Maçã, qual NÃO é um transporte?', qLang: 'pt-BR', options: [{ text: '🍎 Maçã', speak: 'Maçã', lang: 'pt-BR' }, { text: '🚗 Carro', speak: 'Carro', lang: 'pt-BR' }], correctText: '🍎 Maçã', why: 'A maçã é fruta!' }
      ]
    },
    {
      id: 'log-2-1', world: 'logica', level: 2, order: 1,
      subtopic: 'Dinheiro, Troco & Multiplicação', skillTag: '2º Ano Particular Forte',
      title: 'Troco Inteligente & Grupos Iguais', emoji: '🪙', sceneEmoji: '💵 R$ 30 • 🧮 3 × 4',
      proceduralType: 'math2',
      concept: { title: 'Troco de cabeça + Multiplicar rápido!', text: 'Para achar o troco, conte quanto falta do preço até a nota! E multiplicar é somar grupos iguais bem rápido (3 grupos de 4 = 12)!', speak: 'Para calcular troco, conte quanto falta do preço até a nota! E multiplicar é somar grupos iguais!' },
      chunks: [],
      practice: {
        type: 'budget', prompt: 'Escolha exatamente 3 itens da padaria gastando até R$ 30:',
        maxBudget: 30, requiredCount: 3,
        items: [
          { id: 'pq', label: '🧀 Pão de Queijo', price: 11 },
          { id: 'bc', label: '🥕 Bolo Cenoura', price: 14 },
          { id: 'sl', label: '🍊 Suco Natural', price: 8 },
          { id: 'pf', label: '🥖 Pão Francês', price: 6 },
          { id: 'tt', label: '🥧 Torta Especial', price: 18 }
        ]
      },
      quizPool: []
    },
    {
      id: 'log-2-2', world: 'logica', level: 2, order: 2,
      subtopic: 'Pensamento Crítico', skillTag: 'WEF 2030: Fato × Opinião',
      title: 'Fato vs. Opinião & Padrões', emoji: '🧠', sceneEmoji: '🔍 Fato Provado × 💭 Opinião',
      concept: { title: 'Checar provas é um superpoder!', text: 'FATO é o que podemos provar e medir ("Triângulo tem 3 lados"). OPINIÃO é gosto pessoal ("Roxo é a cor mais bonita").', speak: 'Fato é algo que podemos provar para todo mundo; opinião depende do gosto de cada pessoa!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Qual das frases abaixo é um FATO comprovado?',
        clues: [{ label: '🔊 Dica', speak: 'Um fato é verdadeiro para todo mundo e pode ser medido!', lang: 'pt-BR' }],
        candidates: [
          { id: 'ft1', emoji: '🔺', label: 'Um triângulo tem 3 lados', speak: 'Um triângulo tem três lados', lang: 'pt-BR', correct: true },
          { id: 'ft2', emoji: '🍦', label: 'Sorvete de chocolate é o melhor', speak: 'Sorvete de chocolate é o melhor', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'lg22-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">📅 7 dias</span></div>', q: 'Qual destas frases é uma OPINIÃO?', qLang: 'pt-BR', options: [{ text: 'Gatos são mais fofos que cachorros', speak: 'Gatos são mais fofos que cachorros', lang: 'pt-BR' }, { text: 'Uma semana tem 7 dias', speak: 'Uma semana tem sete dias', lang: 'pt-BR' }, { text: 'Plantas precisam de água', speak: 'Plantas precisam de água', lang: 'pt-BR' }], correctText: 'Gatos são mais fofos que cachorros', why: 'Achar mais fofo é gosto pessoal (opinião)!' },
        { qId: 'lg22-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🍕 Metade de 8</span></div>', q: 'Uma pizza tem 8 fatias. Metade da pizza são quantas fatias?', qLang: 'pt-BR', options: [{ text: '4 fatias', speak: 'Quatro fatias', lang: 'pt-BR' }, { text: '2 fatias', speak: 'Duas fatias', lang: 'pt-BR' }, { text: '6 fatias', speak: 'Seis fatias', lang: 'pt-BR' }], correctText: '4 fatias', why: 'Metade divide em 2 partes iguais: 8 ÷ 2 = 4!' }
      ]
    },
    {
      id: 'log-3-1', world: 'logica', level: 3, order: 1,
      subtopic: 'Tabuada & Divisão', skillTag: '3º–4º Ano Particular',
      title: 'Desafio da Tabuada & Divisão Exata', emoji: '🧮', sceneEmoji: '✖️ ➗ Relógio & Problemas',
      proceduralType: 'math3',
      concept: { title: 'Multiplicação e Divisão são irmãs!', text: 'Se 6 × 4 = 24, então 24 dividido por 4 dá 6! Saber a tabuada acelera todas as contas da vida.', speak: 'Multiplicação e divisão são operações irmãs! Vamos treinar novos desafios!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Ordene como resolver um problema de 2 etapas:',
        steps: [
          { id: 'p1', order: 1, emoji: '👀', text: 'Ler os dados e entender a pergunta', speak: 'Ler os dados e entender a pergunta', lang: 'pt-BR' },
          { id: 'p2', order: 2, emoji: '🧮', text: 'Fazer a 1ª conta e depois a 2ª conta', speak: 'Fazer a primeira conta e depois a segunda conta', lang: 'pt-BR' },
          { id: 'p3', order: 3, emoji: '✅', text: 'Conferir se o resultado faz sentido', speak: 'Conferir se o resultado faz sentido', lang: 'pt-BR' }
        ]
      },
      quizPool: []
    },
    {
      id: 'log-4-1', world: 'logica', level: 4, order: 1,
      subtopic: 'Porcentagem & Dados', skillTag: '5º Ano + Big Data Infantil',
      title: 'Porcentagens, Descontos & Gráficos', emoji: '📊', sceneEmoji: '🏷️ 50% = Metade • 25% = 1/4',
      proceduralType: 'math4',
      concept: { title: 'Porcentagem na vida real!', text: '50% é sempre METADE! 25% é a metade da metade (um quarto)! 10% basta dividir por 10 (tirar um zero)!', speak: 'Cinquenta por cento é sempre metade, e dez por cento é dividir por dez!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Um livro de R$ 40 tem 50% de desconto. Quanto você vai pagar?',
        clues: [{ label: '🔊 Dica', speak: 'Cinquenta por cento significa exatamente a metade do preço!', lang: 'pt-BR' }],
        candidates: [
          { id: 'pc1', emoji: '💵', label: 'R$ 20', speak: 'Vinte reais', lang: 'pt-BR', correct: true },
          { id: 'pc2', emoji: '💵', label: 'R$ 30', speak: 'Trinta reais', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: []
    },

    /* ========== CIÊNCIAS & INVENÇÕES (NÍVEIS 1–4) ========== */
    {
      id: 'cie-1-1', world: 'ciencias', level: 1, order: 1,
      subtopic: 'Natureza & Plantas', skillTag: 'Curiosidade Científica',
      title: 'Da Semente à Florzinha', emoji: '🌸', sceneEmoji: '🌱 + 💧 + ☀️ = 🌸',
      concept: { title: 'Do que a plantinha precisa?', text: 'Plantinhas são seres vivos: precisam de terra, aguinha e luz do sol para crescer fortes!', speak: 'Para uma sementinha virar flor, ela precisa de terra, aguinha e luz do sol!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Coloque em ordem como cresce a florzinha:',
        steps: [
          { id: 'fl1', order: 1, emoji: '🌱', text: 'Plantar a sementinha', speak: 'Plantar a sementinha', lang: 'pt-BR' },
          { id: 'fl2', order: 2, emoji: '🌧️', text: 'Regar com aguinha', speak: 'Regar com aguinha', lang: 'pt-BR' },
          { id: 'fl3', order: 3, emoji: '🌸', text: 'A florzinha nasce!', speak: 'A florzinha nasce', lang: 'pt-BR' }
        ]
      },
      quizPool: [
        { qId: 'c11-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🌱❓</span></div>', q: 'O que ajuda a plantinha a crescer forte?', qLang: 'pt-BR', options: [{ text: '💧 Água e ☀️ Sol', speak: 'Água e sol', lang: 'pt-BR' }, { text: '👟 Sapato e ⚽ Bola', speak: 'Sapato e bola', lang: 'pt-BR' }], correctText: '💧 Água e ☀️ Sol', why: 'Água e sol alimentam a planta!' },
        { qId: 'c11-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">💙 + 💛 = ❓</span></div>', q: 'Misturando tinta AZUL com AMARELA, qual cor nasce?', qLang: 'pt-BR', options: [{ text: '🐸 Verde', speak: 'Verde', lang: 'pt-BR' }, { text: '🦩 Rosa', speak: 'Rosa', lang: 'pt-BR' }], correctText: '🐸 Verde', why: 'Azul + Amarelo sempre forma Verde!' }
      ]
    },
    {
      id: 'cie-2-1', world: 'ciencias', level: 2, order: 1,
      subtopic: 'Engenharia & Estruturas', skillTag: 'Inovação & Triângulos',
      title: 'Engenharia de Pontes & Triângulos', emoji: '🌉', sceneEmoji: '📐 🔺 Força nas Pontes',
      concept: { title: 'Por que pontes usam triângulos?', text: 'O triângulo trava os três lados e divide o peso sem entortar — por isso é a forma mais forte da engenharia!', speak: 'O triângulo é a forma mais forte da engenharia porque divide o peso pelos três lados!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Ordene os passos da ponte de papel forte:',
        steps: [
          { id: 'pt1', order: 1, emoji: '📚', text: 'Colocar dois livros como pilares', speak: 'Colocar dois livros como pilares', lang: 'pt-BR' },
          { id: 'pt2', order: 2, emoji: '📐', text: 'Dobrar a folha em sanfona (triângulos)', speak: 'Dobrar a folha em sanfona formando triângulos', lang: 'pt-BR' },
          { id: 'pt3', order: 3, emoji: '🚗', text: 'Testar o peso com um carrinho', speak: 'Testar o peso com um carrinho', lang: 'pt-BR' }
        ]
      },
      quizPool: [
        { qId: 'c21-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🌉 🔺</span></div>', q: 'Por que dobrar o papel em sanfona deixou a ponte mais forte?', qLang: 'pt-BR', options: [{ text: 'Criou triângulos que dividem o peso', speak: 'Criou triângulos que dividem o peso', lang: 'pt-BR' }, { text: 'Mudou a cor da folha', speak: 'Mudou a cor da folha', lang: 'pt-BR' }], correctText: 'Criou triângulos que dividem o peso', why: 'Cada dobra cria triângulos resistentes!' },
        { qId: 'c21-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🚢 🌊</span></div>', q: 'Por que um navio de ferro flutua no mar?', qLang: 'pt-BR', options: [{ text: 'Tem muito ar dentro e formato oco de barco', speak: 'Tem muito ar dentro e formato oco de barco', lang: 'pt-BR' }, { text: 'Porque o ferro não pesa nada', speak: 'Porque o ferro não pesa nada', lang: 'pt-BR' }], correctText: 'Tem muito ar dentro e formato oco de barco', why: 'O ar preso no casco reduz a densidade total!' }
      ]
    },
    {
      id: 'cie-2-2', world: 'ciencias', level: 2, order: 2,
      subtopic: 'Ciclo da Água', skillTag: 'Natureza & Causa-Efeito',
      title: 'A Viagem da Gotinha (Ciclo da Água)', emoji: '🌦️', sceneEmoji: '☀️ → ☁️ → 🌧️',
      concept: { title: 'De onde vem a chuva?', text: 'O Sol esquenta a água que sobe como vapor (evaporação), esfria lá no alto formando nuvens (condensação) e cai como chuva!', speak: 'O sol esquenta a água, ela sobe como vapor, forma as nuvens e volta como chuva!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Ordene a viagem da gotinha (1º → 2º → 3º):',
        steps: [
          { id: 'ag1', order: 1, emoji: '☀️', text: 'Sol esquenta e a água evapora', speak: 'O sol esquenta e a água evapora', lang: 'pt-BR' },
          { id: 'ag2', order: 2, emoji: '☁️', text: 'Vapor esfria e forma nuvens', speak: 'O vapor esfria e forma nuvens', lang: 'pt-BR' },
          { id: 'ag3', order: 3, emoji: '🌧️', text: 'Nuvem fica pesada e chove', speak: 'A nuvem fica pesada e chove', lang: 'pt-BR' }
        ]
      },
      quizPool: [
        { qId: 'c22-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">☁️❓</span></div>', q: 'Do que são feitas as nuvens no céu?', qLang: 'pt-BR', options: [{ text: 'Milhões de gotinhas de água no ar frio', speak: 'Milhões de gotinhas de água no ar frio', lang: 'pt-BR' }, { text: 'Algodão doce gigante', speak: 'Algodão doce gigante', lang: 'pt-BR' }], correctText: 'Milhões de gotinhas de água no ar frio', why: 'Condensação do vapor em gotinhas!' }
      ]
    },
    {
      id: 'cie-3-1', world: 'ciencias', level: 3, order: 1,
      subtopic: 'Sistema Solar & Energia', skillTag: '3º–4º Ano Particular',
      title: 'Planetas, Órbitas & Energia Limpa', emoji: '🪐', sceneEmoji: '☀️ 🌍 🪐 🔋',
      concept: { title: 'A Terra gira ao redor do Sol!', text: 'A Terra dá uma volta em si mesma em 24h (criando dia e noite!) e uma volta completa ao redor do Sol em 365 dias (1 ano)!', speak: 'A Terra gira em torno de si mesma formando o dia e a noite, e ao redor do Sol formando o ano!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'O que causa o DIA e a NOITE na Terra?',
        clues: [{ label: '🔊 Dica', speak: 'Enquanto um lado da Terra recebe luz do Sol, o outro lado fica no escuro!', lang: 'pt-BR' }],
        candidates: [
          { id: 'so1', emoji: '🌍🔄', label: 'A Terra girar em torno de si mesma (rotação)', speak: 'A Terra girar em torno de si mesma', lang: 'pt-BR', correct: true },
          { id: 'so2', emoji: '💡', label: 'Alguém apagar o Sol à noite', speak: 'Alguém apagar o Sol à noite', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'c31-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">☀️💨🌊</span></div>', q: 'Qual destas é uma fonte de energia LIMPA e renovável?', qLang: 'pt-BR', options: [{ text: '☀️ Energia solar e dos ventos', speak: 'Energia solar e dos ventos', lang: 'pt-BR' }, { text: '💨 Fumaça de carvão', speak: 'Fumaça de carvão', lang: 'pt-BR' }], correctText: '☀️ Energia solar e dos ventos', why: 'Sol e vento se renovam sem poluir o ar!' }
      ]
    },
    {
      id: 'cie-4-1', world: 'ciencias', level: 4, order: 1,
      subtopic: 'Método Científico & Forças', skillTag: '5º Ano Excelência',
      title: 'Experimentos Justos (Variáveis) & Ímãs', emoji: '🧲', sceneEmoji: '🧲 N ↔ S • 🧪 Variável',
      concept: { title: 'Como fazer um experimento científico justo?', text: 'Para descobrir o que realmente funcionou, mudamos APENAS 1 variável por vez mantendo todo o resto igual!', speak: 'Em um experimento científico justo, mudamos apenas uma coisa por vez para ter certeza da causa!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Você quer testar se uma planta cresce mais no Sol ou na sombra. O que deve manter IGUAL nos dois vasos?',
        clues: [{ label: '🔊 Dica', speak: 'Só a luz muda! Todo o resto precisa ser igual para o teste ser justo.', lang: 'pt-BR' }],
        candidates: [
          { id: 'vr1', emoji: '⚖️', label: 'Mesma quantidade de água e mesma terra', speak: 'Mesma quantidade de água e mesma terra', lang: 'pt-BR', correct: true },
          { id: 'vr2', emoji: '🔀', label: 'Mudar água, vaso e semente ao mesmo tempo', speak: 'Mudar água, vaso e semente ao mesmo tempo', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'c41-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🧲 📎</span></div>', q: 'Qual material é fortemente atraído por um ímã?', qLang: 'pt-BR', options: [{ text: '📎 Clipe de ferro/aço', speak: 'Clipe de ferro ou aço', lang: 'pt-BR' }, { text: '🪵 Palito de madeira', speak: 'Palito de madeira', lang: 'pt-BR' }], correctText: '📎 Clipe de ferro/aço', why: 'Ímãs atraem metais ferromagnéticos como ferro e aço!' }
      ]
    },

    /* ========== MUNDO DIGITAL & EMOÇÕES — WEF 2030 (NÍVEIS 1–4) ========== */
    {
      id: 'fut-1-1', world: 'futuro', level: 1, order: 1,
      subtopic: 'Robozinho & Emoções', skillTag: 'WEF 2030 Lúdico',
      title: 'O Caminho do Robozinho & Calma', emoji: '🤖', sceneEmoji: '🤖 1º → 2º → 3º • 💛',
      concept: { title: 'Robôs seguem passos + Respiração da Flor!', text: 'Robôs precisam de comandos em ordem! E quando ficamos tristes ou bravos, cheiramos a florzinha e sopramos a velinha para acalmar!', speak: 'Robozinhos seguem seus comandos na ordem certa! E para acalmar o coração, cheiramos a florzinha e sopramos a velinha!' },
      chunks: [],
      practice: {
        type: 'sequence', prompt: 'Comande o Robozinho para sair na chuva:',
        steps: [
          { id: 'rb1', order: 1, emoji: '🌧️', text: 'Ver a chuva na janela', speak: 'Ver a chuva na janela', lang: 'pt-BR' },
          { id: 'rb2', order: 2, emoji: '🧥', text: 'Vestir a capa', speak: 'Vestir a capa', lang: 'pt-BR' },
          { id: 'rb3', order: 3, emoji: '☂️', text: 'Abrir o guarda-chuva', speak: 'Abrir o guarda-chuva', lang: 'pt-BR' }
        ]
      },
      quizPool: [
        { qId: 'f11-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🤖 👧🏽</span></div>', q: 'Quem dá as instruções para um robô saber o que fazer?', qLang: 'pt-BR', options: [{ text: '👧 As pessoas!', speak: 'As pessoas', lang: 'pt-BR' }, { text: '☁️ As nuvens', speak: 'As nuvens', lang: 'pt-BR' }], correctText: '👧 As pessoas!', why: 'Robôs seguem instruções criadas por pessoas!' },
        { qId: 'f11-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">🤝 💛</span></div>', q: 'O amiguinho derrubou o brinquedo e ficou triste. O que ajuda?', qLang: 'pt-BR', options: [{ text: '🤝 Dar um abraço e ajudar a montar', speak: 'Dar um abraço e ajudar a montar', lang: 'pt-BR' }, { text: '😤 Rir dele', speak: 'Rir dele', lang: 'pt-BR' }], correctText: '🤝 Dar um abraço e ajudar a montar', why: 'Empatia é cuidar e ajudar quem precisa!' }
      ]
    },
    {
      id: 'fut-2-1', world: 'futuro', level: 2, order: 1,
      subtopic: 'IA, Dados & Cibersegurança', skillTag: 'WEF 2030: IA & Escudo Digital',
      title: 'Como Pensa a IA & Escudo Digital', emoji: '🛡️', sceneEmoji: '🤖📊 Dados • 🛡️🔒 Senhas',
      concept: { title: 'IA aprende com Dados + 3 Regras do Escudo!', text: 'IA não faz mágica — aprende olhando exemplos (dados) e pode errar! E no Escudo Digital: nunca damos endereço, escola ou senha online.', speak: 'A inteligência artificial aprende por exemplos e pode errar. E no escudo digital nunca compartilhamos senhas ou endereço na internet!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Apareceu uma janela: "Clique para ganhar 10.000 moedas grátis!". O que fazer?',
        clues: [{ label: '🔊 Regra do Escudo', speak: 'Prêmios fáceis demais costumam ser armadilhas! Sempre chame um adulto.', lang: 'pt-BR' }],
        candidates: [
          { id: 'sc1', emoji: '🛡️', label: 'Não clicar e chamar papai ou mamãe', speak: 'Não clicar e chamar papai ou mamãe', lang: 'pt-BR', correct: true },
          { id: 'sc2', emoji: '🔓', label: 'Digitar a senha do celular', speak: 'Digitar a senha do celular', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'f21-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🤖🧠</span></div>', q: 'A IA deu uma resposta para um trabalho da escola. O que fazer?', qLang: 'pt-BR', options: [{ text: 'Conferir se está certa com livros ou pais', speak: 'Conferir se está certa com livros ou pais', lang: 'pt-BR' }, { text: 'Acreditar em tudo sem checar', speak: 'Acreditar em tudo sem checar', lang: 'pt-BR' }], correctText: 'Conferir se está certa com livros ou pais', why: 'Nosso pensamento crítico sempre checa a IA!' },
        { qId: 'f21-2', sceneHTML: '<div class="visual-scene"><span class="scene-item">💛🚀</span></div>', q: 'Você errou um desafio difícil. Qual frase mostra RESILIÊNCIA?', qLang: 'pt-BR', options: [{ text: 'Ainda não acertei — vou tentar de outro jeito!', speak: 'Ainda não acertei, vou tentar de outro jeito', lang: 'pt-BR' }, { text: 'Vou desistir para sempre', speak: 'Vou desistir para sempre', lang: 'pt-BR' }], correctText: 'Ainda não acertei — vou tentar de outro jeito!', why: 'Errar faz o cérebro crescer!' }
      ]
    },
    {
      id: 'fut-3-1', world: 'futuro', level: 3, order: 1,
      subtopic: 'Algoritmos & Fake News', skillTag: 'WEF 2030: Se... Então...',
      title: 'Decisões (Se... Então...) & Checar Fatos', emoji: '💻', sceneEmoji: '🔀 SE chover → ENTÃO ☂️',
      concept: { title: 'Programando decisões + Caçadora de Fake News!', text: 'Computadores usam SE... ENTÃO... para decidir! E antes de acreditar em algo na internet, checamos a fonte e quem escreveu.', speak: 'Na programação usamos Se e Então para tomar decisões! E na internet sempre checamos a fonte!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Regra do robô: "SE o sinal estiver vermelho, ENTÃO pare." O sinal ficou vermelho! O que o robô faz?',
        clues: [{ label: '🔊 Dica Lógica', speak: 'Como a condição se cumpriu, o robô executa o Então!', lang: 'pt-BR' }],
        candidates: [
          { id: 'lg1', emoji: '🛑', label: 'Para imediatamente', speak: 'Para imediatamente', lang: 'pt-BR', correct: true },
          { id: 'lg2', emoji: '🏎️', label: 'Acelera mais rápido', speak: 'Acelera mais rápido', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'f31-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">📰🔍</span></div>', q: 'Como identificar se uma notícia maluca na internet pode ser falsa?', qLang: 'pt-BR', options: [{ text: 'Verificar a fonte e pesquisar em sites confiáveis', speak: 'Verificar a fonte e pesquisar em sites confiáveis', lang: 'pt-BR' }, { text: 'Compartilhar antes de ler', speak: 'Compartilhar antes de ler', lang: 'pt-BR' }], correctText: 'Verificar a fonte e pesquisar em sites confiáveis', why: 'Checar fontes evita cair em fake news!' }
      ]
    },
    {
      id: 'fut-4-1', world: 'futuro', level: 4, order: 1,
      subtopic: 'IA Ética & Liderança', skillTag: 'WEF 2030 Avançado',
      title: 'Criando Bons Prompts & Liderança Empática', emoji: '🌟', sceneEmoji: '💬 Prompt Claro • 🤝 Liderança',
      concept: { title: 'Use a IA como copiloto, nunca para pensar no seu lugar!', text: 'Bons prompts explicam o objetivo, pedem exemplos e ajudam você a ENTENDER — enquanto criatividade, empatia e liderança são 100% humanas!', speak: 'Usamos a inteligência artificial para entender melhor, nunca para copiar sem aprender!' },
      chunks: [],
      practice: {
        type: 'deduce', prompt: 'Qual é o jeito mais inteligente de pedir ajuda a uma IA nos estudos?',
        clues: [{ label: '🔊 Dica', speak: 'O melhor uso faz o seu cérebro aprender de verdade!', lang: 'pt-BR' }],
        candidates: [
          { id: 'pr1', emoji: '🧠', label: 'Pedir para explicar passo a passo e me dar um quiz', speak: 'Pedir para explicar passo a passo e dar um quiz', lang: 'pt-BR', correct: true },
          { id: 'pr2', emoji: '📋', label: 'Copiar a resposta sem nem ler', speak: 'Copiar a resposta sem nem ler', lang: 'pt-BR', correct: false }
        ]
      },
      quizPool: [
        { qId: 'f41-1', sceneHTML: '<div class="visual-scene"><span class="scene-item">🤝🌟</span></div>', q: 'O que diferencia uma ótima líder em qualquer projeto?', qLang: 'pt-BR', options: [{ text: 'Escutar ideias, inspirar o time e assumir responsabilidade', speak: 'Escutar ideias, inspirar o time e assumir responsabilidade', lang: 'pt-BR' }, { text: 'Mandar sem ouvir ninguém', speak: 'Mandar sem ouvir ninguém', lang: 'pt-BR' }], correctText: 'Escutar ideias, inspirar o time e assumir responsabilidade', why: 'Liderança positiva combina empatia, clareza e exemplo!' }
      ]
    }
  ];
}

/* ================= RESOLUTOR DE QUESTÕES SEM REPETIÇÃO (AULAS, REVISÃO DIÁRIA & SIMULADO SEMANAL) ================= */
function getAllLessonsV9() {
  const base = [...buildLanguageLessonsV9(), ...buildCoreLessonsV9()];
  return typeof buildYearExpansionLessonsV10 === 'function'
    ? buildYearExpansionLessonsV10(base)
    : base;
}

function resolveLessonQuestions(lesson, seenSet = new Set()) {
  if (lesson.proceduralType === 'influx') return generateInfluxQuizQuestions(4, seenSet);
  if (lesson.proceduralType === 'spanish') return generateSpanishQuizQuestions(3, seenSet);
  if (lesson.proceduralType === 'phonics1') return generatePhonicsQuizQuestions(1, 3, seenSet);
  if (lesson.proceduralType === 'phonics2') return generatePhonicsQuizQuestions(2, 3, seenSet);
  if (lesson.proceduralType === 'phonics3') return generatePhonicsQuizQuestions(3, 3, seenSet);
  if (lesson.proceduralType === 'phonics4') return generatePhonicsQuizQuestions(4, 3, seenSet);
  if (lesson.proceduralType === 'math1') return generateMathQuizQuestions(1, 3);
  if (lesson.proceduralType === 'math2') return generateMathQuizQuestions(2, 3);
  if (lesson.proceduralType === 'math3') return generateMathQuizQuestions(3, 3);
  if (lesson.proceduralType === 'math4') return generateMathQuizQuestions(4, 3);
  const pool = lesson.quizPool || [];
  const limit = lesson.id === 'exam-u4-4' ? 8 : (lesson.world === 'exam' ? Math.min(4, pool.length) : Math.min(3, pool.length));
  const fresh = pool.filter(q => !seenSet.has(q.qId));
  const ordered = [...fresh, ...pool.filter(q => seenSet.has(q.qId))];
  return ordered.slice(0, limit);
}

/* Constrói a REVISÃO DO DIA (SRS + erros anteriores, evitando repetir matéria feita hoje!) */
function buildDailyReviewQueue(prof, isLiz) {
  const seenSet = new Set(prof.seenQuestionIds || []);
  const age = calcAgeFromDOB(prof.birthDate);
  const baseLevel = isLiz ? 1 : Math.min(4, Math.max(2, getExpectedLevelForAge(age)));
  const perWorld = isLiz ? 2 : 3;
  const todayStr = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
  const doneTodayMap = (prof.dailyWorldDone || {})[todayStr] || {};
  const reviewWorlds = WORLDS_V9.filter(w => !doneTodayMap[w.id]);
  const targetWorlds = reviewWorlds.length >= 3 ? reviewWorlds : WORLDS_V9;
  const queue = [];

  targetWorlds.forEach(w => {
    let qs = [];
    if (w.id === 'ingles') {
      qs = isLiz
        ? resolveLessonQuestions(getAllLessonsV9().find(l => l.id === 'ing-1-2') || getAllLessonsV9().find(l => l.id === 'ing-1-1'), seenSet).slice(0, perWorld)
        : generateInfluxQuizQuestions(perWorld, seenSet);
    } else if (w.id === 'espanhol') {
      qs = isLiz
        ? resolveLessonQuestions(getAllLessonsV9().find(l => l.id === 'esp-1-2') || getAllLessonsV9().find(l => l.id === 'esp-1-1'), seenSet).slice(0, perWorld)
        : generateSpanishQuizQuestions(perWorld, seenSet);
    } else if (w.id === 'leitura') {
      qs = generatePhonicsQuizQuestions(baseLevel, perWorld, seenSet);
    } else if (w.id === 'logica') {
      qs = generateMathQuizQuestions(baseLevel, perWorld);
    } else {
      const worldLessons = getAllLessonsV9().filter(l => l.world === w.id && l.level <= baseLevel);
      const allQs = worldLessons.flatMap(l => l.quizPool || []);
      const fresh = allQs.filter(q => !seenSet.has(q.qId)).sort(() => Math.random() - 0.5);
      const rest = allQs.filter(q => seenSet.has(q.qId)).sort(() => Math.random() - 0.5);
      qs = [...fresh, ...rest].slice(0, perWorld);
    }
    qs.forEach(q => queue.push({ ...q, worldId: w.id, worldTitle: w.shortTitle, worldEmoji: w.emoji }));
  });

  return queue;
}

/* Constrói o SIMULADO SEMANAL cobrindo todas as 7 matérias priorizando questões inéditas */
function buildWeeklySimuladoQueue(prof, isLiz) {
  const seenSet = new Set(prof.seenQuestionIds || []);
  const age = calcAgeFromDOB(prof.birthDate);
  const lvl = isLiz ? 1 : getExpectedLevelForAge(age);
  const perWorld = isLiz ? 1 : 2;
  const queue = [];

  WORLDS_V9.forEach(w => {
    let qs = [];
    if (w.id === 'ingles') qs = isLiz ? resolveLessonQuestions(getAllLessonsV9().find(l => l.id === 'ing-1-3') || getAllLessonsV9().find(l => l.id === 'ing-1-2'), seenSet).slice(0, perWorld) : generateInfluxQuizQuestions(perWorld, seenSet);
    else if (w.id === 'espanhol') qs = isLiz ? resolveLessonQuestions(getAllLessonsV9().find(l => l.id === 'esp-1-3') || getAllLessonsV9().find(l => l.id === 'esp-1-2'), seenSet).slice(0, perWorld) : generateSpanishQuizQuestions(perWorld, seenSet);
    else if (w.id === 'leitura') qs = generatePhonicsQuizQuestions(lvl, perWorld, seenSet);
    else if (w.id === 'logica') qs = generateMathQuizQuestions(lvl, perWorld);
    else {
      const worldLessons = getAllLessonsV9().filter(l => l.world === w.id && l.level <= lvl);
      const allQs = worldLessons.flatMap(l => l.quizPool || []);
      const fresh = allQs.filter(q => !seenSet.has(q.qId)).sort(() => Math.random() - 0.5);
      const rest = allQs.filter(q => seenSet.has(q.qId)).sort(() => Math.random() - 0.5);
      qs = [...fresh, ...rest].slice(0, perWorld);
    }
    qs.forEach(q => queue.push({ ...q, worldId: w.id, worldTitle: w.shortTitle, worldEmoji: w.emoji }));
  });
  return queue;
}
