/* Dựng bằng cong-cu/dung_dau_truong.py, đừng sửa tay. Giao diện và máy đua: skill happy-racing-tieng-anh (bản SUA). */
/* ===== CORE ENGINE (shared by all 4 themes) — inlined by scripts/build_game.py ===== */
const DATA = window.DUA_DATA;
const META = DATA.meta || {};
const QUESTIONS = DATA.questions || [];

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const fmtTime = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/* Levels: derived from meta.levels or from the "level" values in the questions */
function getLevels() {
  if (META.levels && META.levels.length) return META.levels;
  const ids = [...new Set(QUESTIONS.map(q => q.level))].sort((a, b) => a - b);
  return ids.map(id => ({ id, name: 'Level ' + id, desc: '' }));
}
const LEVELS = getLevels();
const levelInfo = (id) => LEVELS.find(l => l.id === id) || { id, name: 'Level ' + id, desc: '' };
const questionsOfLevel = (id) => QUESTIONS.filter(q => q.level === id);
const isBossLevel = (id) => { const l = levelInfo(id); return !!l.boss || (id === LEVELS[LEVELS.length - 1].id && LEVELS.length > 1 && META.lastLevelIsBoss !== false); };

/* A question's options, optionally shuffled while remembering the correct one */
function buildOptions(q) {
  const items = q.options.map((t, i) => ({ text: t, correct: i === q.correct }));
  return (META.shuffleOptions && !q.noShuffle) ? shuffle(items) : items; // q.noShuffle: options referenced by letter in the passage (missing-phrase blocks)
}

/* Marks the target token (e.g. "(3)") inside a reading passage */
function passageHtml(q, markClass) {
  if (!q.passage) return '';
  let html = escapeHtml(q.passage).replace(/\n/g, '<br>');
  if (q.highlight) {
    const re = new RegExp('(' + escapeHtml(q.highlight).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'g');
    html = html.replace(re, '<mark class="' + (markClass || 'hl') + '">$1</mark>');
  }
  if (q.target) { // word under question: bold + coloured in the passage; q.targetIn = exact context sentence (e.g. "in paragraph 2")
    const re = new RegExp('\\b(' + escapeHtml(q.target).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\b', 'g');
    const wrap = (t) => t.replace(re, '<b class="tgt-word">$1</b>');
    if (q.targetIn) { const ctx = escapeHtml(q.targetIn).replace(/\n/g, '<br>'), k = html.indexOf(ctx); if (k > -1) html = html.slice(0, k) + wrap(ctx) + html.slice(k + ctx.length); }
    else html = wrap(html);
  }
  return html;
}

/* After an answer is revealed: highlight the evidence sentence(s) in the passage in yellow (q.evidence = string | string[]) */
function showEvidence(q, el) {
  if (!q.evidence || !el) return;
  const list = Array.isArray(q.evidence) ? q.evidence : [q.evidence];
  let first = null;
  list.forEach(e => {
    const re = new RegExp([...escapeHtml(e)].map(ch => ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(?:<[^>]*>)*'));
    el.innerHTML = el.innerHTML.replace(re, m => '<mark class="evd">' + m + '</mark>');
  });
  first = el.querySelector('mark.evd');
  if (first) setTimeout(() => first.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
}

/* Rank by accuracy; ranks = [[min, label], ...] sorted descending */
function rankFor(acc, ranks) { for (const [min, label] of ranks) if (acc >= min) return label; return ranks[ranks.length - 1][1]; }

/* Knowledge-review list (shared markup; each theme styles .rv-*) */
function renderReview(container, items, perfectText) {
  container.innerHTML = '';
  if (!items.length) { container.innerHTML = '<div class="rv-perfect">' + perfectText + '</div>'; return; }
  items.forEach((it, i) => {
    const d = document.createElement('div');
    d.className = 'rv-item';
    d.innerHTML = '<div class="rv-q">' + it.q + '</div>' +
      (it.yours ? '<div class="rv-yours">✗ Con trả lời: ' + it.yours + '</div>' : '') +
      '<div class="rv-correct">✓ Đáp án: ' + it.correct + '</div>' +
      (it.note ? '<div class="rv-note">💬 ' + it.note + '</div>' : '');
    container.appendChild(d);
  });
}

/* ---------- sound (Web Audio, no files needed) ---------- */
const Sound = {
  ctx: null, muted: false, timer: null, step: 0,
  init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(f, type, dur, vol) {
    if (this.muted) return; this.init();
    try {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), t = this.ctx.currentTime;
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.15));
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + (dur || 0.15));
    } catch (e) { }
  },
  seq(notes, gap, type, dur, vol) { notes.forEach((f, i) => setTimeout(() => this.tone(f, type, dur, vol), i * gap)); },
  correct() { this.seq([523.25, 659.25, 783.99], 85, 'sine', 0.2, 0.16); },
  wrong() { this.seq([220, 165], 130, 'triangle', 0.28, 0.14); },
  levelUp() { this.seq([440, 554.37, 659.25, 880], 100, 'triangle', 0.22, 0.14); },
  win() { this.seq([523.25, 659.25, 783.99, 1046.5], 150, 'sine', 0.35, 0.16); },
  click() { this.tone(700, 'sine', 0.06, 0.08); },
  /* gentle looping background (kind: 'beat' | 'calm') – kept quiet on purpose */
  startBgm(kind) {
    if (this.timer || this.muted) return; this.init(); this.step = 0;
    const calm = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 392.0, 349.23];
    const bass = [130.81, 130.81, 164.81, 146.83];
    if (kind === 'beat') {
      this.timer = setInterval(() => {
        if (this.muted) return;
        if (this.step % 2 === 0) this.tone(85, 'sine', 0.08, 0.1);
        this.tone(1300, 'square', 0.03, 0.012);
        if (this.step % 4 === 0) this.tone(bass[Math.floor(this.step / 4) % 4], 'triangle', 0.2, 0.08);
        this.step = (this.step + 1) % 16;
      }, 240);
    } else {
      this.timer = setInterval(() => { if (!this.muted) this.tone(calm[this.step++ % calm.length], 'sine', 0.3, 0.03); }, 450);
    }
  },
  stopBgm() { if (this.timer) { clearInterval(this.timer); this.timer = null; } },
  toggle(kind) { this.muted = !this.muted; if (this.muted) this.stopBgm(); else this.startBgm(kind); return this.muted; }
};


/* ---------- Time spent per question (until the answer is chosen; time away from the page is not counted) ---------- */
const QTime = (() => {
  const T = { t: {}, done: {}, cur: -1, since: 0 };
  const flush = () => { if (T.cur >= 0 && T.since && !T.done[T.cur]) T.t[T.cur] = (T.t[T.cur] || 0) + (Date.now() - T.since) / 1000; T.since = 0; };
  T.reset = () => { T.t = {}; T.done = {}; T.cur = -1; T.since = 0; };
  T.show = (i) => { flush(); T.cur = i; T.since = document.visibilityState === 'hidden' ? 0 : Date.now(); };
  T.answered = (i) => { if (i === T.cur) flush(); T.done[i] = true; };
  T.stop = () => flush();
  T.list = (n, ans) => Array.from({ length: n }, (_, i) => ans[i] ? Math.round((T.t[i] || 0) * 10) / 10 : -1); // -1 = not answered
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); else if (T.cur >= 0 && !T.done[T.cur]) T.since = Date.now(); });
  return T;
})();

/* ---------- Anti-cheating guard (exam mode): detects leaving the page, blocks copy/paste/right-click, reports to the Sheet ---------- */
const Guard = (() => {
  const G = { quietUntil: 0, active: false, leaves: 0, away: 0, blocked: 0, since: 0, last: null, onLimit: null };
  let toastEl = null, hideT = null;
  const say = (txt) => {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.style.cssText = 'position:fixed;left:50%;bottom:72px;transform:translateX(-50%);z-index:99998;padding:10px 18px;border-radius:14px;background:#fef2f2;color:#991b1b;border:2px solid #fca5a5;font:700 15px/1.35 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:92vw;text-align:center'; document.body.appendChild(toastEl); }
    toastEl.textContent = txt; toastEl.style.display = 'block'; clearTimeout(hideT); hideT = setTimeout(() => toastEl.style.display = 'none', 5000);
  };
  const leave = () => { if (!G.active || G.since || Date.now() < G.quietUntil) return; G.since = Date.now(); G.leaves++; };
  const back = () => {
    if (!G.active || !G.since || document.visibilityState !== 'visible' || !document.hasFocus()) return;
    G.away += Math.round((Date.now() - G.since) / 1000); G.since = 0;
    say('⚠️ You left the test page (time ' + G.leaves + ', ' + fmtTime(G.away) + '). Your teacher will see this.');
    if (META.maxLeaves && G.leaves >= META.maxLeaves && G.onLimit) { const f = G.onLimit; G.onLimit = null; say('⛔ You left the test page ' + META.maxLeaves + ' times. Your test is submitted automatically.'); setTimeout(f, 1200); }
  };
  const block = (e, why) => { if (!G.active) return; const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return; e.preventDefault(); G.blocked++; say('🚫 No copying or right-clicking during the test (' + why + ').'); };
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' ? leave() : back());
  window.addEventListener('blur', leave); window.addEventListener('focus', () => setTimeout(back, 50));
  ['copy', 'cut', 'paste', 'dragstart'].forEach(ev => document.addEventListener(ev, e => block(e, ev)));
  document.addEventListener('contextmenu', e => block(e, 'right click'));
  document.addEventListener('keydown', e => {
    if (!G.active) return; const k = e.key.toLowerCase(), m = e.ctrlKey || e.metaKey;
    if ((m && ['c', 'x', 'v', 'a', 'p', 's', 'u'].includes(k)) || k === 'f12' || (m && e.shiftKey && ['i', 'j', 'c'].includes(k))) block(e, 'shortcut key');
  });
  G.mute = (ms) => { G.quietUntil = Date.now() + (ms || 1000); G.since = 0; }; // ignore blur/focus noise caused by our own confirm() dialogs
  G.begin = (onLimit) => { return; /* bài ở nhà: không báo rời trang, không chặn chép */
    Object.assign(G, { active: true, leaves: 0, away: 0, blocked: 0, since: 0, last: null, onLimit: onLimit || null });
    document.body.classList.add('guard-on');
    if (!document.getElementById('guard-css')) { const st = document.createElement('style'); st.id = 'guard-css'; st.textContent = 'body.guard-on,body.guard-on *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none}body.guard-on input,body.guard-on textarea{-webkit-user-select:text!important;user-select:text!important}'; document.head.appendChild(st); }
    /* lời báo này đã ghi ở luật chơi trang đầu, không bật lên che câu hỏi */
  };
  G.end = () => {
    if (G.last) return G.last;
    if (G.active && G.since) { G.away += Math.round((Date.now() - G.since) / 1000); G.since = 0; }
    G.active = false; document.body.classList.remove('guard-on');
    return G.last = { leaves: G.leaves, away: G.away, blocked: G.blocked };
  };
  return G;
})();

/* ---------- Nối với web lớp học (giao thức v1) ----------
   Web mở bài trong khung kèm ?po=<địa chỉ web>. Trò nhận tên, lớp từ web và gửi điểm về.
   Điểm thang 10, tính LẦN NỘP ĐẦU (taskId "CK"), làm lại chỉ để luyện. */
const Web = (() => {
  const PO = new URLSearchParams(location.search).get('po') || '';
  const local = location.protocol === 'file:' && PO === 'file'; /* chỉ để thử với mock-web.html trên máy */
  const on = window.parent !== window && (/^https?:\/\//.test(PO) || local);
  const W = { on, aid: '' }; let wait = null;
  const post = (m) => { if (on) window.parent.postMessage(Object.assign({ v: 1 }, m), local ? '*' : PO); };
  const waits = {};
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.value = v || ''; };
  window.addEventListener('message', (e) => {
    if (!on || e.source !== window.parent || e.origin !== (local ? 'null' : PO)) return;
    const m = e.data; if (!m || m.v !== 1) return;
    if (m.reqId && waits[m.reqId] && waits[m.reqId].type === m.type) { const w = waits[m.reqId]; delete waits[m.reqId]; clearTimeout(w.t); w.ok(m); }
    if (m.type === 'GAME_INIT') { W.aid = String(m.attemptId || ''); const st = m.student || {}; set('stName', st.displayName); set('stClass', st.className); }
    if (m.type === 'GAME_ACK' && wait && m.submitId === wait.id) {
      if (m.ok) { wait.say('✅ Score sent to your teacher' + (m.late ? ' (late)' : ''), 'ok'); wait = null; }
      else if (m.retry) wait.say('📶 No internet. Keep this page open and your score will be sent.', 'wait');
      else { wait.say('⚠️ ' + (m.message || 'The website has not received your score.'), 'bad'); wait = null; }
    }
  });
  let n = 0; const hello = () => { if (!W.aid && n++ < 12) { post({ type: 'GAME_READY' }); setTimeout(hello, 800); } };
  if (on) hello();
  W.home = () => post({ type: 'GAME_HOME' });
  W.post = (m) => post(Object.assign({ attemptId: W.aid }, m));
  W.req = (type, data, reply) => new Promise((ok, no) => { if (!on) return no(new Error('off')); const reqId = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); waits[reqId] = { type: reply, ok, t: setTimeout(() => { delete waits[reqId]; no(new Error('timeout')); }, 8000) }; post(Object.assign({ type, reqId, attemptId: W.aid }, data)); });
  W.send = (r, say) => {
    if (!on) { say('⚠️ Opened outside the class website: your score is NOT sent.', 'bad'); return; }
    const sid = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const payload = { taskId: 'CK', level: 'L1', score: r.score10 != null ? r.score10 : Math.round(r.right / r.N * 1000) / 100, max: 10, seconds: r.secs, ghost: r.ghost || undefined, answers: ('Đúng ' + r.right + '/' + r.N + ((r.wrongList || []).length ? '. Sai/chưa làm: ' + r.wrongList.join(', ') : '') + (r.extra ? '. Bài gõ tay: ' + r.extra : '')).slice(0, 1800) };
    let tries = 0; wait = { id: sid, say }; say('⏳ Sending your score…', 'wait');
    (function go() {
      if (!wait || wait.id !== sid) return;
      if (++tries > 8) { say('⚠️ Score not sent. Check your internet and tell your teacher.', 'bad'); return; }
      if (W.aid) post({ type: 'GAME_SUBMIT', attemptId: W.aid, submitId: sid, payload }); else post({ type: 'GAME_READY' });
      setTimeout(go, W.aid ? 3000 * tries : 1000);
    })();
  };
  return W;
})();

/* ---------- Lưu bài làm dở: chỉ cho đề cương (META.revision). Lưu trên chính máy đang làm, xoá khi nộp ---------- */
const Draft = (() => {
  const D = { on: !!META.revision }; let key = '', last = null;
  const sig = () => { let h = 7; for (const c of JSON.stringify(QUESTIONS)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
  const val = (id) => (document.getElementById(id) || {}).value || '';
  D.save = (S) => {
    if (!D.on || !key || !S.ans) return; last = S;
    try { localStorage.setItem(key, JSON.stringify({ S: Object.assign({}, S, { skipped: [...S.skipped], opts: undefined, used: Math.round((Date.now() - S.t0) / 1000) }), q: { t: QTime.t, done: QTime.done }, g: { leaves: Guard.leaves, away: Guard.away, blocked: Guard.blocked } })); } catch (e) { }
  };
  /* gọi ngay sau khi tạo trạng thái mới: chép bài cũ (nếu có) vào S, trả về số câu đã làm */
  D.load = (S) => {
    if (!D.on) return 0;
    key = 'gs-draft:' + sig() + ':' + val('stName') + ':' + val('stClass'); last = null;
    let d = null; try { d = JSON.parse(localStorage.getItem(key)); } catch (e) { }
    if (!d || !d.S || !(d.S.t > 0)) return 0;
    const used = d.S.used || 0; delete d.S.used;
    Object.assign(S, d.S, { skipped: new Set(d.S.skipped), t0: Date.now() - used * 1000 });
    Object.assign(QTime.t, d.q.t); Object.assign(QTime.done, d.q.done); Object.assign(Guard, d.g);
    return Object.keys(S.ans).length;
  };
  D.clear = () => { if (key) try { localStorage.removeItem(key); } catch (e) { } key = ''; last = null; };
  window.addEventListener('pagehide', () => { if (last) D.save(last); });
  return D;
})();
const draftRule = () => Draft.on ? ' 💾 Saved automatically: come back on this device to continue.' : '';

/* Đề dài: trên điện thoại bảng số câu cuộn trong khung thấp để không đẩy câu hỏi xuống xa */
if (QUESTIONS.length > 40) { const st = document.createElement('style'); st.textContent = '@media(max-width:900px){.nvbox{max-height:176px!important;overflow-y:auto!important;overscroll-behavior:contain;padding:3px!important;align-content:start}}'; document.head.appendChild(st); }
function showCurrent(el) { const b = el.querySelector('.nv.cur'); el.classList.add('nvbox'); if (!b) return; const r = b.getBoundingClientRect(), p = el.getBoundingClientRect(); if (r.top < p.top || r.bottom > p.bottom) el.scrollTop += r.top - p.top - (p.height - r.height) / 2; }

/* Điện thoại: chọn câu xong thì đưa thẳng tới câu hỏi */
function toQuestion() { if (innerWidth > 900) return; const e = ['qn', 'qTag', 'exb', 'hz'].map(i => document.getElementById(i)).find(Boolean); if (e) e.scrollIntoView({ block: 'start' }); }

/* ---------- Đề cương: bảng số chia theo cụm kiến thức (q.group), bấm cụm nào chỉ hiện số câu của cụm đó ---------- */
const groupOf = (q) => q.group || levelInfo(q.level).name.replace(/^Level \d+\s*:?\s*/i, '').replace(/^BOSS\s*[–—:-]\s*/i, '');
function groupTabs(el, order, ans, cur, go) {
  if (!META.revision) return;
  const names = [...new Set(order.map(groupOf))]; if (names.length < 2) return;
  let bar = el.parentNode.querySelector('.grpbar');
  if (!bar) { bar = document.createElement('div'); bar.className = 'grpbar'; bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px'; el.parentNode.insertBefore(bar, el); }
  const active = groupOf(order[cur]);
  [...el.children].forEach((b, i) => b.style.display = groupOf(order[i]) === active ? '' : 'none');
  bar.innerHTML = '';
  names.forEach(n => {
    const ids = order.map((q, i) => i).filter(i => groupOf(order[i]) === n), done = ids.filter(i => ans[i]).length;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'grp' + (n === active ? ' on' : '');
    b.style.cssText = 'font:700 13px/1.3 system-ui,sans-serif;padding:7px 12px;border-radius:999px;cursor:pointer;border:2px solid ' + (n === active ? '#fbbf24;background:#fbbf24;color:#1c1917' : 'rgba(148,163,184,.6);background:rgba(148,163,184,.14);color:inherit');
    b.textContent = n + ' · ' + done + '/' + ids.length + (done === ids.length ? ' ✓' : '');
    b.onclick = () => { const to = ids.find(i => !ans[i]); go(to === undefined ? ids[0] : to); if (innerWidth <= 900) setTimeout(() => el.parentNode.querySelector('.grpbar').scrollIntoView({ block: 'start' }), 450); };
    bar.appendChild(b);
  });
}

/* Hộp hỏi trong trang: khung của web chặn confirm()/alert() của trình duyệt */
function askBox(text, yes) {
  const o = document.createElement('div');
  o.id = 'ask-box'; o.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px';
  o.innerHTML = '<div style="background:#fff;color:#111;border-radius:18px;padding:22px;max-width:420px;width:100%;text-align:center;font:700 18px/1.5 system-ui,sans-serif"><p style="white-space:pre-line;margin:0 0 16px"></p><button data-a="no" style="font:inherit;padding:10px 18px;margin:4px;border-radius:12px;border:2px solid #94a3b8;background:#fff;color:#111;cursor:pointer">Làm tiếp</button><button data-a="yes" style="font:inherit;padding:10px 18px;margin:4px;border-radius:12px;border:2px solid #15803d;background:#15803d;color:#fff;cursor:pointer">Nộp bài</button></div>';
  o.querySelector('p').textContent = text;
  o.onclick = (e) => { const a = e.target.dataset.a; if (!a) return; o.remove(); if (a === 'yes') yes(); };
  const old = document.getElementById('ask-box'); if (old) old.remove();
  document.body.appendChild(o);
}

/* ---------- Report to Google Sheet (optional: only when META.sheetUrl is set by build_game.py) ---------- */
const Report = (() => {
  const KEY = 'gs-queue-' + (META.sheetUrl || '').slice(-12), R = {};
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const save = (q) => { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch (e) { } };
  const badge = (txt, cls) => {
    let b = document.getElementById('rpt-badge');
    if (!b) { b = document.createElement('div'); b.id = 'rpt-badge'; b.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:99999;padding:9px 18px;border-radius:999px;font:700 15px/1.3 system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.2);max-width:92vw;text-align:center'; document.body.appendChild(b); }
    b.textContent = txt; b.style.background = cls === 'ok' ? '#dcfce7' : cls === 'wait' ? '#fef3c7' : '#fee2e2'; b.style.color = cls === 'ok' ? '#166534' : cls === 'wait' ? '#92400e' : '#991b1b'; b.style.display = 'block';
    clearTimeout(b._h); if (cls === 'ok') b._h = setTimeout(() => b.style.display = 'none', 6000);
  };
  const post = (rec) => fetch(META.sheetUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(rec) });
  R.flush = async (quiet) => {
    if (!META.sheetUrl) return;
    let q = load(); if (!q.length) return;
    const left = [];
    for (const rec of q) { try { await post(rec); } catch (e) { left.push(rec); } }
    save(left);
    if (!quiet) left.length ? badge('📶 No internet. Your work is saved and will be sent later.', 'wait') : badge('✅ Result sent to your teacher!', 'ok');
  };
  /* r = result from the game; name/class are read from the start screen inputs (#stName, #stClass) */
  R.send = (r) => {
    const ask = document.getElementById('ask-box'); if (ask) ask.remove();
    if (Web.on || !META.sheetUrl) Web.send(r, badge);
    if (!META.sheetUrl) return;
    const v = (id) => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
    const rec = { token: META.sheetToken || '', id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      school: META.school || '', grade: META.grade ? 'Khối ' + META.grade : (META.gradeLabel || ''), term: META.term || '', test: META.reportName || META.title || document.title,
      name: v('stName') || 'Không tên', cls: v('stClass'), score: r.score, combo: r.maxCombo, right: r.right, N: r.N, un: r.un, secs: r.secs, wrong: r.wrongList || [], qt: r.qt || [], leaves: (r.guard || {}).leaves || 0, awaySecs: (r.guard || {}).away || 0, blocked: (r.guard || {}).blocked || 0 };
    const q = load(); q.push(rec); save(q); badge('⏳ Sending your result…', 'wait'); R.flush();
  };
  window.addEventListener('online', () => R.flush(true)); setTimeout(() => R.flush(true), 1500);
  return R;
})();

// Cover title: line 1 = school / game name, line 2 = "Grade n" (never wrap "Grade 9" alone), everything centred.
function coverTitle(el, title, upper) {
  const t = String(title || ''), m = t.match(/^(.*?)\s*[–—-]\s*(Grade\s*\d+)\s*$/i);
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), f = s => upper ? s.toUpperCase() : s;
  el.style.textAlign = 'center';
  el.innerHTML = m ? '<span style="display:block">' + esc(f(m[1])) + '</span><span style="display:block;font-size:.8em;margin-top:.15em">' + esc(f(m[2])) + '</span>' : esc(f(t));
}

/* ===== CÁC DẠNG CÂU NGOÀI TRẮC NGHIỆM: gõ, chọn cho từng ý, nối, bấm từ, điền dấu, tự viết. Luật chấm chép từ luyende.js. ===== */
const XE = THEME.v;
const CAU = (() => {
  const { html, esc } = DUA, gon = (s) => s.normalize("NFC").toLowerCase().replace(/[().,!?]/g, " ").replace(/\s+/g, " ").trim();
  const el = (t, cls, h) => { const e = document.createElement(t); if (cls) e.className = cls; if (h != null) e.innerHTML = h; return e; };
  const cacO = (c) => c.doan.flatMap((t) => t.split(/\{([^}]*)\}/).filter((_, i) => i % 2));
  const DAU = [".", ",", "?", "!", ":"];
  const phai = new Map(), cot = (c) => { if (!phai.has(c)) { let s; do s = shuffle(c.cap.map((x) => x[1])); while (c.cap.length > 1 && s.every((t, i) => t === c.cap[i][1])); phai.set(c, s); } return phai.get(c); };
  const sel = (ds, v, nhan, khoa, doi) => { const s = el("select", "", '<option value="">…</option>' + ds.map((t) => `<option value="${esc(t).replace(/"/g, "&quot;")}">${esc(t)}</option>`).join("")); s.value = v || ""; s.disabled = khoa; s.setAttribute("aria-label", nhan); s.onchange = () => doi(s.value); return s; };
  const mang = (v) => (Array.isArray(v) ? v.slice() : []);
  const K = {
    go: { xong: (c, v) => !!(v || "").trim(), cham: (c, v) => { const t = c.donVi ? v.replace(new RegExp("\\s*" + c.donVi + "\\s*$", "i"), "") : v; return c.a.some((x) => gon(x) === gon(t)) ? 1 : 0; },
      dapAn: (c) => html(c.a[0] + (c.donVi ? " " + c.donVi : "")), chu: (c, v) => esc(v + (c.donVi && !v.trim().endsWith(c.donVi) ? " " + c.donVi : "")),
      ve(h, c, v, st, doi) { const r = el("div", "hang-go"), o = el("input"); o.type = "text"; o.autocomplete = "off"; o.spellcheck = false; o.placeholder = c.mau || "Gõ câu trả lời"; if (c.a.every((x) => /^[\d ]+$/.test(x))) o.inputMode = "numeric"; o.setAttribute("aria-label", "Câu trả lời"); o.value = v || ""; o.disabled = st.locked; o.oninput = () => doi(o.value);
        o.onkeydown = (e) => { if (e.key === "Enter" && o.value.trim()) { e.preventDefault(); st.chot(o.value); } }; r.append(o); if (c.donVi) r.append(el("b", "", esc(c.donVi))); h.append(r); if (!st.locked && innerWidth >= 1000) setTimeout(() => o.isConnected && o.focus({ preventScroll: true }), 50); } },
    nhom: { xong: (c, v) => c.muc.every((_, i) => mang(v)[i] != null), cham: (c, v) => c.muc.filter((m, i) => v[i] === m[1]).length / c.muc.length,
      dapAn: (c) => c.muc.map(([t, n]) => `${html(t)} → <b>${html(c.chonTu[n])}</b>`).join("; "), chu: (c, v) => c.muc.map(([t], i) => `${html(t)} → ${v[i] == null ? "…" : html(c.chonTu[v[i]])}`).join("; "),
      ve(h, c, v, st, doi) { const a = mang(v); c.muc.forEach(([t, dung], i) => { const r = el("div", "muc-nhom", `<b>${html(t)}</b>`), n = el("div", "nut-nhom"); c.chonTu.forEach((x, j) => { const b = el("button", "nn" + (a[i] === j ? " on" : "") + (st.revealed ? (j === dung ? " ok" : a[i] === j ? " no" : "") : ""), html(x)); b.type = "button"; b.disabled = st.locked; b.setAttribute("aria-pressed", a[i] === j); b.onclick = () => { a[i] = j; [...n.children].forEach((y, z) => { y.classList.toggle("on", z === j); y.setAttribute("aria-pressed", z === j); }); doi(a.slice()); }; n.append(b); }); r.append(n); h.append(r); }); } },
    noi: { xong: (c, v) => c.cap.every((_, i) => mang(v)[i]), cham: (c, v) => c.cap.filter((x, i) => v[i] === x[1]).length / c.cap.length,
      dapAn: (c) => c.cap.map((x) => `${html(x[0])} – <b>${html(x[1])}</b>`).join("; "), chu: (c, v) => c.cap.map((x, i) => `${html(x[0])} – ${html(v[i] || "…")}`).join("; "),
      ve(h, c, v, st, doi) { const a = mang(v), p = cot(c); if (st.giay) { h.append(el("div", "hai-cot", `<ol>${c.cap.map((x) => `<li>${html(x[0])}</li>`).join("")}</ol><ol type="a">${p.map((x) => `<li>${html(x)}</li>`).join("")}</ol>`)); return; }
        c.cap.forEach(([t, dung], i) => { const r = el("div", "muc-nhom" + (st.revealed ? (a[i] === dung ? " dung" : " sai") : ""), `<b>${html(t)}</b>`); r.append(sel(p, a[i], t, st.locked, (x) => { a[i] = x; doi(a.slice()); })); h.append(r); }); } },
    gach: { xong: (c, v) => mang(v).length > 0, cham: (c, v) => { const t = v.filter((x) => c.dung.includes(x)).length; return Math.max(0, t - (v.length - t)) / c.dung.length; },
      dapAn: (c) => html(c.dung.join(", ")), chu: (c, v) => html(v.join(", ")),
      ve(h, c, v, st, doi) { let a = mang(v); h.append(el("p", "nhac", html(c.nhac || "Bấm vào từ để gạch chân."))); const r = el("div", "cau-gach"); c.tu.forEach((t) => { const b = el("button", "tg" + (a.includes(t) ? " on" : "") + (st.revealed ? (c.dung.includes(t) ? " ok" : a.includes(t) ? " no" : "") : ""), html(t)); b.type = "button"; b.disabled = st.locked; b.setAttribute("aria-pressed", a.includes(t)); b.onclick = () => { a = a.includes(t) ? a.filter((x) => x !== t) : [...a, t]; b.classList.toggle("on", a.includes(t)); b.setAttribute("aria-pressed", a.includes(t)); doi(a.slice()); }; r.append(b); }); h.append(r); } },
    dau: { xong: (c, v) => cacO(c).every((_, i) => mang(v)[i]), cham: (c, v) => { const m = cacO(c); return m.filter((x, i) => v[i] && x.includes(v[i])).length / m.length; },
      dapAn: (c) => cacO(c).map((m, i) => `ô ${i + 1}: <b>${[...m].join(" hoặc ")}</b>`).join("; "), chu: (c, v) => cacO(c).map((_, i) => `ô ${i + 1}: ${v[i] || "…"}`).join("; "),
      ve(h, c, v, st, doi) { const a = mang(v), m = cacO(c); let n = 0; const k = el("div", "doan-dau"); c.doan.forEach((dong) => { const p = el("p"); dong.split(/\{([^}]*)\}/).forEach((x, i) => { if (!(i % 2)) { p.append(x); return; } const j = n++; if (st.giay) { p.append(el("span", "o-giay", String(j + 1))); return; } const s = sel(DAU, a[j], `Dấu câu ô ${j + 1}`, st.locked, (y) => { a[j] = y; doi(a.slice()); }); if (st.revealed) s.className = a[j] && m[j].includes(a[j]) ? "ok" : "no"; p.append(s); }); k.append(p); }); h.append(k); } },
    mo: { xong: (c, v) => !!(v || "").trim(), cham: () => null, dapAn: (c) => "Gợi ý: " + html(c.goiY), chu: (c, v) => esc(v),
      ve(h, c, v, st, doi) { if (st.giay) return; const o = el("textarea"); o.rows = 3; o.placeholder = "Con viết câu trả lời ở đây"; o.setAttribute("aria-label", "Bài làm của con"); o.value = v || ""; o.disabled = st.locked; o.oninput = () => doi(o.value); h.append(o); } }
  };
  return {
    xong: (q, v) => K[q.loai].xong(q.c, v), cham: (q, v) => K[q.loai].cham(q.c, v),
    dapAn: (q) => (q.loai ? K[q.loai].dapAn(q.c) : `${LETTERS[q.correct]}. ${q.options[q.correct]}`),
    chu: (q, a) => (!a ? "(chưa làm)" : q.loai ? K[q.loai].chu(q.c, a.val) : Exam.opts(Exam.order.indexOf(q))[a.pick].text),
    /* st: {locked, revealed, giay (chơi chung: làm ra giấy), val, nhap(v), chot(v)} */
    ve(h, q, st) {
      h.className = "opts them"; h.innerHTML = ""; let v = st.val, nut;
      if (st.giay && !st.revealed) h.append(el("p", "nhac", "✍️ Các đội làm ra giấy, xong thì bấm “Viết xong” trên thẻ của mình."));
      K[q.loai].ve(h, q.c, v, { ...st, chot: (x) => st.chot && st.chot(x) }, (x) => { v = x; if (st.nhap) st.nhap(x); if (nut) nut.disabled = !K[q.loai].xong(q.c, v); });
      if (!st.locked) { nut = el("button", "gold chot", "✔ Chốt đáp án"); nut.type = "button"; nut.disabled = !K[q.loai].xong(q.c, v); nut.onclick = () => st.chot(v); h.append(nut); }
    }
  };
})();

