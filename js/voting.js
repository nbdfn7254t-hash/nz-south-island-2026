// Family Voting Engine: Instant localStorage + Optional Real-Time Google Sheets (Apps Script) Sync + LINE Share Export
import { FAMILY_MEMBERS, getMember } from './penguins.js';

// ▼ Google Apps Script のウェブアプリURLをここに貼ると、全家族のスマホで自動リアルタイム同期されます！
// （空のままでもブラウザから設定＆ローカル保存＋LINE共有コピーで即利用可能）
export const DEFAULT_VOTE_API_URL = '';

const STORAGE_KEYS = {
  votes: 'nz2026_family_votes_v1',
  comments: 'nz2026_family_comments_v1',
  member: 'nz2026_active_penguin_v1',
  apiUrl: 'nz2026_vote_api_url_v1',
  prep: 'nz2026_prep_checks_v1',
  stamps: 'nz2026_mission_stamps_v1',
  parentTodos: 'nz2026_parent_todos_v1'
};

export class FamilyVoteStore {
  constructor() {
    this.votes = this._loadJSON(STORAGE_KEYS.votes, {});       // { [optionId]: { [memberId]: true } }
    this.comments = this._loadJSON(STORAGE_KEYS.comments, {}); // { [optionId]: { [memberId]: string } }
    this.activeMember = localStorage.getItem(STORAGE_KEYS.member) || 'dad';
    this.prepChecks = this._loadJSON(STORAGE_KEYS.prep, {});
    this.stamps = this._loadJSON(STORAGE_KEYS.stamps, {});
    this.parentTodos = this._loadJSON(STORAGE_KEYS.parentTodos, {});
    this.syncStatus = 'local'; // 'local' | 'syncing' | 'synced' | 'error'
    this.lastSyncAt = null;
    this.listeners = new Set();
  }

