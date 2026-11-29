# Dossiê Completo de Contexto, Arquitetura e Futuro — Think & Play (STEAM & Idiomas)

## 1. Origem, Propósito e Cenário de Uso
- **Nome oficial do projeto:** **Think & Play** (subtítulo funcional: *STEAM & Idiomas*).
- **Idealizador:** Gustavo Leal dos Santos, pai da **Ester (7 anos)** e da **Liz (4 anos)**, em Curitiba/PR.
- **Objetivo central:** Criar um aplicativo caseiro, leve, lúdico e de alta qualidade pedagógica para micro-sessões de **10 a 15 minutos** nos dias em que estão juntos, sem exigir horas de planejamento prévio do pai.
- **Premissa de simplicidade:** A interface deve ser visual, limpa e com pouco texto na Home para não cansar as crianças nem gerar fricção na mediação.

## 2. Pilares Pedagógicos e Metodológicos
1. **Abordagem Lexical (inFlux):**
   - Prioriza **blocos prontos de linguagem (*chunks*)** e uso comunicativo real em vez de tradução literal ou decoreba de regras gramaticais secas.
   - Sequência natural desejada: **ouvir → compreender → repetir em voz alta → usar em uma situação real**.
   - Repertório inclui inglês do dia a dia/escola de idiomas (ex.: *I like apples and bananas*, *I don't like broccoli*, *How much is it?*, *Purple and pink*, *It's a ball*), conteúdos escolares (alfabetização/sílabas, matemática/dinheiro/contagem) e temas da vida real.
2. **STEAM com Pensamento Crítico e Planejamento:**
   - Ir além de perguntas de memória ou quizzes fechados: estimular **previsão/hipótese ("o que você acha que acontece?") → teste/planejamento/investigação → explicação do raciocínio**.
   - Evoluir para mecânicas ativas de **planejamento com restrição** (ex.: orçamento, espaço ou regras de cenário), **dedução por pistas auditivas (*Listen & Deduce*)** e **ordenação lógica/sequência** de ações ou etapas.
3. **Ciência Cognitiva Aplicada:**
   - **Active Recall:** Tentar responder antes de revelar resposta e justificativa (`Entenda o Motivo`), mantendo a explicação separada do bloco em inglês.
   - **Revisão Espaçada Temporal (`nextReviewAt`):** Agendamento por data real combinando sinal do aquecimento (lembrou fácil vs. precisou de dica), desempenho no desafio e metacognição da criança.
   - **Intercalação:** Mesclar revisão de temas anteriores com o assunto atual em vez de isolar tudo em compartimentos estanques.

## 3. Calibração por Idade, Gamificação e Modo Papai
- **Ester (7 anos):** Tema **Rosa e Azul**, escala padrão, mais autonomia de leitura e desafios com raciocínio, cálculo simples e planejamento.
- **Liz (4 anos):** Tema **Roxo e Rosa**, escala ampliada (`+12%`), menos texto na Home (escondendo controles textuais complexos de tema livre/abas), **leitura em voz alta em `pt-BR`** e `en-US`, reforço afetivo e encerramento celebrativo.
- **Gamificação e Trava Parental:** Estrelas, **Meta Semanal** vinculada a um **Vale-Recompensa** editável, **Mapa de Conquistas** (semáforo de domínio) e **Modo Papai** protegido por desafio matemático para evitar cliques acidentais das crianças em ações destrutivas (*Nova Semana*, *Backup*, *Importar aula JSON*, *Agenda*).

