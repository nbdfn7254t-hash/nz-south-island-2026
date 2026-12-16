/**
 * NZ南島家族旅行 2026-2027 リアルタイム投票バックエンド (Google Apps Script)
 *
 * 【3分セットアップ手順】
 * 1. Google スプレッドシートを新規作成（名前例：NZ2026家族投票）
 * 2. 上部メニュー「拡張機能」→「Apps Script」を開く
 * 3. 元々あるコードを全部消して、このファイルの中身をそのまま貼り付けて保存
 * 4. 右上「デプロイ」→「新しいデプロイ」
 *    - 種類：ウェブアプリ
 *    - 次のユーザーとして実行：自分
 *    - アクセスできるユーザー：全員
 * 5. 表示されたウェブアプリURL（https://script.google.com/macros/s/.../exec）をコピー
 * 6. サイトの「投票まとめ」タブにある同期設定欄に貼るか、js/voting.js の DEFAULT_VOTE_API_URL に貼って更新！
 */

const SHEET_NAME = 'Votes';

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['optionId', 'memberId', 'voted', 'comment', 'updatedAt']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function buildState_() {
  const sheet = getOrCreateSheet_();
  const rows = sheet.getDataRange().getValues();
  const votes = {};
  const comments = {};

  for (let i = 1; i < rows.length; i++) {
    const [optionId, memberId, voted, comment] = rows[i];
    if (!optionId || !memberId) continue;
    if (voted === true || String(voted).toLowerCase() === 'true') {
      if (!votes[optionId]) votes[optionId] = {};
      votes[optionId][memberId] = true;
    }
    const c = String(comment || '').trim();
    if (c) {
      if (!comments[optionId]) comments[optionId] = {};
      comments[optionId][memberId] = c;
    }
  }
  return { ok: true, votes: votes, comments: comments };
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify(buildState_()))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const optionId = String(body.optionId || '').trim();
    const memberId = String(body.memberId || '').trim();
    const voted = Boolean(body.voted);
    const comment = String(body.comment || '').trim().slice(0, 120);

    if (!optionId || !memberId) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Missing optionId or memberId' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getOrCreateSheet_();
    const rows = sheet.getDataRange().getValues();
    let foundRow = -1;
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === optionId && String(rows[i][1]) === memberId) {
        foundRow = i + 1;
        break;
      }
    }

    const now = new Date().toISOString();
    if (foundRow > 0) {
      sheet.getRange(foundRow, 3, 1, 3).setValues([[voted, comment, now]]);
    } else {
      sheet.appendRow([optionId, memberId, voted, comment, now]);
    }

    return ContentService
      .createTextOutput(JSON.stringify(buildState_()))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
