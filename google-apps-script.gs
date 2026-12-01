/**
 * Think & Play — Backend Gratuito (Google Apps Script + Google Sheets + Gemini TTS & Aulas IA)
 *
 * Recursos incluídos:
 * 1. Sincronização automática entre casas (aba SyncState) protegida por FAMILY_CODE (mãe não precisa de conta Google).
 * 2. Voz Neural Natural (action="tts") via gemini-2.5-flash-preview-tts com CACHE COMPARTILHADO PERMANENTE na aba AudioCache:
 *    - Cada frase é gerada UMA ÚNICA VEZ (mínimo consumo de tokens).
 *    - Todas as reproduções seguintes em qualquer casa/celular saem do cache (0 tokens!).
 * 3. Geração dinâmica de aulas personalizadas via Gemini (action="generateLesson").
 *
 * Propriedades do Script (Configurações do projeto -> Propriedades do script):
 * - FAMILY_CODE: ex. ester-liz-2026
 * - GEMINI_API_KEY: chave gratuita do Google AI Studio (https://aistudio.google.com/apikey)
 */

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function isAuthorized(code) {
  const expected = PropertiesService.getScriptProperties().getProperty('FAMILY_CODE') || '';
  if (!expected) return true;
  return String(code || '').trim() === expected.trim();
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const code = params.code || '';
    if (!isAuthorized(code)) {
      return jsonResponse({ ok: false, error: 'Código da família inválido.' });
    }
    if (params.action === 'tts') {
      return handleNeuralTTS({ text: params.text || '', lang: params.lang || 'en-US' });
    }
    const sheet = getOrCreateSheet('SyncState', ['familyCode', 'updatedAt', 'stateJson']);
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

    if (body.action === 'tts') {
      return handleNeuralTTS(body);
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

    const sheet = getOrCreateSheet('SyncState', ['familyCode', 'updatedAt', 'stateJson']);
    const rows = sheet.getDataRange().getValues();
    let rowIdx = -1;
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(code)) {
        rowIdx = i + 1;
        const currentTs = Number(rows[i][1]) || 0;
        if (currentTs > incomingTs) {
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
    if (serialized.length > 49000) {
      return jsonResponse({ ok: false, error: 'Estado excedeu limite de célula (' + serialized.length + ' chars).' });
    }
    if (rowIdx > 0) {
      sheet.getRange(rowIdx, 2, 1, 2).setValues([[incomingTs, serialized]]);
    } else {
      sheet.appendRow([String(code), incomingTs, serialized]);
    }
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true, updatedAt: incomingTs });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

/* ==================== VOZ NEURAL GEMINI TTS + CACHE COMPARTILHADO (0 TOKENS NO REUSO) ==================== */
function getAudioFromCacheSheet(cacheKey) {
  const sheet = getOrCreateSheet('AudioCache', ['cacheKey', 'mimeType', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']);
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === cacheKey) {
      const mimeType = String(rows[i][1] || 'audio/L16;codec=pcm;rate=24000');
      let b64 = '';
      for (let c = 2; c < rows[i].length; c++) {
        if (rows[i][c]) b64 += String(rows[i][c]);
      }
      if (b64) return { mimeType, audioBase64: b64 };
    }
  }
  return null;
}

function saveAudioToCacheSheet(cacheKey, mimeType, b64) {
  // Limite de segurança por célula no Sheets é 50.000 chars; dividimos em blocos de 45.000 (até ~540KB base64)
  const CHUNK_SIZE = 45000;
  if (!b64 || b64.length > CHUNK_SIZE * 12) return;
  const sheet = getOrCreateSheet('AudioCache', ['cacheKey', 'mimeType', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12']);
  const row = [cacheKey, mimeType];
  for (let i = 0; i < 12; i++) {
    row.push(b64.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE));
  }
  sheet.appendRow(row);
  SpreadsheetApp.flush();
}

function handleNeuralTTS(body) {
  const rawText = String(body.text || '').trim().slice(0, 260);
  const rawLang = String(body.lang || 'en-US').toLowerCase();
  const lang = rawLang.startsWith('pt') ? 'pt-BR' : (rawLang.startsWith('es') ? 'es-ES' : 'en-US');
  if (!rawText) return jsonResponse({ ok: false, error: 'Texto vazio.' });

  const cacheKey = lang + '|' + rawText.toLowerCase();

  // 1) Cache rápido em memória (CacheService — 6h)
  const memCache = CacheService.getScriptCache();
  const memKey = 'tts_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, cacheKey));
  const memHit = memCache.get(memKey);
  if (memHit) {
    return jsonResponse({ ok: true, cached: 'memory', mimeType: 'audio/L16;codec=pcm;rate=24000', audioBase64: memHit });
  }

  // 2) Cache permanente compartilhado na planilha AudioCache (0 tokens!)
  const sheetHit = getAudioFromCacheSheet(cacheKey);
  if (sheetHit) {
    if (sheetHit.audioBase64.length < 95000) {
      try { memCache.put(memKey, sheetHit.audioBase64, 21600); } catch (e) {}
    }
    return jsonResponse({ ok: true, cached: 'sheet', mimeType: sheetHit.mimeType, audioBase64: sheetHit.audioBase64 });
  }

  // 3) Gera apenas na 1ª vez usando Gemini 2.5 Flash TTS com separação rigorosa de idioma
  const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    return jsonResponse({ ok: false, error: 'GEMINI_API_KEY não configurada.' });
  }

  const promptPrefix = lang === 'pt-BR'
    ? 'Fale APENAS em português do Brasil natural, alegre e carinhoso para crianças: '
    : (lang === 'es-ES'
      ? 'Habla ÚNICAMENTE en español claro, alegre y cariñoso para niños: '
      : 'Speak ONLY in native American English warmly and clearly for a child: ');

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=' + encodeURIComponent(apiKey);
  const payload = {
    contents: [{ parts: [{ text: promptPrefix + rawText }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Aoede' }
        }
      }
    }
  };

  const res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    muteHttpExceptions: true,
    payload: JSON.stringify(payload)
  });

  if (res.getResponseCode() !== 200) {
    return jsonResponse({ ok: false, error: 'TTS HTTP ' + res.getResponseCode() });
  }

  const data = JSON.parse(res.getContentText());
  const part = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0];
  const inline = part && part.inlineData;
  if (!inline || !inline.data) {
    return jsonResponse({ ok: false, error: 'Áudio não retornado pelo modelo.' });
  }

  const mimeType = inline.mimeType || 'audio/L16;codec=pcm;rate=24000';
  saveAudioToCacheSheet(cacheKey, mimeType, inline.data);
  if (inline.data.length < 95000) {
    try { memCache.put(memKey, inline.data, 21600); } catch (e) {}
  }

  return jsonResponse({ ok: true, cached: 'generated', mimeType: mimeType, audioBase64: inline.data });
}