/* ===== EXAM ENGINE: free navigation, locked answers, one total timer (shared by all exam templates) ===== */
const Exam = (() => {
  const E = { S: {}, order: [], N: 0, TOTAL: 0 };
  let tick = null, cb = {};
  E.setup = (c) => { cb = c; E.order = LEVELS.flatMap(l => questionsOfLevel(l.id)); E.N = E.order.length; E.TOTAL = Math.round((META.totalMinutes || 45) * 60); };
  E.answeredCount = () => Object.keys(E.S.ans).length;
  E.q = (i) => E.order[i === undefined ? E.S.cur : i];
  E.opts = (i) => { i = i === undefined ? E.S.cur : i; return E.S.optsBy[i] || (E.S.optsBy[i] = buildOptions(E.order[i])); };
  E.render = () => { cb.render(E.S.cur, E.q(), E.opts(), E.S.ans[E.S.cur] || null); Draft.save(E.S); };
  E.start = () => {
    E.S = { tmp: {}, cur: 0, score: 0, combo: 0, maxCombo: 0, right: 0, ans: {}, skipped: new Set(), optsBy: {}, elim: {}, x2idx: -1, p5050: 1, pTime: 1, p2x: 1, t: E.TOTAL, t0: Date.now() };
    clearInterval(tick); const tt = document.getElementById('toast'); if (tt) tt.style.display = 'none';
    tick = setInterval(() => { E.S.t--; if (E.S.t % 5 === 0) Draft.save(E.S); cb.tick(E.S.t, E.S.t <= Math.min(300, E.TOTAL * .1)); if (E.S.t <= 0) { clearInterval(tick); cb.timeUp && cb.timeUp(); E.finish(); } }, 1000);
    Guard.begin(() => E.finish()); QTime.reset();
    const had = Draft.load(E.S); if (had) E.toast('💾 Your work is back: ' + had + '/' + E.N + ' questions done.');
    cb.tick(E.S.t, false); cb.start && cb.start(); E.render(); QTime.show(E.S.cur);
  };
  E.stop = () => clearInterval(tick);
  E.go = (i) => { if (i < 0 || i >= E.N) return; if (!E.S.ans[E.S.cur] && i !== E.S.cur) E.S.skipped.add(E.S.cur); E.S.cur = i; E.render(); toQuestion(); QTime.show(i); };
  E.pick = (oi) => {
    const S = E.S, i = S.cur; if (S.ans[i]) return;
    const ok = !!E.opts()[oi].correct; let pts = 0;
    if (ok) { pts = 100 + S.combo * 20; if (S.x2idx === i) pts *= 2; S.score += pts; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); S.right++; } else S.combo = 0;
    S.ans[i] = { pick: oi, ok, pts }; S.skipped.delete(i); QTime.answered(i);
    cb.answered && cb.answered(i, S.ans[i], E.q(i)); E.render();
    if (E.answeredCount() === E.N) cb.allDone && cb.allDone();
  };
  /* câu không phải trắc nghiệm: v = bài con làm, f = phần đúng 0..1, null = chờ bố mẹ chấm */
  E.give = (v, f) => { const S = E.S, i = S.cur; if (S.ans[i]) return; const ok = f === 1; let pts = 0;
    if (ok) { pts = 100 + S.combo * 20; S.score += pts; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); S.right++; } else S.combo = 0;
    S.ans[i] = { pick: -1, val: v, frac: f, cho: f === null, ok, pts }; S.skipped.delete(i); QTime.answered(i);
    cb.answered && cb.answered(i, S.ans[i], E.q(i)); E.render(); if (E.answeredCount() === E.N) cb.allDone && cb.allDone(); };
  E.nextOpen = () => { for (let k = 1; k <= E.N; k++) { const j = (E.S.cur + k) % E.N; if (!E.S.ans[j]) return j; } return -1; };
  E.skipOrNext = () => { const j = E.nextOpen(); if (j < 0) return 'none'; if (j === E.S.cur) return 'self'; E.go(j); return 'ok'; };
  E.use5050 = () => { const S = E.S; if (S.p5050 <= 0 || S.ans[S.cur]) return false; S.p5050--; const o = E.opts(), ci = o.findIndex(x => x.correct); S.elim[S.cur] = shuffle(o.map((_, i) => i).filter(i => i !== ci)).slice(0, 2); E.render(); return true; };
  E.addTime = () => { const S = E.S; if (S.pTime <= 0) return false; S.pTime--; S.t += 120; cb.tick(S.t, false); Draft.save(S); return true; };
  E.use2x = () => { const S = E.S; if (S.p2x <= 0 || S.ans[S.cur] || S.x2idx === S.cur) return false; S.p2x--; S.x2idx = S.cur; E.render(); return true; };
  E.submit = () => {
    gomNhap();
    const un = E.N - E.answeredCount();
    if (un > 0) { askBox('Con còn ' + un + ' câu chưa làm. Con có muốn nộp bài luôn không?', () => E.finish()); return false; }
    E.finish(); return true;
  };
  E.finish = () => {
    clearInterval(tick); gomNhap(); Draft.clear(); const S = E.S, missed = [];
    E.order.forEach((q, i) => { const a = S.ans[i]; if (a && (a.ok || a.cho)) return; missed.push({ q: '<b>Câu ' + numOf(q) + '.</b> ' + q.question, yours: CAU.chu(q, a), correct: CAU.dapAn(q), note: q.explanation }); });
    const wrong = Object.values(S.ans).filter(a => !a.ok).length;
    const res = { right: S.right, wrong, un: E.N - E.answeredCount(), N: E.N, score: S.score, maxCombo: S.maxCombo, secs: Math.floor((Date.now() - S.t0) / 1000), missed, acc: Math.round(S.right / E.N * 100) };
    res.wrongList = E.order.map((q, i) => (S.ans[i] && S.ans[i].ok) ? null : 'Q' + (i + 1)).filter(Boolean);
    QTime.stop(); res.qt = QTime.list(E.N, S.ans); res.guard = Guard.end(); Report.send(res); cb.finish(res);
  };
  /* navigator: buttons .nv with states done / skip / cur (styled by each theme) */
  E.navBuild = (el) => { el.innerHTML = E.order.map((q, i) => '<button class="nv" data-i="' + i + '" title="Question ' + (i + 1) + '"><span>' + (i + 1) + '</span></button>').join(''); el.querySelectorAll('.nv').forEach(b => b.onclick = () => E.go(+b.dataset.i)); };
  E.navRefresh = (el) => { [...el.children].forEach((b, i) => { b.className = 'nv' + (E.S.ans[i] ? ' done' : E.S.skipped.has(i) ? ' skip' : '') + (i === E.S.cur ? ' cur' : ''); }); groupTabs(el, E.order, E.S.ans, E.S.cur, E.go); showCurrent(el); };
  E.rulesText = () => '📝 Test rules: ' + E.N + ' questions • ' + Math.round(E.TOTAL / 60) + ' minutes in total. Do the questions in ANY order – use the navigator or Skip ↷ and come back later. Once you choose an answer it is LOCKED; unanswered questions can still be answered until you submit or time runs out. 🔒 Switching to another tab/window or copying text is recorded and reported to your teacher.' + draftRule();
  E.toast = (t) => { let e = document.getElementById('toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; document.body.appendChild(e); } e.textContent = t; e.style.display = 'block'; clearTimeout(E.toast.h); E.toast.h = setTimeout(() => e.style.display = 'none', 2600); };
  return E;
})();

