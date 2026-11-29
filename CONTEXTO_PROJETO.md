# Dossiê Completo de Contexto, Arquitetura e Futuro — Think & Play

## 1. Origem, Propósito e Cenário de Uso
- **Nome oficial do projeto:** **Think & Play**
- **URL oficial publicada (GitHub Pages):** `https://gleal895.github.io/think-and-play/`
- **Repositório GitHub:** `https://github.com/gleal895/think-and-play`
- **Idealizador:** Gustavo Leal dos Santos, pai da **Ester (7 anos)** e da **Liz (4 anos)**, em Curitiba/PR.
- **Objetivo central:** Criar um aplicativo caseiro, leve, lúdico e de alta qualidade pedagógica para aprender brincando com a Ester e a Liz — tanto na casa do pai quanto na casa da mãe (sem a mãe precisar da conta Google do pai).
- **Premissa de tempo livre (sem limite de 15 minutos):** O **Think & Play** funciona muito bem tanto para sessões rápidas quanto para brincar e aprender por bastante tempo seguido, com rodadas ilimitadas (`🔄 Jogar Nova Rodada`) nas aulas e na Oficina de Jogos.
- **Premissa de simplicidade visual:** A Home permanece visual, limpa e com pouco texto; os jogos ficam no hub dedicado (**🎮 Oficina de Jogos**) e controles administrativos ficam protegidos no **🔒 Modo Papai**.

## 2. Pilares Pedagógicos e Metodológicos
1. **Abordagem Lexical (inFlux):** Blocos prontos de linguagem (*chunks*) e uso comunicativo real (ouvir → compreender → repetir em voz alta → usar em contexto), sem tradução literal nem regras gramaticais secas.
2. **STEAM com Pensamento Crítico e Planejamento:** Ciclo **prever/hipótese → testar/planejar → explicar o motivo**, com 3 mecânicas interativas na Etapa 2 (*Planejador com Restrição/Orçamento*, *Listen & Deduce* e *Sequência Lógica*).
3. **Ciência Cognitiva Aplicada:** Active Recall (explicação separada da frase em inglês), Revisão Espaçada Temporal (`nextReviewAt`) e Intercalação no aquecimento.
4. **🎮 Oficina de Jogos (Ilimitada):**
   - **👂 Listen & Point:** áudio normal e bem devagar (`🐢`) + 3 cartões grandes sem leitura (Liz) ou 4 cartões (Ester).
   - **🃏 Memória com Áudio:** 3×2 com áudio automático em inglês (Liz) ou 4×2 em *Inglês Lexical* / *Contas & Sílabas* (Ester).
   - **🔄 Flashcards Viráveis:** flip 3D alimentado pelos *chunks* do perfil, com áudio sem virar a carta ao clicar em `🔊` e botões `"✅ Já sei!"` / `"🔁 Treinar de novo"`.
   - **🔗 Ligar os Pontos:** 2 colunas com destaque colorido numerado e áudio de apoio.
   - **🔤 Cruzadinha Infantil (5 pacotes para Ester, 7 anos) / 🧩 Monta-Sequência Visual (Liz, 4 anos):** cruzadinha com dicas por emoji, `🔊 Ouvir` e `💡 Dica de Letra` para Ester; substituída por sequência visual com áudio para a Liz.