/* ==================== GERAÇÃO DINÂMICA DE AULAS VIA GEMINI ==================== */
function handleGenerateLesson(body) {
  const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    return jsonResponse({ ok: false, error: 'GEMINI_API_KEY não configurada no Apps Script.' });
  }
  const topic = String(body.topic || 'Curiosidade Científica').slice(0, 120);
  const mode = ['english', 'school', 'steam'].includes(body.mode) ? body.mode : 'steam';
  const age = Number(body.age) === 4 ? 4 : 7;

  const chunksRule = mode === 'english'
    ? '"chunks": [{ "en": "Frase do dia a dia em inglês", "pt": "Tradução natural" }, { "en": "Segunda frase", "pt": "Tradução natural" }],'
    : '"chunks": [],';

  const prompt = `Crie uma aula infantil para o Think & Play em JSON ESTRITO sobre "${topic}" (criança de ${age} anos, modo "${mode}", linguagem simples sem jargões técnicos). Não misture inglês se o modo não for "english". Retorne APENAS JSON puro:
{
  "title": "Título curto",
  "mode": "${mode}",
  "emoji": "🚀",
  "warmups": [{ "q": "Pergunta clara de ativação", "a": "Resposta curta", "englishPhrase": "${mode === 'english' ? 'Frase em inglês' : ''}", "why": "Explicação simples" }],
  ${chunksRule}
  "enigma": { "title": "Atividade prática", "hypothesisPrompt": "Pergunta para conversar antes de começar", "challenge": "Missão prática simples", "dadTip": "Dica rápida para o pai/mãe" },
  "interactive": { "type": "sequence", "title": "Toque nos passos na ordem certa (1º → 2º → 3º)", "steps": [{ "id": "s1", "order": 1, "text": "Passo 1" }, { "id": "s2", "order": 2, "text": "Passo 2" }, { "id": "s3", "order": 3, "text": "Passo 3" }] },
  "quiz": [{ "q": "Pergunta clara de raciocínio", "options": ["Certa", "Distrator 1", "Distrator 2"], "correctText": "Certa", "why": "Explicação do raciocínio" }]
}`;

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey);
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
  return jsonResponse({ ok: true, lesson: lesson });
}
