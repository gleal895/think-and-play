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

## 3. Histórico de Evolução e Entregas da Versão 7.0 (Atual)
- **v5 (Google Sites):** Perdia `localStorage` no F5 pela rotação de subdomínios `*-atari-embeds.googleusercontent.com`.
- **v6 → v6.1 (GitHub Pages `gleal895/think-and-play`):** Persistência real no F5, isolamento Ester/Liz, revisão espaçada temporal, ciclo STEAM prever-testar, Modo Papai, `.ics` RFC 5545, chips + `🎲 Sortear Ideia`, áudio via `data-speak` sem `SyntaxError`, remoção de leitura duplicada de emojis (`stripEmojisForSpeech`) e **🎮 Oficina de Jogos**.
- **v7.0 — Pacote Completo de Evolução (Entregue):**
  1. **PWA Instalável Offline (`manifest.json`, `icon.svg`, `service-worker.js`):** Instalável na tela inicial do celular/tablet em tela cheia (`standalone`), botão automático `📲 Instalar App` quando suportado e cache offline (network-first para HTML + cache-first para assets).
  2. **Áudio Aprimorado & Seletor de Voz no Modo Papai:** Filtro `stripEmojisForSpeech()` (nunca lê nome do emoji duplicado), captura de clique em `[data-speak]` (botões `🔊` dentro de Flashcards e Ligar os Pontos não acionam o cartão pai), ranqueamento priorizando vozes neurais naturais (`Ana`/`Jenny`/`Aria` em `en-US` e `Thalita`/`Francisca` em `pt-BR`) + seletor manual de voz e botões de teste dentro do Modo Papai.
  3. **☁️ Sincronização Automática entre Casas (`google-apps-script.gs`):** Backend pronto em Google Apps Script + Google Sheets autenticado apenas por **Código Secreto da Família** (a mãe acessa da casa dela sem precisar da conta Google do pai), com `updatedAt`, pull automático ao abrir, push com debounce ao salvar e indicador `☁️ Sincronizado` / `📴 Offline`.
  4. **✨ Geração Dinâmica Real com IA (Segura + Fallback Offline):** `startCustomTopic()` usa automaticamente o proxy seguro do Google Apps Script (`action=generateLesson` com `GEMINI_API_KEY` em `ScriptProperties` — nunca exposta no GitHub Pages) ou chave Gemini local opcional no Modo Papai, com fallback instantâneo para o gerador local caso esteja offline.
  5. **📊 Painel de Evolução no Modo Papai:** % de domínio (`🟢`), aulas concluídas, rodadas jogadas na Oficina (`gamesPlayed`), distribuição `🟢/🟡/🔴` e lista rápida de temas em reforço (`🔴`) com botão `▶️ Treinar`.
  6. **Expansão & Manutenção:** **5 Cruzadinhas Infantis** validadas na Oficina de Jogos da Ester + botão **⚠️ Restaurar Padrão** com dupla confirmação no Modo Papai.

## 4. Como Ativar a Nuvem entre Casas e a IA em 3 Minutos (Opcional)
1. Crie uma planilha no seu Google Drive chamada `ThinkAndPlaySync`.
2. Vá em **Extensões → Apps Script** e cole o arquivo `google-apps-script.gs` deste repositório.
3. Em **Configurações do Projeto → Propriedades do Script**, adicione `FAMILY_CODE` (ex.: `ester-liz-2026`) e, se quiser geração dinâmica com IA, `GEMINI_API_KEY` (chave gratuita do Google AI Studio).
4. Clique em **Implantar → Nova implantação → App da Web** (*Executar como: Eu* / *Quem pode acessar: Qualquer pessoa*).
5. Cole a URL gerada e o `FAMILY_CODE` no **🔒 Modo Papai → ☁️ Sincronização entre Casas** nos celulares da sua casa e da casa da mãe.
