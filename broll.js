(() => {
  const data = window.BROLL_CATALOG;
  if (!data) return;

  const state = { family: "all", query: "", stage: "dark", safe: false, sequence: [] };
  const $ = (selector, root = document) => root.querySelector(selector);
  const grid = $("#br-grid");
  const toast = $("#br-toast");

  const icon = (className = "") => `<i class="${className}"></i>`;
  const repeat = (count, className) => Array.from({ length: count }, (_, index) => `<i class="${className}" style="--n:${index}"></i>`).join("");

  function productScene(key) {
    const scenes = {
      "pedestal-orbit": `<b class="br-plinth"></b><i class="br-product bottle"></i><i class="br-orbit"></i><i class="br-light"></i>`,
      "macro-sweep": `<i class="br-macro-surface"></i><i class="br-macro-edge"></i><i class="br-focus-line"></i>`,
      "unbox-reveal": `<i class="br-box base"></i><i class="br-box lid"></i><i class="br-product jar"></i><i class="br-tissue left"></i><i class="br-tissue right"></i>`,
      "color-lineup": `<i class="br-product can one"></i><i class="br-product can two"></i><i class="br-product can three"></i><i class="br-floor-line"></i>`,
      "use-gesture": `<i class="br-product device"></i><i class="br-hand"></i><i class="br-tap-ring"></i>`,
      "parts-flatlay": `<i class="br-part core"></i>${repeat(6, "br-part satellite")}<i class="br-guide-ring"></i>`,
      "reflection-pass": `<i class="br-product flacon"></i><i class="br-mirror"></i><i class="br-reflection"></i>`,
      "shadow-study": `<i class="br-product monolith"></i><i class="br-hard-shadow"></i><i class="br-sun-disc"></i>`,
      "pack-turn": `<i class="br-package"><b></b><em></em></i><i class="br-turn-arrow"></i>`,
      "before-after": `<i class="br-object-before"></i><i class="br-object-after"></i><i class="br-wipe"></i>`,
    };
    return scenes[key];
  }

  function processScene(key) {
    const scenes = {
      "sketch-build": `<svg viewBox="0 0 320 180" aria-hidden="true"><path class="sketch ghost" d="M68 138 150 42l101 96M99 138V96h111v42M131 138V112h45v26"/><path class="sketch solid" d="M68 138 150 42l101 96M99 138V96h111v42M131 138V112h45v26"/></svg>`,
      "cursor-flow": `<i class="br-ui panel"></i>${repeat(3, "br-ui step")}<i class="br-cursor"></i><i class="br-confirm"></i>`,
      "dashboard-pulse": `<i class="br-dash chart">${repeat(5, "bar")}</i><i class="br-dash ring"></i><i class="br-dash metric"></i>`,
      "upload-complete": `<i class="br-file"></i><i class="br-upload-track"><b></b></i><i class="br-upload-target"></i>`,
      "cards-sort": `${repeat(6, "br-sort-card")}<i class="br-sort-axis"></i>`,
      "route-trace": `<svg viewBox="0 0 320 180" aria-hidden="true"><path class="route-base" d="M25 139C70 40 118 155 165 72S244 128 297 35"/><path class="route-live" d="M25 139C70 40 118 155 165 72S244 128 297 35"/></svg>${repeat(4, "br-route-node")}`,
      "scan-confirm": `<i class="br-scan-object"></i><i class="br-scan-beam"></i><i class="br-scan-corners"></i><i class="br-checkmark"></i>`,
      "terminal-deploy": `<i class="br-terminal">${repeat(5, "code-line")}</i><i class="br-deploy-cube"></i>${repeat(4, "br-code-block")}`,
      "review-stamp": `<i class="br-document"></i>${repeat(3, "br-comment-dot")}<i class="br-approval-ring"></i>`,
      "timeline-scrub": `<i class="br-timeline">${repeat(5, "clip-block")}</i><i class="br-playhead"></i><i class="br-preview-window"></i>`,
    };
    return scenes[key];
  }

  function peopleScene(key) {
    const scenes = {
      "hands-type": `<i class="br-keyboard">${repeat(12, "key")}</i><i class="br-hand left"></i><i class="br-hand right"></i><i class="br-notebook"></i>`,
      "notebook-mark": `<i class="br-notebook open"><b></b><em></em></i><i class="br-pen"></i><i class="br-drawn-line"></i>`,
      "desk-reset": `${repeat(5, "br-desk-item")}<i class="br-desk-grid"></i>`,
      "phone-scroll": `<i class="br-phone"><b>${repeat(4, "feed-card")}</b></i><i class="br-thumb"></i>`,
      "over-shoulder": `<i class="br-person-back"></i><i class="br-review-screen">${repeat(4, "tile")}</i><i class="br-screen-glow"></i>`,
      "walk-in": `<i class="br-walker"><b></b><em></em></i><i class="br-drop-object"></i><i class="br-walk-line"></i>`,
      "table-sync": `<i class="br-table"></i>${repeat(3, "br-team-hand")} ${repeat(4, "br-team-card")}`,
      "object-handoff": `<i class="br-hand giver"></i><i class="br-hand receiver"></i><i class="br-handoff-object"></i>`,
      "craft-detail": `<i class="br-material"></i><i class="br-craft-hand"></i><i class="br-fold-line"></i><i class="br-tool"></i>`,
      "small-win": `<i class="br-finished-work"></i>${repeat(3, "br-win-hand")} ${repeat(8, "br-spark")}`,
    };
    return scenes[key];
  }

  function placeScene(key) {
    const scenes = {
      "city-dawn": `${repeat(8, "br-building")}<i class="br-dawn"></i><i class="br-sun"></i>`,
      "studio-light": `<i class="br-studio-floor"></i>${repeat(3, "br-studio-lamp")}<i class="br-studio-sweep"></i>`,
      "office-entry": `<i class="br-door left"></i><i class="br-door right"></i><i class="br-office-depth"></i><i class="br-floor-reflect"></i>`,
      "window-reflection": `<i class="br-window"></i>${repeat(4, "br-reflection-bar")}<i class="br-vase"></i>`,
      "commute-lines": `${repeat(7, "br-travel-line")}<i class="br-road"></i><i class="br-horizon"></i>`,
      "nature-breathe": `${repeat(9, "br-leaf")}<i class="br-nature-gap"></i>`,
      "architecture-pan": `${repeat(5, "br-column")}<i class="br-courtyard"></i><i class="br-arch-shadow"></i>`,
      "neon-night": `${repeat(4, "br-neon")}<i class="br-wet-road"></i>${repeat(5, "br-night-light")}`,
      "warehouse-depth": `${repeat(8, "br-rack")}<i class="br-warehouse-path"></i><i class="br-signal"></i>`,
      "desk-morning": `<i class="br-morning-desk"></i><i class="br-mug"></i><i class="br-morning-device"></i><i class="br-morning-light"></i>`,
    };
    return scenes[key];
  }

  function textureScene(key) {
    const scenes = {
      "gradient-veil": `${repeat(3, "br-veil")}`,
      "chromatic-glass": `${repeat(4, "br-glass-pane")}<i class="br-prism"></i>`,
      "ink-bloom": `<i class="br-ink one"></i><i class="br-ink two"></i><i class="br-ink-clear"></i>`,
      "paper-fold": `<i class="br-paper"><b></b><em></em><span></span></i>`,
      "light-leak": `<i class="br-leak warm"></i><i class="br-leak cool"></i><i class="br-lens-ring"></i>`,
      "liquid-metal": `<i class="br-metal"></i><i class="br-metal-core"></i><i class="br-metal-glint"></i>`,
      "grain-field": `${repeat(18, "br-grain-dot")}<i class="br-grain-wave"></i>`,
      "shadow-blinds": `${repeat(7, "br-blind-shadow")}<i class="br-copy-window"></i>`,
      "particle-drift": `${repeat(22, "br-particle")}<i class="br-particle-ring"></i>`,
      "fabric-wave": `<i class="br-fabric"></i>${repeat(5, "br-fabric-ridge")}<i class="br-fabric-light"></i>`,
    };
    return scenes[key];
  }

  function sceneFor(shot) {
    const renderer = { product: productScene, process: processScene, people: peopleScene, place: placeScene, texture: textureScene }[shot.family];
    return `<div class="br-scene family-${shot.family}" data-visual="${shot.visual}" aria-hidden="true">${renderer(shot.visual)}<span class="br-safe-frame"><b>9:16 safe</b></span><span class="br-progress"></span></div>`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 1700);
  }

  async function copyText(text, message) {
    try { await navigator.clipboard.writeText(text); showToast(message); }
    catch { showToast("Clipboard unavailable"); }
  }

  function familyGuide() {
    $("#br-family-guide").innerHTML = data.families.map((family) => `<article style="--family:${family.color}"><span>${family.number}</span><h3>${family.title}</h3><p>${family.description}</p><strong>10 shots</strong></article>`).join("");
    $("#br-family-filters").innerHTML = `<button type="button" class="active" data-family="all">All <span>50</span></button>${data.families.map((family) => `<button type="button" data-family="${family.id}">${family.short} <span>10</span></button>`).join("")}`;
  }

  function card(shot) {
    const selected = state.sequence.includes(shot.id);
    return `<article class="br-card" data-id="${shot.id}" data-family="${shot.family}">
      <div class="br-card-frame">${sceneFor(shot)}<span class="br-frame-index">${String(shot.index).padStart(2, "0")}</span><span class="br-role">${shot.role}</span></div>
      <div class="br-card-body">
        <div class="br-card-meta"><span>${shot.familyTitle}</span><code>${shot.durationSeconds}s · loop</code></div>
        <h3>${shot.title}</h3><p>${shot.description}</p>
        <div class="br-tags">${shot.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <button class="br-play" type="button" aria-pressed="false"><span>▶</span> Play / pin motion</button>
        <div class="br-card-actions"><button type="button" data-action="generation">Copy video prompt</button><button type="button" data-action="hyperframes">Copy HyperFrames</button></div>
        <button class="br-add${selected ? " selected" : ""}" type="button" data-action="sequence" aria-pressed="${selected}">${selected ? "✓ In sequence" : "+ Add to sequence"}</button>
      </div></article>`;
  }

  function visibleShots() {
    const query = state.query.trim().toLowerCase();
    return data.shots.filter((shot) => (state.family === "all" || shot.family === state.family) && (!query || [shot.title, shot.description, shot.familyTitle, shot.role, ...shot.tags].join(" ").toLowerCase().includes(query)));
  }

  function renderCards() {
    const shots = visibleShots();
    grid.innerHTML = shots.map(card).join("");
    $("#br-results").textContent = `${shots.length} of ${data.shots.length} shots`;
    grid.classList.toggle("is-light", state.stage === "light");
    grid.classList.toggle("show-safe", state.safe);
  }

  function renderSequence() {
    const shots = state.sequence.map((id) => data.shots.find((shot) => shot.id === id)).filter(Boolean);
    $("#br-sequence").innerHTML = shots.map((shot, index) => `<article data-id="${shot.id}"><span>${String(index + 1).padStart(2, "0")} · ${shot.role}</span><strong>${shot.title}</strong><small>${shot.durationSeconds}s</small><button type="button" aria-label="Remove ${shot.title}">×</button></article>`).join("");
    $("#br-sequence-empty").hidden = shots.length > 0;
    const runtime = shots.reduce((sum, shot) => sum + shot.durationSeconds, 0);
    $("#br-runtime").textContent = `${runtime}s`;
    const roles = new Set(shots.map((shot) => shot.role));
    const missingRoles = [["hook", "an opener"], ["proof", "a proof shot"], ["close", "an ending"]].filter(([role]) => !roles.has(role)).map(([, label]) => label);
    $("#br-role-note").textContent = !shots.length ? "Begin with a hook, then add proof or detail and finish with a close." : `${roles.size} edit role${roles.size === 1 ? "" : "s"} represented${missingRoles.length ? ` · consider ${missingRoles.join(", ")}` : " · complete story arc covered"}.`;
    $("#br-copy-sequence").disabled = !shots.length;
    $("#br-clear-sequence").disabled = !shots.length;
  }

  function sequencePrompt() {
    const shots = state.sequence.map((id) => data.shots.find((shot) => shot.id === id));
    const steps = shots.map((shot, index) => `${index + 1}. ${shot.title} (${shot.durationSeconds}s, ${shot.role}) — ${shot.description}`).join("\n");
    return `Create a modular branded social video in HyperFrames for [BRAND / CAMPAIGN] using this B-roll sequence:\n${steps}\n\nUse primary colour ${getComputedStyle(document.documentElement).getPropertyValue("--br-primary").trim()} and secondary colour ${getComputedStyle(document.documentElement).getPropertyValue("--br-secondary").trim()}. Keep footage text-free and crop-safe for 16:9, 4:5, 1:1 and 9:16. Add separate typographic overlays only in the parent composition. Use deterministic, seek-safe animation, register paused timelines on window.__timelines, and run npm run check before previewing.`;
  }

  function renderSources() {
    $("#br-source-grid").innerHTML = data.sources.map((source, index) => `<a href="${source.url}" target="_blank" rel="noreferrer"><span>${String(index + 1).padStart(2, "0")} · ${source.kind}</span><h3>${source.title}</h3><p>${source.note}</p><strong>Open source ↗</strong></a>`).join("");
  }

  familyGuide(); renderCards(); renderSequence(); renderSources();

  $("#br-family-filters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-family]"); if (!button) return;
    state.family = button.dataset.family;
    $("#br-family-filters .active")?.classList.remove("active"); button.classList.add("active"); renderCards();
  });
  $("#br-search").addEventListener("input", (event) => { state.query = event.target.value; renderCards(); });
  $("#br-reset").addEventListener("click", () => { state.family = "all"; state.query = ""; $("#br-search").value = ""; $("#br-family-filters .active")?.classList.remove("active"); $("#br-family-filters [data-family=all]").classList.add("active"); renderCards(); });
  document.addEventListener("keydown", (event) => { if (event.key === "/" && !/INPUT|TEXTAREA/.test(event.target.tagName)) { event.preventDefault(); $("#br-search").focus(); } });

  grid.addEventListener("click", (event) => {
    const cardElement = event.target.closest(".br-card"); if (!cardElement) return;
    const shot = data.shots.find((entry) => entry.id === cardElement.dataset.id);
    const play = event.target.closest(".br-play");
    if (play) { const pinned = cardElement.classList.toggle("is-pinned"); play.setAttribute("aria-pressed", String(pinned)); play.innerHTML = `<span>${pinned ? "Ⅱ" : "▶"}</span> ${pinned ? "Motion pinned" : "Play / pin motion"}`; return; }
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action === "generation") copyText(shot.generationPrompt, "Video prompt copied");
    if (action === "hyperframes") copyText(shot.hyperframesPrompt, "HyperFrames recipe copied");
    if (action === "sequence") {
      if (state.sequence.includes(shot.id)) state.sequence = state.sequence.filter((id) => id !== shot.id);
      else if (state.sequence.length < 6) state.sequence.push(shot.id);
      else { showToast("Sequence limit is six shots"); return; }
      renderCards(); renderSequence();
    }
  });

  $("#br-sequence").addEventListener("click", (event) => { const row = event.target.closest("article[data-id]"); if (!row || !event.target.closest("button")) return; state.sequence = state.sequence.filter((id) => id !== row.dataset.id); renderCards(); renderSequence(); });
  $("#br-copy-sequence").addEventListener("click", () => copyText(sequencePrompt(), "Sequence prompt copied"));
  $("#br-clear-sequence").addEventListener("click", () => { state.sequence = []; renderCards(); renderSequence(); });
  $("#br-primary").addEventListener("input", (event) => document.documentElement.style.setProperty("--br-primary", event.target.value));
  $("#br-secondary").addEventListener("input", (event) => document.documentElement.style.setProperty("--br-secondary", event.target.value));
  $(".br-stage-toggle").addEventListener("click", (event) => { const button = event.target.closest("button"); if (!button) return; state.stage = button.dataset.stage; $(".br-stage-toggle [aria-pressed=true]")?.setAttribute("aria-pressed", "false"); button.setAttribute("aria-pressed", "true"); renderCards(); });
  $("#br-safe-toggle").addEventListener("click", (event) => { state.safe = !state.safe; event.currentTarget.setAttribute("aria-pressed", String(state.safe)); event.currentTarget.textContent = state.safe ? "Hide safe zones" : "Show safe zones"; renderCards(); });
})();
