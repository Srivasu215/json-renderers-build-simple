// Shared navigation & interactive helpers for docs/study/pages/*
const STUDY_NAV = [
  {
    title: "Start Here",
    items: [
      { label: "Home Story", href: "../index.html", icon: "bi-house" },
      { label: "Examples", href: "examples.html", icon: "bi-grid-3x3-gap" },
      { label: "How to Use This Repo", href: "how-to-use.html", icon: "bi-book" }
    ]
  },
  {
    title: "Data Display",
    items: [
      { label: "Table", href: "table.html", dot: "ok" },
      { label: "simple", href: "table-simple.html", sub: true, dot: "ok" },
      { label: "headerOnly", href: "table-header-only.html", sub: true, dot: "ok" },
      { label: "bodyOnly", href: "table-body-only.html", sub: true, dot: "ok" },
      { label: "withFooter", href: "table-with-footer.html", sub: true, dot: "ok" },
      { label: "simpleSortable", href: "table-simple-sortable.html", sub: true, dot: "ok" },
      { label: "simpleWithSearch", href: "table-simple-with-search.html", sub: true, dot: "ok" },
      { label: "full (WIP)", href: "table-full.html", sub: true, dot: "wip" },
      { label: "Card", href: "card.html", dot: "ok" },
      { label: "simple", href: "card-simple.html", sub: true, dot: "ok" },
      { label: "withHeader", href: "card-with-header.html", sub: true, dot: "ok" },
      { label: "withFooter", href: "card-with-footer.html", sub: true, dot: "ok" },
      { label: "imageTop", href: "card-image-top.html", sub: true, dot: "partial" },
      { label: "List", href: "list.html", dot: "ok" },
      { label: "simple", href: "list-simple.html", sub: true, dot: "ok" },
      { label: "group", href: "list-group.html", sub: true, dot: "ok" },
      { label: "ordered", href: "list-ordered.html", sub: true, dot: "ok" },
      { label: "Accordion", href: "accordion.html", dot: "ok" },
      { label: "simple", href: "accordion-simple.html", sub: true, dot: "ok" },
      { label: "flush", href: "accordion-flush.html", sub: true, dot: "ok" }
    ]
  },
  {
    title: "Inputs & Forms",
    items: [
      { label: "Form", href: "form.html", dot: "ok" },
      { label: "simple", href: "form-simple.html", sub: true, dot: "ok" },
      { label: "simpleWithForm", href: "form-simple-with-form.html", sub: true, dot: "ok" },
      { label: "Select", href: "select.html", dot: "ok" },
      { label: "simple", href: "select-simple.html", sub: true, dot: "ok" },
      { label: "optionsOnly", href: "select-options-only.html", sub: true, dot: "ok" },
      { label: "DataList", href: "datalist.html", dot: "ok" },
      { label: "Search Input", href: "search-input.html", dot: "partial" }
    ]
  },
  {
    title: "Navigation",
    items: [
      { label: "Menu", href: "menu.html", dot: "ok" },
      { label: "simple", href: "menu-simple.html", sub: true, dot: "ok" },
      { label: "cards", href: "menu-cards.html", sub: true, dot: "ok" },
      { label: "bs5", href: "menu-bs5.html", sub: true, dot: "ok" },
      { label: "bs5Responsive (WIP)", href: "menu-bs5-responsive.html", sub: true, dot: "wip" }
    ]
  }
];

export function initStudyPage() {
  const sidebar = document.getElementById("study-sidebar");
  const currentFile = location.pathname.split("/").pop() || "";

  if (sidebar) {
    sidebar.innerHTML = STUDY_NAV.map((group) => {
      const links = group.items.map((item) => {
        const isActive = item.href === currentFile;
        const cls = [item.sub ? "sub" : "", isActive ? "active" : ""].filter(Boolean).join(" ");
        const left = item.icon
          ? `<span><i class="bi ${item.icon} me-2"></i>${item.label}</span>`
          : `<span>${item.label}</span>`;
        const right = item.dot ? `<span class="nav-dot ${item.dot}" title="${item.dot}"></span>` : "";
        return `<a href="${item.href}" class="${cls}">${left}${right}</a>`;
      }).join("");
      return `<div class="nav-section"><div class="nav-section-title">${group.title}</div>${links}</div>`;
    }).join("");
  }

  const menuBtn = document.getElementById("doc-menu-btn");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 960 && !sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
        sidebar.classList.remove("open");
      }
    });
  }

  // Wire file tabs (index.html / index.js / data.json / npm ESM)
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = group.querySelectorAll(".file-tab-btn");
    const panels = group.querySelectorAll(".file-tab-panel");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tabTarget;
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.dataset.tabPanel === target));
      });
    });
  });

  // Wire copy buttons on all .code-block-wrap blocks
  document.querySelectorAll(".code-block-wrap").forEach((wrap) => {
    const pre = wrap.querySelector("pre");
    if (!pre || wrap.querySelector(".copy-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText);
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1400);
      } catch {
        btn.textContent = "Select & Ctrl+C";
        setTimeout(() => (btn.textContent = "Copy"), 1800);
      }
    });
    wrap.appendChild(btn);
  });
}

export function bindLiveDemo({ renderFn, mainKey, subKey, targetHtmlId, initialData, afterRender }) {
  const editor = document.getElementById("demo-json-editor");
  const runBtn = document.getElementById("demo-run-btn");
  const resetBtn = document.getElementById("demo-reset-btn");
  const statusEl = document.getElementById("demo-status");

  const run = (rawText) => {
    try {
      const parsed = JSON.parse(rawText);
      const target = document.getElementById(targetHtmlId);
      if (target) target.innerHTML = "";
      renderFn({
        mainKey,
        subKey,
        raka: parsed,
        targetHtmlId,
        appendPosition: "replace",
        showLog: false
      });
      if (typeof afterRender === "function") afterRender(parsed);
      if (statusEl) {
        statusEl.className = "demo-status ok";
        statusEl.innerHTML = `<i class="bi bi-check-circle-fill"></i> Rendered <code>${mainKey}.${subKey}</code> live with <code>docs/dist/v5/min.js</code>`;
      }
    } catch (err) {
      if (statusEl) {
        statusEl.className = "demo-status err";
        statusEl.innerHTML = `<i class="bi bi-exclamation-triangle-fill"></i> Error: ${err.message}`;
      }
    }
  };

  const formatted = JSON.stringify(initialData, null, 2);
  if (editor) editor.value = formatted;
  run(formatted);

  if (runBtn && editor) runBtn.addEventListener("click", () => run(editor.value));
  if (resetBtn && editor) {
    resetBtn.addEventListener("click", () => {
      editor.value = formatted;
      run(formatted);
    });
  }
}

initStudyPage();
