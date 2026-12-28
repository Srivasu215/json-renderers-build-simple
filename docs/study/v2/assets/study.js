// Shared cascading Examples hover menu & interactive helpers for docs/study/v2/*
const EXAMPLES_MEGA = [
  {
    key: "table", label: "Table", icon: "bi-table", overview: "table.html",
    items: [
      { label: "simple", sub: "table.simple", href: "table-simple.html", dot: "ok" },
      { label: "headerOnly", sub: "table.headerOnly", href: "table-header-only.html", dot: "ok" },
      { label: "bodyOnly", sub: "table.bodyOnly", href: "table-body-only.html", dot: "ok" },
      { label: "withFooter", sub: "table.withFooter", href: "table-with-footer.html", dot: "ok" },
      { label: "simpleSortable", sub: "table.simpleSortable", href: "table-simple-sortable.html", dot: "ok" },
      { label: "simpleWithSearch", sub: "table.simpleWithSearch", href: "table-simple-with-search.html", dot: "ok" },
      { label: "full (WIP)", sub: "table.full", href: "table-full.html", dot: "wip" }
    ]
  },
  {
    key: "form", label: "Form", icon: "bi-ui-checks", overview: "form.html",
    items: [
      { label: "simple", sub: "form.simple", href: "form-simple.html", dot: "ok" },
      { label: "simpleWithForm", sub: "form.simpleWithForm", href: "form-simple-with-form.html", dot: "ok" }
    ]
  },
  {
    key: "select", label: "Select", icon: "bi-menu-button-wide", overview: "select.html",
    items: [
      { label: "simple", sub: "select.simple", href: "select-simple.html", dot: "ok" },
      { label: "optionsOnly", sub: "select.optionsOnly", href: "select-options-only.html", dot: "ok" }
    ]
  },
  {
    key: "menu", label: "Menu", icon: "bi-compass", overview: "menu.html",
    items: [
      { label: "simple", sub: "menu.simple", href: "menu-simple.html", dot: "ok" },
      { label: "cards", sub: "menu.cards", href: "menu-cards.html", dot: "ok" },
      { label: "bs5", sub: "menu.bs5", href: "menu-bs5.html", dot: "ok" },
      { label: "bs5Responsive (WIP)", sub: "menu.bs5Responsive", href: "menu-bs5-responsive.html", dot: "wip" }
    ]
  },
  {
    key: "card", label: "Card", icon: "bi-card-heading", overview: "card.html",
    items: [
      { label: "simple", sub: "card.simple", href: "card-simple.html", dot: "ok" },
      { label: "withHeader", sub: "card.withHeader", href: "card-with-header.html", dot: "ok" },
      { label: "withFooter", sub: "card.withFooter", href: "card-with-footer.html", dot: "ok" },
      { label: "imageTop", sub: "card.imageTop", href: "card-image-top.html", dot: "partial" }
    ]
  },
  {
    key: "list", label: "List", icon: "bi-list-ul", overview: "list.html",
    items: [
      { label: "simple", sub: "list.simple", href: "list-simple.html", dot: "ok" },
      { label: "group", sub: "list.group", href: "list-group.html", dot: "ok" },
      { label: "ordered", sub: "list.ordered", href: "list-ordered.html", dot: "ok" }
    ]
  },
  {
    key: "accordion", label: "Accordion", icon: "bi-chevron-bar-expand", overview: "accordion.html",
    items: [
      { label: "simple", sub: "accordion.simple", href: "accordion-simple.html", dot: "ok" },
      { label: "flush", sub: "accordion.flush", href: "accordion-flush.html", dot: "ok" }
    ]
  },
  {
    key: "datalist", label: "DataList", icon: "bi-search", overview: "datalist.html",
    items: [
      { label: "simple", sub: "dataList.simple", href: "datalist.html", dot: "ok" }
    ]
  },
  {
    key: "searchInput", label: "Search Input", icon: "bi-input-cursor-text", overview: "search-input.html",
    items: [
      { label: "simple", sub: "searchInput.simple", href: "search-input.html", dot: "partial" }
    ]
  }
];

function initExamplesHoverMenu() {
  const trigger = document.querySelector("[data-examples-menu]");
  if (!trigger || trigger.closest(".ex-menu-wrap")) return;

  const prefix = trigger.dataset.prefix || "";
  const wrap = document.createElement("div");
  wrap.className = "ex-menu-wrap";
  trigger.parentNode.insertBefore(wrap, trigger);
  wrap.appendChild(trigger);

  const mega = document.createElement("div");
  mega.className = "ex-mega";

  const catsHtml = EXAMPLES_MEGA.map((c, i) => `
    <a class="ex-cat-item ${i === 0 ? "active" : ""}" href="${prefix}${c.overview}" data-cat="${c.key}">
      <span class="left"><i class="bi ${c.icon}"></i><span>${c.label}</span></span>
      <span class="d-inline-flex align-items-center gap-1"><span class="count">${c.items.length}</span><i class="bi bi-chevron-right" style="font-size:.65rem;opacity:.6"></i></span>
    </a>`).join("");

  const panelsHtml = EXAMPLES_MEGA.map((c, i) => `
    <div class="ex-sub-list ${i === 0 ? "active" : ""}" data-panel="${c.key}">
      <div class="ex-mega-items-head">
        <span>${c.label} Examples</span>
        <a href="${prefix}${c.overview}">View all →</a>
      </div>
      ${c.items.map((it) => `
        <a class="ex-sub-item" href="${prefix}${it.href}">
          <span class="sub-main">
            <strong>${it.label}</strong>
            <span class="sub-key">${it.sub}</span>
          </span>
          <span class="nav-dot ${it.dot}" title="${it.dot}"></span>
        </a>`).join("")}
    </div>`).join("");

  mega.innerHTML = `
    <div class="ex-mega-cats">${catsHtml}</div>
    <div class="ex-mega-items">${panelsHtml}</div>
  `;
  wrap.appendChild(mega);

  const catBtns = mega.querySelectorAll(".ex-cat-item");
  const subLists = mega.querySelectorAll(".ex-sub-list");

  const activate = (key) => {
    catBtns.forEach((b) => b.classList.toggle("active", b.dataset.cat === key));
    subLists.forEach((p) => p.classList.toggle("active", p.dataset.panel === key));
  };

  catBtns.forEach((btn) => {
    btn.addEventListener("mouseenter", () => activate(btn.dataset.cat));
    btn.addEventListener("focus", () => activate(btn.dataset.cat));
  });

  // Toggle open on click for touch / mobile users
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    wrap.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) wrap.classList.remove("open");
  });
}

export function initStudyPage() {
  initExamplesHoverMenu();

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
