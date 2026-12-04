/* ==========================================================================
   THINK & PLAY v9.0 — MÓDULO 3: OFICINA DE JOGOS ROBUSTA (20 CRUZADINHAS,
   15 HISTÓRIAS LIZ, 100+ ITENS INGLÊS/ESPANHOL/ESCOLA)
   + ESTÚDIO AVATAR WORLD & LOJINHA DAS ESTRELINHAS (132 ITENS!)
   ========================================================================== */

/* ================= 22 CRUZADINHAS PROGRESSIVAS (INCL. BRINQUEDOS p. 91 & FRUTAS/VERDURAS U3!) ================= */
const CROSSWORD_PUZZLES_V9 = [
  { id: 'cw-u4-toys', cat: '🔥 Prova Sábado', title: 'Brinquedos da p. 91 (Unit 4!)', rows: 6, cols: 6, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'PUZZLE', clue: '🧩 Quebra-cabeça (p. 91, 6)', speak: 'Puzzle', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'PUPPET', clue: '🦊 Fantoche (p. 91, 6)', speak: 'Puppet', lang: 'en-US' }, { num: 3, dir: 'H', r: 2, c: 0, answer: 'BIKE', clue: '🚲 Bicicleta (p. 91, 4)', speak: 'Bike', lang: 'en-US' }, { num: 4, dir: 'V', r: 2, c: 2, answer: 'KITE', clue: '🪁 Pipa (p. 91, 4)', speak: 'Kite', lang: 'en-US' }] },
  { id: 'cw-u3-fv', cat: '🔥 Prova Sábado', title: 'Frutas & Verduras (Unit 3!)', rows: 6, cols: 6, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'TOMATO', clue: '🍅 Tomate (Unit 3, 6)', speak: 'Tomato', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 2, answer: 'MANGO', clue: '🥭 Manga (Unit 3, 5)', speak: 'Mango', lang: 'en-US' }, { num: 3, dir: 'H', r: 4, c: 0, answer: 'CARROT', clue: '🥕 Cenoura (Unit 3, 6)', speak: 'Carrot', lang: 'en-US' }] },
  { id: 'cw-1', cat: '🇺🇸 Inglês', title: 'Frutas, Cores & Brincadeiras', rows: 4, cols: 6, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'APPLE', clue: '🍎 Maçã em inglês (5)', speak: 'Apple', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 2, answer: 'PINK', clue: '🩷 Rosa em inglês (4)', speak: 'Pink', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 2, answer: 'KITE', clue: '🪁 Pipa em inglês (4)', speak: 'Kite', lang: 'en-US' }] },
  { id: 'cw-2', cat: '🇺🇸 Inglês', title: 'Animais & Céu', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'FISH', clue: '🐟 Peixe em inglês (4)', speak: 'Fish', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 2, answer: 'STAR', clue: '⭐ Estrela em inglês (4)', speak: 'Star', lang: 'en-US' }, { num: 3, dir: 'H', r: 2, c: 1, answer: 'CAT', clue: '🐱 Gato em inglês (3)', speak: 'Cat', lang: 'en-US' }] },
  { id: 'cw-3', cat: '🇺🇸 Inglês', title: 'Escola, Bola & Leão', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'BOOK', clue: '📚 Livro em inglês (4)', speak: 'Book', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'BALL', clue: '⚽ Bola em inglês (4)', speak: 'Ball', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'LION', clue: '🦁 Leão em inglês (4)', speak: 'Lion', lang: 'en-US' }] },
  { id: 'cw-4', cat: '🇺🇸 Inglês', title: 'Clima, Cor & Pet', rows: 3, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'RAIN', clue: '🌧️ Chuva em inglês (4)', speak: 'Rain', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'RED', clue: '❤️ Vermelho em inglês (3)', speak: 'Red', lang: 'en-US' }, { num: 3, dir: 'H', r: 2, c: 0, answer: 'DOG', clue: '🐶 Cachorro em inglês (3)', speak: 'Dog', lang: 'en-US' }] },
  { id: 'cw-5', cat: '🇺🇸 Inglês', title: 'Festa & Cozinha', rows: 3, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'CAKE', clue: '🎂 Bolo em inglês (4)', speak: 'Cake', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'CUP', clue: '☕ Xícara em inglês (3)', speak: 'Cup', lang: 'en-US' }, { num: 3, dir: 'H', r: 2, c: 0, answer: 'PEN', clue: '🖊️ Caneta em inglês (3)', speak: 'Pen', lang: 'en-US' }] },
  { id: 'cw-6', cat: '🔥 Prova inFlux', title: 'Palavras da Prova inFlux #1', rows: 4, cols: 5, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'THESE', clue: '👆 Estes — vários perto (5)', speak: 'These', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'THIS', clue: '👆 Isto — 1 perto (4)', speak: 'This', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'SUN', clue: '☀️ Sol em inglês (3)', speak: 'Sun', lang: 'en-US' }] },
  { id: 'cw-7', cat: '🔥 Prova inFlux', title: 'Palavras da Prova inFlux #2', rows: 5, cols: 5, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'THOSE', clue: '👉 Aqueles — vários longe (5)', speak: 'Those', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'THERE', clue: '🏠 Usado em "___ is / are" (5)', speak: 'There', lang: 'en-US' }, { num: 3, dir: 'H', r: 4, c: 0, answer: 'EGG', clue: '🥚 Ovo em inglês (3)', speak: 'Egg', lang: 'en-US' }] },
  { id: 'cw-8', cat: '🔥 Prova inFlux', title: 'Perguntas & Verbos (What/Is)', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'WHAT', clue: '❓ "O quê?" em inglês (4)', speak: 'What', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 3, answer: 'THAT', clue: '👉 Aquilo — 1 longe (4)', speak: 'That', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 1, answer: 'HAT', clue: '👒 Chapéu em inglês (3)', speak: 'Hat', lang: 'en-US' }] },
  { id: 'cw-9', cat: '🇺🇸 Inglês', title: 'Na Casa (Quarto & Sala)', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'LAMP', clue: '💡 Abajur em inglês (4)', speak: 'Lamp', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 3, answer: 'PARK', clue: '🌳 Parque em inglês (4)', speak: 'Park', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 1, answer: 'DESK', clue: '🪑 Escrivaninha em inglês (4)', speak: 'Desk', lang: 'en-US' }] },
  { id: 'cw-10', cat: '🇺🇸 Inglês', title: 'Corpo & Rosto', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'HAND', clue: '✋ Mão em inglês (4)', speak: 'Hand', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'HAIR', clue: '💇 Cabelo em inglês (4)', speak: 'Hair', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'RING', clue: '💍 Anel em inglês (4)', speak: 'Ring', lang: 'en-US' }] },
  { id: 'cw-11', cat: '🇺🇸 Inglês', title: 'Lanche & Bebidas', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'MILK', clue: '🥛 Leite em inglês (4)', speak: 'Milk', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'MOON', clue: '🌙 Lua em inglês (4)', speak: 'Moon', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'NOSE', clue: '👃 Nariz em inglês (4)', speak: 'Nose', lang: 'en-US' }] },
  { id: 'cw-12', cat: '🇺🇸 Inglês', title: 'Natureza & Bicho', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'FROG', clue: '🐸 Sapo em inglês (4)', speak: 'Frog', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'FOOT', clue: '🦶 Pé em inglês (4)', speak: 'Foot', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'TREE', clue: '🌳 Árvore em inglês (4)', speak: 'Tree', lang: 'en-US' }] },
  { id: 'cw-13', cat: '🇺🇸 Inglês', title: 'Cores & Animais', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'BLUE', clue: '💙 Azul em inglês (4)', speak: 'Blue', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'BIRD', clue: '🐦 Pássaro em inglês (4)', speak: 'Bird', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'DUCK', clue: '🦆 Pato em inglês (4)', speak: 'Duck', lang: 'en-US' }] },
  { id: 'cw-14', cat: '🇺🇸 Inglês', title: 'Verbos & Ações', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'SWIM', clue: '🏊 Nadar em inglês (4)', speak: 'Swim', lang: 'en-US' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'SING', clue: '🎤 Cantar em inglês (4)', speak: 'Sing', lang: 'en-US' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'GAME', clue: '🎮 Jogo em inglês (4)', speak: 'Game', lang: 'en-US' }] },
  { id: 'cw-15', cat: '🇪🇸 Espanhol', title: 'Primeros Pasos em Espanhol #1', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'HOLA', clue: '👋 Oi em espanhol (4)', speak: 'Hola', lang: 'es-ES' }, { num: 2, dir: 'V', r: 0, c: 3, answer: 'AZUL', clue: '💙 Azul em espanhol (4)', speak: 'Azul', lang: 'es-ES' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'SOL', clue: '☀️ Sol em espanhol (3)', speak: 'Sol', lang: 'es-ES' }] },
  { id: 'cw-16', cat: '🇪🇸 Espanhol', title: 'Cores & Pets em Espanhol #2', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'ROJO', clue: '❤️ Vermelho em espanhol (4)', speak: 'Rojo', lang: 'es-ES' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'ROSA', clue: '🩷 Cor rosa em espanhol (4)', speak: 'Rosa', lang: 'es-ES' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'AGUA', clue: '💧 Água em espanhol (4)', speak: 'Agua', lang: 'es-ES' }] },
  { id: 'cw-17', cat: '🇪🇸 Espanhol', title: 'Animais em Espanhol #3', rows: 4, cols: 5, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'PERRO', clue: '🐶 Cachorro em espanhol (5)', speak: 'Perro', lang: 'es-ES' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'PAN', clue: '🥖 Pão em espanhol (3)', speak: 'Pan', lang: 'es-ES' }, { num: 3, dir: 'H', r: 2, c: 0, answer: 'NUBE', clue: '☁️ Nuvem em espanhol (4)', speak: 'Nube', lang: 'es-ES' }] },
  { id: 'cw-18', cat: '📖 Português', title: 'Dígrafos & Animais (PT)', rows: 5, cols: 5, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'CHAVE', clue: '🔑 Abre a porta (CH, 5)', speak: 'Chave', lang: 'pt-BR' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'CHUVA', clue: '🌧️ Cai das nuvens (CH, 5)', speak: 'Chuva', lang: 'pt-BR' }, { num: 3, dir: 'H', r: 4, c: 0, answer: 'AMOR', clue: '❤️ Sentimento de carinho (4)', speak: 'Amor', lang: 'pt-BR' }] },
  { id: 'cw-19', cat: '📖 Português', title: 'Natureza & Casa (PT)', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'FLOR', clue: '🌸 Nasce no jardim (4)', speak: 'Flor', lang: 'pt-BR' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'FOGO', clue: '🔥 Quente e luminoso (4)', speak: 'Fogo', lang: 'pt-BR' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'OVO', clue: '🥚 De onde nasce o pintinho (3)', speak: 'Ovo', lang: 'pt-BR' }] },
  { id: 'cw-20', cat: '🔬 Ciências', title: 'Ciência & Futuro (PT)', rows: 4, cols: 4, words: [{ num: 1, dir: 'H', r: 0, c: 0, answer: 'ROBO', clue: '🤖 Segue algoritmos (4)', speak: 'Robô', lang: 'pt-BR' }, { num: 2, dir: 'V', r: 0, c: 0, answer: 'RAIO', clue: '⚡ Luz forte na tempestade (4)', speak: 'Raio', lang: 'pt-BR' }, { num: 3, dir: 'H', r: 3, c: 0, answer: 'ONDA', clue: '🌊 Movimento no mar (4)', speak: 'Onda', lang: 'pt-BR' }] }
];

