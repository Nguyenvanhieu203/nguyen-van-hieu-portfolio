(function () {
  let D = window.PORTFOLIO_DATA;
  // Xem trước bản nháp từ admin.html (index.html?preview)
  const PREVIEW = new URLSearchParams(location.search).has("preview");
  if (PREVIEW) {
    try { const d = JSON.parse(localStorage.getItem("portfolio-admin-draft")); if (d) D = d; } catch (e) {}
    addEventListener("DOMContentLoaded", () => document.body.insertAdjacentHTML("beforeend",
      '<div class="preview-bar">Đang xem bản nháp từ Admin<a href="admin.html">Quay lại sửa</a><a href="index.html">Thoát</a></div>'));
  }
  let lang = localStorage.getItem("portfolio-lang") || "vi";

  const T = {
    vi: {
      navAbout: "Giới thiệu", navExperience: "Kinh nghiệm", navProjects: "Dự án", navSkills: "Kỹ năng",
      navEducation: "Học vấn", navContact: "Liên hệ",
      status: "Đang làm việc tại Vietnam Post", hello: "Xin chào, tôi là",
      seeWork: "Xem dự án", getInTouch: "Liên hệ với tôi",
      aboutTitle: "Giới thiệu", experience: "Kinh nghiệm làm việc", projects: "Dự án tiêu biểu",
      projectsSub: "Các hệ thống tôi đã và đang tham gia xây dựng.",
      skills: "Kỹ năng", education: "Học vấn & giải thưởng",
      role: "Vai trò", team: "Thành viên", client: "Khách hàng", current: "Hiện tại",
      showMore: "Xem chi tiết", showLess: "Thu gọn",
      award: "Giải thưởng", degree: "Bằng cấp",
      contactTitle: "Cùng làm việc nhé!",
      contactText: "Tôi luôn sẵn sàng trao đổi về cơ hội việc làm, dự án hoặc đơn giản là kết nối.",
      email: "Email", phone: "Điện thoại", location: "Địa chỉ", copied: "Đã sao chép!",
      toTop: "Lên đầu trang", members: n => n + " người"
    },
    en: {
      navAbout: "About", navExperience: "Experience", navProjects: "Projects", navSkills: "Skills",
      navEducation: "Education", navContact: "Contact",
      status: "Currently at Vietnam Post", hello: "Hi, I'm",
      seeWork: "View projects", getInTouch: "Get in touch",
      aboutTitle: "About me", experience: "Work experience", projects: "Featured projects",
      projectsSub: "Systems I have built and am building.",
      skills: "Skills", education: "Education & awards",
      role: "Role", team: "Team", client: "Client", current: "Current",
      showMore: "Show details", showLess: "Show less",
      award: "Award", degree: "Degree",
      contactTitle: "Let's work together!",
      contactText: "I'm always open to talking about job opportunities, projects, or just connecting.",
      email: "Email", phone: "Phone", location: "Location", copied: "Copied!",
      toTop: "Back to top", members: n => n + (n === 1 ? " person" : " people")
    }
  };

  const ICONS = {
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    db: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7z"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>'
  };
  const icon = (n, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  const $ = id => document.getElementById(id);
  const L = v => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.vi : v);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const chips = items => `<div class="chips">${items.map(x => `<span>${esc(L(x))}</span>`).join("")}</div>`;
  const list = items => `<ul class="bullets">${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function socialLinks() {
    const s = [];
    if (D.social.github) s.push(`<a href="${D.social.github}" target="_blank" rel="noopener" aria-label="GitHub">${icon("github")}</a>`);
    if (D.social.linkedin) s.push(`<a href="${D.social.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon("linkedin")}</a>`);
    s.push(`<a href="mailto:${D.email}" aria-label="Email">${icon("mail")}</a>`);
    return s.join("");
  }

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i]").forEach(n => { const v = t[n.dataset.i]; if (typeof v === "string") n.textContent = v; });
    document.querySelectorAll("#langBtn [data-l]").forEach(n => n.classList.toggle("on", n.dataset.l === lang));

    $("name").textContent = D.name;
    $("headline").textContent = D.headline;
    $("summary").textContent = L(D.tagline);
    $("heroSocials").innerHTML = socialLinks();

    $("stats").innerHTML = D.stats.map(s => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(L(s.label))}</span></div>`).join("");

    $("aboutText").innerHTML = `<p class="about-lead">${esc(L(D.summary))}</p>` + L(D.about).map(p => `<p>${esc(p)}</p>`).join("");
    $("infoList").innerHTML = [
      ["mail", t.email, `<a href="mailto:${D.email}">${D.email}</a>`],
      ["phone", t.phone, `<a href="tel:${D.phone}">${D.phone}</a>`],
      ["pin", t.location, esc(L(D.address))],
      ["building", "Vietnam Post", ".NET Developer"]
    ].map(([i, k, v]) => `<li>${icon(i)}<div><small>${k}</small><span>${v}</span></div></li>`).join("");

    $("timeline").innerHTML = D.experience.map(e => `
      <li class="tl-item reveal ${e.current ? "is-current" : ""}">
        <span class="tl-dot"></span>
        <div class="card tl-card">
          <div class="tl-head">
            <div>
              <h3>${esc(L(e.role))}</h3>
              <p class="muted">${icon("building")} ${esc(L(e.company))}</p>
            </div>
            <span class="badge ${e.current ? "badge-live" : ""}">${esc(L(e.period))}</span>
          </div>
          ${list(L(e.points))}
          ${chips(e.stack)}
        </div>
      </li>`).join("");

    $("projectGrid").innerHTML = D.projects.map((p, i) => `
      <article class="card project reveal ${p.featured ? "featured" : ""}">
        <div class="project-top">
          <span class="pnum">${String(i + 1).padStart(2, "0")}</span>
          <span class="badge">${esc(L(p.period))}</span>
        </div>
        <h3>${esc(L(p.name))}</h3>
        <p class="pdesc">${esc(L(p.desc))}</p>
        <div class="pmeta">
          <span>${icon("user")} ${esc(p.role)}</span>
          <span>${icon("users")} ${esc(t.members(p.team))}</span>
          <span>${icon("building")} ${esc(L(p.client))}</span>
        </div>
        ${chips(p.stack)}
        <details>
          <summary><span class="more">${t.showMore}</span><span class="less">${t.showLess}</span></summary>
          ${list(L(p.points))}
        </details>
      </article>`).join("");

    $("skillsGrid").innerHTML = D.skills.map(s => `
      <article class="card skill reveal">
        <div class="skill-head"><span class="skill-ic">${icon(s.icon)}</span><h3>${esc(L(s.title))}</h3></div>
        ${s.note ? `<p class="muted small">${esc(L(s.note))}</p>` : ""}
        ${chips(s.items)}
      </article>`).join("");

    const ed = D.education, aw = D.award;
    $("eduGrid").innerHTML = `
      <article class="card edu reveal">
        <span class="skill-ic">${icon("grad")}</span>
        <div><span class="badge">${esc(ed.period)}</span><h3>${esc(L(ed.school))}</h3>
        <p>${esc(L(ed.degree))}</p><p class="muted">${esc(L(ed.grade))}</p></div>
      </article>
      <article class="card edu reveal">
        <span class="skill-ic gold">${icon("trophy")}</span>
        <div><span class="badge">${esc(aw.year)}</span><h3>${esc(L(aw.title))}</h3>
        <p class="muted">${esc(L(aw.detail))}</p></div>
      </article>`;

    $("contactLinks").innerHTML = `
      <div class="contact-item"><a href="mailto:${D.email}">${icon("mail")}<span>${D.email}</span></a>
        <button class="copy" data-copy="${D.email}" aria-label="Copy">${icon("copy")}</button></div>
      <div class="contact-item"><a href="tel:${D.phone}">${icon("phone")}<span>${D.phone}</span></a>
        <button class="copy" data-copy="${D.phone}" aria-label="Copy">${icon("copy")}</button></div>
      ${D.social.github ? `<div class="contact-item"><a href="${D.social.github}" target="_blank" rel="noopener">${icon("github")}<span>GitHub</span>${icon("arrow", "ext")}</a></div>` : ""}
      ${D.social.linkedin ? `<div class="contact-item"><a href="${D.social.linkedin}" target="_blank" rel="noopener">${icon("linkedin")}<span>LinkedIn</span>${icon("arrow", "ext")}</a></div>` : ""}`;

    observeReveal();
  }

  // Reveal on scroll
  let io;
  function observeReveal() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(e => e.classList.add("in")); return;
    }
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(e => io.observe(e));
  }

  // Active nav link
  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

  // Nav shadow on scroll
  const nav = $("nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

  // Mobile menu
  const menuBtn = $("menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  links.forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }));

  // Language
  $("langBtn").addEventListener("click", () => { lang = lang === "vi" ? "en" : "vi"; localStorage.setItem("portfolio-lang", lang); render(); });

  // Theme
  $("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  });

  // Copy buttons
  document.addEventListener("click", e => {
    const b = e.target.closest(".copy");
    if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => {
      b.classList.add("done"); b.setAttribute("data-tip", T[lang].copied);
      setTimeout(() => b.classList.remove("done"), 1500);
    });
  });

  $("year").textContent = new Date().getFullYear();
  render();
})();