/* Lightweight perspective renderer: real XYZ meshes, no external 3D library. */
const CAR_COLORS=["#e73536","#2589e9","#f5b92a","#27b77a"],CAR_DARK=["#ab1e2a","#12579d","#b17b0c","#0c8053"],CAR_NAMES=["Đỏ tia chớp","Xanh đại dương","Vàng mặt trời","Xanh lá tốc hành"];
class Raceway{
 constructor(canvas){this.c=canvas;this.ctx=canvas.getContext("2d",{alpha:false});this.stage=0;this.teams=[];this.active=0;this.scroll=0;this.speed=0;this.speedTarget=0;this.obs=52;this.obsTarget=52;this.frames=0;this.running=false;this.last=0;this.raf=0;this.variant=0;this.scenes=["city","field","mountain","coast","highway"].map(n=>{let im=new Image();im.src=(window.EMBED_MEDIA||{})["assets/"+n+".webp"]||"assets/"+n+".webp";return im});this.render=this.render.bind(this);}
 start(stage,teams,active,variant=0){this.stage=stage;this.teams=teams;this.active=active;this.variant=variant;this.running=true;this.obs=54;this.obsTarget=13;this.speedTarget=12+stage*6;this.last=performance.now();if(!this.raf)this.raf=requestAnimationFrame(this.render)}
 stop(){this.speedTarget=0;this.obsTarget=13;}
 passed(){this.obsTarget=-4;this.speedTarget=16+this.stage*7}
 pause(){this.running=false;cancelAnimationFrame(this.raf);this.raf=0;this.speed=0;this.speedTarget=0;}
 project(p){let [x,y,z]=p,d=z+8; if(d<.25)return null;let f=this.W*.55/d;return [this.W/2+x*f,this.H*.34+(4.6-y)*f]}
 poly(points,fill,stroke){const ps=points.map(p=>this.project(p));if(ps.some(p=>p===null))return;let depth=points.reduce((sum,p)=>sum+p[2],0)/points.length;this.polys.push({ps,fill,stroke,depth})}
 box(x,y,z,w,h,l,colors,topScale=1){let a=w/2,b=l/2,t=a*topScale,c=b*topScale,cs=Array.isArray(colors)?colors:[colors,colors,colors];let p=[[x-a,y,z-b],[x+a,y,z-b],[x+a,y,z+b],[x-a,y,z+b],[x-t,y+h,z-c],[x+t,y+h,z-c],[x+t,y+h,z+c],[x-t,y+h,z+c]];this.poly([p[0],p[1],p[5],p[4]],cs[1]||cs[0]);this.poly([p[1],p[2],p[6],p[5]],cs[2]||cs[0]);this.poly([p[2],p[3],p[7],p[6]],cs[1]||cs[0]);this.poly([p[3],p[0],p[4],p[7]],cs[2]||cs[0]);this.poly([p[4],p[5],p[6],p[7]],cs[0]);}
 wheel(x,y,z,r,w){let sides=10;for(let i=0;i<sides;i++){let a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides;let v=(side,t,rad=r)=>[x+side*w/2,y+Math.sin(t)*rad,z+Math.cos(t)*rad];this.poly([v(-1,a),v(-1,b),v(1,b),v(1,a)],i%2?"#1d2831":"#35404a");for(let sign of [-1,1])this.poly([[x+sign*w*.51,y,z],v(sign,a),v(sign,b)],i%2?"#4f626d":"#27323a");for(let sign of [-1,1])this.poly([[x+sign*w*.52,y,z],v(sign,a,r*.54),v(sign,b,r*.54)],"#b7c9d1");}}
 sphere(x,y,z,rx,ry,rz,col,dark){const n=7,m=5;for(let i=0;i<m;i++){let t0=-Math.PI/2+i*Math.PI/m,t1=t0+Math.PI/m;for(let j=0;j<n;j++){let p0=j*2*Math.PI/n,p1=p0+2*Math.PI/n;const p=(t,b)=>[x+rx*Math.cos(t)*Math.cos(b),y+ry*Math.sin(t),z+rz*Math.cos(t)*Math.sin(b)];this.poly([p(t0,p0),p(t0,p1),p(t1,p1),p(t1,p0)],j%3===0?dark:col)}}}
 car(x,z,i,active){let color=CAR_COLORS[i],dark=CAR_DARK[i],w=[1.82,1.7,1.95,1.77][i],len=[2.8,3.03,2.6,2.65][i],h=[.45,.38,.55,.43][i];let y=.17+Math.sin(this.scroll*2+i)*.022;this.poly([[x-w*.7,.03,z-len*.67],[x+w*.7,.03,z-len*.67],[x+w*.7,.03,z+len*.67],[x-w*.7,.03,z+len*.67]],"#263b4555");for(let s of [-1,1])for(let k of [-1,1])this.wheel(x+s*w*.49,y+.22,z+k*len*.32,.31,.25);
 this.box(x,y+.15,z,w,h,len,[color,dark,dark],.84);this.box(x,y+.13,z-len*.45,w*.77,.17,.19,["#3a4962","#202b37"]);this.box(x,y+h+.15,z+len*.23,w*.82,.30,len*.39,[color,dark],.65);this.box(x,y+h+.154,z-len*.16,w*.65,.05,len*.31,["#222f40","#172635"]);
 // Four distinct open-cockpit silhouettes and helmeted little drivers.
 this.box(x,y+h+.13,z-.02,w*.57,.25,.45,["#344351","#192b38"],.8);let helmets=["#ffeced","#72d9ff","#f9dc63","#d0ffd5"],skins=["#f6c39a","#bd845e","#f2b076","#d8a16b"];
 this.sphere(x,y+h+.58,z-.02,.26,.28,.23,helmets[i],CAR_DARK[i]);this.sphere(x,y+h+.53,z+.095,.18,.17,.14,skins[i],"#b17856");
 if(i===1)this.box(x,y+h+.72,z-.05,.28,.08,.40,["#153b6b","#1c5b91"],.86);
 if(i===2)this.sphere(x+.17,y+h+.64,z-.16,.13,.14,.12,"#7e4d22","#54301b");
 if(i===3){this.sphere(x-.19,y+h+.57,z-.18,.10,.15,.12,"#4b3027","#30231c");this.sphere(x+.19,y+h+.57,z-.18,.10,.15,.12,"#4b3027","#30231c");}this.box(x,y+h+.19,z-.07,.34,.23,.28,["#eef3f6",dark],.8);
 this.box(x,y+h+.2,z+len*.06,w*.77,.19,.07,["#a8edff","#4991a7"],.85);
 if(i===0||i===1){this.box(x-w*.3,y+h+.18,z-len*.43,.12,.36,.12,[dark,dark]);this.box(x+w*.3,y+h+.18,z-len*.43,.12,.36,.12,[dark,dark]);this.box(x,y+h+.52,z-len*.43,w*1.05,.13,.43,[color,dark]);}
 if(i===2){this.box(x,y+h+.13,z-len*.38,w*.8,.12,.27,["#ffe9a5",dark]);this.box(x,y+.45,z-len*.49,w*.91,.11,.05,["#fff5d0","#f8df97"])}
 if(i===3){this.box(x,y+h+.16,z-len*.39,w*.77,.11,.30,["#a2ffd5",dark]);this.box(x-w*.49,y+.34,z-.22,.18,.15,.85,["#d9f8dc",dark]);this.box(x+w*.49,y+.34,z-.22,.18,.15,.85,["#d9f8dc",dark])}
 for(let s of [-1,1])this.box(x+s*w*.3,y+.32,z-len*.49,.33,.14,.10,[i===0?"#ffec80":"#ff7558","#ffad59"]);
 this.box(x,y+.36,z-len*.51,.30,.17,.035,["#fff","#eee"]);this.labels.push({p:[x,y+.44,z-len*.54],label:String(i+1),size:Math.max(12,this.W*.018),col:"#142835"});
 let p=this.project([x,y+h+1.1,z]);if(p)this.tags.push({p,label:(active?"▶ ":"")+"XE "+(i+1),col:color,active});
 }
 tree(x,z,s=1,palm=false){this.box(x,0,z,.22*s,1.3*s,.22*s,["#91653d","#6d4932"]);if(!palm){this.box(x,.9*s,z,1.4*s,1.7*s,1.4*s,["#62b947","#31894e","#469f4d"],.15)}else{for(let i=0;i<5;i++){let t=i*2*Math.PI/5;this.poly([[x,1.5*s,z],[x+Math.cos(t)*1.3*s,1.15*s,z+Math.sin(t)*1.3*s],[x+Math.cos(t+.20)*.68*s,1.65*s,z+Math.sin(t+.2)*.68*s]],"#399950")}}}
 obstacle(x,z){const stage=this.stage,variant=this.variant%4;if(z<-2)return;
 const gate=(check=false)=>{for(let k of [-1,1])this.box(x+k*1.12,0,z,.19,2.4,.30,["#e9f5fc","#50748d"]);for(let i=0;i<8;i++)this.box(x-1.05+i*.3,2.12,z,.30,.43,.24,[check?(i%2?"#fff":"#24313c"):(i%2?"#ffdf63":"#f49232"),"#a76933"]);};
 const barrier=()=>{for(let k of [-1,1]){this.box(x+k*.95,0,z,.18,1.10,.24,["#ffdf80","#cf720d"]);this.box(x+k*.95,0,z,.55,.13,.55,["#ffac35","#8f5935"])}for(let i=0;i<7;i++)this.box(x-1+i*.33,.67,z,.32,.28,.28,[i%2?"#fef3c8":"#f88e24",i%2?"#fff":"#d16e12"]);};
 const cones=()=>{for(let i=-1;i<=1;i++){this.box(x+i*.7,0,z,.54,.10,.54,["#f3ad32","#986b2c"]);this.box(x+i*.7,.10,z,.44,.8,.44,["#ff9231","#cb5b22"],.20);this.box(x+i*.7,.45,z,.34,.11,.34,["#fff","#d9e0de"],.8)}};
 const bridge=()=>{for(let i=0;i<8;i++)this.box(x,0,z-1.2+i*.34,2.35,.13,.32,["#b97e49","#65462d"]);for(let s of [-1,1]){this.box(x+s*1.13,.12,z,.15,.68,2.6,["#d9aa72","#9e6c39"]);for(let k of [-1,1])this.box(x+s*1.13,0,z+k*1.22,.22,.8,.22,["#ddad75","#7c552d"]) }};
 if(stage===0){if(variant===0)barrier();else if(variant===1)cones();else if(variant===2)gate();else {for(let j=-2;j<=2;j++)this.box(x+j*.45,.015,z,.30,.03,2.2,["#fff","#eee"]);cones()}}
 if(stage===1){if(variant===0){for(let i=-1;i<=1;i++)this.box(x+i*.63,0,z,.63,.72,.83,["#efbf59","#bf8e2c","#cea043"],.89)}else if(variant===1)bridge();else if(variant===2){this.box(x,0,z,1.8,.5,1.4,["#89be63","#497b43"]);for(let v of [-1,1]){this.wheel(x+v*.8,.3,z,.28,.17);this.box(x+v*.42,.50,z,.7,.65,1.0,["#e4b65a","#b68234"],.9)}}else gate()}
 if(stage===2){if(variant===0){for(let i=-1;i<=1;i++)this.box(x+i*.68,0,z,.8,.65+(i===0?.4:0),.8,["#a5aca5","#6b7776","#8b9690"],.46)}else if(variant===1){this.box(x,.1,z,2.1,.46,.65,["#b38156","#7d4b29"],.9);this.box(x-.7,.34,z+.19,.38,.37,.51,["#8b6441","#6b492b"],.6)}else if(variant===2)gate();else bridge()}
 if(stage===3){if(variant===0){for(let i=-1;i<=1;i++){this.box(x+i*.6,0,z,.45,.1,.6,["#e2e6d8","#b5c1af"]);this.box(x+i*.6,.08,z,.49,.7,.49,[i%2?"#f79734":"#fbd75e","#e87328"],.54);this.box(x+i*.6,.40,z,.35,.12,.35,["#fff","#e9eae0"],.9)}}else if(variant===1){for(let i=-1;i<=1;i++)this.box(x+i*.65,0,z,.87,.62,.85,["#f4dba6","#c5ad76"],.3);barrier()}else if(variant===2){this.box(x,0,z,1.9,.37,.83,["#dc7845","#964225"],.68);this.box(x,.33,z,.1,1.55,.1,["#f9f2db","#bca675"]);this.poly([[x,.55,z],[x,1.85,z],[x+1,.55,z]],"#ffffff")}else gate()}
 if(stage===4){if(variant===0)barrier();else if(variant===1){this.box(x+1.0,0,z,.52,1.7,.65,["#9acee4","#5895ae"]);this.box(x,.7,z,1.8,.17,.16,["#ffb935","#d37a12"]);gate()}else gate(variant===3)}
 this.tags.push({p:this.project([x,variant>=2?2.7:1.5,z]),label:"? ",col:"#f6b91e",active:true});
 }
 drawBackground(){let c=this.ctx,W=this.W,H=this.H;let sky=c.createLinearGradient(0,0,0,H*.72);sky.addColorStop(0,"#238cde");sky.addColorStop(.7,"#bfe8f7");sky.addColorStop(1,"#e5f5f3");c.fillStyle=sky;c.fillRect(0,0,W,H);c.fillStyle="#ffffffbb";for(let j=0;j<5;j++){let x=((j*221+60-this.scroll*.35)%(W+220)+W+220)%(W+220)-100,y=38+(j%3)*27;c.beginPath();c.ellipse(x,y,49,16,0,0,Math.PI*2);c.ellipse(x+31,y-10,30,19,0,0,Math.PI*2);c.fill()}
 if(this.stage===2||this.stage===1){for(let j=0;j<10;j++){let x=j*W/8-70;let y=35+(j*31%90);c.beginPath();c.moveTo(x,H*.36);c.lineTo(x+W*.13,y);c.lineTo(x+W*.25,H*.36);c.closePath();c.fillStyle=j%2?"#5b9587":"#81b7a3";c.fill()}}
 const backdrop=this.scenes[this.stage];if(backdrop&&backdrop.complete&&backdrop.naturalWidth){
 const sourceH=backdrop.naturalHeight*.43;c.drawImage(backdrop,0,0,backdrop.naturalWidth,sourceH,0,0,W,H*.36);
 }
 c.fillStyle=["#5bba76","#88c756","#5c9763","#c8d48b","#6cad78"][this.stage];c.fillRect(0,H*.34,W,H);
 if(this.stage===3){c.fillStyle="#25b8dc";c.fillRect(W*.58,H*.34,W*.42,H*.66)}
 }
 render(now){if(!this.running){this.raf=0;return}let dt=Math.min(.05,(now-this.last)/1000||.016);this.last=now;this.speed+=(this.speedTarget-this.speed)*Math.min(1,dt*4);this.scroll+=this.speed*dt;this.obs+=(this.obsTarget-this.obs)*Math.min(1,dt*1.8);
 const c=this.ctx,canvas=this.c;let rect=canvas.getBoundingClientRect();let W=Math.max(420,Math.min(1100,Math.round(rect.width*(window.devicePixelRatio>1?1.25:1)))),H=Math.round(W*480/900);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}this.W=W;this.H=H;this.polys=[];this.labels=[];this.tags=[];this.drawBackground();
 let width=this.teams.length===1?6:this.teams.length*3.1;let left=-width/2,right=width/2;
 this.poly([[left,-.03,-6],[right,-.03,-6],[right,-.03,150],[left,-.03,150]],"#465363");
 for(let side of [left,right]){this.poly([[side-.12,.01,-6],[side+.12,.01,-6],[side+.12,.01,150],[side-.12,.01,150]],"#f3f3e9");}
 for(let j=0;j<20;j++){let z=j*8-(this.scroll%8);if(z<-6)continue;for(let lane=1;lane<this.teams.length;lane++){let x=left+width*lane/this.teams.length;this.poly([[x-.045,.04,z],[x+.045,.04,z],[x+.045,.04,z+4],[x-.045,.04,z+4]],"#f6db7f")}
 if(this.teams.length===1)this.poly([[-.045,.04,z],[.045,.04,z],[.045,.04,z+3],[-.045,.04,z+3]],"#e9e8bd");
 for(let s of [-1,1]){let x=s*(width/2+.34);this.box(x,0,z,.36,.12,Math.min(4.2,8),[j%2?"#f3e9cd":"#eb5944","#aa4638"])}}
 for(let j=0;j<8;j++){let z=5+j*19-(this.scroll%19);if(z<-4)continue;for(let s of [-1,1]){let x=s*(width/2+2.3+(j%2)*2);if(this.stage===0||this.stage===4){if(j%2===0){let h=2.0+(j*3+s+1)%5;this.box(x,0,z,2.5,h,2.5,[j%3?"#dbe8ed":"#f0ba81","#809caf","#b5cdd6"]);for(let iy=0;iy<Math.floor(h);iy++)this.box(x,iy+.4,z-1.27,1.4,.36,.05,["#8ac9e5","#6397b6"])}else this.tree(x,z,1.0);}
 else if(this.stage===1){if(j%3===0)this.box(x,0,z,1.85,.7,1.3,["#f6cd64","#b88c38"],.79);else this.tree(x,z,.8)}
 else if(this.stage===2){this.tree(x,z,1.45);if(j%3===0)this.box(x+s*2,0,z,3,2.6,3,["#8a9d96","#647c73"],.29)}
 else{if(s===-1)this.tree(x,z,1.1,true);else if(j%3===0)this.box(x,.0,z,1.0,.55,.7,["#e6cc9c","#ae936c"],.75)} }}
 const n=this.teams.length;const lane=i=>n===1?0:(i-(n-1)/2)*3.1;
 this.obstacle(lane(this.active),Math.max(-3,this.obs));
 this.teams.forEach((team,i)=>{let z=2.5+Math.min(4,team.points*.53)+(i===this.active?.26:0);this.car(lane(i),z,i,i===this.active);});
 this.polys.sort((a,b)=>b.depth-a.depth);for(let p of this.polys){c.beginPath();p.ps.forEach((pt,i)=>i?c.lineTo(...pt):c.moveTo(...pt));c.closePath();c.fillStyle=p.fill;c.fill()}
 for(let l of this.labels){let p=this.project(l.p);if(!p)continue;c.fillStyle=l.col;c.font="900 "+l.size+"px \"Chu SGK\",\"Times New Roman\",serif";c.textAlign="center";c.fillText(l.label,p[0],p[1])}
 for(let t of this.tags){if(!t.p)continue;let [x,y]=t.p,fs=Math.max(11,W*.018);c.font="900 "+fs+"px \"Chu SGK\",\"Times New Roman\",serif";let tw=c.measureText(t.label).width+12;c.fillStyle=t.active?"#fff9dc":"#142e40ee";c.fillRect(x-tw/2,y-fs,tw,fs+7);c.fillStyle=t.active?"#122a3c":"white";c.textAlign="center";c.fillText(t.label,x,y+2)}
 this.raf=requestAnimationFrame(this.render)
 }
}

/* Happy Racing chase-camera renderer. All positions are in world coordinates;
   generated 3D art sprites are depth-scaled, with original XYZ meshes as fallback. */
