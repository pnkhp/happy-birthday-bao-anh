/**
 * Starry Christmas Eve Birthday App for Bảo Anh (24/12/2007)
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  // ---------- Elements ----------
  const skyCanvas = document.getElementById("sky-canvas");
  const giftStage = document.getElementById("gift-stage");
  const albumStage = document.getElementById("album-stage");
  const giftBox = document.getElementById("gift-box");
  const btnOpenGift = document.getElementById("btn-open-gift");
  const giftBurstLayer = document.getElementById("gift-burst-layer");

  const musicPill = document.querySelector(".music-pill");
  const btnMusicToggle = document.getElementById("btn-music-toggle");
  const musicStatusText = document.getElementById("music-status-text");
  const btnNextTrack = document.getElementById("btn-next-track");
  const trackTitleEl = document.getElementById("track-title");
  const btnSkyToggle = document.getElementById("btn-sky-toggle");
  const skyStatusText = document.getElementById("sky-status-text");

  const polaroidGrid = document.getElementById("polaroid-grid");
  const filterChips = document.querySelectorAll(".filter-chip");
  const heroPolaroidBtn = document.getElementById("hero-polaroid-btn");

  const cakeStage = document.getElementById("cake-stage");
  const btnBlowCandles = document.getElementById("btn-blow-candles");
  const wishMessage = document.getElementById("wish-message");

  const envelopeClosedView = document.getElementById("envelope-closed-view");
  const letterPaper = document.getElementById("letter-paper");
  const btnOpenLetter = document.getElementById("btn-open-letter");
  const btnOpenLetterText = document.getElementById("btn-open-letter-text");
  const btnReplayGift = document.getElementById("btn-replay-gift");

  // Lightbox elements
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxNote = document.getElementById("lightbox-note");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxDate = document.getElementById("lightbox-date");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxHeart = document.getElementById("lightbox-heart");
  const heartLabel = document.getElementById("heart-label");

  // ---------- State ----------
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let skyRunning = !prefersReducedMotion;
  let currentFilter = "all";
  let filteredPhotos = [...cfg.photos];
  let currentLightboxIdx = 0;
  const likedIds = new Set(JSON.parse(localStorage.getItem("baoanh-likes") || "[]"));
  let candlesBlown = false;

  // ---------- Music Setup ----------
  const musicBox = new window.ChristmasMusicBox(cfg.customAudioUrl);
  musicBox.onTrackChange = (title) => {
    if (trackTitleEl) trackTitleEl.textContent = title;
  };

  function syncMusicUI() {
    const playing = musicBox.isPlaying;
    musicPill.classList.toggle("is-playing", playing);
    document.body.classList.toggle("is-music-active", playing);
    musicStatusText.textContent = playing ? "Đang phát Noel" : "Bật nhạc Noel";
    if (trackTitleEl) trackTitleEl.textContent = musicBox.getCurrentTrackTitle();
  }

  btnMusicToggle.addEventListener("click", () => {
    musicBox.toggle();
    syncMusicUI();
  });

  btnNextTrack.addEventListener("click", () => {
    musicBox.nextTrack();
    if (!musicBox.isPlaying) musicBox.start();
    syncMusicUI();
  });

  // ============================================================
  // 1. STARRY NIGHT + SHOOTING STARS + GENTLE SNOW + FIREWORKS
  // ============================================================
  const ctx = skyCanvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let snowflakes = [];
  let shootingStars = [];
  let sparkles = [];
  let rafId = null;

  function resizeSky() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    skyCanvas.width = Math.floor(width * dpr);
    skyCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(220, Math.floor((width * height) / 5500));
    stars = Array.from({ length: starCount }, () => {
      const palette = ["#ffffff", "#fff3cc", "#f6d38b", "#cfe0ff", "#ffd6e6"];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.45,
        baseAlpha: Math.random() * 0.65 + 0.25,
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    });

    const snowCount = Math.min(68, Math.floor(width / 22));
    snowflakes = Array.from({ length: snowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.1 + 0.8,
      vy: Math.random() * 0.55 + 0.22,
      vx: (Math.random() - 0.5) * 0.28,
      drift: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.45 + 0.2
    }));
  }

  function spawnSparkleBurst(x, y, count = 26) {
    const colors = ["#ffebb7", "#f6d38b", "#f3a6bc", "#ffffff", "#a8c7ff"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 4.2 + 1.4;
      sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: Math.random() * 2.6 + 1.1,
        alpha: 1,
        decay: Math.random() * 0.018 + 0.012,
        color: colors[i % colors.length]
      });
    }
  }

  function launchFireworksCluster() {
    for (let k = 0; k < 5; k++) {
      setTimeout(() => {
        const fx = width * (0.2 + Math.random() * 0.6);
        const fy = height * (0.16 + Math.random() * 0.34);
        spawnSparkleBurst(fx, fy, 36);
      }, k * 260);
    }
  }

  function drawSkyFrame(time) {
    ctx.clearRect(0, 0, width, height);

    // Twinkling stars
    for (const s of stars) {
      const twinkle = skyRunning
        ? 0.55 + 0.45 * Math.sin(time * s.speed * 0.08 + s.phase)
        : 0.85;
      ctx.globalAlpha = s.baseAlpha * twinkle;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      // Tiny 4-point star cross for brighter stars
      if (s.r > 1.65) {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 0.6;
        const arm = s.r * 3.1 * twinkle;
        ctx.beginPath();
        ctx.moveTo(s.x - arm, s.y);
        ctx.lineTo(s.x + arm, s.y);
        ctx.moveTo(s.x, s.y - arm);
        ctx.lineTo(s.x, s.y + arm);
        ctx.stroke();
      }
    }

    // Occasional gentle shooting star
    if (skyRunning && Math.random() < 0.0055 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * width * 0.75 + width * 0.15,
        y: Math.random() * height * 0.35,
        vx: -(Math.random() * 5.5 + 5),
        vy: Math.random() * 2.4 + 1.8,
        len: Math.random() * 85 + 65,
        alpha: 1
      });
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
      grad.addColorStop(0, `rgba(255, 240, 198, ${st.alpha})`);
      grad.addColorStop(1, "rgba(255, 240, 198, 0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
      ctx.stroke();

      st.x += st.vx;
      st.y += st.vy;
      st.alpha -= 0.018;
      if (st.alpha <= 0) shootingStars.splice(i, 1);
    }

    // Gentle Christmas snow
    ctx.fillStyle = "#ffffff";
    for (const f of snowflakes) {
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      if (skyRunning) {
        f.drift += 0.01;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.drift) * 0.2;
        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x < -8) f.x = width + 8;
        if (f.x > width + 8) f.x = -8;
      }
    }

    // Interactive sparkles / fireworks
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const p = sparkles[i];
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      if (p.alpha <= 0) sparkles.splice(i, 1);
    }

    ctx.globalAlpha = 1;

    if (skyRunning || sparkles.length > 0) {
      rafId = requestAnimationFrame(drawSkyFrame);
    } else {
      rafId = null;
    }
  }

  function ensureSkyLoop() {
    if (!rafId) {
      rafId = requestAnimationFrame(drawSkyFrame);
    }
  }

  function syncSkyToggleUI() {
    skyStatusText.textContent = skyRunning ? "Tạm dừng sao" : "Chạy sao trời";
    btnSkyToggle.setAttribute(
      "aria-label",
      skyRunning ? "Tạm dừng hiệu ứng bầu trời sao" : "Chạy lại hiệu ứng bầu trời sao"
    );
  }

  btnSkyToggle.addEventListener("click", () => {
    skyRunning = !skyRunning;
    syncSkyToggleUI();
    if (skyRunning) {
      ensureSkyLoop();
    } else {
      drawSkyFrame(performance.now());
    }
  });

  window.addEventListener("resize", () => {
    resizeSky();
    drawSkyFrame(performance.now());
  });

  resizeSky();
  syncSkyToggleUI();
  drawSkyFrame(0);
  if (skyRunning) ensureSkyLoop();

  // Subtle starlight click sparkle anywhere on the sky
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, dialog")) return;
    spawnSparkleBurst(e.clientX, e.clientY, 10);
    ensureSkyLoop();
  });

  // ============================================================
  // 2. GIFT BOX OPENING SEQUENCE
  // ============================================================
  let giftOpened = false;

  function triggerGiftBurst() {
    giftBurstLayer.innerHTML = "";

    // Mini Polaroids bursting out of the gift box
    const previewPhotos = cfg.photos.slice(0, 6);
    previewPhotos.forEach((photo, idx) => {
      const mini = document.createElement("div");
      mini.className = "burst-mini-polaroid";
      const angle = (-140 + idx * 24) * (Math.PI / 180);
      const dist = 125 + (idx % 2) * 38;
      mini.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      mini.style.setProperty("--ty", `${Math.sin(angle) * dist - 40}px`);
      mini.style.setProperty("--rot", `${(idx - 2.5) * 14}deg`);
      mini.style.animationDelay = `${idx * 45}ms`;
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = "";
      mini.appendChild(img);
      giftBurstLayer.appendChild(mini);
    });

    // Golden stars & snowflakes bursting out
    const icons = ["✦", "★", "❄", "✨", "♥", "✧"];
    for (let i = 0; i < 16; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      el.textContent = icons[i % icons.length];
      el.style.color = i % 3 === 0 ? "#f3a6bc" : "#ffebb7";
      const angle = (Math.PI * 2 * i) / 16;
      const dist = 95 + Math.random() * 85;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist - 30}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 180}deg`);
      giftBurstLayer.appendChild(el);
    }
  }

  function openGift() {
    if (giftOpened) return;
    giftOpened = true;

    // Start Christmas music box immediately on user gesture!
    musicBox.playSparkleChime();
    setTimeout(() => {
      musicBox.start();
      syncMusicUI();
    }, 350);

    giftBox.classList.add("is-opening");
    triggerGiftBurst();

    const rect = btnOpenGift.getBoundingClientRect();
    spawnSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
    ensureSkyLoop();

    const revealDelay = prefersReducedMotion ? 120 : 920;
    setTimeout(() => {
      giftStage.classList.add("is-leaving");
      setTimeout(() => {
        giftStage.hidden = true;
        albumStage.hidden = false;
        albumStage.classList.add("is-revealed");
        window.scrollTo({ top: 0, behavior: "instant" });
        observePolaroids();
      }, prefersReducedMotion ? 50 : 480);
    }, revealDelay);
  }

  btnOpenGift.addEventListener("click", openGift);

  btnReplayGift.addEventListener("click", () => {
    giftOpened = false;
    giftBox.classList.remove("is-opening");
    giftStage.classList.remove("is-leaving");
    giftBurstLayer.innerHTML = "";
    albumStage.hidden = true;
    albumStage.classList.remove("is-revealed");
    giftStage.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ============================================================
  // 3. POPULATE HERO, LETTER & 19 POLAROID CARDS
  // ============================================================
  document.getElementById("recipient-name").textContent = cfg.recipientName;
  document.getElementById("hero-date-pill").textContent = `✦ ${cfg.birthdayDate}`;
  document.getElementById("hero-subtitle").textContent = cfg.heroSubtitle;

  const featuredPhoto = cfg.photos.find((p) => p.featured) || cfg.photos[0];
  const heroImg = document.getElementById("hero-photo-img");
  heroImg.src = featuredPhoto.src;
  heroImg.alt = featuredPhoto.caption;
  heroImg.width = featuredPhoto.width;
  heroImg.height = featuredPhoto.height;
  document.getElementById("hero-photo-caption").textContent = featuredPhoto.caption;

  heroPolaroidBtn.addEventListener("click", () => {
    const idx = filteredPhotos.findIndex((p) => p.id === featuredPhoto.id);
    if (idx >= 0) {
      openLightbox(idx);
    } else {
      setFilter("all");
      openLightbox(cfg.photos.findIndex((p) => p.id === featuredPhoto.id));
    }
  });

  // Letter content
  const salutationEl = document.getElementById("letter-salutation");
  salutationEl.textContent = cfg.letter.salutation;
  salutationEl.hidden = !cfg.letter.salutation;

  const letterBody = document.getElementById("letter-body");
  letterBody.innerHTML = "";
  const isShortNote =
    !cfg.letter.salutation &&
    !cfg.letter.closing &&
    !cfg.letter.signature &&
    cfg.letter.paragraphs.length === 1;
  letterPaper.classList.toggle("is-short-note", isShortNote);

  cfg.letter.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });

  const signoffEl = letterPaper.querySelector(".letter-signoff");
  const hasSignoff = Boolean(cfg.letter.closing || cfg.letter.signature || cfg.letter.dateStamp);
  signoffEl.hidden = !hasSignoff;
  document.getElementById("letter-closing").textContent = cfg.letter.closing;
  document.getElementById("letter-signature").textContent = cfg.letter.signature;
  document.getElementById("letter-date-stamp").textContent = cfg.letter.dateStamp;

  function revealLetter() {
    envelopeClosedView.hidden = true;
    letterPaper.hidden = false;
    musicBox.playSparkleChime();
    const r = letterPaper.getBoundingClientRect();
    spawnSparkleBurst(r.left + r.width / 2, Math.max(120, r.top + 80), 28);
    ensureSkyLoop();
  }

  btnOpenLetter.addEventListener("click", revealLetter);
  btnOpenLetterText.addEventListener("click", revealLetter);

  // Polaroid rendering
  const tilts = [-3.2, 2.4, -1.8, 3.1, -2.6, 1.9, -2.9, 2.6, -1.5, 2.9];
  const tapeStyles = ["tape-gold", "tape-rose", "tape-star"];

  let revealObserver = null;
  function observePolaroids() {
    const cards = polaroidGrid.querySelectorAll(".polaroid-card");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      cards.forEach((c) => {
        c.classList.remove("reveal-init");
        c.classList.add("reveal-visible");
      });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-init");
            entry.target.classList.add("reveal-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "40px" }
    );
    cards.forEach((c) => revealObserver.observe(c));
  }

  function renderPolaroids() {
    polaroidGrid.innerHTML = "";
    filteredPhotos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "polaroid-card reveal-init";
      btn.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);
      btn.style.setProperty("--tape-rot", `${idx % 2 === 0 ? -3 : 3}deg`);
      btn.setAttribute("aria-label", `Xem ảnh: ${photo.caption}`);

      const tape = document.createElement("span");
      tape.className = `washi-tape ${tapeStyles[idx % tapeStyles.length]}`;
      tape.setAttribute("aria-hidden", "true");

      const frame = document.createElement("span");
      frame.className = `polaroid-frame ${photo.orientation}`;

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.width = photo.width;
      img.height = photo.height;
      img.decoding = "async";
      if (idx >= 4) {
        img.loading = "lazy";
      }
      frame.appendChild(img);

      const capArea = document.createElement("span");
      capArea.className = "polaroid-caption-area";

      const cap = document.createElement("span");
      cap.className = "polaroid-caption";
      cap.textContent = photo.caption;

      const meta = document.createElement("span");
      meta.className = "polaroid-meta";
      const dateSpan = document.createElement("span");
      dateSpan.textContent = photo.date;
      const heartSpan = document.createElement("span");
      heartSpan.className = "polaroid-heart-badge";
      heartSpan.dataset.heartFor = photo.id;
      heartSpan.textContent = likedIds.has(photo.id) ? "♥" : "♡";

      meta.appendChild(dateSpan);
      meta.appendChild(heartSpan);
      capArea.appendChild(cap);
      capArea.appendChild(meta);

      btn.appendChild(tape);
      btn.appendChild(frame);
      btn.appendChild(capArea);

      btn.addEventListener("click", () => openLightbox(idx));
      polaroidGrid.appendChild(btn);
    });

    if (!albumStage.hidden) {
      observePolaroids();
    }
  }

  function setFilter(filterKey) {
    currentFilter = filterKey;
    filteredPhotos =
      filterKey === "all"
        ? [...cfg.photos]
        : cfg.photos.filter((p) => p.category === filterKey);

    filterChips.forEach((chip) => {
      const active = chip.dataset.filter === filterKey;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-selected", String(active));
    });

    renderPolaroids();
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => setFilter(chip.dataset.filter));
  });

  renderPolaroids();

  // ============================================================
  // 4. INTERACTIVE BIRTHDAY CAKE & WISH
  // ============================================================
  btnBlowCandles.addEventListener("click", () => {
    candlesBlown = !candlesBlown;
    cakeStage.classList.toggle("is-blown", candlesBlown);

    if (candlesBlown) {
      wishMessage.textContent =
        "Điều ước tuổi mới của Bảo Anh nhất định sẽ thành hiện thực! Chúc mừng sinh nhật em ✨🎂";
      btnBlowCandles.textContent = "✨ Thắp lại nến ước tiếp";
      musicBox.playSparkleChime();
      launchFireworksCluster();
      ensureSkyLoop();
    } else {
      wishMessage.textContent = "Ngọn nến lại lung linh sáng lên rồi nè... ✨";
      btnBlowCandles.textContent = "🕯️ Thổi nến & Ước một điều ước";
    }
  });

  // ============================================================
  // 5. NATIVE <dialog> LIGHTBOX + SAFARI closedby FALLBACK
  // ============================================================
  function syncLightboxContent() {
    const photo = filteredPhotos[currentLightboxIdx];
    if (!photo) return;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxImg.width = photo.width;
    lightboxImg.height = photo.height;
    lightboxTitle.textContent = photo.caption;
    lightboxNote.textContent = photo.note;
    lightboxCounter.textContent = `${currentLightboxIdx + 1} / ${filteredPhotos.length}`;
    lightboxDate.textContent = photo.date;

    const liked = likedIds.has(photo.id);
    lightboxHeart.classList.toggle("is-liked", liked);
    heartLabel.textContent = liked ? "Đã thả tim ♥" : "Thả tim";
  }

  function openLightbox(index) {
    currentLightboxIdx = index;
    syncLightboxContent();
    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  function stepLightbox(delta) {
    if (!filteredPhotos.length) return;
    currentLightboxIdx =
      (currentLightboxIdx + delta + filteredPhotos.length) % filteredPhotos.length;
    syncLightboxContent();
  }

  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));

  lightboxHeart.addEventListener("click", () => {
    const photo = filteredPhotos[currentLightboxIdx];
    if (!photo) return;
    if (likedIds.has(photo.id)) {
      likedIds.delete(photo.id);
    } else {
      likedIds.add(photo.id);
      const r = lightboxHeart.getBoundingClientRect();
      spawnSparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 18);
      ensureSkyLoop();
    }
    localStorage.setItem("baoanh-likes", JSON.stringify([...likedIds]));
    syncLightboxContent();
    const badge = polaroidGrid.querySelector(`[data-heart-for="${photo.id}"]`);
    if (badge) badge.textContent = likedIds.has(photo.id) ? "♥" : "♡";
  });

  // Keyboard navigation inside modal
  lightbox.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  });

  // Mobile swipe support inside lightbox
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  // Clean up dialog returnValue on close
  lightbox.addEventListener("close", () => {
    lightbox.returnValue = "";
  });

  // Mandatory Safari / older browser fallback for <dialog closedby="any">
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    lightbox.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, lightbox);
    });
    lightbox.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, lightbox)) {
        lightbox.close();
      }
    });
  }
})();