## 4. Histórico Técnico e Estado Atual (v5 → v6 → v6.1)
- **v5 no Google Sites (`sites.google.com/view/thinkandplay`):** Sofria perda de `localStorage` no `F5` porque o Google Sites aninha em `iframe` e rotaciona subdomínios `*-atari-embeds.googleusercontent.com`.
- **v6 no GitHub Pages (inicialmente `gleal895/copiloto-steam`, renomeado na v6.1 para `gleal895/think-and-play` em `https://gleal895.github.io/think-and-play/`):** Resolveu a persistência no `F5`, estado inicial limpo, isolamento entre Ester e Liz, fila temporal no Desafio Relâmpago, hipótese antes do teste na Etapa 2, sanitização XSS e Modo Papai.
- **Correções e melhorias da v6.1:**
  1. **Identidade oficial Think & Play:** Repositório e URL oficial em `https://gleal895.github.io/think-and-play/`, título e arquivos exportados atualizados com migração automática de `copiloto_steam_v6` → `think_and_play_v6`.
  2. **Áudio sem `SyntaxError`:** Substituir `speakText('...')` inline por atributos `data-speak` / `data-lang` com *event delegation* para que apóstrofos (`I don't like broccoli!`, `Let's test it!`, `Let's talk about...`) e aspas nunca quebrem o JS.
  3. **Ranqueamento de voz `en-US` e `pt-BR`:** Priorizar vozes naturais/neurais quando disponíveis, preservando `rate` calibrado (mais lento/claro para a Liz) e feedback visual `"🔊 Falando..."`, além de ampliar o suporte de áudio para opções do Quiz e etapas da Liz.
  4. **Arquivo `.ics` válido (RFC 5545):** Incluir `PRODID`, `UID`, `DTSTAMP` e `DTSTART` (`YYYYMMDDTHHMMSS`, próximo dia às 18h30) no evento `VEVENT`.
  5. **Mobile `360x800px` e UI:** Evitar que o `<header>` cubra `← Voltar` ao rolar durante sessões ou em telas estreitas, aplicar `white-space: nowrap` no botão `Fechar ✕` do modal, atualizar `#star-counter` imediatamente ao concluir a aula e exibir o total de estrelas no toast do Desafio Relâmpago.
  6. **Descoberta de Temas na Home:** Adicionar chips clicáveis de **"Ideias Rápidas"** filtrados por aba + botão **"🎲 Sortear Ideia"** cruzando *chunks* da inFlux, conteúdos escolares e investigação STEAM.
  7. **Mecânicas Interativas na Etapa 2:** Incorporar dinâmicas ativas de **planejamento com restrição** (orçamento), **dedução por pistas auditivas (*Listen & Deduce*)** e **ordenação lógica/sequência**, adaptadas à idade (com áudio de apoio para a Liz, 4 anos).

## 5. Próximos Passos e Roadmap Evolutivo (v6.1 → v7 → v8+)

### Fase A — Estabilização e PWA (v6.1 / v7.0)
1. **PWA Instalável ("Adicionar à Tela Inicial"):**
   - Criar `manifest.json` e `service-worker.js` simples no repositório `think-and-play` para que o app abra em tela cheia sem barra de navegador no celular/tablet e continue funcionando offline.
2. **Autonomia Auditiva Completa para a Liz (4 anos):**
   - Consolidar e expandir botões de ouvir (`pt-BR` e `en-US`) em todas as interações para que uma criança pré-leitora consiga interagir com alta autonomia guiada.

### Fase B — Sincronização Automática Sem Exportar Manualmente (v7.5)
- **Problema a resolver:** O `localStorage` salva perfeitamente no mesmo aparelho, mas não sincroniza sozinho entre dispositivos diferentes (ex.: smartphone Android e notebook) sem exportar/importar `.json`.
- **Caminho 1 — Google Apps Script + Google Sheets (Gratuito e nativo do ecossistema Google):**
  - Criar uma planilha no Google Drive e publicar um Web App em Google Apps Script (`doGet` e `doPost`) recebendo o JSON do estado por perfil/chave e gravando/lendo da aba da planilha.
  - Manter o `localStorage` como cache instantâneo na abertura e sincronizar em segundo plano ao concluir aulas ou abrir o app, com indicador discreto de status de sincronização.
- **Caminho 2 — Firebase Realtime Database / Firestore (Plano Spark gratuito):**
  - Sincronização em tempo real entre dispositivos com persistência offline nativa e regras simples de leitura/escrita para uso familiar.

### Fase C — Geração Dinâmica Real com IA Sem Expor Chave de API (v8.0)
- **Problema a resolver:** Evitar que o gerador de "Tema Livre" fique preso a regras fixas ou exija copiar e colar JSON manualmente toda vez, mantendo a segurança (nunca expor API Key privada diretamente no front-end estático público do GitHub Pages).
- **Arquitetura recomendada:**
  - Usar o **Google Apps Script** como proxy seguro (armazenando a API Key do Gemini via `PropertiesService.getScriptProperties()` no lado do servidor Google) OU permitir que o pai informe opcionalmente uma chave local apenas no **Modo Papai** se preferir chamada direta do navegador.
  - O backend/proxy recebe `{ topic, mode, age, chunksContext }` e retorna um JSON validado com aquecimento intercalado, *chunks* da inFlux, missão STEAM (prever → testar → explicar) e desafio adaptado à faixa etária (7 ou 4 anos), com fallback automático para o gerador local caso fique offline ou atinja limite de cota.

### Fase D — Evolução Pedagógica Contínua
- **Banco de Mecânicas Variadas:** Alternar automaticamente entre *Budget/Packing Planner* (planejamento com restrição), *Listen & Deduce* (pistas auditivas eliminando hipóteses) e *Sequencer* (ordenação lógica de passos) para evitar repetição do mesmo formato.
- **Painel de Evolução para o Pai no Modo Papai:** Visualizar taxa de retenção na revisão espaçada, temas com maior necessidade de reforço (`🔴`) e histórico de metas semanais concluídas.
