// 成大 × 臺南偏鄉科普十六年策展 — 互動控制邏輯

(function () {
  let currentFilter = "all";
  let selectedProjectId = "y114";
  let currentAxis = "theme";
  let selectedStepIndex = 0;
  let currentInsight = "curriculum";

  // 1. 渲染 Hero 統計卡片
  function renderStats() {
    const grid = document.getElementById("stats-grid");
    grid.innerHTML = PROJECT_META.stats
      .map(
        (s) => `
        <div class="stat-card">
          <div class="stat-label">${s.label}</div>
          <div class="stat-value">
            <strong>${s.value}</strong>
            <span>${s.unit}</span>
          </div>
          <div class="stat-detail">${s.detail}</div>
        </div>
      `
      )
      .join("");
  }

  // 2. 渲染時間軸清單與詳細面板（含方案 A 直連 GitHub 專檔按鈕）
  function getFilteredProjects() {
    if (currentFilter === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.phase === currentFilter);
  }

  function renderTimeline() {
    const listEl = document.getElementById("timeline-list");
    const items = getFilteredProjects();

    if (!items.some((p) => p.id === selectedProjectId) && items.length > 0) {
      selectedProjectId = items[items.length - 1].id;
    }

    listEl.innerHTML = items
      .map((p) => {
        const isSelected = p.id === selectedProjectId;
        return `
          <button
            type="button"
            class="year-card ${isSelected ? "selected" : ""}"
            data-id="${p.id}"
            data-phase="${p.phase}"
            aria-pressed="${isSelected}"
          >
            <div class="year-card-top">
              <span class="year-badge">${p.year}</span>
              <span class="phase-pill ${p.phase}">${p.phaseLabel}</span>
            </div>
            <h3>${p.name}</h3>
            <div class="year-card-meta">${p.schools.join("・")} ｜ ${p.period}</div>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".year-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedProjectId = btn.dataset.id;
        renderTimeline();
      });
    });

    renderDetailPanel();
  }

  function renderDetailPanel() {
    const panel = document.getElementById("detail-panel");
    const p = PROJECTS_DATA.find((item) => item.id === selectedProjectId) || PROJECTS_DATA[0];
    const archiveUrl = getArchiveFileUrl(p.archiveFile);

    panel.innerHTML = `
      <div class="detail-header">
        <div class="detail-code">${p.year} ｜ ${p.code}</div>
        <h3>${p.name}</h3>
        <p class="detail-en">${p.enName}</p>
      </div>

      <div class="meta-grid">
        <div class="meta-item">
          <strong>執行期間</strong>
          <span>${p.period}</span>
        </div>
        <div class="meta-item">
          <strong>核定經費／計畫別</strong>
          <span>${p.budget}</span>
        </div>
        <div class="meta-item">
          <strong>核心團隊</strong>
          <span>${p.team}</span>
        </div>
        <div class="meta-item">
          <strong>合作學校</strong>
          <span>${p.schools.join("、")}</span>
        </div>
      </div>

      <div class="tag-row">
        ${p.tech.map((t) => `<span class="chip">${t}</span>`).join("")}
      </div>

      <div class="detail-block">
        <h4>計畫核心摘要</h4>
        <p>${p.summary}</p>
      </div>

      <div class="detail-block">
        <h4>教學與跨齡合作模式</h4>
        <p>${p.mode}</p>
      </div>

      <div class="detail-block">
        <h4>主要課程與實作設計</h4>
        <ul>
          ${p.activities.map((a) => `<li>${a}</li>`).join("")}
        </ul>
      </div>

      <div class="detail-block">
        <h4>量化與質化代表成果</h4>
        <ul>
          ${p.outcomes.map((o) => `<li>${o}</li>`).join("")}
        </ul>
      </div>

      <div class="detail-footer">
        <span class="detail-file-hint">典藏檔：output/歷年專檔/${p.archiveFile}</span>
        <a class="btn btn-primary" href="${archiveUrl}" target="_blank" rel="noopener noreferrer">
          前往 GitHub 閱讀完整專檔 ↗
        </a>
      </div>
    `;
  }

  // 3. 渲染十六年三大演進主軸
  function renderEvolution() {
    const board = document.getElementById("evolution-board");
    const axis = EVOLUTION_AXES[currentAxis];
    board.innerHTML = `
      <div class="evo-head">
        <h3>${axis.title}</h3>
        <p>${axis.subtitle}</p>
      </div>
      <div class="evo-stages">
        ${axis.stages
          .map(
            (st) => `
          <article class="evo-stage">
            <span class="evo-period">${st.period}</span>
            <h4>${st.heading}</h4>
            <p>${st.desc}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // 4. 渲染 111 年度跨齡科技五層級解構矩陣
  function renderMatrix() {
    const tbody = document.getElementById("matrix-tbody");
    tbody.innerHTML = DECONSTRUCTION_MATRIX.map(
      (row) => `
      <tr>
        <td><strong>${row.level}</strong></td>
        <td>${row.college}</td>
        <td>${row.highschool}</td>
        <td>${row.elemHigh}</td>
        <td>${row.elemLow}</td>
      </tr>
    `
    ).join("");
  }

  // 5. 渲染 114–115 GenAI-VR 四階段共創專區
  function renderWorkflow() {
    const grid = document.getElementById("workflow-grid");
    const detail = document.getElementById("workflow-detail");
    const featureLink = document.getElementById("feature-archive-link");

    const y114 = PROJECTS_DATA.find((p) => p.id === "y114");
    if (y114 && featureLink) {
      featureLink.href = getArchiveFileUrl(y114.archiveFile);
    }

    grid.innerHTML = GENAI_VR_STEPS.map(
      (s, idx) => `
      <button type="button" class="wf-card ${idx === selectedStepIndex ? "active" : ""}" data-idx="${idx}">
        <span class="wf-step">${s.step}</span>
        <h3>${s.title}</h3>
        <div class="wf-role">${s.role}</div>
      </button>
    `
    ).join("");

    grid.querySelectorAll(".wf-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedStepIndex = Number(btn.dataset.idx);
        renderWorkflow();
      });
    });

    const active = GENAI_VR_STEPS[selectedStepIndex];
    detail.innerHTML = `
      <div class="wf-detail-meta">
        <h4>${active.step}｜${active.title}</h4>
        <p><strong>參與角色：</strong>${active.role}</p>
        <p><strong>分級工具：</strong>${active.tools}</p>
      </div>
      <p class="wf-detail-body">${active.detail}</p>
    `;
  }

  // 6. 渲染教師回饋與田野實證
  function renderInsights() {
    const grid = document.getElementById("insight-grid");
    const items = TEACHER_INSIGHTS[currentInsight] || [];
    grid.innerHTML = items
      .map(
        (item) => `
      <article class="insight-card">
        <span class="insight-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.body}</p>
      </article>
    `
      )
      .join("");
  }

  // 7. 渲染歷年計畫比較表（含即時搜尋與專檔直連按鈕）
  function renderTable(keyword = "") {
    const tbody = document.getElementById("compare-tbody");
    const q = keyword.trim().toLowerCase();

    const filtered = PROJECTS_DATA.filter((p) => {
      if (!q) return true;
      const haystack = [
        p.year,
        p.code,
        p.name,
        p.enName,
        p.period,
        p.budget,
        p.team,
        p.schools.join(" "),
        p.tech.join(" "),
        p.mode,
        p.summary
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:2rem;">找不到符合「${keyword}」的計畫紀錄。</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((p) => {
        const archiveUrl = getArchiveFileUrl(p.archiveFile);
        return `
        <tr>
          <td><strong>${p.year}</strong><span class="table-code">${p.period}</span></td>
          <td>
            <strong>${p.name}</strong>
            <span class="table-code">${p.code}</span>
          </td>
          <td>${p.schools.join("、")}</td>
          <td>${p.tech.join("、")}</td>
          <td>${p.budget}</td>
          <td>
            <a class="table-link" href="${archiveUrl}" target="_blank" rel="noopener noreferrer">閱讀專檔 ↗</a>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  // 綁定互動控制項
  function bindEvents() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderTimeline();
      });
    });

    document.querySelectorAll(".axis-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentAxis = btn.dataset.axis;
        document.querySelectorAll(".axis-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderEvolution();
      });
    });

    document.querySelectorAll(".insight-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentInsight = btn.dataset.insight;
        document.querySelectorAll(".insight-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderInsights();
      });
    });

    const searchInput = document.getElementById("table-search");
    searchInput.addEventListener("input", (e) => {
      renderTable(e.target.value);
    });
  }

  // 初始化
  renderStats();
  renderTimeline();
  renderEvolution();
  renderMatrix();
  renderWorkflow();
  renderInsights();
  renderTable();
  bindEvents();
})();
