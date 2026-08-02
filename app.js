(() => {
  const data = window.HF_CATALOG;
  if (!data) throw new Error("Catalog data did not load.");

  const state = { query: "", type: "all", category: "all" };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
  const fmtDimensions = (d) => d ? `${d.width}×${d.height}` : "Host-sized";
  const toast = $("#toast");
  let toastTimer;

  function copy(text) {
    navigator.clipboard?.writeText(text).catch(() => {});
    toast.textContent = "Copied · " + text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function setStats() {
    $("#stat-blocks").textContent = data.official.filter((item) => item.type === "block").length;
    $("#stat-components").textContent = data.official.filter((item) => item.type === "component").length;
    $("#stat-examples").textContent = data.examples.length;
    $("#stat-sfx").textContent = data.sfx.length;
  }

  function renderCategoryFilters() {
    const categories = [...new Set(data.official.map((item) => item.category))].sort();
    $("#category-filters").innerHTML = ["all", ...categories].map((category) =>
      `<button type="button" class="${category === state.category ? "active" : ""}" data-category="${esc(category)}">${category === "all" ? "All categories" : esc(category)}</button>`
    ).join("");
  }

  function itemSearchText(item) {
    return [item.name, item.title, item.description, item.category, ...(item.tags || [])].join(" ").toLowerCase();
  }

  function officialCard(item) {
    const tags = (item.tags || []).slice(0, 4).map((tag) => `<span>${esc(tag)}</span>`).join("");
    const motionClass = item.video ? " has-motion" : item.type === "component" ? " static-component" : "";
    const motionPreview = item.video
      ? `<video class="asset-motion" muted loop playsinline preload="none" poster="${esc(item.preview)}" data-src="${esc(item.video)}" aria-hidden="true"></video>
         <span class="motion-badge"><i></i> Hover to play · ${esc(item.videoDuration)}s</span>
         <span class="motion-progress" style="--motion-duration:${esc(item.videoDuration)}s" aria-hidden="true"></span>`
      : item.type === "component"
        ? `<span class="motion-badge static-badge">Static texture effect</span>`
        : "";
    return `<article class="asset-card${motionClass}" data-name="${esc(item.name)}">
      <div class="asset-visual"><img src="${esc(item.preview)}" alt="Preview of ${esc(item.title)}" loading="lazy" />${motionPreview}</div>
      <div class="asset-body">
        <div class="asset-meta"><span class="asset-type ${esc(item.type)}">${esc(item.type)}</span><span>${esc(item.category)}</span></div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.description)}</p>
        <div class="tag-row">${tags}</div>
      </div>
      <button class="card-open" type="button" data-open="${esc(item.name)}">Open ${esc(item.title)} details</button>
    </article>`;
  }

  function renderOfficial() {
    const query = state.query.trim().toLowerCase();
    const filtered = data.official.filter((item) => {
      if (state.type !== "all" && item.type !== state.type) return false;
      if (state.category !== "all" && item.category !== state.category) return false;
      return !query || itemSearchText(item).includes(query);
    });
    $("#official-grid").innerHTML = filtered.map(officialCard).join("");
    const motionCount = filtered.filter((item) => item.video).length;
    $("#results-count").textContent = `${filtered.length} items · ${motionCount} motion previews`;
    $("#preview-guidance").textContent = state.type === "component"
      ? "24 animated components play on hover; click for controls. Texture Mask Text is intentionally static."
      : state.type === "block"
        ? "Every official block has a motion preview. Hover to play; click for a larger controlled player."
        : "Hover any motion-labelled card to play. Click an official item for a larger controlled player.";
    $("#empty-state").hidden = filtered.length > 0;
    renderCategoryFilters();
  }

  function openDetails(name) {
    const item = data.official.find((candidate) => candidate.name === name);
    if (!item) return;
    const tags = (item.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("");
    const detailMedia = item.video
      ? `<div class="dialog-media"><video class="dialog-video" src="${esc(item.video)}" poster="${esc(item.preview)}" controls autoplay muted loop playsinline></video><span class="dialog-motion-label"><i></i> Official motion render · ${esc(item.videoDuration)}s loop</span></div>`
      : `<div class="dialog-media"><img class="dialog-visual" src="${esc(item.preview)}" alt="Preview of ${esc(item.title)}" />${item.type === "component" ? '<span class="dialog-motion-label static"><i></i> Static styling component · no timeline animation</span>' : ""}</div>`;
    $("#dialog-content").innerHTML = `
      ${detailMedia}
      <div class="dialog-body">
        <p class="section-kicker">Official ${esc(item.type)} · ${esc(item.category)}</p>
        <h2>${esc(item.title)}</h2>
        <p>${esc(item.description)}</p>
        <div class="tag-row">${tags}</div>
        <div class="dialog-facts">
          <div><span>Registry name</span><strong>${esc(item.name)}</strong></div>
          <div><span>Canvas</span><strong>${esc(fmtDimensions(item.dimensions))}</strong></div>
          <div><span>Duration</span><strong>${item.duration ? `${esc(item.duration)}s` : "Host timeline"}</strong></div>
        </div>
        <div class="command-box"><code>${esc(item.command)}</code><button type="button" data-copy="${esc(item.command)}">Copy</button></div>
        <div class="dialog-links"><a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">GitHub source ↗</a><a href="${esc(item.docsUrl)}" target="_blank" rel="noreferrer">Catalog page ↗</a></div>
      </div>`;
    $("#detail-dialog").showModal();
  }

  function ensureVideoSource(video) {
    if (!video || video.src || !video.dataset.src) return;
    video.src = video.dataset.src;
    video.load();
  }

  function playOfficialMotion(card) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = $(".asset-motion", card);
    if (!video) return;
    ensureVideoSource(video);
    card.classList.add("is-playing");
    video.play().catch(() => card.classList.remove("is-playing"));
  }

  function stopOfficialMotion(card) {
    const video = $(".asset-motion", card);
    if (!video) return;
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
    card.classList.remove("is-playing");
  }

  function stopCommunityMotion(card, resetPinned = false) {
    const video = $("video", card);
    if (!video) return;
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
    card.classList.remove("is-playing");
    if (resetPinned) {
      card.classList.remove("is-pinned");
      const button = $("[data-community-play]", card);
      if (button) {
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", `Play ${$("h4", card)?.textContent || "asset"} preview`);
        $("span", button).textContent = "▶";
      }
    }
  }

  function playCommunityMotion(card, manual = false) {
    if (!manual && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = $("video", card);
    if (!video) return;
    ensureVideoSource(video);
    card.classList.add("is-playing");
    video.play().catch(() => card.classList.remove("is-playing"));
  }

  function toggleCommunityMotion(card) {
    if (card.classList.contains("is-pinned")) {
      stopCommunityMotion(card, true);
      return;
    }
    $$(".community-card.is-pinned").forEach((candidate) => stopCommunityMotion(candidate, true));
    card.classList.add("is-pinned");
    const button = $("[data-community-play]", card);
    if (button) {
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", `Pause ${$("h4", card)?.textContent || "asset"} preview`);
      $("span", button).textContent = "Ⅱ";
    }
    playCommunityMotion(card, true);
  }

  function renderExamples() {
    $("#examples-grid").innerHTML = data.examples.map((item) => `<article class="example-card">
      <img src="${esc(item.preview)}" alt="Contact sheet for ${esc(item.title)} starter example" loading="lazy" />
      <div class="example-copy">
        <div><h3>${esc(item.title)}</h3><p>${esc(item.description)} · ${esc(fmtDimensions(item.dimensions))} · ${esc(item.duration)}s</p></div>
        <button class="copy-command" type="button" data-copy="${esc(item.command)}">Copy init command</button>
      </div>
    </article>`).join("");
  }

  function waveform(seed) {
    let value = seed;
    return Array.from({ length: 42 }, () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      const height = 8 + (value % 42);
      return `<i style="height:${height}px"></i>`;
    }).join("");
  }

  function renderSfx() {
    $("#sfx-grid").innerHTML = data.sfx.map((item) => `<article class="sfx-card">
      <div class="sfx-top"><h3>${esc(item.title)}</h3><span>${esc(item.duration)}s</span></div>
      <div class="waveform" aria-hidden="true">${waveform(item.waveformSeed)}</div>
      <p>${esc(item.description)}</p>
      <audio controls preload="none" src="${esc(item.audio)}">Your browser cannot play this audio.</audio>
    </article>`).join("");
  }

  function communityVisual(item) {
    const duration = item.videoDuration ?? item.duration;
    const motion = item.video ? `<video muted loop playsinline preload="none" poster="${esc(item.preview)}" data-src="${esc(item.video)}" aria-hidden="true"></video>
      <span class="motion-badge"><i></i> Hover or tap play · ${esc(duration)}s</span>
      <span class="motion-progress" style="--motion-duration:${esc(duration)}s" aria-hidden="true"></span>
      <button class="community-play" type="button" data-community-play aria-label="Play ${esc(item.title)} preview" aria-pressed="false"><span>▶</span></button>` : "";
    return `<div class="visual"><img src="${esc(item.preview)}" alt="Preview of ${esc(item.title)}" loading="lazy" />${motion}<a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">Open ${esc(item.title)} source</a></div>`;
  }

  function motionCard(item) {
    return `<article class="community-card${item.video ? " has-motion" : ""}">
      ${communityVisual(item)}
      <div class="copy"><h4>${esc(item.title)}</h4><p>${esc(item.description)}</p><div class="card-footer"><span>${esc(item.nativeTitle)}</span><span>${esc(item.duration)}s</span></div></div>
    </article>`;
  }

  function simpleCommunityCard(item, label) {
    return `<article class="community-card${item.video ? " has-motion" : ""}">
      ${communityVisual(item)}
      <div class="copy"><h4>${esc(item.title)}</h4><p>${esc(item.description || label)}</p><div class="card-footer"><span>${esc(item.type || item.category || label)}</span><span>GitHub ↗</span></div></div>
    </article>`;
  }

  function renderCommunity() {
    const repos = [
      ["Official launches", `${data.launchProjects.length} production projects`, "No license detected", "https://github.com/heygen-com/hyperframes-launches"],
      ["Student Kit", `${data.studentProjects.length} finished projects`, "MIT code / brand caveat", "https://github.com/nateherkai/hyperframes-student-kit"],
      ["Motion Library", `${data.motionLibrary.length} reusable templates`, "No license detected", "https://github.com/nutllwhy/hyperframes-motion-library"],
      ["Educational Catalog", `${data.education.length} V4 templates`, "MIT", "https://github.com/dgcruzing/hyperslides-hyperframes-educational-catalog"],
      ["Motion Prompt Bank", `${data.promptBank.length} visual recipes`, "CC BY-NC-SA 4.0", "https://github.com/cindyxu1030/xiaolan-prompt-bank"],
      ["YUV.AI Effects", `${data.effects.ids.length} live effect IDs`, "MIT stated on page", "https://github.com/hoodini/effects-yuv-ai"],
    ];
    $("#repo-ledger").innerHTML = repos.map((repo, index) => `<article class="repo-card"><span class="repo-index">0${index + 1}</span><h3>${esc(repo[0])}</h3><p>${esc(repo[1])}</p><span class="license-chip">${esc(repo[2])}</span><a href="${esc(repo[3])}" target="_blank" rel="noreferrer">Inspect repository ↗</a></article>`).join("");
    $("#motion-grid").innerHTML = data.motionLibrary.map(motionCard).join("");
    $("#education-grid").innerHTML = data.education.map((item) => simpleCommunityCard(item, "Educational template")).join("");
    $("#prompt-grid").innerHTML = data.promptBank.map((item) => simpleCommunityCard(item, "Prompt recipe")).join("");
    $("#effects-count").textContent = data.effects.ids.length;
    $("#effects-groups").innerHTML = Object.entries(data.effects.grouped).map(([group, ids]) => `<span>${esc(group)} · ${ids.length}</span>`).join("");
  }

  function bindEvents() {
    $("#catalog-search").addEventListener("input", (event) => { state.query = event.target.value; renderOfficial(); });
    $("#clear-filters").addEventListener("click", () => {
      state.query = ""; state.type = "all"; state.category = "all";
      $("#catalog-search").value = "";
      $$("[data-type]").forEach((button) => button.classList.toggle("active", button.dataset.type === "all"));
      renderOfficial();
    });
    $(".type-switch").addEventListener("click", (event) => {
      const button = event.target.closest("[data-type]");
      if (!button) return;
      state.type = button.dataset.type;
      $$("[data-type]").forEach((candidate) => candidate.classList.toggle("active", candidate === button));
      renderOfficial();
    });
    $("#category-filters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      state.category = button.dataset.category;
      renderOfficial();
    });
    document.addEventListener("click", (event) => {
      const communityPlay = event.target.closest("[data-community-play]");
      if (communityPlay) {
        event.preventDefault();
        event.stopPropagation();
        toggleCommunityMotion(communityPlay.closest(".community-card"));
        return;
      }
      const openButton = event.target.closest("[data-open]");
      if (openButton) openDetails(openButton.dataset.open);
      const copyButton = event.target.closest("[data-copy]");
      if (copyButton) copy(copyButton.dataset.copy);
    });
    $(".dialog-close").addEventListener("click", () => $("#detail-dialog").close());
    $("#detail-dialog").addEventListener("click", (event) => {
      if (event.target === $("#detail-dialog")) $("#detail-dialog").close();
    });
    $("#detail-dialog").addEventListener("close", () => {
      const video = $(".dialog-video", $("#detail-dialog"));
      if (video) video.pause();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        event.preventDefault();
        $("#catalog-search").focus();
      }
    });
    $(".community-section").addEventListener("mouseover", (event) => {
      const card = event.target.closest(".community-card.has-motion");
      if (!card || card.contains(event.relatedTarget) || card.classList.contains("is-pinned")) return;
      playCommunityMotion(card);
    });
    $(".community-section").addEventListener("mouseout", (event) => {
      const card = event.target.closest(".community-card.has-motion");
      if (!card || card.contains(event.relatedTarget) || card.classList.contains("is-pinned")) return;
      stopCommunityMotion(card);
    });
    $(".community-section").addEventListener("focusin", (event) => {
      const card = event.target.closest(".community-card.has-motion");
      if (card && !card.classList.contains("is-pinned")) playCommunityMotion(card);
    });
    $(".community-section").addEventListener("focusout", (event) => {
      const card = event.target.closest(".community-card.has-motion");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) stopCommunityMotion(card);
    });
    $("#official-grid").addEventListener("mouseover", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (!card || card.contains(event.relatedTarget)) return;
      playOfficialMotion(card);
    });
    $("#official-grid").addEventListener("mouseout", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (!card || card.contains(event.relatedTarget)) return;
      stopOfficialMotion(card);
    });
    $("#official-grid").addEventListener("focusin", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (card) playOfficialMotion(card);
    });
    $("#official-grid").addEventListener("focusout", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (card && !card.contains(event.relatedTarget)) stopOfficialMotion(card);
    });
  }

  setStats();
  renderOfficial();
  renderExamples();
  renderSfx();
  renderCommunity();
  bindEvents();
})();
