(() => {
  "use strict";

  const PHRASE = "I miss u ";
  const FINAL_MESSAGE =
    "I'm truly sorry for all the stress I caused you. No matter what happens, I'm the one who will always love you more than anyone. Everything is going to get better, and we will make it work. I miss you a lot.";

  const APOLOGIES = [
    {
      lang: "English",
      native: "Sorry for the stress caused by me",
      translit: "Heartfelt apology",
    },
    {
      lang: "Hindi",
      native: "मेरी वजह से हुए तनाव के लिए माफ़ करना",
      translit: "Meri wajah se hue tanaav ke liye maaf karna",
    },
    {
      lang: "Marathi",
      native: "माझ्यामुळे झालेल्या ताणाबद्दल मला माफ कर",
      translit: "Majhyamule jhalelya tanabaddal mala maaf kar",
    },
    {
      lang: "Spanish",
      native: "Perdón por el estrés que te causé",
      translit: "Perdon por el estres que te cause",
    },
    {
      lang: "French",
      native: "Pardon pour le stress que je t'ai causé",
      translit: "Pardon pour le stress que je t'ai cause",
    },
    {
      lang: "German",
      native: "Es tut mir leid für den Stress, den ich verursacht habe",
      translit: "Es tut mir leid fuer den Stress",
    },
    {
      lang: "Italian",
      native: "Scusa per lo stress che ti ho causato",
      translit: "Scusa per lo stress che ti ho causato",
    },
    {
      lang: "Portuguese",
      native: "Desculpa pelo estresse que te causei",
      translit: "Desculpa pelo estresse que te causei",
    },
    {
      lang: "Japanese",
      native: "ストレスをかけてしまってごめんなさい",
      translit: "Sutoresu o kakete shimatte gomen nasai",
    },
    {
      lang: "Korean",
      native: "나 때문에 스트레스 받게 해서 미안해",
      translit: "Na ttaemune seuteureseu batge haeseo mianhae",
    },
    {
      lang: "Mandarin",
      native: "抱歉给你带来了这么多压力",
      translit: "Baoqian gei ni dai lai le zheme duo yali",
    },
    {
      lang: "Arabic",
      native: "آسف على التوتر الذي سببته لكِ",
      translit: "Asif 'ala al-tawattur alladhi sabbabtuhu laki",
    },
    {
      lang: "Russian",
      native: "Прости за стресс, который я тебе причинил",
      translit: "Prosti za stress, kotoryy ya tebe prichinil",
    },
    {
      lang: "Turkish",
      native: "Sana yaşattığım stres için özür dilerim",
      translit: "Sana yasattigim stres icin ozur dilerim",
    },
    {
      lang: "Tamil",
      native: "என்னால் ஏற்பட்ட மன அழுத்தத்திற்கு மன்னித்துவிடு",
      translit: "Ennal erpatta mana azhuththathirku mannithuvidu",
    },
    {
      lang: "Telugu",
      native: "నా వల్ల కలిగిన ఒత్తిడికి నన్ను క్షమించు",
      translit: "Naa valla kaligina ottidiki nannu kshaminchu",
    },
    {
      lang: "Bengali",
      native: "আমার কারণে হওয়া মানসিক চাপের জন্য ক্ষমা করো",
      translit: "Amar karone howa manoshik chaper jonno khoma koro",
    },
    {
      lang: "Gujarati",
      native: "મારા કારણે થયેલા તણાવ માટે મને માફ કરજે",
      translit: "Mara karane thayela tanav mate mane maaf karje",
    },
    {
      lang: "Punjabi",
      native: "ਮੇਰੀ ਵਜ੍ਹਾ ਕਰਕੇ ਹੋਏ ਤਣਾਅ ਲਈ ਮੈਨੂੰ ਮਾਫ਼ ਕਰ ਦੇ",
      translit: "Meri wajah karke hoye tanaa layi mainu maaf kar de",
    },
    {
      lang: "Urdu",
      native: "میری وجہ سے ہونے والے تناؤ کے لیے معاف کر دو",
      translit: "Meri wajah se hone wale tanao ke liye maaf kar do",
    },
  ];

  // DOM Elements
  const ambientCanvas = document.getElementById("ambient-canvas");
  const ambientCtx = ambientCanvas.getContext("2d");
  const stageCanvas = document.getElementById("stage-canvas");
  const stageCtx = stageCanvas.getContext("2d");

  const introOverlay = document.getElementById("intro-overlay");
  const openBtn = document.getElementById("open-btn");
  const bgAudio = document.getElementById("bg-audio");
  const audioToggleBtn = document.getElementById("audio-toggle-btn");

  const photoPickerBtn = document.getElementById("photo-picker-btn");
  const photoFileInput = document.getElementById("photo-file-input");
  const photoToast = document.getElementById("photo-toast");
  const photoToastText = document.getElementById("photo-toast-text");
  const photoToastPick = document.getElementById("photo-toast-pick");
  const photoToastClose = document.getElementById("photo-toast-close");
  const dropOverlay = document.getElementById("drop-overlay");

  const settingsToggleBtn = document.getElementById("settings-toggle-btn");
  const settingsCloseBtn = document.getElementById("settings-close-btn");
  const settingsPanel = document.getElementById("settings-panel");

  const ctrlFontSize = document.getElementById("ctrl-font-size");
  const valFontSize = document.getElementById("val-font-size");
  const ctrlBrightness = document.getElementById("ctrl-brightness");
  const valBrightness = document.getElementById("val-brightness");
  const ctrlContrast = document.getElementById("ctrl-contrast");
  const valContrast = document.getElementById("val-contrast");
  const ctrlColorMode = document.getElementById("ctrl-color-mode");
  const ctrlFraming = document.getElementById("ctrl-framing");
  const ctrlReveal = document.getElementById("ctrl-reveal");
  const ctrlShowApologies = document.getElementById("ctrl-show-apologies");
  const ctrlShowMessage = document.getElementById("ctrl-show-message");

  const btnReplayAll = document.getElementById("btn-replay-all");
  const btnReplayPortrait = document.getElementById("btn-replay-portrait");
  const btnResetSettings = document.getElementById("btn-reset-settings");

  const apologiesLayer = document.getElementById("apologies-layer");
  const apologyStage = document.getElementById("apology-stage");
  const apologyCaption = document.getElementById("apology-caption");
  const captionNative = document.getElementById("caption-native");
  const captionMeta = document.getElementById("caption-meta");

  const messageShell = document.getElementById("message-shell");
  const messageCard = document.getElementById("message-card");
  const messageCollapseBtn = document.getElementById("message-collapse-btn");
  const typedMessageEl = document.getElementById("typed-message");

  // Offscreen Buffers
  const sampleCanvas = document.createElement("canvas");
  const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
  const settledCanvas = document.createElement("canvas");
  const settledCtx = settledCanvas.getContext("2d");

  function getViewportSize() {
    const vv = window.visualViewport;
    if (vv && vv.width > 0 && vv.height > 0) {
      return {
        vw: Math.round(vv.width),
        vh: Math.round(vv.height),
      };
    }
    return {
      vw: window.innerWidth || document.documentElement.clientWidth,
      vh: window.innerHeight || document.documentElement.clientHeight,
    };
  }

  const initialVp = getViewportSize();

  // State
  const state = {
    vw: initialVp.vw,
    vh: initialVp.vh,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    phase: "intro", // 'intro' | 'flower' | 'portrait' | 'complete'
    started: false,
    phaseStartTime: 0,
    portraitStartTime: 0,
    flowerDuration: 4200,
    flowerDissolveStart: 3200,
    portraitRevealDuration: 3600,
    userAdjustedFontSize: false,

    // Tuning Settings
    settings: {
      fontSize: getAutoFontSize(window.innerWidth),
      brightness: 14,
      contrast: 1.32,
      colorMode: "rose-natural",
      framing: "balanced",
      revealStyle: "converge",
      showApologies: true,
      showMessage: true,
    },

    // Photo & Portrait Data
    sourceImg: null,
    photoReady: false,
    photoError: null,
    portraitRect: { x: 0, y: 0, w: 0, h: 0 },
    cells: [],
    allSettled: false,
    shimmerSeeds: [],

    // Particles & Hover
    embers: [],
    shootingStars: [],
    nextShootingStarAt: 0,
    portraitAuraAlpha: 0,
    flowerParticles: [],
    hoverParticles: [],
    flowerBurstEmitted: false,
    pointer: { x: -9999, y: -9999, active: false, lastEmit: 0 },

    // Scene 3 & 4 Timers
    apologiesStarted: false,
    apologyTimers: [],
    captionIndex: 0,
    captionTimer: null,
    floatSlotIndex: 0,
    messageStarted: false,
    typingTimer: null,

    // Audio
    audioAvailable: true,
    audioPlaying: false,
    audioFadeToken: 0,
  };

  function getAutoFontSize(width) {
    if (width < 480) return 5.5;
    if (width < 820) return 6.5;
    return 7.5;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  }

  function easeInOutCubic(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  // =========================================================
  // Canvas Sizing & Ambient Embers
  // =========================================================
  function resizeCanvases(force = false) {
    const { vw, vh } = getViewportSize();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (!force && vw === state.vw && vh === state.vh && dpr === state.dpr && ambientCanvas.width > 0) {
      return;
    }

    state.vw = vw;
    state.vh = vh;
    state.dpr = dpr;

    [ambientCanvas, stageCanvas, settledCanvas].forEach((canvas) => {
      canvas.width = Math.floor(state.vw * state.dpr);
      canvas.height = Math.floor(state.vh * state.dpr);
    });

    ambientCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    stageCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    settledCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    if (!state.userAdjustedFontSize) {
      state.settings.fontSize = getAutoFontSize(state.vw);
      ctrlFontSize.value = String(state.settings.fontSize);
      valFontSize.textContent = `${state.settings.fontSize}px`;
    }

    initEmbers();
    if (state.photoReady) {
      buildPortraitGrid(state.phase === "complete" || state.allSettled);
    }
  }

  function initEmbers() {
    const count = clamp(Math.floor((state.vw * state.vh) / 18000), 36, 95);
    state.embers = [];
    for (let i = 0; i < count; i++) {
      state.embers.push(createEmber(true));
    }
  }

  function createEmber(randomY = false) {
    const tones = [
      "232, 180, 184", // rose-gold
      "231, 143, 179", // blush
      "255, 245, 242", // warm white
      "217, 155, 140", // soft copper rose
    ];
    return {
      x: Math.random() * state.vw,
      y: randomY ? Math.random() * state.vh : state.vh + Math.random() * 40,
      r: 0.7 + Math.random() * 1.9,
      vy: -(0.12 + Math.random() * 0.34),
      vx: (Math.random() - 0.5) * 0.16,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.016,
      alpha: 0.12 + Math.random() * 0.42,
      tone: tones[Math.floor(Math.random() * tones.length)],
    };
  }

  function renderAmbient(time) {
    ambientCtx.clearRect(0, 0, state.vw, state.vh);

    // Gentle rose-plum aura behind the text portrait once Scene 2 begins
    const targetAura =
      (state.phase === "portrait" || state.phase === "complete") && state.photoReady ? 1 : 0;
    state.portraitAuraAlpha += (targetAura - state.portraitAuraAlpha) * 0.035;
    if (state.portraitAuraAlpha > 0.01 && state.portraitRect.w > 0) {
      const pr = state.portraitRect;
      const acx = pr.x + pr.w * 0.48;
      const acy = pr.y + pr.h * 0.4;
      const auraR = Math.max(pr.w, pr.h) * 0.62;
      const breathe = 0.92 + 0.08 * Math.sin(time * 0.0011);
      const grad = ambientCtx.createRadialGradient(acx, acy, 0, acx, acy, auraR * breathe);
      grad.addColorStop(0, `rgba(231, 143, 179, ${(0.075 * state.portraitAuraAlpha).toFixed(4)})`);
      grad.addColorStop(0.42, `rgba(232, 180, 184, ${(0.032 * state.portraitAuraAlpha).toFixed(4)})`);
      grad.addColorStop(1, "rgba(5, 5, 8, 0)");
      ambientCtx.fillStyle = grad;
      ambientCtx.beginPath();
      ambientCtx.arc(acx, acy, auraR * breathe, 0, Math.PI * 2);
      ambientCtx.fill();
    }

    for (let i = 0; i < state.embers.length; i++) {
      const e = state.embers[i];
      e.phase += e.speed;
      e.x += e.vx + Math.sin(e.phase) * 0.14;
      e.y += e.vy;

      if (e.y < -18 || e.x < -20 || e.x > state.vw + 20) {
        state.embers[i] = createEmber(false);
        continue;
      }

      const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0018 + e.phase * 2);
      const a = e.alpha * twinkle;
      ambientCtx.beginPath();
      ambientCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ambientCtx.fillStyle = `rgba(${e.tone}, ${a.toFixed(3)})`;
      ambientCtx.fill();

      if (e.r > 1.7) {
        ambientCtx.beginPath();
        ambientCtx.arc(e.x, e.y, e.r * 3.1, 0, Math.PI * 2);
        ambientCtx.fillStyle = `rgba(${e.tone}, ${(a * 0.16).toFixed(3)})`;
        ambientCtx.fill();
      }
    }

    // Occasional distant shooting star across the obsidian sky
    if (time >= state.nextShootingStarAt && state.shootingStars.length < 2) {
      state.nextShootingStarAt = time + 4800 + Math.random() * 5200;
      const fromLeft = Math.random() < 0.55;
      state.shootingStars.push({
        x: fromLeft ? state.vw * (0.08 + Math.random() * 0.4) : state.vw * (0.52 + Math.random() * 0.4),
        y: state.vh * (0.04 + Math.random() * 0.22),
        vx: (fromLeft ? 1 : -1) * (4.2 + Math.random() * 2.4),
        vy: 1.5 + Math.random() * 1.1,
        len: 44 + Math.random() * 36,
        life: 1,
        decay: 0.022 + Math.random() * 0.01,
      });
    }

    for (let i = state.shootingStars.length - 1; i >= 0; i--) {
      const s = state.shootingStars[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) {
        state.shootingStars.splice(i, 1);
        continue;
      }

      const norm = Math.hypot(s.vx, s.vy) || 1;
      const tx = s.x - (s.vx / norm) * s.len;
      const ty = s.y - (s.vy / norm) * s.len;
      const sg = ambientCtx.createLinearGradient(tx, ty, s.x, s.y);
      sg.addColorStop(0, "rgba(232, 180, 184, 0)");
      sg.addColorStop(1, `rgba(255, 245, 242, ${(s.life * 0.55).toFixed(3)})`);

      ambientCtx.beginPath();
      ambientCtx.moveTo(tx, ty);
      ambientCtx.lineTo(s.x, s.y);
      ambientCtx.strokeStyle = sg;
      ambientCtx.lineWidth = 1.25;
      ambientCtx.stroke();
    }
  }

  // =========================================================
  // Photo Loading & Fallback Picker
  // =========================================================
  function loadDefaultPhoto() {
    const img = new Image();
    img.onload = () => {
      applyLoadedImage(img, false);
    };
    img.onerror = () => {
      state.photoReady = false;
      state.photoError = "missing";
      showPhotoToast(
        "her-photo.jpg wasn't found here — pick or drop a photo to render."
      );
    };
    img.src = "./her-photo.jpg";
  }

  function loadImageFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        hidePhotoToast();
        applyLoadedImage(img, true);
      };
      img.src = String(ev.target.result);
    };
    reader.readAsDataURL(file);
  }

  function applyLoadedImage(img, fromUserAction) {
    state.sourceImg = img;
    state.photoError = null;
    try {
      buildPortraitGrid(
        fromUserAction && (state.phase === "portrait" || state.phase === "complete")
      );
      if (fromUserAction && state.started && state.phase === "intro") {
        startExperience();
      }
    } catch (err) {
      if (err && err.name === "SecurityError") {
        state.photoReady = false;
        state.photoError = "tainted";
        showPhotoToast(
          "Opened via file:// — select or drop her-photo.jpg to allow pixel reading."
        );
      } else {
        console.error(err);
      }
    }
  }

  function showPhotoToast(msg) {
    photoToastText.textContent = msg;
    photoToast.classList.remove("is-hidden");
  }

  function hidePhotoToast() {
    photoToast.classList.add("is-hidden");
  }

  // =========================================================
  // Scene 1: Blooming Dream Flower (Mathematical Canvas)
  // =========================================================
  function renderDreamFlower(ctx, elapsed, now) {
    const cx = state.vw * 0.5;
    const cy = state.vh * 0.47;
    const baseR = Math.min(state.vw, state.vh) * 0.27;

    const bloomProgress = clamp(elapsed / 3100, 0, 1);
    const dissolveProgress = clamp(
      (elapsed - state.flowerDissolveStart) /
        (state.flowerDuration - state.flowerDissolveStart + 900),
      0,
      1
    );

    const masterAlpha = 1 - easeInOutCubic(dissolveProgress);
    if (masterAlpha <= 0.005) return;

    const masterScale = 1 + easeOutCubic(dissolveProgress) * 0.24;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(masterScale, masterScale);
    ctx.globalAlpha = masterAlpha;

    // 1. Ethereal Radial Aura
    const auraR = baseR * (0.65 + 0.9 * easeOutCubic(bloomProgress));
    const aura = ctx.createRadialGradient(0, 0, 0, 0, 0, auraR);
    aura.addColorStop(0, "rgba(255, 240, 238, 0.24)");
    aura.addColorStop(0.32, "rgba(231, 143, 179, 0.16)");
    aura.addColorStop(0.68, "rgba(232, 180, 184, 0.06)");
    aura.addColorStop(1, "rgba(5, 5, 8, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, auraR, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = "lighter";

    // 2. Three Concentric Tiers of Parametric Petals
    const tiers = [
      {
        count: 10,
        delay: 0.0,
        span: 0.72,
        len: baseR * 0.98,
        wid: baseR * 0.36,
        rotOffset: now * 0.000045,
        fillInner: "rgba(232, 180, 184, 0.06)",
        fillOuter: "rgba(231, 143, 179, 0.22)",
        stroke: "rgba(244, 208, 207, 0.56)",
      },
      {
        count: 8,
        delay: 0.14,
        span: 0.72,
        len: baseR * 0.78,
        wid: baseR * 0.3,
        rotOffset: Math.PI / 8 - now * 0.00006,
        fillInner: "rgba(255, 240, 238, 0.08)",
        fillOuter: "rgba(232, 180, 184, 0.26)",
        stroke: "rgba(255, 232, 234, 0.68)",
      },
      {
        count: 6,
        delay: 0.28,
        span: 0.72,
        len: baseR * 0.54,
        wid: baseR * 0.22,
        rotOffset: Math.PI / 6 + now * 0.00008,
        fillInner: "rgba(255, 245, 242, 0.14)",
        fillOuter: "rgba(243, 176, 203, 0.34)",
        stroke: "rgba(255, 245, 242, 0.85)",
      },
    ];

    for (const tier of tiers) {
      const localP = easeOutCubic(
        clamp((bloomProgress - tier.delay) / tier.span, 0, 1)
      );
      if (localP <= 0.01) continue;

      const curLen = tier.len * (0.14 + 0.86 * localP);
      const curWid = tier.wid * (0.28 + 0.72 * localP);

      for (let i = 0; i < tier.count; i++) {
        const angle = (i / tier.count) * Math.PI * 2 + tier.rotOffset;
        const breathe = 1 + 0.025 * Math.sin(now * 0.0024 + i * 1.1);

        ctx.save();
        ctx.rotate(angle);
        drawParametricPetal(
          ctx,
          curLen * breathe,
          curWid * breathe,
          tier,
          localP
        );
        ctx.restore();

        // Drift particles smoothly off petal tips during bloom & dissolve
        if (
          localP > 0.38 &&
          Math.random() < (dissolveProgress > 0 ? 0.26 : 0.07) &&
          state.flowerParticles.length < 280
        ) {
          const tipDist = curLen * (0.72 + Math.random() * 0.28);
          const spreadAngle = angle + (Math.random() - 0.5) * 0.18;
          spawnFlowerParticle(
            cx + Math.cos(spreadAngle) * tipDist * masterScale,
            cy + Math.sin(spreadAngle) * tipDist * masterScale,
            spreadAngle,
            dissolveProgress > 0
          );
        }
      }
    }

    // 3. Mathematical Rose Curve Lace Overlay
    const laceP = easeOutCubic(clamp((bloomProgress - 0.22) / 0.78, 0, 1));
    if (laceP > 0.02) {
      ctx.beginPath();
      const k = 5;
      const steps = 220;
      const laceR = baseR * 0.44 * laceP;
      for (let s = 0; s <= steps; s++) {
        const theta = (s / steps) * Math.PI * 2;
        const r = laceR * (0.45 + 0.55 * Math.abs(Math.sin(k * theta)));
        const px = Math.cos(theta + now * 0.00012) * r;
        const py = Math.sin(theta + now * 0.00012) * r;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(255, 240, 238, ${(0.35 * laceP).toFixed(3)})`;
      ctx.lineWidth = 1.05;
      ctx.stroke();
    }

    // 4. Stamen Filaments & Luminous Core
    const coreP = easeOutCubic(clamp((bloomProgress - 0.35) / 0.65, 0, 1));
    if (coreP > 0.02) {
      const filamentCount = 16;
      for (let i = 0; i < filamentCount; i++) {
        const a = (i / filamentCount) * Math.PI * 2 - now * 0.0001;
        const r = baseR * 0.17 * coreP * (0.85 + 0.15 * Math.sin(i * 2.3));
        const tx = Math.cos(a) * r;
        const ty = Math.sin(a) * r;
        const ctrlX = Math.cos(a + 0.25) * r * 0.55;
        const ctrlY = Math.sin(a + 0.25) * r * 0.55;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tx, ty);
        ctx.strokeStyle = "rgba(244, 208, 207, 0.5)";
        ctx.lineWidth = 0.85;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(tx, ty, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 245, 242, 0.9)";
        ctx.fill();
      }

      const coreGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, baseR * 0.14);
      coreGlow.addColorStop(0, "rgba(255, 250, 248, 0.95)");
      coreGlow.addColorStop(0.4, "rgba(244, 208, 207, 0.55)");
      coreGlow.addColorStop(1, "rgba(231, 143, 179, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.14, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting starlight dust specks around center core
      for (let i = 0; i < 10; i++) {
        const oa = now * 0.00055 + (i / 10) * Math.PI * 2;
        const or = baseR * (0.24 + 0.04 * Math.sin(now * 0.002 + i));
        ctx.beginPath();
        ctx.arc(Math.cos(oa) * or, Math.sin(oa) * or, 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 242, ${(0.52 * coreP).toFixed(3)})`;
        ctx.fill();
      }
    }

    // 5. Luminous Rippling Ring at Full Bloom
    const ringP = clamp((bloomProgress - 0.58) / 0.42, 0, 1);
    if (ringP > 0 && ringP < 1) {
      const ringEased = easeOutCubic(ringP);
      const ringR = baseR * (0.38 + ringEased * 0.92);
      const ringAlpha = (1 - ringP) * 0.28;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(244, 208, 207, ${ringAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    ctx.restore();

    // Emit final burst of particles right when flower starts dissolving
    if (dissolveProgress > 0.08 && !state.flowerBurstEmitted) {
      state.flowerBurstEmitted = true;
      for (let i = 0; i < 120; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = baseR * (0.15 + Math.random() * 0.85);
        spawnFlowerParticle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, a, true);
      }
    }
  }

  function drawParametricPetal(ctx, len, wid, tier, progress) {
    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, tier.fillInner);
    grad.addColorStop(0.65, tier.fillOuter);
    grad.addColorStop(1, "rgba(255, 245, 242, 0.36)");

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.28, -wid * 0.95, len * 0.78, -wid * 0.62, len, 0);
    ctx.bezierCurveTo(len * 0.78, wid * 0.62, len * 0.28, wid * 0.95, 0, 0);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 1.1;
    ctx.strokeStyle = tier.stroke;
    ctx.stroke();

    // Delicate inner spine & side veins
    ctx.beginPath();
    ctx.moveTo(len * 0.08, 0);
    ctx.lineTo(len * 0.92, 0);
    ctx.moveTo(len * 0.18, 0);
    ctx.quadraticCurveTo(len * 0.48, -wid * 0.26, len * 0.76, -wid * 0.14);
    ctx.moveTo(len * 0.18, 0);
    ctx.quadraticCurveTo(len * 0.48, wid * 0.26, len * 0.76, wid * 0.14);
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = `rgba(255, 245, 242, ${(0.28 * progress).toFixed(3)})`;
    ctx.stroke();
  }

  function spawnFlowerParticle(x, y, angle, dispersing) {
    const speed = dispersing ? 0.55 + Math.random() * 1.45 : 0.2 + Math.random() * 0.55;
    const tones = ["244, 208, 207", "231, 143, 179", "255, 245, 242"];
    state.flowerParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.35,
      vy: Math.sin(angle) * speed - (dispersing ? 0.25 : 0.45),
      r: 0.9 + Math.random() * 2.1,
      life: 1,
      decay: dispersing ? 0.008 + Math.random() * 0.009 : 0.011 + Math.random() * 0.012,
      tone: tones[Math.floor(Math.random() * tones.length)],
    });
  }

  function updateAndRenderFlowerParticles(ctx) {
    if (state.flowerParticles.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = state.flowerParticles.length - 1; i >= 0; i--) {
      const p = state.flowerParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.992;
      p.vy -= 0.006;
      p.life -= p.decay;

      if (p.life <= 0) {
        state.flowerParticles.splice(i, 1);
        continue;
      }

      const alpha = p.life * 0.85;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.tone}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
    ctx.restore();
  }

  // =========================================================
  // Scene 2: "I miss u " Text Portrait Engine
  // =========================================================
  function computePortraitLayout(img) {
    const { vw, vh, settings } = state;
    const isNarrow = vw <= vh * 1.02;

    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth || img.width;
    let sh = img.naturalHeight || img.height;

    if (settings.framing === "face") {
      if (sh > sw) {
        sx = sw * 0.14;
        sw = sw * 0.72;
        sy = sh * 0.1;
        sh = sh * 0.54;
      } else {
        sx = sw * 0.18;
        sw = sw * 0.64;
        sy = sh * 0.08;
        sh = sh * 0.72;
      }
    }

    const srcAspect = sw / sh;
    const topMargin = isNarrow ? 74 : 62;
    const bottomMargin = settings.showMessage ? (isNarrow ? 236 : 112) : 32;
    const maxW = isNarrow ? vw * 0.92 : Math.min(vw * 0.56, 700);
    const maxH = Math.max(180, vh - topMargin - bottomMargin);

    let rectW = maxW;
    let rectH = rectW / srcAspect;
    if (rectH > maxH) {
      rectH = maxH;
      rectW = rectH * srcAspect;
    }

    const rectX = (vw - rectW) * 0.5;
    const rectY = topMargin + (maxH - rectH) * (isNarrow ? 0.5 : 0.42);

    return {
      crop: { sx, sy, sw, sh, aspect: srcAspect },
      rect: { x: rectX, y: rectY, w: rectW, h: rectH },
    };
  }

  function buildPortraitGrid(immediateSettle = false) {
    const img = state.sourceImg;
    if (!img) return;

    const { settings } = state;
    const layout = computePortraitLayout(img);

    const fontSize = settings.fontSize;
    const colStep = fontSize * 0.57;
    const rowStep = fontSize * 0.96;

    const cols = Math.max(12, Math.floor(layout.rect.w / colStep));
    const maxRows = Math.max(12, Math.floor(layout.rect.h / rowStep));
    const rows = Math.min(
      maxRows,
      Math.max(12, Math.round((cols * colStep) / (layout.crop.aspect * rowStep)))
    );

    const actualW = cols * colStep;
    const actualH = rows * rowStep;
    const startX = (state.vw - actualW) * 0.5;
    const startY = layout.rect.y + (layout.rect.h - actualH) * 0.5;

    state.portraitRect = { x: startX, y: startY, w: actualW, h: actualH };

    sampleCanvas.width = cols;
    sampleCanvas.height = rows;
    sampleCtx.clearRect(0, 0, cols, rows);
    sampleCtx.imageSmoothingEnabled = true;
    sampleCtx.imageSmoothingQuality = "high";
    sampleCtx.drawImage(
      img,
      layout.crop.sx,
      layout.crop.sy,
      layout.crop.sw,
      layout.crop.sh,
      0,
      0,
      cols,
      rows
    );

    // Throws SecurityError on file:// if tainted — handled cleanly by caller
    const pixelData = sampleCtx.getImageData(0, 0, cols, rows).data;

    // Precompute luminance grid for local edge/unsharp detail boost
    const lumGrid = new Float32Array(cols * rows);
    for (let i = 0; i < cols * rows; i++) {
      const idx = i * 4;
      lumGrid[i] =
        (0.299 * pixelData[idx] +
          0.587 * pixelData[idx + 1] +
          0.114 * pixelData[idx + 2]) /
        255;
    }

    const cells = [];
    const shimmerSeeds = [];
    const cx = state.vw * 0.5;
    const cy = state.vh * 0.46;

    for (let r = 0; r < rows; r++) {
      const ny = (r + 0.5) / rows;
      const edgeY = smoothstep(0, 0.08, ny) * smoothstep(1, 0.9, ny);

      for (let c = 0; c < cols; c++) {
        const charIdx = (c + r * 3) % PHRASE.length;
        const ch = PHRASE[charIdx];
        if (ch === " ") continue;

        const i = r * cols + c;
        const idx = i * 4;
        const rawR = pixelData[idx];
        const rawG = pixelData[idx + 1];
        const rawB = pixelData[idx + 2];

        const baseLum = lumGrid[i];
        const leftLum = c > 0 ? lumGrid[i - 1] : baseLum;
        const rightLum = c < cols - 1 ? lumGrid[i + 1] : baseLum;
        const upLum = r > 0 ? lumGrid[i - cols] : baseLum;
        const downLum = r < rows - 1 ? lumGrid[i + cols] : baseLum;
        const avgNeighbor = (leftLum + rightLum + upLum + downLum) * 0.25;

        const nx = (c + 0.5) / cols;
        const edgeX = smoothstep(0, 0.11, nx) * smoothstep(1, 0.89, nx);

        // Soft focal warmth around center portrait + organic edge vignette tapering outer bright walls
        const dxV = (nx - 0.45) / 0.46;
        const dyV = (ny - 0.41) / 0.49;
        const radialDist = Math.sqrt(dxV * dxV + dyV * dyV);
        const centerFocus = 1 + (1 - smoothstep(0.15, 0.78, radialDist)) * 0.11;
        const vignette = 1 - smoothstep(0.62, 1.05, radialDist) * 0.94;

        // Subtle local contrast enhancement makes eyes, lips, and hair crisp
        const sharpenedLum = clamp(baseLum + (baseLum - avgNeighbor) * 0.6, 0, 1);

        // Apply user brightness & contrast with sculpted darks and glowing midtones
        let adjLum = sharpenedLum * centerFocus + settings.brightness / 255;
        adjLum = (adjLum - 0.48) * settings.contrast + 0.48;
        adjLum = clamp(adjLum, 0, 1);
        const lumCurve = Math.pow(adjLum, 0.72);

        const edgeMask = edgeX * edgeY * vignette;
        if (adjLum * edgeMask < 0.028) continue;

        // Keep dark shadows sculpted (0.12) while skin midtones & highlights radiate clearly
        const alpha = clamp((0.12 + 0.88 * lumCurve) * edgeMask, 0, 1);
        const { r: outR, g: outG, b: outB } = mapCellColor(
          rawR,
          rawG,
          rawB,
          lumCurve,
          settings.colorMode
        );

        const x = startX + c * colStep;
        const y = startY + r * rowStep;
        const charFont = (fontSize * (0.88 + lumCurve * 0.24)).toFixed(2);

        // Compute normalized reveal timings strictly bounded <= 0.68 so all cells finish within 1.0
        const fdx = nx - 0.48;
        const fdy = ny - 0.36;
        const distFromFace = Math.sqrt(fdx * fdx + fdy * fdy);

        const scatterAngle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 1.1;
        const scatterDist = 40 + Math.random() * Math.min(state.vw, state.vh) * 0.38;

        let delayNorm = 0;
        if (settings.revealStyle === "radiate") {
          delayNorm = clamp(distFromFace * 0.72 + Math.random() * 0.08, 0, 0.68);
        } else if (settings.revealStyle === "cascade") {
          delayNorm = clamp(ny * 0.5 + Math.sin(nx * 14) * 0.06 + Math.random() * 0.12, 0, 0.68);
        } else {
          delayNorm = clamp(distFromFace * 0.56 + Math.random() * 0.16, 0, 0.68);
        }

        const cell = {
          ch,
          x,
          y,
          startX: cx + Math.cos(scatterAngle) * scatterDist,
          startY: cy + Math.sin(scatterAngle) * scatterDist,
          font: `${lumCurve > 0.66 ? "600" : "500"} ${charFont}px "JetBrains Mono", "Fira Code", monospace`,
          color: `rgba(${outR}, ${outG}, ${outB}, ${alpha.toFixed(3)})`,
          glowColor: `rgba(255, 240, 238, ${Math.min(1, alpha * 1.15).toFixed(3)})`,
          lum: lumCurve,
          alpha,
          delayNorm,
          settled: false,
        };

        cells.push(cell);
        if (adjLum > 0.38 && Math.random() < 0.03) {
          shimmerSeeds.push({
            cell,
            phase: Math.random() * Math.PI * 2,
            speed: 0.002 + Math.random() * 0.0025,
          });
        }
      }
    }

    state.cells = cells;
    const maxShimmer = state.vw < 600 ? 45 : 110;
    state.shimmerSeeds = shimmerSeeds.slice(0, maxShimmer);
    state.photoReady = true;
    resetSettledBuffer();

    if (immediateSettle) {
      bakeAllCellsToBuffer();
    }
  }

  function mapCellColor(pr, pg, pb, lum, mode) {
    if (mode === "true-color") {
      const lift = 1.05 + lum * 0.32;
      return {
        r: Math.min(255, Math.round(pr * lift)),
        g: Math.min(255, Math.round(pg * lift)),
        b: Math.min(255, Math.round(pb * lift)),
      };
    }

    if (mode === "rose-mono") {
      // Deep plum-rose -> rose-gold -> blush -> warm ivory
      let r, g, b;
      if (lum < 0.45) {
        const t = lum / 0.45;
        r = lerp(148, 234, t);
        g = lerp(82, 174, t);
        b = lerp(106, 184, t);
      } else if (lum < 0.82) {
        const t = (lum - 0.45) / 0.37;
        r = lerp(234, 248, t);
        g = lerp(174, 218, t);
        b = lerp(184, 220, t);
      } else {
        const t = (lum - 0.82) / 0.18;
        r = lerp(248, 255, t);
        g = lerp(218, 248, t);
        b = lerp(220, 245, t);
      }
      return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
    }

    // Default: "rose-natural" — preserves true skin warmth & lilac tones, lifted cleanly for dark obsidian
    const boost = 1.02 + lum * 0.38;
    const natR = Math.min(255, pr * boost);
    const natG = Math.min(255, pg * boost);
    const natB = Math.min(255, pb * boost);

    const targetR = lerp(196, 255, lum);
    const targetG = lerp(132, 238, lum);
    const targetB = lerp(148, 234, lum);

    const blend = 0.24;
    return {
      r: Math.min(255, Math.round(lerp(natR, targetR, blend))),
      g: Math.min(255, Math.round(lerp(natG, targetG, blend))),
      b: Math.min(255, Math.round(lerp(natB, targetB, blend))),
    };
  }

  function resetSettledBuffer() {
    settledCtx.clearRect(0, 0, state.vw + 2, state.vh + 2);
    settledCtx.textBaseline = "top";
    settledCtx.textAlign = "left";
    state.allSettled = false;
    for (let i = 0; i < state.cells.length; i++) {
      state.cells[i].settled = false;
    }
  }

  function stampSettledCell(cell) {
    settledCtx.font = cell.font;
    if (cell.lum > 0.78) {
      settledCtx.save();
      settledCtx.shadowColor = "rgba(255, 224, 228, 0.55)";
      settledCtx.shadowBlur = 5;
      settledCtx.globalAlpha = 0.32;
      settledCtx.fillStyle = cell.glowColor;
      settledCtx.fillText(cell.ch, cell.x, cell.y);
      settledCtx.restore();
    }
    settledCtx.fillStyle = cell.color;
    settledCtx.fillText(cell.ch, cell.x, cell.y);
  }

  function bakeAllCellsToBuffer() {
    settledCtx.clearRect(0, 0, state.vw + 2, state.vh + 2);
    settledCtx.textBaseline = "top";
    settledCtx.textAlign = "left";
    for (let i = 0; i < state.cells.length; i++) {
      const cell = state.cells[i];
      cell.settled = true;
      stampSettledCell(cell);
    }
    state.allSettled = true;
  }

  function renderPortrait(ctx, elapsed, now) {
    if (!state.photoReady || state.cells.length === 0) return;

    // 1. Draw all already-settled cells in one GPU blit
    ctx.drawImage(settledCanvas, 0, 0, state.vw, state.vh);

    if (!state.allSettled) {
      const duration = state.portraitRevealDuration;
      const globalNorm = clamp(elapsed / duration, 0, 1);
      const cellSpan = 0.28;
      let unsettledCount = 0;

      ctx.save();
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      const style = state.settings.revealStyle;

      for (let i = 0; i < state.cells.length; i++) {
        const cell = state.cells[i];
        if (cell.settled) continue;

        const localT = clamp((globalNorm - cell.delayNorm) / cellSpan, 0, 1);
        if (localT <= 0) {
          unsettledCount++;
          continue;
        }

        if (localT >= 1) {
          cell.settled = true;
          stampSettledCell(cell);
          continue;
        }

        unsettledCount++;
        const eased = easeOutCubic(localT);
        let drawX = cell.x;
        let drawY = cell.y;
        let drawAlpha = eased;

        if (style === "converge") {
          drawX = lerp(cell.startX, cell.x, eased);
          drawY = lerp(cell.startY, cell.y, eased);
        } else if (style === "cascade") {
          drawY = lerp(cell.y - 34, cell.y, eased);
        }

        ctx.globalAlpha = drawAlpha;
        ctx.font = cell.font;
        // Brief rose-gold shimmer crest right before snapping into place
        ctx.fillStyle = localT < 0.65 ? cell.glowColor : cell.color;
        ctx.fillText(cell.ch, drawX, drawY);
      }

      ctx.restore();

      if (unsettledCount === 0 && globalNorm >= 1) {
        state.allSettled = true;
        onPortraitSettled();
      } else if (elapsed > duration + 250) {
        bakeAllCellsToBuffer();
        onPortraitSettled();
      }
    }

    // 2. Subtle Living Stardust Shimmer on Highlighted Characters
    if (state.allSettled && state.shimmerSeeds.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      for (let i = 0; i < state.shimmerSeeds.length; i++) {
        const s = state.shimmerSeeds[i];
        const pulse = Math.max(0, Math.sin(now * s.speed + s.phase));
        if (pulse < 0.35) continue;
        ctx.globalAlpha = (pulse - 0.35) * 0.42;
        ctx.font = s.cell.font;
        ctx.fillStyle = "rgba(255, 240, 238, 0.9)";
        ctx.fillText(s.cell.ch, s.cell.x, s.cell.y);
      }
      ctx.restore();
    }

    // 3. Interactive Cursor / Touch Illumination + Sparkles
    if (state.pointer.active) {
      const mx = state.pointer.x;
      const my = state.pointer.y;
      const radius = state.vw < 600 ? 78 : 112;
      const rSq = radius * radius;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      // Soft warm ambient halo around pointer
      const halo = ctx.createRadialGradient(mx, my, 0, mx, my, radius);
      halo.addColorStop(0, "rgba(244, 208, 207, 0.11)");
      halo.addColorStop(0.5, "rgba(231, 143, 179, 0.04)");
      halo.addColorStop(1, "rgba(5, 5, 8, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, radius, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < state.cells.length; i++) {
        const cell = state.cells[i];
        if (!cell.settled) continue;
        const dy = cell.y - my;
        if (dy > radius || dy < -radius) continue;
        const dx = cell.x - mx;
        if (dx > radius || dx < -radius) continue;
        const dSq = dx * dx + dy * dy;
        if (dSq > rSq) continue;

        const dist = Math.sqrt(dSq);
        const falloff = 1 - dist / radius;
        const glowAlpha = falloff * falloff * (0.3 + cell.lum * 0.64);
        const ripple = falloff * falloff * 1.6;
        const rx = cell.x + (dist > 0 ? (dx / dist) * ripple : 0);
        const ry = cell.y + (dist > 0 ? (dy / dist) * ripple : 0);
        ctx.globalAlpha = glowAlpha;
        ctx.font = cell.font;
        ctx.fillStyle = "rgba(255, 232, 236, 0.95)";
        ctx.fillText(cell.ch, rx, ry);
      }
      ctx.restore();
    }

    renderHoverParticles(ctx);
  }

  function spawnHoverParticle(x, y) {
    if (state.hoverParticles.length > 75) return;
    const isHeart = Math.random() < 0.38;
    state.hoverParticles.push({
      x: x + (Math.random() - 0.5) * 18,
      y: y + (Math.random() - 0.5) * 18,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -(0.45 + Math.random() * 0.85),
      size: isHeart ? 4 + Math.random() * 3.5 : 1.1 + Math.random() * 1.8,
      isHeart,
      life: 1,
      decay: 0.014 + Math.random() * 0.012,
      tone: Math.random() < 0.5 ? "244, 208, 207" : "231, 143, 179",
    });
  }

  function renderHoverParticles(ctx) {
    if (state.hoverParticles.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = state.hoverParticles.length - 1; i >= 0; i--) {
      const p = state.hoverParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        state.hoverParticles.splice(i, 1);
        continue;
      }

      const alpha = p.life * 0.82;
      if (p.isHeart) {
        drawTinyHeart(ctx, p.x, p.y, p.size, `rgba(${p.tone}, ${alpha.toFixed(3)})`);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tone}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawTinyHeart(ctx, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.55, -s * 0.35, -s, s * 0.25, 0, s * 0.9);
    ctx.bezierCurveTo(s, s * 0.25, s * 0.55, -s * 0.35, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  // =========================================================
  // Scene 3: Multilingual Apology Rain / Edge Layer
  // =========================================================
  function startApologiesScene() {
    if (state.apologiesStarted) return;
    state.apologiesStarted = true;
    apologiesLayer.classList.add("is-active");

    updateCaption(0);
    state.captionTimer = window.setInterval(() => {
      state.captionIndex = (state.captionIndex + 1) % APOLOGIES.length;
      updateCaption(state.captionIndex);
    }, 3800);

    // Spawn initial batch staggered smoothly
    const initialBurst = state.vw > 840 ? 6 : 2;
    for (let i = 0; i < initialBurst; i++) {
      const t = window.setTimeout(() => {
        spawnFloatingApology((i * 3) % APOLOGIES.length);
      }, i * 650);
      state.apologyTimers.push(t);
    }

    const spawner = window.setInterval(() => {
      if (!state.settings.showApologies || state.phase === "intro") return;
      const activeCount = apologyStage.children.length;
      const maxCount = state.vw > 840 ? 8 : 3;
      if (activeCount < maxCount) {
        const activeLangs = new Set(
          Array.from(apologyStage.children).map((el) => el.dataset.lang)
        );
        const candidates = APOLOGIES.map((_, idx) => idx).filter(
          (idx) => !activeLangs.has(APOLOGIES[idx].lang)
        );
        const pool = candidates.length > 0 ? candidates : APOLOGIES.map((_, idx) => idx);
        const idx = pool[Math.floor(Math.random() * pool.length)];
        spawnFloatingApology(idx);
      }
    }, 2100);
    state.apologyTimers.push(spawner);
  }

  function stopApologiesScene() {
    state.apologiesStarted = false;
    apologiesLayer.classList.remove("is-active");
    if (state.captionTimer) {
      clearInterval(state.captionTimer);
      state.captionTimer = null;
    }
    state.apologyTimers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    state.apologyTimers = [];
    apologyStage.innerHTML = "";
  }

  function updateCaption(index) {
    const item = APOLOGIES[index];
    apologyCaption.classList.add("is-swapping");
    window.setTimeout(() => {
      captionNative.textContent = item.native;
      captionMeta.textContent =
        item.lang === "English"
          ? "English"
          : `${item.lang} (${item.translit})`;
      apologyCaption.classList.remove("is-swapping");
    }, 260);
  }

  function computeSafeEdgePosition() {
    const { vw, vh, portraitRect } = state;
    const leftMargin = portraitRect.x;
    const rightStart = portraitRect.x + portraitRect.w;
    const rightMargin = vw - rightStart;

    const existingBoxes = Array.from(apologyStage.children).map((el) => ({
      x: parseFloat(el.style.left) || 0,
      y: parseFloat(el.style.top) || 0,
    }));

    const overlapsExisting = (x, y) =>
      existingBoxes.some((b) => Math.abs(b.x - x) < 170 && Math.abs(b.y - y) < 64);

    // Desktop / Landscape: generous outer side rails completely clear of face
    if (leftMargin >= 185 && rightMargin >= 185) {
      for (let attempt = 0; attempt < 8; attempt++) {
        const side = (state.floatSlotIndex + attempt) % 2 === 0 ? "left" : "right";
        const lane = Math.floor((state.floatSlotIndex + attempt) / 2) % 4;
        const bandHeight = Math.max(220, vh - 220);
        const y = clamp(
          84 + (lane / 3.4) * bandHeight + (Math.random() - 0.5) * 34,
          68,
          vh - 165
        );
        const xPad = 18;
        const maxBoxW = Math.min(270, leftMargin - 30);

        let x =
          side === "left"
            ? xPad + Math.random() * Math.max(12, leftMargin - maxBoxW - xPad)
            : rightStart + 16 + Math.random() * Math.max(12, rightMargin - maxBoxW - 32);
        x = clamp(x, 12, vw - 210);

        if (!overlapsExisting(x, y) || attempt === 7) {
          state.floatSlotIndex++;
          return {
            x,
            y,
            driftX: side === "left" ? 8 : -8,
            driftY: -(22 + Math.random() * 18),
          };
        }
      }
    }

    // Mobile / Narrow Viewports: stay strictly in the clean space below the portrait and above the card
    const side = state.floatSlotIndex % 2;
    state.floatSlotIndex++;
    const portraitBottom = portraitRect.y + portraitRect.h;
    const bandTop = Math.min(portraitBottom + 4, vh - 268);
    const bandBottom = Math.max(bandTop + 6, vh - 248);
    const x = side === 0 ? 14 : Math.max(14, vw - 186);
    const y = clamp(bandTop + Math.random() * (bandBottom - bandTop), 96, vh - 246);

    if (overlapsExisting(x, y)) return null;

    return {
      x,
      y,
      driftX: side === 0 ? 6 : -6,
      driftY: -10,
    };
  }

  function spawnFloatingApology(index) {
    const item = APOLOGIES[index];
    const pos = computeSafeEdgePosition();
    if (!pos) return;

    const el = document.createElement("div");
    el.className = "apology-float";
    el.dataset.lang = item.lang;
    el.tabIndex = 0;

    // Depth-of-field parallax: near vs distant memory layers
    const depth = Math.random();
    const depthOpacity = lerp(0.52, 0.84, depth);
    const depthScale = lerp(0.93, 1.06, depth);
    const depthBlur = depth < 0.35 ? lerp(0.55, 0.25, depth / 0.35) : 0;
    const driftDuration = lerp(12.5, 8.8, depth);

    el.style.left = `${pos.x}px`;
    el.style.top = `${pos.y}px`;
    el.style.setProperty("--drift-x", `${pos.driftX}px`);
    el.style.setProperty("--drift-y", `${pos.driftY}px`);
    el.style.setProperty("--depth-opacity", depthOpacity.toFixed(2));
    el.style.setProperty("--depth-scale", depthScale.toFixed(2));
    el.style.setProperty("--depth-blur", `${depthBlur.toFixed(2)}px`);
    el.style.setProperty("--drift-duration", `${driftDuration.toFixed(1)}s`);

    const nativeSpan = document.createElement("span");
    nativeSpan.className = "apology-native";
    nativeSpan.textContent = item.native;

    const subSpan = document.createElement("span");
    subSpan.className = "apology-sub";
    subSpan.textContent =
      item.lang === "English"
        ? "English · Heartfelt apology"
        : `${item.lang} · ${item.translit} · "Sorry for the stress caused by me"`;

    el.appendChild(nativeSpan);
    el.appendChild(subSpan);
    apologyStage.appendChild(el);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.add("is-visible");
      });
    });

    const holdMs = 6800 + Math.random() * 2400;
    const fadeTimer = window.setTimeout(() => {
      if (!el.matches(":hover")) {
        el.classList.add("is-fading");
        window.setTimeout(() => el.remove(), 1700);
      } else {
        const leaveHandler = () => {
          el.classList.add("is-fading");
          window.setTimeout(() => el.remove(), 1600);
        };
        el.addEventListener("mouseleave", leaveHandler, { once: true });
      }
    }, holdMs);
    state.apologyTimers.push(fadeTimer);
  }

  // =========================================================
  // Scene 4: Final Heartfelt Message Card
  // =========================================================
  function startMessageScene() {
    if (state.messageStarted) return;
    state.messageStarted = true;

    if (state.settings.showMessage) {
      messageShell.classList.remove("is-hidden");
    }

    typedMessageEl.innerHTML = "";
    const caret = document.createElement("span");
    caret.className = "typed-caret";
    typedMessageEl.appendChild(caret);

    const LUMINOUS_WORDS = new Set([
      "truly",
      "sorry",
      "always",
      "love",
      "you",
      "better,",
      "work.",
      "miss",
      "lot.",
    ]);
    const words = FINAL_MESSAGE.split(" ");
    let idx = 0;

    const typeNextWord = () => {
      if (idx >= words.length) {
        caret.classList.add("is-done");
        return;
      }

      const word = words[idx];
      const span = document.createElement("span");
      span.className = LUMINOUS_WORDS.has(word.toLowerCase())
        ? "typed-word is-luminous"
        : "typed-word";
      span.textContent = (idx === 0 ? "" : " ") + word;
      typedMessageEl.insertBefore(span, caret);
      idx++;

      let delay = 105;
      if (word.endsWith(".")) delay = 360;
      else if (word.endsWith(",")) delay = 210;

      state.typingTimer = window.setTimeout(typeNextWord, delay);
    };

    state.typingTimer = window.setTimeout(typeNextWord, 420);
  }

  function stopMessageScene() {
    state.messageStarted = false;
    if (state.typingTimer) {
      clearTimeout(state.typingTimer);
      state.typingTimer = null;
    }
    messageShell.classList.add("is-hidden");
    typedMessageEl.innerHTML = "";
  }

  // =========================================================
  // Scene Orchestration & Main Animation Loop
  // =========================================================
  function onPortraitSettled() {
    state.phase = "complete";
    if (!state.apologiesStarted) {
      startApologiesScene();
    }
    if (!state.messageStarted) {
      window.setTimeout(() => {
        if (state.phase === "complete" || state.phase === "portrait") {
          startMessageScene();
        }
      }, 650);
    }
  }

  function startExperience() {
    // Unlock audio synchronously inside the Open button tap/click handler for iOS Safari / WKWebView
    attemptPlayAudio();
    state.started = true;
    introOverlay.classList.add("is-dismissed");
    replayFullStory();
  }

  function replayFullStory() {
    stopApologiesScene();
    stopMessageScene();
    state.flowerParticles = [];
    state.flowerBurstEmitted = false;
    resetSettledBuffer();

    state.phase = "flower";
    state.phaseStartTime = performance.now();
    state.portraitStartTime = state.phaseStartTime + 3550;
  }

  function replayPortraitOnly() {
    stopApologiesScene();
    stopMessageScene();
    state.flowerParticles = [];
    resetSettledBuffer();

    state.phase = "portrait";
    state.portraitStartTime = performance.now();
  }

  function frame(now) {
    renderAmbient(now);
    stageCtx.clearRect(0, 0, state.vw, state.vh);

    if (state.phase === "flower") {
      const flowerElapsed = now - state.phaseStartTime;
      renderDreamFlower(stageCtx, flowerElapsed, now);

      if (now >= state.portraitStartTime && state.photoReady) {
        renderPortrait(stageCtx, now - state.portraitStartTime, now);
      }

      if (flowerElapsed >= state.flowerDuration + 650) {
        if (!state.photoReady) {
          onPortraitSettled();
        } else {
          state.phase = state.allSettled ? "complete" : "portrait";
        }
      }
    } else if (state.phase === "portrait" || state.phase === "complete") {
      if (state.photoReady) {
        renderPortrait(stageCtx, now - state.portraitStartTime, now);
      }
    }

    updateAndRenderFlowerParticles(stageCtx);
    requestAnimationFrame(frame);
  }

  // =========================================================
  // Audio Controls (Optional song.mp3)
  // =========================================================
  function attemptPlayAudio() {
    if (!state.audioAvailable) return;
    const fadeToken = ++state.audioFadeToken;
    try {
      bgAudio.volume = 0.08;
    } catch {}
    const playPromise = bgAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (fadeToken !== state.audioFadeToken) return;
          state.audioPlaying = true;
          audioToggleBtn.classList.add("is-playing");
          audioToggleBtn.setAttribute("aria-pressed", "true");
          fadeAudioVolume(0.55, 1800, fadeToken);
        })
        .catch(() => {
          if (fadeToken !== state.audioFadeToken) return;
          state.audioPlaying = false;
          audioToggleBtn.classList.remove("is-playing");
          audioToggleBtn.setAttribute("aria-pressed", "false");
        });
    } else {
      state.audioPlaying = true;
      audioToggleBtn.classList.add("is-playing");
      audioToggleBtn.setAttribute("aria-pressed", "true");
      fadeAudioVolume(0.55, 1800, fadeToken);
    }
  }

  function fadeAudioVolume(target, durationMs, fadeToken) {
    let startVol = 0.08;
    try {
      startVol = bgAudio.volume;
    } catch {}
    const startT = performance.now();
    function step(now) {
      if (fadeToken !== state.audioFadeToken || !state.audioPlaying) return;
      const t = clamp((now - startT) / durationMs, 0, 1);
      try {
        bgAudio.volume = lerp(startVol, target, t);
      } catch {
        return;
      }
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function markAudioUnavailable() {
    state.audioAvailable = false;
    state.audioPlaying = false;
    audioToggleBtn.classList.remove("is-playing");
    audioToggleBtn.classList.add("is-unavailable");
    audioToggleBtn.title = "Optional audio: place song.mp3 in this folder to enable";
  }

  bgAudio.addEventListener("error", markAudioUnavailable);
  if (bgAudio.error) {
    markAudioUnavailable();
  }

  audioToggleBtn.addEventListener("click", () => {
    if (!state.audioAvailable) {
      showPhotoToast("Place song.mp3 next to index.html to play background music.");
      return;
    }
    if (state.audioPlaying) {
      state.audioFadeToken++;
      bgAudio.pause();
      state.audioPlaying = false;
      audioToggleBtn.classList.remove("is-playing");
      audioToggleBtn.setAttribute("aria-pressed", "false");
    } else {
      attemptPlayAudio();
    }
  });

  // =========================================================
  // Event Bindings: Intro, Hover, Settings, File Picker & Drop
  // =========================================================
  openBtn.addEventListener("click", startExperience);

  // Pointer hover illumination + heart/sparkle trail (mouse + touch)
  function updatePointer(clientX, clientY, forceEmit = false) {
    state.pointer.x = clientX;
    state.pointer.y = clientY;
    state.pointer.active = true;

    const now = performance.now();
    if (
      (state.phase === "portrait" || state.phase === "complete") &&
      (forceEmit || now - state.pointer.lastEmit > 48)
    ) {
      state.pointer.lastEmit = now;
      spawnHoverParticle(clientX, clientY);
    }
  }

  stageCanvas.addEventListener("mousemove", (e) => {
    updatePointer(e.clientX, e.clientY, false);
  });

  stageCanvas.addEventListener("mouseleave", () => {
    state.pointer.active = false;
  });

  stageCanvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    },
    { passive: false }
  );

  stageCanvas.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    },
    { passive: false }
  );

  stageCanvas.addEventListener("touchend", () => {
    state.pointer.active = false;
  });

  stageCanvas.addEventListener("touchcancel", () => {
    state.pointer.active = false;
  });

  // Photo picker & toast actions
  photoPickerBtn.addEventListener("click", () => photoFileInput.click());
  photoToastPick.addEventListener("click", () => photoFileInput.click());
  photoToastClose.addEventListener("click", hidePhotoToast);

  photoFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) loadImageFile(file);
    photoFileInput.value = "";
  });

  // Drag & Drop anywhere on window
  let dragDepth = 0;
  window.addEventListener("dragenter", (e) => {
    e.preventDefault();
    dragDepth++;
    dropOverlay.classList.add("is-active");
  });
  window.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  window.addEventListener("dragleave", (e) => {
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) dropOverlay.classList.remove("is-active");
  });
  window.addEventListener("drop", (e) => {
    e.preventDefault();
    dragDepth = 0;
    dropOverlay.classList.remove("is-active");
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadImageFile(file);
  });

  // Settings Drawer
  function toggleSettings(forceOpen) {
    const shouldOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : settingsPanel.classList.contains("is-closed");
    settingsPanel.classList.toggle("is-closed", !shouldOpen);
    settingsToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
  }

  settingsToggleBtn.addEventListener("click", () => toggleSettings());
  settingsCloseBtn.addEventListener("click", () => toggleSettings(false));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !settingsPanel.classList.contains("is-closed")) {
      toggleSettings(false);
    }
  });

  function syncSettingsLive() {
    if (state.photoReady) {
      buildPortraitGrid(state.phase === "complete" || state.allSettled);
    }
  }

  ctrlFontSize.addEventListener("input", () => {
    state.userAdjustedFontSize = true;
    state.settings.fontSize = parseFloat(ctrlFontSize.value);
    valFontSize.textContent = `${state.settings.fontSize}px`;
    syncSettingsLive();
  });

  ctrlBrightness.addEventListener("input", () => {
    state.settings.brightness = parseInt(ctrlBrightness.value, 10);
    const val = state.settings.brightness;
    valBrightness.textContent = val > 0 ? `+${val}` : String(val);
    syncSettingsLive();
  });

  ctrlContrast.addEventListener("input", () => {
    state.settings.contrast = parseFloat(ctrlContrast.value);
    valContrast.textContent = state.settings.contrast.toFixed(2);
    syncSettingsLive();
  });

  ctrlColorMode.addEventListener("change", () => {
    state.settings.colorMode = ctrlColorMode.value;
    syncSettingsLive();
  });

  ctrlFraming.addEventListener("change", () => {
    state.settings.framing = ctrlFraming.value;
    syncSettingsLive();
  });

  ctrlReveal.addEventListener("change", () => {
    state.settings.revealStyle = ctrlReveal.value;
  });

  ctrlShowApologies.addEventListener("change", () => {
    state.settings.showApologies = ctrlShowApologies.checked;
    apologiesLayer.classList.toggle("is-suppressed", !state.settings.showApologies);
  });

  ctrlShowMessage.addEventListener("change", () => {
    state.settings.showMessage = ctrlShowMessage.checked;
    if (state.messageStarted) {
      messageShell.classList.toggle("is-hidden", !state.settings.showMessage);
    }
    syncSettingsLive();
  });

  btnReplayAll.addEventListener("click", () => {
    if (!state.started) startExperience();
    else replayFullStory();
  });

  btnReplayPortrait.addEventListener("click", () => {
    if (!state.started) {
      state.started = true;
      introOverlay.classList.add("is-dismissed");
    }
    replayPortraitOnly();
  });

  btnResetSettings.addEventListener("click", () => {
    state.userAdjustedFontSize = false;
    state.settings = {
      fontSize: getAutoFontSize(state.vw),
      brightness: 14,
      contrast: 1.32,
      colorMode: "rose-natural",
      framing: "balanced",
      revealStyle: "converge",
      showApologies: true,
      showMessage: true,
    };

    ctrlFontSize.value = String(state.settings.fontSize);
    valFontSize.textContent = `${state.settings.fontSize}px`;
    ctrlBrightness.value = "14";
    valBrightness.textContent = "+14";
    ctrlContrast.value = "1.32";
    valContrast.textContent = "1.32";
    ctrlColorMode.value = "rose-natural";
    ctrlFraming.value = "balanced";
    ctrlReveal.value = "converge";
    ctrlShowApologies.checked = true;
    ctrlShowMessage.checked = true;

    apologiesLayer.classList.remove("is-suppressed");
    if (state.messageStarted) {
      messageShell.classList.remove("is-hidden");
    }
    syncSettingsLive();
  });

  // Message Card Collapse Toggle
  messageCollapseBtn.addEventListener("click", () => {
    messageCard.classList.toggle("is-collapsed");
  });

  // Resize & iOS visualViewport Debounce
  let resizeTimer = null;
  function scheduleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => resizeCanvases(false), 110);
  }

  window.addEventListener("resize", scheduleResize);
  window.addEventListener("orientationchange", scheduleResize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleResize);
  }

  // Initialize
  resizeCanvases(true);
  loadDefaultPhoto();
  requestAnimationFrame(frame);
})();
