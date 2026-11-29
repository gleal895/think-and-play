# Dossiê Completo de Contexto, Arquitetura e Futuro — Think & Play

## 1. Origem, Propósito e Cenário de Uso
- **Nome oficial do projeto:** **Think & Play**
- **URL oficial publicada (GitHub Pages):** `https://gleal895.github.io/think-and-play/`
- **Repositório GitHub:** `https://github.com/gleal895/think-and-play`
- **Idealizador:** Gustavo Leal dos Santos, pai da **Ester (7 anos)** e da **Liz (4 anos)**, em Curitiba/PR.
- **Objetivo central:** Criar um aplicativo caseiro, leve, lúdico e de alta qualidade pedagógica para aprender brincando com a Ester e a Liz nos dias em que estão juntos, sem exigir horas de planejamento prévio do pai.
- **Premissa de tempo livre (sem limite de 15 minutos):** O **Think & Play** funciona muito bem tanto para sessões rápidas quanto para sessões longas e contínuas — **não existe limite fixo de 15 minutos**. Se a Ester e a Liz quiserem brincar e aprender por bastante tempo seguido, podem jogar quantas rodadas, aulas e desafios quiserem (`🔄 Jogar Nova Rodada` ilimitado), sempre se divertindo e aprendendo.
- **Premissa de simplicidade visual:** A Home permanece visual, limpa e com pouco texto para não cansar as crianças nem gerar fricção na mediação; os jogos ficam organizados em um hub dedicado (**🎮 Oficina de Jogos**).

## 2. Pilares Pedagógicos e Metodológicos
1. **Abordagem Lexical (inFlux):**
   - Prioriza **blocos prontos de linguagem (*chunks*)** e uso comunicativo real em vez de tradução literal ou decoreba de regras gramaticais secas.
   - Sequência natural desejada: **ouvir → compreender → repetir em voz alta → usar em uma situação real**.
   - Repertório inclui inglês do dia a dia/escola de idiomas (ex.: *I like apples and bananas*, *I don't like broccoli*, *How much is it?*, *Purple and pink*, *It's a ball*), conteúdos escolares (alfabetização/sílabas, matemática/dinheiro/contagem) e temas da vida real.
2. **STEAM com Pensamento Crítico e Planejamento:**
   - Ir além de perguntas de memória ou quizzes fechados: estimular **previsão/hipótese ("o que você acha que acontece?") → teste/planejamento/investigação → explicação do raciocínio**.
   - Mecânicas ativas incorporadas na Etapa 2: **planejamento com restrição** (orçamento/cenário), **dedução por pistas auditivas (*Listen & Deduce*)** e **ordenação lógica/sequência** de ações ou etapas.
3. **Ciência Cognitiva Aplicada:**
   - **Active Recall:** Tentar responder antes de revelar resposta e justificativa (`Entenda o Motivo`), mantendo a explicação separada do bloco em inglês.
   - **Revisão Espaçada Temporal (`nextReviewAt`):** Agendamento por data real combinando sinal do aquecimento (lembrou fácil vs. precisou de dica), desempenho no desafio e metacognição da criança.
   - **Intercalação:** Mesclar revisão de temas anteriores com o assunto atual em vez de isolar tudo em compartimentos estanques.
4. **Aprendizagem Lúdica Ilimitada — 🎮 Oficina de Jogos (Estilo inFlux + STEAM + Escola):**
   - **👂 Listen & Point:** áudio em inglês (`en-US`) com opção lenta (`🐢 Bem Devagar`) + 3 cartões grandes sem exigência de leitura (Liz) ou 4 cartões (Ester).
   - **🃏 Jogo da Memória com Áudio:** grade **3×2 (3 pares)** com áudio automático em inglês ao virar para a Liz; grade **4×2 (4 pares)** para a Ester alternando entre *Inglês Lexical* e *Contas & Sílabas*.
   - **🔄 Flashcards Viráveis (Flip Cards):** baralho 3D alimentado pelos *chunks* e tópicos do perfil ativo (incluindo aulas importadas via IA), com áudio automático ao virar e botões `"✅ Já sei!"` / `"🔁 Treinar de novo"`.
   - **🔗 Ligar os Pontos / Associar Pares:** duas colunas lado a lado com destaque colorido numerado por par conectado (chunks, troco/contas e sílabas para Ester; cores/bichinhos com áudio de apoio para Liz).
   - **🔤 Cruzadinha Infantil (Ester, 7 anos) / 🧩 Monta-Sequência Visual (Liz, 4 anos):** mini-cruzadinha interativa no estilo inFlux com dicas por emoji, `🔊 Ouvir` e botão `"💡 Dica de Letra"` para a Ester; substituída por **Monta-Sequência Visual** com emojis e áudio no perfil pré-leitor da Liz.

