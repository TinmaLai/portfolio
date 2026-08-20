/**
 * dialog.js — Dialog/Modal system
 * Handles opening, closing, typewriter effect, and rendering section content.
 */

import { CONTENT } from "../data/content.js";
import { spawnParticles } from "../utils/helpers.js";

const overlay  = document.getElementById("dialog-overlay");
const iconEl   = document.getElementById("dialog-icon");
const titleEl  = document.getElementById("dialog-title");
const bodyEl   = document.getElementById("dialog-body");
const closeBtn = document.getElementById("dialog-close");

let _onClose = null;
let _twTimer = null;

// ── Public API ─────────────────────────────────────────────────────────────

/** Open dialog for a given section key */
export function openDialog(section, onClose) {
  _onClose = onClose || null;
  clearTypewriter();

  const cfg = DIALOG_CONFIG[section];
  if (!cfg) return;

  iconEl.textContent  = cfg.icon;
  titleEl.textContent = cfg.title;
  bodyEl.innerHTML    = "";

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  // Spawn particles at screen center on open
  spawnParticles(window.innerWidth / 2, window.innerHeight / 2, 12);

  // Render content after animation starts
  setTimeout(() => cfg.render(bodyEl), 80);

  markVisited(section);
}

export function closeDialog() {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
  clearTypewriter();
  if (_onClose) { _onClose(); _onClose = null; }
}

export function isDialogOpen() {
  return overlay.classList.contains("active");
}

// ── Event listeners ────────────────────────────────────────────────────────
closeBtn.addEventListener("click", closeDialog);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeDialog();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isDialogOpen()) closeDialog();
});

// ── Typewriter helper ──────────────────────────────────────────────────────
function typewriter(el, text, speed = 18) {
  clearTypewriter();
  el.innerHTML = "";
  const cursor = document.createElement("span");
  cursor.className = "tw-cursor";
  el.appendChild(cursor);
  let i = 0;
  _twTimer = setInterval(() => {
    if (i < text.length) {
      cursor.insertAdjacentText("beforebegin", text[i++]);
    } else {
      clearTypewriter();
      cursor.remove();
    }
  }, speed);
}

function clearTypewriter() {
  if (_twTimer) { clearInterval(_twTimer); _twTimer = null; }
}

// ── Progress tracking ──────────────────────────────────────────────────────
function markVisited(section) {
  const dot = document.querySelector(`.progress-dot[data-section="${section}"]`);
  if (dot) dot.classList.add("visited");
  const visited = JSON.parse(localStorage.getItem("portfolio_visited") || "[]");
  if (!visited.includes(section)) {
    visited.push(section);
    localStorage.setItem("portfolio_visited", JSON.stringify(visited));
  }
}

/** Restore visited-section dots from localStorage on scene load */
export function restoreProgress() {
  const visited = JSON.parse(localStorage.getItem("portfolio_visited") || "[]");
  visited.forEach(s => {
    const dot = document.querySelector(`.progress-dot[data-section="${s}"]`);
    if (dot) dot.classList.add("visited");
  });
}


// ── Section renderers ──────────────────────────────────────────────────────

function renderAbout(body) {
  const d = CONTENT.about;
  body.innerHTML = `
    <div class="about-grid">
      <div class="about-avatar">${d.avatar}</div>
      <div class="about-info">
        <h2>${d.name}</h2>
        <div class="about-title">${d.title}</div>
        ${d.available ? `<div class="tag" style="display:inline-block;margin-bottom:10px;color:#4ade80;border-color:rgba(74,222,128,0.4);background:rgba(74,222,128,0.1)">✦ Open to Work</div>` : ""}
        <div class="about-bio" id="tw-bio"></div>
        <div class="about-links"><span class="tag">📍 ${d.location}</span></div>
      </div>
    </div>`;
  typewriter(document.getElementById("tw-bio"), d.bio, 14);
}

function renderSkills(body) {
  const grid = document.createElement("div");
  grid.className = "skills-grid";
  CONTENT.skills.forEach(cat => {
    const col = document.createElement("div");
    col.className = "skill-category";
    col.innerHTML = `<h3>${cat.category}</h3>`;
    cat.items.forEach(skill => {
      col.innerHTML += `
        <div class="skill-item">
          <label><span>${skill.name}</span><span>${skill.level}%</span></label>
          <div class="skill-bar"><div class="skill-bar-fill" data-level="${skill.level}"></div></div>
        </div>`;
    });
    grid.appendChild(col);
  });
  body.appendChild(grid);
  // Animate bars after paint
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll(".skill-bar-fill").forEach(bar => {
      bar.style.width = bar.dataset.level + "%";
    });
  }));
}

function renderProjects(body) {
  const grid = document.createElement("div");
  grid.className = "projects-grid";
  CONTENT.projects.forEach(p => {
    grid.innerHTML += `
      <div class="project-card">
        <div class="project-emoji">${p.emoji}</div>
        <div class="project-name">${p.name}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="project-links">
          ${p.demo !== "#" ? `<a class="btn-link primary" href="${p.demo}" target="_blank" rel="noopener">🔗 Demo</a>` : ""}
          <a class="btn-link" href="${p.github}" target="_blank" rel="noopener">🐙 GitHub</a>
        </div>
      </div>`;
  });
  body.appendChild(grid);
}

function renderExperience(body) {
  const tl = document.createElement("div");
  tl.className = "exp-timeline";
  CONTENT.experience.forEach(exp => {
    tl.innerHTML += `
      <div class="exp-item">
        <div class="exp-role">${exp.role}</div>
        <div class="exp-company">${exp.company}</div>
        <div class="exp-period">📅 ${exp.period}</div>
        <div class="exp-desc">${exp.desc}</div>
        <div class="exp-tags">${exp.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </div>`;
  });
  body.appendChild(tl);
}

function renderContact(body) {
  const d = CONTENT.contact;
  body.innerHTML = `
    <div class="contact-intro" id="tw-contact"></div>
    <div class="contact-grid">
      ${d.links.map(l => `
        <a class="contact-item" href="${l.href}" ${l.download ? "download" : 'target="_blank" rel="noopener"'}>
          <span class="contact-icon">${l.icon}</span>
          <div class="contact-info">
            <label>${l.label}</label>
            <span>${l.value}</span>
          </div>
        </a>`).join("")}
    </div>`;
  typewriter(document.getElementById("tw-contact"), d.intro, 16);
}

// ── Dialog config map ──────────────────────────────────────────────────────
const DIALOG_CONFIG = {
  about:      { icon: "🧑‍💻", title: "ABOUT ME",           render: renderAbout      },
  skills:     { icon: "📚",   title: "SKILLS & TECH STACK", render: renderSkills     },
  projects:   { icon: "💻",   title: "PROJECTS",            render: renderProjects   },
  experience: { icon: "📋",   title: "WORK EXPERIENCE",     render: renderExperience },
  contact:    { icon: "📬",   title: "CONTACT",             render: renderContact    },
};

