// データ保全モジュール
// - ブラウザ保存(localStorage)の失敗を検知して警告する
// - 変更のたびに IndexedDB へ「安全コピー」を残す (容量が大きく、localStorage が満杯でも残る)
// - 自動バックアップを IndexedDB へ移し、localStorage の容量を空ける
// - 次回起動時、安全コピーの方が新しければ自動で復元する
// - 全データの書き出し (iPhone では共有シートから「ファイル」や iCloud Drive に保存できる)
// - 一定期間書き出していなければ、書き出しを促す
(function () {
  "use strict";
  var KEY_STATE = "mindmap-app-v2";
  var KEY_BACKUPS = "mindmap-backups-v1";
  var KEY_SAVED_AT = "mindmap-saved-at";
  var KEY_LAST_EXPORT = "mindmap-last-export";
  var KEY_SNOOZE = "mindmap-export-snooze";
  var DAY = 864e5;
  var REMIND_DAYS = 7;
  var LS_LIMIT = 5e6; // ブラウザ保存のおおよその上限 (文字数)

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  // ---- IndexedDB (キー・値ストア) ----
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error("no indexedDB"));
      var r = indexedDB.open("mindmap-safe", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("kv"); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function idbGet(k) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var q = d.transaction("kv", "readonly").objectStore("kv").get(k);
        q.onsuccess = function () { res(q.result); };
        q.onerror = function () { rej(q.error); };
      });
    });
  }
  function idbSet(k, v) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction("kv", "readwrite");
        t.objectStore("kv").put(v, k);
        t.oncomplete = function () { res(); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }

  // ---- 画面上部のお知らせ ----
  var banners = {};
  function banner(id, tone, text, buttons) {
    hide(id);
    if (!document.body) return;
    var el = document.createElement("div");
    el.className = "mm-safe-banner mm-safe-" + tone;
    el.setAttribute("role", tone === "danger" ? "alert" : "status");
    var p = document.createElement("div");
    p.className = "mm-safe-text";
    p.textContent = text;
    el.appendChild(p);
    var row = document.createElement("div");
    row.className = "mm-safe-actions";
    (buttons || []).forEach(function (b) {
      var bt = document.createElement("button");
      bt.type = "button";
      bt.textContent = b.label;
      if (b.primary) bt.className = "primary";
      bt.onclick = function () { b.onClick(); };
      row.appendChild(bt);
    });
    el.appendChild(row);
    document.body.appendChild(el);
    banners[id] = el;
  }
  function hide(id) {
    if (banners[id]) { banners[id].remove(); delete banners[id]; }
  }
  function injectStyle() {
    var css =
      ".mm-safe-banner{position:fixed;left:8px;right:8px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:10000;" +
      "max-width:640px;margin:0 auto;padding:10px 12px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.18);" +
      "font:14px/1.5 'Hiragino Sans','Yu Gothic UI',Meiryo,sans-serif;display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
      ".mm-safe-banner+.mm-safe-banner{top:calc(env(safe-area-inset-top,0px) + 96px)}" +
      ".mm-safe-text{flex:1 1 220px}" +
      ".mm-safe-actions{display:flex;gap:6px;margin-left:auto}" +
      ".mm-safe-banner button{min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer}" +
      ".mm-safe-banner button.primary{background:#fff;color:#111827;border-color:#fff;font-weight:600}" +
      ".mm-safe-danger{background:#b91c1c;color:#fff}" +
      ".mm-safe-warn{background:#92400e;color:#fff}" +
      ".mm-safe-info{background:#1e3a8a;color:#fff}";
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ---- 状態 ----
  var latest = null; // 最新の保存データ (JSON 文字列)
  var backupsCache = null; // IndexedDB から読み込んだ自動バックアップ
  var pendingBackups = null;
  var failing = false;
  // 起動時点のブラウザ保存の状態 (アプリ本体が最初の保存をする前に記録する)
  var initialLsAt = +lsGet(KEY_SAVED_AT) || 0;
  var initialHasLs = !!lsGet(KEY_STATE);
  // 安全コピーの確認が終わるまで、安全コピーへの書き込みを待たせる
  var ready = false, queued = null;
  function writeState(rec) {
    if (!ready) { queued = rec; return Promise.resolve(); }
    return idbSet("state", rec);
  }

  function legacyBackups() {
    try {
      var a = JSON.parse(lsGet(KEY_BACKUPS)) || [];
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function mergeBackups(a, b) {
    var seen = {}, out = [];
    a.concat(b).forEach(function (x) {
      if (x && x.id && x.data && !seen[x.id]) { seen[x.id] = 1; out.push(x); }
    });
    out.sort(function (x, y) { return String(y.at).localeCompare(String(x.at)); });
    return out.slice(0, 8);
  }

  function currentData() {
    return latest || lsGet(KEY_STATE);
  }
  function nodeCount(json) {
    try {
      var s = JSON.parse(json), n = 0;
      for (var k in s.maps) n += Object.keys(s.maps[k].nodes || {}).length;
      return n;
    } catch (e) { return 0; }
  }
  function usageRatio() {
    var n = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        n += k.length + (localStorage.getItem(k) || "").length;
      }
    } catch (e) {}
    return n / LS_LIMIT;
  }
  function stamp(d) {
    var p = function (x) { return String(x).padStart(2, "0"); };
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
  }

  // ---- 全データ書き出し ----
  function exportAll(json) {
    var data = json || currentData();
    if (!data) { alert("書き出すデータがありません"); return Promise.resolve(false); }
    var s;
    try { s = JSON.parse(data); } catch (e) { alert("データを読み取れませんでした"); return Promise.resolve(false); }
    var out = JSON.stringify({
      kind: "mindmap-full-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      maps: s.maps,
      order: s.order,
      current: s.current,
      deleted: window.__mmSync ? window.__mmSync.tombstones() : {}
    });
    var name = "mindmap-backup-" + stamp(new Date()) + ".json";
    var done = function () {
      lsSet(KEY_LAST_EXPORT, String(Date.now()));
      lsDel(KEY_SNOOZE);
      hide("remind");
      return true;
    };
    var blob = new Blob([out], { type: "application/json" });
    var touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    try {
      var file = new File([blob], name, { type: "application/json" });
      if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: "マインドマップ全データ" }).then(done, function (e) {
          if (e && e.name === "AbortError") return false;
          download(blob, name);
          return done();
        });
      }
    } catch (e) {}
    download(blob, name);
    return Promise.resolve(done());
  }
  function download(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); URL.revokeObjectURL(a.href); }, 5000);
  }

  // ---- 書き出しのおすすめ ----
  function checkReminder() {
    var now = Date.now();
    var last = +lsGet(KEY_LAST_EXPORT) || 0;
    if (!last) { lsSet(KEY_LAST_EXPORT, String(now)); return; } // 初回は基準日だけ記録
    var snooze = +lsGet(KEY_SNOOZE) || 0;
    if (now < snooze || now - last < REMIND_DAYS * DAY) return;
    if (nodeCount(currentData()) < 10) return;
    var days = Math.floor((now - last) / DAY);
    banner("remind", "info",
      "最後の書き出しから" + days + "日経ちました。スマホの故障や機種変更に備えて、全データを書き出して保管しましょう。",
      [
        { label: "書き出す", primary: true, onClick: function () { exportAll(); } },
        { label: "あとで", onClick: function () { lsSet(KEY_SNOOZE, String(now + 3 * DAY)); hide("remind"); } }
      ]);
  }
  function checkUsage() {
    var r = usageRatio();
    if (r < 0.7) { hide("usage"); return; }
    banner("usage", "warn",
      "ブラウザ保存の使用量が約" + Math.round(r * 100) + "%です。使わないマップを削除するか、全データを書き出してください。",
      [
        { label: "書き出す", primary: true, onClick: function () { exportAll(); } },
        { label: "閉じる", onClick: function () { hide("usage"); } }
      ]);
  }

  // ---- アプリ本体から呼ばれる ----
  var safe = {
    ok: function (json) {
      latest = json;
      var at = Date.now();
      lsSet(KEY_SAVED_AT, String(at));
      writeState({ at: at, data: json }).catch(function () {});
      if (failing) { failing = false; hide("fail"); }
      if (window.__mmSync) window.__mmSync.onLocalSave(json);
    },
    fail: function (json, err) {
      latest = json;
      failing = true;
      if (window.__mmSync) window.__mmSync.onLocalSave(json);
      var at = Date.now();
      writeState({ at: at, data: json }).then(function () {
        banner("fail", "danger",
          "ブラウザへの保存に失敗しました(容量不足の可能性があります)。変更は安全コピーに保存済みです。念のため全データを書き出してください。",
          [
            { label: "書き出す", primary: true, onClick: function () { exportAll(json); } },
            { label: "閉じる", onClick: function () { hide("fail"); } }
          ]);
      }, function () {
        banner("fail", "danger",
          "保存に失敗しました。このままでは変更が失われるおそれがあります。今すぐ全データを書き出してください。",
          [{ label: "書き出す", primary: true, onClick: function () { exportAll(json); } }]);
      });
    },
    backups: function () {
      return backupsCache || legacyBackups();
    },
    saveBackups: function (list) {
      if (backupsCache) {
        backupsCache = mergeBackups(list, []);
        idbSet("backups", backupsCache).catch(function () {
          lsSet(KEY_BACKUPS, JSON.stringify(backupsCache.slice(0, 2)));
        });
      } else {
        pendingBackups = list;
      }
    },
    exportAll: exportAll,
    // 最新の保存データ (JSON 文字列)
    current: function () { return currentData(); },
    // 統合の前に今の状態を自動バックアップへ残す
    snapshot: function (json, title) {
      if (!json) return;
      var list = (backupsCache || legacyBackups()).slice();
      var count = 0;
      try { var st = JSON.parse(json); for (var k in st.maps) count += Object.keys(st.maps[k].nodes || {}).length; } catch (e) {}
      list.unshift({ id: "snap" + Date.now().toString(36), at: new Date().toISOString(), title: title || "統合前の状態", count: count, data: json });
      safe.saveBackups(list.slice(0, 8));
    },
    toast: function (text, tone) {
      banner("toast", tone || "info", text, [{ label: "閉じる", onClick: function () { hide("toast"); } }]);
      setTimeout(function () { hide("toast"); }, 4000);
    },
    banner: banner,
    hide: hide
  };
  window.__mmSafe = safe;

  // ---- 安全コピーの方が新しければ復元する (アプリ本体の最初の保存より前に確認) ----
  function flush() {
    ready = true;
    if (queued) { var q = queued; queued = null; idbSet("state", q).catch(function () {}); }
  }
  idbGet("state").then(function (s) {
    var recoverable = s && s.data && (!initialHasLs || s.at > initialLsAt + 1000);
    var tried = false;
    try { tried = !!sessionStorage.getItem("mm-recovered"); } catch (e) {}
    if (!recoverable || tried) return flush();
    try { sessionStorage.setItem("mm-recovered", "1"); } catch (e) {}
    if (lsSet(KEY_STATE, s.data) && lsSet(KEY_SAVED_AT, String(s.at))) {
      location.reload();
      return;
    }
    latest = s.data;
    var show = function () {
      banner("fail", "danger",
        "前回の変更がブラウザ保存に入りきっていません(容量不足の可能性)。安全コピーから全データを書き出して保管してください。",
        [{ label: "書き出す", primary: true, onClick: function () { exportAll(s.data); } }]);
    };
    if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
    // 安全コピーは上書きしない (古いデータで上書きされるのを防ぐ)
  }).catch(flush);

  // ---- 起動時の処理 ----
  function start() {
    injectStyle();
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

    // 自動バックアップを IndexedDB へ移す
    idbGet("backups").then(function (stored) {
      var merged = mergeBackups(Array.isArray(stored) ? stored : [], legacyBackups());
      if (pendingBackups) merged = mergeBackups(pendingBackups, merged);
      pendingBackups = null;
      backupsCache = merged;
      return idbSet("backups", merged).then(function () { lsDel(KEY_BACKUPS); });
    }).catch(function () { /* IndexedDB が使えない環境では従来どおり */ window.__mmSafe = null; });

    setTimeout(checkUsage, 3000);
    setTimeout(checkReminder, 8000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
