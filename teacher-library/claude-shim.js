/* بديل window.claude داخل المنصة: يحفظ بيانات الملف في Supabase باسم المعلم فقط (جدول app_docs بصلاحيات RLS). */
(function () {
  var URL = "https://rscrkltibqfjwpwmmfup.supabase.co";
  var KEY = "sb_publishable_Daxk49FDSzamuqRgcDDAmA_k98-WBRY";
  var me = document.currentScript;
  var APP = me.getAttribute("data-app");
  var MAIN = me.getAttribute("data-main") || "";

  function tok() {
    try { if (window.parent !== window && window.parent.__atqanToken) return window.parent.__atqanToken(); } catch (e) {}
    try { var s = JSON.parse(localStorage.getItem("atqan-sb-session-v1") || "null"); return Promise.resolve(s && s.access_token); } catch (e) { return Promise.resolve(null); }
  }
  function req(path, opt) {
    opt = opt || {};
    return tok().then(function (t) {
      if (!t) throw { code: "unauthenticated", message: "سجّل الدخول بحساب المعلم أولًا." };
      var h = { apikey: KEY, Authorization: "Bearer " + t, "Content-Type": "application/json" };
      for (var k in opt.headers || {}) h[k] = opt.headers[k];
      return fetch(URL + "/rest/v1/" + path, { method: opt.method || "GET", headers: h, body: opt.body }).then(function (r) {
        return r.text().then(function (x) {
          if (!r.ok) throw { code: r.status === 401 || r.status === 403 ? "permission_denied" : "http_" + r.status, message: x };
          return x ? JSON.parse(x) : null;
        });
      });
    });
  }
  var e = encodeURIComponent;
  function q(coll, id) { return "app_docs?app=eq." + e(APP) + "&coll=eq." + e(coll) + (id != null ? "&id=eq." + e(id) : ""); }
  function list(coll) { return req(q(coll) + "&select=id,data&order=id"); }
  function one(coll, id) { return req(q(coll, id) + "&select=id,data").then(function (r) { return r && r[0]; }); }
  function put(coll, id, data) {
    return req("app_docs?on_conflict=owner,app,coll,id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ app: APP, coll: coll, id: String(id), data: data, updated_at: new Date().toISOString() }) });
  }
  var subs = {}, dsubs = {};
  function qsnap(rows) { var d = rows.map(function (r) { return { id: r.id, exists: true, data: function () { return r.data; } }; }); return { docs: d, size: d.length, empty: !d.length, metadata: { fromCache: false }, forEach: function (f) { d.forEach(f); } }; }
  function dsnap(id, r) { return { id: id, exists: !!r, data: function () { return r ? r.data : undefined; }, metadata: { fromCache: false } }; }
  function emit(coll, id) {
    (subs[coll] || []).forEach(function (s) { list(coll).then(function (rows) { s[0](qsnap(rows)); }, s[1]); });
    (dsubs[coll + "/" + id] || []).forEach(function (s) { one(coll, id).then(function (r) { s[0](dsnap(id, r)); }, s[1]); });
  }
  function docRef(coll, id) {
    return {
      id: id,
      set: function (d) { return put(coll, id, JSON.parse(JSON.stringify(d))).then(function () { emit(coll, id); }); },
      update: function (p) { return one(coll, id).then(function (r) { if (!r) throw { code: "not_found", message: "غير موجود" }; var d = r.data || {}; for (var k in p) d[k] = p[k]; return put(coll, id, JSON.parse(JSON.stringify(d))); }).then(function () { emit(coll, id); }); },
      delete: function () { return req(q(coll, id), { method: "DELETE", headers: { Prefer: "return=minimal" } }).then(function () { emit(coll, id); }); },
      get: function () { return one(coll, id).then(function (r) { return dsnap(id, r); }); },
      onSnapshot: function (cb, err) { var k = coll + "/" + id; (dsubs[k] = dsubs[k] || []).push([cb, err || function () {}]); one(coll, id).then(function (r) { cb(dsnap(id, r)); }, err || function () {}); return function () {}; }
    };
  }
  function split(path) { var i = path.lastIndexOf("/"); return [path.slice(0, i), path.slice(i + 1)]; }
  var db = {
    collection: function (coll) {
      return {
        doc: function (id) { return docRef(coll, id == null ? "d" + Date.now().toString(36) : id); },
        add: function (d) { var id = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return docRef(coll, id).set(d).then(function () { return { id: id }; }); },
        get: function () { return list(coll).then(qsnap); },
        onSnapshot: function (cb, err) { (subs[coll] = subs[coll] || []).push([cb, err || function () {}]); list(coll).then(function (rows) { cb(qsnap(rows)); showImport(coll, rows.length); }, err || function () {}); return function () {}; }
      };
    },
    doc: function (path) { var p = split(path); return docRef(p[0], p[1]); }
  };
  var downloads = {
    save: function (o) {
      var b = o.data instanceof Blob ? o.data : new Blob([o.data], { type: /\.html?$/.test(o.filename) ? "text/html" : "application/octet-stream" });
      var a = document.createElement("a"); a.href = URL_.createObjectURL(b); a.download = o.filename || "file"; document.body.appendChild(a); a.click(); a.remove();
      return Promise.resolve();
    }
  };
  var URL_ = window.URL;
  var user = { can: function () { return Promise.resolve(true); } };
  window.claude = { use: function (n) { if (n === "db") return Promise.resolve(db); if (n === "downloads") return Promise.resolve(downloads); if (n === "user") return Promise.resolve(user); return Promise.reject(new Error("unavailable")); } };

  /* استيراد نسخة البيانات المنقولة من كلود عند أول فتح */
  var shown = false;
  function showImport(coll, n) {
    if (shown || n > 0 || (MAIN && coll !== MAIN)) return; shown = true;
    var box = document.createElement("div");
    box.setAttribute("dir", "rtl");
    box.id = "atqan-import"; box.style.cssText = "margin:12px auto;max-width:640px;background:#fffaf0;border:2px solid #b8892a;border-radius:16px;padding:12px 14px;box-shadow:0 6px 18px rgba(0,0,0,.12);font:600 15px Tahoma,sans-serif;color:#17313a;text-align:center";
    box.innerHTML = '<div style="margin-bottom:8px">الملف فارغ. إن كان لديك نسخة بيانات (.json) فاستوردها هنا:</div><label style="display:inline-block;background:#0b6b5c;color:#fff;border-radius:12px;padding:6px 14px;cursor:pointer">📥 استيراد نسخة<input type="file" accept=".json,application/json" style="display:none"></label> <button type="button" style="border:0;background:none;color:#666;cursor:pointer">إغلاق</button><div class="m" style="margin-top:6px;font-size:13px"></div>';
    box.querySelector("button").onclick = function () { box.remove(); };
    box.querySelector("input").onchange = function (ev) {
      var f = ev.target.files[0]; if (!f) return; var m = box.querySelector(".m"); m.textContent = "جارٍ الاستيراد…";
      f.text().then(function (t) {
        var j = JSON.parse(t); if (j.app !== APP) throw new Error("هذه النسخة لملف آخر.");
        var chain = Promise.resolve(); j.docs.forEach(function (d) { chain = chain.then(function () { return put(d.coll, d.id, d.data); }); });
        return chain.then(function () { m.textContent = "تم استيراد " + j.docs.length + " سجلًا."; Object.keys(subs).forEach(function (c) { emit(c, ""); }); setTimeout(function () { box.remove(); }, 2500); });
      }).catch(function (x) { m.textContent = "تعذّر الاستيراد: " + (x.message || x); });
    };
    document.body.insertBefore(box, document.body.firstChild);
  }
})();
