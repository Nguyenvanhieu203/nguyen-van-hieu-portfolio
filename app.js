const D=window.PORTFOLIO_DATA;
let lang=localStorage.getItem("portfolio-lang")||"en";
const T={
en:{navAbout:"About",navExperience:"Experience",navProjects:"Projects",navSkills:"Technologies",navEducation:"Education",navContact:"Contact",eyebrow:"PROFESSIONAL PORTFOLIO",hello:"Hello, I'm",seeWork:"View projects",getInTouch:"Contact me",summary:"Professional Summary",experience:"Work Experience",projects:"Projects",technologies:"Technologies",education:"Education",achievements:"Achievements",responsibilities:"Responsibilities",projectAchievements:"Achievements",role:"Role",team:"Team size",period:"Period",contact:"Contact",footer:"Professional experience · Projects · Technical skills",based:"Based in",email:"Email",phone:"Phone",research:"Research topic"},
vi:{navAbout:"Giới thiệu",navExperience:"Kinh nghiệm",navProjects:"Dự án",navSkills:"Công nghệ",navEducation:"Học vấn",navContact:"Liên hệ",eyebrow:"HỒ SƠ NĂNG LỰC CHUYÊN NGHIỆP",hello:"Xin chào, tôi là",seeWork:"Xem dự án",getInTouch:"Liên hệ",summary:"Tóm tắt chuyên môn",experience:"Kinh nghiệm làm việc",projects:"Dự án",technologies:"Công nghệ",education:"Học vấn",achievements:"Thành tích",responsibilities:"Trách nhiệm",projectAchievements:"Thành tựu",role:"Vai trò",team:"Quy mô nhóm",period:"Thời gian",contact:"Liên hệ",footer:"Kinh nghiệm · Dự án · Kỹ năng chuyên môn",based:"Địa chỉ",email:"Email",phone:"Điện thoại",research:"Đề tài nghiên cứu"}
};
const $=id=>document.getElementById(id);
function list(items){return `<ul class="detail-list">${items.map(x=>`<li>${x}</li>`).join("")}</ul>`}
function chips(items){return `<div class="chips">${items.map(x=>`<span>${x}</span>`).join("")}</div>`}
function render(){
 const t=T[lang];document.documentElement.lang=lang;
 document.querySelectorAll("[data-i]").forEach(n=>{const k=n.dataset.i;if(t[k])n.textContent=t[k]});
 $("lang").textContent=lang==="en"?"VI / EN":"EN / VI";
 $("name").textContent=D.name;$("headline").textContent=D.headline;$("address").textContent=D.address[lang];
 $("summary").textContent=D.summary[lang];
 const e=D.experience;
 $("company").textContent=e.company[lang];$("jobRole").textContent=e.role;$("jobPeriod").textContent=e.period;
 $("jobResponsibilities").innerHTML=list(e.responsibilities[lang]);$("jobTechnologies").innerHTML=chips(e.technologies);
 $("projectGrid").innerHTML=D.projects.map((p,i)=>`<article class="project-card"><div class="project-meta"><span>PROJECT 0${i+1}</span><span>${p.period}</span></div><h3>${p.name}</h3>${p.subtitle?`<p class="subtitle">${p.subtitle}</p>`:""}<div class="project-facts"><span><b>${t.role}:</b> ${p.role}</span>${p.team?`<span><b>${t.team}:</b> ${p.team}</span>`:""}</div><h4>${t.technologies}</h4>${chips(p.stack)}<h4>${t.responsibilities}</h4>${list(p.responsibilities[lang])}${p.achievements[lang].length?`<h4>${t.projectAchievements}</h4>${list(p.achievements[lang])}`:""}</article>`).join("");
 $("skillsGrid").innerHTML=Object.entries(D.skills).map(([k,v])=>`<article class="skill-card"><h3>${k}</h3>${chips(v)}</article>`).join("");
 $("school").textContent=D.education.school[lang];$("degree").textContent=D.education.degree[lang];$("eduPeriod").textContent=D.education.period;
 $("award").textContent=D.achievement[lang];$("research").textContent=D.research[lang];
 $("contactLinks").innerHTML=`<a href="mailto:${D.email}">${t.email}: ${D.email}</a><a href="tel:${D.phone}">${t.phone}: ${D.phone}</a>`+(D.social.github?`<a href="${D.social.github}" target="_blank" rel="noopener">GitHub</a>`:"")+(D.social.linkedin?`<a href="${D.social.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`:"");
}
$("lang").addEventListener("click",()=>{lang=lang==="en"?"vi":"en";localStorage.setItem("portfolio-lang",lang);render()});
$("year").textContent=new Date().getFullYear();render();