class RoadWorld extends Raceway {
 constructor(canvas){
  super(canvas);this.focusId=0;this.roadPlayers=[];this.camera=0;this.motionFrame=0;this.worldRunning=false;this.staticDirty=true;
  this.reduced=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  this.carArt=this.loadAtlas("cars-atlas.webp",...((window.THEME||{}).cars||[4,2]));this.propArt=this.loadAtlas("props-atlas.webp",...((window.THEME||{}).props||[4,3]));
  this.frontArt=this.loadAtlas("cars-front.webp",4,1);this.front=false;this.cam={yaw:0,h:4.3,hz:.33,d:9,roll:0};this.pivot=1.5;
  this.resizeObserver=typeof ResizeObserver!=="undefined"?new ResizeObserver(()=>this.request()):null;this.resizeObserver?.observe(canvas);
  this.frame=this.frame.bind(this);
  this.scenes.forEach(im=>im.addEventListener("load",()=>this.request()));
 }
 loadAtlas(name,cols,rows){
  const atlas={image:new Image(),cols,rows,rects:null};atlas.image.onload=()=>{
   try{const c=document.createElement("canvas");c.width=atlas.image.naturalWidth;c.height=atlas.image.naturalHeight;let ctx=c.getContext("2d",{willReadFrequently:true});ctx.drawImage(atlas.image,0,0);let data=ctx.getImageData(0,0,c.width,c.height).data;atlas.rects=[];
    for(let index=0;index<cols*rows;index++){let a=Math.round(index%cols*c.width/cols),b=Math.round(Math.floor(index/cols)*c.height/rows),endX=Math.round((index%cols+1)*c.width/cols),endY=Math.round((Math.floor(index/cols)+1)*c.height/rows);let left=endX,top=endY,right=a,bottom=b;for(let y=b;y<endY;y++)for(let x=a;x<endX;x++)if(data[(y*c.width+x)*4+3]>35){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}if(right>=left&&bottom>=top){let pad=2;left=Math.max(a,left-pad);top=Math.max(b,top-pad);right=Math.min(endX-1,right+pad);bottom=Math.min(endY-1,bottom+pad);atlas.rects.push([left,top,right-left+1,bottom-top+1])}else atlas.rects.push(null)}
   }catch{atlas.rects=null;}this.request();
  };atlas.image.src=(window.EMBED_MEDIA||{})["assets/"+name]||"assets/"+name;return atlas;
 }
 reset(players){this.roadPlayers=players;this.focusId=players[0]?.id??0;this.camera=0;this.worldRunning=true;
  for(let p of players){p.roadPosition=0;p.roadMotion=null;p.roadObstacle=null;p.shot=0}
  this.request();
 }
 halt(){this.worldRunning=false;if(this.motionFrame)cancelAnimationFrame(this.motionFrame);this.motionFrame=0;}
 request(){if(this.worldRunning&&!this.motionFrame)this.motionFrame=requestAnimationFrame(this.frame);}
 follow(p){if(!p)return;this.focusId=p.id;this.request()}
 focus(){return this.roadPlayers.find(p=>p.id===this.focusId)||this.roadPlayers[0]}
 position(p,now){let m=p.roadMotion;if(!m)return p.roadPosition||0;let t=Math.max(0,Math.min(1,(now-m.started)/m.duration));let ease=m.kind==="approach"?1-Math.pow(1-t,2):t*t*(3-2*t);return m.from+(m.to-m.from)*ease}
 motionT(p,now){let m=p.roadMotion;return m?Math.max(0,Math.min(1,(now-m.started)/m.duration)):1}
 begin(p,kind,duration,item,variant){let now=performance.now(),from=this.position(p,now);p.roadPosition=from;p.roadMotion={kind,started:now,duration:Math.max(1,duration),from,to:from+(kind==="pass"?15:27)};if(item){p.roadObstacle={stage:item.stage,variant,label:bank.stages[item.stage].obstacles[variant]||""};if(item.shot!=null)p.shot=item.shot}this.request()}
 hold(p,item,variant){let now=performance.now();p.roadPosition=p.roadMotion?.to??this.position(p,now);p.roadMotion=null;if(item)p.roadObstacle={stage:item.stage,variant,label:bank.stages[item.stage].obstacles[variant]||""};this.request()}
 /* ===== Đường cong, dốc và máy quay =====
    Mỗi chặng một dáng đường: a = độ rộng khúc cua, l = độ dài khúc cua (nhỏ là cua gấp), b = cua phụ, h = độ cao dốc.
    x = X(s) là tâm đường, y = Y(s) là độ cao tại vị trí s; máy quay luôn quay theo hướng xe đang chạy. */
 lay(){return [{a:9,l:19,b:3,h:.35},{a:14,l:28,b:4,h:1.7},{a:15,l:21,b:4,h:2.2},{a:18,l:33,b:4,h:.8},{a:16,l:25,b:5,h:1.8}][this.stage]||{a:0,l:30,b:0,h:0}}
 rise(){return this.cross?0:1}
 path(s){const k=this.lay();return[k.a*Math.sin(s/k.l)+k.b*Math.sin(s/k.l*2.3+1),k.a/k.l*Math.cos(s/k.l)+k.b*2.3/k.l*Math.cos(s/k.l*2.3+1),-k.a/k.l/k.l*Math.sin(s/k.l)-k.b*5.29/k.l/k.l*Math.sin(s/k.l*2.3+1)]}
 hill(s){const k=this.lay(),h=k.h*this.rise(),l=26;return[h*Math.sin(s/l+.7),h/l*Math.cos(s/l+.7)]}
 aim(at){const e=this.front?-1:1,p=this.path(at),h=this.hill(at);this.at={s:at,e,x:p[0],dx:p[1],bend:p[2],y:h[0],dy:h[1]}}
 bendX(z){const a=this.at;if(!a)return 0;const v=a.e*(z-this.pivot);return a.e*(this.path(a.s+v)[0]-a.x-a.dx*v)}
 bendY(z){const a=this.at;if(!a)return 0;const v=a.e*(z-this.pivot);return this.hill(a.s+v)[0]-a.y-a.dy*v}
 lens(){return (1-.13*(this.rush||0))*Math.min(this.W*[.65,.86,.78,.68,.65][this.roadPlayers.length],this.H*1.02)}
 eye([x,y,z]){const c=this.cam,co=Math.cos(c.yaw),si=Math.sin(c.yaw),dx=x+this.bendX(z),dz=z-this.pivot;return[dx*co-dz*si+(c.pan||0),y+this.bendY(z),dz*co+dx*si+this.pivot+c.d]}
 plot([x,y,d]){const f=this.lens()/d;return[this.W/2+x*f,this.H*this.cam.hz+(this.cam.h-y)*f,f]}
 project(p){const e=this.eye(p);return e[2]<.40?null:this.plot(e)}
 fz(z){return this.lens()/Math.max(.6,this.eye([0,0,z])[2])}
 shape(points,color){const ps=points.map(p=>this.eye(p)),near=.6,out=[];
  for(let i=0;i<ps.length;i++){const a=ps[i],b=ps[(i+1)%ps.length];if(a[2]>=near)out.push(a);if((a[2]>=near)!==(b[2]>=near)){const t=(near-a[2])/(b[2]-a[2]);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,near])}}
  if(out.length<3)return;const c=this.ctx;c.beginPath();out.forEach((p,i)=>{const q=this.plot(p);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.fillStyle=color;c.fill()}
 ground(x0,x1,z0,z1,color,y=0){const l=[],r=[];let z=z0;for(;;){l.push([x0,y,z]);r.push([x1,y,z]);if(z>=z1)break;z=Math.min(z1,z+Math.max(1.6,(z+9)*.1))}this.shape(l.concat(r.reverse()),color)}
 /* Tranh chân trời trôi ngang theo khúc cua và góc quay, ghép gương hai bên nên quay hướng nào cũng có cảnh. */
 strip(im,h){const c=this.ctx,W=this.W,H=this.H,a=this.at||{dx:0,dy:0,e:1},sh=im.naturalHeight*(im.naturalWidth>im.naturalHeight*3?1:.31),w=W*1.25,L=this.lens();
  const bottom=H*(h+this.cam.hz-.33)+a.e*a.dy*L*.8,tall=Math.max(H*h,bottom+H*.03);let x=-W*.125-(a.e*a.dx*.55-this.cam.yaw)*L*.75+(this.front?w*.8:0);x=((x%(2*w))+2*w)%(2*w)-2*w;
  for(let i=0;x<W;i++,x+=w){if(x+w<0)continue;c.save();if(i%2){c.translate(x+w,0);c.scale(-1,1)}else c.translate(x,0);c.drawImage(im,0,0,im.naturalWidth,sh,-.5,bottom-tall,w+1,tall);c.restore()}
  return bottom}
 /* Bốn thế quay: sau lưng, chéo trái, chéo phải, là là mặt đường, trên cao. Mỗi câu một thế, mỗi chặng một thứ tự. */
 shots(){return [["trai","cao","phai","thap"],["cao","phai","thap","trai"],["phai","thap","trai","cao"],["thap","trai","cao","phai"],["trai","thap","phai","cao"]][this.stage]||["sau"]}
 direct(f,now){
  const P={sau:[0,4.3,.33,9],trai:[.36,3.9,.35,8.6],phai:[-.36,3.9,.35,8.6],thap:[.14,2.7,.43,7.6],cao:[-.16,7.2,.17,10.4]},n=this.roadPlayers.length,k=(f.shot||0)%4,name=this.shots()[k],m=f.roadMotion,t=this.motionT(f,now),e=t*t*(3-2*t);
  const go=P[name].slice();if(n>1){go[0]*=.55;go[3]+=1;go[1]+=.5}
  /* mặt trước: mở đầu mỗi câu lẻ, và cảnh vượt chướng ngại ở câu chẵn */
  const can=!this.reduced&&this.frontArt.rects&&m&&t<1;this.cross=!!can&&(m.kind==="approach"?k===3&&t<.66:k===0&&t>.3);this.front=this.cross||!!can&&(m.kind==="approach"?k%2===1&&t<.62:k%2===0&&t>.36);
  this.pivot=this.cross?22:n===1?1.5:3;this.rush=this.reduced?0:this.cross?.35:this.pace(f,now);
  let c;if(this.cross){const u=m.kind==="approach"?t/.66:(t-.3)/.7,span=n>1?4.6:5;this.side=1;this.sweep=u;this.cam={yaw:1.2,h:n>1?3.7:2.5,hz:n>1?.36:.42,d:(n>1?12.6:8.8)-this.pivot,roll:0,pan:-span+2*span*(.5+.5*Math.sign(u-.5)*Math.pow(Math.abs(2*u-1),1.35))};return}
  if(this.front){const u=m.kind==="approach"?t/.62:(t-.36)/.64,side=(f.shot>>1)%2?-1:1;c=[side*(n>1?.3:.62-.14*u),3.1+(n>1?1.2:0),.36,(n>1?10.2:9.4)-1.7*u];this.side=side}
  else{const u=!m?1:m.kind==="approach"?e:1-e;c=P.sau.map((v,i)=>v+(go[i]-v)*u);if(n>1)c[3]=9+(go[3]-9)*u}
  this.cam={yaw:c[0],h:c[1],hz:c[2],d:c[3],roll:0};
 }
 /* Gió: cây, hoa, lúa rạp từ trái sang phải; xe lao tới đâu cây hai bên bạt mạnh tới đó. leafy = số ô có lá trong props. */
 leafy(){return{2:1,4:.8,6:.7,8:1.1,9:.6}}
 bend(i,x,z){const l=this.leafy()[i];if(!l||this.reduced||!this.rush)return 0;const g=this.cross?1:this.rush,d=Math.abs(z-this.pivot-2),near=Math.exp(-d/(this.cross?22:13)),f=Math.sin((this.now||0)*.021+x*1.7+z*.6)*.07;
  return l*g*(.16+(this.cross?.5:.36)*near+f*1.5)}
 /* Vệt gió, lá bay, hơi nước lướt qua ống kính */
 wind(now,stage){
  const g=this.rush;if(!g||this.reduced)return;const c=this.ctx,W=this.W,H=this.H,id=(window.THEME||{}).id||"car",R=(a,b)=>Math.abs(Math.sin(a*12.9898+b*78.233)*43758.5453)%1;c.save();c.lineCap="round";
  if(this.cross){
   for(let i=0;i<30;i++){const v=.0016+R(i,1)*.0016,n=now*v+R(i,2),k=n%1,q=Math.floor(n),y=H*(.06+R(i,q+3)*.88),len=W*(.12+R(i,q+5)*.3),x=-len+k*(W+2*len);const a=(.25+.5*R(i,7))*Math.sin(Math.PI*k),gr=c.createLinearGradient(x-len,0,x,0);gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(1,"rgba(255,255,255,"+a+")");c.strokeStyle=gr;c.lineWidth=Math.max(1,H*(.002+R(i,8)*.006));c.beginPath();c.moveTo(x-len,y);c.quadraticCurveTo(x-len*.5,y-H*.012*(R(i,9)-.5)*4,x,y);c.stroke()}
  }else{
   const cx=W/2,cy=H*(this.cam.hz+.1);for(let i=0;i<26;i++){const n=now*.0021+R(i,1),k=n%1,a=R(i,Math.floor(n)+2)*Math.PI*2,r0=(.42+k*.35)*Math.max(W,H),r1=r0+(.05+.13*k)*W;const co=Math.cos(a),si=Math.sin(a)*.8;c.strokeStyle="rgba(255,255,255,"+(.5*g*Math.sin(Math.PI*k))+")";c.lineWidth=Math.max(1,W*.0028*(1+k));c.beginPath();c.moveTo(cx+co*r0,cy+si*r0);c.lineTo(cx+co*r1,cy+si*r1);c.stroke()}
  }
  const leaf=id==="plane"?null:id==="boat"&&stage>2?null:[["#7fc35a","#f6a5c0","#ffffff"],["#f2cf57","#e8b93c","#a9cf5a"],["#4f9a52","#7cba62","#b98a4a"],["#f58ab4","#ffd7e4","#f1dca0"],["#8fcf6a","#ffe08a","#f6a5c0"]][stage];
  if(leaf)for(let i=0;i<(this.cross?22:11);i++){const n=now*(.0007+R(i,11)*.0006)*(this.cross?1.6:1)+R(i,12),k=n%1,q=Math.floor(n),x=-W*.05+k*W*1.1,y=H*(.1+R(i,q+13)*.75)+Math.sin(k*9+i)*H*.035,z=H*(.007+R(i,14)*.011);c.save();c.globalAlpha=Math.min(1,g*1.5)*.95;c.translate(x,y);c.rotate(now*.008+i);c.fillStyle=leaf[i%3];c.beginPath();c.ellipse(0,0,z*1.5,z*.62,0,0,7);c.fill();c.restore()}
  if(id==="plane")for(let i=0;i<(this.cross?7:4);i++){const n=now*(.0008+R(i,21)*.0005)+R(i,22),k=n%1,q=Math.floor(n),w=W*(.3+R(i,23)*.35),x=-w+k*(W+2*w),y=H*(.12+R(i,q+24)*.8),gr=c.createRadialGradient(x,y,0,x,y,w/2);gr.addColorStop(0,"rgba(255,255,255,"+.42*g+")");gr.addColorStop(1,"rgba(255,255,255,0)");c.save();c.translate(x,y);c.scale(1,.22);c.translate(-x,-y);c.fillStyle=gr;c.fillRect(x-w,y-w,2*w,2*w);c.restore()}
  /* giọt nước bắn lên ống kính ở trò thuyền */
  /* bỏ bong bóng xà phòng bay trên mặt nước (góp ý 13: trông giả) */ if(false)for(let i=0;i<13;i++){const n=now*.0009+R(i,31),k=n%1,q=Math.floor(n),x=W*R(i,q+32),y=H*(R(i,q+33)*.9+k*.09),z=H*(.008+R(i,34)*.02),a=g*Math.min(1,(1-k)*1.6)*.8;if(R(i,q+35)>.62)continue;const gr=c.createRadialGradient(x-z*.35,y-z*.4,z*.1,x,y,z);gr.addColorStop(0,"rgba(255,255,255,"+a+")");gr.addColorStop(.55,"rgba(205,240,252,"+a*.35+")");gr.addColorStop(1,"rgba(255,255,255,"+a*.75+")");c.fillStyle=gr;c.beginPath();c.ellipse(x,y,z,z*1.18,0,0,7);c.fill()}
  c.restore();
 }
 /* Tóe hai bên: nước, đất, cát, khói. dir: 0 là tạt đều hai bên, -1 hay 1 là tạt mạnh về một phía (phía ngoài khúc cua) */
 splash(b,w,power,dir,kind,now){
  if(power<.06||this.reduced)return;const c=this.ctx,f=b[2],R=(a,q)=>Math.abs(Math.sin(a*12.9898+q*78.233)*43758.5453)%1,col={water:"246,253,255",dirt:"150,103,54",sand:"240,218,160",smoke:"235,238,242"}[kind],wet=kind==="water";c.save();
  /* nước (chỉ đua thuyền, góp ý 15): nước bị mạn thuyền rẽ ra tự nhiên: hai màn nước trong mờ xoè hai bên, trắng đục ở gốc và trong dần ra mép, lấm tấm bọt loang, mép vỡ thành giọt và khối nước rơi xuống */
  if(wet){const P0=Math.min(1.55,power*1.85);
   for(const s of[-1,1]){const p=P0*(1+.45*Math.max(0,s*dir)-.25*Math.max(0,-s*dir));if(p<.05)continue;const x0=b[0]+s*f*w*.33,y0=b[1]-f*.28;
    for(let j=0;j<4;j++){const ph=(now*.0021+j*.25+(s>0?.13:0))%1,L=f*(1.5+j*.5)*p*(.85+.3*ph),H=f*(1.25+j*.15)*p*(.7+.4*Math.sin(ph*3.14)),back=f*(.3+j*.2)*p;
     c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+s*L*.2,y0-H*.9,x0+s*L*.7,y0-H*1.02+back*.2,x0+s*L,y0-H*.3+back);c.bezierCurveTo(x0+s*L*.85,y0+back*.9,x0+s*L*.4,y0+back*.7,x0-s*f*.05,y0+f*.2);c.closePath();
     const g=c.createRadialGradient(x0,y0,f*.1,x0,y0,L*1.05);g.addColorStop(0,"rgba(255,255,255,"+(.62-j*.1).toFixed(3)+")");g.addColorStop(.55,"rgba(225,245,255,"+(.38-j*.07).toFixed(3)+")");g.addColorStop(1,"rgba(190,232,250,0)");c.fillStyle=g;c.fill()}
    for(let m=0;m<46;m++){const t=R(m,7+s)*.95+.05,v=R(m,11+s),ph=(now*.0026+R(m,3))%1,L=f*1.9*p,H=f*1.2*p,x=x0+s*L*t*(.9+.2*ph),y=y0-H*(1-t*.75)*v*(1-t*.4)+f*.5*p*t*t,rr=f*(.06+.16*R(m,5))*p*(1.1-t*.4);if(rr<.8)continue;foamPatch(c,x,y,rr*1.6,rr*.7,m*7+s+Math.floor(now*.006),(.62-.38*t)*(1-ph*.4),s*.3)}
    for(let i=0;i<18;i++){const n=now*.0016+i*.618+(s>0?.31:0),k=n%1,q=Math.floor(n),vx=(1+R(i,q)*1.6)*p,vy=(2.2+R(i,q+1)*2.6)*p,x=b[0]+s*f*(w*.4+vx*k*1.7),y=b[1]-f*(vy*k-vy*1.1*k*k)+f*.3*k,rr=f*(.08+R(i,q+2)*.16)*p*(1-k*.35);if(rr<.9)continue;foamPatch(c,x,y,rr*1.3,rr,i*13+q,.75*(1-k*k),k*2*s)}
    c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=Math.max(1,f*.05);c.beginPath();c.moveTo(x0-s*f*.05,y0+f*.18);c.quadraticCurveTo(x0+s*f*.6*p,y0+f*.45*p,x0+s*f*1.3*p,y0+f*.75*p);c.stroke()}
   c.restore();return}
  const N=wet?60:40;for(let i=0;i<N;i++){const n=now*(wet?.0021:.0023)+i*.6180,k=n%1,q=Math.floor(n),s=i%2?1:-1,p=power*(1+.7*Math.max(0,s*dir)-.4*Math.max(0,-s*dir)),vx=(.5+R(i,q)*2)*p,vy=(wet?2.2+R(i,q+1)*4.8:1.5+R(i,q+1)*2.4)*p,P=t=>[b[0]+s*f*(w*.32+vx*t*1.5),b[1]-f*(vy*t-vy*1.05*t*t)],xy=P(k),z=f*(wet?.018+R(i,q+2)*.05:kind==="smoke"?.14+k*.42:.05+R(i,q+2)*.1)*(wet?1-k*.5:1),al=((kind==="smoke"?.36:wet?.55+R(i,q+3)*.4:.95)*(1-k*k)).toFixed(3);
   if(wet&&R(i,q+4)>.45){const o=P(Math.max(0,k-.035));c.strokeStyle="rgba("+(R(i,q+5)>.5?"255,255,255":"205,238,250")+","+al+")";c.lineWidth=Math.max(.6,z*1.3);c.lineCap="round";c.beginPath();c.moveTo(o[0],o[1]);c.lineTo(xy[0],xy[1]);c.stroke()}
   else{c.fillStyle="rgba("+col+","+al+")";c.beginPath();c.arc(xy[0],xy[1],z,0,7);c.fill()}}
  c.restore();
 }
 dust(){return["smoke","dirt","dirt","sand","smoke"][this.stage]}
 /* lực tạt ra phía ngoài khúc cua */
 slide(){return this.at?-Math.max(-1,Math.min(1,this.at.bend*48))*this.at.e:0}
 /* tốc độ 0..1 của một xe, và độ nghiêng khi vào cua */
 pace(p,now){const m=p.roadMotion,t=this.motionT(p,now);return!m||t>=1?0:m.kind==="approach"?Math.min(1,(1-t)*1.6):Math.sin(Math.PI*t)}
 tilt(p,now,k){return this.reduced||!this.at?0:Math.max(-1,Math.min(1,this.at.bend*48))*k*(.25+.75*this.pace(p,now))*this.at.e}
 drawFront(x,z,p,now){
  const c=this.ctx,id=(window.THEME||{}).id||"car",n=this.roadPlayers.length,m=p.roadMotion,t=this.motionT(p,now),jump=m&&m.kind==="pass"?Math.max(0,Math.sin((t-.2)*Math.PI*1.25)):0;
  const w={car:3.7,moto:2.9,boat:4.1,plane:4.4}[id]*(n>1?.93:1),y=id==="plane"?.7+jump*.5:id==="boat"?-.1:0,b=this.project([x,y,z]);if(!b)return;const f=b[2],s=this.side||1;
  if(id!=="plane")this.glowShadow(x,z,w*.52,.26);
  /* bụi, bọt nước, vệt khói tỏa về phía sau xe */
  for(let i=0;i<14;i++){const k=(now*.0019+i*.0715)%1,q=this.project([x+(i%2?.32:-.32)*w*(1+k*.8),y+.1+Math.sin(k*Math.PI)*(id==="boat"?.9:.35),z+.4+k*(id==="plane"?9:5)]);if(!q)continue;c.fillStyle=(id==="boat"?"rgba(240,252,255,":id==="plane"?"rgba(255,255,255,":"rgba(233,228,214,")+(.75*(1-k))+")";c.beginPath();c.arc(q[0],q[1],q[2]*(.12+k*.26),0,7);c.fill()}
  const go=m&&t<1?(this.cross?1:.45+.55*this.pace(p,now)):0;if(id==="boat")this.splash(b,w*(this.cross?.95:.8),go*(this.cross?1.15:.95),this.cross?-.7:0,"water",now);else if(id!=="plane")this.splash(b,w*.55,go*.95,-s*.8,this.dust(),now);
  c.save();const lean=(this.cross?(id==="moto"?-.07:id==="car"?-.025:-.09):0)+this.tilt(p,now,{car:.05,moto:.26,boat:.13,plane:.3}[id])+(id==="boat"?Math.sin(now*.009)*.04:id==="plane"?Math.sin(now*.006)*.06:0);
  c.translate(b[0],b[1]);c.rotate(lean);c.scale(s,1);c.translate(-b[0],-b[1]);
  const r=this.frontArt.rects[p.id],ww=w*f,hh=ww*r[3]/r[2],bob=Math.sin(now*.02+p.id)*f*.03;c.drawImage(this.frontArt.image,...r,b[0]-ww/2,b[1]-hh+bob,ww,hh);c.restore();
  if(id==="boat"){const g=c.createRadialGradient(b[0],b[1],0,b[0],b[1],ww*.62);g.addColorStop(0,"#ffffffd8");g.addColorStop(.5,"#f2fcff90");g.addColorStop(1,"#ffffff00");c.save();c.translate(b[0],b[1]);c.scale(1,.2);c.translate(-b[0],-b[1]);c.fillStyle=g;c.fillRect(b[0]-ww,b[1]-ww,2*ww,2*ww);c.restore()}
  this.nameTag(x,z,p);
 }
 glowShadow(x,z,w=1.5,h=.25){let p=this.project([x,.03,z]);if(!p)return;const f=p[2];const c=this.ctx;let r=Math.max(1,w*f);let g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],r);g.addColorStop(0,"#091d3a55");g.addColorStop(1,"#091d3a00");c.save();c.translate(p[0],p[1]);c.scale(1,h);c.translate(-p[0],-p[1]);c.fillStyle=g;c.fillRect(p[0]-r,p[1]-r,2*r,2*r);c.restore()}
 sprite(atlas,index,x,z,w,base=0,bob=0){
  const r=atlas.rects?.[index],p=this.project([x,base,z]);if(!r||!p)return false;const f=p[2],ww=w*f,hh=ww*r[3]/r[2];if(p[0]+ww*.5<0||p[0]-ww*.5>this.W||p[1]-hh>this.H)return true;
  const near=atlas===this.propArt?Math.max(0,Math.min(1,(this.lens()/f-4.6)/2.6)):1;if(!near)return true;const old=this.ctx.globalAlpha;const c=this.ctx,k=atlas===this.propArt?this.bend(index,x,z):0;c.globalAlpha=old*near;
  if(k){c.save();c.translate(p[0],p[1]);c.transform(1,0,-k,1-Math.abs(k)*.16,0,0);c.drawImage(atlas.image,...r,-ww/2,-hh+bob,ww,hh);c.restore()}else c.drawImage(atlas.image,...r,p[0]-ww/2,p[1]-hh+bob,ww,hh);c.globalAlpha=old;return true;
 }
 flushMeshes(){const c=this.ctx;this.polys.sort((a,b)=>b.depth-a.depth);for(let p of this.polys){c.beginPath();p.ps.forEach((pt,i)=>i?c.lineTo(...pt):c.moveTo(...pt));c.closePath();c.fillStyle=p.fill;c.fill();if(p.stroke){c.strokeStyle=p.stroke;c.lineWidth=.65;c.stroke()}}this.polys=[]}
 /* Mặt đường riêng từng chặng: [mép ngoài, đường xa, giữa, gần, vạch, gờ 1, gờ 2, vạch mép] */
 skin(stage){return [["#c7d3d9","#7d8b99","#55636f","#39454f","#ffffff","#f55c41","#fff5da","#fffedc"],["#c9a660","#dcb679","#c79a58","#a5773b","#f0d9a5","#8fbf4d","#e9d27a","#b98b4b"],["#8d8f7c","#8a6f63","#6c5247","#4c3830","#ffc93c","#ffd23f","#2b2f36","#ffe28a"],["#f1dca0","#f2e3bd","#e3c892","#cfa968","#ffffff","#1fa7c9","#ffffff","#ffffff"],["#6c7a8f","#6a6f9c","#444a78","#2b2f57","#8ff0ff","#ff4fa3","#ffd84d","#8ff0ff"]][stage]}
 land(stage){return [["#8fcb83","#4e9d68"],["#d5df7a","#9dbb45"],["#7fb887","#3f7f5a"],["#cfe3b0","#e6d08c"],["#b9c987","#6d9b5c"]][stage]}
 backdrop(stage){
  let c=this.ctx,W=this.W,H=this.H,sky=c.createLinearGradient(0,0,0,H*.58);[["#2499e8","#d5f1ff"],["#4fb2ee","#fdf3cf"],["#3d8fd0","#dcecf2"],["#12a3ea","#cdf6ff"],["#5a6fd0","#ffd9a8"]][stage].forEach((k,i)=>sky.addColorStop(i*.8,k));c.fillStyle=sky;c.fillRect(-W*.1,-H*.1,W*1.2,H*1.2);
  const img=this.scenes[stage],pal=this.land(stage);let low=H*(this.cam.hz+.06);
  if(img?.complete&&img.naturalWidth)low=this.strip(img,.39);
  else {c.fillStyle="#fff9";for(let j=0;j<5;j++){c.beginPath();c.ellipse(W*(.08+j*.24),H*(.08+(j%2)*.08),W*.075,H*.035,0,0,Math.PI*2);c.fill()}}
  let g=c.createLinearGradient(0,low-H*.06,0,H);g.addColorStop(0,pal[0]);g.addColorStop(1,pal[1]);c.fillStyle=g;c.fillRect(-W*.1,low-H*.03,W*1.2,H*1.2);
  let mist=c.createLinearGradient(0,low-H*.09,0,low);mist.addColorStop(0,pal[0]+"00");mist.addColorStop(.7,pal[0]);c.fillStyle=mist;c.fillRect(-W*.1,low-H*.09,W*1.2,H*.09);
 }
 road(width,stage,scroll){
  let l=-width/2,r=width/2,c=this.ctx,k=this.skin(stage),g=c.createLinearGradient(0,this.H*this.cam.hz,0,this.H),pal=this.land(stage),lg=c.createLinearGradient(0,this.H*this.cam.hz,0,this.H);
  lg.addColorStop(0,pal[0]);lg.addColorStop(1,pal[1]);this.ground(-320,320,-60,145,lg,-.05);
  /* sọc cỏ hai bên chạy theo khúc cua để thấy rõ tốc độ và hướng rẽ */
  for(let j=18;j>=-1;j--){const z=j*8-(scroll%8);if(Math.floor((scroll+z+.01)/8)%2)this.ground(-150,150,z,Math.min(145,z+8),"#ffffff17",-.04)}
  if(stage===3){const s=this.front?-1:1,sea=c.createLinearGradient(0,this.H*this.cam.hz,0,this.H);sea.addColorStop(0,"#27bfdc");sea.addColorStop(.5,"#4bd8db");sea.addColorStop(1,"#a5ecf0");const a=s*(r+7.5),b=s*110;this.ground(Math.min(a,b),Math.max(a,b),-8.25,145,sea,-.03);const f=s*(r+7.1),e=s*(r+8.1);this.ground(Math.min(f,e),Math.max(f,e),-8.25,145,"#ffffffcc",-.02);
   for(let j=16;j>=0;j--){const z=j*9-(scroll*.8)%9;for(let i=0;i<4;i++){const x=s*(r+10+i*7+(j%3)*2);this.ground(Math.min(x,x+s*3),Math.max(x,x+s*3),z,z+.5,"#ffffff8c",-.02)}}}
  this.ground(l-.95,r+.95,-8.25,145,k[0],-.018);
  g.addColorStop(0,k[1]);g.addColorStop(.38,k[2]);g.addColorStop(1,k[3]);this.ground(l,r,-8.25,145,g,0);
  if(stage===1){for(let i=0;i<Math.max(1,this.roadPlayers.length);i++){const x=l+width*(i+.5)/Math.max(1,this.roadPlayers.length);for(const d of[-.85,.85])this.ground(x+d-.28,x+d+.28,-8.25,145,"#8a5f2c55",.01);this.ground(x-.3,x+.3,-8.25,145,"#9fbf5a80",.01)}}
  if(stage===3)for(let j=48;j>=-2;j--){const z=j*3-(scroll%3);this.ground(l,r,z,z+.16,"#9b713c66",.01)}
  if(stage!==1){this.ground(l+.07,l+.2,-8.25,145,k[7],.02);this.ground(r-.2,r-.07,-8.25,145,k[7],.02)}
  let off=scroll%8;
  for(let j=20;j>=-1;j--){let z=j*8-off,end=Math.min(145,z+3.6);if(end<=-8)continue;
   if(this.roadPlayers.length===1){if(stage===2)for(const d of[-.12,.12])this.ground(d-.05,d+.05,z,z+8,k[4],.03);else if(stage!==1)for(let side of[-1,1])this.ground(side*width*.29-.06,side*width*.29+.06,z,end,k[4],.03)}
   else for(let q=1;q<this.roadPlayers.length;q++){let x=l+width*q/this.roadPlayers.length;this.ground(x-.05,x+.05,z,end,k[4],.03)}}
  /* phố: vạch sang đường; cao tốc: mũi tên tăng tốc */
  if(stage===0)for(let j=3;j>=0;j--){const z=j*48-(scroll%48)+12;if(z<140)for(let x=l+.4;x<r-.3;x+=.95)this.ground(x,x+.5,z,z+3,"#ffffffd0",.03)}
  if(stage===4)for(let j=6;j>=0;j--){const z=j*24-(scroll%24),e=this.front?-1:1;for(let q=0;q<2;q++){const a=z+q*2.4;this.shape([[-1.1,.03,a],[0,.03,a+e*1.7],[1.1,.03,a],[1.1,.03,a+e*.8],[0,.03,a+e*2.5],[-1.1,.03,a+e*.8]],"#ffd84dcc")}}
  /* gờ hai bên */
  for(let j=36;j>=-2;j--){let z=j*4-(scroll%4);const odd=(Math.floor((scroll+z+.01)/4)%2+2)%2;for(let side of[-1,1]){let x=side*width/2;this.ground(Math.min(x,x+side*.42),Math.max(x,x+side*.42),z,z+4,odd?k[6]:k[5],.06)}}
 }
 /* biển chỉ cua: dựng ở phía ngoài khúc cua gấp */
 signs(width,scroll,objects){if(this.front)return;for(let j=9;j>=0;j--){const z=j*9-(scroll%9);if(z<2||z>75)continue;const b=this.path(this.at.s+z-this.pivot)[2];if(Math.abs(b)<.011)continue;const s=b>0?-1:1,x=s*(width/2+1.35);
  objects.push({x,z,draw:()=>{const p=this.project([x,0,z]);if(!p)return;const c=this.ctx,f=p[2],w=1.25*f,h=.95*f,y=p[1]-1.9*f;c.fillStyle="#6b7780";c.fillRect(p[0]-.06*f,y+h,.12*f,.95*f);c.fillStyle="#ffcf2e";c.strokeStyle="#1d2830";c.lineWidth=Math.max(1,.08*f);c.beginPath();c.rect(p[0]-w/2,y,w,h);c.fill();c.stroke();c.beginPath();const d=-s;for(const o of[-.24,.2]){c.moveTo(p[0]+(o-.14*d)*f,y+.18*f);c.lineTo(p[0]+(o+.16*d)*f,y+h/2);c.lineTo(p[0]+(o-.14*d)*f,y+h-.18*f)}c.lineWidth=Math.max(1.2,.15*f);c.stroke()}})}}
 fallbackProp(type,x,z,w){
  this.polys=[];const t=w/3;
  if(type===0||type===1){let h=(type===0?4.8:2.7)*t;this.box(x,0,z,w*.80,h,w*.62,[type===0?"#d5edf4":"#ffe8c7",type===0?"#7b9bbf":"#d19e68","#9bb8d4"],.98);this.box(x,h,z,w*.91,.32*t,w*.68,[type===0?"#91bdce":"#db6b47","#a64f3b"],.65);for(let y=.6*t;y<h-.2;y+=.8*t)for(let ss of [-1,1])this.box(x+ss*w*.19,y,z-w*.32,w*.22,.32*t,.06,["#c4f4ff","#4f81a1"]);this.box(x,0,z-w*.33,w*.19,.75*t,.08,["#8b6b4d","#68492f"])}
  else if(type===2||type===6||type===8){if(type===8)this.tree(x,z,w*.38,true);else{this.box(x,0,z,.25*t,1.6*t,.23*t,["#af8256","#805b3d"]);if(type===6){for(let i=0;i<3;i++)this.box(x,1.0*t+i*.7*t,z,(1.9-i*.45)*t,.95*t,(1.9-i*.45)*t,["#469d64","#1c634a","#388557"],.12)}else{this.sphere(x,1.95*t,z,1.0*t,.89*t,.87*t,"#73c953","#389644");this.sphere(x-.63*t,1.73*t,z-.14*t,.65*t,.62*t,.57*t,"#a0d65e","#68a945");this.sphere(x+.6*t,1.8*t,z+.12*t,.64*t,.63*t,.57*t,"#81c75d","#449c45")}}}
  else if(type===4){for(let i=-2;i<=2;i++){let xx=x+i*w*.15;this.box(xx,0,z,.10,.40*t,.10,["#93c04a","#619449"]);this.sphere(xx,.37*t,z,.12*t,.23*t,.12*t,"#edca4c","#b59b28")}}
  else if(type===5){for(let i=-1;i<=1;i++)this.box(x+i*w*.25,0,z,w*.26,w*.25,w*.28,["#f6d46f","#c59a4e","#d8ab4c"],.89)}
  else if(type===7){for(let i=-1;i<=1;i++)this.box(x+i*w*.25,0,z,w*.32,w*(i===0?.37:.26),w*.27,["#9cabb2","#687e88","#7d939c"],.48)}
  else if(type===9){for(let i=-2;i<=2;i++){let xx=x+i*w*.16;this.sphere(xx,.18*t,z,.3*t,.23*t,.25*t,"#64bb67","#429b4f");this.sphere(xx,.35*t,z-.07,.14*t,.11*t,.12*t,i%2?"#f7d255":"#f18abb","#df6694")}}
  this.flushMeshes()
 }
 roadside(stage,width,scroll,objects){
  const pattern=[[0,2,1,9,0,2],[4,5,1,2,4,9],[6,7,6,2,7,6],[8,9,8,1,9,8],[2,9,0,2,7,9]][stage];let step=11;
  for(let j=0;j<14;j++){let z=145-j*step-(scroll%step);if(z<-4)continue;let index=Math.round((scroll+z-2)/step);for(let side of [-1,1]){let k=((index+(side<0?0:3))%pattern.length+pattern.length)%pattern.length,type=pattern[k],w=[0,1].includes(type)?4.6:[2,6,8].includes(type)?3.4:[4,5,7,9].includes(type)?2.4:3;let x=side*(width/2+.75+w*.34+(k%2)*.45);objects.push({x,z,draw:()=>{this.glowShadow(x,z,w*.45,.18);if(!this.sprite(this.propArt,type,x,z,w))this.fallbackProp(type,x,z,w)}})}}
  // Layered foreground and midground: textured verge strips and additional decorations.
  let edge=width/2;
  for(let side of [-1,1]){
   let x0=side*(edge+.55),x1=side*(edge+1.10),a=Math.min(x0,x1),b=Math.max(x0,x1);
   if(stage!==1)this.ground(a,b,-8.2,145,stage===0?"#f3dcae":stage===3?"#f7e8b8":stage===4?"#8fa0b5":"#6c9b4b",.015);
   for(let j=0;j<21;j++){let z=145-j*7-scroll%7;if(z<-4)continue;
    let ix=Math.round((scroll+z-5)/7),type=stage===0?(ix%3===0?2:9):stage===1?(ix%4===0?5:4):stage===2?(ix%3===0?7:6):stage===3?(side<0?9:8):(ix%3===0?2:9);
    let w=type===4?3.4:type===6||type===8?3.9:type===2?4.0:2.0,x=side*(edge+(ix%2?3.3:5.0)+w*.25);
    objects.push({x,z,draw:()=>{this.glowShadow(x,z,w*.43,.2);if(!this.sprite(this.propArt,type,x,z,w))this.fallbackProp(type,x,z,w)}});
    if(stage===0||stage===1){let xa=side*(edge+1.1),xb=side*(edge+14);this.ground(Math.min(xa,xb),Math.max(xa,xb),z,z+2,stage===0?"#bacebd88":"#9bb76677",.01)}
   }
  }
  if(stage===4||stage===2){for(let j=12;j>=0;j--){let z=j*11-scroll%11;if(z<-.5)continue;for(let side of [-1,1]){let x=side*(width/2+.8);objects.push({x,z,draw:()=>{this.polys=[];this.box(x,0,z,.12,.69,.15,["#bdc9cc","#6e8893"]);this.box(x,.52,z+2.7,.10,.15,5.4,["#edf1f1","#9daeb5"]);this.flushMeshes()}})}}}
 }
 drawObstacle(x,z,p,stage,variant,open){
  if(z<-4||z>135)return;
  this.glowShadow(x,z,1.2,.25);
  // Rich 3D checkpoint and regional obstacles, with mesh fallback for every variant.
  let atlasIdx=stage===0?[3,10,11,10][variant]:stage===1?[5,-1,-1,11][variant]:stage===2?[7,-1,11,-1][variant]:stage===3?[10,3,-1,11][variant]:[3,11,11,11][variant];
  let rendered=atlasIdx>=0&&this.sprite(this.propArt,atlasIdx,x,z,this.roadPlayers.length===1?(atlasIdx===11?3.65:3.7):(atlasIdx===11?2.85:2.3),open&&atlasIdx===3?1.7:0);
  if(!rendered){this.polys=[];let saveS=this.stage,saveV=this.variant;this.stage=stage;this.variant=variant;this.obstacle(x,z);this.stage=saveS;this.variant=saveV;this.flushMeshes();this.tags=[];}
  let pp=this.project([x,this.roadPlayers.length===1?4.6:atlasIdx===11?3.0:1.75,z]);if(!pp||open)return;let c=this.ctx,r=Math.max(9,this.fz(z)*.24);c.beginPath();c.arc(pp[0],pp[1]-r*.45,r,0,Math.PI*2);c.fillStyle="#fff0a3";c.fill();c.lineWidth=2;c.strokeStyle="#dba531";c.stroke();c.fillStyle="#6e490f";c.textAlign="center";c.textBaseline="middle";c.font="700 "+Math.round(r*1.37)+"px \"Chu SGK\",\"Times New Roman\",serif";c.fillText("?",pp[0],pp[1]-r*.45);
 }
 drawCar(x,z,p,now){let c=this.ctx,moving=!!p.roadMotion&&this.motionT(p,now)<1;this.glowShadow(x,z,1.45,.33);let w=this.roadPlayers.length===1?2.8:2.65,bob=moving?Math.sin(now*.019+p.id)*Math.min(2.5,this.W*.004):0;
  const cb=this.project([x,.06,z]);if(cb&&moving)this.splash(cb,w*.8,this.pace(p,now)*(.65+.6*Math.abs(this.slide())),this.slide(),this.dust(),now);if(!this.carTurn(x,z,p,now,w,bob)){this.polys=[];let saved=this.scroll;this.scroll=moving?now*.008:0;this.car(x,z,p.id,p.id===this.focusId);this.flushMeshes();this.scroll=saved;this.tags=[]}
  this.nameTag(x,z,p);
 }
 carTurn(x,z,p,now,w,bob){const c=this.ctx,b=this.project([x,.06,z]);if(!b)return false;c.save();c.translate(b[0],b[1]);c.rotate(this.tilt(p,now,.13));c.translate(-b[0],-b[1]);const ok=this.sprite(this.carArt,p.id,x,z,w,.06,bob);c.restore();return ok}
 nameTag(x,z,p){this.names.push([x,z,p])}
 drawName(x,z,p){const c=this.ctx;
  let pt=this.project([x,.16,z]);if(pt){let fs=Math.max(11,Math.min(19,this.W*.021)),label=(p.robot?"🤖 ":"")+String(p.name).slice(0,16);c.font="700 "+fs+"px \"Chu SGK\",\"Times New Roman\",serif";let ww=Math.min(c.measureText(label).width+16,this.W*.24),h=fs+9,y=Math.min(this.H-h-6,pt[1]+9);c.fillStyle=p.id===this.focusId?"#102e40ee":"#192d3bc7";c.beginPath();if(c.roundRect)c.roundRect(pt[0]-ww/2,y,ww,h,6);else c.rect(pt[0]-ww/2,y,ww,h);c.fill();c.fillStyle="#ffffff";c.textBaseline="middle";c.textAlign="center";c.fillText(label,pt[0],y+h/2,ww-8);c.fillStyle=CAR_COLORS[p.id];c.fillRect(pt[0]-ww/2+5,y+3,4,h-6)}
 }
 frame(now){
  this.motionFrame=0;if(!this.worldRunning||!this.roadPlayers.length)return;let f=this.focus();if(!f)return;
  // Cap pixel load on tablets and phones. Never run indefinitely while stopped.
  let rect=this.c.getBoundingClientRect();if(!rect.width||!rect.height)return;let dpr=Math.min(window.devicePixelRatio||1,1.6),slow=now-(this.lastFrame||0);
  /* máy yếu: 14 khung hình liền bị chậm thì giảm nét một nấc cho mượt */
  if(slow>45&&slow<250)this.lag=(this.lag||0)+1;else if(slow<=45)this.lag=Math.max(0,(this.lag||0)-1);if(this.lag>14)this.fine=.75;this.lastFrame=now;
  let W=Math.round(Math.min(1200,rect.width*dpr)*(this.fine||1)),H=Math.round(W*rect.height/rect.width);
  if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}this.W=W;this.H=H;this.polys=[];this.labels=[];this.tags=[];this.names=[];
  let focusPos=this.roadPlayers.length>1?Math.min(...this.roadPlayers.map(p=>this.position(p,now))):this.position(f,now);this.camera=focusPos;this.scroll=focusPos;let stage=f.roadObstacle?.stage??f.queue[Math.min(f.pos,f.queue.length-1)]?.stage??0;this.stage=stage;
  let n=this.roadPlayers.length,width=n===1?7.0:n*3.1;this.now=now;this.direct(f,now);this.aim(focusPos+this.pivot);
  /* nhìn từ phía trước thì cảnh lùi dần về sau: dùng lại cách vẽ cũ với quãng đường đếm ngược */
  const scroll=this.front?92400-focusPos-2*this.pivot-(this.cross?this.sweep*46:0):focusPos,ctx=this.ctx,roll=this.cross?.03:this.tilt(f,now,this.sway||.075);this.scroll=scroll;
  ctx.save();ctx.translate(W/2,H/2);ctx.rotate(roll);const zoom=1+Math.abs(roll)*W/H*.95;ctx.scale(zoom,zoom);const jolt=this.rush*H*.0035;ctx.translate(-W/2+Math.sin(now*.061)*jolt,-H/2+Math.sin(now*.083+1)*jolt);
  this.backdrop(stage);this.road(width,stage,scroll);let objects=[];
  this.roadside(stage,width,scroll,objects);if(this.lay().a&&!this.noSigns)this.signs(width,scroll,objects);const lead=Math.max(...this.roadPlayers.map(p=>this.position(p,now)-focusPos));
  this.roadPlayers.forEach((p,i)=>{let x=(n===1?0:(i-(n-1)/2)*3.1)*(this.front?-1:1),rel=this.position(p,now)-focusPos,z=this.pivot+(this.cross&&n>1?(i-(n-1)/2)*2.3:0)+Math.max(0,Math.min(16,(this.front?lead-rel:rel)*.13)),m=p.roadMotion,t=this.motionT(p,now);
   let obstacle=p.roadObstacle;if(!p.finished&&!p.reviewPrompt&&obstacle&&!(m?.kind==="pass"&&t>=.92)){let ahead=m?.kind==="approach"?7+31*(1-t):m?.kind==="pass"?7-21*t:7,oz=z+(this.front?-ahead:ahead);if(!this.front||ahead<-1)objects.push({x,z:oz,draw:()=>this.drawObstacle(x+(n===1?(this.front?-.48:.48):0),oz,p,obstacle.stage,obstacle.variant,m?.kind==="pass")})}
   objects.push({x,z,draw:()=>this.front?this.drawFront(x,z,p,now):this.drawCar(n===1&&!this.reduced?x+Math.max(-1,Math.min(1,this.at.bend*40))*.95*this.pace(p,now):x,z,p,now)});
  });
  const far=o=>o.far||(this.front&&o.x!=null?this.eye([o.x,0,o.z])[2]:o.z+(this.front?this.cam.d+this.pivot:0));objects.map(o=>[far(o),o]).sort((a,b)=>b[0]-a[0]).forEach(o=>o[1].draw());this.wind(now,stage);this.names.forEach(q=>this.drawName(...q));ctx.restore();
  let moving=this.roadPlayers.some(p=>p.roadMotion&&this.motionT(p,now)<1);let fm=f.roadMotion,ft=this.motionT(f,now),s=bank.stages[stage];let mph=fm&&ft<1?Math.round(s.speed*(fm.kind==="pass"?1:Math.max(0,Math.min(1,(1-ft)*2)))):0;
  let speed=document.getElementById("driveSpeed");if(speed)speed.textContent=String(mph);let label=document.getElementById("driveFocus");if(label)label.textContent=f.name;let msg=document.getElementById("driveMessage");if(msg){let txt=f.finished?"VỀ ĐÍCH":f.reviewPrompt?"XEM LẠI":fm&&ft<1?(fm.kind==="pass"?"VƯỢT QUA!":"ĐANG CHẠY"):(f.note||"DỪNG · TRẢ LỜI");if(fm&&ft<1)msg.dataset.motion=fm.kind;else msg.dataset.motion="stop";if(msg.textContent!==txt)msg.textContent=txt}
  let tag=document.getElementById("trackTag");if(tag)tag.textContent="📍 Chặng "+(stage+1)+" · "+s.place;
  if(moving)this.motionFrame=requestAnimationFrame(this.frame)
 }
}