## 3. Calibração por Idade, Gamificação e Modo Papai
- **Ester (7 anos):** Tema **Rosa e Azul**, escala padrão, mais autonomia de leitura, planejamento com restrição, cruzadinha infantil, chips de "Ideias Rápidas" + `"🎲 Sortear Ideia"` e desafios de raciocínio/cálculo.
- **Liz (4 anos):** Tema **Roxo e Rosa**, escala ampliada (`+12%`), menos texto na Home (escondendo abas e campo livre), **leitura em voz alta em `pt-BR`** e `en-US` (inclusive nas opções do Quiz e nos jogos), reforço afetivo, Memória 3×2 e Monta-Sequência Visual no lugar da cruzadinha escrita.
- **Gamificação e Trava Parental:** Estrelas acumuladas tanto nas aulas quanto na Oficina de Jogos, **Meta Semanal** vinculada a um **Vale-Recompensa** editável, **Mapa de Conquistas** (semáforo de domínio) e **Modo Papai** protegido por desafio matemático para evitar cliques acidentais das crianças em ações destrutivas (*Nova Semana*, *Backup*, *Importar aula JSON*, *Agenda*).

## 4. Histórico Técnico e Estado Atual (v5 → v6 → v6.1)
- **v5 no Google Sites (`sites.google.com/view/thinkandplay`):** Sofria perda de `localStorage` no `F5` porque o Google Sites aninha em `iframe` e rotaciona subdomínios `*-atari-embeds.googleusercontent.com`.
- **v6 no GitHub Pages:** Resolveu persistência no `F5`, estado inicial limpo, isolamento Ester/Liz, fila temporal no Desafio Relâmpago, hipótese antes do teste na Etapa 2, sanitização XSS e Modo Papai.
- **v6.1 — Think & Play (`https://gleal895.github.io/think-and-play/` | repo `gleal895/think-and-play`):**
  1. **Identidade oficial Think & Play:** Renomeação integral no `<title>`, cabeçalho, backup, `.ics`, Google Agenda, prompt de IA, repositório e URL oficial, com migração suave de `localStorage`.
  2. **Premissa de tempo livre:** Removida qualquer restrição/enquadramento de limite de 15 minutos; rodadas ilimitadas nas aulas e jogos.
  3. **Áudio sem `SyntaxError` + Ranqueamento de Voz:** Substituição de `speakText('...')` inline por `data-speak` / `data-lang` com *event delegation* global + priorização de vozes naturais/neurais (`en-US` e `pt-BR`), velocidade calibrada e feedback `"🔊 Falando..."`.
  4. **Arquivo `.ics` válido (RFC 5545):** `PRODID`, `CALSCALE`, `UID`, `DTSTAMP`, `DTSTART` (próximo dia às 18h30), `DURATION` e `RRULE`.
  5. **Mobile `360x800px` e UI:** Sem sobreposição do `<header>` ao rolar sessões/jogos, `white-space: nowrap` no botão `Fechar ✕`, `#star-counter` atualizado imediatamente na celebração e soma real de estrelas no toast do Desafio Relâmpago.
  6. **Descoberta de Temas na Home:** Chips clicáveis de **"Ideias Rápidas"** por aba + botão **"🎲 Sortear Ideia"**.
  7. **Mecânicas Interativas na Etapa 2:** *Budget Planner*, *Listen & Deduce* e *Sequencer* adaptados por idade.
  8. **🎮 Oficina de Jogos:** Hub completo com os 5 jogos (Listen & Point, Memória com Áudio, Flashcards Viráveis, Ligar os Pontos e Cruzadinha Infantil / Monta-Sequência Visual), todos com `🔄 Jogar Nova Rodada` ilimitado e pontuação de estrelas.

## 5. Próximos Passos e Roadmap Evolutivo (v6.1 → v7 → v8+)

### Fase A — PWA Instalável (v7.0)
1. **PWA ("Adicionar à Tela Inicial"):**
   - Criar `manifest.json`, ícones e `service-worker.js` no repositório `think-and-play` para que o app abra em tela cheia sem barra de navegador no celular/tablet e continue funcionando offline.
2. **Controle Extra no Modo Papai:**
   - Adicionar opção com dupla confirmação para restaurar estado padrão de fábrica (útil para testes ou reinício limpo) e painel de progresso semanal.

### Fase B — Sincronização Automática Sem Exportar Manualmente (v7.5)
- **Problema a resolver:** O `localStorage` salva perfeitamente no mesmo aparelho, mas não sincroniza sozinho entre dispositivos diferentes (ex.: smartphone Android e notebook) sem exportar/importar `.json`.
- **Caminho 1 — Google Apps Script + Google Sheets (Gratuito e nativo do ecossistema Google):**
  - Planilha no Google Drive + Web App em Google Apps Script (`doGet` e `doPost`) persistindo o estado JSON por perfil/chave, usando `localStorage` como cache instantâneo com sync em segundo plano.
- **Caminho 2 — Firebase Realtime Database / Firestore (Plano Spark gratuito):**
  - Sincronização em tempo real entre dispositivos com persistência offline nativa.

### Fase C — Geração Dinâmica Real com IA Sem Expor Chave de API (v8.0)
- **Arquitetura recomendada:**
  - Usar o **Google Apps Script** como proxy seguro (API Key do Gemini guardada via `PropertiesService.getScriptProperties()`) OU chave opcional local configurável apenas dentro do **Modo Papai**.
  - Gera aulas, novos pares de jogos e cruzadinhas sob demanda respeitando idade (7 ou 4 anos), abordagem lexical inFlux e STEAM, com fallback offline automático.

### Fase D — Evolução Pedagógica Contínua
- **Painel de Evolução no Modo Papai:** Taxa de retenção na revisão espaçada, temas em reforço (`🔴`), jogos favoritos e histórico de metas semanais concluídas.