## 3. Histórico de Evolução e Entregas até a Versão 8.0 (Atual)
- **v5 (Google Sites):** Perdia `localStorage` no F5 pela rotação de subdomínios `*-atari-embeds.googleusercontent.com`.
- **v6 → v6.1 (GitHub Pages `gleal895/think-and-play`):** Persistência real no F5, isolamento Ester/Liz, revisão espaçada temporal, ciclo prever-testar, Modo Papai, `.ics` RFC 5545, áudio via `data-speak` sem `SyntaxError`, `stripEmojisForSpeech` e **🎮 Oficina de Jogos**.
- **v7.0 → v7.6:** PWA instalável offline, ilustração storybook da família (`family-art.jpg`), sincronização ao vivo entre casas via Google Apps Script (`ThinkAndPlaySync`), banco Pareto 80/20, ciclo adaptativo fechado de erros (`weakItems`), barras de progresso, `📌 Como fazer:` + `🔊 Ouvir` universal e aulas coesas.
- **v7.7 — Voz Neural Natural (0 Tokens no Reuso):** Motor de áudio em 3 camadas: (1) `IndexedDB` permanente local (`ThinkAndPlayAudioDB`) com conversor PCM→WAV; (2) proxy `action: 'tts'` no Apps Script (`gemini-2.5-flash-preview-tts`, voz `Aoede`) com aba compartilhada `AudioCache` no Sheets (0 tokens no reuso entre casas); (3) fallback automático `Web Speech API`.
- **v8.0 — Arquitetura Pedagógica Completa (Escola Particular Forte + WEF 2030 + Meu Cantinho):**
  1. **Anti-Paralisia por Análise na Home:** Destaque principal único (**⭐ Missão do Dia** escolhida automaticamente equilibrando os 5 mundos e priorizando reforços); após concluir, libera destaque para **Estudo Extra por Tema** e **Oficina de Jogos**.
  2. **5 Mundos com Ícones Grandes (sem o termo técnico "STEAM"):** `🗣️ Inglês no Dia a Dia`, `📖 Leitura & Escrita`, `🔢 Números & Lógica`, `🔬 Ciências & Invenções` e `🤖 Mundo Digital & Emoções` (IA & Dados, Segurança Cibernética, Pensamento Crítico, Criatividade, Resiliência, Empatia & Liderança — WEF 2030).
  3. **Currículo Equilibrado (`curriculum-v8.js`):** 15 aulas organizadas em trilhas numeradas para a Ester (3 por mundo) e 10 aulas para a Liz (2 por mundo), com **Anatomia Clara em 4 Etapas (`💡 Aprender → 🛠️ Praticar → 🎯 Testar → 🌡️ Fechar`)** incluindo Mini-Aula visual com áudio.
  4. **🏠 Meu Cantinho (Inspirado no *Avatar World*):** Avatar + Pet + Quarto decorável com interações faladas e **🎁 Caixas Surpresa** ganhas ao concluir missões ou a cada 2 rodadas de jogos.
  5. **🧭 Radar de Desenvolvimento Progressivo por Idade (Modo Papai):** Compara conhecimento atual vs. marcos esperados de **Escola Particular Forte + WEF 2030** de **4 a 9 anos** (evolutivo conforme Ester e Liz crescem), com checklist interativo por mundo.
  6. **Correções de UX/Áudio:** Cabeçalho fixo em `16px` (nunca muda de tamanho ao alternar Ester ↔ Liz), pronúncia fonética correta de sílabas (`chô`, `cô`, `lá-te`) e pergunta natural na Etapa 4 (`"O que você achou desta aula?"`).

## 4. Como Ativar a Nuvem entre Casas e a IA em 3 Minutos (Opcional)
1. Crie uma planilha no seu Google Drive chamada `ThinkAndPlaySync`.
2. Vá em **Extensões → Apps Script** e cole o arquivo `google-apps-script.gs` deste repositório.
3. Em **Configurações do Projeto → Propriedades do Script**, adicione `FAMILY_CODE` (ex.: `ester-liz-2026`) e, se quiser geração dinâmica com IA, `GEMINI_API_KEY` (chave gratuita do Google AI Studio).
4. Clique em **Implantar → Nova implantação → App da Web** (*Executar como: Eu* / *Quem pode acessar: Qualquer pessoa*).
5. Cole a URL gerada e o `FAMILY_CODE` no **🔒 Modo Papai → ☁️ Sincronização entre Casas** nos celulares da sua casa e da casa da mãe.
