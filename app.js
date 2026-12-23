/* ==========================================================================
   App Controller:
   - True balanced Pinterest Masonry Grid + Live Search & Filter
   - Tian Ruian Atmosphere Modes (D / N / S / R / M + C Chaos Egg)
   - Canvas Ambient Particles (Leaves, Rain, Fireflies) + Web Audio Soundscapes
   - Persistent Mini Music Player for Real AI Audio Tracks
   - Pin Detail Lightbox & Bilingual (中 / EN) Toggle
   ========================================================================== */

(() => {
  const state = {
    filter: "all",
    query: "",
    theme: "D",
    lang: "zh",
    soundOn: false,
    chaos: false,
    currentTrackIndex: -1,
    isPlaying: false
  };

  const gridEl = document.getElementById("masonry-grid");
  const emptyEl = document.getElementById("empty-state");
  const feedCountEl = document.getElementById("feed-count");
  const searchInput = document.getElementById("search-input");
  const modalEl = document.getElementById("pin-modal");
  const modalBodyEl = document.getElementById("modal-body");

  // Audio player refs
  const audioEl = document.getElementById("audio-el");
  const audioBar = document.getElementById("audio-bar");
  const audioCover = document.getElementById("audio-cover");
  const audioTitle = document.getElementById("audio-title");
  const audioSub = document.getElementById("audio-sub");
  const audioPlayBtn = document.getElementById("audio-play");
  const audioSeek = document.getElementById("audio-seek");

  const musicPins = window.SITE_PINS.filter((p) => p.type === "music" && p.audioSrc);

  // =========================================================================
  // 1. i18n Helper
  // =========================================================================
  function t(val) {
    if (val && typeof val === "object") {
      return val[state.lang] || val.zh || "";
    }
    return val || "";
  }

  function applyLanguage() {
    const dict = window.SITE_I18N[state.lang];
    document.documentElement.setAttribute("data-lang", state.lang);
    document.getElementById("lang-label").textContent = state.lang === "zh" ? "中" : "EN";
    const mobileLang = document.getElementById("mobile-lang-toggle");
    if (mobileLang) mobileLang.textContent = state.lang === "zh" ? "中" : "EN";
    searchInput.placeholder = dict.search_placeholder;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    renderGrid();
  }

  // =========================================================================
  // 2. Masonry Layout Engine (shortest-column placement)
  // =========================================================================
  function getColumnCount() {
    const w = window.innerWidth;
    if (w >= 1340) return 4;
    if (w >= 960) return 3;
    if (w >= 620) return 2;
    return 1;
  }

  function getFilteredPins() {
    const q = state.query.trim().toLowerCase();
    return window.SITE_PINS.filter((pin) => {
      const matchFilter =
        state.filter === "all" ||
        pin.type === state.filter ||
        (state.filter === "thought" && pin.type === "howto");
      if (!matchFilter) return false;
      if (!q) return true;

      const haystack = [
        pin.title?.zh,
        pin.title?.en,
        pin.excerpt?.zh,
        pin.excerpt?.en,
        pin.categoryLabel?.zh,
        pin.categoryLabel?.en,
        pin.date,
        ...(pin.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function estimateHeight(pin) {
    let h = 140;
    if (pin.cover) {
      h += pin.aspectHint === "tall" ? 360 : pin.type === "music" ? 260 : 185;
    }
    if (pin.type === "howto") h += 230;
    if (pin.type === "ship") h += 50;
    h += Math.min(120, (t(pin.excerpt).length || 0) * 0.7);
    return h;
  }

  function createPinCard(pin) {
    const card = document.createElement("article");
    card.className = `pin-card type-${pin.type}`;
    card.setAttribute("data-id", pin.id);
    card.setAttribute("tabindex", "0");

    // Chaos scatter offsets
    card.style.setProperty("--cx", `${(Math.random() - 0.5) * 44}px`);
    card.style.setProperty("--cy", `${(Math.random() - 0.5) * 48}px`);
    card.style.setProperty("--cr", `${(Math.random() - 0.5) * 8}deg`);

    if (pin.type === "howto") {
      const modes = [
        { k: "D", zh: "白昼 · 暖纸阳光", en: "Day · Warm Paper" },
        { k: "N", zh: "夜晚 · 深邃墨黑", en: "Night · Studio Dark" },
        { k: "S", zh: "晚夏 · 飘叶 + 风林声", en: "Summer · Leaves + Breeze" },
        { k: "R", zh: "雨天 · 冷灰 + 细雨声", en: "Rain · Mist + Rain Audio" },
        { k: "M", zh: "深夜 · 月色 + 流萤", en: "Midnight · Fireflies" },
        { k: "C", zh: "混沌 · 卡片坍塌 / 归位", en: "Chaos · Scatter / Reset" }
      ];
      card.innerHTML = `
        <div class="howto-box">
          <div class="howto-title">${t(pin.title)}</div>
          <div class="howto-list">
            ${modes
              .map(
                (m) => `
              <button class="howto-item ${
                (m.k === "C" && state.chaos) || state.theme === m.k ? "is-active" : ""
              }" data-howto-key="${m.k}">
                <span class="howto-key">${m.k}</span>
                <span>${state.lang === "zh" ? m.zh : m.en}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>
      `;
      card.querySelectorAll("[data-howto-key]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const key = btn.getAttribute("data-howto-key");
          if (key === "C") toggleChaos();
          else {
            setTheme(key);
            if ((key === "S" || key === "R" || key === "M") && !state.soundOn) {
              toggleSound(true);
            }
          }
        });
      });
      return card;
    }

    let mediaHtml = "";
    if (pin.cover) {
      const isCurrentlyPlaying =
        state.isPlaying &&
        state.currentTrackIndex >= 0 &&
        musicPins[state.currentTrackIndex]?.id === pin.id;

      mediaHtml = `
        <div class="pin-media">
          <img src="${pin.cover}" alt="${t(pin.title)}" loading="lazy" />
          ${pin.type !== "article" ? `<span class="pin-category-pill">${t(pin.categoryLabel)}</span>` : ""}
          <span class="pin-hover-badge">${t(pin.hoverBadge)}</span>
          ${
            pin.type === "novel"
              ? `<div class="novel-poster-overlay">
                  <h3>敛 岁</h3>
                  <p>76.5万字 · 404章 · 沈敛 · 亚洲野猪王</p>
                </div>`
              : ""
          }
          ${
            pin.audioSrc
              ? `<button class="pin-play-btn ${isCurrentlyPlaying ? "is-playing" : ""}" data-play-id="${pin.id}" aria-label="播放音乐">
                  ${isCurrentlyPlaying ? "❚❚" : "▶"}
                </button>`
              : ""
          }
        </div>
      `;
    } else if (pin.type === "ship") {
      mediaHtml = `
        <div class="ship-banner">
          <span class="ship-code">${pin.date}</span>
          <span class="pin-tag">${t(pin.categoryLabel)}</span>
        </div>
      `;
    }

    const bodyHtml =
      pin.type === "thought" && !pin.cover
        ? `
        <div class="thought-quote">
          <div class="pin-date-row">
            <span>${t(pin.categoryLabel)}</span>
            <span>${pin.date}</span>
          </div>
          <blockquote>“${t(pin.excerpt)}”</blockquote>
          <h3 class="pin-title">${t(pin.title)}</h3>
          <div class="pin-tags">
            ${(pin.tags || []).map((tag) => `<span class="pin-tag">#${tag}</span>`).join("")}
          </div>
        </div>
      `
        : `
        <div class="pin-body">
          <div class="pin-date-row">
            <span>${pin.type === "article" ? `${t(pin.categoryLabel)} · ${pin.date}` : (pin.cover ? pin.date : t(pin.categoryLabel))}</span>
            <span>→</span>
          </div>
          <h3 class="pin-title">${t(pin.title)}</h3>
          <p class="pin-excerpt">${t(pin.excerpt)}</p>
          <div class="pin-tags">
            ${(pin.tags || []).map((tag) => `<span class="pin-tag">#${tag}</span>`).join("")}
          </div>
        </div>
      `;

    card.innerHTML = mediaHtml + bodyHtml;

    const playBtn = card.querySelector("[data-play-id]");
    if (playBtn) {
      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        playTrackByPinId(pin.id);
      });
    }

    card.addEventListener("click", () => openPinModal(pin.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPinModal(pin.id);
      }
    });

    return card;
  }

  function renderGrid() {
    const pins = getFilteredPins();
    const colsCount = getColumnCount();
    gridEl.innerHTML = "";

    if (pins.length === 0) {
      emptyEl.classList.remove("hidden");
      feedCountEl.textContent = state.lang === "zh" ? "0 张匹配卡片" : "0 matching pins";
      return;
    }
    emptyEl.classList.add("hidden");
    feedCountEl.textContent =
      state.lang === "zh"
        ? `共展示 ${pins.length} 张灵感卡片`
        : `Showing ${pins.length} pins`;

    const cols = Array.from({ length: colsCount }, () => {
      const col = document.createElement("div");
      col.className = "masonry-col";
      gridEl.appendChild(col);
      return { el: col, height: 0 };
    });

    pins.forEach((pin) => {
      let shortest = cols[0];
      for (let i = 1; i < cols.length; i++) {
        if (cols[i].height < shortest.height) shortest = cols[i];
      }
      const card = createPinCard(pin);
      shortest.el.appendChild(card);
      shortest.height += estimateHeight(pin);
    });
  }

  // =========================================================================
  // 3. Pin Lightbox & About Modal
  // =========================================================================
  function openPinModal(pinId) {
    const pin = window.SITE_PINS.find((p) => p.id === pinId);
    if (!pin) return;

    const isPlayingThis =
      state.isPlaying &&
      state.currentTrackIndex >= 0 &&
      musicPins[state.currentTrackIndex]?.id === pin.id;

    modalBodyEl.innerHTML = `
      <div class="modal-header-meta">${t(pin.categoryLabel)} · ${pin.date}</div>
      <h2 class="modal-title" id="modal-title">${t(pin.title)}</h2>
      ${pin.cover ? `<img class="modal-cover" src="${pin.cover}" alt="${t(pin.title)}" />` : ""}
      <div class="modal-prose">
        ${pin.bodyHtml || `<p>${t(pin.excerpt)}</p>`}
      </div>
      <div class="modal-cta-row">
        ${
          pin.audioSrc
            ? `<button class="btn-primary" id="modal-play-track">${
                isPlayingThis ? "❚❚ 暂停播放" : "▶ 立即试听这首 AI 纯音乐"
              }</button>`
            : ""
        }
        ${
          pin.repoUrl
            ? `<a class="btn-primary" href="${pin.repoUrl}" target="_blank" rel="noopener">查看 GitHub 仓库 ↗</a>`
            : ""
        }
        <button class="btn-secondary" id="modal-filter-similar">查看同类全部卡片</button>
      </div>
    `;

    // Populate novel 8-volume grid if present
    const volSlot = modalBodyEl.querySelector("#modal-volumes-slot");
    if (volSlot && window.NOVEL_VOLUMES) {
      volSlot.innerHTML = window.NOVEL_VOLUMES.map(
        (v) => `
        <div class="volume-card">
          <strong>${v.vol}</strong>
          <span>${v.chapters}</span>
          <p style="margin:6px 0 0;font-size:12px;line-height:1.5">${v.desc}</p>
        </div>`
      ).join("");
    }

    // Populate modal howto buttons if present
    const howtoSlot = modalBodyEl.querySelector("#modal-howto-slot");
    if (howtoSlot) {
      const modes = [
        { k: "D", zh: "白昼 · 暖纸阳光", en: "Day · Warm Paper" },
        { k: "N", zh: "夜晚 · 深邃墨黑", en: "Night · Studio Dark" },
        { k: "S", zh: "晚夏 · 飘叶 + 风林声", en: "Summer · Leaves + Breeze" },
        { k: "R", zh: "雨天 · 冷灰 + 细雨声", en: "Rain · Mist + Rain Audio" },
        { k: "M", zh: "深夜 · 月色 + 流萤", en: "Midnight · Fireflies" },
        { k: "C", zh: "混沌 · 卡片坍塌 / 归位", en: "Chaos · Scatter / Reset" }
      ];
      howtoSlot.innerHTML = modes
        .map(
          (m) => `
        <button class="howto-item ${(m.k === "C" && state.chaos) || state.theme === m.k ? "is-active" : ""}" data-modal-howto="${m.k}">
          <span class="howto-key">${m.k}</span>
          <span>${state.lang === "zh" ? m.zh : m.en}</span>
        </button>`
        )
        .join("");
      howtoSlot.querySelectorAll("[data-modal-howto]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-modal-howto");
          if (k === "C") toggleChaos();
          else {
            setTheme(k);
            if ((k === "S" || k === "R" || k === "M") && !state.soundOn) toggleSound(true);
          }
          howtoSlot.querySelectorAll("[data-modal-howto]").forEach((b) => {
            const bk = b.getAttribute("data-modal-howto");
            b.classList.toggle("is-active", (bk === "C" && state.chaos) || state.theme === bk);
          });
        });
      });
    }

    const modalPlay = modalBodyEl.querySelector("#modal-play-track");
    if (modalPlay) {
      modalPlay.addEventListener("click", () => {
        playTrackByPinId(pin.id);
        modalPlay.textContent =
          state.isPlaying && musicPins[state.currentTrackIndex]?.id === pin.id
            ? "❚❚ 暂停播放"
            : "▶ 立即试听这首 AI 纯音乐";
      });
    }

    const modalFilter = modalBodyEl.querySelector("#modal-filter-similar");
    if (modalFilter) {
      modalFilter.addEventListener("click", () => {
        closeModal();
        setFilter(pin.type === "howto" ? "thought" : pin.type);
      });
    }

    modalEl.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openAboutModal() {
    modalBodyEl.innerHTML = `
      <div class="modal-header-meta">ABOUT · 岳泽涵 / 亚洲野猪王</div>
      <h2 class="modal-title" id="modal-title">${
        state.lang === "zh"
          ? "你好，我是岳泽涵（亚洲野猪王）"
          : "Hi, I'm Yue Zehan (亚洲野猪王)"
      }</h2>
      <div class="modal-prose">
        <p>${
          state.lang === "zh"
            ? "北京 · AI 产品经理 & 独立构建者。我用 AI 原生判断定义产品方向，把从模糊洞察到可交互成品的验证周期压缩到最短，拿跑在真实代码里的产品说话。"
            : "Beijing · AI Product Manager & Indie Builder. Defining AI-native product direction and shipping working software—from e-commerce image Agents to indie games."
        }</p>
        <h3>产品与创作版图</h3>
        <ul>
          <li><strong>AI 产品与开源项目：</strong>Frame 商品图 Agent、云帆 Work 2.0 办公智能体、余烬宿舍 · Ember Dorm、游戏打击感实验室、南华里七号等。</li>
          <li><strong>AI 交互范式写作：</strong>在公众号「Z亚洲野猪王」与小红书「豆角咋卖滴」输出 Harness、DAEX、Skill 与每日 AI 观察。</li>
          <li><strong>长篇东方仙侠小说《敛岁》：</strong>以笔名「亚洲野猪王」完成 404 章、8 卷、76.5 万字东方修仙故事（主角沈敛）。</li>
          <li><strong>AI 原创纯音乐：</strong>入驻网易云音乐人「亚洲野猪王」，创作氛围电子、国风古筝、冬日 Lo-fi 与极简助眠钢琴。</li>
        </ul>
        <blockquote>联系我：GitHub（yuezehan49-dot）· 邮箱 yuezehan49@gmail.com · 公众号「Z亚洲野猪王」</blockquote>
      </div>
      <div class="modal-cta-row">
        <a class="btn-primary" href="https://github.com/yuezehan49-dot" target="_blank" rel="noopener">访问 GitHub ↗</a>
        <button class="btn-secondary" id="about-play-demo">▶ 听一首《雪落花间》</button>
      </div>
    `;

    modalBodyEl.querySelector("#about-play-demo")?.addEventListener("click", () => {
      playTrackByPinId("music-snow-blossoms");
    });

    modalEl.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalEl.classList.add("hidden");
    document.body.style.overflow = "";
  }

  // =========================================================================
  // 4. Audio Player Engine (Real MP3 Tracks)
  // =========================================================================
  function playTrackByIndex(idx) {
    if (idx < 0 || idx >= musicPins.length) return;
    const track = musicPins[idx];
    if (state.currentTrackIndex === idx && audioEl.src) {
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
        state.isPlaying = true;
      } else {
        audioEl.pause();
        state.isPlaying = false;
      }
      syncAudioUI();
      return;
    }

    state.currentTrackIndex = idx;
    audioEl.src = track.audioSrc;
    audioCover.src = track.cover;
    audioTitle.textContent = t(track.title);
    audioSub.textContent = `亚洲野猪王 · ${track.date}`;
    audioBar.classList.remove("hidden");
    audioEl.play().then(() => {
      state.isPlaying = true;
      syncAudioUI();
    }).catch(() => {
      state.isPlaying = false;
      syncAudioUI();
    });
  }

  function playTrackByPinId(pinId) {
    const idx = musicPins.findIndex((p) => p.id === pinId);
    if (idx >= 0) playTrackByIndex(idx);
  }

  function syncAudioUI() {
    audioPlayBtn.textContent = state.isPlaying ? "❚❚" : "▶";
    document.querySelectorAll("[data-play-id]").forEach((btn) => {
      const pid = btn.getAttribute("data-play-id");
      const active =
        state.isPlaying &&
        state.currentTrackIndex >= 0 &&
        musicPins[state.currentTrackIndex]?.id === pid;
      btn.classList.toggle("is-playing", active);
      btn.textContent = active ? "❚❚" : "▶";
    });
  }

  audioEl.addEventListener("timeupdate", () => {
    if (audioEl.duration) {
      audioSeek.value = (audioEl.currentTime / audioEl.duration) * 100;
    }
  });
  audioEl.addEventListener("ended", () => {
    const next = (state.currentTrackIndex + 1) % musicPins.length;
    playTrackByIndex(next);
  });
  audioSeek.addEventListener("input", () => {
    if (audioEl.duration) {
      audioEl.currentTime = (audioSeek.value / 100) * audioEl.duration;
    }
  });
  audioPlayBtn.addEventListener("click", () => {
    if (state.currentTrackIndex < 0) playTrackByIndex(0);
    else playTrackByIndex(state.currentTrackIndex);
  });
  document.getElementById("audio-prev").addEventListener("click", () => {
    const prev = (state.currentTrackIndex - 1 + musicPins.length) % musicPins.length;
    playTrackByIndex(prev);
  });
  document.getElementById("audio-next").addEventListener("click", () => {
    const next = (state.currentTrackIndex + 1) % musicPins.length;
    playTrackByIndex(next);
  });
  document.getElementById("audio-close").addEventListener("click", () => {
    audioEl.pause();
    state.isPlaying = false;
    audioBar.classList.add("hidden");
    syncAudioUI();
  });

  // =========================================================================
  // 5. Atmosphere Engine (D/N/S/R/M + C Chaos + Canvas Particles + Web Audio)
  // =========================================================================
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", () => {
    resizeCanvas();
    renderGrid();
  });
  resizeCanvas();

  function seedParticles(mode) {
    particles = [];
    if (mode === "S") {
      // Drifting summer leaves
      for (let i = 0; i < 24; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: 0.4 + Math.random() * 0.7,
          vy: 0.6 + Math.random() * 0.9,
          size: 5 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.03,
          alpha: 0.28 + Math.random() * 0.35
        });
      }
    } else if (mode === "R") {
      // Gentle rain streaks
      for (let i = 0; i < 65; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: -1.2,
          vy: 9 + Math.random() * 6,
          len: 12 + Math.random() * 14,
          alpha: 0.16 + Math.random() * 0.18
        });
      }
    } else if (mode === "M") {
      // Moonlight fireflies
      for (let i = 0; i < 28; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: 1.5 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (state.theme === "S") {
      particles.forEach((p) => {
        p.x += p.vx + Math.sin(p.y * 0.01) * 0.3;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 20) p.x = -20;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = `rgba(61, 122, 85, ${p.alpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    } else if (state.theme === "R") {
      ctx.lineWidth = 1.1;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * (canvas.width + 100);
        }
        ctx.strokeStyle = `rgba(43, 107, 148, ${p.alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 1.4, p.y + p.len);
        ctx.stroke();
      });
    } else if (state.theme === "M") {
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.03;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        const glow = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
        ctx.fillStyle = `rgba(217, 172, 86, ${glow})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  // Procedural Web Audio Ambient Soundscape (zero external audio needed)
  let audioCtx = null;
  let noiseGain = null;
  let noiseFilter = null;

  function ensureAmbientAudio() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    const bufferSize = audioCtx.sampleRate * 2;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.5;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 520;
    noiseFilter.Q.value = 0.7;

    noiseGain = audioCtx.createGain();
    noiseGain.gain.value = 0;

    src.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    src.start();
  }

  function updateAmbientSound() {
    if (!audioCtx || !noiseGain) return;
    if (!state.soundOn) {
      noiseGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.25);
      return;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const freqMap = { D: 360, N: 280, S: 520, R: 950, M: 1650 };
    const volMap = { D: 0.025, N: 0.02, S: 0.045, R: 0.065, M: 0.025 };
    noiseFilter.frequency.setTargetAtTime(freqMap[state.theme] || 500, audioCtx.currentTime, 0.3);
    noiseGain.gain.setTargetAtTime(volMap[state.theme] || 0.03, audioCtx.currentTime, 0.3);
  }

  function toggleSound(forceState) {
    state.soundOn = typeof forceState === "boolean" ? forceState : !state.soundOn;
    if (state.soundOn) ensureAmbientAudio();
    updateAmbientSound();
    const btn = document.getElementById("sound-toggle");
    btn.classList.toggle("is-on", state.soundOn);
    document.getElementById("sound-icon-off").classList.toggle("hidden", state.soundOn);
    document.getElementById("sound-icon-on").classList.toggle("hidden", !state.soundOn);
  }

  function setTheme(themeKey) {
    state.theme = themeKey;
    document.documentElement.setAttribute("data-theme", themeKey);
    const mobileTheme = document.getElementById("mobile-theme-cycle");
    if (mobileTheme) mobileTheme.textContent = themeKey;
    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-theme-set") === themeKey);
    });
    document.querySelectorAll("[data-howto-key]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-howto-key") === themeKey);
    });
    seedParticles(themeKey);
    updateAmbientSound();
  }

  function toggleChaos() {
    state.chaos = !state.chaos;
    document.body.classList.toggle("is-chaos", state.chaos);
    document.querySelectorAll("[data-howto-key='C']").forEach((btn) => {
      btn.classList.toggle("is-active", state.chaos);
    });
  }

  // =========================================================================
  // 6. Wire UI Events & Keyboard Shortcuts
  // =========================================================================
  function setFilter(nextFilter) {
    state.filter = nextFilter;
    document.querySelectorAll("[data-filter]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-filter") === nextFilter);
    });
    renderGrid();
  }

  document.querySelectorAll("[data-filter]").forEach((el) => {
    el.addEventListener("click", () => setFilter(el.getAttribute("data-filter")));
  });

  document.querySelectorAll("[data-filter-jump]").forEach((el) => {
    el.addEventListener("click", () => {
      setFilter(el.getAttribute("data-filter-jump"));
      gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-open-pin]").forEach((el) => {
    el.addEventListener("click", () => openPinModal(el.getAttribute("data-open-pin")));
  });

  document.querySelectorAll("[data-theme-set]").forEach((el) => {
    el.addEventListener("click", () => setTheme(el.getAttribute("data-theme-set")));
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderGrid();
  });

  document.getElementById("clear-filters-btn").addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    setFilter("all");
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    applyLanguage();
  });

  document.getElementById("mobile-lang-toggle")?.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    applyLanguage();
  });

  const themeOrder = ["D", "N", "S", "R", "M"];
  document.getElementById("mobile-theme-cycle")?.addEventListener("click", () => {
    const nextIdx = (themeOrder.indexOf(state.theme) + 1) % themeOrder.length;
    setTheme(themeOrder[nextIdx]);
  });

  document.getElementById("sound-toggle").addEventListener("click", () => toggleSound());
  document.getElementById("howto-btn").addEventListener("click", () => openPinModal("howto-card"));
  document.getElementById("open-about-btn").addEventListener("click", openAboutModal);
  document.getElementById("footer-about-btn").addEventListener("click", openAboutModal);
  document.getElementById("brand-reset").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setFilter("all");
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!modalEl.classList.contains("hidden")) closeModal();
      else if (state.chaos) toggleChaos();
      return;
    }

    const activeTag = document.activeElement?.tagName;
    if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;

    if (e.key === "/") {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    const k = e.key.toUpperCase();
    if (["D", "N", "S", "R", "M"].includes(k)) {
      setTheme(k);
    } else if (k === "C") {
      toggleChaos();
    }
  });

  // Initial render
  applyLanguage();
})();
