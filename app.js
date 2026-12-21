document.documentElement.classList.add("js");

(function () {
  "use strict";

  const data = window.PORTFOLIO || { projects: [] };
  const projects = Array.isArray(data.projects) ? data.projects : [];

  const grid = document.getElementById("projectGrid");
  const filters = document.getElementById("filters");
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalClient = document.getElementById("modalClient");
  const modalPeriod = document.getElementById("modalPeriod");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalBody = document.getElementById("modalBody");
  const modalRole = document.getElementById("modalRole");
  const closeButtons = document.querySelectorAll("[data-close-modal]");
  let lastFocused = null;
  let activeModalId = null;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderFilters() {
    if (!filters) return;
    const categories = [];
    projects.forEach(function (p) {
      if (p.category && !categories.includes(p.category)) categories.push(p.category);
    });
    const all = ["全部"].concat(categories);
    filters.innerHTML = all.map(function (cat, i) {
      return '<button class="filter-btn' + (i === 0 ? " is-active" : "") + '" type="button" data-filter="' +
        esc(cat) + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + esc(cat) + "</button>";
    }).join("");
  }

  function projectCard(p) {
    const metrics = (p.metrics || []).map(function (m) {
      return '<div class="project-metric"><strong>' + esc(m.value) +
        "</strong><span>" + esc(m.label) + "</span></div>";
    }).join("");
    const tags = (p.tags || []).map(function (t) {
      return "<span>" + esc(t) + "</span>";
    }).join("");

    return '<article class="project-card" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="查看项目：' +
      esc(p.title) + '">' +
      '<div class="project-top"><span class="project-index">' + esc(p.index) +
      '</span><span class="project-category">' + esc(p.category) + "</span></div>" +
      '<p class="project-client">' + esc(p.client) + "</p>" +
      '<h3 class="project-title">' + esc(p.title) + "</h3>" +
      '<p class="project-subtitle">' + esc(p.subtitle) + "</p>" +
      '<div class="project-metrics">' + metrics + "</div>" +
      '<div class="project-bottom"><div class="project-tags">' + tags +
      '</div><span class="project-arrow" aria-hidden="true">↗</span></div>' +
      "</article>";
  }

  function renderProjects(filter) {
    if (!grid) return;
    const visible = filter && filter !== "全部"
      ? projects.filter(function (p) { return p.category === filter; })
      : projects;
    grid.innerHTML = visible.map(projectCard).join("");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    activeModalId = null;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  function openProject(id) {
    const p = projects.find(function (x) { return x.id === id; });
    if (!p || !modal) return;
    lastFocused = document.activeElement;
    activeModalId = id;

    modalClient.textContent = p.client || "";
    modalPeriod.textContent = p.period || "";
    modalTitle.textContent = p.title || "";
    modalSubtitle.textContent = p.subtitle || "";
    modalRole.textContent = p.role ? "角色：" + p.role : "";
    modalMeta.innerHTML = (p.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

    const metrics = (p.metrics || []).map(function (m) {
      return '<div><strong>' + esc(m.value) + "</strong><span>" + esc(m.label) + "</span></div>";
    }).join("");

    const actions = (p.actions || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
    const outcomes = (p.outcomes || []).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("");

    modalBody.innerHTML =
      (metrics ? '<div class="metrics-row">' + metrics + "</div>" : "") +
      "<h3>项目背景 / CHALLENGE</h3><p>" + esc(p.challenge || "") + "</p>" +
      "<h3>我的动作 / WHAT I DID</h3><ul>" + actions + "</ul>" +
      "<h3>结果 / OUTCOMES</h3><ul>" + outcomes + "</ul>" +
      (p.lesson ? '<h3>复盘 / REFLECTION</h3><p class="modal-lesson">' + esc(p.lesson) + "</p>" : "");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    els.forEach(function (el) { observer.observe(el); });
  }

  function init() {
    renderFilters();
    renderProjects("全部");
    initReveal();

    if (filters) {
      filters.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-filter]");
        if (!btn) return;
        const filter = btn.getAttribute("data-filter");
        filters.querySelectorAll(".filter-btn").forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderProjects(filter);
      });
    }

    document.addEventListener("click", function (event) {
      const card = event.target.closest(".project-card");
      if (card) {
        openProject(card.getAttribute("data-id"));
        return;
      }
      const opener = event.target.closest("[data-open-project]");
      if (opener) {
        openProject(opener.getAttribute("data-open-project"));
        return;
      }
      if (event.target.closest("[data-close-modal]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeModal();
        return;
      }
      if ((event.key === "Enter" || event.key === " ") && document.activeElement && document.activeElement.classList.contains("project-card")) {
        event.preventDefault();
        openProject(document.activeElement.getAttribute("data-id"));
      }
    });

    // mark currently open section in nav
    const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"));
    if ("IntersectionObserver" in window && navLinks.length) {
      const byId = {};
      navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
      const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (a) { a.style.color = ""; });
            const link = byId[entry.target.id];
            if (link) link.style.color = "var(--dark)";
          }
        });
      }, { rootMargin: "-25% 0px -65% 0px" });
      ["about", "work", "method", "timeline"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