/* ================= 15 HISTÓRIAS VISUAIS PARA A LIZ (4 ANOS) ================= */
const LIZ_VISUAL_SEQUENCES_V9 = [
  { title: 'Como cresce a florzinha?', steps: [{ id: 's1', order: 1, text: '🌱 Plantar a semente', speak: 'Plantar a sementinha' }, { id: 's2', order: 2, text: '🌧️ Regar com água', speak: 'Regar com aguinha' }, { id: 's3', order: 3, text: '🌸 A flor nasce!', speak: 'A florzinha nasce' }] },
  { title: 'Como nasce o pintinho?', steps: [{ id: 's4', order: 1, text: '🥚 Ovinho no ninho', speak: 'Ovinho no ninho' }, { id: 's5', order: 2, text: '🐣 Pintinho saindo', speak: 'Pintinho saindo do ovo' }, { id: 's6', order: 3, text: '🐔 Galinha crescida', speak: 'Galinha crescida' }] },
  { title: 'Hora do Lanchinho!', steps: [{ id: 's7', order: 1, text: '🧼 Lavar as mãos', speak: 'Lavar as mãozinhas' }, { id: 's8', order: 2, text: '🍓 Comer a fruta', speak: 'Comer a frutinha' }, { id: 's9', order: 3, text: '🪥 Escovar os dentes', speak: 'Escovar os dentinhos' }] },
  { title: 'Passear na Chuva!', steps: [{ id: 's10', order: 1, text: '🌧️ Ver a chuva', speak: 'Ver a chuva na janela' }, { id: 's11', order: 2, text: '🧥 Vestir a capa', speak: 'Vestir a capa de chuva' }, { id: 's12', order: 3, text: '☂️ Abrir guarda-chuva', speak: 'Abrir o guarda-chuva' }] },
  { title: 'Hora de Dormir!', steps: [{ id: 's13', order: 1, text: '🛁 Tomar banho', speak: 'Tomar banho quentinho' }, { id: 's14', order: 2, text: '📖 Ouvir história', speak: 'Ouvir uma historinha' }, { id: 's15', order: 3, text: '😴 Dormir na cama', speak: 'Dormir na caminha' }] },
  { title: 'A Borboleta Mágica!', steps: [{ id: 's16', order: 1, text: '🐛 Lagartinha', speak: 'Lagartinha comendo folha' }, { id: 's17', order: 2, text: '🫛 Casulo', speak: 'Entrar no casulo' }, { id: 's18', order: 3, text: '🦋 Borboleta voando!', speak: 'Virar borboleta colorida' }] },
  { title: 'Fazendo um Bolo!', steps: [{ id: 's19', order: 1, text: '🥣 Misturar a massa', speak: 'Misturar a massa do bolo' }, { id: 's20', order: 2, text: '🔥 Assar no forno', speak: 'Assar no forno com o adulto' }, { id: 's21', order: 3, text: '🎂 Bolo pronto!', speak: 'Comer o bolo pronto' }] },
  { title: 'Saindo para o Parque!', steps: [{ id: 's22', order: 1, text: '🧦 Colocar a meia', speak: 'Colocar a meia no pé' }, { id: 's23', order: 2, text: '👟 Calçar o tênis', speak: 'Calçar o tênis' }, { id: 's24', order: 3, text: '🛝 Brincar no parque!', speak: 'Brincar no parque' }] },
  { title: 'Desenhando um Arco-Íris!', steps: [{ id: 's25', order: 1, text: '📄 Pegar o papel', speak: 'Pegar uma folha de papel' }, { id: 's26', order: 2, text: '🖍️ Pintar com giz', speak: 'Pintar com giz colorido' }, { id: 's27', order: 3, text: '🖼️ Mostrar o desenho!', speak: 'Mostrar o desenho pronto' }] },
  { title: 'Cuidando do Cachorrinho!', steps: [{ id: 's28', order: 1, text: '🥣 Colocar ração', speak: 'Colocar ração na tigela' }, { id: 's29', order: 2, text: '🐶 Cachorrinho come', speak: 'O cachorrinho come feliz' }, { id: 's30', order: 3, text: '❤️ Fazer carinho!', speak: 'Fazer carinho no cachorrinho' }] },
  { title: 'Fazendo Suco de Laranja!', steps: [{ id: 's31', order: 1, text: '🍊 Lavar a laranja', speak: 'Lavar a laranja' }, { id: 's32', order: 2, text: '🧃 Espremer o suco', speak: 'Espremer o suco' }, { id: 's33', order: 3, text: '😋 Beber o suco!', speak: 'Beber o suco docinho' }] },
  { title: 'Dia de Sol na Praia!', steps: [{ id: 's34', order: 1, text: '🧴 Passar protetor', speak: 'Passar protetor solar' }, { id: 's35', order: 2, text: '👒 Colocar o chapéu', speak: 'Colocar o chapéu' }, { id: 's36', order: 3, text: '🏰 Castelo de areia!', speak: 'Fazer castelo de areia' }] },
  { title: 'Arrumando os Brinquedos!', steps: [{ id: 's37', order: 1, text: '🧸 Brincar bastante', speak: 'Brincar com os brinquedos' }, { id: 's38', order: 2, text: '📦 Guardar na caixa', speak: 'Guardar os brinquedos na caixa' }, { id: 's39', order: 3, text: '✨ Quarto limpinho!', speak: 'Quarto limpinho e feliz' }] },
  { title: 'Acordando de Manhã!', steps: [{ id: 's40', order: 1, text: '☀️ O sol nasce', speak: 'O sol nasce na janela' }, { id: 's41', order: 2, text: '🪥 Escovar os dentes', speak: 'Escovar os dentinhos' }, { id: 's42', order: 3, text: '🥐 Tomar café!', speak: 'Tomar café da manhã' }] },
  { title: 'Robozinho Bibi Brincando!', steps: [{ id: 's43', order: 1, text: '🔋 Ligar o robozinho', speak: 'Ligar o robozinho' }, { id: 's44', order: 2, text: '🤖 Ele anda pra frente', speak: 'O robozinho anda para frente' }, { id: 's45', order: 3, text: '🎉 Ele dança feliz!', speak: 'O robozinho dança feliz' }] }
];

