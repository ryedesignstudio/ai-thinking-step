// === Checkmark SVG ===
const checkSvg = `<svg width="10" height="10" viewBox="0 0 16 16" fill="none">
  <path d="M4 8.5L6.5 11L12 5" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// === Action Icons (grey, for action list items) ===
const actionIcons = {
  browse: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M2 3h12v10H2V3z" stroke="currentColor" stroke-width="1.3"/><path d="M2 5.5h12" stroke="currentColor" stroke-width="1.3"/><circle cx="4" cy="4.2" r="0.6" fill="currentColor"/><circle cx="5.8" cy="4.2" r="0.6" fill="currentColor"/></svg>`,
  database: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><ellipse cx="8" cy="4" rx="5" ry="2" stroke="currentColor" stroke-width="1.3"/><path d="M3 4v8c0 1.1 2.24 2 5 2s5-.9 5-2V4" stroke="currentColor" stroke-width="1.3"/><path d="M3 8c0 1.1 2.24 2 5 2s5-.9 5-2" stroke="currentColor" stroke-width="1.3"/></svg>`,
  write: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M9.5 2.5l4 4L6 14H2v-4l7.5-7.5z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 3.5l4 4" stroke="currentColor" stroke-width="1.3"/></svg>`,
  chart: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><rect x="2" y="8" width="3" height="6" rx="0.5" stroke="currentColor" stroke-width="1.3"/><rect x="6.5" y="5" width="3" height="9" rx="0.5" stroke="currentColor" stroke-width="1.3"/><rect x="11" y="2" width="3" height="12" rx="0.5" stroke="currentColor" stroke-width="1.3"/></svg>`,
  calculate: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.3"/><path d="M5 5h6M5 8h6M5 11h3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  search: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4" stroke="currentColor" stroke-width="1.3"/><path d="M10 10l3.5 3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  file: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 2h5l3 3v9H4V2z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 2v3h3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  settings: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2.5" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
};

// === Colorful App logo icons (for overlapping pill badges) ===
const appLogos = {
  sap: { color: "#0070f2", bg: "#e8f2ff", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="4" width="12" height="8" rx="1.5" stroke="#0070f2" stroke-width="1.3"/><path d="M5 7.5h2M9 7.5h2M5 9.5h6" stroke="#0070f2" stroke-width="1" stroke-linecap="round"/></svg>` },
  excel: { color: "#217346", bg: "#e6f4ec", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1.5" stroke="#217346" stroke-width="1.3"/><path d="M2 6h12M2 10h12M6 2v12" stroke="#217346" stroke-width="1"/></svg>` },
  workday: { color: "#f5820d", bg: "#fef3e6", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6" r="3" stroke="#f5820d" stroke-width="1.3"/><path d="M3 13c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="#f5820d" stroke-width="1.3" stroke-linecap="round"/></svg>` },
  netsuite: { color: "#7b68ee", bg: "#f0edff", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5" stroke="#7b68ee" stroke-width="1.3"/><path d="M5.5 8l2 2 3-4" stroke="#7b68ee" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  snowflake: { color: "#29b5e8", bg: "#e6f6fc", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M3.5 5l9 6M3.5 11l9-6" stroke="#29b5e8" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="8" r="1.5" fill="#29b5e8"/></svg>` },
  oracle: { color: "#c74634", bg: "#fce8e5", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="4" width="12" height="8" rx="4" stroke="#c74634" stroke-width="1.3"/><circle cx="6" cy="8" r="1" fill="#c74634"/><circle cx="10" cy="8" r="1" fill="#c74634"/></svg>` },
  concur: { color: "#006ba6", bg: "#e5f0f7", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 2h5l3 3v9H4V2z" stroke="#006ba6" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 2v3h3" stroke="#006ba6" stroke-width="1.3"/><path d="M6 8h4M6 10h2" stroke="#006ba6" stroke-width="1" stroke-linecap="round"/></svg>` },
  report: { color: "#555", bg: "#ececef", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 2h5l3 3v9H4V2z" stroke="#555" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 2v3h3" stroke="#555" stroke-width="1.3"/></svg>` },
  spreadsheet: { color: "#217346", bg: "#e6f4ec", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="1.5" stroke="#217346" stroke-width="1.3"/><path d="M2 6h12M2 10h12M6 2v12" stroke="#217346" stroke-width="1"/></svg>` },
  document: { color: "#555", bg: "#ececef", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 2h5l3 3v9H4V2z" stroke="#555" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 2v3h3" stroke="#555" stroke-width="1.3"/></svg>` },
  chart: { color: "#e87b35", bg: "#fef0e6", svg: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="8" width="3" height="6" rx="0.5" fill="#e87b35" opacity="0.3"/><rect x="6.5" y="5" width="3" height="9" rx="0.5" fill="#e87b35" opacity="0.5"/><rect x="11" y="2" width="3" height="12" rx="0.5" fill="#e87b35" opacity="0.7"/><rect x="2" y="8" width="3" height="6" rx="0.5" stroke="#e87b35" stroke-width="1"/><rect x="6.5" y="5" width="3" height="9" rx="0.5" stroke="#e87b35" stroke-width="1"/><rect x="11" y="2" width="3" height="12" rx="0.5" stroke="#e87b35" stroke-width="1"/></svg>` },
};

// === Step Data ===
// Each action has `label` (present, -ing) and `labelDone` (past, -ed)
const stepsData = [
  {
    title: "Set the report scope",
    description: "Using Q4 FY25, Product Line revenue, monthly breakdown.",
    status: "completed",
    apps: [
      { logo: "report", name: "Report Config" },
    ],
    actions: [
      { icon: "settings", label: "Configuring parameters", labelDone: "Configured parameters" },
    ],
  },
  {
    title: "Pull financial data",
    description: "Pulling actuals, forecasts, and guidance from connected systems.",
    status: "completed",
    apps: [
      { logo: "sap", name: "SAP" },
      { logo: "excel", name: "Excel" },
      { logo: "workday", name: "Workday" },
      { logo: "netsuite", name: "Netsuite" },
      { logo: "snowflake", name: "Snowflake" },
      { logo: "oracle", name: "Oracle" },
      { logo: "concur", name: "Concur" },
    ],
    actions: [
      { icon: "database", label: "Reading database", labelDone: "Read database", detail: "actuals_q4_fy25" },
      { icon: "search", label: "Querying forecasts", labelDone: "Queried forecasts", detail: "R&O, OP2, guidance" },
      { icon: "browse", label: "Browsing", labelDone: "Browsed", detail: "https://sap.internal/financials/" },
    ],
  },
  {
    title: "Calculate variances",
    description: "Computing month-over-month deltas between actuals and each forecast.",
    status: "completed",
    apps: [
      { logo: "spreadsheet", name: "Spreadsheet" },
      { logo: "document", name: "Document" },
    ],
    actions: [
      { icon: "calculate", label: "Running calculations", labelDone: "Ran calculations" },
      { icon: "write", label: "Writing results", labelDone: "Wrote results", detail: "variance_report.xlsx" },
    ],
  },
  {
    title: "Build the report",
    description: null,
    status: "in-progress",
    apps: [
      { logo: "chart", name: "Charts" },
      { logo: "document", name: "Document" },
    ],
    actions: [
      { icon: "chart", label: "Generating charts", labelDone: "Generated charts" },
      { icon: "write", label: "Creating file", labelDone: "Created file", detail: "manna_ai/final_report.pdf" },
    ],
  },
];

// === Chevron SVG for collapsible steps ===
const chevronSvg = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// === Create a single step element ===
function createStepEl(step, renderStatus, collapsed = false) {
  const el = document.createElement("div");
  el.className = "step";
  if (collapsed) el.classList.add("step-collapsed");

  // Icon column
  let iconHtml = "";
  if (renderStatus === "completed") {
    iconHtml = `<div class="step-icon completed">${checkSvg}</div>`;
  } else if (renderStatus === "in-progress") {
    iconHtml = `<div class="step-icon in-progress"></div>`;
  } else {
    iconHtml = `<div class="step-icon pending"></div>`;
  }

  // Content column
  const titleClass = renderStatus === "completed" ? "step-title title-completed" : "step-title";
  const shimmerClass = renderStatus === "in-progress" ? " shimmer-text" : "";
  const shimmerDescClass = renderStatus === "in-progress" ? " shimmer-text-desc" : "";

  // Title row with optional chevron for completed steps
  const showChevron = renderStatus === "completed";
  const chevronHtml = showChevron
    ? `<span class="step-chevron${collapsed ? '' : ' chevron-expanded'}">${chevronSvg}</span>`
    : '';
  let titleRowHtml = `<div class="step-title-row">
    <div class="${titleClass}${shimmerClass} reveal-item">${step.title}</div>
    ${chevronHtml}
  </div>`;

  // Collapsible body: description + pills + actions
  let bodyHtml = '';

  if (step.description) {
    bodyHtml += `<div class="step-description${shimmerDescClass} reveal-item">${step.description}</div>`;
  }

  // App badges (overlapping pills)
  if (step.apps && step.apps.length > 0) {
    const MAX_VISIBLE = 3;
    const visibleApps = step.apps.slice(0, MAX_VISIBLE);
    const remaining = step.apps.length - MAX_VISIBLE;

    let appsHtml = '<div class="app-pills">';
    visibleApps.forEach((app) => {
      const logoData = appLogos[app.logo] || appLogos.document;
      appsHtml += `
        <div class="app-pill reveal-item" style="--pill-color: ${logoData.color}">
          <span class="app-pill-logo" style="background: ${logoData.bg}; color: ${logoData.color}">${logoData.svg}</span>
          <span class="app-pill-name">${app.name}</span>
        </div>
      `;
    });
    if (remaining > 0) {
      appsHtml += `<div class="app-pill-more reveal-item">${remaining} more</div>`;
    }
    appsHtml += '</div>';
    bodyHtml += appsHtml;
  }

  // Action list (smaller rectangular tags)
  if (step.actions && step.actions.length > 0) {
    const isActive = renderStatus === "in-progress";
    const isCompleted = renderStatus === "completed";
    let actionsHtml = '<div class="step-actions">';
    step.actions.forEach((action, i) => {
      const iconSvg = actionIcons[action.icon] || actionIcons.file;
      const isLastAction = isActive && i === step.actions.length - 1;
      const activeClass = isLastAction ? " action-item-active" : "";
      const detailHtml = action.detail ? `<span class="action-item-detail">${action.detail}</span>` : "";
      const displayLabel = isCompleted && action.labelDone ? action.labelDone : action.label;
      actionsHtml += `
        <div class="action-item reveal-item${activeClass}">
          <span class="action-item-dot">${iconSvg}</span>
          <span class="action-item-label">${displayLabel}</span>
          ${detailHtml}
        </div>
      `;
    });
    actionsHtml += '</div>';
    bodyHtml += actionsHtml;
  }

  // Wrap body in collapsible div for completed steps, or plain div for in-progress
  const collapsibleClass = collapsed ? "step-collapsible collapsed" : "step-collapsible";
  const bodyWrapper = renderStatus === "completed"
    ? `<div class="${collapsibleClass}">${bodyHtml}</div>`
    : `<div class="step-collapsible">${bodyHtml}</div>`;

  el.innerHTML = `
    <div class="step-icon-col">${iconHtml}</div>
    <div class="step-content">${titleRowHtml}${bodyWrapper}</div>
  `;

  // Add click-to-toggle for completed collapsed steps
  if (renderStatus === "completed") {
    const titleRow = el.querySelector(".step-title-row");
    titleRow.addEventListener("click", () => {
      const collapsible = el.querySelector(".step-collapsible");
      const chevron = el.querySelector(".step-chevron");
      const isCollapsed = collapsible.classList.contains("collapsed");
      if (isCollapsed) {
        collapsible.classList.remove("collapsed");
        chevron.classList.add("chevron-expanded");
        el.classList.remove("step-collapsed");
      } else {
        collapsible.classList.add("collapsed");
        chevron.classList.remove("chevron-expanded");
        el.classList.add("step-collapsed");
      }
    });
  }

  return el;
}

// === Toggle thinking steps visibility ===
function toggleThinking() {
  const container = document.getElementById("stepsContainer");
  const chevron = document.getElementById("thinkingChevron");

  if (container.classList.contains("expanded")) {
    container.classList.remove("expanded");
    container.classList.add("collapsed");
    chevron.classList.add("rotated");
  } else {
    container.classList.remove("collapsed");
    container.classList.add("expanded");
    chevron.classList.remove("rotated");
  }
}

// === Reveal inner elements with sequenced animation ===
// Title + description first, then app pills left-to-right, then action items slowly after
function revealInnerElements(stepEl, baseDelay) {
  const TITLE_DESC_STAGGER = 200;
  const PILL_STAGGER = 150; // faster for pills (left-to-right feel)
  const ACTION_STAGGER = 350; // slower for action items

  // Separate elements by type
  const titleEl = stepEl.querySelector(".step-title");
  const descEl = stepEl.querySelector(".step-description");
  const pillEls = stepEl.querySelectorAll(".app-pill.reveal-item, .app-pill-more.reveal-item");
  const actionEls = stepEl.querySelectorAll(".action-item.reveal-item");

  let delay = baseDelay;

  // 1. Title
  if (titleEl && titleEl.classList.contains("reveal-item")) {
    setTimeout(() => { titleEl.classList.add("revealed"); scrollToBottom(); }, delay);
    delay += TITLE_DESC_STAGGER;
  }

  // 2. Description
  if (descEl && descEl.classList.contains("reveal-item")) {
    setTimeout(() => { descEl.classList.add("revealed"); scrollToBottom(); }, delay);
    delay += TITLE_DESC_STAGGER;
  }

  // 3. App pills one by one (left to right)
  pillEls.forEach((pill) => {
    setTimeout(() => { pill.classList.add("revealed"); scrollToBottom(); }, delay);
    delay += PILL_STAGGER;
  });

  // Small pause between pills and actions
  if (pillEls.length > 0 && actionEls.length > 0) {
    delay += 200;
  }

  // 4. Action items slowly
  actionEls.forEach((action) => {
    setTimeout(() => { action.classList.add("revealed"); scrollToBottom(); }, delay);
    delay += ACTION_STAGGER;
  });

  return delay - baseDelay; // return total reveal duration
}

// === Calculate how long a step needs to fully reveal its inner items ===
function getRevealDuration(step) {
  const TITLE_DESC_STAGGER = 200;
  const PILL_STAGGER = 150;
  const ACTION_STAGGER = 350;

  let duration = 0;
  // title
  duration += TITLE_DESC_STAGGER;
  // description
  if (step.description) duration += TITLE_DESC_STAGGER;
  // app pills
  const MAX_VISIBLE = 3;
  const pillCount = Math.min(step.apps ? step.apps.length : 0, MAX_VISIBLE);
  const hasMore = step.apps && step.apps.length > MAX_VISIBLE ? 1 : 0;
  duration += (pillCount + hasMore) * PILL_STAGGER;
  // gap between pills and actions
  if (pillCount > 0 && step.actions && step.actions.length > 0) duration += 200;
  // actions
  if (step.actions) duration += step.actions.length * ACTION_STAGGER;

  return duration;
}

// === Auto-scroll chat bubble to bottom ===
function scrollToBottom() {
  const container = document.getElementById("stepsContainer");
  if (!container) return;
  const steps = container.querySelectorAll(".step");
  if (steps.length === 0) return;
  const lastStep = steps[steps.length - 1];
  // scrollIntoView works even during max-height transitions
  lastStep.scrollIntoView({ behavior: "smooth", block: "end" });
}

// === Animate steps with loading states ===
let scrollInterval = null;
let animationTimeouts = [];
function clearAnimationTimeouts() {
  animationTimeouts.forEach(id => clearTimeout(id));
  animationTimeouts = [];
  if (scrollInterval) { clearInterval(scrollInterval); scrollInterval = null; }
}
function animateSteps(startDelay = 0, collapseCompleted = true) {
  clearAnimationTimeouts();
  const container = document.getElementById("stepsContainer");
  container.innerHTML = "";
  // Reset scroll
  const bubble = document.querySelector(".chat-bubble");
  if (bubble) bubble.scrollTop = 0;

  // Continuous scroll-to-bottom ticker during animation
  if (scrollInterval) clearInterval(scrollInterval);
  scrollInterval = setInterval(() => {
    const steps = container.querySelectorAll(".step");
    if (steps.length > 0) {
      steps[steps.length - 1].scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, 150);

  const INNER_REVEAL_START = 100; // delay after step appears before inner items reveal
  const LINGER_AFTER_REVEAL = 300; // shimmer stays 300ms after all items revealed

  // Calculate cumulative time for each step
  let cumulativeTime = startDelay;

  stepsData.forEach((step, i) => {
    const stepTime = cumulativeTime;
    const revealDuration = getRevealDuration(step);
    // Total time this step stays in loading: reveal all items + linger
    const loadingDuration = INNER_REVEAL_START + revealDuration + LINGER_AFTER_REVEAL;

    // Show step in loading state first
    animationTimeouts.push(setTimeout(() => {
      const el = createStepEl(step, "in-progress");
      container.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("visible");
        revealInnerElements(el, INNER_REVEAL_START);
        scrollToBottom();
      });
    }, stepTime));

    // Transition to completed state after all items revealed + linger
    if (step.status === "completed") {
      const shouldCollapse = collapseCompleted && i < stepsData.length - 1;
      animationTimeouts.push(setTimeout(() => {
        const steps = container.querySelectorAll(".step");
        const currentStep = steps[i];
        if (currentStep) {
          const newEl = createStepEl(step, "completed", shouldCollapse);
          newEl.classList.add("visible");
          // Instantly reveal all inner elements on completed steps
          newEl.querySelectorAll(".reveal-item").forEach(item => item.classList.add("revealed"));
          currentStep.replaceWith(newEl);
        }
      }, stepTime + loadingDuration));
    }
    // in-progress stays as spinner

    // Next step starts right after this one completes (or after loading for in-progress)
    if (step.status === "completed") {
      cumulativeTime = stepTime + loadingDuration + 200; // 200ms gap between steps
    } else {
      cumulativeTime = stepTime + loadingDuration;
    }
  });

  // Stop the scroll ticker after all animations are done + buffer
  animationTimeouts.push(setTimeout(() => {
    if (scrollInterval) {
      clearInterval(scrollInterval);
      scrollInterval = null;
    }
  }, cumulativeTime + 1000));
}

// === Toggle between modes ===
let currentMode = "A";
function switchMode(mode) {
  currentMode = mode;
  document.getElementById("toggleA").classList.toggle("active", mode === "A");
  document.getElementById("toggleB").classList.toggle("active", mode === "B");

  const bubble = document.querySelector(".chat-bubble");
  const message = document.querySelector(".chat-message");
  const container = document.querySelector(".demo-container");

  if (mode === "A") {
    // Constrained scrollable container
    document.body.classList.remove("no-scroll-mode");
    container.classList.remove("no-scroll");
    message.classList.remove("no-scroll");
    bubble.classList.remove("no-scroll");
    animateSteps(300, true);
  } else {
    // Growing container, page scrolls
    document.body.classList.add("no-scroll-mode");
    container.classList.add("no-scroll");
    message.classList.add("no-scroll");
    bubble.classList.add("no-scroll");
    animateSteps(300, false);
  }
}

// === Init ===
document.addEventListener("DOMContentLoaded", () => {
  animateSteps(600);
});
