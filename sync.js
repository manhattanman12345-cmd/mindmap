// 同期モジュール
// 1) GitHub の非公開リポジトリを使った自動同期 (データは合言葉で暗号化してから送る)
// 2) 全データファイルを「統合して読み込む」手動同期
//
// 統合の考え方:
// - マップごとに最終更新時刻 (updatedAt) を比べ、新しい方を残す
// - 前回の同期以降に両方の端末で変更されていたら、古い方を「競合コピー」として残す (消さない)
// - 削除したマップは「削除記録」(tombstone) として伝え、他の端末でも消す
//   (ただし削除より後に別の端末で更新されていたら残す)
(function () {
  "use strict";
  var KEY_STATE = "mindmap-app-v2";
  var KEY_CONF = "mindmap-sync-v1";        // { repo, token, pass, path, on }
  var KEY_BASE = "mindmap-sync-base-v1";   // { mapId: 前回同期時の updatedAt }
  var KEY_TOMB = "mindmap-deleted-v1";     // { mapId: 削除した時刻 }
  var KEY_LAST = "mindmap-sync-last-v1";   // 前回の同期成功時刻
  var FILE = "mindmap-sync.json";
  var API = "https://api.github.com";
  var PUSH_DELAY = 4000;

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsJson(k, d) { try { return JSON.parse(lsGet(k)) || d; } catch (e) { return d; } }
  function safe() { return window.__mmSafe; }
  function toast(t, tone) { if (safe() && safe().toast) safe().toast(t, tone); }

  // ---------------- 状態の読み書き ----------------
  function localState() {
    var json = (safe() && safe().current && safe().current()) || lsGet(KEY_STATE);
    try { return JSON.parse(json); } catch (e) { return null; }
  }
  function tombstones() { return lsJson(KEY_TOMB, {}); }
  function saveTombstones(t) {
    // 90日より古い削除記録は捨てる
    var limit = Date.now() - 90 * 864e5, out = {};
    for (var k in t) if (t[k] > limit) out[k] = t[k];
    lsSet(KEY_TOMB, JSON.stringify(out));
  }
  function apply(state) {
    if (typeof window.__mmApply === "function") { window.__mmApply(state); return true; }
    return false;
  }

  // ---------------- 統合 ----------------
  function sameContent(a, b) {
    if (!a || !b) return false;
    return a.title === b.title && a.layout === b.layout &&
      JSON.stringify(a.nodes) === JSON.stringify(b.nodes) &&
      JSON.stringify(a.flowEdges || []) === JSON.stringify(b.flowEdges || []);
  }
  function conflictCopy(m) {
    var id = m.id + "-c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    var c = JSON.parse(JSON.stringify(m));
    c.id = id;
    c.title = "【競合コピー】" + (m.title || "");
    c.updatedAt = Date.now();
    return c;
  }
  // local / remote: { maps, order, current, deleted }
  // base: { mapId: 前回同期時の updatedAt } (ファイル統合のときは null)
  // 戻り値: { state, stats }
  function merge(local, remote, base) {
    var L = (local && local.maps) || {}, R = (remote && remote.maps) || {};
    var tomb = {}, k;
    var lt = (local && local.deleted) || {}, rt = (remote && remote.deleted) || {};
    for (k in lt) tomb[k] = Math.max(tomb[k] || 0, lt[k]);
    for (k in rt) tomb[k] = Math.max(tomb[k] || 0, rt[k]);
    var maps = {}, stats = { added: 0, updated: 0, conflicts: 0, removed: 0 }, extra = [];
    var ids = Object.keys(L).concat(Object.keys(R).filter(function (x) { return !L[x]; }));
    ids.forEach(function (id) {
      var a = L[id], b = R[id];
      var ta = (a && a.updatedAt) || 0, tb = (b && b.updatedAt) || 0;
      if (tomb[id] && tomb[id] >= Math.max(ta, tb)) { if (a) stats.removed++; return; }
      if (a && !b) { maps[id] = a; return; }
      if (!a && b) { maps[id] = b; stats.added++; return; }
      if (sameContent(a, b)) { maps[id] = ta >= tb ? a : b; return; }
      var bt = base ? base[id] : undefined;
      var aChanged = bt === undefined || ta > bt, bChanged = bt === undefined || tb > bt;
      // 新しい方を本体にする。時刻が同じ (同期前からあった同じマップなど) なら、
      // どの端末でも同じ結果になるよう同期先 (remote) を本体にする
      var newer = ta > tb ? a : b, older = newer === a ? b : a;
      maps[id] = newer;
      if (newer === b) stats.updated++;
      // 古い方も消さずに残す: 時刻が同じで中身が違うとき / 前回の同期以降に両方で変更されていたとき
      // (ファイル統合で時刻に差があるときは新しい方を採用し、古い方は自動バックアップに残す)
      if (ta === tb || (base && aChanged && bChanged)) { extra.push(conflictCopy(older)); stats.conflicts++; }
    });
    extra.forEach(function (c) { maps[c.id] = c; });
    var order = [];
    ((local && local.order) || []).concat((remote && remote.order) || [], extra.map(function (c) { return c.id; }))
      .forEach(function (id) { if (maps[id] && order.indexOf(id) < 0) order.push(id); });
    Object.keys(maps).forEach(function (id) { if (order.indexOf(id) < 0) order.push(id); });
    var current = local && maps[local.current] ? local.current : order[0];
    return { state: { maps: maps, order: order, current: current, deleted: tomb }, stats: stats };
  }
  // 新しい端末に最初からある空のマップ (触っていないもの) は、相手にデータがあれば持ち込まない
  function dropEmptyDefaults(local, remote) {
    if (!local || !local.maps || !remote || !remote.maps || !Object.keys(remote.maps).length) return;
    Object.keys(local.maps).forEach(function (id) {
      var m = local.maps[id];
      if (!remote.maps[id] && !m.updatedAt && Object.keys(m.nodes || {}).length <= 1) {
        delete local.maps[id];
        local.order = (local.order || []).filter(function (x) { return x !== id; });
      }
    });
    if (!local.maps[local.current]) local.current = (local.order || [])[0];
  }
  function signature(st) {
    if (!st || !st.maps) return "";
    return JSON.stringify(Object.keys(st.maps).sort().map(function (id) { return [id, st.maps[id].updatedAt || 0, st.maps[id].title]; }));
  }

  // ---------------- 暗号化 (合言葉 → AES-GCM) ----------------
  var te = new TextEncoder(), td = new TextDecoder();
  function b64(buf) {
    var s = "", bytes = new Uint8Array(buf);
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function unb64(str) {
    var bin = atob(str.replace(/\s/g, "")), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function deriveKey(pass, salt) {
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error("この画面では暗号化が使えません (https のアドレスで開いてください)"));
    return crypto.subtle.importKey("raw", te.encode(pass), "PBKDF2", false, ["deriveKey"]).then(function (k) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 210000, hash: "SHA-256" }, k,
        { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    });
  }
  function encrypt(obj, pass) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return deriveKey(pass, salt).then(function (key) {
      return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, te.encode(JSON.stringify(obj)));
    }).then(function (ct) {
      return { kind: "mindmap-sync", v: 1, alg: "AES-GCM/PBKDF2-SHA256/210000", salt: b64(salt), iv: b64(iv), data: b64(ct), at: new Date().toISOString() };
    });
  }
  function decrypt(env, pass) {
    return deriveKey(pass, unb64(env.salt)).then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(env.iv) }, key, unb64(env.data));
    }).then(function (pt) { return JSON.parse(td.decode(pt)); }, function () {
      var e = new Error("合言葉が違うため、同期データを読めませんでした"); e.code = "pass"; throw e;
    });
  }

  // ---------------- GitHub ----------------
  function conf() { return lsJson(KEY_CONF, null); }
  function gh(c, method, url, body) {
    return fetch(API + url, {
      method: method,
      headers: { Authorization: "Bearer " + c.token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store"
    }).then(function (r) {
      if (r.status === 404 && method === "GET") return null;
      if (!r.ok) {
        var e = new Error(r.status === 401 ? "アクセストークンが無効か、期限切れです" :
          r.status === 403 ? "アクセストークンにこのリポジトリへの書き込み権限がありません" :
          r.status === 404 ? "リポジトリが見つからないか、トークンに権限がありません" :
          r.status === 409 ? "同時に更新されました" : "GitHub との通信に失敗しました (" + r.status + ")");
        e.status = r.status; throw e;
      }
      return r.status === 204 ? {} : r.json();
    });
  }
  function filePath(c) { return "/repos/" + c.repo + "/contents/" + encodeURIComponent(c.path || FILE); }
  function pull(c) {
    return gh(c, "GET", filePath(c)).then(function (f) {
      if (!f) return { sha: null, env: null };
      var p = f.content ? Promise.resolve(f.content) :
        gh(c, "GET", "/repos/" + c.repo + "/git/blobs/" + f.sha).then(function (b) { return b.content; });
      return p.then(function (content) {
        return { sha: f.sha, env: JSON.parse(td.decode(unb64(content))) };
      });
    });
  }
  function push(c, env, sha) {
    var body = { message: "マインドマップ同期 " + new Date().toISOString(), content: b64(te.encode(JSON.stringify(env))) };
    if (sha) body.sha = sha;
    return gh(c, "PUT", filePath(c), body).then(function (r) { return r && r.content ? r.content.sha : null; });
  }

  // ---------------- 同期の実行 ----------------
  var running = null, again = false, timer = null, lastErr = "", status = "";
  var prevIds = null;
  function setStatus(t) {
    status = t;
    var el = document.getElementById("mm-sync-status");
    if (el) el.textContent = t;
    renderBadge();
  }
  // ツールバーの同期状態: 同期がオンのときだけ表示する (スマホでは記号だけ)
  function renderBadge() {
    var b = document.getElementById("mm-sync-badge");
    if (!b) return;
    var c = conf();
    if (!c || !c.on) { b.textContent = ""; b.className = "sync-badge tb-pri"; return; }
    var kind, icon, text;
    if (running) { kind = "busy"; icon = "☁"; text = "同期中…"; }
    else if (lastErr) { kind = "err"; icon = "⚠"; text = "同期エラー"; }
    else if (!navigator.onLine) { kind = ""; icon = "☁"; text = "オフライン"; }
    else {
      var last = +lsGet(KEY_LAST) || 0;
      kind = last ? "ok" : ""; icon = "☁";
      text = last ? "同期済み " + new Date(last).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }) : "未同期";
    }
    b.className = "sync-badge tb-pri " + kind;
    b.innerHTML = '<span class="ic" aria-hidden="true">' + icon + '</span><span class="tx">' + text + "</span>";
    b.setAttribute("aria-label", "同期: " + text);
  }

  function syncNow(opts) {
    var c = conf();
    if (!c || !c.on || !c.repo || !c.token || !c.pass) return Promise.resolve(false);
    if (!navigator.onLine) { setStatus("オフラインのため、次にオンラインになったときに同期します"); return Promise.resolve(false); }
    if (running) { again = true; return running; }
    setStatus("同期中…");
    running = (function attempt(retry) {
      var local = localState();
      if (!local) return Promise.resolve(false);
      local.deleted = tombstones();
      var base = lsJson(KEY_BASE, {});
      return pull(c).then(function (rem) {
        var remoteState = null;
        var p = rem.env ? decrypt(rem.env, c.pass) : Promise.resolve(null);
        return p.then(function (r) {
          remoteState = r;
          if (!lsGet(KEY_BASE)) dropEmptyDefaults(local, remoteState);
          var m = merge(local, remoteState, base);
          var merged = m.state;
          // 画面への反映が必要か (ほかの端末の変更を取り込んだ / 削除された)
          if (signature(merged) !== signature(local)) {
            saveTombstones(merged.deleted);
            prevIds = Object.keys(merged.maps);
            apply(merged);
          }
          // GitHub への書き込みが必要か
          var needPush = !remoteState || signature(merged) !== signature(remoteState) ||
            JSON.stringify(merged.deleted) !== JSON.stringify(remoteState.deleted || {});
          var done = function () {
            var nb = {};
            for (var id in merged.maps) nb[id] = merged.maps[id].updatedAt || 0;
            lsSet(KEY_BASE, JSON.stringify(nb));
            lsSet(KEY_LAST, String(Date.now()));
            lastErr = "";
            if (safe()) safe().hide("sync");
            setStatus("同期済み " + new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }));
            if (m.stats.conflicts) toast("同じマップが別の端末でも変更されていたため、片方を「競合コピー」として残しました (" + m.stats.conflicts + "件)", "warn");
            else if (opts && opts.manual) toast("同期しました");
            return true;
          };
          if (!needPush) return done();
          return encrypt({ maps: merged.maps, order: merged.order, current: merged.current, deleted: merged.deleted }, c.pass)
            .then(function (env) { return push(c, env, rem.sha); })
            .then(done);
        });
      }).catch(function (e) {
        if (e && e.status === 409 && retry) return attempt(false);
        throw e;
      });
    })(true).catch(function (e) {
      lastErr = (e && e.message) || "同期に失敗しました";
      setStatus("同期できませんでした: " + lastErr);
      if (safe()) safe().banner("sync", "warn", "同期できませんでした: " + lastErr + "。変更はこの端末に保存されています。", [
        { label: "設定", primary: true, onClick: function () { openSettings(); } },
        { label: "閉じる", onClick: function () { safe().hide("sync"); } }
      ]);
      return false;
    }).then(function (r) {
      running = null;
      renderBadge();
      if (again) { again = false; schedule(500); }
      return r;
    });
    return running;
  }
  function schedule(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () { syncNow(); }, ms == null ? PUSH_DELAY : ms);
  }

  // アプリ本体が保存するたびに呼ばれる: 削除の記録と、同期の予約
  function onLocalSave(json) {
    var st; try { st = JSON.parse(json); } catch (e) { return; }
    var ids = Object.keys(st.maps || {});
    if (prevIds) {
      var gone = prevIds.filter(function (id) { return ids.indexOf(id) < 0; });
      if (gone.length) { var t = tombstones(); gone.forEach(function (id) { t[id] = Date.now(); }); saveTombstones(t); }
    }
    prevIds = ids;
    var c = conf();
    if (c && c.on) schedule();
  }

  // ---------------- ファイルを統合して読み込む ----------------
  function importMerge() {
    var inp = document.createElement("input");
    inp.type = "file";
    inp.accept = ".json,.mindmap,application/json";
    inp.style.display = "none";
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      inp.remove();
      if (!f) return;
      f.text().then(function (txt) {
        var data = JSON.parse(txt);
        if (!data || data.kind !== "mindmap-full-backup" || !data.maps) throw new Error("「全データ (バックアップ用)」で書き出したファイルを選んでください");
        var local = localState() || { maps: {}, order: [] };
        local.deleted = tombstones();
        var before = JSON.stringify({ maps: local.maps, order: local.order, current: local.current });
        dropEmptyDefaults(local, data);
        var m = merge(local, data, null);
        if (safe()) safe().snapshot(before, "統合前の状態");
        saveTombstones(m.state.deleted);
        prevIds = Object.keys(m.state.maps);
        apply(m.state);
        var s = m.stats;
        toast("統合しました: 追加 " + s.added + "件 / 新しい版に更新 " + s.updated + "件" + (s.conflicts ? " / 競合コピー " + s.conflicts + "件" : "") + (s.removed ? " / 削除 " + s.removed + "件" : "") + "。統合前の状態は自動バックアップ(復元)に残っています。");
      }).catch(function (e) { toast("読み込めませんでした: " + (e.message || e), "danger"); });
    };
    document.body.appendChild(inp);
    inp.click();
  }

  // ---------------- 設定画面 ----------------
  function openSettings() {
    var old = document.getElementById("mm-sync-modal");
    if (old) old.remove();
    var c = conf() || { repo: "", token: "", pass: "", path: FILE, on: false };
    var wrap = document.createElement("div");
    wrap.id = "mm-sync-modal";
    wrap.className = "mm-sync-bg";
    wrap.innerHTML =
      '<div class="mm-sync-modal" role="dialog" aria-label="同期の設定">' +
      '<div class="mm-sync-head"><b>☁ スマホとパソコンの同期</b><button type="button" class="mm-x" aria-label="閉じる">✕</button></div>' +
      '<p class="mm-sync-desc">GitHub の<b>非公開リポジトリ</b>に、マップを<b>合言葉で暗号化</b>してから保存し、同じ設定をした端末どうしで自動的に同期します。GitHub 上でも中身は読めません。</p>' +
      '<details class="mm-sync-help"><summary>はじめての設定手順</summary><ol>' +
      '<li>GitHub でデータ保存用の<b>非公開(Private)リポジトリ</b>を1つ作ります (例: mindmap-data)。</li>' +
      '<li>GitHub の Settings → Developer settings → Fine-grained tokens で新しいトークンを作ります。<br>Repository access は「Only select repositories」でそのリポジトリだけを選び、Permissions の <b>Contents</b> を <b>Read and write</b> にします。</li>' +
      '<li>下の欄に「ユーザー名/リポジトリ名」、トークン、合言葉を入れて「保存して同期」を押します。</li>' +
      '<li>もう一方の端末でも、<b>同じリポジトリ・同じ合言葉</b>で設定します (トークンは同じものでも別に作ってもかまいません)。</li>' +
      '</ol></details>' +
      '<label>リポジトリ (ユーザー名/リポジトリ名)</label><input id="mm-s-repo" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ユーザー名/mindmap-data">' +
      '<label>アクセストークン</label><input id="mm-s-token" type="password" autocomplete="off" placeholder="github_pat_...">' +
      '<label>合言葉 (全端末で同じものを使います)</label><input id="mm-s-pass" type="password" autocomplete="new-password" placeholder="8文字以上">' +
      '<p class="mm-sync-note">合言葉を忘れると同期データを読めなくなります (各端末のマップはそのまま残ります)。トークンと合言葉はこの端末のブラウザ内にだけ保存されます。</p>' +
      '<p class="mm-sync-status" id="mm-sync-status"></p>' +
      '<div class="mm-sync-actions"><button type="button" class="mm-off">同期を止める</button><button type="button" class="mm-now">今すぐ同期</button><button type="button" class="mm-save primary">保存して同期</button></div>' +
      '</div>';
    document.body.appendChild(wrap);
    var $ = function (s) { return wrap.querySelector(s); };
    $("#mm-s-repo").value = c.repo || "";
    $("#mm-s-token").value = c.token || "";
    $("#mm-s-pass").value = c.pass || "";
    var last = +lsGet(KEY_LAST) || 0;
    setStatus(c.on ? (lastErr ? "同期できませんでした: " + lastErr : last ? "前回の同期: " + new Date(last).toLocaleString("ja-JP") : "まだ同期していません") : "同期はオフです");
    $(".mm-now").style.display = c.on ? "" : "none";
    $(".mm-off").style.display = c.on ? "" : "none";
    var close = function () { wrap.remove(); };
    $(".mm-x").onclick = close;
    wrap.addEventListener("pointerdown", function (e) { if (e.target === wrap) close(); });
    $(".mm-off").onclick = function () {
      var cc = conf() || {}; cc.on = false; lsSet(KEY_CONF, JSON.stringify(cc)); lastErr = "";
      setStatus("同期を止めました (この端末のマップはそのまま残ります)");
      $(".mm-now").style.display = "none"; $(".mm-off").style.display = "none";
    };
    $(".mm-now").onclick = function () { syncNow({ manual: true }); };
    $(".mm-save").onclick = function () {
      var repo = $("#mm-s-repo").value.trim().replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "").replace(/\/+$/, "");
      var token = $("#mm-s-token").value.trim(), pass = $("#mm-s-pass").value;
      if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return setStatus("リポジトリは「ユーザー名/リポジトリ名」の形で入れてください");
      if (!token) return setStatus("アクセストークンを入れてください");
      if (pass.length < 8) return setStatus("合言葉は8文字以上にしてください");
      var cc = { repo: repo, token: token, pass: pass, path: FILE, on: false };
      setStatus("確認中…");
      // リポジトリが非公開か・合言葉が合っているかを確認してから有効にする
      gh(cc, "GET", "/repos/" + repo).then(function (info) {
        if (!info) throw new Error("リポジトリが見つからないか、トークンに権限がありません");
        if (!info.private) throw new Error("このリポジトリは公開されています。非公開(Private)のリポジトリを指定してください");
        return pull(cc);
      }).then(function (rem) {
        return rem.env ? decrypt(rem.env, pass) : null;
      }).then(function () {
        cc.on = true;
        lsSet(KEY_CONF, JSON.stringify(cc));
        $(".mm-now").style.display = ""; $(".mm-off").style.display = "";
        return syncNow({ manual: true });
      }).catch(function (e) { setStatus("設定できませんでした: " + ((e && e.message) || e)); });
    };
  }

  function injectStyle() {
    var css =
      ".mm-sync-bg{position:fixed;inset:0;background:rgba(2,6,23,.5);z-index:10001;display:flex;align-items:center;justify-content:center}" +
      ".mm-sync-modal{background:#fff;color:#0f172a;width:520px;max-width:96vw;max-height:94dvh;overflow-y:auto;border-radius:14px;padding:16px;font:14px/1.6 'Hiragino Sans','Yu Gothic UI',Meiryo,sans-serif;box-shadow:0 20px 60px rgba(2,6,23,.4)}" +
      ".mm-sync-head{display:flex;justify-content:space-between;align-items:center;font-size:15px}" +
      ".mm-sync-head .mm-x{border:0;background:none;font-size:18px;min-width:40px;min-height:40px;cursor:pointer;color:#64748b}" +
      ".mm-sync-desc{margin:6px 0;font-size:13px}" +
      ".mm-sync-help{font-size:12.5px;background:#f1f5f9;border-radius:8px;padding:6px 10px;margin:6px 0}" +
      ".mm-sync-help summary{cursor:pointer;font-weight:700}" +
      ".mm-sync-help ol{margin:6px 0 0 18px;padding:0}" +
      ".mm-sync-modal label{display:block;font-size:12px;color:#475569;margin-top:10px}" +
      ".mm-sync-modal input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px}" +
      ".mm-sync-note{font-size:11.5px;color:#64748b;margin:6px 0}" +
      ".mm-sync-status{font-size:12.5px;color:#1e3a8a;min-height:1.6em;margin:6px 0}" +
      ".mm-sync-actions{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}" +
      ".mm-sync-actions button{min-height:42px;padding:0 14px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;font-size:14px;cursor:pointer}" +
      ".mm-sync-actions button.primary{background:#6366f1;border-color:#6366f1;color:#fff;font-weight:700}" +
      "@media (prefers-color-scheme: dark){.mm-sync-modal{background:#1e293b;color:#e2e8f0}.mm-sync-help{background:#0f172a}.mm-sync-modal input,.mm-sync-actions button{background:#0f172a;color:#e2e8f0;border-color:#334155}.mm-sync-status{color:#93c5fd}}";
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
  }

  window.__mmSync = {
    merge: merge,
    syncNow: syncNow,
    onLocalSave: onLocalSave,
    importMerge: importMerge,
    openSettings: openSettings,
    tombstones: tombstones,
    status: function () { return status; },
    _crypto: { encrypt: encrypt, decrypt: decrypt }
  };

  function start() {
    injectStyle();
    // ツールバーはアプリ本体が後から描くので、少し待ってから表示する
    setTimeout(renderBadge, 300);
    window.addEventListener("offline", renderBadge);
    var st = localState();
    prevIds = st && st.maps ? Object.keys(st.maps) : null;
    var c = conf();
    if (c && c.on) setTimeout(function () { syncNow(); }, 1500);
    document.addEventListener("visibilitychange", function () {
      var cc = conf();
      if (document.visibilityState === "visible" && cc && cc.on) schedule(300);
    });
    window.addEventListener("online", function () { var cc = conf(); if (cc && cc.on) schedule(300); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