/* ================= BANCO MULTILÍNGUE DE JOGOS (INGLÊS CAMBRIDGE + INFLUX + ESPANHOL DELE) ================= */
const GAMES_VOCAB_BANK = {
  ester: [
    // Prova inFlux Unit 3 & Unit 4 (Frutas, Verduras, Perto/Longe, Brinquedos, 11–20)
    { id: 'gv-inf-1', cat: 'influx', lang: 'en-US', emoji: '👆🍆', target: 'This is an eggplant.', pt: 'Isto é uma berinjela. (1 perto)' },
    { id: 'gv-inf-2', cat: 'influx', lang: 'en-US', emoji: '👉🍉', target: "That's a watermelon.", pt: 'Aquilo é uma melancia. (1 longe)' },
    { id: 'gv-inf-3', cat: 'influx', lang: 'en-US', emoji: '👆🍇🍇', target: 'These are grapes.', pt: 'Estas são uvas. (várias perto)' },
    { id: 'gv-inf-4', cat: 'influx', lang: 'en-US', emoji: '👉🍓🍓', target: 'Those are strawberries.', pt: 'Aqueles são morangos. (vários longe)' },
    { id: 'gv-inf-5', cat: 'influx', lang: 'en-US', emoji: '👆🥔🥔', target: "What are these? They're potatoes.", pt: 'O que são estes? São batatas.' },
    { id: 'gv-inf-6', cat: 'influx', lang: 'en-US', emoji: '🥦👎', target: "Do you like broccoli? No, I don't. Yuck!", pt: 'Você gosta de brócolis? Não! Eca!' },
    { id: 'gv-inf-7', cat: 'influx', lang: 'en-US', emoji: '🎁🧸', target: "I have a present for you! It's a stuffed animal!", pt: 'Tenho um presente! É um bichinho de pelúcia!' },
    { id: 'gv-inf-8', cat: 'influx', lang: 'en-US', emoji: '🦊2️⃣0️⃣', target: 'How many puppets do you have? I have twenty.', pt: 'Quantos fantoches você tem? Tenho vinte.' },
    { id: 'gv-inf-9', cat: 'influx', lang: 'en-US', emoji: '🛹❓', target: 'Do you have a skateboard? Yes, I do.', pt: 'Você tem um skate? Sim, eu tenho.' },
    { id: 'gv-inf-10', cat: 'influx', lang: 'en-US', emoji: '🪢', target: 'I have eleven jump ropes.', pt: 'Eu tenho onze cordas de pular.' },
    { id: 'gv-inf-11', cat: 'influx', lang: 'en-US', emoji: '🧡🚗', target: 'I have an orange and yellow car.', pt: 'Eu tenho um carrinho laranja e amarelo.' },
    { id: 'gv-inf-12', cat: 'influx', lang: 'en-US', emoji: '🎂7️⃣', target: "How old are you? I'm seven.", pt: 'Quantos anos você tem? Eu tenho sete.' },
    // Cambridge Starters / Conversa & Rotina
    { id: 'gv-en-1', cat: 'ingles', lang: 'en-US', emoji: '💧', target: 'Can I have water, please?', pt: 'Posso beber água, por favor?' },
    { id: 'gv-en-2', cat: 'ingles', lang: 'en-US', emoji: '🙏', target: 'Thank you so much!', pt: 'Muito obrigada!' },
    { id: 'gv-en-3', cat: 'ingles', lang: 'en-US', emoji: '🎲', target: 'Can I play too?', pt: 'Posso brincar também?' },
    { id: 'gv-en-4', cat: 'ingles', lang: 'en-US', emoji: '⭐', target: "It's my turn!", pt: 'É a minha vez!' },
    { id: 'gv-en-5', cat: 'ingles', lang: 'en-US', emoji: '🏃', target: 'Wait for me!', pt: 'Espera por mim!' },
    { id: 'gv-en-6', cat: 'ingles', lang: 'en-US', emoji: '🆘', target: 'I need help, please.', pt: 'Preciso de ajuda, por favor.' },
    { id: 'gv-en-7', cat: 'ingles', lang: 'en-US', emoji: '🪥', target: 'Brush your teeth!', pt: 'Escove os dentes!' },
    { id: 'gv-en-8', cat: 'ingles', lang: 'en-US', emoji: '🧼', target: 'Wash your hands!', pt: 'Lave as mãos!' },
    { id: 'gv-en-9', cat: 'ingles', lang: 'en-US', emoji: '🎒', target: 'Where is my backpack?', pt: 'Onde está minha mochila?' },
    { id: 'gv-en-10', cat: 'ingles', lang: 'en-US', emoji: '🌧️', target: "It's raining outside!", pt: 'Está chovendo lá fora!' },
    { id: 'gv-en-11', cat: 'ingles', lang: 'en-US', emoji: '😋', target: "It's delicious!", pt: 'Está delicioso!' },
    { id: 'gv-en-12', cat: 'ingles', lang: 'en-US', emoji: '🪑⚽', target: 'The ball is under the chair.', pt: 'A bola está embaixo da cadeira.' },
    { id: 'gv-en-13', cat: 'ingles', lang: 'en-US', emoji: '🐦✈️', target: 'A bird can fly.', pt: 'Um pássaro consegue voar.' },
    { id: 'gv-en-14', cat: 'ingles', lang: 'en-US', emoji: '🐱💤', target: 'The cat is sleeping.', pt: 'O gato está dormindo.' },
    // Espanhol DELE
    { id: 'gv-es-1', cat: 'espanhol', lang: 'es-ES', emoji: '👋', target: '¡Hola! ¿Cómo estás?', pt: 'Oi! Como você está?' },
    { id: 'gv-es-2', cat: 'espanhol', lang: 'es-ES', emoji: '🙏', target: '¡Muchas gracias!', pt: 'Muito obrigada!' },
    { id: 'gv-es-3', cat: 'espanhol', lang: 'es-ES', emoji: '💧', target: 'Agua, por favor.', pt: 'Água, por favor.' },
    { id: 'gv-es-4', cat: 'espanhol', lang: 'es-ES', emoji: '🐶', target: 'El perro es feliz.', pt: 'O cachorro é feliz.' },
    { id: 'gv-es-5', cat: 'espanhol', lang: 'es-ES', emoji: '🍓', target: 'La fresa es roja.', pt: 'O morango é vermelho.' },
    { id: 'gv-es-6', cat: 'espanhol', lang: 'es-ES', emoji: '📚', target: 'Hay tres libros.', pt: 'Há três livros.' },
    { id: 'gv-es-7', cat: 'espanhol', lang: 'es-ES', emoji: '👆📕', target: '¿Qué es esto?', pt: 'O que é isto?' },
    { id: 'gv-es-8', cat: 'espanhol', lang: 'es-ES', emoji: '📖', target: 'Me gusta leer.', pt: 'Eu gosto de ler.' }
  ],
  liz: [
    { id: 'gl-1', cat: 'ingles', lang: 'en-US', emoji: '🍇', target: 'Purple!', pt: 'Roxo (Uva)' },
    { id: 'gl-2', cat: 'ingles', lang: 'en-US', emoji: '🦩', target: 'Pink!', pt: 'Rosa (Flamingo)' },
    { id: 'gl-3', cat: 'ingles', lang: 'en-US', emoji: '🦆', target: 'Yellow duck!', pt: 'Pato amarelo!' },
    { id: 'gl-4', cat: 'ingles', lang: 'en-US', emoji: '🐟', target: 'Blue fish!', pt: 'Peixe azul!' },
    { id: 'gl-5', cat: 'ingles', lang: 'en-US', emoji: '🍓', target: 'Red strawberry!', pt: 'Morango vermelho!' },
    { id: 'gl-6', cat: 'ingles', lang: 'en-US', emoji: '🐸', target: 'Green frog!', pt: 'Sapo verde!' },
    { id: 'gl-7', cat: 'ingles', lang: 'en-US', emoji: '🧼', target: 'Wash your hands!', pt: 'Lavar as mãos!' },
    { id: 'gl-8', cat: 'ingles', lang: 'en-US', emoji: '🪥', target: 'Brush your teeth!', pt: 'Escovar os dentes!' },
    { id: 'gl-9', cat: 'ingles', lang: 'en-US', emoji: '💧', target: 'Water, please!', pt: 'Água, por favor!' },
    { id: 'gl-10', cat: 'ingles', lang: 'en-US', emoji: '🐶', target: 'Happy puppy!', pt: 'Cachorrinho feliz!' },
    { id: 'gl-11', cat: 'ingles', lang: 'en-US', emoji: '🐱', target: 'Sleepy cat!', pt: 'Gatinho com sono!' },
    { id: 'gl-12', cat: 'ingles', lang: 'en-US', emoji: '⚽', target: 'It is a ball!', pt: 'É uma bola!' },
    // Espanhol lúdico para Liz!
    { id: 'gl-es-1', cat: 'espanhol', lang: 'es-ES', emoji: '👋', target: '¡Hola!', pt: 'Oi! (Espanhol)' },
    { id: 'gl-es-2', cat: 'espanhol', lang: 'es-ES', emoji: '🍎', target: 'Manzana roja', pt: 'Maçã vermelha' },
    { id: 'gl-es-3', cat: 'espanhol', lang: 'es-ES', emoji: '🐶', target: 'El perro', pt: 'O cachorrinho' },
    { id: 'gl-es-4', cat: 'espanhol', lang: 'es-ES', emoji: '☀️', target: 'Sol amarillo', pt: 'Sol amarelo' },
    { id: 'gl-es-5', cat: 'espanhol', lang: 'es-ES', emoji: '🙏', target: '¡Gracias!', pt: 'Obrigada!' },
    { id: 'gl-es-6', cat: 'espanhol', lang: 'es-ES', emoji: '🌸', target: 'Flor rosa', pt: 'Florzinha rosa' }
  ]
};

