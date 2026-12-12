/**
 * Confirmações da Fazendinha do Emanuel
 * --------------------------------------------------------------
 * Cole este código em: Planilha Google → Extensões → Apps Script
 * Depois: Implantar → Nova implantação → Tipo "App da Web"
 *   - Executar como: Eu
 *   - Quem pode acessar: Qualquer pessoa
 * Copie o link que termina em /exec e coloque no arquivo config.js do site.
 */

const ABA = 'Confirmações';
const CABECALHO = ['Data', 'Nome', 'Adultos', 'Crianças até 5 anos', 'Crianças maiores e adolescentes', 'Recado'];

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(CABECALHO);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Evita que um nome seja lido como fórmula na planilha
function texto_(v, max) {
  let t = String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

function numero_(v) {
  const n = Math.floor(Number(v) || 0);
  return Math.max(0, Math.min(20, n));
}

function resumo_() {
  const linhas = aba_().getDataRange().getValues().slice(1).filter(r => String(r[1]).trim());
  const lista = linhas.map(r => ({
    data: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
    nome: String(r[1]).replace(/^'/, ''),
    adultos: Number(r[2]) || 0,
    criancas5: Number(r[3]) || 0,
    maiores: Number(r[4]) || 0,
    recado: String(r[5] || '').replace(/^'/, '')
  }));
  const soma = k => lista.reduce((t, x) => t + x[k], 0);
  const adultos = soma('adultos'), criancas5 = soma('criancas5'), maiores = soma('maiores');
  return { ok: true, confirmacoes: lista.length, pessoas: adultos + criancas5 + maiores, adultos, criancas5, maiores, lista };
}

function doGet() {
  return json_(resumo_());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const nome = texto_(d.nome, 80);
    const adultos = numero_(d.adultos), criancas5 = numero_(d.criancas5), maiores = numero_(d.maiores);
    if (nome.length < 2) return json_({ ok: false, erro: 'Escreva o seu nome.' });
    if (adultos + criancas5 + maiores === 0) return json_({ ok: false, erro: 'Informe quantas pessoas vão.' });
    aba_().appendRow([new Date(), nome, adultos, criancas5, maiores, texto_(d.recado, 300)]);
    return json_(resumo_());
  } catch (err) {
    return json_({ ok: false, erro: 'Não foi possível registrar. Tente de novo.' });
  } finally {
    lock.releaseLock();
  }
}