/* Bốn kiểu đua dùng chung một luật chơi: car (gốc), moto, boat, plane. window.THEME do build_racing.py ghi vào. */
class MotoWorld extends RoadWorld {
 /* Xe máy: né sang bên và nghiêng người khi vượt vật cản, có vệt gió và khói. */
 drawCar(x, z, p, now) {
  const c = this.ctx, m = p.roadMotion, t = this.motionT(p, now), moving = !!m && t < 1, one = this.roadPlayers.length === 1;
  const sway = moving && m.kind === "pass" ? Math.sin(t * Math.PI * 2) : 0, lean = this.reduced ? 0 : sway * .2 - this.tilt(p, now, .5), xx = x - Math.sin(moving && m.kind === "pass" ? t * Math.PI : 0) * (one ? 1.25 : .42);
  const w = one ? 1.95 : 1.72, f = this.fz(z), b = this.project([xx, .04, z]); if (!b) return;
  this.glowShadow(xx, z, .95, .3); if (moving) this.splash(b, w * .5, this.pace(p, now) * (.7 + .6 * Math.abs(this.slide())), this.slide(), this.dust(), now);
  if (moving && !this.reduced) { c.save(); c.lineCap = "round"; for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = b[1] - (.35 + i * .28) * f, k = ((now * .004 + i * .37) % 1); c.strokeStyle = "rgba(255,255,255," + (.55 * (1 - k)) + ")"; c.lineWidth = Math.max(1.5, f * .035); c.beginPath(); c.moveTo(b[0] + s * (.75 + k * .7) * f, y + k * f * .3); c.lineTo(b[0] + s * (.95 + k * 1.2) * f, y + k * f * .55); c.stroke(); } for (let i = 0; i < 5; i++) { const k = ((now * .0016 + i * .2) % 1); c.fillStyle = "rgba(240,244,248," + (.4 * (1 - k)) + ")"; c.beginPath(); c.arc(b[0] + (i % 2 ? .38 : -.38) * f * (1 + k), b[1] - .25 * f + k * f * .4, f * (.07 + k * .2), 0, 7); c.fill(); } c.restore(); }
  c.save(); c.translate(b[0], b[1]); c.rotate(-lean); c.translate(-b[0], -b[1]);
  const ok = this.sprite(this.carArt, p.id, xx, z, w, .04, moving ? Math.sin(now * .03 + p.id) * Math.min(1.6, this.W * .002) : 0); c.restore();
  if (!ok) return super.drawCar(x, z, p, now);
  this.nameTag(x, z, p);
 }
}
/* mảng bọt nước loang lổ, viền răng cưa (góp ý 11: bọt không phải hình tròn) */
function foamPatch(c, x, y, rx, ry, seed, a, rot) { if (a <= .01 || rx < .6) return; const n = 13, R = k => Math.abs(Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453) % 1; c.save(); c.translate(x, y); c.rotate(rot || 0); c.beginPath(); for (let k = 0; k < n; k++) { const an = k / n * 6.283, rr = .5 + .5 * R(k) * (k % 2 ? 1 : .55); const px = Math.cos(an) * rx * rr, py = Math.sin(an) * ry * rr; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fillStyle = "rgba(255,255,255," + a.toFixed(3) + ")"; c.fill(); if (rx > 4) { c.beginPath(); for (let k = 0; k < 7; k++) { const an = k / 7 * 6.283 + seed, rr = .25 + .25 * R(k + 20); c.lineTo(Math.cos(an) * rx * rr + rx * .15, Math.sin(an) * ry * rr); } c.closePath(); c.fillStyle = "rgba(200,236,250," + (a * .6).toFixed(3) + ")"; c.fill(); } c.restore(); }
class BoatWorld extends RoadWorld {
 /* sông uốn khúc, ghềnh dốc, biển mở có sóng lừng */
 leafy() { return { 2: 1, 4: .7, 6: .7, 8: 1.1 }; }
 lay() { return [{ a: 10, l: 22, b: 3, h: 0 }, { a: 15, l: 24, b: 4, h: 0 }, { a: 14, l: 19, b: 4, h: 1.4 }, { a: 18, l: 29, b: 4, h: .8 }, { a: 15, l: 25, b: 4, h: 2.1 }][this.stage]; }
 land(stage) { return stage > 2 ? [["#9be9ef", "#0b7fb4"], ["#a9dcf5", "#0a4a94"]][stage - 3] : super.land(stage); }
 backdrop(stage) {
  super.backdrop(stage);
 }
 road(width, stage, scroll) {
  const c = this.ctx, W = this.W, H = this.H, open = this.noSigns = stage > 2, half = width / 2 + 1.1, y0 = H * this.cam.hz;
  const bank = ["#d9c9a5", "#8fc96a", "#8fb39a"][stage], pal = [["#8fd8e6", "#2a9cc4", "#0f6f9f"], ["#a5e3d3", "#3aae9f", "#17786f"], ["#b9ecf2", "#35a9c9", "#126a95"], ["#9be9ef", "#22b5d3", "#0b7fb4"], ["#a9dcf5", "#2583cd", "#0a4a94"]][stage];
  const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, pal[0]); g.addColorStop(.25, pal[1]); g.addColorStop(1, pal[2]);
  if (open) this.ground(-320, 320, -60, 145, g, -.02);
  else { const pl = this.land(stage), lg = c.createLinearGradient(0, y0, 0, H); lg.addColorStop(0, pl[0]); lg.addColorStop(1, pl[1]); this.ground(-320, 320, -60, 145, lg, -.05); for (let j = 18; j >= -1; j--) { const z = j * 8 - scroll % 8; if (Math.floor((scroll + z + .01) / 8) % 2) this.ground(-150, 150, z, Math.min(145, z + 8), "#ffffff17", -.04); } this.ground(-half - 1.0, half + 1.0, -8.25, 145, bank, -.01); this.ground(-half - .16, half + .16, -8.25, 145, "#f2fdff", 0); this.ground(-half, half, -8.25, 145, g, .01); }
  const reach = open ? 26 : half, tm = scroll;
  /* mặt nước thật (1/2027): gợn sóng lăn tăn nhiều lớp, rãnh tối xen vệt sáng lấp lánh, trôi theo thời gian */
  { const Tm = performance.now() * .001; c.lineCap = "round";
  for (let j = 40; j >= -4; j--) { const row = Math.floor(tm / 2.2) + j, z = j * 2.2 - ((tm % 2.2) + 2.2) % 2.2; if (z < -7.5) continue; const n = open ? 0 : 3;
   for (let i = 0; i < n; i++) { const r = Math.abs(Math.sin(row * 12.9898 + i * 78.233) * 43758.5453) % 1, r2 = (r * 97.13) % 1, r3 = (r * 53.7) % 1, x = -reach + (i + r) * 2 * reach / n + Math.sin(Tm * (.5 + r3) + row) * .3, w = .6 + r2 * (stage === 4 ? 2.2 : 1.5); if (!open && (x < -reach || x + w > reach)) continue;
    const a = this.project([x, .02, z]), b = this.project([x + w, .02, z]); if (!a || !b || a[0] > W || b[0] < 0) continue; const sh = .5 + .5 * Math.sin(Tm * (1.2 + r2 * 2.2) + r * 40), th = Math.max(.8, (b[0] - a[0]) * .06);
    c.strokeStyle = "rgba(3,38,66," + (.1 + .13 * r3).toFixed(3) + ")"; c.lineWidth = th * 1.7; c.beginPath(); c.moveTo(a[0], a[1] + th * 1.3); c.lineTo(b[0], b[1] + th * 1.3); c.stroke();
    c.strokeStyle = "rgba(236,250,255," + (.07 + .33 * sh * sh).toFixed(3) + ")"; c.lineWidth = th; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } } }
  /* ghềnh đá: vạch bọt trắng; biển lớn: dải sóng lừng */
  if (stage === 2) for (let j = 16; j >= -1; j--) { const z = j * 9 - scroll % 9; if (z < -7) continue; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const p = this.project([s * (half - .35 - (i % 3) * .35), .05, z + i * 1.5]); if (!p) continue; c.fillStyle = "rgba(255,255,255," + (.75 - i % 3 * .2) + ")"; c.beginPath(); c.ellipse(p[0], p[1], p[2] * (.55 - i % 3 * .12), p[2] * .16, 0, 0, 7); c.fill(); } }
  if (stage === 4) for (let j = 9; j >= 0; j--) { const z = j * 16 - scroll % 16; if (z < -7) continue; this.ground(-40, 40, Math.max(-8.1, z), z + 3.2, "#ffffff1f", .02); this.ground(-40, 40, z + 3.2, z + 8, "#04306a2b", .02); }
  /* sóng biển LỚN (góp ý 13): từng con sóng cao, đỉnh uốn lượn, mặt sóng sáng xanh ngọc chuyển xanh sẫm xuống chân, sau lưng sóng tối, đỉnh phủ bọt trắng dày loang lổ */
  { const Tm = performance.now() * .001, gap = open ? 12 : 11, amp = open ? (stage === 4 ? 2.3 : 1.8) : .6, xs = open ? 38 : reach, st = open ? 1.1 : .8;
  for (let j = 15; j >= -1; j--) { const zb = j * gap - (scroll * 1.1) % gap; if (zb < -7) continue; const row = Math.floor((scroll * 1.1) / gap) + j, crest = [], foot = [], back = [];
   for (let x = -xs; x <= xs + .01; x += st) { const u = Math.sin(x * .21 + row * 1.3 + Tm * .6), v = Math.sin(x * .57 - Tm * 1.4 + row), h = amp * Math.max(.15, .62 + .3 * u + .12 * v), dz = 1.1 * Math.sin(x * .13 + row * 2.1 + Tm * .3), z = zb + dz;
    const p = this.project([x, h, z]), f = this.project([x, 0, z - 3.4]), k = this.project([x, 0, z + 2.2]); if (p && f && k) { crest.push([p[0], p[1], h, p[2]]); foot.push(f); back.push(k); } }
   if (crest.length < 2) continue;
   /* lưng sóng (phía xa) */
   c.beginPath(); back.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let k = crest.length - 1; k >= 0; k--) c.lineTo(crest[k][0], crest[k][1]); c.closePath(); c.fillStyle = "rgba(6,70,112,.32)"; c.fill();
   /* mặt sóng (phía gần) */
   c.beginPath(); crest.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let k = foot.length - 1; k >= 0; k--) c.lineTo(foot[k][0], foot[k][1]); c.closePath();
   let ty = 1e9, by = -1e9; crest.forEach(p => ty = Math.min(ty, p[1])); foot.forEach(p => by = Math.max(by, p[1])); const gr = c.createLinearGradient(0, ty, 0, by + 1); gr.addColorStop(0, "rgba(150,230,240,.92)"); gr.addColorStop(.25, "rgba(40,170,205,.85)"); gr.addColorStop(.7, "rgba(10,105,160,.78)"); gr.addColorStop(1, "rgba(5,70,120,.0)"); c.fillStyle = gr; c.fill();
   /* bọt trắng trên đỉnh */
   c.strokeStyle = "rgba(250,254,255,.9)"; c.lineWidth = Math.max(1.5, crest[0][3] * .09); c.lineJoin = "round"; c.beginPath(); crest.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
   for (let k = 0; k < crest.length; k++) { const p = crest[k]; if (p[0] < -60 || p[0] > W + 60) continue; const hi = p[2] / amp, rr = p[3] * (.25 + .45 * hi) * (.75 + .25 * Math.sin(k * 2.3 + row)); if (hi > .55) foamPatch(c, p[0], p[1] + rr * .25, rr * 1.9, rr * .6, row * 3.1 + k * 1.7 + Math.floor(Tm * 2), .85, 0); if (hi > .75) foamPatch(c, p[0] + rr * .4, p[1] + rr * .9, rr * 1.3, rr * .45, row * 5.7 + k, .55, 0); } } }
  this.lanes(width, scroll);
 }
 lanes(width, scroll) { const n = this.roadPlayers.length, c = this.ctx; for (let j = 18; j >= 0; j--) { const z = j * 8 - scroll % 8; if (z < -5) continue; const k = Math.floor(scroll / 8 + j) % 2; for (let i = 0; i <= n; i++) { const edge = i === 0 || i === n, x = -width / 2 + width * i / n, p = this.project([x, .1, z]); if (!p) continue; const r = Math.max(1.5, this.fz(z) * (edge ? .17 : .1)); c.fillStyle = "#ffffff80"; c.beginPath(); c.ellipse(p[0], p[1] + r * .7, r * 1.7, r * .5, 0, 0, 7); c.fill(); c.fillStyle = edge ? (k ? "#f0412f" : "#fff8e2") : "#ffd447"; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); c.fillStyle = "#ffffff9c"; c.beginPath(); c.arc(p[0] - r * .3, p[1] - r * .35, r * .28, 0, 7); c.fill(); } } }
 roadside(stage, width, scroll, objects) {
  /* 0 phố, 1 nhà ngói, 2 cây, 4 sen, 5 bè, 6 thông, 7 đá, 8 dừa, 9 cá heo, 13 sóng, 14 đảo đá, 15 hải đăng */
  const near = [[1, 4, 2, 1, 4], [4, 2, 4, 4, 2], [7, 6, 7, 6, 7], [8, 7, 8, 14, 7], [9, 13, 5, 9, 13]][stage], far = [[0, 1, 0, 2], [2, 1, 2, 2], [6, 7, 6, 6], [14, 14, 15, 14], [14, 9, 13]][stage];
  const size = { 0: 4.8, 1: 4.6, 2: 3.8, 4: 2.1, 5: 2.6, 6: 3.6, 7: 2.4, 8: 3.3, 9: 2.4, 13: 2.6, 14: stage === 3 ? 7 : 4.5, 15: 4.6 };
  const put = (list, step, count, off) => { for (let j = 0; j < count; j++) { const z = 140 - j * step - scroll % step; if (z < -4) continue; const ix = Math.round((scroll + z) / step); for (const s of [-1, 1]) { const k = (((ix * (s < 0 ? 1 : 3) + (s < 0 ? 0 : 2)) % list.length) + list.length) % list.length, t = list[k], w = size[t], water = t === 4 || t === 5 || t === 9 || t === 13, x = s * (width / 2 + (water && off < 2 ? .55 : 1.7) + off + w * .5); objects.push({ x, z, draw: () => this.sprite(this.propArt, t, x, z, w) }); } } };
  put(far, 13, 11, 3.6); put(near, 10, 14, 0);
 }
 drawObstacle(x, z, p, stage, variant, open) {
  if (z < -4 || z > 135) return; const t = [[10, 3, 12, 11], [5, 10, 4, 12], [7, 12, 7, 3], [10, 7, 12, 11], [13, 12, 13, 11]][stage][variant], one = this.roadPlayers.length === 1, w = (t === 11 ? 3.9 : t === 13 ? 3.1 : 2.7) * (one ? 1.05 : .82);
  this.sprite(this.propArt, t, x, z, w); if (open) return;
  const q = this.project([x, t === 11 ? w : w * .95, z]); if (!q) return; const c = this.ctx, r = Math.max(9, this.fz(z) * .24); c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.fillStyle = "#fff0a3"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#dba531"; c.stroke(); c.fillStyle = "#6e490f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 " + Math.round(r * 1.37) + "px \"Chu SGK\",\"Times New Roman\",serif"; c.fillText("?", q[0], q[1]);
 }
 drawCar(x, z, p, now) {
  const c = this.ctx, m = p.roadMotion, t = this.motionT(p, now), moving = !!m && t < 1, one = this.roadPlayers.length === 1, pass = moving && m.kind === "pass", stage = this.stage;
  const xx = x - Math.sin(pass ? t * Math.PI : 0) * (one ? 1.5 : .3), lean = this.reduced ? 0 : (pass ? Math.sin(t * Math.PI * 2) * .13 : 0) + Math.sin(now * .0033 + p.id * 2.1) * .05 + (moving ? Math.sin(now * .007 + p.id) * .03 : 0) + this.tilt(p, now, .27), w = one ? 2.9 : 2.5, f = this.fz(z), b = this.project([xx, 0, z]); if (!b) return;
  /* vệt nước rẽ sau đuôi thuyền */
  c.save(); { const Tm = now * .001, L = f * (moving ? 2.3 : 1.2);
  for (const sd of [-1, 1]) { c.beginPath(); for (let k = 0; k <= 12; k++) { const u = k / 12, x = b[0] + sd * f * w * (.33 + u * (moving ? .95 : .5)) + Math.sin(Tm * 5 + k) * f * .03, y = b[1] - f * .25 + u * L; k ? c.lineTo(x, y) : c.moveTo(x, y); } for (let k = 12; k >= 0; k--) { const u = k / 12, x = b[0] + sd * f * w * (.33 + u * (moving ? .95 : .5)) - sd * f * (.1 + u * .28), y = b[1] - f * .22 + u * L; c.lineTo(x, y); } c.closePath(); const wg = c.createLinearGradient(0, b[1] - f * .25, 0, b[1] + L); wg.addColorStop(0, "rgba(255,255,255," + (moving ? .85 : .45) + ")"); wg.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = wg; c.fill();
   for (let k = 0; k < 6; k++) { const u = (k + .5) / 6; foamPatch(c, b[0] + sd * f * w * (.33 + u * (moving ? .95 : .5)), b[1] - f * .25 + u * L, f * (.18 + u * .22), f * (.06 + u * .07), k * 3.7 + sd * 5 + Math.floor(Tm * 3), (1 - u) * (moving ? .8 : .4), sd * .3); } }
  for (let k = 0; k < 22; k++) { const u = k / 22, x = b[0] + Math.sin(Tm * 5 + k * 2.3) * f * w * .16 * (1 + u); foamPatch(c, x, b[1] - f * .2 + u * L * .9, f * w * (.12 + u * .18), f * (.04 + u * .05), k * 5.3 + Math.floor(Tm * 4), (1 - u) * (moving ? .5 : .22), 0); } }
  /* mũi thuyền rẽ nước: mảng bọt trắng dày cuộn hai bên thân (góp ý 10) */
  { const Tm = now * .001, pw = moving ? 1 : .45; for (const sd of [-1, 1]) for (let k = 0; k < 9; k++) { const u = k / 9, ch = .5 + .5 * Math.sin(Tm * 7 + k * 2.1 + sd), x = b[0] + sd * f * w * (.36 + u * .3), y = b[1] - f * (.55 - u * .5), rr = f * (.16 + .14 * ch) * pw * (1 - u * .35); foamPatch(c, x, y, rr * 1.4, rr * .55, k * 4.1 + sd * 9 + Math.floor(Tm * 5), (.8 - u * .4) * pw, sd * .35); } }
  const jump = pass && stage === 4 ? Math.sin(t * Math.PI) * .55 : 0, bob = this.reduced ? 0 : (Math.sin(now * .0042 + p.id * 1.7) * .09 + (moving ? Math.sin(now * .011 + p.id) * .04 : 0)) * f;
  c.translate(b[0], b[1]); c.rotate(lean); c.translate(-b[0], -b[1]); const ok = this.sprite(this.carArt, p.id, xx, z, w, jump - .12, bob); c.restore();
  if (!ok) return super.drawCar(x, z, p, now);
  if (moving) this.splash(b, w * .85, Math.max(.35, this.pace(p, now)) * (.75 + .35 * Math.abs(this.slide())) * (one ? 1 : .75) * (pass ? 1.3 : 1), this.slide(), "water", now);
  this.nameTag(x, z, p);
 }
}
class PlaneWorld extends RoadWorld {
 /* mây thật (góp ý 12): đám mây lớn vẽ bằng nhiều lớp hơi nước mép mềm chồng lên nhau, đáy phẳng tối hơn, đỉnh sáng; không dùng hình bong bóng tròn */
 cloudTex(k) { this._ct = this._ct || {}; if (this._ct[k] !== undefined) return this._ct[k]; const storm = k >= 100, cv = document.createElement("canvas"); cv.width = 640; cv.height = 340; const g = cv.getContext && cv.getContext("2d"); if (!g) return this._ct[k] = null; let sd = (k % 100) * 7919 + 17; const R = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  /* mây mềm (góp ý 14): dáng một đám mây tích lớn nhưng dựng từ nhiều lớp hơi nước mép mờ, làm nhoè nhẹ, đỉnh sáng, bụng hơi xám, đáy tan dần; không có mép cứng */
  const base = 262, pts = []; for (let i = 0; i < 46; i++) { const u = R() - .5, top = 1 - Math.abs(u) * 1.6; if (top <= .05) continue; const y = base - 20 - R() * 190 * top * (.55 + .45 * R()), r = 40 + R() * 55 * (.5 + top * .6); pts.push([320 + u * 560, y, r]); }
  const lay = (dx, dy, sc, col, a, soft) => pts.forEach(p => { const x = p[0] + dx * p[2], y = p[1] + dy * p[2], r = p[2] * sc, gr = g.createRadialGradient(x, y, r * soft, x, y, r); gr.addColorStop(0, "rgba(" + col + "," + a + ")"); gr.addColorStop(1, "rgba(" + col + ",0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  if ("filter" in g) g.filter = "blur(3px)";
  lay(.1, .16, 1.05, storm ? "98,106,126" : "178,194,216", .8, .45);
  lay(0, 0, 1, storm ? "192,198,210" : "238,244,251", .88, .5);
  lay(-.16, -.2, .78, storm ? "228,232,240" : "255,255,255", .9, .4);
  if ("filter" in g) g.filter = "none";
  g.globalCompositeOperation = "destination-out"; const fo = g.createLinearGradient(0, base - 50, 0, base + 40); fo.addColorStop(0, "rgba(0,0,0,0)"); fo.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = fo; g.fillRect(0, base - 50, 640, 340 - base + 50); g.globalCompositeOperation = "source-over"; return this._ct[k] = cv; }
 sprite(atlas, index, x, z, w, base = 0, bob = 0) {
  if (atlas !== this.propArt || (index !== 2 && index !== 3)) return super.sprite(atlas, index, x, z, w, base, bob);
  const tex = this.cloudTex((Math.abs(Math.round(x * 13)) % 6) + (index === 3 ? 100 : 0)); if (!tex) return super.sprite(atlas, index, x, z, w, base, bob);
  const p = this.project([x, base, z]); if (!p) return false; const f = p[2], ww = w * f * 2.3, hh = ww * .53; if (p[0] + ww * .5 < 0 || p[0] - ww * .5 > this.W || p[1] - hh > this.H) return true;
  const near = Math.max(0, Math.min(1, (this.lens() / f - 4.6) / 2.6)); if (!near) return true; const c = this.ctx, old = c.globalAlpha; c.globalAlpha = old * near; c.drawImage(tex, p[0] - ww / 2, p[1] - hh * .85 + bob, ww, hh); c.globalAlpha = old; return true; }
 /* Máy bay: bay trên cao, mặt đất trôi bên dưới, vòng vàng để bay xuyên qua, chặng cuối lộn một vòng khi trả lời đúng. */
 leafy() { return { 13: .8, 14: 1.1 }; }
 /* đường bay lượn rộng, cả chân trời nghiêng theo khi máy bay vào cua */
 lay() { return [{ a: 14, l: 25, b: 4, h: 0 }, { a: 18, l: 31, b: 4, h: 0 }, { a: 16, l: 22, b: 5, h: 0 }, { a: 20, l: 33, b: 4, h: 0 }, { a: 17, l: 24, b: 5, h: 0 }][this.stage]; }
 backdrop(stage) {
  this.sway = .16; this.noSigns = true; const c = this.ctx, W = this.W, H = this.H, im = this.scenes[stage], pal = [["#cfeefb", "#7cc3e8"], ["#dff3e4", "#8fcf9a"], ["#e9f6ff", "#a9cdea"], ["#a5ecf2", "#1a9fd0"], ["#ffd3a1", "#ec9079"]][stage];
  const g = c.createLinearGradient(0, H * .33, 0, H); g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]); c.fillStyle = g; c.fillRect(-W * .1, -H * .1, W * 1.2, H * 1.2);
  if (!im || !im.complete || !im.naturalWidth) return;
  const low = this.strip(im, .45), m = c.createLinearGradient(0, low - H * .05, 0, low + 1); m.addColorStop(0, pal[0] + "00"); m.addColorStop(1, pal[0]); c.fillStyle = m; c.fillRect(-W * .1, low - H * .05, W * 1.2, H * .05 + 2);
 }
 /* Mặt đất nằm rất sâu (G) nên nhà, cây chỉ còn nhỏ xíu; tầng mây trôi ở giữa máy bay và mặt đất. */
 road(width, stage, scroll) {
  const c = this.ctx, wide = this.W / 2 / this.lens() + .12, G = -46, T = 36, FAR = 420, I = wide > 1.2 ? 24 : 12, rnd = (a, b) => Math.abs(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453) % 1, low = [];
  const col = [["#93cb84", "#9bd08a", "#8cc67e", "#a3d491", "#96cc88"], ["#a9cf62", "#e9c94f", "#8fc25a", "#f0d566", "#d9bf4a"]][stage];
  if (stage < 2 || stage === 3) {
   const row0 = Math.floor(scroll / T), off = scroll - row0 * T, items = { 0: [12, 4, 13, 12, 13], 1: [13, 4, 13, 13], 3: [7, 14, 7] }[stage], size = { 12: 5.4, 4: 5.4, 13: 4.8, 7: 13, 14: 6 };
   for (let j = 11; j >= -9; j--) for (let i = -I; i <= I; i++) {
    const z = j * T - off, x = i * T, e = this.eye([x + T / 2, G, z + T / 2]), d = e[2]; if (d < 18 || d > FAR || Math.abs(e[0]) > d * wide + T * 1.5) continue;
    const row = row0 + j, r = rnd(row, i), fade = Math.min(1, (FAR - d) / 190), quad = (m, k, y) => this.shape([[x + m, y, z + m], [x + T - m, y, z + m], [x + T - m, y, z + T - m], [x + m, y, z + T - m]], k);
    c.globalAlpha = fade;
    if (stage === 0) { quad(-.05, "#cfd6d4", G); quad(1.3, col[Math.floor(r * 5)], G); }
    if (stage === 1) { quad(-.05, "#7fae4e", G); quad(.45, col[Math.floor(r * 5)], G); }
    if (stage === 3) for (let k = 0; k < 3; k++) { const q = rnd(row + k * 7, i + 3), a = this.project([x + q * T, G, z + rnd(i, row + k) * T]); if (!a) continue; c.strokeStyle = "#ffffff90"; c.lineWidth = Math.max(1, a[2] * .12); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + a[2] * (1.5 + q * 2.5), a[1]); c.stroke(); }
    c.globalAlpha = 1; if (d > 290) continue;
    const n = stage === 0 ? 3 : stage === 1 ? 2 : 1; for (let k = 0; k < n; k++) { const q = rnd(row * 3 + k, i * 5 + k * 11); if (stage === 3 && q > .45) continue; const t = items[Math.floor(q * 97) % items.length]; low.push([x + 3 + rnd(i + k, row) * (T - 6), G, z + 3 + rnd(row, i + k * 5) * (T - 6), t, size[t], Math.min(1, (290 - d) / 110)]); }
   }
  }
  if (stage === 4) for (let j = 20; j >= -1; j--) { const row = Math.floor(scroll / 5) + j, z = j * 5 - scroll % 5; if (z < -7) continue; for (let i = 0; i < 12; i++) { const r = rnd(row, i), p = this.project([-36 + (i + r) * 6, -9 + r * 5, z]); if (!p) continue; c.fillStyle = r > .6 ? "#fff3b8" : "#ffc2b0"; c.globalAlpha = .35 + r * .6; c.beginPath(); c.arc(p[0], p[1], Math.max(1, p[2] * .07 * (1 + r)), 0, 7); c.fill(); } c.globalAlpha = 1; }
  /* tầng mây dưới cánh: biển mây dày ở chặng núi và hoàng hôn, thưa ở chặng khác để còn nhìn thấy mặt đất */
  const thick = stage === 2 || stage === 4, S = thick ? 27 : 32, y0 = thick ? -13 : -16, n0 = Math.floor(scroll / S), o0 = scroll - n0 * S, M = Math.ceil(100 / S);
  for (let j = -Math.ceil(45 / S); j * S < 155; j++) for (let i = -M; i <= M; i++) { const r = rnd(n0 + j + 5, i + 31), x = (i + r) * S, z = j * S - o0 + r * 4, y = y0 - r * 3, e = this.eye([x, y, z]); if (e[2] < 17 || e[2] > 165 || Math.abs(e[0]) > e[2] * wide + 9) continue; if (r > (thick ? .78 : .6)) continue;
   low.push([x, y, z, 2, thick ? 11 + r * 6 : 9 + r * 7, Math.min(1, (e[2] - 17) / 9, (165 - e[2]) / 40) * (stage === 4 ? .8 : thick ? .96 : .86)]);
   if (!thick && stage !== 3 && e[2] < 120) { const p = this.project([x, G, z]); if (p) { c.fillStyle = "#1d4a3a1f"; c.beginPath(); c.ellipse(p[0], p[1], p[2] * 5, p[2] * 1.5, 0, 0, 7); c.fill(); } } }
  low.map(q => [this.eye([q[0], q[1], q[2]])[2], q]).sort((a, b) => b[0] - a[0]).forEach(([, q]) => { c.globalAlpha = Math.max(0, q[5]); this.sprite(this.propArt, q[3], q[0], q[2], q[4], q[1]); }); c.globalAlpha = 1;
  /* đường bay: hàng đèn nổi hai bên và giữa các làn */
  const n = this.roadPlayers.length; for (let j = 18; j >= 0; j--) { const z = j * 7 - scroll % 7; if (z < -4) continue; for (let i = 0; i <= n; i++) { const p = this.project([-width / 2 + width * i / n, .1, z]); if (!p) continue; const edge = i === 0 || i === n, r = Math.max(1.4, this.fz(z) * (edge ? .13 : .075)); c.fillStyle = edge ? "#ff8a3c55" : "#ffffff55"; c.beginPath(); c.arc(p[0], p[1], r * 2.1, 0, 7); c.fill(); c.fillStyle = edge ? "#ffb33c" : "#fffbe0"; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); } }
 }
 roadside(stage, width, scroll, objects) {
  /* 0, 1, 9 khinh khí cầu ba màu; 2 mây; 3 mây dông; 4 nhà ngói, 7 đảo đá, 12 cửa hàng, 13 cây, 14 dừa: chỉ vẽ ở mặt đất, trong road(); 5, 8 hải âu; 6 vòng vàng; 10 cọc bơm hơi; 11 cổng; 15 ngôi sao */
  const list = [[2, 0, 8, 2, 5], [0, 2, 5, 2, 9], [2, 8, 2, 1, 2], [8, 2, 1, 5, 2], [15, 0, 2, 1, 15]][stage], far = [[2, 1, 2], [1, 0, 9], [2, 0, 2], [2, 9, 1], [2, 9, 2]][stage];
  const size = { 0: 3.2, 1: 3.2, 2: 4, 5: 2.2, 8: 2.2, 9: 3.2, 10: 1.7, 15: 1.8 };
  const put = (arr, step, count, off) => { for (let j = 0; j < count; j++) { const z = 140 - j * step - scroll % step; if (z < -4) continue; const ix = Math.round((scroll + z) / step); for (const s of [-1, 1]) { const m = arr.length, k = (((ix * (s < 0 ? 1 : 2) + (s < 0 ? 0 : 1)) % m) + m) % m, t = arr[k], w = size[t], x = s * (width / 2 + 1.1 + off + w * .5), y = (((ix * 7 + (s < 0 ? 0 : 3)) % 5) + 5) % 5 * 1.5 - 3.4; objects.push({ x, z, draw: () => this.sprite(this.propArt, t, x, z, w, y) }); } } };
  put(far, 19, 8, 11); put(list, 17, 9, 4.2);
 }
 drawObstacle(x, z, p, stage, variant, open) {
  if (z < -4 || z > 135) return; const t = [[6, 1, 2, 0], [9, 0, 6, 8], [3, 6, 2, 8], [6, 8, 3, 9], [6, 15, 3, 11]][stage][variant], one = this.roadPlayers.length === 1, w = (t === 6 ? 3.6 : t === 11 ? 3.9 : 2.7) * (one ? 1.05 : .82), y = t === 6 || t === 11 ? .1 : .5;
  p.throughRing = t === 6 || t === 11; this.sprite(this.propArt, t, x, z, w, y); if (open) return;
  const q = this.project([x, y + w * 1.08, z]); if (!q) return; const c = this.ctx, r = Math.max(9, this.fz(z) * .24); c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.fillStyle = "#fff0a3"; c.fill(); c.lineWidth = 2; c.strokeStyle = "#dba531"; c.stroke(); c.fillStyle = "#6e490f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 " + Math.round(r * 1.37) + "px \"Chu SGK\",\"Times New Roman\",serif"; c.fillText("?", q[0], q[1]);
 }
 drawCar(x, z, p, now) {
  const c = this.ctx, m = p.roadMotion, t = this.motionT(p, now), moving = !!m && t < 1, one = this.roadPlayers.length === 1, pass = moving && m.kind === "pass", ring = p.throughRing;
  const arc = pass ? Math.sin(t * Math.PI) : 0, xx = ring ? x + (one ? arc * .48 : 0) : x - arc * (one ? 1.6 : .4), y = .62 + (ring ? arc * .25 : arc * .75), w = one ? 3.2 : 2.75, f = this.fz(z), b = this.project([xx, y, z]); if (!b) return;
  let lean = this.reduced ? 0 : (pass && !ring ? Math.sin(t * Math.PI * 2) * .3 : 0) + (moving ? Math.sin(now * .005 + p.id) * .03 : 0) + this.tilt(p, now, .5); if (pass && this.stage === 4 && !this.reduced) lean = Math.PI * 2 * t * t * (3 - 2 * t);
  const cy = b[1] - f * w * .28, L = f * w * .46;
  if (moving) for (const s of [-1, 1]) { const ax = b[0] + s * L * Math.cos(lean), ay = cy + s * L * Math.sin(lean), g = c.createLinearGradient(0, ay, 0, ay + f * 1.9); g.addColorStop(0, "rgba(255,255,255,.85)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(ax - f * .03, ay); c.lineTo(ax + f * .03, ay); c.lineTo(ax + s * f * .55 + f * .14, ay + f * 1.9); c.lineTo(ax + s * f * .55 - f * .14, ay + f * 1.9); c.fill(); }
  c.save(); c.translate(b[0], cy); c.rotate(lean); c.translate(-b[0], -cy); const ok = this.sprite(this.carArt, p.id, xx, z, w, y, moving && !this.reduced ? Math.sin(now * .008 + p.id * 1.6) * f * .05 : 0); c.restore();
  if (!ok) return super.drawCar(x, z, p, now); this.nameTag(x, z, p);
 }
}
const WORLD = { moto: MotoWorld, boat: BoatWorld, plane: PlaneWorld }[(window.THEME || {}).id] || RoadWorld;

/* ===== HAPPY RACING · ENGLISH =====
   Solo & Robot: máy làm đề Exam (exam.js) – làm tự do, khoá đáp án, đồng hồ tổng, gửi điểm về web.
   Các cách chơi chung: cả lớp nhìn MỘT câu, mỗi xe bấm A–D trên thẻ của mình, bấm GO! thì mở đáp án. */
const SCENES = (window.THEME || {}).scenes || [
  { place: 'City', icon: '🏙️', image: 'city', speed: 35 }, { place: 'Countryside', icon: '🌾', image: 'field', speed: 45 },
  { place: 'Mountains', icon: '⛰️', image: 'mountain', speed: 60 }, { place: 'Coast', icon: '🌊', image: 'coast', speed: 75 }, { place: 'Highway', icon: '🏁', image: 'highway', speed: 90 }];
const bank = { stages: SCENES.map(s => Object.assign({ obstacles: ['', '', '', ''] }, s)) };
const media = p => (window.EMBED_MEDIA || {})[p] || p;
document.querySelectorAll('img[data-src]').forEach(e => { e.src = media(e.dataset.src); });
const MODES = {
  solo: ['🏎️', 'Một mình', 'Con tự đua', 'Con làm cả đề, câu nào trước cũng được. Lần làm đầu cả đường đua sẽ được ghi điểm.'],
  robot: ['🤖', 'Đua với rô-bốt', 'Thi với máy', 'Con và rô-bốt cùng làm một đề. Con trả lời câu nào thì rô-bốt đi câu đó. Lượt này để luyện, không ghi điểm.'],
  duel: ['⚔️', 'Hai người đấu', '2 ' + XE, 'Hai người cùng làm một câu. Bàn phím: người 1 bấm A S D F, người 2 bấm J K L ;'],
  race: ['🏁', 'Đua tự do', '2–4 người', 'Mọi người cùng trả lời một câu. Đúng thì ' + XE + ' của mình vượt chướng ngại vật.'],
  team: ['🚩', 'Đua đồng đội', '2–4 đội', 'Cả đội bàn nhau rồi chốt một đáp án trên thẻ của đội.'],
  relay: ['🔄', 'Tiếp sức', '2–4 đội, đổi người lái', 'Chỉ người lái được trả lời. Đổi người sau mỗi chặng hoặc mỗi câu.'],
  coop: ['🤝', 'Cùng nhau', 'Chung một điểm', 'Lần lượt từng ' + XE + ' trả lời. Mọi câu đúng cộng vào điểm chung.']
};
const TEAM = ['Đỏ Tia Chớp', 'Xanh Đại Dương', 'Vàng Mặt Trời', 'Xanh Lá Tốc Hành'];
const cfg = { mode: 'solo', names: [...TEAM], members: ['', '', '', ''] };
const LS = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
const sig = (() => { let h = 7; for (const c of JSON.stringify(QUESTIONS)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; })();
const KEY_PARTY = 'tv3:dua:' + ((window.THEME || {}).id || 'car') + ':' + sig, KEY_CLASS = 'tv3:duaLop';
const isSolo = () => cfg.mode === 'solo' || cfg.mode === 'robot' || cfg.mode === 'rival';
const ghostOn = () => cfg.mode === 'rival' && !!cfg.rival && !repair;
const hasTeams = () => cfg.mode === 'team' || cfg.mode === 'relay';
const numOf = q => QUESTIONS.indexOf(q) + 1;
const stageOf = q => Math.max(0, Math.min(4, LEVELS.findIndex(l => l.id === q.level)));
const world = new WORLD($('raceCanvas'));
let phase = 'home', repair = false, reviewing = false, players = [], P = null, robot = null, hints = {}, lastStage = -1, lastPassage = null;

/* ---------- âm thanh ---------- */
const Snd = { on: true, a: {}, play(n, v = .4) { if (!this.on || !has(n)) return; const a = this.a[n] || (this.a[n] = new Audio(media('assets/' + n + '.mp3'))); a.currentTime = 0; a.volume = v; a.play().catch(() => { }); },
  music(go, late) { clearTimeout(this.w); if (late && go && this.on && has('start')) { this.play('start'); this.w = setTimeout(() => this.music(phase === 'play'), 3300); return; } const m = this.m || (this.m = new Audio(media('assets/music.mp3'))); m.loop = true; m.volume = .12; if (go && this.on) m.play().catch(() => { }); else m.pause(); if (!go || !this.on) { this.engine(0); if (this.a.start) this.a.start.pause(); } },
  engine(ms) { if (!has('engine')) return; const e = this.e || (this.e = new Audio(media('assets/engine.mp3'))); clearInterval(this.f); if (!ms || !this.on) { e.pause(); return; } e.loop = true; e.volume = .13; e.play().catch(() => { }); const end = Date.now() + ms; this.f = setInterval(() => { const left = end - Date.now(); if (left <= 0) { e.pause(); clearInterval(this.f); } else if (left < 400) e.volume = Math.max(0, .13 * left / 400); }, 60); } };
const has = n => !!(window.EMBED_MEDIA || {})['assets/' + n + '.mp3'];
$('audioBtn').onclick = () => { Snd.on = !Snd.on; $('audioBtn').textContent = Snd.on ? '🔊' : '🔇'; Snd.music(Snd.on && phase === 'play' && !quiet()); };
$('bigBtn').onclick = () => { const b = document.documentElement.classList.toggle('big'); $('bigBtn').textContent = b ? 'A−' : 'A+'; };
$('fullBtn').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => { }); };
const quiet = () => cfg.mode === 'solo' && mock();
const mock = () => isSolo() && $('selHow').value === 'mock' && !repair;