const MATCH_DECKS_V9 = {
  ester: [
    {
      title: '🔥 Prova Sábado: Unit 3 (Perto/Longe & Frutas)',
      pairs: [
        { id: 'mi1', left: '👆🍆 This is an eggplant.', leftSpeak: 'This is an eggplant.', leftLang: 'en-US', right: 'Isto é uma berinjela (1 perto)', rightSpeak: 'Isto é uma berinjela, perto', rightLang: 'pt-BR' },
        { id: 'mi2', left: "👉🍉 That's a watermelon.", leftSpeak: "That's a watermelon.", leftLang: 'en-US', right: 'Aquilo é uma melancia (1 longe)', rightSpeak: 'Aquilo é uma melancia, longe', rightLang: 'pt-BR' },
        { id: 'mi3', left: '👆🍇 These are grapes.', leftSpeak: 'These are grapes.', leftLang: 'en-US', right: 'Estas são uvas (várias perto)', rightSpeak: 'Estas são uvas, perto', rightLang: 'pt-BR' },
        { id: 'mi4', left: '👉🍓 Those are strawberries.', leftSpeak: 'Those are strawberries.', leftLang: 'en-US', right: 'Aqueles são morangos (longe)', rightSpeak: 'Aqueles são morangos, longe', rightLang: 'pt-BR' },
        { id: 'mi5', left: "💬 They're carrots.", leftSpeak: "They're carrots.", leftLang: 'en-US', right: 'São cenouras (plural)', rightSpeak: 'São cenouras', rightLang: 'pt-BR' }
      ]
    },
    {
      title: '🎁 Prova Sábado: Unit 4 (Brinquedos & 11–20)',
      pairs: [
        { id: 'mu1', left: '🧸 A stuffed animal', leftSpeak: 'A stuffed animal', leftLang: 'en-US', right: 'Um bichinho de pelúcia', rightSpeak: 'Um bichinho de pelúcia', rightLang: 'pt-BR' },
        { id: 'mu2', left: '🦊 A puppet', leftSpeak: 'A puppet', leftLang: 'en-US', right: 'Um fantoche', rightSpeak: 'Um fantoche', rightLang: 'pt-BR' },
        { id: 'mu3', left: '🪢 A jump rope', leftSpeak: 'A jump rope', leftLang: 'en-US', right: 'Uma corda de pular', rightSpeak: 'Uma corda de pular', rightLang: 'pt-BR' },
        { id: 'mu4', left: '🧩 A puzzle', leftSpeak: 'A puzzle', leftLang: 'en-US', right: 'Um quebra-cabeça', rightSpeak: 'Um quebra-cabeça', rightLang: 'pt-BR' },
        { id: 'mu5', left: '🔢 Twelve / Twenty', leftSpeak: 'Twelve and twenty', leftLang: 'en-US', right: '12 (doze) / 20 (vinte)', rightSpeak: 'Doze e vinte', rightLang: 'pt-BR' }
      ]
    },
    {
      title: '🇪🇸 Espanhol DELE — Frases do Dia a Dia',
      pairs: [
        { id: 'me1', left: '👋 ¡Hola!', leftSpeak: 'Hola', leftLang: 'es-ES', right: 'Oi / Olá!', rightSpeak: 'Oi', rightLang: 'pt-BR' },
        { id: 'me2', left: '🙏 ¡Muchas gracias!', leftSpeak: 'Muchas gracias', leftLang: 'es-ES', right: 'Muito obrigada!', rightSpeak: 'Muito obrigada', rightLang: 'pt-BR' },
        { id: 'me3', left: '🐶 El perro', leftSpeak: 'El perro', leftLang: 'es-ES', right: 'O cachorro', rightSpeak: 'O cachorro', rightLang: 'pt-BR' },
        { id: 'me4', left: '🍎 Manzana roja', leftSpeak: 'Manzana roja', leftLang: 'es-ES', right: 'Maçã vermelha', rightSpeak: 'Maçã vermelha', rightLang: 'pt-BR' },
        { id: 'me5', left: '📚 Hay tres libros', leftSpeak: 'Hay tres libros', leftLang: 'es-ES', right: 'Há três livros', rightSpeak: 'Há três livros', rightLang: 'pt-BR' }
      ]
    },
    {
      title: '🔢 Matemática, Troco & Sílabas',
      pairs: [
        { id: 'mm1', left: '💵 R$ 30 − R$ 17', right: '🪙 Troco R$ 13' },
        { id: 'mm2', left: '🧮 4 × 6', right: '✅ 24' },
        { id: 'mm3', left: '🐝 Abelha', right: '🔍 Dígrafo LH' },
        { id: 'mm4', left: '🔑 Chave', right: '🔍 Dígrafo CH' },
        { id: 'mm5', left: '🍕 Metade de 12', right: '✅ 6' }
      ]
    },
    {
      title: '🤖 Ciências, IA & Mundo Digital',
      pairs: [
        { id: 'mf1', left: '🔺 Forma mais forte', right: '🌉 Triângulo' },
        { id: 'mf2', left: '📋 Passo a passo do robô', right: '🤖 Algoritmo' },
        { id: 'mf3', left: '🛡️ Escudo Digital', right: '🔒 Não passar senhas' },
        { id: 'mf4', left: '☀️ Água sobe como vapor', right: '☁️ Evaporação' },
        { id: 'mf5', left: '💛 Errar e tentar de novo', right: '🚀 Resiliência' }
      ]
    },
    {
      title: '🗣️ Cambridge — Preposições & Ações',
      pairs: [
        { id: 'mp1', left: '📦 In the box', leftSpeak: 'In the box', leftLang: 'en-US', right: 'Dentro da caixa', rightSpeak: 'Dentro da caixa', rightLang: 'pt-BR' },
        { id: 'mp2', left: '🪑 Under the chair', leftSpeak: 'Under the chair', leftLang: 'en-US', right: 'Embaixo da cadeira', rightSpeak: 'Embaixo da cadeira', rightLang: 'pt-BR' },
        { id: 'mp3', left: '📖 She is reading', leftSpeak: 'She is reading', leftLang: 'en-US', right: 'Ela está lendo', rightSpeak: 'Ela está lendo', rightLang: 'pt-BR' },
        { id: 'mp4', left: '🐦 A bird can fly', leftSpeak: 'A bird can fly', leftLang: 'en-US', right: 'Um pássaro sabe voar', rightSpeak: 'Um pássaro sabe voar', rightLang: 'pt-BR' },
        { id: 'mp5', left: '💧 Water, please!', leftSpeak: 'Water, please!', leftLang: 'en-US', right: 'Água, por favor!', rightSpeak: 'Água, por favor', rightLang: 'pt-BR' }
      ]
    }
  ],
  liz: [
    {
      title: '🇺🇸 Cores em Inglês',
      pairs: [
        { id: 'lz1', left: '💜 Purple', leftSpeak: 'Purple', leftLang: 'en-US', right: '🍇 Uva roxa', rightSpeak: 'Uva roxa', rightLang: 'pt-BR' },
        { id: 'lz2', left: '🩷 Pink', leftSpeak: 'Pink', leftLang: 'en-US', right: '🦩 Flamingo rosa', rightSpeak: 'Flamingo rosa', rightLang: 'pt-BR' },
        { id: 'lz3', left: '💛 Yellow', leftSpeak: 'Yellow', leftLang: 'en-US', right: '🦆 Pato amarelo', rightSpeak: 'Pato amarelo', rightLang: 'pt-BR' },
        { id: 'lz4', left: '💙 Blue', leftSpeak: 'Blue', leftLang: 'en-US', right: '🐟 Peixe azul', rightSpeak: 'Peixe azul', rightLang: 'pt-BR' }
      ]
    },
    {
      title: '🇪🇸 Espanhol Divertido',
      pairs: [
        { id: 'lze1', left: '👋 ¡Hola!', leftSpeak: 'Hola', leftLang: 'es-ES', right: '😊 Oi!', rightSpeak: 'Oi', rightLang: 'pt-BR' },
        { id: 'lze2', left: '🐶 El perro', leftSpeak: 'El perro', leftLang: 'es-ES', right: '🐶 Cachorrinho', rightSpeak: 'Cachorrinho', rightLang: 'pt-BR' },
        { id: 'lze3', left: '🍎 Rojo', leftSpeak: 'Rojo', leftLang: 'es-ES', right: '🍓 Vermelho', rightSpeak: 'Vermelho', rightLang: 'pt-BR' },
        { id: 'lze4', left: '🙏 ¡Gracias!', leftSpeak: 'Gracias', leftLang: 'es-ES', right: '💛 Obrigada!', rightSpeak: 'Obrigada', rightLang: 'pt-BR' }
      ]
    },
    {
      title: '🎵 Rimas & Formas Mágicas',
      pairs: [
        { id: 'lzr1', left: '🐱 Gato', leftSpeak: 'Gato', leftLang: 'pt-BR', right: '🦆 Pato', rightSpeak: 'Pato', rightLang: 'pt-BR' },
        { id: 'lzr2', left: '✋ Mão', leftSpeak: 'Mão', leftLang: 'pt-BR', right: '🥖 Pão', rightSpeak: 'Pão', rightLang: 'pt-BR' },
        { id: 'lzr3', left: '🔺 3 pontinhas', leftSpeak: 'Três pontinhas', leftLang: 'pt-BR', right: '🍕 Triângulo', rightSpeak: 'Triângulo', rightLang: 'pt-BR' },
        { id: 'lzr4', left: '☀️ Redondinho', leftSpeak: 'Redondinho', leftLang: 'pt-BR', right: '🟡 Círculo', rightSpeak: 'Círculo', rightLang: 'pt-BR' }
      ]
    }
  ]
};

