(function () {
  "use strict";
  const DRAFT_KEY = "portfolio-admin-draft";
  const clone = o => JSON.parse(JSON.stringify(o));
  let ORIGINAL = clone(window.PORTFOLIO_DATA || {});

  let state = loadDraft() || clone(ORIGINAL);
  let current = location.hash.slice(1) || "general";

  /* ---------- Schema ---------- */
  const ICON_OPTIONS = [["server", "Máy chủ"], ["layout", "Giao diện"], ["db", "Cơ sở dữ liệu"], ["cloud", "Cloud"], ["tool", "Công cụ"]];

  const SECTIONS = {
    general: {
      title: "Thông tin chung", icon: "user",
      groups: [
        { title: "Cá nhân", fields: [
          { k: "name", t: "text", label: "Họ tên", half: true },
          { k: "headline", t: "text", label: "Chức danh", half: true },
          { k: "email", t: "text", label: "Email", type: "email", half: true },
          { k: "phone", t: "text", label: "Điện thoại", half: true },
          { k: "address", t: "bi", label: "Địa chỉ" }
        ] },
        { title: "Mạng xã hội", fields: [
          { k: "social.github", t: "text", label: "GitHub URL", ph: "https://github.com/..." },
          { k: "social.linkedin", t: "text", label: "LinkedIn URL", ph: "https://www.linkedin.com/in/..." }
        ] },
        { title: "Giới thiệu", fields: [
          { k: "tagline", t: "biarea", label: "Câu giới thiệu ngắn (đầu trang)" },
          { k: "summary", t: "biarea", label: "Tóm tắt (mục Giới thiệu)" },
          { k: "about", t: "bilines", label: "Các đoạn giới thiệu thêm", hint: "Mỗi dòng là một đoạn" }
        ] }
      ]
    },
    stats: {
      title: "Số liệu nổi bật", icon: "chart", list: "stats", itemName: "số liệu",
      itemTitle: it => `${it.value || "?"} · ${L(it.label) || ""}`,
      blank: () => ({ value: "", label: { vi: "", en: "" } }),
      fields: [
        { k: "value", t: "text", label: "Giá trị", ph: "VD: 2+" },
        { k: "label", t: "bi", label: "Nhãn" }
      ]
    },
    experience: {
      title: "Kinh nghiệm", icon: "briefcase", list: "experience", itemName: "kinh nghiệm",
      itemTitle: it => `${L(it.role) || "Vị trí mới"} — ${L(it.period) || ""}`,
      blank: () => ({ company: { vi: "", en: "" }, role: { vi: "", en: "" }, period: { vi: "", en: "" }, current: false, stack: [], points: { vi: [], en: [] } }),
      fields: [
        { k: "role", t: "bi", label: "Vị trí" },
        { k: "company", t: "bi", label: "Công ty" },
        { k: "period", t: "bi", label: "Thời gian", ph: "07/2025 — Nay" },
        { k: "current", t: "bool", label: "Đang làm ở đây" },
        { k: "stack", t: "tags", label: "Công nghệ" },
        { k: "points", t: "bilines", label: "Công việc", hint: "Mỗi dòng là một gạch đầu dòng" }
      ]
    },
    projects: {
      title: "Dự án", icon: "folder", list: "projects", itemName: "dự án",
      itemTitle: it => `${L(it.name) || "Dự án mới"} — ${L(it.period) || ""}`,
      blank: () => ({ name: { vi: "", en: "" }, period: { vi: "", en: "" }, client: { vi: "", en: "" }, role: "", team: 1, featured: false, desc: { vi: "", en: "" }, stack: [], points: { vi: [], en: [] } }),
      fields: [
        { k: "name", t: "bi", label: "Tên dự án" },
        { k: "period", t: "bi", label: "Thời gian" },
        { k: "client", t: "bi", label: "Khách hàng" },
        { k: "role", t: "text", label: "Vai trò", half: true },
        { k: "team", t: "num", label: "Số thành viên", half: true },
        { k: "desc", t: "biarea", label: "Mô tả" },
        { k: "stack", t: "tags", label: "Công nghệ" },
        { k: "points", t: "bilines", label: "Công việc đã làm", hint: "Mỗi dòng là một gạch đầu dòng" }
      ]
    },
    skills: {
      title: "Kỹ năng", icon: "spark", list: "skills", itemName: "nhóm kỹ năng",
      itemTitle: it => L(it.title) || "Nhóm mới",
      blank: () => ({ key: "group" + Date.now(), icon: "tool", title: { vi: "", en: "" }, items: [] }),
      fields: [
        { k: "title", t: "bi", label: "Tên nhóm" },
        { k: "icon", t: "select", label: "Biểu tượng", options: ICON_OPTIONS, half: true },
        { k: "note", t: "bi", label: "Ghi chú (không bắt buộc)" },
        { k: "items", t: "tags", label: "Kỹ năng", hint: "Gõ “tiếng Việt | English” nếu muốn khác nhau theo ngôn ngữ" }
      ]
    },
    education: {
      title: "Học vấn & giải thưởng", icon: "grad",
      groups: [
        { title: "Học vấn", fields: [
          { k: "education.school", t: "bi", label: "Trường" },
          { k: "education.degree", t: "bi", label: "Bằng cấp" },
          { k: "education.grade", t: "bi", label: "Xếp loại" },
          { k: "education.period", t: "text", label: "Thời gian" }
        ] },
        { title: "Giải thưởng", fields: [
          { k: "award.year", t: "text", label: "Năm" },
          { k: "award.title", t: "bi", label: "Tên giải" },
          { k: "award.detail", t: "bi", label: "Chi tiết" }
        ] }
      ]
    },
    json: { title: "JSON nâng cao", icon: "code" }
  };

  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    spark: '<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'
  };
  const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  /* ---------- Helpers ---------- */
  const $ = id => document.getElementById(id);
  const L = v => (v && typeof v === "object" && !Array.isArray(v) ? (v.vi || v.en || "") : (v || ""));
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const getPath = (obj, path) => path.reduce((o, k) => (o == null ? undefined : o[k]), obj);
  function setPath(obj, path, val) {
    let o = obj;
    for (let i = 0; i < path.length - 1; i++) { if (o[path[i]] == null || typeof o[path[i]] !== "object") o[path[i]] = {}; o = o[path[i]]; }
    o[path[path.length - 1]] = val;
  }
  const asBi = v => (v && typeof v === "object" && !Array.isArray(v) ? { vi: v.vi ?? "", en: v.en ?? "" } : { vi: v ?? "", en: v ?? "" });
  function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  function loadDraft() { try { return JSON.parse(localStorage.getItem(DRAFT_KEY)); } catch { return null; } }
  let saveTimer;
  function changed() {
    $("saveState").textContent = "Đang lưu nháp…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
      updateSaveState();
    }, 300);
  }
  function updateSaveState() {
    const dirty = JSON.stringify(state) !== JSON.stringify(ORIGINAL);
    $("saveState").textContent = dirty ? "Có thay đổi chưa lưu lên web (đã lưu nháp trong trình duyệt)" : "Đã khớp với nội dung trên web";
    $("saveState").classList.toggle("dirty", dirty);
  }
  function toast(msg) {
    const t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Field renderers ---------- */
  function fieldEl(f, base) {
    const path = base.concat(f.k.split("."));
    const val = getPath(state, path);
    const id = "f_" + path.join("_");
    const wrap = el(`<div class="field ${f.half ? "half" : ""} ${["bi", "biarea", "bilines"].includes(f.t) ? "wide" : ""}"></div>`);
    const label = `<label for="${id}">${esc(f.label)}${f.hint ? `<small>${esc(f.hint)}</small>` : ""}</label>`;

    if (f.t === "text" || f.t === "num") {
      wrap.innerHTML = label + `<input id="${id}" type="${f.t === "num" ? "number" : (f.type || "text")}" min="0" value="${esc(val)}" placeholder="${esc(f.ph || "")}">`;
      wrap.querySelector("input").addEventListener("input", e => { setPath(state, path, f.t === "num" ? Number(e.target.value) : e.target.value); changed(); refreshTitles(); });
    } else if (f.t === "bool") {
      wrap.classList.add("bool");
      wrap.innerHTML = `<label class="switch"><input type="checkbox" ${val ? "checked" : ""}><span></span>${esc(f.label)}</label>`;
      wrap.querySelector("input").addEventListener("change", e => { setPath(state, path, e.target.checked); changed(); });
    } else if (f.t === "select") {
      wrap.innerHTML = label + `<select id="${id}">${f.options.map(([v, n]) => `<option value="${v}" ${v === val ? "selected" : ""}>${n}</option>`).join("")}</select>`;
      wrap.querySelector("select").addEventListener("change", e => { setPath(state, path, e.target.value); changed(); });
    } else if (f.t === "bi" || f.t === "biarea" || f.t === "bilines") {
      let bi;
      if (f.t === "bilines") bi = { vi: (val && val.vi || []).join("\n"), en: (val && val.en || []).join("\n") };
      else bi = asBi(val);
      const input = (lang) => f.t === "bi"
        ? `<input id="${id}_${lang}" value="${esc(bi[lang])}" placeholder="${esc(f.ph || "")}">`
        : `<textarea id="${id}_${lang}" rows="${f.t === "bilines" ? 5 : 3}">${esc(bi[lang])}</textarea>`;
      wrap.innerHTML = label + `<div class="bi">
        <div class="bi-col"><span class="flag">VI</span>${input("vi")}</div>
        <div class="bi-col"><span class="flag">EN</span>${input("en")}</div></div>`;
      const isEmpty = v => v == null || v === "" || (typeof v === "object" && !v.vi && !v.en);
      ["vi", "en"].forEach(lang => {
        wrap.querySelector(`#${CSS.escape(id + "_" + lang)}`).addEventListener("input", e => {
          let cur = getPath(state, path);
          if (f.t === "bilines") {
            cur = { vi: (cur && cur.vi) || [], en: (cur && cur.en) || [] };
            cur[lang] = e.target.value.split("\n").map(s => s.trim()).filter(Boolean);
          } else {
            cur = asBi(cur); cur[lang] = e.target.value;
          }
          if (f.k === "note" && isEmpty(cur)) { const parent = getPath(state, path.slice(0, -1)); delete parent.note; }
          else setPath(state, path, cur);
          changed(); refreshTitles();
        });
        if (f.t !== "bi") autoGrow(wrap.querySelector(`#${CSS.escape(id + "_" + lang)}`));
      });
    } else if (f.t === "tags") {
      wrap.classList.add("wide");
      wrap.innerHTML = label + `<div class="tags" tabindex="-1"><input id="${id}" placeholder="Gõ rồi nhấn Enter…"></div>`;
      const box = wrap.querySelector(".tags"), inp = box.querySelector("input");
      const list = () => getPath(state, path) || [];
      const draw = () => {
        box.querySelectorAll(".tag").forEach(n => n.remove());
        list().forEach((t, i) => {
          const txt = typeof t === "object" ? `${t.vi} | ${t.en}` : t;
          const tag = el(`<span class="tag" draggable="true">${esc(txt)}<button type="button" aria-label="Xoá">×</button></span>`);
          tag.querySelector("button").onclick = () => { const a = list(); a.splice(i, 1); setPath(state, path, a); changed(); draw(); };
          tag.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", i); tag.classList.add("drag"); });
          tag.addEventListener("dragend", () => tag.classList.remove("drag"));
          tag.addEventListener("dragover", e => e.preventDefault());
          tag.addEventListener("drop", e => {
            e.preventDefault(); const from = +e.dataTransfer.getData("text/plain"); const a = list();
            const [m] = a.splice(from, 1); a.splice(i, 0, m); setPath(state, path, a); changed(); draw();
          });
          box.insertBefore(tag, inp);
        });
      };
      const add = () => {
        const raw = inp.value.trim(); if (!raw) return;
        const parts = raw.split(",").map(s => s.trim()).filter(Boolean);
        const a = list().slice();
        parts.forEach(p => {
          if (p.includes("|")) { const [vi, en] = p.split("|").map(s => s.trim()); a.push({ vi, en: en || vi }); }
          else a.push(p);
        });
        setPath(state, path, a); inp.value = ""; changed(); draw();
      };
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); }
        else if (e.key === "Backspace" && !inp.value && list().length) { const a = list(); a.pop(); setPath(state, path, a); changed(); draw(); }
      });
      inp.addEventListener("blur", add);
      box.addEventListener("click", e => { if (e.target === box) inp.focus(); });
      draw();
    }
    return wrap;
  }

  function autoGrow(ta) {
    const fit = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; };
    ta.addEventListener("input", fit); requestAnimationFrame(fit);
  }

  /* ---------- Section renderers ---------- */
  function renderNav() {
    $("sideNav").innerHTML = Object.entries(SECTIONS).map(([k, s]) => {
      const count = s.list ? `<span class="count">${(state[s.list] || []).length}</span>` : "";
      return `<a href="#${k}" class="${k === current ? "active" : ""}">${icon(s.icon)}<span>${s.title}</span>${count}</a>`;
    }).join("");
    const a = $("sideNav").querySelector(".active");
    if (a && matchMedia("(max-width: 900px)").matches) a.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function render() {
    const s = SECTIONS[current] || SECTIONS.general;
    $("pageTitle").textContent = s.title;
    renderNav();
    const ed = $("editor"); ed.innerHTML = "";
    if (current === "json") return renderJson(ed);
    if (s.groups) {
      s.groups.forEach(g => {
        const card = el(`<section class="acard"><h2>${esc(g.title)}</h2><div class="fields"></div></section>`);
        g.fields.forEach(f => card.querySelector(".fields").appendChild(fieldEl(f, [])));
        ed.appendChild(card);
      });
    } else if (s.list) {
      const items = state[s.list] = state[s.list] || [];
      items.forEach((it, i) => ed.appendChild(itemCard(s, it, i, items.length)));
      const add = el(`<button class="add-btn">+ Thêm ${esc(s.itemName)}</button>`);
      add.onclick = () => { items.push(s.blank()); changed(); render(); openIndex = items.length - 1; openItem(); };
      ed.appendChild(add);
    }
  }

  let openIndex = -1;
  function openItem() {
    const cards = document.querySelectorAll(".item");
    const c = cards[openIndex]; if (!c) return;
    c.open = true; c.scrollIntoView({ behavior: "smooth", block: "start" });
    const first = c.querySelector("input,textarea"); first && first.focus({ preventScroll: true });
  }

  function itemCard(s, it, i, n) {
    const featured = s.list === "projects";
    const d = el(`<details class="acard item">
      <summary>
        <span class="inum">${String(i + 1).padStart(2, "0")}</span>
        <span class="ititle" data-i="${i}">${esc(s.itemTitle(it))}</span>
        <span class="iactions">
          ${featured ? `<button type="button" class="ib star ${it.featured ? "on" : ""}" title="Đánh dấu nổi bật">${icon("star")}</button>` : ""}
          <button type="button" class="ib" title="Lên" ${i === 0 ? "disabled" : ""}>${icon("up")}</button>
          <button type="button" class="ib" title="Xuống" ${i === n - 1 ? "disabled" : ""}>${icon("down")}</button>
          <button type="button" class="ib" title="Nhân bản">${icon("copy")}</button>
          <button type="button" class="ib del" title="Xoá">${icon("trash")}</button>
        </span>
      </summary>
      <div class="fields"></div>
    </details>`);
    if (i === openIndex) d.open = true;
    s.fields.forEach(f => d.querySelector(".fields").appendChild(fieldEl(f, [s.list, i])));
    const items = state[s.list];
    const btn = t => d.querySelector(`.ib[title="${t}"]`);
    const stop = fn => e => { e.preventDefault(); e.stopPropagation(); fn(); };
    const move = to => { const [m] = items.splice(i, 1); items.splice(to, 0, m); openIndex = d.open ? to : -1; changed(); render(); };
    btn("Lên").onclick = stop(() => move(i - 1));
    btn("Xuống").onclick = stop(() => move(i + 1));
    btn("Nhân bản").onclick = stop(() => { items.splice(i + 1, 0, clone(it)); openIndex = i + 1; changed(); render(); toast("Đã nhân bản"); });
    btn("Xoá").onclick = stop(() => {
      if (!confirm(`Xoá “${s.itemTitle(it)}”?`)) return;
      items.splice(i, 1); openIndex = -1; changed(); render(); toast("Đã xoá");
    });
    if (featured) btn("Đánh dấu nổi bật").onclick = stop(() => { it.featured = !it.featured; changed(); render(); });
    d.addEventListener("toggle", () => { if (d.open) openIndex = i; });
    return d;
  }

  function refreshTitles() {
    const s = SECTIONS[current];
    if (!s || !s.list) return;
    document.querySelectorAll(".ititle").forEach(n => { const it = state[s.list][+n.dataset.i]; if (it) n.textContent = s.itemTitle(it); });
  }

  function renderJson(ed) {
    const card = el(`<section class="acard"><h2>Sửa trực tiếp JSON</h2>
      <p class="muted small">Dành cho chỉnh sửa nâng cao. Bấm “Áp dụng” để lưu vào bản nháp.</p>
      <textarea class="json" spellcheck="false"></textarea>
      <div class="json-actions"><span class="json-err" id="jsonErr"></span><button class="abtn primary">Áp dụng</button></div></section>`);
    const ta = card.querySelector("textarea");
    ta.value = JSON.stringify(state, null, 2);
    card.querySelector("button").onclick = () => {
      try { state = JSON.parse(ta.value); changed(); $("jsonErr").textContent = ""; toast("Đã áp dụng JSON"); renderNav(); }
      catch (e) { $("jsonErr").textContent = "Lỗi JSON: " + e.message; }
    };
    ed.appendChild(card);
  }

  /* ---------- Import / export ---------- */
  function serialize() {
    return "// Nội dung website — chỉnh sửa bằng admin.html hoặc trực tiếp tại đây (định dạng JSON).\n" +
      "window.PORTFOLIO_DATA = " + JSON.stringify(state, null, 2) + ";\n";
  }
  $("exportBtn").onclick = () => {
    const blob = new Blob([serialize()], { type: "text/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "data.js"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Đã tải data.js về máy");
  };
  $("importBtn").onclick = () => $("fileInput").click();
  $("fileInput").onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    const text = await file.text();
    try {
      state = parseDataJs(text); changed(); render(); toast("Đã nhập " + file.name);
    } catch { toast("Không đọc được file. Cần file data.js do admin xuất ra hoặc file JSON"); }
    e.target.value = "";
  };
  $("resetBtn").onclick = () => {
    if (!confirm("Bỏ toàn bộ bản nháp và quay về nội dung đang có trên web?")) return;
    localStorage.removeItem(DRAFT_KEY); state = clone(ORIGINAL); render(); updateSaveState(); toast("Đã huỷ bản nháp");
  };
  $("previewBtn").addEventListener("click", () => localStorage.setItem(DRAFT_KEY, JSON.stringify(state)));

  /* ---------- GitHub: đăng nhập & lưu lên web ---------- */
  const CFG_KEY = "portfolio-admin-gh", TOKEN_KEY = "portfolio-admin-token";
  const DEFAULT_CFG = { repo: "Nguyenvanhieu203/nguyen-van-hieu-portfolio", branch: "master", path: "data.js" };
  let cfg = Object.assign({}, DEFAULT_CFG, (() => { try { return JSON.parse(localStorage.getItem(CFG_KEY)); } catch { return null; } })());
  let token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || "";
  let ghUser = null, afterLogin = null, busy = false;

  function parseDataJs(text) { return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)); }
  const b64enc = s => { const b = new TextEncoder().encode(s); let bin = ""; for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(bin); };
  const b64dec = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));
  const contentsUrl = () => `/repos/${cfg.repo}/contents/${cfg.path.split("/").map(encodeURIComponent).join("/")}`;

  async function gh(path, opts = {}) {
    const r = await fetch("https://api.github.com" + path, Object.assign({}, opts, {
      cache: "no-store",
      headers: Object.assign({ Accept: "application/vnd.github+json", Authorization: "Bearer " + token, "X-GitHub-Api-Version": "2022-11-28" }, opts.headers || {})
    }));
    const body = r.status === 204 ? null : await r.json().catch(() => null);
    if (!r.ok) { const e = new Error((body && body.message) || "HTTP " + r.status); e.status = r.status; throw e; }
    return body;
  }
  function ghError(e) {
    if (e.status === 401) return "Token không hợp lệ hoặc đã hết hạn.";
    if (e.status === 403) return "Token không đủ quyền (cần Contents: Read and write cho repo này).";
    if (e.status === 404) return `Không tìm thấy repo “${cfg.repo}” (hoặc token không được cấp quyền vào repo này).`;
    if (e.status === 409) return "Nội dung trên GitHub vừa thay đổi. Thử lưu lại lần nữa.";
    if (e instanceof TypeError) return "Không kết nối được GitHub. Kiểm tra mạng.";
    return e.message;
  }

  async function fetchRemote() {
    const f = await gh(`${contentsUrl()}?ref=${encodeURIComponent(cfg.branch)}`);
    return { sha: f.sha, data: parseDataJs(b64dec(f.content)) };
  }

  async function connect(silent) {
    const [user, repo] = await Promise.all([gh("/user"), gh(`/repos/${cfg.repo}`)]);
    if (repo.permissions && !repo.permissions.push) { const e = new Error("Tài khoản này không có quyền ghi vào repo."); throw e; }
    ghUser = user;
    renderAccount();
    // Lấy nội dung mới nhất đang có trên web
    try {
      const remote = await fetchRemote();
      const hadDraft = !!loadDraft() && JSON.stringify(state) !== JSON.stringify(ORIGINAL);
      ORIGINAL = remote.data;
      if (!hadDraft) { state = clone(remote.data); localStorage.removeItem(DRAFT_KEY); render(); }
      else if (!silent) toast("Đang giữ bản nháp của bạn. Bấm “Huỷ nháp” để lấy bản mới nhất trên web");
      updateSaveState();
    } catch (e) { if (e.status !== 404 && !(e instanceof SyntaxError)) throw e; }
  }

  function renderAccount() {
    const a = $("account");
    if (ghUser) {
      a.innerHTML = `<img src="${esc(ghUser.avatar_url)}" alt=""><div><b>${esc(ghUser.login)}</b><small>${esc(cfg.repo.split("/")[1] || cfg.repo)} · ${esc(cfg.branch)}</small></div><button class="ib" id="logoutBtn" title="Đăng xuất"><svg class="ic" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></button>`;
      $("logoutBtn").onclick = logout;
    } else {
      a.innerHTML = `<button class="abtn ghost block" id="loginBtn">Đăng nhập GitHub</button>`;
      $("loginBtn").onclick = () => openLogin();
    }
  }
  function logout() {
    token = ""; ghUser = null;
    localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY);
    renderAccount(); toast("Đã đăng xuất");
  }
  function openLogin(then) {
    afterLogin = then || null;
    $("loginErr").textContent = "";
    $("cfgRepo").value = cfg.repo; $("cfgBranch").value = cfg.branch;
    $("loginModal").hidden = false;
    setTimeout(() => $("tokenInput").focus(), 50);
  }
  function closeLogin() { $("loginModal").hidden = true; afterLogin = null; }
  $("loginModal").addEventListener("click", e => { if (e.target.id === "loginModal" || e.target.closest("[data-close]")) closeLogin(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !$("loginModal").hidden) closeLogin(); });

  $("loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    const btn = $("loginSubmit");
    cfg.repo = $("cfgRepo").value.trim().replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "") || DEFAULT_CFG.repo;
    cfg.branch = $("cfgBranch").value.trim() || DEFAULT_CFG.branch;
    token = $("tokenInput").value.trim();
    btn.disabled = true; btn.textContent = "Đang kiểm tra…"; $("loginErr").textContent = "";
    try {
      await connect(false);
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
      ($("rememberInput").checked ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
      $("tokenInput").value = "";
      const next = afterLogin; closeLogin();
      toast("Đã đăng nhập: " + ghUser.login);
      if (next) next();
    } catch (err) {
      token = ""; ghUser = null; renderAccount();
      $("loginErr").textContent = ghError(err);
    } finally { btn.disabled = false; btn.textContent = "Đăng nhập"; }
  });

  async function publish() {
    if (busy) return;
    if (!ghUser) return openLogin(publish);
    clearTimeout(saveTimer);
    if (JSON.stringify(state) === JSON.stringify(ORIGINAL)) return toast("Không có thay đổi nào để lưu");
    const btn = $("publishBtn");
    busy = true; btn.disabled = true; btn.textContent = "Đang lưu…";
    try {
      let sha;
      try { sha = (await gh(`${contentsUrl()}?ref=${encodeURIComponent(cfg.branch)}`)).sha; } catch (e) { if (e.status !== 404) throw e; }
      const res = await gh(contentsUrl(), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: "Cập nhật nội dung qua trang admin", content: b64enc(serialize()), sha, branch: cfg.branch })
      });
      ORIGINAL = clone(state);
      localStorage.removeItem(DRAFT_KEY);
      updateSaveState();
      const time = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      $("saveState").innerHTML = `Đã lưu lên web lúc ${time} · website cập nhật sau 1–2 phút · <a href="${esc(res.commit.html_url)}" target="_blank" rel="noopener">xem commit</a>`;
      toast("Đã lưu lên web!");
    } catch (e) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
      if (e.status === 401) { logout(); openLogin(publish); $("loginErr").textContent = ghError(e); }
      else toast("Lỗi: " + ghError(e));
    } finally { busy = false; btn.disabled = false; btn.textContent = "Lưu lên web"; }
  }
  $("publishBtn").onclick = publish;

  renderAccount();
  if (token) connect(true).catch(e => { if (e.status === 401) logout(); toast("GitHub: " + ghError(e)); });

  /* ---------- Misc ---------- */
  $("themeBtn").onclick = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; localStorage.setItem("portfolio-theme", next);
  };
  if (localStorage.getItem("admin-help-hidden")) $("help").hidden = true;
  $("helpX").onclick = () => { $("help").hidden = true; localStorage.setItem("admin-help-hidden", "1"); };
  addEventListener("hashchange", () => { current = location.hash.slice(1) || "general"; openIndex = -1; render(); scrollTo(0, 0); });
  addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); (e.shiftKey ? $("exportBtn") : $("publishBtn")).click(); }
  });

  render();
  updateSaveState();
})();