/* ---------- trang đầu ---------- */
function show(id) { if (id !== 'play') world.halt(); ['home', 'play', 'finish'].forEach(n => $(n).hidden = n !== id); $('homeBtn').hidden = id === 'home'; $('hud').hidden = id !== 'play'; document.body.classList.toggle('playing', id === 'play'); phase = id; if (id !== 'play') Snd.music(false); scrollTo(0, 0); }
function carCount() { return cfg.mode === 'solo' ? 1 : cfg.mode === 'robot' || cfg.mode === 'duel' || cfg.mode === 'rival' ? 2 : +$('selCount').value; }
function initHome() {
  $('gSub').textContent = META.subtitle || ''; $('wTitle').textContent = META.title; $('wN').textContent = QUESTIONS.length;
  $('wLead').textContent = META.lead;
  $('selScope').innerHTML = '<option value="all">Cả đường đua · ' + QUESTIONS.length + ' câu</option>' + LEVELS.map((l, i) => '<option value="' + l.id + '">Chặng ' + (i + 1) + ' · ' + escapeHtml(l.name) + ' · ' + questionsOfLevel(l.id).length + ' câu</option>').join('');
  $('modes').innerHTML = Object.entries(MODES).map(([k, m]) => '<button type="button" class="mode" data-m="' + k + '"><i>' + m[0] + '</i><span><b>' + m[1] + '</b><small>' + m[2] + '</small></span></button>').join('');
  document.querySelectorAll('.mode').forEach(b => b.onclick = () => { cfg.mode = b.dataset.m; drawSetup(); });
  $('route').innerHTML = LEVELS.map((l, i) => '<div class="rc"><img alt="" src="' + ((window.EMBED_MEDIA || {})['assets/card-' + SCENES[i].image + '.webp'] || media('assets/' + SCENES[i].image + '.webp')) + '"><span>CHẶNG ' + (i + 1) + '</span><div><b>' + escapeHtml(l.name) + '</b><small>' + escapeHtml(l.desc || '') + ' · ' + SCENES[i].speed + ' km/h</small></div></div>').join('');
  $('classList').value = LS.get(KEY_CLASS, ''); { const c = DUA.doc('de:' + DUA.d.id); $('diemCu').hidden = c == null; if (c != null) $('diemCu').textContent = (c >= 9 ? '🏆' : '⭐') + ' Điểm lần làm đầu: ' + String(c).replace('.', ',') + '/10'; } drawSetup();
}
function drawSetup() {
  const m = cfg.mode; document.querySelectorAll('.mode').forEach(b => { const on = b.dataset.m === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('modeDesc').textContent = MODES[m][3]; $('lHow').hidden = !isSolo(); $('lCount').hidden = isSolo() || m === 'duel'; $('lRelay').hidden = m !== 'relay'; $('lRobot').hidden = m !== 'robot'; $('classBox').hidden = isSolo();
  $('names').innerHTML = isSolo() ? '' : Array.from({ length: carCount() }, (_, i) => '<div class="nm" style="--c:' + CAR_COLORS[i] + '"><i>' + (i + 1) + '</i><input data-n="' + i + '" maxlength="40" aria-label="Tên đội ' + (i + 1) + '" value="' + escapeHtml(cfg.names[i]).replace(/"/g, '&quot;') + '">' + (hasTeams() ? '<input class="mem" data-t="' + i + '" placeholder="Tên các bạn, cách nhau bằng dấu phẩy" aria-label="Các bạn đội ' + (i + 1) + '" value="' + escapeHtml(cfg.members[i]).replace(/"/g, '&quot;') + '">' : '') + '</div>').join('');
  $('names').querySelectorAll('[data-n]').forEach(e => e.oninput = () => cfg.names[+e.dataset.n] = e.value); $('names').querySelectorAll('[data-t]').forEach(e => e.oninput = () => cfg.members[+e.dataset.t] = e.value);
  $('rules').innerHTML = isSolo()
    ? (mock() ? '📝 <b>Thi thử:</b> bấm số câu để chọn câu, câu khó để sau. Con được sửa đáp án cho tới khi nộp bài. Nộp xong mới biết đúng sai.' : '📝 <b>Luyện tập:</b> bấm số câu để chọn câu, câu khó để sau. Mỗi câu chỉ được chốt một lần, chốt xong hiện lời giải. Câu nào xem gợi ý thì không được tính điểm.') + ' ⏱ Thời gian: ' + minutes() + ' phút.'
    : '📺 Cả nhà cùng nhìn một câu. Mỗi đội bấm A–D trên thẻ của mình để chốt, đổi được cho tới khi bấm <b>MỞ ĐÁP ÁN</b>. Đúng thì vượt chướng ngại vật, sai thì dừng. Câu phải gõ, nối, viết: các đội làm ra giấy, mở đáp án rồi tự chấm Đúng hoặc Sai.';
  const sv = LS.get(KEY_PARTY, null); $('btnResume').hidden = !sv;
}
function minutes() { const s = $('selScope').value, n = s === 'all' ? QUESTIONS.length : questionsOfLevel(+s).length; return Math.max(1, Math.round((META.totalMinutes || 45) * n / QUESTIONS.length)); }
['selHow', 'selScope', 'selCount'].forEach(i => $(i).onchange = drawSetup);
$('goSetup').onclick = () => $('setup').scrollIntoView({ behavior: 'smooth' });
$('btnSplit').onclick = () => { const l = shuffle($('classList').value.split(/\n/).map(s => s.trim()).filter(Boolean)); LS.set(KEY_CLASS, $('classList').value); if (!l.length) return Exam.toast('Gõ tên các bạn trước nhé.'); const n = carCount();
  if (hasTeams()) { cfg.members = ['', '', '', '']; for (let i = 0; i < n; i++) cfg.members[i] = l.filter((_, k) => k % n === i).join(', '); } else for (let i = 0; i < n; i++) cfg.names[i] = l[i] || TEAM[i]; drawSetup(); };
const scoped = () => { const s = $('selScope').value; return LEVELS.flatMap(l => questionsOfLevel(l.id)).filter(q => s === 'all' || q.level === +s); };

/* ---------- xe trên đường ---------- */
function setCars(names) { players = names.map((n, i) => ({ id: i, name: n, points: 0, queue: [{ stage: 0 }], pos: 0, note: '' })); world.reset(players); }
const obs = (q) => ({ v: numOf(q) % 4 === 0 && numOf(q) === QUESTIONS.length ? 3 : numOf(q) % 4, item: { stage: stageOf(q), shot: numOf(q) } });
let holdT = 0;
/* tiếng gió vù khi xe chạy ngang màn hình, tiếng nước tóe ở trò thuyền: nhỏ, kêu một lần cho cả nhóm xe */
let gustT = 0;
function gust(kind, q, ms) { const now = Date.now(); if (now < gustT || world.reduced) return; gustT = now + 300; const k = numOf(q) % 4, cross = kind === 'approach' ? k === 3 : k === 0, at = kind === 'approach' ? 0 : ms * .22; if (cross) setTimeout(() => phase === 'play' && Snd.play('whoosh', .3), at); if (kind === 'pass') setTimeout(() => phase === 'play' && Snd.play('splash', .22), ms * .3); }
function drive(p, kind, q, ms) { const o = obs(q); if (phase === 'play' && !quiet()) { Snd.engine(ms); gust(kind, q, ms); } world.begin(p, kind, world.reduced ? 80 : ms, o.item, o.v); }
function approach(q) { clearTimeout(holdT); players.forEach(p => { p.note = ''; drive(p, 'approach', q, 1700); }); holdT = setTimeout(() => { if (phase === 'play') players.forEach(p => { const o = obs(q); world.hold(p, o.item, o.v); }); }, world.reduced ? 90 : 1720);
  const s = stageOf(q); if (s !== lastStage) { if (lastStage >= 0) Snd.play('level'); lastStage = s; } }
function result(p, ok, q) { if (ok) drive(p, 'pass', q, 1700); else { p.note = 'DỪNG SỬA ' + XE.toUpperCase(); world.request(); } }

/* ---------- câu hỏi (dùng chung) ---------- */
function markEvidence(q, el) { if (!q.evidence) return; [].concat(q.evidence).forEach(e => { const re = new RegExp([...escapeHtml(e)].map(c => c === '\n' ? '' : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(?:<[^>]*>)*')); el.innerHTML = el.innerHTML.replace(re, m => '<mark class="evd">' + m + '</mark>'); });
  const f = el.querySelector('.evd'); if (f) el.scrollTop += f.getBoundingClientRect().top - el.getBoundingClientRect().top - el.clientHeight / 3; }
function paint(q, opts, st) { // st: {revealed, pick, elim, locked, click(oi)}
  $('fbk').hidden = true; /* lời giải câu trước còn đó thì máy tính nhầm chỗ, thu chữ câu này quá nhỏ */ const read = !!q.passage; $('arena').classList.toggle('read', read); $('arena').classList.toggle('peek', read); $('arena').classList.toggle('party', !!P); $('passage').hidden = !read;
  if (read) { const keep = lastPassage === q.passage ? $('pt').scrollTop : 0; $('pt').innerHTML = mutedBlanks(passageHtml(q, 'pmk')); $('pt').scrollTop = keep;
    const m = $('pt').querySelector('.pmk,.tgt-word'); if (st.revealed) markEvidence(q, $('pt')); else if (m) { const r = m.getBoundingClientRect(), b = $('pt').getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) $('pt').scrollTop += r.top - b.top - b.height / 3; } }
  lastPassage = q.passage || null;
  const lab = 'Câu ' + numOf(q), sN = stageOf(q) + 1; $('qTag').innerHTML = (new RegExp(lab + '(?!\\d)').test(q.question + ' ' + (q.tag || '')) ? '' : '<span class="qn">' + lab + '</span>') + '<span class="stg s' + sN + '">CHẶNG ' + sN + '</span><span class="tp">' + escapeHtml(q.tag || levelInfo(q.level).name) + '</span>'; $('qi').textContent = q.instruction || ''; $('qi').hidden = !q.instruction || !!(P && st.revealed);
  $('notice').hidden = !q.notice; $('notice').innerHTML = q.notice || ''; $('qt').innerHTML = stemMark(q);
  if (q.loai) { CAU.ve($('opts'), q, Object.assign({ giay: !!P }, st)); $('qscroll').scrollTop = 0; fit(); return; }
  const plain = o => o.text.replace(/<[^>]+>/g, ''); $('opts').className = 'opts' + (opts.every(o => plain(o).length <= 24) ? ' two' : '');
  $('opts').innerHTML = opts.map((o, i) => '<button type="button" class="op' + (st.revealed ? (o.correct ? ' ok' : st.pick === i ? ' no' : '') : (st.pick === i ? ' pick' : '')) + ((st.elim || []).includes(i) ? ' gone' : '') + '" ' + (st.locked ? 'disabled' : '') + '><b>' + LETTERS[i] + '</b><span>' + o.text + '</span></button>').join('');
  [...$('opts').children].forEach((b, i) => b.onclick = () => st.click && st.click(i)); $('qscroll').scrollTop = 0; fit();
}
/* câu dài: thu chữ vừa khung (không nhỏ hơn 72%), cần thì xếp đáp án 2 cột, để thấy đủ A–D mà không phải cuộn */
function mutedBlanks(h) { return String(h || '').replace(/(<mark class="pmk">)?(\(\d+\)\s*_+)/g, (m, marked, blank) => marked ? m : '<span class="other-blank-muted">' + blank + '</span>'); }
function stemMark(q) { let h = String(q.question || ''); if (q.highlight && /^\(\d+\)$/.test(q.highlight)) h = h.split(q.highlight).join('<mark class="pmk">' + q.highlight + '</mark>'); return h.replace(/\[\s*_{2,}\s*\]/g, m => '<mark class="pmk">' + m + '</mark>'); }
function fit() { const s = $('qscroll'), z = $('quiz'); let k = 1; z.style.setProperty('--k', 1); if (innerWidth < 1000) return; while (s.scrollHeight > s.clientHeight + 1 && k > (document.querySelector('.arena.read.peek') ? .71 : .6)) { k -= .04; if (k < .86) $('opts').classList.add('two'); z.style.setProperty('--k', k); } }
addEventListener('resize', () => { if (phase === 'play') fit(); });
function feedback(cls, html) { const f = $('fbk'); f.hidden = !cls; if (!cls) return; f.className = 'fbk ' + cls; f.innerHTML = html; fit(); setTimeout(() => { const s = $('qscroll'); if (s.scrollHeight > s.clientHeight) s.scrollTop = s.scrollHeight; }, 30); }
function navBuild(order, go) { $('nav').innerHTML = LEVELS.map((l, i) => { const ids = order.map((q, k) => k).filter(k => order[k].level === l.id); return ids.length ? '<div class="seg" data-l="' + l.id + '" style="--n:' + ids.length + '"><h4 class="sg s' + (i + 1) + '"><i>' + (i + 1) + '</i>' + SCENES[i].icon + ' ' + escapeHtml(l.name) + '</h4><div class="dots">' + ids.map(k => '<button type="button" class="nv" data-i="' + k + '" aria-label="Câu ' + numOf(order[k]) + '">' + numOf(order[k]) + '</button>').join('') + '</div></div>' : ''; }).join(''); $('nav').querySelectorAll('.nv').forEach(b => b.onclick = () => go(+b.dataset.i)); }
function navRefresh(order, cur, state) { $('nav').querySelectorAll('.nv').forEach(b => { const i = +b.dataset.i; b.className = 'nv ' + (state(i) || '') + (i === cur ? ' cur' : ''); }); $('nav').querySelectorAll('.seg').forEach(s => s.classList.toggle('on', +s.dataset.l === order[cur].level)); const c = $('nav').querySelector('.cur'); if (c && innerWidth < 1000) $('nav').scrollLeft += c.getBoundingClientRect().left - innerWidth / 2; }

/* ---------- CÁ NHÂN / RÔ-BỐT ---------- */
Report.send = () => { const a = $('ask-box'); if (a) a.remove(); };
const draftOn = Draft.on;
function startSolo(order) {
  P = null; reviewing = false; hints = {}; lastStage = -1; lastPassage = null;
  Exam.setup({ render: renderSolo, tick: (t, low) => { $('hClock').textContent = '⏱ ' + fmtTime(Math.max(0, t)); $('hClock').classList.toggle('low', low); }, timeUp: () => Exam.toast('⏰ Hết giờ rồi, máy đã thu bài.'), answered: answeredSolo, allDone: () => { if (!mock()) Exam.toast('🏁 Con làm hết rồi. Bấm Nộp bài nhé!'); }, finish: finishSolo });
  Exam.order = order; Exam.N = order.length; Exam.TOTAL = Math.round((META.totalMinutes || 45) * 60 * order.length / QUESTIONS.length); Draft.on = draftOn && !repair && order.length === QUESTIONS.length && cfg.mode === 'solo';
  robot = ghostOn() ? order.map(q => { const g = cfg.rival.ghost.qs[numOf(q) - 1]; return !!(g && g.ok === 1); }) : cfg.mode === 'robot' && !repair ? order.map(() => Math.random() < +$('selRobot').value) : null;
  show('play'); $('cars').hidden = true; setCars([$('stName').value || 'Con'].concat(robot ? [ghostOn() ? '👻 ' + cfg.rival.name : 'Rô-bốt'] : [])); if (robot) players[1].robot = true;
  navBuild(order, i => { Exam.go(i); }); $('hMode').textContent = repair ? '🔧 Vòng sửa ' + XE : (cfg.mode === 'solo' ? THEME.icon : MODES[cfg.mode][0]) + ' ' + (mock() ? 'Thi thử' : MODES[cfg.mode][1]); $('hScoreBox').hidden = mock(); Snd.music(!quiet(), true);
  prevCur = -1; Exam.start(); 
}
let prevCur = -1;
function renderSolo(i, q, opts, a) {
  const S = Exam.S, m = mock() && !reviewing, rev = reviewing || (!!a && !m);
  if (prevCur !== i && !reviewing) approach(q); prevCur = i;
  paint(q, opts, { revealed: rev, pick: a ? a.pick : -1, elim: S.elim[i], locked: rev, click: pickSolo, val: S.tmp[i] != null && !rev ? S.tmp[i] : a ? a.val : undefined, nhap: v => { S.tmp[i] = v; }, chot: chotSolo });
  if (rev) feedback(a && a.ok ? 'ok' : 'no', '<b>' + (a ? a.cho ? '📝 Con viết xong rồi! Bố mẹ chấm câu này ở cuối đề.' : a.ok ? '✅ Đúng rồi!' + (hints[i] ? ' Câu này đã xem gợi ý nên không tính điểm.' : '') : a.frac > 0 ? '🟡 Đúng một phần.' : '❌ Chưa đúng.' : '⬜ Chưa làm.') + '</b>' + keyLine(q, opts)); else feedback(hints[i] ? 'in' : '', '💡 ' + hintText(q));
  navRefresh(Exam.order, i, k => { const x = S.ans[k]; return x ? (m || x.cho ? 'done' : x.ok ? 'ok' : 'bad') : reviewing ? 'bad' : S.skipped.has(k) ? 'skip' : ''; });
  $('hDone').textContent = Exam.answeredCount() + '/' + Exam.N; $('hScore').textContent = S.right + (robot ? ' · 🤖 ' + robotNow() : ''); $('turn').hidden = true;
  $('btnHint').hidden = m || rev || q.loai || q.options.length < 3 || mock(); $('btnHint').disabled = !!hints[i];
  $('btnPrev').disabled = i === 0; const last = Exam.nextOpen() < 0;
  $('btnNext').textContent = reviewing ? (i === Exam.N - 1 ? 'Kết quả 🏁' : 'Câu tiếp ▶') : last ? 'Nộp bài 🏁' : a ? 'Câu tiếp ▶' : 'Để sau ↷'; $('btnSubmit').textContent = reviewing ? 'Kết quả' : 'Nộp bài 🏁';
}
const hintText = q => q.hint || 'Máy đã gạch bớt đáp án sai.';
const robotNow = () => robot ? robot.filter((r, k) => r && Exam.S.ans[k]).length : 0;
function pickSolo(oi) { const S = Exam.S, i = S.cur; if (reviewing) return; const old = S.ans[i];
  if (old) { if (!mock()) return; if (old.pick === oi) return; if (old.ok) S.right--; S.score -= old.pts; S.combo = 0; delete S.ans[i]; }
  Exam.pick(oi); if (hints[i] && S.ans[i].ok) { S.right--; S.ans[i].hint = true; Exam.render(); } }
function answeredSolo(i, a, q) { if (mock()) { drive(players[0], 'pass', q, 1700); if (robot && !ghostOn()) result(players[1], robot[i], q); return; } result(players[0], a.ok || a.cho, q); if (robot && !ghostOn()) result(players[1], robot[i], q); Snd.play(a.ok || a.cho ? 'correct' : 'retry'); }
$('btnHint').onclick = () => { const i = Exam.S.cur, q = Exam.q(); if (P || Exam.S.ans[i] || hints[i]) return; hints[i] = true; if (!q.hint) { const o = Exam.opts(); Exam.S.elim[i] = shuffle(o.map((_, k) => k).filter(k => !o[k].correct)).slice(0, Math.max(0, o.length - 2)); } Exam.render(); };
let lastRes = null;
function nums(a) { $('fNums').innerHTML = a.map(x => '<div><b>' + x[0] + '</b>' + x[1] + '</div>').join(''); }
function stages(order, val, per) { $('fStage').innerHTML = LEVELS.map((l, i) => { const ids = order.map((q, k) => k).filter(k => order[k].level === l.id); if (!ids.length) return ''; const s = ids.reduce((t, k) => t + val(k), 0), n = ids.length * per; return '<div class="st"><b>' + SCENES[i].icon + ' ' + escapeHtml(l.name) + '</b><div class="bar"><i style="width:' + s / n * 100 + '%"></i></div><span>' + s + '/' + n + '</span></div>'; }).join(''); }
let wrongNow = [];
function endButtons() { $('btnRepair').hidden = !wrongNow.length; $('btnReview').hidden = false; }
$('btnRepair').onclick = () => { repair = true; if (!isSolo()) cfg.mode = 'solo'; startSolo(wrongNow.slice()); };
$('btnReview').onclick = () => { reviewing = true; show('play'); $('homeBtn').hidden = false; if (P) { P.cur = 0; renderParty(); } else { prevCur = -1; world.reset(players); Exam.go(0); Exam.S.cur = 0; Exam.render(); } };

/* ---------- CHƠI CHUNG: đấu, nhiều người, đồng đội, tiếp sức, hợp tác ---------- */
function startParty(saved) {
  repair = reviewing = false; lastStage = -1; lastPassage = null; robot = null;
  if (saved) { Object.assign(cfg, saved.cfg); $('selCount').value = saved.n > 1 ? saved.n : 4; $('selRelay').value = saved.relay; }
  const n = saved ? saved.n : carCount(), order = saved ? saved.ids.map(i => QUESTIONS[i]) : scoped();
  P = { n, order, cur: saved ? saved.cur : 0, picks: saved ? saved.picks : {}, open: saved ? saved.open : {}, used: saved ? saved.used : 0, t0: Date.now(), relay: $('selRelay').value };
  show('play'); setCars(Array.from({ length: n }, (_, i) => (cfg.names[i] || '').trim() || TEAM[i])); players.forEach(p => { p.points = Object.keys(P.open).filter(k => good(+k, p.id)).length; p.roadPosition = p.points * 15; });
  navBuild(order, goParty); $('hMode').textContent = MODES[cfg.mode][0] + ' ' + MODES[cfg.mode][1]; $('hScoreBox').hidden = cfg.mode !== 'coop'; $('cars').hidden = false; $('cars').style.setProperty('--players', n);
  clearInterval(P.tk); P.tk = clock = setInterval(() => { if (P && phase === 'play' && !reviewing) $('hClock').textContent = '⏱ ' + fmtTime(spent()); }, 1000); $('hClock').classList.remove('low'); $('hClock').textContent = '⏱ ' + fmtTime(spent());
  Snd.music(true, true); approach(order[P.cur]); renderParty();
}
let clock = 0; const spent = () => P.used + Math.floor((Date.now() - P.t0) / 1000);
const popts = q => q.loai ? [] : q.options.map((t, i) => ({ text: t, correct: i === q.correct }));
const good = (i, pi) => (P.picks[i] || [])[pi] === (P.order[i].loai ? 1 : P.order[i].correct);
const coopTurn = i => i % P.n;
const mustPlay = i => cfg.mode === 'coop' ? [coopTurn(i)] : players.map(p => p.id);
function driverOf(pi, i) { const l = (cfg.members[pi] || '').split(',').map(s => s.trim()).filter(Boolean), q = P.order[i], k = P.relay === 'q' ? i : [...new Set(P.order.map(x => x.level))].indexOf(q.level); return l.length ? l[k % l.length] : 'Bạn số ' + (k % 4 + 1); }
function saveParty() { LS.set(KEY_PARTY, { cfg: { mode: cfg.mode, names: cfg.names, members: cfg.members }, n: P.n, ids: P.order.map(q => QUESTIONS.indexOf(q)), cur: P.cur, picks: P.picks, open: P.open, used: spent(), relay: P.relay }); }
function goParty(i) { if (i < 0 || i >= P.order.length) return; P.cur = i; if (!reviewing && !P.open[i]) approach(P.order[i]); renderParty(); }
function renderParty() {
  const i = P.cur, q = P.order[i], open = !!P.open[i] || reviewing, picks = P.picks[i] || [], o = popts(q), need = mustPlay(i), ready = need.every(k => picks[k] != null);
  paint(q, o, { revealed: open, pick: -1, locked: true }); feedback(open ? 'ok' : '', keyLine(q, o).slice(4));
  $('turn').hidden = cfg.mode !== 'coop' || open; if (cfg.mode === 'coop') $('turn').textContent = '🎯 Lượt của ' + players[coopTurn(i)].name;
  navRefresh(P.order, i, k => P.open[k] ? 'done' : (P.picks[k] || []).some(x => x != null) ? 'skip' : ''); const done = Object.keys(P.open).length;
  $('hDone').textContent = done + '/' + P.order.length; $('hScore').textContent = players.reduce((s, p) => s + p.points, 0);
  $('cars').innerHTML = players.map(p => { const act = need.includes(p.id), lock = picks[p.id] != null, ok = good(i, p.id);
    return '<div class="car' + (lock && !open ? ' locked' : '') + (act ? '' : ' off') + '" style="--c:' + CAR_COLORS[p.id] + '"><header><i>' + (p.id + 1) + '</i><b>' + escapeHtml(p.name) + '</b><em>★ ' + p.points + '</em></header><div class="who">' + (cfg.mode === 'relay' ? '🏎️ ' + escapeHtml(driverOf(p.id, i)) : cfg.mode === 'team' ? escapeHtml(cfg.members[p.id] || 'Bàn nhau rồi chọn') : !act ? 'Cổ vũ bạn' : P.n === 2 && cfg.mode === 'duel' ? q.loai ? '' : 'Phím: ' + (p.id ? 'J K L ;' : 'A S D F') : '') + (lock && !open ? ' · 🔒 Đã chốt' : '') + '</div>' +
      theDoi(p, i, q, o, act, open) + '<div class="bar"><i style="width:' + p.points / P.order.length * (cfg.mode === 'coop' ? P.n : 1) * 100 + '%"></i></div></div>'; }).join('');
  $('cars').querySelectorAll('[data-o]').forEach(b => b.onclick = () => tap(+b.dataset.p, +b.dataset.o)); $('cars').querySelectorAll('[data-c]').forEach(b => b.onclick = () => chamTay(+b.dataset.p, +b.dataset.c));
  $('btnHint').hidden = true; $('btnPrev').disabled = i === 0; $('btnSubmit').textContent = reviewing ? 'Kết quả' : 'Kết thúc 🏁';
  $('btnNext').textContent = reviewing ? (i === P.order.length - 1 ? 'Kết quả 🏁' : 'Câu tiếp ▶') : open ? (nextOpen() < 0 ? 'Kết thúc 🏁' : 'Câu tiếp ▶') : ready ? 'MỞ ĐÁP ÁN 🚦' : picks.some(x => x != null) ? 'MỞ LUÔN (còn đội chưa chốt)' : 'Để sau ↷';
}
function tap(pi, oi) { const i = P.cur; if (reviewing || P.open[i] || !mustPlay(i).includes(pi)) return; if (P.order[i].loai) oi = 9; else if (oi >= P.order[i].options.length) return; (P.picks[i] = P.picks[i] || Array(P.n).fill(null))[pi] = oi; Sound.muted = !Snd.on; Sound.click(); saveParty(); renderParty(); }
function reveal() { const i = P.cur, q = P.order[i]; P.open[i] = 1; if (q.loai) { Snd.play('level'); saveParty(); renderParty(); return; } let any = false; mustPlay(i).forEach(k => { const ok = good(i, k); if (ok) { players[k].points++; any = true; } result(players[k], ok, q); }); Snd.play(any ? 'correct' : 'retry'); saveParty(); renderParty(); }
const nextOpen = () => { for (let k = 1; k <= P.order.length; k++) { const j = (P.cur + k) % P.order.length; if (!P.open[j]) return j; } return -1; };
function finishParty() { clearInterval(clock); P.used = spent(); P.t0 = Date.now(); LS.set(KEY_PARTY, null); show('finish'); $('fCham').innerHTML = ''; $('fCup').textContent = '🏆'; Snd.play('win'); const N = P.order.length, coop = cfg.mode === 'coop', tot = players.reduce((s, p) => s + p.points, 0), r = [...players].sort((a, b) => b.points - a.points), top = r.filter(p => p.points === r[0].points);
  $('fTitle').textContent = coop ? 'Cả nhóm cùng về đích!' : top.length > 1 ? 'Hoà nhau rồi!' : r[0].name + ' thắng!'; $('fText').textContent = coop ? 'Điểm chung: ' + tot + '/' + N : top.length > 1 ? 'Cùng về nhất: ' + top.map(p => p.name).join(' và ') : 'Mọi người chơi giỏi lắm!';
  nums(coop ? [[tot + '/' + N, 'Điểm chung'], [fmtTime(P.used), 'Thời gian']] : [[Object.keys(P.open).length + '/' + N, 'Câu đã làm'], [fmtTime(P.used), 'Thời gian']]);
  $('fRank').innerHTML = r.map(p => { const rank = 1 + r.filter(x => x.points > p.points).length; return '<div class="rk" style="--c:' + CAR_COLORS[p.id] + '"><span>' + (coop ? '🤝' : ['🥇', '🥈', '🥉', '4'][rank - 1]) + '</span><div>' + escapeHtml(p.name) + (hasTeams() && cfg.members[p.id] ? '<small>' + escapeHtml(cfg.members[p.id]) + '</small>' : '') + '</div><b>' + p.points + '/' + (coop ? P.order.filter((q, k) => coopTurn(k) === p.id).length : N) + '</b></div>'; }).join('');
  stages(P.order, k => P.open[k] ? mustPlay(k).filter(x => good(k, x)).length : 0, coop ? 1 : P.n);
  const miss = P.order.map((q, k) => ({ q, k, w: P.open[k] ? mustPlay(k).filter(x => !good(k, x)).length : 0 })).filter(x => x.w).sort((a, b) => b.w - a.w || a.k - b.k); wrongNow = miss.map(x => x.q).sort((a, b) => numOf(a) - numOf(b));
  renderReview($('rv'), miss.map(x => ({ q: '<b>Câu ' + numOf(x.q) + '.</b> ' + x.q.question, yours: coop ? '' : '', correct: CAU.dapAn(x.q), note: x.q.explanation + (coop ? '' : ' (' + x.w + '/' + P.n + ' đội chưa đúng)') })), 'Không có câu nào phải xem lại!'); endButtons(); }

/* ---------- nút chung ---------- */
$('btnStart').onclick = () => { repair = false; if (isSolo()) startSolo(scoped()); else startParty(); };
$('btnResume').onclick = () => { const s = LS.get(KEY_PARTY, null); if (s) startParty(s); };
$('btnNext').onclick = () => { if (reviewing) { const c = P ? P.cur : Exam.S.cur, n = P ? P.order.length : Exam.N; if (c === n - 1) return backResults(); return P ? goParty(c + 1) : Exam.go(c + 1); }
  if (P) { const i = P.cur; if (!P.open[i] && (P.picks[i] || []).some(x => x != null)) return reveal(); if (choCham(i)) return Exam.toast('Các đội chấm Đúng hoặc Sai trước đã nhé.'); const j = nextOpen(); return j < 0 ? finishParty() : j === i ? Exam.toast('Câu cuối rồi. Chốt đáp án rồi bấm Mở đáp án nhé!') : goParty(j); }
  const r = Exam.skipOrNext(); if (r === 'none') Exam.submit(); else if (r === 'self') Exam.toast('Chỉ còn câu này thôi, con làm nốt nhé.'); };
$('btnPrev').onclick = () => P ? goParty(P.cur - 1) : Exam.go(Exam.S.cur - 1);
$('btnSubmit').onclick = () => { if (reviewing) return backResults(); if (!P) return Exam.submit(); const u = P.order.length - Object.keys(P.open).length; if (u) askBox('Còn ' + u + ' câu chưa làm. Kết thúc cuộc đua luôn không?', finishParty); else finishParty(); };
function backResults() { reviewing = false; show('finish'); }
function goHome() { const rb = $('rpt-badge'); if (rb) rb.style.display = 'none'; Exam.stop(); Guard.end(); clearInterval(clock); clearTimeout(holdT); repair = reviewing = false; P = null; const a = $('ask-box'); if (a) a.remove(); show('home'); drawSetup(); }
$('homeBtn').onclick = () => { if (phase !== 'play' || reviewing) return goHome(); askBox(P ? 'Dừng cuộc đua? Máy nhớ chỗ đang chơi, lần sau bấm “Chơi tiếp cuộc đua dở”.' : 'Dừng cuộc đua? Bài con đang làm dở sẽ không được lưu.', () => { if (P) saveParty(); goHome(); }); const y = document.querySelector('#ask-box [data-a=yes]'); if (y) y.textContent = 'Dừng lại'; };
$('btnHome2').onclick = goHome; $('btnAgain').onclick = () => { const p = !!P; repair = false; if (p) startParty(); else startSolo(scoped()); };
document.addEventListener('keydown', e => { if (phase !== 'play' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.getElementById('ask-box') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const k = e.key.toLowerCase();
  if (P && cfg.mode === 'duel') { const a = 'asdf'.indexOf(k), b = 'jkl;'.indexOf(k); if (a >= 0) return tap(0, a); if (b >= 0) return tap(1, b); }
  if (!P && !reviewing) { let j = 'abcd'.indexOf(k); if (j < 0) j = '1234'.indexOf(k); if (j >= 0 && !Exam.q().loai && $('opts').children[j] && !$('opts').children[j].disabled) return pickSolo(j); }
  if (k === 'arrowleft') $('btnPrev').click(); if (k === 'arrowright') { if (P) goParty(P.cur + 1); else Exam.go(Exam.S.cur + 1); } if (k === 'enter' && e.target.tagName !== 'BUTTON') $('btnNext').click(); });
/* ===== PHẦN THAY CHO ĐẤU TRƯỜNG LỚP 3 (khai báo sau nên đè lên hàm cùng tên của máy đua gốc) ===== */
function keyLine(q) { return "<br>🔑 " + (q.loai === "mo" ? "" : "Đáp án: ") + "<b>" + CAU.dapAn(q) + "</b>" + (q.explanation ? "<br>💬 " + q.explanation : ""); }
function chotSolo(v) { const S = Exam.S, i = S.cur, q = Exam.q(), old = S.ans[i]; if (reviewing || !CAU.xong(q, v)) return;
  if (old) { if (!mock()) return; if (old.ok) S.right--; S.score -= old.pts; S.combo = 0; delete S.ans[i]; } Exam.give(v, CAU.cham(q, v)); }
/* nộp bài: câu đã điền đủ mà quên bấm chốt thì vẫn tính */
function gomNhap() { const S = Exam.S; Object.keys(S.tmp || {}).forEach((k) => { const q = Exam.order[k], v = S.tmp[k]; if (S.ans[k] && !mock()) return; if (!q.loai || !CAU.xong(q, v)) return; const f = CAU.cham(q, v), old = S.ans[k]; if (old && old.ok) S.right--; S.ans[k] = { pick: -1, val: v, frac: f, cho: f === null, ok: f === 1, pts: 0 }; if (f === 1) S.right++; }); }
/* điểm theo thang điểm của đề: câu đúng một phần được một phần điểm, câu có xem gợi ý không tính điểm */
function phanDiem(k, tay) { const a = Exam.S.ans[k]; if (!a || hints[k]) return 0; return a.cho ? tay[k] || 0 : a.frac != null ? a.frac : a.ok ? 1 : 0; }
function finishSolo(res) {
  lastRes = res; const order = Exam.order, tay = {}, cho = order.map((q, k) => k).filter((k) => Exam.S.ans[k] && Exam.S.ans[k].cho), rb = robot ? robot.filter(Boolean).length : null;
  const tong = order.reduce((s, q) => s + q.c.d, 0), caDe = cfg.mode === "solo" && !repair && Exam.N === QUESTIONS.length;
  const diem = () => Math.round(order.reduce((s, q, k) => s + q.c.d * phanDiem(k, tay), 0) / tong * 100) / 10;
  let daGhi = false;
  const vn = (x) => String(x).replace(".", ","), con = (s) => LINHVAT.goi(s);
  show("finish"); Snd.play("win"); if (Exam.answeredCount()) LINHVAT.ghiNgay();
  const ve = () => { const conLai = cho.filter((k) => tay[k] == null).length, s = diem();
    nums([[conLai ? "…" : vn(s) + "/10", conLai ? "Chờ chấm câu viết" : "Điểm"], [res.right + "/" + res.N, "Câu đúng"], [res.un, "Chưa làm"], [fmtTime(res.secs), "Thời gian"]].concat(robot ? [[rb + "/" + res.N, "🤖 Rô-bốt"]] : []));
    stages(order, (k) => phanDiem(k, tay), 1);
    $("fCup").textContent = conLai ? "📝" : s >= 9 && !repair ? "🏆" : s >= 7 ? "🥈" : "🏁";
    $("fTitle").textContent = conLai ? "Con đã về đích!" : repair ? "Xe của con đã sửa xong!".replace("Xe", XE[0].toUpperCase() + XE.slice(1)) : robot ? (res.right > rb ? "Con thắng rô-bốt rồi!" : res.right === rb ? "Hoà nhau rồi!" : "Lần này rô-bốt nhanh hơn") : s >= 9 ? "Cúp vàng về tay con!" : "Con đã về đích!";
    if (conLai) { $("fText").textContent = "Còn " + conLai + " câu viết: bố mẹ đọc gợi ý rồi bấm điểm ở dưới."; return; }
    if (caDe && (daGhi || DUA.doc("de:" + DUA.d.id) == null)) { DUA.ghi("de:" + DUA.d.id, s); daGhi = true; } // bấm nhầm thì bố mẹ sửa lại được ngay
    const dau = DUA.doc("de:" + DUA.d.id);
    $("fText").textContent = repair ? "Vòng này để con học lại câu sai, điểm cũ không đổi." : con(s >= 9 ? "Con đạt cúp vàng rồi, giỏi lắm!" : s >= 7 ? "Con làm tốt lắm. Xem lại câu sai rồi thử đề khác nhé!" : "Không sao cả. Con đọc lời giải rồi mình làm lại nhé!") + (caDe ? " Điểm được ghi là lần làm đầu: " + vn(dau) + "/10." : " Lượt này để luyện, không ghi vào điểm của đề."); };
  $("fCham").innerHTML = cho.length ? "<h2>Bố mẹ chấm câu viết</h2>" : ""; 
  cho.forEach((k) => { const q = order[k], h = document.createElement("div"); h.className = "rv-item cham"; h.innerHTML = '<div class="rv-q"><b>Câu ' + numOf(q) + ".</b> " + q.question + '</div><div class="bai-con">' + CAU.chu(q, Exam.S.ans[k]) + '</div><div class="rv-note">' + CAU.dapAn(q) + '</div><div class="nut-cham"></div>';
    [["Đạt", 1], ["Được một nửa", .5], ["Chưa đạt", 0]].forEach(([t, v]) => { const b = document.createElement("button"); b.type = "button"; b.className = "ghost"; b.textContent = t; b.onclick = () => { tay[k] = v; [...b.parentNode.children].forEach((x) => x.classList.toggle("on", x === b)); ve(); }; h.lastChild.append(b); }); $("fCham").append(h); });
  $("fRank").innerHTML = ""; wrongNow = order.filter((q, k) => !(Exam.S.ans[k] && (Exam.S.ans[k].ok || Exam.S.ans[k].cho)) || hints[k]);
  ve(); renderReview($("rv"), res.missed, "Tuyệt vời! Không có câu nào phải xem lại."); endButtons();
}
/* chơi chung: câu không phải trắc nghiệm thì làm ra giấy, mở đáp án rồi từng đội tự chấm */
function theDoi(p, i, q, o, act, open) { const v = (P.picks[i] || [])[p.id];
  if (!act) return '<div class="res"></div>';
  if (!q.loai) { if (!open) return '<div class="keys">' + o.map((_, k) => '<button type="button" data-p="' + p.id + '" data-o="' + k + '">' + LETTERS[k] + "</button>").join("") + "</div>"; const ok = good(i, p.id); return '<div class="res ' + (ok ? "ok" : "no") + '">' + (ok ? "✓ " : "✗ ") + (v != null ? LETTERS[v] : "Chưa chọn") + (ok ? " · +1" : "") + "</div>"; }
  if (!open) return '<div class="keys mot"><button type="button" data-p="' + p.id + '" data-o="9">✍️ Viết xong</button></div>';
  if (v === 9 && !reviewing) return '<div class="keys hai"><button type="button" data-p="' + p.id + '" data-c="1">✓ Đúng</button><button type="button" data-p="' + p.id + '" data-c="0">✗ Sai</button></div>';
  return '<div class="res ' + (v === 1 ? 'ok">✓ Đúng · +1' : 'no">✗ ' + (v === 0 ? "Sai" : "Chưa làm")) + "</div>"; }
function chamTay(pi, v) { const i = P.cur, q = P.order[i]; if (!P.open[i] || (P.picks[i] || [])[pi] !== 9) return; P.picks[i][pi] = v; if (v) players[pi].points++; result(players[pi], !!v, q); Snd.play(v ? "correct" : "retry"); saveParty(); renderParty(); }
const choCham = (i) => P.order[i].loai && P.open[i] && (P.picks[i] || []).some((x) => x === 9);
initHome();
(() => { let z = 1; const set = () => { $('passage').style.setProperty('--pz', z); $('pzOut').disabled = z <= .55; $('pzIn').disabled = z >= 1.6; }; $('pzIn').onclick = () => { z = Math.min(1.6, +(z + .15).toFixed(2)); set(); }; $('pzOut').onclick = () => { z = Math.max(.55, +(z - .15).toFixed(2)); set(); }; })();