/* ================= ESTÚDIO AVATAR WORLD & LOJINHA DAS ESTRELINHAS (132 ITENS!) ================= */
const SHOP_CATEGORIES = [
  { id: 'hair', emoji: '💇', label: 'Penteados' },
  { id: 'makeup', emoji: '💄', label: 'Maquiagem' },
  { id: 'outfit', emoji: '👗', label: 'Roupas' },
  { id: 'head', emoji: '👑', label: 'Tiaras & Óculos' },
  { id: 'pet', emoji: '🐾', label: 'Pets' },
  { id: 'house', emoji: '🏠', label: 'Casinha' },
  { id: 'world', emoji: '🌍', label: 'Mundos Raros' }
];

function buildShopCatalogV9() {
  /* Economia Reequilibrada v10.0:
     - Comuns: 60–120 ⭐
     - Raros: 200–380 ⭐
     - Lendários: 500–850 ⭐
     - Mundos Ilustrados Reais: 600–2.500 ⭐ (cenário real atrás do avatar!) */
  const scalePrice = (rawPrice, rarity) => {
    if (!rawPrice || rarity === 'starter') return 0;
    if (rarity === 'comum') return Math.min(120, Math.max(60, Math.round(rawPrice * 3.5 / 10) * 10));
    if (rarity === 'raro') return Math.min(380, Math.max(200, Math.round(rawPrice * 5.2 / 10) * 10));
    if (rarity === 'lendario') return Math.min(850, Math.max(500, Math.round(rawPrice * 7.2 / 10) * 10));
    return rawPrice;
  };
  const mk = (id, cat, emoji, name, price, rarity, sound, extra = {}) => ({
    id, cat, emoji, name,
    price: extra.exactPrice ? price : scalePrice(price, rarity),
    rarity, sound, ...extra
  });

  return [
    /* 1. 💇 PENTEADOS (18 itens) */
    mk('hr-1', 'hair', '✨', 'Trancinhas Clássicas', 0, 'starter', 'Meu penteado favorito!', { starter: true }),
    mk('hr-2', 'hair', '🎀', 'Maria-Chiquinha Rosa', 15, 'comum', 'Ficou super fofa de maria-chiquinha!'),
    mk('hr-3', 'hair', '🌸', 'Cachinhos com Flor', 20, 'comum', 'Cheirinho de flor no cabelo!'),
    mk('hr-4', 'hair', '⭐', 'Coque Estrelinha', 25, 'comum', 'Brilhando como uma estrela!'),
    mk('hr-5', 'hair', '🦋', 'Trança Borboleta', 30, 'comum', 'Borboletas voando no penteado!'),
    mk('hr-6', 'hair', '💜', 'Mechas Lilás', 35, 'raro', 'Que estilo moderno com mechas lilás!'),
    mk('hr-7', 'hair', '🌈', 'Trança Arco-Íris', 45, 'raro', 'Todas as cores do arco-íris!'),
    mk('hr-8', 'hair', '👑', 'Penteado de Princesa', 50, 'raro', 'Pronta para o baile real!'),
    mk('hr-9', 'hair', '🧜‍♀️', 'Ondas de Sereia', 55, 'raro', 'Cabelo mágico do fundo do mar!'),
    mk('hr-10', 'hair', '🍓', 'Coque Moranguinho', 25, 'comum', 'Doce e alegre!'),
    mk('hr-11', 'hair', '🌻', 'Coroa de Girassóis', 40, 'raro', 'Alegria igual ao sol!'),
    mk('hr-12', 'hair', '💫', 'Rabo de Cavalo Brilhante', 30, 'comum', 'Pronta para esportes e aventuras!'),
    mk('hr-13', 'hair', '🦄', 'Cabelo de Unicórnio', 75, 'lendario', 'Penteado mágico de unicórnio!'),
    mk('hr-14', 'hair', '❄️', 'Trança de Gelo', 70, 'lendario', 'Frio brilhante de princesa do gelo!'),
    mk('hr-15', 'hair', '🍒', 'Lacinhos de Cereja', 20, 'comum', 'Lacinhos lindos!'),
    mk('hr-16', 'hair', '🌙', 'Coque Lua Nova', 60, 'raro', 'Mágico como o céu noturno!'),
    mk('hr-17', 'hair', '🎀', 'Tiara de Pérolas', 65, 'raro', 'Super elegante!'),
    mk('hr-18', 'hair', '🌠', 'Penteado Galáxia', 95, 'lendario', 'Estrelas cintilando no cabelo!'),

    /* 2. 💄 MAQUIAGEM LÚDICA INFANTIL (15 itens) */
    mk('mk-1', 'makeup', '😊', 'Natural Radiante', 0, 'starter', 'Sorriso natural lindo!', { starter: true, fx: '' }),
    mk('mk-2', 'makeup', '🌸', 'Blush Rosinha', 15, 'comum', 'Bochechas rosinhas de alegria!', { fx: 'blush-pink' }),
    mk('mk-3', 'makeup', '✨', 'Brilho Estrelinha', 25, 'comum', 'Glitter de estrelinhas no rosto!', { fx: 'sparkle' }),
    mk('mk-4', 'makeup', '🍓', 'Gloss Moranguinho', 20, 'comum', 'Cheirinho de morango!', { fx: 'blush-red' }),
    mk('mk-5', 'makeup', '🦋', 'Pintura Borboleta', 35, 'raro', 'Pintura artística de borboleta!', { fx: 'butterfly' }),
    mk('mk-6', 'makeup', '🐱', 'Bigodinhos de Gatinha', 30, 'comum', 'Miau! Pintura de gatinha fofa!', { fx: 'cat' }),
    mk('mk-7', 'makeup', '🌈', 'Sombra Arco-Íris', 40, 'raro', 'Cores alegres do arco-íris!', { fx: 'rainbow' }),
    mk('mk-8', 'makeup', '💖', 'Coração na Bochecha', 25, 'comum', 'Um coraçãozinho cheio de carinho!', { fx: 'heart' }),
    mk('mk-9', 'makeup', '🦄', 'Glitter Unicórnio', 55, 'raro', 'Brilho mágico de unicórnio!', { fx: 'sparkle' }),
    mk('mk-10', 'makeup', '🌟', 'Estrela Dourada', 45, 'raro', 'Brilho dourado de campeã!', { fx: 'gold' }),
    mk('mk-11', 'makeup', '🧜‍♀️', 'Pérolas de Sereia', 60, 'raro', 'Brilho do oceano!', { fx: 'sparkle' }),
    mk('mk-12', 'makeup', '🌺', 'Pintura Floral', 35, 'comum', 'Flores delicadas no rosto!', { fx: 'blush-pink' }),
    mk('mk-13', 'makeup', '❄️', 'Floco de Neve', 50, 'raro', 'Brilho gelado mágico!', { fx: 'sparkle' }),
    mk('mk-14', 'makeup', '👑', 'Make de Festa Real', 75, 'lendario', 'Pronta para uma grande festa!', { fx: 'gold' }),
    mk('mk-15', 'makeup', '🌌', 'Brilho Galáxia', 90, 'lendario', 'Pintura cósmica estrelada!', { fx: 'rainbow' }),

    /* 3. 👗 ROUPAS & FANTASIAS (20 itens) */
    mk('of-1', 'outfit', '👚', 'Look do Dia a Dia', 0, 'starter', 'Confortável para brincar e aprender!', { starter: true }),
    mk('of-2', 'outfit', '👗', 'Vestido Rosa Floral', 20, 'comum', 'Que vestido lindo!'),
    mk('of-3', 'outfit', '🥼', 'Jaleco de Cientista', 30, 'comum', 'Pronta para inventar no laboratório!'),
    mk('of-4', 'outfit', '👩‍🚀', 'Traje de Astronauta', 65, 'raro', 'Três, dois, um, decolando para o espaço!'),
    mk('of-5', 'outfit', '👩‍🍳', 'Avental de Chef', 25, 'comum', 'Vamos preparar receitas deliciosas!'),
    mk('of-6', 'outfit', '🎨', 'Avental de Artista', 25, 'comum', 'Hora de pintar obras de arte!'),
    mk('of-7', 'outfit', '🩰', 'Roupa de Bailarina', 40, 'raro', 'Dançando com leveza!'),
    mk('of-8', 'outfit', '🦸‍♀️', 'Capa de Super-Heroína', 55, 'raro', 'Superpoder do conhecimento ativado!'),
    mk('of-9', 'outfit', '🦄', 'Pijama de Unicórnio', 45, 'raro', 'O pijama mais fofo do universo!'),
    mk('of-10', 'outfit', '🩺', 'Roupa de Veterinária', 35, 'comum', 'Cuidando de todos os bichinhos!'),
    mk('of-11', 'outfit', '👸', 'Vestido de Princesa', 70, 'lendario', 'Majestoso e brilhante!'),
    mk('of-12', 'outfit', '🧜‍♀️', 'Fantasia de Sereia', 75, 'lendario', 'Nadando pelos sete mares!'),
    mk('of-13', 'outfit', '🧥', 'Jaqueta Estilosa', 30, 'comum', 'Pronta para passear no frio!'),
    mk('of-14', 'outfit', '🥋', 'Kimono de Artes Marciais', 35, 'comum', 'Foco, equilíbrio e disciplina!'),
    mk('of-15', 'outfit', '⚽', 'Uniforme de Esporte', 25, 'comum', 'Vamos jogar em equipe!'),
    mk('of-16', 'outfit', '🧚‍♀️', 'Asinhas de Fada', 80, 'lendario', 'Voando pelo jardim encantado!'),
    mk('of-17', 'outfit', '🕵️‍♀️', 'Capa de Detetive', 40, 'raro', 'Desvendando todos os mistérios!'),
    mk('of-18', 'outfit', '🎸', 'Look Estrela do Rock', 50, 'raro', 'Tã nã nã! Show de música!'),
    mk('of-19', 'outfit', '🦋', 'Vestido Borboleta', 60, 'raro', 'Colorido e encantador!'),
    mk('of-20', 'outfit', '🌟', 'Vestido Galáxia Dourada', 110, 'lendario', 'Um look lendário de pura magia!'),

    /* 4. 👑 TIARAS, CHAPÉUS & ÓCULOS (20 itens) */
    mk('hd-1', 'head', '🎀', 'Lacinho Clássico', 0, 'starter', 'Um lacinho muito lindo!', { starter: true }),
    mk('hd-2', 'head', '👑', 'Coroa Dourada', 35, 'raro', 'Coroa brilhante de campeã!'),
    mk('hd-3', 'head', '🕶️', 'Óculos de Sol Cool', 20, 'comum', 'Estilo total no verão!'),
    mk('hd-4', 'head', '🥽', 'Óculos de Cientista', 25, 'comum', 'Proteção para experimentos!'),
    mk('hd-5', 'head', '🎧', 'Fone Bilíngue Pro', 30, 'comum', 'Hello! Hola! Ouvindo perfeitamente!'),
    mk('hd-6', 'head', '👒', 'Chapéu de Praia', 20, 'comum', 'Protegida do sol!'),
    mk('hd-7', 'head', '🎓', 'Chapéu de Formatura', 50, 'raro', 'Parabéns por aprender tanto!'),
    mk('hd-8', 'head', '🦄', 'Tiara de Unicórnio', 45, 'raro', 'Magia pura!'),
    mk('hd-9', 'head', '🐱', 'Orelhinhas de Gatinho', 25, 'comum', 'Miau! Que fofura!'),
    mk('hd-10', 'head', '🐰', 'Orelhinhas de Coelhinho', 25, 'comum', 'Pula pula coelhinho!'),
    mk('hd-11', 'head', '🎩', 'Cartola de Mágica', 40, 'raro', 'Abracadabra!'),
    mk('hd-12', 'head', '👩‍🍳', 'Chapéu de Chef', 25, 'comum', 'Chef de cozinha nota dez!'),
    mk('hd-13', 'head', '💐', 'Coroa de Flores', 30, 'comum', 'Flores lindas da primavera!'),
    mk('hd-14', 'head', '👓', 'Óculos de Leitura', 20, 'comum', 'Super foco nas histórias!'),
    mk('hd-15', 'head', '🧢', 'Boné Aventureira', 20, 'comum', 'Bora explorar o mundo!'),
    mk('hd-16', 'head', '🤖', 'Antena Robótica', 45, 'raro', 'Bip bop! Modo futuro ligado!'),
    mk('hd-17', 'head', '🦋', 'Tiara de Borboletas', 40, 'raro', 'Leve e colorida!'),
    mk('hd-18', 'head', '⭐', 'Coroa de Estrelas', 65, 'lendario', 'Brilhando intensamente!'),
    mk('hd-19', 'head', '💎', 'Tiara de Diamante', 95, 'lendario', 'Joia rara conquistada com esforço!'),
    mk('hd-20', 'head', '🌈', 'Auréola Arco-Íris', 85, 'lendario', 'Cores mágicas ao redor!'),

    /* 5. 🐾 PETS FOFOS (20 itens) */
    mk('pt-1', 'pet', '🐱', 'Gatinho Mia', 0, 'starter', 'Miau! Vamos aprender juntas!', { starter: true }),
    mk('pt-2', 'pet', '🐶', 'Cachorrinho Pipoca', 25, 'comum', 'Au au! Good job!'),
    mk('pt-3', 'pet', '🦆', 'Patinho Amarelo', 20, 'comum', 'Quá quá! Yellow duck!'),
    mk('pt-4', 'pet', '🐰', 'Coelhinho Algodão', 25, 'comum', 'Pula pula bem feliz!'),
    mk('pt-5', 'pet', '🐸', 'Sapinho Verde', 20, 'comum', 'Webet! Green frog!'),
    mk('pt-6', 'pet', '🦉', 'Coruja Sábia', 40, 'raro', 'Uhuu! Que inteligência brilhante!'),
    mk('pt-7', 'pet', '🐼', 'Pandinha Bambu', 45, 'raro', 'Abraço fofinho de panda!'),
    mk('pt-8', 'pet', '🦊', 'Raposinha Esperta', 45, 'raro', 'Sempre curiosa para descobrir!'),
    mk('pt-9', 'pet', '🐨', 'Coala Soneca', 35, 'comum', 'Calmo e carinhoso!'),
    mk('pt-10', 'pet', '🐹', 'Hamster Bolinha', 25, 'comum', 'Correndo na rodinha!'),
    mk('pt-11', 'pet', '🐢', 'Tartaruga Calma', 30, 'comum', 'Devagar e sempre vencendo!'),
    mk('pt-12', 'pet', '🦜', 'Papagaio Poliglota', 55, 'raro', 'Hello! ¡Hola! Oi!'),
    mk('pt-13', 'pet', '🐬', 'Golfinho Amigo', 60, 'raro', 'Nadando com alegria!'),
    mk('pt-14', 'pet', '🦋', 'Borboleta Dourada', 50, 'raro', 'Voando pelo seu cantinho!'),
    mk('pt-15', 'pet', '🦫', 'Capivara de Curitiba', 65, 'raro', 'A capivara mais simpática do parque!'),
    mk('pt-16', 'pet', '🤖', 'Robozinho Bibi', 55, 'raro', 'Bip bop! Algoritmo concluído!'),
    mk('pt-17', 'pet', '🦄', 'Mini Unicórnio', 95, 'lendario', 'Seu pet mágico lendário!'),
    mk('pt-18', 'pet', '🐉', 'Dragãozinho Amigo', 110, 'lendario', 'Um dragãozinho gentil protetor!'),
    mk('pt-19', 'pet', '🛸', 'Drone Estelar', 85, 'lendario', 'Explorando novos dados!'),
    mk('pt-20', 'pet', '🦩', 'Flamingo Rosa', 40, 'comum', 'Pink flamingo elegante!'),

    /* 6. 🏠 CONSTRUTOR DE CASINHA: MÓVEIS, BRINQUEDOS & COMIDINHAS (27 itens) */
    mk('hs-1', 'house', '📚', 'Estante de Livros', 0, 'starter', 'Tantas histórias incríveis!', { starter: true }),
    mk('hs-2', 'house', '🛏️', 'Cama de Nuvem', 25, 'comum', 'Caminha super fofinha!'),
    mk('hs-3', 'house', '🛋️', 'Sofá Aconchegante', 30, 'comum', 'Ótimo lugar para ler com a família!'),
    mk('hs-4', 'house', '🪴', 'Plantinha Viva', 15, 'comum', 'Cuidar da natureza faz tudo crescer!'),
    mk('hs-5', 'house', '🌈', 'Luminária Arco-Íris', 25, 'comum', 'Iluminando a casinha com cores!'),
    mk('hs-6', 'house', '🪞', 'Penteadeira Mágica', 40, 'raro', 'Perfeita para testar penteados e maquiagens!'),
    mk('hs-7', 'house', '🧸', 'Ursinho Gigante', 25, 'comum', 'Um abraço bem quentinho!'),
    mk('hs-8', 'house', '🎨', 'Cavalete de Pintura', 30, 'comum', 'Criando novas telas!'),
    mk('hs-9', 'house', '🎹', 'Piano Musical', 50, 'raro', 'Dó, ré, mi, fá, sol!'),
    mk('hs-10', 'house', '🎸', 'Guitarra Criativa', 40, 'raro', 'Hora do show!'),
    mk('hs-11', 'house', '🔭', 'Telescópio Espacial', 55, 'raro', 'Olhando as estrelas e planetas!'),
    mk('hs-12', 'house', '🔬', 'Microscópio Cientista', 50, 'raro', 'Descobrindo o mundo invisível!'),
    mk('hs-13', 'house', '🌍', 'Globo Viajante', 35, 'comum', 'Qual país vamos visitar?'),
    mk('hs-14', 'house', '🧁', 'Mesa de Cupcakes', 25, 'comum', 'Cupcakes coloridos de mentirinha!'),
    mk('hs-15', 'house', '🍦', 'Sorveteria na Casinha', 45, 'raro', 'Sorvete de morango e chocolate!'),
    mk('hs-16', 'house', '🚲', 'Bicicleta Rosa', 45, 'raro', 'Passeio divertido no parque!'),
    mk('hs-17', 'house', '🛹', 'Skate Radical', 35, 'comum', 'Equilíbrio e diversão!'),
    mk('hs-18', 'house', '🏡', 'Casa de Bonecas', 60, 'raro', 'Uma minicasinha dentro da casinha!'),
    mk('hs-19', 'house', '📺', 'Cantinho do Cinema', 50, 'raro', 'Pipoca e filme em família!'),
    mk('hs-20', 'house', '💻', 'Mesa de Programação', 55, 'raro', 'Criando jogos e robôs!'),
    mk('hs-21', 'house', '🏆', 'Estante de Troféus', 45, 'raro', 'Todas as conquistas brilhando!'),
    mk('hs-22', 'house', '🎈', 'Balões de Festa', 15, 'comum', 'Uhuu! Dia de comemorar!'),
    mk('hs-23', 'house', '🌻', 'Vaso de Girassóis', 20, 'comum', 'Flores lindas na janela!'),
    mk('hs-24', 'house', '🫖', 'Jogo de Chá', 30, 'comum', 'Chá da tarde com as amigas!'),
    mk('hs-25', 'house', '🔮', 'Bola de Cristal', 75, 'lendario', 'Brilho encantado no quarto!'),
    mk('hs-26', 'house', '🚀', 'Mini Foguete', 80, 'lendario', 'Rumo à Lua e Marte!'),
    mk('hs-27', 'house', '🎠', 'Carrossel Miniatura', 100, 'lendario', 'Uma relíquia mágica na sua casinha!'),

    /* 7. 🌍 7 MUNDOS / CENÁRIOS ILUSTRADOS REAIS (FUNDO DO AVATAR NA HOME E NA CASINHA!) */
    mk('wd-1', 'world', '🛏️', 'Quarto Mágico', 0, 'starter', 'Seu quarto mágico super aconchegante!', { starter: true, exactPrice: true, bgImg: './world-quarto.jpg', bgCss: 'linear-gradient(180deg, #E0F2FE 0%, #FDF2F8 100%)' }),
    mk('wd-2', 'world', '🌻', 'Jardim Encantado', 600, 'raro', 'Bem-vinda ao Jardim Encantado cheio de flores e borboletas!', { exactPrice: true, bgImg: './world-jardim.jpg', bgCss: 'linear-gradient(180deg, #BAE6FD 0%, #DCFCE7 100%)' }),
    mk('wd-3', 'world', '🧁', 'Confeitaria dos Sonhos', 900, 'raro', 'Cheirinho delicioso na Confeitaria dos Sonhos!', { exactPrice: true, bgImg: './world-confeitaria.jpg', bgCss: 'linear-gradient(180deg, #FCE7F3 0%, #FED7AA 100%)' }),
    mk('wd-4', 'world', '🏖️', 'Praia Tropical', 1200, 'raro', 'Sol, mar azul e castelo de areia na Praia Tropical!', { exactPrice: true, bgImg: './world-praia.jpg', bgCss: 'linear-gradient(180deg, #7DD3FC 0%, #FDE68A 100%)' }),
    mk('wd-5', 'world', '🌲', 'Floresta Mágica', 1500, 'lendario', 'Você desbloqueou a Floresta Mágica com vaga-lumes!', { exactPrice: true, bgImg: './world-floresta.jpg', bgCss: 'linear-gradient(180deg, #A7F3D0 0%, #059669 100%)' }),
    mk('wd-6', 'world', '🏰', 'Castelo das Estrelas', 2000, 'lendario', 'Um castelo mágico acima das nuvens brilhantes!', { exactPrice: true, bgImg: './world-castelo.jpg', bgCss: 'linear-gradient(180deg, #DDD6FE 0%, #FBCFE8 100%)' }),
    mk('wd-7', 'world', '🚀', 'Estação Espacial', 2500, 'lendario', 'Conquista épica! Bem-vindos à Estação Espacial!', { exactPrice: true, bgImg: './world-espaco.jpg', bgCss: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)', dark: true }),
    mk('wd-8', 'world', '🎢', 'Parque Beto Carrero', 3500, 'lendario', 'Conquista suprema! Bem-vindos ao Parque Beto Carrero com castelo e montanha-russa!', { exactPrice: true, bgImg: './world-beto-carrero.jpg', bgCss: 'linear-gradient(180deg, #93C5FD 0%, #FDE047 100%)' })
  ];
}