  _loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  _saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) fn();
  }

  getApiUrl() {
    const saved = localStorage.getItem(STORAGE_KEYS.apiUrl);
    return (saved && saved.trim()) || DEFAULT_VOTE_API_URL;
  }

  setApiUrl(url) {
    const clean = (url || '').trim();
    if (clean) {
      localStorage.setItem(STORAGE_KEYS.apiUrl, clean);
    } else {
      localStorage.removeItem(STORAGE_KEYS.apiUrl);
    }
    this.notify();
  }

  setActiveMember(memberId) {
    if (!FAMILY_MEMBERS.some(m => m.id === memberId)) return;
    this.activeMember = memberId;
    localStorage.setItem(STORAGE_KEYS.member, memberId);
    this.notify();
  }

  hasVoted(optionId, memberId = this.activeMember) {
    return Boolean(this.votes[optionId]?.[memberId]);
  }

  getVoters(optionId) {
    const map = this.votes[optionId] || {};
    return FAMILY_MEMBERS.filter(m => map[m.id]).map(m => m.id);
  }

  getComment(optionId, memberId = this.activeMember) {
    return this.comments[optionId]?.[memberId] || '';
  }

  getAllComments(optionId) {
    const map = this.comments[optionId] || {};
    return FAMILY_MEMBERS
      .filter(m => map[m.id] && map[m.id].trim().length > 0)
      .map(m => ({ memberId: m.id, text: map[m.id].trim() }));
  }

  async toggleVote(optionId, memberId = this.activeMember) {
    if (!this.votes[optionId]) this.votes[optionId] = {};
    const nextState = !this.votes[optionId][memberId];
    if (nextState) {
      this.votes[optionId][memberId] = true;
    } else {
      delete this.votes[optionId][memberId];
    }
    this._saveJSON(STORAGE_KEYS.votes, this.votes);
    this.notify();

    await this._pushUpdate({
      type: 'vote',
      optionId,
      memberId,
      voted: nextState,
      comment: this.getComment(optionId, memberId)
    });
  }

  async saveComment(optionId, text, memberId = this.activeMember) {
    if (!this.comments[optionId]) this.comments[optionId] = {};
    const clean = (text || '').trim().slice(0, 120);
    if (clean) {
      this.comments[optionId][memberId] = clean;
    } else {
      delete this.comments[optionId][memberId];
    }
    this._saveJSON(STORAGE_KEYS.comments, this.comments);
    this.notify();

    await this._pushUpdate({
      type: 'comment',
      optionId,
      memberId,
      voted: this.hasVoted(optionId, memberId),
      comment: clean
    });
  }

  togglePrep(prepId) {
    this.prepChecks[prepId] = !this.prepChecks[prepId];
    this._saveJSON(STORAGE_KEYS.prep, this.prepChecks);
    this.notify();
  }

  toggleStamp(stampId) {
    this.stamps[stampId] = !this.stamps[stampId];
    this._saveJSON(STORAGE_KEYS.stamps, this.stamps);
    this.notify();
  }

  toggleParentTodo(todoId) {
    this.parentTodos[todoId] = !this.parentTodos[todoId];
    this._saveJSON(STORAGE_KEYS.parentTodos, this.parentTodos);
    this.notify();
  }

  async syncFromCloud() {
    const url = this.getApiUrl();
    if (!url) {
      this.syncStatus = 'local';
      this.notify();
      return false;
    }
    this.syncStatus = 'syncing';
    this.notify();
    try {
      const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}t=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store'
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data && typeof data === 'object') {
        if (data.votes) {
          this.votes = data.votes;
          this._saveJSON(STORAGE_KEYS.votes, this.votes);
        }
        if (data.comments) {
          this.comments = data.comments;
          this._saveJSON(STORAGE_KEYS.comments, this.comments);
        }
        this.syncStatus = 'synced';
        this.lastSyncAt = new Date();
        this.notify();
        return true;
      }
    } catch (err) {
      console.warn('Cloud vote sync failed:', err);
      this.syncStatus = 'error';
      this.notify();
    }
    return false;
  }

  async _pushUpdate(payload) {
    const url = this.getApiUrl();
    if (!url) return;
    this.syncStatus = 'syncing';
    this.notify();
    try {
      // Use text/plain to avoid CORS preflight with Google Apps Script
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.votes) {
          this.votes = data.votes;
          this._saveJSON(STORAGE_KEYS.votes, this.votes);
        }
        if (data?.comments) {
          this.comments = data.comments;
          this._saveJSON(STORAGE_KEYS.comments, this.comments);
        }
        this.syncStatus = 'synced';
        this.lastSyncAt = new Date();
      } else {
        this.syncStatus = 'error';
      }
    } catch (err) {
      console.warn('Cloud vote push failed:', err);
      this.syncStatus = 'error';
    }
    this.notify();
  }

  generateLineShareText(daysData, memberId = this.activeMember) {
    const member = getMember(memberId);
    const lines = [
      `🐧 ${member.name}のNZ南島 希望リスト！`,
      '━━━━━━━━━━━━━━━━'
    ];
    let pickCount = 0;

    for (const day of daysData) {
      const dayPicks = [];
      for (const group of (day.voteGroups || [])) {
        const chosen = [];
        for (const opt of group.options) {
          const voted = this.hasVoted(opt.id, memberId);
          const comment = this.getComment(opt.id, memberId);
          if (voted || comment) {
            pickCount++;
            const cText = comment ? `（💬${comment}）` : '';
            chosen.push(`・${opt.name}${voted ? ' 👍' : ''}${cText}`);
          }
        }
        if (chosen.length) {
          dayPicks.push(`【${group.title}】\n${chosen.join('\n')}`);
        }
      }
      if (dayPicks.length) {
        lines.push(`\n📅 Day ${day.day}（${day.dateShort} ${day.areaShort}）`);
        lines.push(dayPicks.join('\n'));
      }
    }

    if (pickCount === 0) {
      lines.push('\nまだ投票がありません！気になるスポットの「👍行きたい」を押してね！');
    }
    return lines.join('\n');
  }
}
