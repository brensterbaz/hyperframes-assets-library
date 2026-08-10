(() => {
  const data = window.HF_CATALOG;
  if (!data) throw new Error("Catalog data did not load.");
  const ecosystem = window.VIDEO_ECOSYSTEM?.hyperframes || [];

  const state = { query: "", type: "all", category: "all" };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
  const fmtDimensions = (d) => d ? `${d.width}×${d.height}` : "Host-sized";
  const fmtStars = (value) => value >= 1000 ? `${(value / 1000).toFixed(1).replace(".0", "")}K` : String(value || "");
  const humanize = (value = "") => String(value).replace(/^\d+-/, "").replaceAll("-", " ").replace(/\b\w/g, (character) => character.toUpperCase());
  const toast = $("#toast");
  let toastTimer;
  let motionFrameObserver;

  async function writeClipboard(text) {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    textarea.remove();
    return copied;
  }

  async function copy(text, button) {
    const copied = await writeClipboard(text);
    toast.textContent = copied ? "Copied · " + text : "Copy failed · select the text and try again";
    toast.classList.add("show");
    if (button) {
      const original = button.textContent;
      button.textContent = copied ? "Copied ✓" : "Copy failed";
      button.classList.toggle("copy-failed", !copied);
      setTimeout(() => { button.textContent = original; button.classList.remove("copy-failed"); }, 1800);
    }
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
      ? `<video class="asset-motion" muted loop playsinline preload="none" poster="${esc(item.preview)}" data-src="${esc(item.video)}" aria-hidden="true"></video><span class="motion-progress" style="--motion-duration:${esc(item.videoDuration)}s" aria-hidden="true"></span>`
      : "";
    const motionControl = item.video
      ? `<button class="motion-badge card-motion-toggle" type="button" data-official-motion-toggle data-motion-duration="${esc(item.videoDuration)}" aria-label="Play ${esc(item.title)} preview" aria-pressed="false"><i></i><span>Hover or tap to play · ${esc(item.videoDuration)}s</span></button>`
      : item.type === "component" ? `<span class="motion-badge static-badge card-motion-static">Static texture effect</span>` : "";
    return `<article class="asset-card${motionClass}" data-name="${esc(item.name)}">
      <div class="asset-visual"><img src="${esc(item.preview)}" alt="Official poster for ${esc(item.title)}" loading="lazy" />${motionPreview}<span class="asset-media-status"><span>Official poster</span><b>Official motion frame</b></span></div>
      <div class="asset-body">
        <div class="asset-meta"><span class="asset-type ${esc(item.type)}">${esc(item.type)}</span><span>${esc(item.category)}</span></div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.description)}</p>
        ${motionControl ? `<div class="asset-motion-control">${motionControl}</div>` : ""}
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
      ? "24 animated components play on hover or from the control below each preview. Texture Mask Text is intentionally static."
      : state.type === "block"
        ? "Every official block has a motion preview. Hover or use its below-preview control; click the card for a larger player."
        : "Hover a motion-labelled card or use its below-preview control. Click the card for a larger view.";
    $("#empty-state").hidden = filtered.length > 0;
    renderCategoryFilters();
    prepareVisibleMotionFrames();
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

  // Interior gallery for the "full library" view. Each item may carry its own
  // preview/video; until media is captured we show a labelled name chip.
  function libraryItemsGallery(items) {
    if (!items || !items.length) return "";
    const cells = items.map((raw) => {
      const item = typeof raw === "string" ? { title: raw } : raw;
      const media = item.video
        ? `<video muted loop playsinline preload="metadata" poster="${esc(item.preview || "")}" src="${esc(item.video)}" aria-hidden="true"></video>`
        : item.preview
          ? `<img src="${esc(item.preview)}" alt="Preview of ${esc(item.title)}" loading="lazy" />`
          : `<span class="dialog-item-placeholder" aria-hidden="true">${esc((item.title || "").slice(0, 2).toUpperCase())}</span>`;
      return `<figure class="dialog-item${item.preview || item.video ? " has-media" : ""}">${media}<figcaption>${esc(item.title)}</figcaption></figure>`;
    }).join("");
    return `<div class="dialog-items"><p class="dialog-items-title">Inside this library · ${items.length}</p><div class="dialog-item-grid">${cells}</div></div>`;
  }

  function libraryDialog({ kicker, title, description, meta = [], hero, items = [], links = [], commands = [], note }) {
    const heroMedia = hero && hero.video
      ? `<div class="dialog-media"><video class="dialog-video" src="${esc(hero.video)}" poster="${esc(hero.preview || "")}" controls autoplay muted loop playsinline></video><span class="dialog-motion-label"><i></i> Source preview</span></div>`
      : hero && hero.preview
        ? `<div class="dialog-media"><img class="dialog-visual" src="${esc(hero.preview)}" alt="Preview of ${esc(title)}" /></div>`
        : "";
    const metaHtml = meta.length
      ? `<div class="dialog-facts">${meta.map((m) => `<div><span>${esc(m.label)}</span><strong>${esc(m.value)}</strong></div>`).join("")}</div>`
      : "";
    const commandHtml = commands.map((c) => `<div class="command-box"><code>${esc(c)}</code><button type="button" data-copy="${esc(c)}">Copy</button></div>`).join("");
    const linkHtml = links.length
      ? `<div class="dialog-links">${links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)} ↗</a>`).join("")}</div>`
      : "";
    $("#dialog-content").innerHTML = `
      ${heroMedia}
      <div class="dialog-body">
        <p class="section-kicker">${esc(kicker)}</p>
        <h2>${esc(title)}</h2>
        <p>${esc(description)}</p>
        ${metaHtml}
        ${libraryItemsGallery(items)}
        ${note ? `<p class="dialog-note">${esc(note)}</p>` : ""}
        ${commandHtml}
        ${linkHtml}
      </div>`;
    $("#detail-dialog").showModal();
  }

  function openLibrary(index) {
    const repo = ecosystem[Number(index)];
    if (!repo) return;
    libraryDialog({
      kicker: `HyperFrames ecosystem · ${repo.count} ${repo.countLabel}`,
      title: repo.name,
      description: repo.description,
      meta: [
        { label: "Source", value: repo.repo || repo.url },
        { label: "License", value: repo.license },
        repo.stars ? { label: "Stars", value: `★ ${fmtStars(repo.stars)}` } : { label: "Signal", value: repo.popularitySignal || "Curated" },
      ],
      hero: repo.preview || repo.video ? { preview: repo.preview, video: repo.video } : null,
      items: repo.items || [],
      commands: [repo.reuseCommand, repo.reusePrompt].filter(Boolean),
      links: [{ href: repo.url, label: "Repository" }],
      note: (repo.items && repo.items.length) ? "" : "Interior previews are being captured — open the repository for the complete set.",
    });
  }

  function openProject(kind, name) {
    const launch = kind === "launch";
    const title = humanize(name);
    const entry = (data.projectDetails || {})[name] || {};
    const sourceUrl = launch
      ? `https://github.com/heygen-com/hyperframes-launches/tree/main/${name}`
      : `https://github.com/nateherkai/hyperframes-student-kit/tree/main/video-projects/${name}`;
    const prompt = launch
      ? `Study the “${title}” HyperFrames launch project as a pacing and composition reference. Create an original launch video for [PRODUCT], replace every brand and media asset, use deterministic seek-safe animation, and run npm run check.`
      : `Use the “${title}” Student Kit project as a technical reference for an original [FORMAT] video about [SUBJECT]. Replace AIS branding and media, preserve only reusable code patterns, and validate the finished composition.`;
    libraryDialog({
      kicker: launch ? "Official launch reference" : "Student Kit reference",
      title,
      description: entry.description || (launch
        ? "Finished HeyGen product-launch composition. Study its pacing and scene discipline, then build an original launch with your own assets."
        : "Finished Student Kit learning project. Reuse only MIT-licensed code patterns; replace all AIS branding and media."),
      meta: [{ label: "Registry name", value: name }, { label: "Track", value: launch ? "hyperframes-launches" : "hyperframes-student-kit" }],
      hero: entry.preview || entry.video ? { preview: entry.preview, video: entry.video } : null,
      items: entry.items || [],
      commands: [prompt],
      links: [{ href: sourceUrl, label: "Source" }],
      note: (entry.items && entry.items.length) ? "" : "Scene previews are being captured — open the source for the full project.",
    });
  }

  function ensureVideoSource(video) {
    if (!video || video.src || !video.dataset.src) return;
    video.src = video.dataset.src;
    video.load();
  }

  function seekRepresentativeFrame(video, card) {
    if (!video || !card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const duration = Number($("[data-motion-duration]", card)?.dataset.motionDuration || 0);
    const seek = () => {
      const end = Number.isFinite(video.duration) ? video.duration : duration;
      const target = Math.max(.18, Math.min(end - .12, duration * .42));
      if (!(target > 0)) return;
      video.addEventListener("seeked", () => card.classList.add("has-sampled-frame"), {once:true});
      video.currentTime = target;
    };
    if (video.readyState >= 1) seek();
    else video.addEventListener("loadedmetadata", seek, {once:true});
  }

  function prepareVisibleMotionFrames() {
    motionFrameObserver?.disconnect();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    motionFrameObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const video = $(".asset-motion", card);
      ensureVideoSource(video);
      seekRepresentativeFrame(video, card);
      motionFrameObserver.unobserve(card);
    }), {rootMargin:"180px 0px", threshold:.08});
    $$(".asset-card.has-motion").forEach((card) => motionFrameObserver.observe(card));
  }

  function playOfficialMotion(card) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = $(".asset-motion", card);
    if (!video) return;
    ensureVideoSource(video);
    card.classList.remove("has-sampled-frame");
    if (video.readyState > 0) video.currentTime = 0;
    card.classList.add("is-playing");
    video.play().catch(() => card.classList.remove("is-playing"));
  }

  function stopOfficialMotion(card, resetPinned = false) {
    const video = $(".asset-motion", card);
    if (!video) return;
    video.pause();
    card.classList.remove("is-playing");
    seekRepresentativeFrame(video, card);
    if (resetPinned) {
      card.classList.remove("is-pinned");
      const button = $("[data-official-motion-toggle]", card);
      if (button) { button.setAttribute("aria-pressed", "false"); button.setAttribute("aria-label", `Play ${$("h3", card)?.textContent || "asset"} preview`); $("span", button).textContent = `Hover or tap to play · ${button.dataset.motionDuration}s`; }
    }
  }

  function toggleOfficialMotion(button) {
    const card = button.closest(".asset-card");
    if (card.classList.contains("is-pinned")) { stopOfficialMotion(card, true); return; }
    $$(".asset-card.is-pinned").forEach((candidate) => stopOfficialMotion(candidate, true));
    card.classList.add("is-pinned");
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", `Pause ${$("h3", card)?.textContent || "asset"} preview`);
    $("span", button).textContent = "Playing · tap to pause";
    playOfficialMotion(card);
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

  function stopDemoMotion(card, resetPinned = false) {
    const video = $(".starter-motion", card);
    if (!video) return;
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
    card.classList.remove("is-playing");
    if (resetPinned) {
      card.classList.remove("is-pinned");
      const button = $("[data-demo-play]", card);
      if (button) { button.setAttribute("aria-pressed", "false"); $("span", button).textContent = "▶"; }
    }
  }

  function playDemoMotion(card, manual = false) {
    if (!manual && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = $(".starter-motion", card);
    if (!video) return;
    ensureVideoSource(video);
    card.classList.add("is-playing");
    video.play().catch(() => card.classList.remove("is-playing"));
  }

  function toggleDemoMotion(card) {
    if (card.classList.contains("is-pinned")) { stopDemoMotion(card, true); return; }
    $$(".example-card.is-pinned").forEach((candidate) => stopDemoMotion(candidate, true));
    card.classList.add("is-pinned");
    const button = $("[data-demo-play]", card);
    if (button) { button.setAttribute("aria-pressed", "true"); $("span", button).textContent = "Ⅱ"; }
    playDemoMotion(card, true);
  }

  function starterPrompt(item) {
    const format = item.dimensions?.height > item.dimensions?.width ? "portrait" : "landscape";
    return `Create a ${item.duration}-second ${format} HyperFrames video for [SUBJECT] using the “${item.title}” official starter. Keep the ${item.description.toLowerCase()} direction, replace all example copy and media, adapt the visual hierarchy to [AUDIENCE], use deterministic seek-safe animation, and run npm run check before previewing.`;
  }

  function renderExamples() {
    $("#examples-grid").innerHTML = data.examples.map((item) => `<article class="example-card demo-card has-motion">
      <div class="example-visual">
        <img src="${esc(item.preview)}" alt="Contact sheet for ${esc(item.title)} starter example" loading="lazy" />
        <video class="starter-motion" muted loop playsinline preload="none" poster="${esc(item.preview)}" data-src="assets/examples/${esc(item.name)}.mp4" aria-label="Official ${esc(item.title)} starter render"></video>
        <span class="motion-badge"><i></i> Official rendered demo</span>
        <button class="community-play demo-play" type="button" data-demo-play aria-label="Play ${esc(item.title)} demo" aria-pressed="false"><span>▶</span></button>
      </div>
      <div class="example-copy">
        <div><h3>${esc(item.title)}</h3><p>${esc(item.description)} · ${esc(fmtDimensions(item.dimensions))} · ${esc(item.duration)}s</p></div>
        <div class="reuse-actions">
          <button class="copy-command" type="button" data-copy="${esc(item.command)}">Copy init command</button>
          <button class="copy-prompt" type="button" data-copy="${esc(starterPrompt(item))}">Copy creation prompt</button>
          <a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">Source ↗</a>
        </div>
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

  function communityPrompt(item, label) {
    const behavior = item.description ? ` The reference behavior is: ${item.description}` : "";
    return `Create an original HyperFrames ${label.toLowerCase()} inspired by “${item.title}” for [SUBJECT].${behavior} Replace all example content and branding, preserve the central motion idea, keep every animation deterministic and seek-safe, and run npm run check before previewing.`;
  }

  function promptAction(item, label) {
    return `<button class="copy-prompt" type="button" data-copy="${esc(communityPrompt(item, label))}">Copy reuse prompt</button>`;
  }

  function ecosystemVisualFamily(repo) {
    const text = `${repo.name} ${repo.description}`.toLowerCase();
    if (/vercel|cloudflare|deploy/.test(text)) return "deployment";
    if (/hand-drawn|story/.test(text)) return "story";
    if (/effect|yuv/.test(text)) return "effects";
    if (/prompt|open design/.test(text)) return "prompt";
    if (/student|education|tutorial|cyxj/.test(text)) return "education";
    if (/motion library|motion anything|motion skills|motion director/.test(text)) return "motion";
    if (/openmontage|video use|studio/.test(text)) return "studio";
    if (/launch|brag|short/.test(text)) return "launch";
    return "pipeline";
  }

  // Real captured media when present, else the labelled CSS fallback diagram.
  function libraryPoster(entry, fallbackHtml, label) {
    if (!entry || !entry.preview) return fallbackHtml;
    const motionNote = entry.video ? "Source preview · play in detail" : "Source preview";
    return `<div class="repo-visual repo-visual-media" role="img" aria-label="${esc(label)}">
      <img src="${esc(entry.preview)}" alt="${esc(label)}" loading="lazy" />
      <span class="repo-visual-label">${esc(motionNote)}</span>
    </div>`;
  }

  function ecosystemVisual(repo, index) {
    const family = ecosystemVisualFamily(repo);
    const initials = repo.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    const familyLabel = ({deployment:"render route",story:"draw + colour",effects:"effect stack",prompt:"prompt → frames",education:"teaching scene",motion:"motion system",studio:"production timeline",launch:"launch sequence",pipeline:"video pipeline"})[family];
    const scenes = {
      launch: `<div class="repo-launch-product"><i></i><strong>${esc(initials)}</strong><span>NEW RELEASE</span></div><div class="repo-launch-copy"><b>Ship the story.</b><i></i><i></i></div>`,
      education: `<div class="repo-lesson"><span>01 · CONCEPT</span><strong>${esc(repo.name.split(" ")[0])}</strong><i></i><i></i><i></i></div><div class="repo-lesson-score">84%</div>`,
      motion: `<div class="repo-chart"><i></i><i></i><i></i><i></i><i></i></div><div class="repo-counter">${String(repo.count).padStart(2,"0")}</div><div class="repo-orbit"></div>`,
      prompt: `<div class="repo-terminal"><span>› ${esc(familyLabel)}</span><i></i><i></i><i></i><b>GENERATE</b></div><div class="repo-prompt-card">${esc(initials)}</div>`,
      effects: `<div class="repo-effect-orb"></div><div class="repo-effect-grid"></div><div class="repo-effect-name">FX / ${String(repo.count).padStart(2,"0")}</div>`,
      deployment: `<div class="repo-cloud">CLOUD</div><div class="repo-deploy-node">HTML</div><div class="repo-deploy-node">MP4</div><i class="repo-deploy-route"></i>`,
      story: `<svg class="repo-story-line" viewBox="0 0 220 120" aria-hidden="true"><path d="M16 96 C42 25 74 22 91 75 S143 118 160 48 S195 25 208 62"/><circle cx="91" cy="75" r="12"/><rect x="154" y="36" width="28" height="28" rx="5"/></svg><div class="repo-story-caption">LINE → COLOUR</div>`,
      studio: `<div class="repo-monitor"><strong>${esc(initials)}</strong><i></i><i></i></div><div class="repo-studio-tracks"><i></i><i></i><i></i><b></b></div>`,
      pipeline: `<div class="repo-pipeline-nodes"><i>01</i><i>02</i><i>03</i><i>04</i><span></span></div><strong class="repo-pipeline-mark">${esc(initials)}</strong>`
    };
    const fallback = `<div class="repo-visual repo-visual-${family}" style="--repo-order:${index}" role="img" aria-label="Representative animated ${esc(familyLabel)} diagram for ${esc(repo.name)}">
      <div class="repo-visual-stage" aria-hidden="true">${scenes[family]}</div>
      <span class="repo-visual-label">Representative workflow · ${esc(familyLabel)}</span>
      <span class="repo-visual-time">00:${String((index % 9) + 3).padStart(2,"0")}</span>
    </div>`;
    return libraryPoster(repo, fallback, `Preview of ${repo.name}`);
  }

  function projectVisualFamily(name) {
    const value = name.toLowerCase();
    if (/cloud-render/.test(value)) return "cloud";
    if (/frame-md|storyboard/.test(value)) return "storyboard";
    if (/timeline/.test(value)) return "timeline";
    if (/sfx|music/.test(value)) return "audio";
    if (/spacex/.test(value)) return "space";
    if (/texture|vfx/.test(value)) return "vfx";
    if (/website/.test(value)) return "website";
    if (/paper|pr-to-video|claude-edit/.test(value)) return "document";
    if (/lesson/.test(value)) return "learning";
    if (/shorts/.test(value)) return "short";
    if (/golden-ratio|sizzle|variables/.test(value)) return "motion";
    return "product";
  }

  function projectVisual(name, type, index, entry) {
    const title = humanize(name);
    const family = projectVisualFamily(name);
    const mark = title.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    const familyLabel = ({product:"product proof",document:"document story",cloud:"cloud render",storyboard:"storyboard",timeline:"timeline system",audio:"music + sound",space:"space launch",vfx:"visual effects",website:"website capture",learning:"learning module",short:"vertical short",motion:"motion study"})[family];
    const scenes = {
      product: `<div class="project-browser"><span></span><div><strong>${esc(mark)}</strong><i></i><i></i><b>LAUNCH</b></div></div><i class="project-cursor"></i>`,
      document: `<div class="project-paper"><span>README.MD</span><strong>${esc(mark)}</strong><i></i><i></i><i></i></div><div class="project-diff"><b>+ 28</b><b>− 04</b></div>`,
      cloud: `<div class="project-cloud-shape">CLOUD</div><div class="project-cloud-node">HTML</div><div class="project-cloud-node">MP4</div><i class="project-cloud-route"></i>`,
      storyboard: `<div class="project-board"><i><b>01</b></i><i><b>02</b></i><i><b>03</b></i><span></span></div><strong class="project-board-mark">${esc(mark)}</strong>`,
      timeline: `<div class="project-timeline"><i></i><i></i><i></i><i></i><b></b></div><div class="project-timecode">00:12:18</div>`,
      audio: `<div class="project-wave">${Array.from({length:24},(_,bar)=>`<i style="--wave:${18+((bar*17+index*11)%72)}%"></i>`).join("")}</div><div class="project-disc"><strong>${esc(mark)}</strong></div>`,
      space: `<div class="project-planet"></div><div class="project-rocket"><i></i></div><div class="project-stars"><i></i><i></i><i></i><i></i></div>`,
      vfx: `<div class="project-vfx-orb"></div><div class="project-vfx-grid"></div><strong class="project-vfx-mark">${esc(mark)} / FX</strong>`,
      website: `<div class="project-site"><span></span><div class="project-site-hero"><strong>${esc(mark)}</strong><i></i></div><div class="project-site-cards"><i></i><i></i><i></i></div></div>`,
      learning: `<div class="project-lesson"><span>LESSON 05</span><strong>${esc(mark)}</strong><i></i><i></i><i></i></div><div class="project-progress">72%</div>`,
      short: `<div class="project-phone"><strong>${esc(mark)}</strong><span>WATCH THIS</span><i></i><i></i></div><div class="project-short-ui"><i>♥</i><i>↗</i></div>`,
      motion: `<div class="project-motion-shapes"><i></i><i></i><i></i></div><strong class="project-motion-ratio">1.618</strong><div class="project-motion-line"></div>`
    };
    const fallback = `<div class="project-visual project-visual-${family} project-visual-${esc(type)}" style="--project-order:${index}" role="img" aria-label="Representative animated ${esc(familyLabel)} scene for ${esc(title)}"><div class="project-visual-stage" aria-hidden="true">${scenes[family]}</div><span class="project-visual-label">Representative project scene · ${esc(familyLabel)}</span><span class="project-visual-frame">F${String(index * 23 + (type === "launch" ? 24 : 312)).padStart(3,"0")}</span></div>`;
    if (!entry || !entry.preview) return fallback;
    return `<div class="project-visual project-visual-media" role="img" aria-label="Preview of ${esc(title)}"><img src="${esc(entry.preview)}" alt="Preview of ${esc(title)}" loading="lazy" /><span class="project-visual-label">Source preview${entry.video ? " · play in detail" : ""}</span></div>`;
  }

  function motionCard(item) {
    return `<article class="community-card${item.video ? " has-motion" : ""}">
      ${communityVisual(item)}
      <div class="copy"><h4>${esc(item.title)}</h4><p>${esc(item.description)}</p>${promptAction(item, "motion template")}<div class="card-footer"><span>${esc(item.nativeTitle)}</span><span>${esc(item.duration)}s</span></div></div>
    </article>`;
  }

  function simpleCommunityCard(item, label) {
    return `<article class="community-card${item.video ? " has-motion" : ""}">
      ${communityVisual(item)}
      <div class="copy"><h4>${esc(item.title)}</h4><p>${esc(item.description || label)}</p>${promptAction(item, label)}<div class="card-footer"><span>${esc(item.type || item.category || label)}</span><span>GitHub ↗</span></div></div>
    </article>`;
  }

  function renderCommunity() {
    $("#repo-ledger").innerHTML = ecosystem.map((repo, index) => `<article class="repo-card" data-open-lib="${index}"><button type="button" class="repo-open" data-open-lib="${index}" aria-label="Open ${esc(repo.name)} library">${ecosystemVisual(repo, index)}</button><div class="repo-card-copy"><span class="repo-index">${String(index + 1).padStart(2, "0")}</span><h3>${esc(repo.name)}</h3><p>${esc(repo.count)} ${esc(repo.countLabel)} · ${esc(repo.description)}</p>${repo.stars || repo.popularitySignal ? `<div class="repo-popularity"><strong>${repo.stars ? `★ ${fmtStars(repo.stars)}` : "Curated"}</strong><span>${esc(repo.popularitySignal || `Researched ${repo.lastPush || "2026"}`)}</span></div>` : ""}<span class="license-chip">${esc(repo.license)}</span><div class="repo-actions"><button type="button" data-open-lib="${index}">View library</button><button type="button" data-copy="${esc(repo.reusePrompt)}">Copy prompt</button><a href="${esc(repo.url)}" target="_blank" rel="noreferrer">Repository ↗</a></div></div></article>`).join("");
    const projectDetails = data.projectDetails || {};
    const projectCard = (name, type, index) => {
      const title = humanize(name);
      const launch = type === "launch";
      const entry = projectDetails[name];
      const sourceUrl = launch
        ? `https://github.com/heygen-com/hyperframes-launches/tree/main/${name}`
        : `https://github.com/nateherkai/hyperframes-student-kit/tree/main/video-projects/${name}`;
      const prompt = launch
        ? `Study the “${title}” HyperFrames launch project as a pacing and composition reference. Create an original launch video for [PRODUCT], replace every brand and media asset, use deterministic seek-safe animation, and run npm run check.`
        : `Use the “${title}” Student Kit project as a technical reference for an original [FORMAT] video about [SUBJECT]. Replace AIS branding and media, preserve only reusable code patterns, and validate the finished composition.`;
      return `<article class="project-reference-card"><button type="button" class="project-open" data-open-project="${esc(type)}:${esc(name)}" aria-label="Open ${esc(title)} project">${projectVisual(name, type, index, entry)}</button><div class="project-reference-copy"><span>${String(index + 1).padStart(2,"0")} · ${launch ? "Launch reference" : "Learning reference"}</span><h5>${esc(title)}</h5><div><button type="button" data-open-project="${esc(type)}:${esc(name)}">View project</button><button type="button" data-copy="${esc(prompt)}">Copy prompt</button><a href="${esc(sourceUrl)}" target="_blank" rel="noreferrer">Source ↗</a></div></div></article>`;
    };
    $("#launch-project-grid").innerHTML = data.launchProjects.map((name, index) => projectCard(name, "launch", index)).join("");
    $("#student-project-grid").innerHTML = data.studentProjects.map((name, index) => projectCard(name, "student", index)).join("");
    $("#motion-grid").innerHTML = data.motionLibrary.map(motionCard).join("");
    $("#education-grid").innerHTML = data.education.map((item) => simpleCommunityCard(item, "Educational template")).join("");
    $("#prompt-grid").innerHTML = data.promptBank.map((item) => simpleCommunityCard(item, "Prompt recipe")).join("");
    $("#effects-count").textContent = data.effects.ids.length;
    $("#effects-groups").innerHTML = Object.entries(data.effects.grouped).map(([group, ids]) => `<span>${esc(group)} · ${ids.length}</span>`).join("");
    $("#effects-prompt-grid").innerHTML = data.effects.ids.map((id) => {
      const prompt = `Apply the YUV.AI effect ID “${id}” to a HyperFrames scene for [SUBJECT]. Keep the effect subordinate to legibility, make its intensity and timing deterministic, and verify the source license before copying implementation code.`;
      return `<button type="button" data-copy="${esc(prompt)}"><code>${esc(id)}</code><span>Copy prompt</span></button>`;
    }).join("");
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
      const officialMotion = event.target.closest("[data-official-motion-toggle]");
      if (officialMotion) {
        event.preventDefault();
        event.stopPropagation();
        toggleOfficialMotion(officialMotion);
        return;
      }
      const demoPlay = event.target.closest("[data-demo-play]");
      if (demoPlay) {
        event.preventDefault();
        event.stopPropagation();
        toggleDemoMotion(demoPlay.closest(".example-card"));
        return;
      }
      const communityPlay = event.target.closest("[data-community-play]");
      if (communityPlay) {
        event.preventDefault();
        event.stopPropagation();
        toggleCommunityMotion(communityPlay.closest(".community-card"));
        return;
      }
      const openLibButton = event.target.closest("[data-open-lib]");
      if (openLibButton) {
        event.preventDefault();
        openLibrary(openLibButton.dataset.openLib);
        return;
      }
      const openProjectButton = event.target.closest("[data-open-project]");
      if (openProjectButton) {
        event.preventDefault();
        const [kind, ...rest] = openProjectButton.dataset.openProject.split(":");
        openProject(kind, rest.join(":"));
        return;
      }
      const openButton = event.target.closest("[data-open]");
      if (openButton) openDetails(openButton.dataset.open);
      const copyButton = event.target.closest("[data-copy]");
      if (copyButton) {
        event.preventDefault();
        event.stopPropagation();
        copy(copyButton.dataset.copy, copyButton);
      }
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
      if (!card || card.contains(event.relatedTarget) || card.classList.contains("is-pinned")) return;
      playOfficialMotion(card);
    });
    $("#official-grid").addEventListener("mouseout", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (!card || card.contains(event.relatedTarget) || card.classList.contains("is-pinned")) return;
      stopOfficialMotion(card);
    });
    $("#official-grid").addEventListener("focusin", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (card && !card.classList.contains("is-pinned")) playOfficialMotion(card);
    });
    $("#official-grid").addEventListener("focusout", (event) => {
      const card = event.target.closest(".asset-card.has-motion");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) stopOfficialMotion(card);
    });
    $("#examples-grid").addEventListener("mouseover", (event) => {
      const card = event.target.closest(".example-card.has-motion");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) playDemoMotion(card);
    });
    $("#examples-grid").addEventListener("mouseout", (event) => {
      const card = event.target.closest(".example-card.has-motion");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) stopDemoMotion(card);
    });
    $("#examples-grid").addEventListener("focusin", (event) => {
      const card = event.target.closest(".example-card.has-motion");
      if (card && !card.classList.contains("is-pinned")) playDemoMotion(card);
    });
    $("#examples-grid").addEventListener("focusout", (event) => {
      const card = event.target.closest(".example-card.has-motion");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) stopDemoMotion(card);
    });
  }

  setStats();
  renderOfficial();
  renderExamples();
  renderSfx();
  renderCommunity();
  bindEvents();
})();
