(() => {
  const data = window.REMOTION_CATALOG;
  if (!data) throw new Error("Remotion catalog data did not load.");

  const state = { query: "", collection: "all" };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[character]);
  const slug = (value = "") => String(value).replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const fmtStars = (value) => value >= 1000 ? `${(value / 1000).toFixed(1).replace(".0", "")}K` : String(value || "");
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toast = $("#remotion-toast");
  let toastTimer;

  async function writeClipboard(value) {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      try { await navigator.clipboard.writeText(value); return true; } catch {}
    }
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, value.length);
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    textarea.remove();
    return copied;
  }

  async function copy(value, button) {
    const copied = await writeClipboard(value);
    toast.textContent = copied ? `Copied · ${value}` : "Copy failed · select the text and try again";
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
    $("#rm-stat-effects").textContent = data.stats.effects;
    $("#rm-stat-transitions").textContent = data.stats.transitions;
    $("#rm-stat-shapes").textContent = data.stats.shapesAndAnnotations;
    $("#rm-stat-templates").textContent = data.stats.templates;
  }

  function waveform(name, count = 28) {
    let seed = [...name].reduce((sum, character) => sum + character.charCodeAt(0), 1);
    return Array.from({length: count}, (_, index) => {
      seed = (seed * 1664525 + 1013904223 + index) >>> 0;
      return `<i style="--h:${18 + (seed % 68)}%"></i>`;
    }).join("");
  }

  function effectDiagram(item, detail = false) {
    const scene = (side) => `<span class="rm-effect-scene ${side}"><i class="rm-effect-sun"></i><i class="rm-effect-horizon"></i><i class="rm-effect-subject"></i><i class="rm-effect-chip"></i><b>24</b></span>`;
    return `<div class="rm-effect-behavior rm-effect-${esc(item.name)}${detail ? " is-detail" : ""}" aria-label="Representative before and after diagram for ${esc(item.title)}">
      <span class="rm-effect-panel rm-effect-before">${scene("source")}<em>Source</em></span>
      <span class="rm-effect-panel rm-effect-after">${scene("effect")}<em>Effect</em></span>
      <strong>${esc(item.title)}</strong>
    </div>`;
  }

  function diagram(item, detail = false) {
    const classes = `rm-diagram rm-${slug(item.visual)}${detail ? " is-detail" : ""}`;
    if (item.collection === "shapes") {
      return `<div class="${classes}" aria-hidden="true"><span class="rm-shape rm-shape-${esc(item.name)}"></span><i class="rm-path-dot"></i></div>`;
    }
    if (item.collection === "annotations") {
      return `<div class="${classes}" aria-hidden="true"><strong>Make the point.</strong><span class="rm-mark"></span></div>`;
    }
    if (item.collection === "transitions") {
      return `<div class="${classes}" aria-hidden="true"><span class="rm-scene-a">A</span><span class="rm-scene-b">B</span><i class="rm-transition-cue"><b>${esc(item.title)}</b><span>→</span></i></div>`;
    }
    if (item.visual === "audio" || item.visual === "audio-waveform") {
      return `<div class="${classes}" aria-hidden="true"><span class="rm-wave">${waveform(item.name)}</span><b>00:${String(item.name.length).padStart(2, "0")}</b></div>`;
    }
    if (item.visual === "emoji") {
      return `<div class="${classes}" aria-hidden="true"><span>😎</span><i></i><i></i><i></i></div>`;
    }
    if (["three", "rive", "lottie", "gif", "trail", "motion-blur", "light-leak"].includes(item.visual)) {
      return `<div class="${classes}" aria-hidden="true"><span class="rm-orb-main"></span><i></i><i></i><i></i><b>${esc(item.symbol)}</b></div>`;
    }
    return `<div class="${classes}" aria-hidden="true"><span class="rm-frame-label">FRAME</span><div class="rm-core-window"><i></i><i></i><i></i><strong>${esc(item.symbol)}</strong></div><span class="rm-playhead"></span></div>`;
  }

  function media(item, detail = false) {
    if (item.motionUrl) {
      // Effects are our own before/after renders of the real effect; everything
      // else with a motionUrl is official documentation media.
      const rendered = item.collection === "effects";
      const label = rendered ? "Rendered example · before / after" : "Official motion clip";
      const poster = item.previewUrl ? ` poster="${esc(item.previewUrl)}"` : "";
      return `<div class="rm-card-visual rm-video-visual">
        <video class="rm-preview-video" muted loop playsinline preload="none"${poster} data-src="${esc(item.motionUrl)}" aria-label="${esc(item.title)} ${rendered ? "rendered example" : "official motion preview"}"></video>
        <span class="rm-media-label"><i></i> ${label}</span>
      </div>`;
    }
    if (item.collection === "effects") {
      return `<div class="rm-card-visual rm-effect-diagram-visual">${effectDiagram(item, detail)}<span class="rm-media-label">Representative effect behavior</span></div>`;
    }
    if (item.previewUrl) {
      return `<div class="rm-card-visual rm-image-visual">
        <img src="${esc(item.previewUrl)}" alt="Official preview for ${esc(item.title)}" loading="lazy" />
        <span class="rm-image-scan" aria-hidden="true"></span>
        <span class="rm-media-label">Official documentation still</span>
      </div>`;
    }
    return `<div class="rm-card-visual rm-diagram-visual">${diagram(item, detail)}<span class="rm-media-label">Representative motion diagram</span></div>`;
  }

  function card(item) {
    const flags = [item.kind, item.deprecated ? "deprecated" : ""].filter(Boolean).map(slug).join(" ");
    return `<article class="rm-card ${flags}" data-item-id="${esc(item.id)}">
      ${media(item)}
      <div class="rm-card-copy">
        <div class="rm-card-meta"><span>${esc(item.collectionTitle)}</span><code>${esc(item.package)}</code></div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.description)}</p>
        ${item.motionUrl ? `<div class="rm-motion-control"><button class="rm-play-toggle" type="button" data-motion-toggle aria-label="Play ${esc(item.title)} preview" aria-pressed="false"><span>▶</span> Play motion preview</button></div>` : ""}
        <div class="rm-card-foot"><code>${esc(item.symbol)}</code>${item.deprecated ? "<span>Deprecated</span>" : "<span>Official</span>"}</div>
      </div>
      <button class="card-open" type="button" data-remotion-open="${esc(item.id)}">Open ${esc(item.title)} details</button>
    </article>`;
  }

  function itemSearchText(item) {
    return [item.name, item.title, item.symbol, item.kind, item.collectionTitle, item.package, item.description, ...(item.tags || [])].join(" ").toLowerCase();
  }

  function renderFilters() {
    const allowed = data.collections.filter((collection) => collection.id !== "sound-effects");
    $("#remotion-filters").innerHTML = [{id:"all", title:"All official", count:data.official.length}, ...allowed]
      .map((collection) => `<button type="button" class="${state.collection === collection.id ? "active" : ""}" data-remotion-collection="${esc(collection.id)}">${esc(collection.title)} <span>${collection.count}</span></button>`).join("");
  }

  function renderCatalog() {
    const query = state.query.trim().toLowerCase();
    const filtered = data.official.filter((item) => {
      if (state.collection !== "all" && item.collection !== state.collection) return false;
      return !query || itemSearchText(item).includes(query);
    });
    $("#remotion-grid").innerHTML = filtered.map(card).join("");
    $("#remotion-results").textContent = `${filtered.length} official entries · ${filtered.filter((item) => item.motionUrl).length} cached clips · ${filtered.filter((item) => item.collection === "effects").length} effect diagrams`;
    $("#remotion-empty").hidden = filtered.length > 0;
    renderFilters();
  }

  function templateScene(item) {
    const scenes = {
      "blank": ["Empty composition", `<div class="scene-empty-canvas"><i></i><span>1920 × 1080</span><b>+</b></div>`],
      "hello-world": ["Animated title", `<div class="scene-hello"><i></i><strong>HELLO!</strong><span>frame 42</span><b></b></div>`],
      "next": ["Video SaaS dashboard", `<div class="scene-browser"><header><i></i><i></i><i></i><span>/render</span></header><main><b>Generate video</b><em></em><button>RENDER</button></main><aside>MP4&nbsp; ✓</aside></div>`],
      "vercel": ["Sandbox render", `<div class="scene-terminal"><strong>▲ VERCEL SANDBOX</strong><code>$ render video.tsx<br><i>bundling</i> ........ 100%<br><b>READY /video.mp4</b></code><span>12.4s</span></div>`],
      "next-no-tailwind": ["CSS video app", `<div class="scene-css-app"><nav>VIDEO LAB <i>CSS</i></nav><div><span>Title</span><b>Product launch</b></div><button>GENERATE →</button><em></em></div>`],
      "next-pages-dir": ["Pages Router app", `<div class="scene-pages"><aside><b>pages/</b><span>index.tsx</span><span>api/render.ts</span></aside><main><i>/api/render</i><strong>200</strong><em>video.mp4</em></main></div>`],
      "recorder": ["Screen recorder", `<div class="scene-recorder"><div class="record-screen"><i></i><span>SCREEN</span><b>CAM</b></div><footer><strong>● REC</strong><em>00:08</em><i></i><i></i><i></i></footer></div>`],
      "prompt-to-motion-graphics": ["Prompt-generated graphics", `<div class="scene-prompt-motion"><p>“Kinetic launch title”</p><div><i></i><strong>MOVE</strong><b></b></div><span>GENERATING 03/03</span></div>`],
      "javascript": ["JavaScript animation", `<div class="scene-js"><header>index.js <b>JS</b></header><code><i>const</i> x = interpolate(<em>frame</em>,<br>&nbsp;[0, 60], [0, 100]);</code><span style="--x:72%"></span></div>`],
      "render-server": ["Express render server", `<div class="scene-server"><span>POST /renders</span><i>JSON</i><div><b>EXPRESS</b><em></em><em></em><em></em></div><strong>201 · MP4</strong></div>`],
      "electron": ["Desktop renderer", `<div class="scene-electron"><header>Remotion Desktop <i>— □ ×</i></header><aside><span>Compositions</span><b>LaunchFilm</b><b>SocialCut</b></aside><main><i>PREVIEW</i><strong>▶</strong></main><footer>Render locally · 64%</footer></div>`],
      "react-router": ["Router + Lambda app", `<div class="scene-router"><span>/create</span><i></i><span>/preview</span><i></i><span>λ render</span><b>MP4</b></div>`],
      "three": ["React Three Fiber scene", `<div class="scene-three"><i class="orbit-a"></i><i class="orbit-b"></i><div><span></span><span></span><span></span></div><b>R3F · CAMERA</b></div>`],
      "still": ["Dynamic still image", `<div class="scene-still"><figure><span>OPEN</span><strong>HOUSE</strong><i>08.02</i></figure><aside><b>PNG</b><em>1080 × 1080</em><button>↓</button></aside></div>`],
      "audiogram": ["Podcast audiogram", `<div class="scene-audiogram"><i class="portrait">P</i><div class="audio-bars">${waveform("audiogram-preview", 16)}</div><strong>“Design is a decision.”</strong><span>00:12 / 00:48</span></div>`],
      "music-visualization": ["Music visualizer", `<div class="scene-music"><div><i></i><strong>TRACK 07</strong></div><span class="music-bars">${waveform("music-visualization-preview", 22)}</span><b>128 BPM</b></div>`],
      "prompt-to-video": ["Narrated image story", `<div class="scene-story"><p>“A city wakes at dawn”</p><div><figure>01</figure><figure>02</figure><figure>03</figure></div><span><i></i> NARRATION</span></div>`],
      "skia": ["Skia graphics canvas", `<div class="scene-skia"><svg viewBox="0 0 240 110" aria-hidden="true"><path d="M10 84 C52 10 96 104 142 28 S215 86 232 18"/><circle cx="72" cy="58" r="25"/><rect x="151" y="42" width="50" height="50" rx="10"/></svg><b>SKIA CANVAS</b></div>`],
      "overlay": ["Transparent video overlay", `<div class="scene-overlay"><div class="alpha-grid"></div><span>LIVE</span><section><i></i><strong>NEW FEATURE</strong><b>Available now →</b></section><em>ALPHA</em></div>`],
      "code-hike": ["Animated code walkthrough", `<div class="scene-code-hike"><header>App.tsx</header><code><span>01</span> const frame = useCurrentFrame();<br><b><span>02</span> const opacity = interpolate(</b><br><span>03</span> &nbsp;frame, [0, 30], [0, 1]);</code><i></i></div>`],
      "stargazer": ["GitHub star celebration", `<div class="scene-stars"><span>★</span><div><b>48,219</b><strong>GITHUB STARS</strong></div><i></i><i></i><i></i><em>+1</em></div>`],
      "tiktok": ["Vertical caption video", `<div class="scene-tiktok"><div class="phone-video"><i></i><span>@creator</span><strong>BUILD <b>VIDEOS</b><br>WITH CODE</strong><em>▶ 00:14</em></div><aside>9:16<br>WHISPER</aside></div>`],
    };
    const [label, markup] = scenes[item.name] || ["Remotion starter", `<div class="scene-empty-canvas"><span>${esc(item.title)}</span></div>`];
    return `<div class="rm-template-scene rm-scene-${esc(item.name)}" aria-hidden="true">${markup}</div><span class="rm-demo-output">${esc(label)}</span>`;
  }

  function renderTemplates() {
    $("#remotion-template-grid").innerHTML = data.templates.map((item) => {
      return `<article class="rm-template-card" data-template-name="${esc(item.name)}">
      <div class="rm-template-demo" tabindex="0" aria-label="Representative ${esc(item.title)} output demonstration">
        ${templateScene(item)}
        <img class="rm-template-source-art" src="${esc(item.previewUrl)}" alt="" loading="lazy" />
        <span class="rm-demo-label">Representative output demo</span>
        <button type="button" data-template-demo aria-label="Run ${esc(item.title)} workflow demo" aria-pressed="false">▶</button>
      </div>
      <div><span>Official starter</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><div class="rm-template-actions"><button type="button" data-copy="${esc(item.installCommand)}">Copy scaffold</button><button type="button" data-copy="${esc(item.reusePrompt)}">Copy prompt</button><a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">Source ↗</a></div></div>
    </article>`;
    }).join("");
  }

  function renderSfx() {
    $("#remotion-sfx-grid").innerHTML = data.soundEffects.map((item) => `<article class="rm-sfx-card">
      <div class="rm-mini-wave" aria-hidden="true">${waveform(item.name, 18)}</div>
      <div><h3>${esc(item.title)}</h3><code>${esc(item.symbol)}</code></div>
      <div class="rm-sfx-actions"><button type="button" data-sfx-toggle aria-label="Play ${esc(item.title)}" aria-pressed="false"><span>▶</span> Play sound</button><a href="${esc(item.docsUrl)}" target="_blank" rel="noreferrer">Docs ↗</a></div>
      <audio preload="none" src="${esc(item.audioUrl)}" aria-label="${esc(item.title)} sound preview"></audio>
    </article>`).join("");
  }

  function resetSfxCard(card) {
    if (!card) return;
    card.classList.remove("is-playing", "is-loading", "has-error");
    const button = $("[data-sfx-toggle]", card);
    if (button) {
      button.innerHTML = "<span>▶</span> Play sound";
      button.setAttribute("aria-pressed", "false");
      button.removeAttribute("title");
    }
  }

  function stopSfx(card) {
    const audio = $("audio", card);
    if (audio) {
      audio.pause();
      if (audio.readyState) audio.currentTime = 0;
    }
    resetSfxCard(card);
  }

  async function toggleSfx(button) {
    const card = button.closest(".rm-sfx-card");
    const audio = $("audio", card);
    if (!audio) return;
    if (!audio.paused) {
      stopSfx(card);
      return;
    }
    $$(".rm-sfx-card").forEach((candidate) => { if (candidate !== card) stopSfx(candidate); });
    card.classList.remove("has-error");
    card.classList.add("is-loading");
    button.innerHTML = "<span>…</span> Loading";
    try {
      await audio.play();
    } catch {
      resetSfxCard(card);
      card.classList.add("has-error");
      button.innerHTML = "<span>!</span> Unavailable";
      button.title = "The official Remotion audio file could not be played.";
    }
  }

  function repositoryVisualFamily(item) {
    const text = `${item.title} ${item.description} ${(item.examples || []).join(" ")}`.toLowerCase();
    if (/paper|collage/.test(text)) return "collage";
    if (/podcast|talking head|testimonial/.test(text)) return "podcast";
    if (/json|timeline|typed clip|manifest/.test(text)) return "timeline";
    if (/brainrot|tiktok|instagram|short|reel|mobile caption/.test(text)) return "vertical";
    if (/shader|webgl|aurora|grainient|liquid|particle/.test(text)) return "shader";
    if (/chart|data viz|stats|digit roll|sprint review/.test(text)) return "data";
    if (/product|browser|saas|website|marketing|launch|logo reveal/.test(text)) return "product";
    if (/type|text|caption|glitch|matrix/.test(text)) return "type";
    if (/template|scene|layout|registry|component/.test(text)) return "registry";
    return "editor";
  }

  function repositoryDemo(item, index) {
    const family = repositoryVisualFamily(item);
    const mark = item.title.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
    const familyName = ({collage:"paper collage",podcast:"podcast edit",timeline:"generated timeline",vertical:"vertical short",shader:"shader scene",data:"data story",product:"product film",type:"kinetic type",registry:"component wall",editor:"video editor"})[family];
    const scenes = {
      collage: `<div class="rm-demo-paper paper-a"></div><div class="rm-demo-paper paper-b"></div><div class="rm-demo-paper paper-c"><strong>${esc(mark)}</strong></div><i class="rm-demo-tape"></i>`,
      podcast: `<div class="rm-demo-speaker speaker-a"><i></i></div><div class="rm-demo-speaker speaker-b"><i></i></div><div class="rm-demo-wave">${waveform(item.title,18)}</div><strong class="rm-demo-caption">MAKE THE POINT</strong>`,
      timeline: `<div class="rm-demo-program"><strong>${esc(mark)}</strong><i></i><i></i></div><div class="rm-demo-tracks"><span></span><span></span><span></span><b></b></div>`,
      vertical: `<div class="rm-demo-phone"><div><strong>${esc(mark)}</strong><span>BIG CAPTIONS</span><i></i><i></i></div></div><div class="rm-demo-social"><i>♥</i><i>↗</i><i>•••</i></div>`,
      shader: `<div class="rm-demo-mesh"></div><div class="rm-demo-shader-code"><span>uniform time</span><i></i><i></i></div><strong class="rm-demo-shader-mark">${esc(mark)}</strong>`,
      data: `<div class="rm-demo-bars"><i></i><i></i><i></i><i></i><i></i></div><strong class="rm-demo-stat">${String(item.count).padStart(2,"0")}</strong><div class="rm-demo-axis"></div>`,
      product: `<div class="rm-demo-browser"><span></span><div><strong>${esc(mark)}</strong><i></i><i></i><button>TRY IT</button></div></div><i class="rm-demo-cursor"></i>`,
      type: `<div class="rm-demo-type"><span>KINETIC</span><strong>${esc(item.examples?.[0] || item.title)}</strong><i>FRAME ${String(index + 1).padStart(2,"0")}</i></div>`,
      registry: `<div class="rm-demo-registry">${Array.from({length:6},(_,tile)=>`<i><b>${String(tile+1).padStart(2,"0")}</b><span></span></i>`).join("")}</div><strong class="rm-demo-registry-mark">${esc(mark)}</strong>`,
      editor: `<div class="rm-demo-editor-preview"><strong>${esc(mark)}</strong></div><div class="rm-demo-editor-rail"><i></i><i></i><i></i></div><div class="rm-demo-editor-line"><span></span><b></b></div>`
    };
    return `<div class="rm-repo-demo rm-repo-demo-${family}" style="--repo-order:${index}" role="img" aria-label="Representative animated ${esc(familyName)} diagram for ${esc(item.title)}"><div class="rm-repo-demo-stage" aria-hidden="true">${scenes[family]}</div><span class="rm-repo-media-label">Representative demo · ${esc(familyName)}</span><span class="rm-repo-frame">F${String(index * 17 + 30).padStart(3,"0")}</span></div>`;
  }

  function renderRepositories() {
    $("#remotion-repositories").innerHTML = data.repositories.map((item, index) => `<article class="rm-repository-card">
      <button type="button" class="rm-repo-open" data-remotion-open="${esc(item.id)}" aria-label="Open ${esc(item.title)} library"><div class="rm-repo-visual">${item.previewUrl ? `<img src="${esc(item.previewUrl)}" alt="${esc(item.title)} source gallery overview" loading="lazy" /><span class="rm-repo-media-label">Source gallery preview</span>` : repositoryDemo(item, index)}</div></button>
      <div class="rm-repo-copy"><span class="rm-repo-index">${String(index + 1).padStart(2, "0")}</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p>
        ${item.stars || item.popularitySignal ? `<div class="rm-repo-signal"><strong>${item.stars ? `★ ${fmtStars(item.stars)}` : "CURATED"}</strong><span>${esc(item.popularitySignal || `Last push ${item.lastPush}`)}</span></div>` : ""}
        <div class="rm-repo-count"><strong>${esc(item.count)}</strong><span>${esc(item.countLabel)}</span></div>
        <div class="rm-example-list">${item.examples.map((example) => `<span>${esc(typeof example === "string" ? example : example.title)}</span>`).join("")}</div>
        <p class="rm-license-signal">${esc(item.licenseSignal)}</p><div class="rm-repo-actions"><button type="button" data-remotion-open="${esc(item.id)}">View library</button><button type="button" data-copy="${esc(item.reusePrompt)}">Copy prompt</button><a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">Repository ↗</a></div></div>
    </article>`).join("");
  }

  function ensureVideo(video) {
    if (!video || video.src || !video.dataset.src) return;
    video.src = video.dataset.src;
    video.load();
  }

  function playCard(card, manual = false) {
    if (!manual && reducedMotion()) return;
    const video = $(".rm-preview-video", card);
    card.classList.add("is-playing");
    if (!video) return;
    ensureVideo(video);
    video.play().catch(() => card.classList.remove("is-playing"));
  }

  function stopCard(card, unpin = false) {
    const video = $(".rm-preview-video", card);
    if (video) {
      video.pause();
      if (video.readyState) video.currentTime = 0;
    }
    card.classList.remove("is-playing");
    if (unpin) {
      card.classList.remove("is-pinned");
      const button = $("[data-motion-toggle]", card);
      if (button) {
        button.innerHTML = "<span>▶</span> Play motion preview";
        button.setAttribute("aria-pressed", "false");
      }
    }
  }

  function toggleMotion(button) {
    const card = button.closest(".rm-card");
    if (card.classList.contains("is-pinned")) {
      stopCard(card, true);
      return;
    }
    $$(".rm-card.is-pinned").forEach((candidate) => stopCard(candidate, true));
    card.classList.add("is-pinned");
    button.innerHTML = "<span>Ⅱ</span> Pause motion preview";
    button.setAttribute("aria-pressed", "true");
    playCard(card, true);
  }

  // Interior gallery for a library's "full library" view. Examples may be plain
  // names (string) now, or objects with preview/video once media is captured.
  function repoItemsGallery(examples) {
    if (!examples || !examples.length) return "";
    const cells = examples.map((raw) => {
      const item = typeof raw === "string" ? { title: raw } : raw;
      const media = item.video
        ? `<video muted loop playsinline preload="metadata" poster="${esc(item.preview || "")}" src="${esc(item.video)}" aria-hidden="true"></video>`
        : item.preview
          ? `<img src="${esc(item.preview)}" alt="Preview of ${esc(item.title)}" loading="lazy" />`
          : `<span class="dialog-item-placeholder" aria-hidden="true">${esc((item.title || "").slice(0, 2).toUpperCase())}</span>`;
      return `<figure class="dialog-item${item.preview || item.video ? " has-media" : ""}">${media}<figcaption>${esc(item.title)}</figcaption></figure>`;
    }).join("");
    return `<div class="dialog-items"><p class="dialog-items-title">Inside this library · ${examples.length}</p><div class="dialog-item-grid">${cells}</div></div>`;
  }

  function openDetails(id) {
    const item = data.items.find((candidate) => candidate.id === id);
    if (!item) return;
    const command = item.importHint || item.installCommand || item.sourceUrl;
    const isRepo = item.collection === "community";
    $("#remotion-dialog-content").innerHTML = `${media(item, true)}
      <div class="dialog-body rm-dialog-body">
        <p class="section-kicker">${esc(item.collectionTitle)} · ${esc(item.kind)}</p>
        <h2>${esc(item.title)}</h2>
        <p>${esc(item.description)}</p>
        ${isRepo ? repoItemsGallery(item.examples) : ""}
        ${isRepo && !(item.examples || []).some((e) => typeof e === "object" && (e.preview || e.video)) ? `<p class="dialog-note">Component previews are being captured — open the repository for the full set.</p>` : ""}
        <div class="dialog-facts"><div><span>Package</span><strong>${esc(item.package || "Repository")}</strong></div><div><span>Symbol</span><strong>${esc(item.symbol)}</strong></div><div><span>License signal</span><strong>${esc(item.licenseSignal)}</strong></div></div>
        ${item.installCommand ? `<div class="command-box"><code>${esc(item.installCommand)}</code><button type="button" data-copy="${esc(item.installCommand)}">Copy install</button></div>` : ""}
        ${item.importHint ? `<div class="command-box rm-import-box"><code>${esc(item.importHint)}</code><button type="button" data-copy="${esc(item.importHint)}">Copy import</button></div>` : ""}
        <div class="dialog-links">${item.docsUrl ? `<a href="${esc(item.docsUrl)}" target="_blank" rel="noreferrer">Official documentation ↗</a>` : ""}<a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">GitHub source ↗</a>${command ? `<button type="button" data-copy="${esc(command)}">Copy primary reference</button>` : ""}</div>
      </div>`;
    const dialog = $("#remotion-dialog");
    dialog.showModal();
    const video = $(".rm-preview-video", dialog);
    if (video) { ensureVideo(video); video.play().catch(() => {}); }
  }

  function bindEvents() {
    $("#remotion-search").addEventListener("input", (event) => { state.query = event.target.value; renderCatalog(); });
    $("#remotion-clear").addEventListener("click", () => { state.query = ""; state.collection = "all"; $("#remotion-search").value = ""; renderCatalog(); });
    $("#remotion-filters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remotion-collection]");
      if (!button) return;
      state.collection = button.dataset.remotionCollection;
      renderCatalog();
    });
    document.addEventListener("click", (event) => {
      const sound = event.target.closest("[data-sfx-toggle]");
      if (sound) { event.preventDefault(); event.stopPropagation(); toggleSfx(sound); return; }
      const templateDemo = event.target.closest("[data-template-demo]");
      if (templateDemo) {
        event.preventDefault();
        event.stopPropagation();
        const card = templateDemo.closest(".rm-template-card");
        const playing = card.classList.toggle("is-playing");
        templateDemo.textContent = playing ? "Ⅱ" : "▶";
        templateDemo.setAttribute("aria-pressed", String(playing));
        return;
      }
      const motion = event.target.closest("[data-motion-toggle]");
      if (motion) { event.preventDefault(); event.stopPropagation(); toggleMotion(motion); return; }
      const open = event.target.closest("[data-remotion-open]");
      if (open) openDetails(open.dataset.remotionOpen);
      const copyButton = event.target.closest("[data-copy]");
      if (copyButton) {
        event.preventDefault();
        event.stopPropagation();
        copy(copyButton.dataset.copy, copyButton);
      }
    });
    $("#remotion-sfx-grid").addEventListener("play", (event) => {
      const card = event.target.closest(".rm-sfx-card");
      if (!card) return;
      card.classList.remove("is-loading", "has-error");
      card.classList.add("is-playing");
      const button = $("[data-sfx-toggle]", card);
      button.innerHTML = "<span>Ⅱ</span> Stop sound";
      button.setAttribute("aria-pressed", "true");
    }, true);
    $("#remotion-sfx-grid").addEventListener("ended", (event) => resetSfxCard(event.target.closest(".rm-sfx-card")), true);
    $("#remotion-sfx-grid").addEventListener("error", (event) => {
      const card = event.target.closest(".rm-sfx-card");
      if (!card) return;
      resetSfxCard(card);
      card.classList.add("has-error");
      const button = $("[data-sfx-toggle]", card);
      button.innerHTML = "<span>!</span> Unavailable";
    }, true);
    $("#remotion-grid").addEventListener("mouseover", (event) => {
      const card = event.target.closest(".rm-card");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) playCard(card);
    });
    $("#remotion-grid").addEventListener("mouseout", (event) => {
      const card = event.target.closest(".rm-card");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) stopCard(card);
    });
    $("#remotion-grid").addEventListener("focusin", (event) => {
      const card = event.target.closest(".rm-card");
      if (card && !card.classList.contains("is-pinned")) playCard(card);
    });
    $("#remotion-grid").addEventListener("focusout", (event) => {
      const card = event.target.closest(".rm-card");
      if (card && !card.contains(event.relatedTarget) && !card.classList.contains("is-pinned")) stopCard(card);
    });
    $(".dialog-close", $("#remotion-dialog")).addEventListener("click", () => $("#remotion-dialog").close());
    $("#remotion-dialog").addEventListener("click", (event) => { if (event.target === $("#remotion-dialog")) $("#remotion-dialog").close(); });
    $("#remotion-dialog").addEventListener("close", () => $(".rm-preview-video", $("#remotion-dialog"))?.pause());
    document.addEventListener("keydown", (event) => {
      if (event.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { event.preventDefault(); $("#remotion-search").focus(); }
    });
  }

  setStats();
  renderCatalog();
  renderTemplates();
  renderSfx();
  renderRepositories();
  bindEvents();
})();
