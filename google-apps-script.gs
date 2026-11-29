/**
 * Think & Play — Backend Gratuito (Google Apps Script + Google Sheets + Proxy Gemini Seguro)
 *
 * COMO ATIVAR EM 3 MINUTOS (sem a mãe precisar da sua conta Google):
 * 1. Crie uma planilha nova no seu Google Drive chamada "ThinkAndPlaySync".
 * 2. Vá em Extensões -> Apps Script e cole TODO este código.
 * 3. Em Configurações do Projeto -> Propriedades do Script, adicione:
 *    - FAMILY_CODE: uma senha curta da família (ex: ester-liz-2026)
 *    - GEMINI_API_KEY (opcional, para gerar aulas com IA): sua chave do Google AI Studio
 * 4. Clique em Implantar -> Nova implantação -> App da Web:
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 * 5. Copie a URL gerada e cole no Modo Papai -> Sincronização entre Casas nos celulares.
 */

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('SyncState');
  if (!sheet) {
    sheet = ss.insertSheet('SyncState');
    sheet.appendRow(['familyCode', 'updatedAt', 'stateJson']);
  }
  return sheet;
}

function isAuthorized(code) {
  const expected = PropertiesService.getScriptProperties().getProperty('FAMILY_CODE') || '';
  if (!expected) return true; // Se não configurou senha ainda, aceita
  return String(code || '').trim() === expected.trim();
}

function doGet(e) {
  try {
    const code = (e && e.parameter && e.parameter.code) || '';
    if (!isAuthorized(code)) {
      return jsonResponse({ ok: false, error: 'Código da família inválido.' });
    }
    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(code)) {
        return jsonResponse({
          ok: true,
          updatedAt: Number(rows[i][1]) || 0,
          state: JSON.parse(rows[i][2])
        });
      }
    }
    return jsonResponse({ ok: true, updatedAt: 0, state: null });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const code = body.code || '';
    if (!isAuthorized(code)) {
      return jsonResponse({ ok: false, error: 'Código da família inválido.' });
    }

    if (body.action === 'generateLesson') {
      return handleGenerateLesson(body);
    }

    // Default action: push state
    const incomingState = body.state;
    const incomingTs = Number(body.updatedAt) || Date.now();
    if (!incomingState || !incomingState.profiles) {
      return jsonResponse({ ok: false, error: 'Estado inválido.' });
    }

    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();
    let rowIdx = -1;
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(code)) {
        rowIdx = i + 1;
        const currentTs = Number(rows[i][1]) || 0;
        if (currentTs > incomingTs) {
          // Nuvem já tem versão mais recente — devolve a mais nova sem sobrescrever
          return jsonResponse({
            ok: true,
            mergedFromCloud: true,
            updatedAt: currentTs,
            state: JSON.parse(rows[i][2])
          });
        }
        break;
      }
    }

    const serialized = JSON.stringify(incomingState);
    if (rowIdx > 0) {
      sheet.getRange(rowIdx, 2, 1, 2).setValues([[incomingTs, serialized]]);
    } else {
      sheet.appendRow([String(code), incomingTs, serialized]);
    }
    return jsonResponse({ ok: true, updatedAt: incomingTs });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function handleGenerateLesson(body) {
  const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    return jsonResponse({ ok: false, error: 'GEMINI_API_KEY não configurada no Apps Script.' });
  }
  const topic = String(body.topic || 'Curiosidade Científica').slice(0, 120);
  const mode = ['english', 'school', 'steam'].includes(body.mode) ? body.mode : 'steam';
  const age = Number(body.age) === 4 ? 4 : 7;

  const prompt = `Crie uma aula infantil para o app Think & Play em JSON ESTRITO sobre "${topic}" (criança de ${age} anos, modo "${mode}", metodologia STEAM + abordagem lexical inFlux). Retorne APENAS JSON puro sem markdown:
{
  "title": "Título curto e divertido",
  "mode": "${mode}",
  "emoji": "🚀",
  "warmups": [{ "q": "Pergunta de memória/ativação", "a": "Resposta curta", "englishPhrase": "Chunk curto em inglês", "why": "Explicação simples do motivo" }],
  "chunks": [{ "en": "Bloco comunicativo em inglês", "pt": "Tradução comunicativa" }, { "en": "Segundo bloco em inglês", "pt": "Tradução comunicativa" }],
  "enigma": { "title": "Desafio prático", "hypothesisPrompt": "Pergunta de previsão antes do teste", "challenge": "Missão prática em casa", "dadTip": "Dica rápida para o pai/mãe" },
  "interactive": { "type": "sequence", "title": "Ordene os 3 passos", "steps": [{ "id": "s1", "order": 1, "text": "Passo 1" }, { "id": "s2", "order": 2, "text": "Passo 2" }, { "id": "s3", "order": 3, "text": "Passo 3" }] },
  "quiz": [{ "q": "Pergunta de raciocínio", "options": ["Certa", "Distrator 1", "Distrator 2"], "correctText": "Certa", "why": "Explicação do raciocínio" }]
}`;

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(apiKey);
  const res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    muteHttpExceptions: true,
    payload: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  const data = JSON.parse(res.getContentText());
  const rawText = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
  if (!rawText) {
    return jsonResponse({ ok: false, error: 'Resposta vazia da API Gemini.' });
  }
  const lesson = JSON.parse(rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim());
  return jsonResponse({ ok: true, lesson });
}
