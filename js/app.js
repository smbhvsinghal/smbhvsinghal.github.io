/**
 * SAMBHAV SINGHAL — PORTFOLIO CONTROLLER
 * Interactive sections, live design/template studio, extensible project uploader,
 * magnetic cursor + 3D card tilt physics, chess tactical mini-puzzle, and command palette.
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  const STORAGE_KEYS = {
    projects: "sambhav_portfolio_projects_v1",
  };

  const state = {
    theme: "ivory",
    layout: "bento",
    fx: "full",
    curiousIndex: 0,
    skillCategory: "all",
    skillQuery: "",
    projectCategory: "all",
    olympiadYear: "all",
    projects: loadProjects(),
    uploadedImageData: "",
  };

  /* ---------- Utilities ---------- */

  function loadProjects() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.projects);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {
      // Fallback to default project slots
    }
    return structuredClone(DATA.defaultProjects);
  }

  function saveProjects() {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(state.projects));
    } catch (_) {
      showToast("Storage limit reached — export JSON to keep large images safely.");
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(value, label) {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied: ${value}`);
    } catch (_) {
      showToast(`${label}: ${value}`);
    }
  }

  /* ---------- Fixed Ivory Swiss + Bento + Flourished FX ---------- */

  function applyStudioState() {
    const root = document.documentElement;
    root.setAttribute("data-theme", "ivory");
    root.setAttribute("data-layout", "bento");
    root.setAttribute("data-fx", "full");

    if (window.PortfolioCanvasFX) {
      window.PortfolioCanvasFX.refresh();
    }
  }

  /* ---------- Interactive "Curious." Lens & Text Scramble ---------- */

  function renderCuriousLens() {
    const tabsEl = document.getElementById("curiousTabs");
    const detailEl = document.getElementById("curiousDetail");
    const kickerEl = document.getElementById("curiousKicker");
    const stmtEl = document.getElementById("curiousStatement");
    if (!tabsEl || !detailEl || !kickerEl || !stmtEl) return;

    tabsEl.innerHTML = DATA.curiosityLenses
      .map(
        (lens, idx) => `
        <button
          type="button"
          class="curious-tab ${idx === state.curiousIndex ? "active" : ""}"
          data-lens-idx="${idx}"
          role="tab"
          aria-selected="${idx === state.curiousIndex}"
        >
          ${escapeHtml(lens.label)}
        </button>`
      )
      .join("");

    const activeLens = DATA.curiosityLenses[state.curiousIndex];
    kickerEl.textContent = activeLens.kicker;
    stmtEl.textContent = activeLens.statement;

    tabsEl.querySelectorAll("[data-lens-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = Number(btn.dataset.lensIdx);
        if (nextIdx === state.curiousIndex) return;
        detailEl.classList.add("switching");
        setTimeout(() => {
          state.curiousIndex = nextIdx;
          renderCuriousLens();
          detailEl.classList.remove("switching");
        }, 150);
      });
    });
  }

  function setupHeroScramble() {
    const target = document.getElementById("heroScramble");
    if (!target) return;
    const finalWord = "Singhal.";
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#∑λ";
    let timer = null;

    function runScramble() {
      if (state.fx === "zen") return;
      clearInterval(timer);
      let step = 0;
      timer = setInterval(() => {
        target.textContent = finalWord
          .split("")
          .map((ch, idx) => {
            if (idx < step) return finalWord[idx];
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("");
        step += 0.45;
        if (step >= finalWord.length) {
          clearInterval(timer);
          target.textContent = finalWord;
        }
      }, 32);
    }

    target.addEventListener("mouseenter", runScramble);
    setTimeout(runScramble, 220);
  }

  function animateCounters() {
    document.querySelectorAll("[data-target]").forEach((el) => {
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const start = performance.now();
      const duration = 950;

      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = current.toFixed(decimals);
        if (progress < 1) requestAnimationFrame(frame);
        else el.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(frame);
    });
  }

  /* ---------- Education Grid & Modal ---------- */

  function renderEducation() {
    const grid = document.getElementById("educationGrid");
    if (!grid) return;

    grid.innerHTML = DATA.education
      .map(
        (edu) => `
        <article class="fx-card edu-card reveal visible" tabindex="0" data-edu-id="${edu.id}">
          <div>
            <div class="edu-top">
              <span class="edu-period">${escapeHtml(edu.period)}</span>
              <span class="edu-pill">${escapeHtml(edu.metricValue)}</span>
            </div>
            <h3 class="edu-degree" style="margin-top:0.95rem;">${escapeHtml(edu.degree)}</h3>
            <p class="edu-inst">${escapeHtml(edu.institution)}</p>
          </div>

          <ul class="edu-pillars">
            ${edu.pillars.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>

          <div class="edu-footer">
            <span>${escapeHtml(edu.trackTag)}</span>
            <span>Inspect Track →</span>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll("[data-edu-id]").forEach((card) => {
      const open = () => openEducationModal(card.dataset.eduId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindInteractiveCards();
  }

  function openEducationModal(eduId) {
    const edu = DATA.education.find((e) => e.id === eduId);
    if (!edu) return;
    document.getElementById("eduModalTitle").textContent = edu.institution;
    document.getElementById("eduModalBody").innerHTML = `
      <div style="display:grid; gap:1rem;">
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
          <span class="edu-pill">${escapeHtml(edu.metricLabel)}: ${escapeHtml(edu.metricValue)}</span>
          <span class="status-badge">${escapeHtml(edu.period)}</span>
        </div>
        <h4 style="margin:0; font-size:1.1rem;">${escapeHtml(edu.degree)}</h4>
        <ul class="edu-pillars" style="border-top:none; padding-top:0;">
          ${edu.pillars.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
      </div>
    `;
    openModal("eduModal");
  }

  /* ---------- Interactive Skills Explorer ---------- */

  function renderSkillFilters() {
    const container = document.getElementById("skillFilters");
    if (!container) return;
    const items = [{ id: "all", label: "All Domains" }].concat(
      DATA.skillGroups.map((g) => ({ id: g.id, label: g.label }))
    );

    container.innerHTML = items
      .map(
        (item) => `
        <button
          type="button"
          class="filter-pill ${state.skillCategory === item.id ? "active" : ""}"
          data-skill-cat="${item.id}"
        >
          ${escapeHtml(item.label)}
        </button>`
      )
      .join("");

    container.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skillCategory = btn.dataset.skillCat;
        renderSkillFilters();
        renderSkills();
      });
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    const countBadge = document.getElementById("skillCountBadge");
    if (!grid) return;

    const q = state.skillQuery.trim().toLowerCase();
    const filteredGroups = DATA.skillGroups
      .filter((g) => state.skillCategory === "all" || g.id === state.skillCategory)
      .map((g) => ({
        ...g,
        skills: g.skills.filter(
          (s) =>
            !q ||
            s.name.toLowerCase().includes(q) ||
            s.note.toLowerCase().includes(q) ||
            g.label.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.skills.length > 0);

    const totalVisible = filteredGroups.reduce((sum, g) => sum + g.skills.length, 0);
    if (countBadge) countBadge.textContent = `${totalVisible} Skills`;

    if (filteredGroups.length === 0) {
      grid.innerHTML = `
        <div class="fx-card skill-group-card" style="grid-column:1 / -1; text-align:center;">
          <p style="margin:0; color:var(--text-secondary);">No skills match "${escapeHtml(state.skillQuery)}".</p>
        </div>`;
      return;
    }

    grid.innerHTML = filteredGroups
      .map(
        (g) => `
        <article class="fx-card skill-group-card reveal visible">
          <div class="skill-group-head">
            <h3 class="skill-group-title">${escapeHtml(g.label)}</h3>
            <span class="skill-count">${g.skills.length} items</span>
          </div>
          <div class="skill-chips">
            ${g.skills
              .map(
                (s) => `
                <button
                  type="button"
                  class="skill-chip"
                  data-skill-name="${escapeHtml(s.name)}"
                  data-skill-domain="${escapeHtml(g.label)}"
                  data-skill-note="${escapeHtml(s.note)}"
                >
                  ${escapeHtml(s.name)}
                </button>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".skill-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        grid.querySelectorAll(".skill-chip").forEach((c) => c.classList.remove("selected"));
        chip.classList.add("selected");
        document.getElementById("skillInspectorDomain").textContent =
          chip.dataset.skillDomain.toUpperCase();
        document.getElementById("skillInspectorText").innerHTML =
          `<strong>${escapeHtml(chip.dataset.skillName)}</strong> — ${escapeHtml(chip.dataset.skillNote)}`;
      });
    });

    bindInteractiveCards();
  }

  /* ---------- Extensible Projects Space (Upload, Edit, Export, Import) ---------- */

  function renderProjectFilters() {
    const container = document.getElementById("projectFilters");
    if (!container) return;
    const cats = ["all", "AI / ML", "Data & Viz", "Web / Systems", "Research"];
    container.innerHTML = cats
      .map(
        (c) => `
        <button
          type="button"
          class="filter-pill ${state.projectCategory === c ? "active" : ""}"
          data-proj-cat="${c}"
        >
          ${c === "all" ? "All Slots" : escapeHtml(c)}
        </button>`
      )
      .join("");

    container.querySelectorAll("[data-proj-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectCategory = btn.dataset.projCat;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const list = state.projects.filter(
      (p) => state.projectCategory === "all" || p.category === state.projectCategory
    );

    const cardsHtml = list
      .map((p, idx) => {
        const slotNum = p.slotNumber || String(idx + 1).padStart(2, "0");
        const mediaHtml = p.imageData
          ? `<img src="${escapeHtml(p.imageData)}" alt="${escapeHtml(p.title)} cover" />`
          : `<div class="project-blueprint">
               <div class="blueprint-top">
                 <span>SLOT // ${escapeHtml(slotNum)}</span>
                 <span class="status-badge">${escapeHtml(p.status || "Slot Ready")}</span>
               </div>
               <div style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-secondary);">
                 ${escapeHtml(p.category)} · ${escapeHtml(p.year || "2026")}
               </div>
             </div>`;

        return `
          <article class="fx-card project-card ${p.isPlaceholder ? "is-placeholder" : ""} reveal visible" data-project-id="${escapeHtml(p.id)}" tabindex="0">
            <div class="project-media">${mediaHtml}</div>
            <div class="project-body">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                <span style="font-family:var(--font-mono); font-size:0.73rem; color:var(--accent);">${escapeHtml(p.category)}</span>
                <span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">${escapeHtml(p.status)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              <div class="project-tags">
                ${(p.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-foot">
                <span>${p.isPlaceholder ? "Ready for upload" : "Click to inspect"}</span>
                <span>${p.isPlaceholder ? "Fill Slot →" : "Open ↗"}</span>
              </div>
            </div>
          </article>`;
      })
      .join("");

    const addSlotHtml = `
      <button type="button" class="fx-card add-slot-card reveal visible" id="gridAddProjectCard">
        <span class="add-slot-icon">+</span>
        <strong style="font-size:1.02rem;">Upload / Add New Project</strong>
        <span style="font-size:0.84rem; color:var(--text-secondary); max-width:26ch;">
          Drop a screenshot, add tech tags, GitHub &amp; live demo URLs right here.
        </span>
      </button>`;

    grid.innerHTML = cardsHtml + addSlotHtml;

    grid.querySelectorAll("[data-project-id]").forEach((card) => {
      const open = () => openProjectView(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    const addBtn = document.getElementById("gridAddProjectCard");
    if (addBtn) addBtn.addEventListener("click", () => openProjectForm());

    bindInteractiveCards();
  }

  function openProjectView(id) {
    const project = state.projects.find((p) => p.id === id);
    if (!project) return;

    document.getElementById("viewProjectTitle").textContent = project.title;
    const body = document.getElementById("viewProjectBody");

    body.innerHTML = `
      <div style="display:grid; gap:1rem;">
        ${
          project.imageData
            ? `<img src="${escapeHtml(project.imageData)}" alt="${escapeHtml(project.title)}" style="border-radius:12px; max-height:260px; width:100%; object-fit:cover; border:1px solid var(--border);" />`
            : ""
        }
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
          <span class="edu-pill">${escapeHtml(project.category)}</span>
          <span class="status-badge">${escapeHtml(project.status)}</span>
          <span class="status-badge">${escapeHtml(project.year || "2026")}</span>
        </div>
        <p style="margin:0; color:var(--text-secondary);">${escapeHtml(project.summary)}</p>
        ${
          project.notes
            ? `<div style="padding:0.9rem 1rem; border-radius:12px; border:1px solid var(--border); background:var(--bg); font-size:0.86rem; color:var(--text-secondary);">
                 <strong style="display:block; margin-bottom:0.3rem; color:var(--text);">Notes</strong>
                 ${escapeHtml(project.notes)}
               </div>`
            : ""
        }
        <div class="project-tags">
          ${(project.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:0.65rem; padding-top:0.75rem; border-top:1px solid var(--border);">
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            ${
              project.liveUrl
                ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Live Demo ↗</a>`
                : ""
            }
            ${
              project.repoUrl
                ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">GitHub Code ↗</a>`
                : ""
            }
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-sm" id="editProjectFromViewBtn">
              ${project.isPlaceholder ? "Fill / Edit Slot" : "Edit Project"}
            </button>
            <button type="button" class="btn btn-sm" id="deleteProjectFromViewBtn">Delete</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("editProjectFromViewBtn").addEventListener("click", () => {
      closeModal("projectViewModal");
      openProjectForm(project);
    });

    document.getElementById("deleteProjectFromViewBtn").addEventListener("click", () => {
      state.projects = state.projects.filter((x) => x.id !== project.id);
      saveProjects();
      closeModal("projectViewModal");
      renderProjects();
      showToast("Project slot removed.");
    });

    openModal("projectViewModal");
  }

  function openProjectForm(existing = null) {
    document.getElementById("projectModalTitle").textContent = existing
      ? existing.isPlaceholder
        ? "Fill Project Slot"
        : "Edit Project"
      : "Add / Upload Project";

    document.getElementById("projectIdInput").value = existing ? existing.id : "";
    document.getElementById("projectTitleInput").value = existing && !existing.isPlaceholder ? existing.title : existing ? existing.title : "";
    document.getElementById("projectCategoryInput").value = existing ? existing.category : "AI / ML";
    document.getElementById("projectStatusInput").value = existing && !existing.isPlaceholder ? existing.status : "Live";
    document.getElementById("projectYearInput").value = existing ? existing.year || "2026" : "2026";
    document.getElementById("projectTagsInput").value = existing ? (existing.tags || []).join(", ") : "";
    document.getElementById("projectSummaryInput").value = existing && !existing.isPlaceholder ? existing.summary : "";
    document.getElementById("projectRepoInput").value = existing ? existing.repoUrl || "" : "";
    document.getElementById("projectLiveInput").value = existing ? existing.liveUrl || "" : "";
    document.getElementById("projectNotesInput").value = existing && !existing.isPlaceholder ? existing.notes || "" : "";

    state.uploadedImageData = existing ? existing.imageData || "" : "";
    syncImagePreview();
    openModal("projectModal");
  }

  function syncImagePreview() {
    const preview = document.getElementById("projectImagePreview");
    const clearBtn = document.getElementById("clearImageBtn");
    if (!preview || !clearBtn) return;

    if (state.uploadedImageData) {
      preview.src = state.uploadedImageData;
      preview.hidden = false;
      clearBtn.hidden = false;
    } else {
      preview.src = "";
      preview.hidden = true;
      clearBtn.hidden = true;
    }
  }

  function handleUploadedImageFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please choose an image file (PNG, JPG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Compress gracefully so localStorage stays responsive
        const maxW = 960;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        state.uploadedImageData = canvas.toDataURL("image/jpeg", 0.84);
        syncImagePreview();
        showToast("Screenshot attached!");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function setupProjectUploader() {
    const form = document.getElementById("projectForm");
    const dropzone = document.getElementById("projectDropzone");
    const fileInput = document.getElementById("projectFileInput");
    const clearBtn = document.getElementById("clearImageBtn");

    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });

    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      const file = e.dataTransfer.files[0];
      if (file) handleUploadedImageFile(file);
    });

    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) handleUploadedImageFile(file);
    });

    clearBtn.addEventListener("click", () => {
      state.uploadedImageData = "";
      fileInput.value = "";
      syncImagePreview();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("projectIdInput").value;
      const tags = document
        .getElementById("projectTagsInput")
        .value.split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const entry = {
        id: id || `proj-${Date.now()}`,
        title: document.getElementById("projectTitleInput").value.trim(),
        category: document.getElementById("projectCategoryInput").value,
        status: document.getElementById("projectStatusInput").value,
        year: document.getElementById("projectYearInput").value.trim() || "2026",
        summary: document.getElementById("projectSummaryInput").value.trim(),
        tags: tags.length ? tags : ["Project"],
        repoUrl: document.getElementById("projectRepoInput").value.trim(),
        liveUrl: document.getElementById("projectLiveInput").value.trim(),
        notes: document.getElementById("projectNotesInput").value.trim(),
        imageData: state.uploadedImageData,
        isPlaceholder: false,
      };

      const existingIdx = state.projects.findIndex((p) => p.id === entry.id);
      if (existingIdx >= 0) {
        state.projects[existingIdx] = { ...state.projects[existingIdx], ...entry };
      } else {
        state.projects.unshift(entry);
      }

      saveProjects();
      closeModal("projectModal");
      renderProjects();
      showToast(`Saved "${entry.title}" to your portfolio!`);
    });

    document.getElementById("exportDataJsBtn")?.addEventListener("click", () => {
      const updated = structuredClone(DATA);
      updated.defaultProjects = state.projects;
      const serialized = JSON.stringify(updated, null, 2).replace(/<\//g, "<\\/");
      const fileContent =
        "/**\n" +
        " * SAMBHAV SINGHAL — PORTFOLIO DATA & PROJECT REGISTRY\n" +
        " * Updated via portfolio Save data.js export.\n" +
        " */\n\n" +
        `window.PORTFOLIO_DATA = ${serialized};\n`;
      const blob = new Blob([fileContent], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.js";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Saved data.js — commit to js/data.js on GitHub to sync everywhere!");
    });

    document.getElementById("exportProjectsBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.projects, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sambhav-projects.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported sambhav-projects.json");
    });

    const importInput = document.getElementById("importProjectsInput");
    document
      .getElementById("importProjectsBtn")
      .addEventListener("click", () => importInput.click());

    importInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed)) throw new Error("Expected JSON array");
          state.projects = parsed;
          saveProjects();
          renderProjects();
          showToast(`Imported ${parsed.length} projects!`);
        } catch (_) {
          showToast("Invalid JSON file — expected an array of project objects.");
        }
      };
      reader.readAsText(file);
    });
  }

  /* ---------- Honors & Chess Sparkline + Interactive Puzzle ---------- */

  function renderHonors() {
    const list = document.getElementById("honorsList");
    if (!list) return;

    const filtered = DATA.honors.filter(
      (h) => state.olympiadYear === "all" || h.years.includes(state.olympiadYear)
    );

    list.innerHTML = filtered
      .map(
        (h) => `
        <article class="fx-card honor-card reveal visible">
          <div class="honor-badge">#${h.numericBest}</div>
          <div>
            <div class="honor-meta">
              <h3 class="honor-title">${escapeHtml(h.name)}</h3>
              <span class="status-badge">${escapeHtml(h.years.join(" & "))}</span>
            </div>
            <div class="honor-ranks">
              ${escapeHtml(h.rankPrimary)}${h.rankSecondary ? ` &amp; ${escapeHtml(h.rankSecondary)}` : ""}
            </div>
            <p class="honor-detail">${escapeHtml(h.detail)} (${escapeHtml(h.organizer)})</p>
          </div>
        </article>`
      )
      .join("");

    bindInteractiveCards();
  }

  function renderChessSparkline() {
    const svg = document.getElementById("chessSparkline");
    if (!svg) return;
    const pts = DATA.extracurriculars.chess.ratingCurve;
    const w = 320;
    const h = 74;
    const pad = 8;
    const min = Math.min(...pts) - 60;
    const max = Math.max(...pts) + 40;

    const coords = pts.map((v, i) => {
      const x = pad + (i / (pts.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / (max - min)) * (h - pad * 2);
      return [x, y, v];
    });

    const linePath = coords
      .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${coords[coords.length - 1][0].toFixed(1)} ${h} L ${coords[0][0].toFixed(1)} ${h} Z`;

    svg.innerHTML = `
      <defs>
        <linearGradient id="eloFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#eloFill)" />
      <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      ${coords
        .map(
          ([x, y], idx) => `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${idx === coords.length - 1 ? 4.2 : 2.6}" fill="${idx === coords.length - 1 ? "var(--accent-2)" : "var(--accent)"}" />`
        )
        .join("")}
    `;
  }

  /* Verified Mate-in-2 Tactical Puzzle:
     White: Kg1, Qf4, Pf2, Pg2, Ph2
     Black: Kg8, Qd7, Pf7, Pg7, Ph7
     Solution: 1. Qb8+! Qc8 2. Qxc8# */
  const INITIAL_BOARD = {
    g8: "♚", d7: "♛", f7: "♟", g7: "♟", h7: "♟",
    f4: "♕", g1: "♔", f2: "♙", g2: "♙", h2: "♙",
  };
  let chessState = {
    board: { ...INITIAL_BOARD },
    selected: null,
    step: 1,
    solved: false,
  };

  function resetChessPuzzle() {
    chessState = {
      board: { ...INITIAL_BOARD },
      selected: null,
      step: 1,
      solved: false,
    };
    const status = document.getElementById("chessPuzzleStatus");
    if (status) status.textContent = "Find White's 1st forcing move (hint: back rank)!";
    renderChessBoard();
  }

  function renderChessBoard() {
    const boardEl = document.getElementById("chessBoard");
    if (!boardEl) return;
    const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
    const statusEl = document.getElementById("chessPuzzleStatus");
    const cells = [];

    for (let rank = 8; rank >= 1; rank -= 1) {
      for (let f = 0; f < 8; f += 1) {
        const sq = `${files[f]}${rank}`;
        const isLight = (rank + f) % 2 === 1;
        const piece = chessState.board[sq] || "";
        const isSel = chessState.selected === sq;
        cells.push(`
          <button
            type="button"
            class="chess-sq ${isLight ? "light" : "dark"} ${isSel ? "selected" : ""}"
            data-sq="${sq}"
            aria-label="Square ${sq} ${piece ? piece : "empty"}"
          >${piece}</button>
        `);
      }
    }
    boardEl.innerHTML = cells.join("");

    boardEl.querySelectorAll("[data-sq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (chessState.solved) return;
        const sq = btn.dataset.sq;
        const piece = chessState.board[sq];

        if (!chessState.selected) {
          if (piece && "♔♕♖♗♘♙".includes(piece)) {
            chessState.selected = sq;
            renderChessBoard();
          }
          return;
        }

        if (chessState.selected === sq) {
          chessState.selected = null;
          renderChessBoard();
          return;
        }

        const from = chessState.selected;
        chessState.selected = null;

        if (chessState.step === 1) {
          if (from === "f4" && sq === "b8") {
            delete chessState.board.f4;
            chessState.board.b8 = "♕";
            statusEl.textContent = "1. Qb8+! Black blocks with 1... Qc8. Finish the mate!";
            renderChessBoard();
            setTimeout(() => {
              delete chessState.board.d7;
              chessState.board.c8 = "♛";
              chessState.step = 2;
              renderChessBoard();
            }, 420);
          } else {
            statusEl.textContent = "Not quite — look along the f4 → b8 diagonal!";
            renderChessBoard();
          }
        } else if (chessState.step === 2) {
          if (from === "b8" && sq === "c8") {
            delete chessState.board.b8;
            chessState.board.c8 = "♕";
            chessState.solved = true;
            statusEl.textContent = "2. Qxc8# — Checkmate! Clean calculation.";
            renderChessBoard();
            showToast("Checkmate in 2 solved!");
          } else {
            statusEl.textContent = "Capture on c8 to deliver checkmate!";
            renderChessBoard();
          }
        }
      });
    });
  }

  /* ---------- Command Palette & Printable Resume ---------- */

  function renderCmdList(query = "") {
    const listEl = document.getElementById("cmdList");
    if (!listEl) return;
    const q = query.trim().toLowerCase();

    const commands = [
      { label: "Jump to Education (BITS Pilani GPA 9.82)", hint: "Section", run: () => jumpTo("#education") },
      { label: "Jump to Technical Skills Explorer", hint: "Section", run: () => jumpTo("#skills") },
      { label: "Jump to Projects & Upload Space", hint: "Section", run: () => jumpTo("#projects") },
      { label: "Add / Upload a New Project", hint: "Action", run: () => { closeModal("cmdModal"); openProjectForm(); } },
      { label: "Launch Interactive Chess Mate-in-2 Puzzle", hint: "Mini-Lab", run: () => { closeModal("cmdModal"); resetChessPuzzle(); openModal("chessModal"); } },
      { label: "Open Printable Structured Resume", hint: "Resume", run: () => { closeModal("cmdModal"); openResumeModal(); } },
      { label: "Open GitHub Profile (github.com/smbhvsinghal)", hint: "Profile", run: () => { window.open(DATA.profile.contact.githubUrl, "_blank", "noopener,noreferrer"); closeModal("cmdModal"); } },
      { label: "Open LinkedIn Profile (linkedin.com/in/smbhvsinghal)", hint: "Profile", run: () => { window.open(DATA.profile.contact.linkedinUrl, "_blank", "noopener,noreferrer"); closeModal("cmdModal"); } },
      { label: "Copy Email (smbhvsinghal@gmail.com)", hint: "Contact", run: () => { copyText(DATA.profile.contact.email, "Email"); closeModal("cmdModal"); } },
    ].filter((c) => !q || c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));

    listEl.innerHTML = commands
      .map(
        (c, i) => `
        <button type="button" class="cmd-item" data-cmd-idx="${i}">
          <span>${escapeHtml(c.label)}</span>
          <span class="status-badge">${escapeHtml(c.hint)}</span>
        </button>`
      )
      .join("");

    listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => commands[Number(btn.dataset.cmdIdx)].run());
    });
  }

  function jumpTo(hash) {
    closeModal("cmdModal");
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function openResumeModal() {
    const body = document.getElementById("resumeBody");
    body.innerHTML = `
      <div style="display:grid; gap:1.1rem; font-size:0.9rem;">
        <div style="border-bottom:1px solid var(--border); padding-bottom:0.85rem;">
          <h2 style="margin:0; font-size:1.45rem;">${escapeHtml(DATA.profile.name)}</h2>
          <p style="margin:0.35rem 0 0; color:var(--text-secondary);">
            ${escapeHtml(DATA.profile.contact.email)} · ${escapeHtml(DATA.profile.contact.phone)} · ${escapeHtml(DATA.profile.contact.githubLabel)} · ${escapeHtml(DATA.profile.contact.linkedinLabel)}
          </p>
        </div>
        <div>
          <strong class="section-kicker">INTRODUCTION</strong>
          <p style="margin:0;">${escapeHtml(DATA.profile.tagline)}</p>
        </div>
        <div>
          <strong class="section-kicker">EDUCATION</strong>
          <div style="display:grid; gap:0.65rem;">
            ${DATA.education
              .map(
                (e) => `
                <div>
                  <div style="display:flex; justify-content:space-between; gap:0.5rem;">
                    <strong>${escapeHtml(e.degree)}</strong>
                    <span style="color:var(--text-muted); font-family:var(--font-mono); font-size:0.8rem;">${escapeHtml(e.period)}</span>
                  </div>
                  <div style="color:var(--text-secondary);">${escapeHtml(e.institution)} — <strong>${escapeHtml(e.metricValue)}</strong></div>
                </div>`
              )
              .join("")}
          </div>
        </div>
        <div>
          <strong class="section-kicker">TECHNICAL SKILLS</strong>
          <div style="display:grid; gap:0.35rem;">
            ${DATA.skillGroups
              .map(
                (g) => `<div><strong>${escapeHtml(g.label)}:</strong> ${g.skills.map((s) => escapeHtml(s.name)).join(", ")}</div>`
              )
              .join("")}
          </div>
        </div>
        <div>
          <strong class="section-kicker">ACADEMIC HONORS &amp; OLYMPIADS</strong>
          <ul style="margin:0; padding-left:1.1rem;">
            ${DATA.honors
              .map(
                (h) => `<li><strong>${escapeHtml(h.name)}:</strong> ${escapeHtml(h.rankPrimary)}${h.rankSecondary ? ` &amp; ${escapeHtml(h.rankSecondary)}` : ""} [${escapeHtml(h.years.join(" & "))}]</li>`
              )
              .join("")}
          </ul>
        </div>
        <div>
          <strong class="section-kicker">EXTRACURRICULAR ACTIVITIES</strong>
          <ul style="margin:0; padding-left:1.1rem;">
            <li><strong>Competitive Chess:</strong> ${escapeHtml(DATA.extracurriculars.chess.qualification)} — ${escapeHtml(DATA.extracurriculars.chess.category)} (All-Time Highest Rating: ${DATA.extracurriculars.chess.peakRating})</li>
            <li><strong>Sports:</strong> ${escapeHtml(DATA.extracurriculars.sports.title)}</li>
          </ul>
        </div>
      </div>
    `;
    openModal("resumeModal");
  }

  /* ---------- Physics: Dual Cursor, Magnetic Pull, Spotlight & 3D Card Tilt ---------- */

  function setupPointerEffects() {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    if (window.matchMedia("(pointer: fine)").matches && dot && ring) {
      window.addEventListener("pointermove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        document.body.classList.add("cursor-active");
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

        const interactive = e.target.closest("a, button, .fx-card, input, select, textarea");
        document.body.classList.toggle("cursor-hover", Boolean(interactive));
      });

      function lerpCursor() {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        requestAnimationFrame(lerpCursor);
      }
      requestAnimationFrame(lerpCursor);
    }

    // Magnetic button pull + inner shimmer
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        btn.style.setProperty("--btn-x", `${relX}px`);
        btn.style.setProperty("--btn-y", `${relY}px`);

        if (state.fx === "full") {
          const pullX = ((relX / rect.width) - 0.5) * 9;
          const pullY = ((relY / rect.height) - 0.5) * 7;
          btn.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
        }
      });

      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function bindInteractiveCards() {
    document.querySelectorAll(".fx-card").forEach((card) => {
      if (card.dataset.fxBound) return;
      card.dataset.fxBound = "1";

      card.addEventListener("pointermove", (e) => {
        if (state.fx === "zen") return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

        if (state.fx === "full") {
          const rx = (((y / rect.height) - 0.5) * -5.5).toFixed(2);
          const ry = (((x / rect.width) - 0.5) * 5.5).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
        }
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function setupScrollEffects() {
    const progress = document.getElementById("scrollProgress");
    const header = document.getElementById("siteHeader");

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress && max > 0) {
          progress.style.width = `${Math.min(100, (scrollTop / max) * 100)}%`;
        }
        if (header) header.classList.toggle("scrolled", scrollTop > 24);
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* ---------- Modal Lifecycle ---------- */

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    document.body.style.overflow = "";
  }

  function bindModals() {
    const pairs = [
      ["closeProjectModal", "projectModal"],
      ["cancelProjectBtn", "projectModal"],
      ["closeProjectViewModal", "projectViewModal"],
      ["closeEduModal", "eduModal"],
      ["closeChessModal", "chessModal"],
      ["closeCmdModal", "cmdModal"],
      ["closeResumeModal", "resumeModal"],
    ];

    pairs.forEach(([btnId, modalId]) => {
      const btn = document.getElementById(btnId);
      if (btn) btn.addEventListener("click", () => closeModal(modalId));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        renderCmdList();
        openModal("cmdModal");
        setTimeout(() => document.getElementById("cmdInput")?.focus(), 40);
      } else if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ---------- Boot ---------- */

  function init() {
    applyStudioState();
    renderCuriousLens();
    setupHeroScramble();
    animateCounters();
    renderEducation();
    renderSkillFilters();
    renderSkills();
    renderProjectFilters();
    renderProjects();
    setupProjectUploader();
    renderHonors();
    renderChessSparkline();
    setupPointerEffects();
    bindInteractiveCards();
    setupScrollEffects();
    bindModals();

    // Navigation & Global Event Listeners
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    mobileBtn?.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    document.getElementById("skillSearch")?.addEventListener("input", (e) => {
      state.skillQuery = e.target.value;
      renderSkills();
    });

    document.getElementById("olympiadFilters")?.querySelectorAll("[data-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.olympiadYear = btn.dataset.year;
        document
          .getElementById("olympiadFilters")
          .querySelectorAll("[data-year]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderHonors();
      });
    });

    document.getElementById("openAddProjectBtn")?.addEventListener("click", () => openProjectForm());
    document.getElementById("heroAddProjectBtn")?.addEventListener("click", () => openProjectForm());
    document.getElementById("openChessPuzzleBtn")?.addEventListener("click", () => {
      resetChessPuzzle();
      openModal("chessModal");
    });
    document.getElementById("resetChessPuzzleBtn")?.addEventListener("click", resetChessPuzzle);

    document.getElementById("openCmdBtn")?.addEventListener("click", () => {
      renderCmdList();
      openModal("cmdModal");
      setTimeout(() => document.getElementById("cmdInput")?.focus(), 40);
    });
    document.getElementById("cmdInput")?.addEventListener("input", (e) => renderCmdList(e.target.value));

    document.getElementById("openResumeBtn")?.addEventListener("click", openResumeModal);
    document.getElementById("printResumeBtn")?.addEventListener("click", () => window.print());

    document.getElementById("copyEmailBtn")?.addEventListener("click", () =>
      copyText(DATA.profile.contact.email, "Email")
    );
    document.getElementById("copyEmailHeroBtn")?.addEventListener("click", () =>
      copyText(DATA.profile.contact.email, "Email")
    );
    document.getElementById("copyPhoneBtn")?.addEventListener("click", () =>
      copyText(DATA.profile.contact.phone, "Phone")
    );
  }

  document.addEventListener("DOMContentLoaded", init);
})();
