(() => {
  "use strict";

  const doc = document.documentElement;
  doc.classList.add("js");

  window.__loopBooted = true;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const restarting = !prefersReducedMotion && doc.classList.contains("restarting");
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href");
      return href && href.length > 1 ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  const art = window.LOOPY_ART || null;
  let artSeq = 0;

  const injectArt = () => {
    if (!art) return;

    const nextId = (kind) => {
      artSeq += 1;
      return `loopy-${kind}-${artSeq}`;
    };

    document.querySelectorAll("[data-sigil]").forEach((el) => {
      const kind = el.getAttribute("data-sigil");
      const template = kind === "full" ? art.sigilFull : art.sigilMinimal;
      if (!template) return;
      el.innerHTML = template.split("__U__").join(nextId("sigil"));
    });

    document.querySelectorAll("[data-rose]").forEach((el) => {
      if (!art.rose) return;
      el.innerHTML = art.rose.split("__U__").join(nextId("rose"));
    });
  };

  injectArt();

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isActive = id !== "" && link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };

  const updateActiveEdge = () => {
    if (!sections.length) return;

    if (window.scrollY < window.innerHeight * 0.3) {
      setActive("");
      return;
    }

    const atBottom =
      window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
    if (atBottom) {
      setActive(sections[sections.length - 1].id);
    }
  };

  const onScroll = () => {
    updateHeader();
    updateActiveEdge();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setNavOpen = (open) => {
    if (!header || !navToggle) return;
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };

  if (header && navToggle) {
    navToggle.addEventListener("click", () => {
      setNavOpen(!header.classList.contains("nav-open"));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (header.classList.contains("nav-open") && !header.contains(event.target)) {
        setNavOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && header.classList.contains("nav-open")) {
        setNavOpen(false);
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => spy.observe(section));
  }

  const createPetals = () => {
    const layer = document.getElementById("petals");
    if (!layer || prefersReducedMotion) return;

    const count = window.matchMedia("(max-width: 640px)").matches ? 5 : 8;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = i % 4 === 0 ? "petal petal--lavender" : "petal";
      petal.setAttribute("aria-hidden", "true");

      const size = 7 + Math.random() * 9;
      petal.style.setProperty("--left", `${(Math.random() * 100).toFixed(1)}%`);
      petal.style.setProperty("--size", `${size.toFixed(1)}px`);
      petal.style.setProperty("--duration", `${(11 + Math.random() * 10).toFixed(1)}s`);
      petal.style.setProperty("--delay", `${(-Math.random() * 16).toFixed(1)}s`);
      petal.style.setProperty("--drift", `${(Math.random() * 160 - 80).toFixed(0)}px`);
      petal.style.setProperty("--spin", `${Math.round(360 + Math.random() * 540)}deg`);
      petal.style.setProperty("--opacity", `${(0.35 + Math.random() * 0.4).toFixed(2)}`);
      fragment.appendChild(petal);
    }

    layer.appendChild(fragment);
  };

  createPetals();

  const createAmbient = () => {
    const layer = document.getElementById("ambient");
    if (!layer || prefersReducedMotion) return;

    const compact = window.matchMedia("(max-width: 640px)").matches;
    const count = compact ? 3 : 5;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const star = i % 4 === 2;
      const mote = document.createElement("span");
      mote.className = star ? "ambient__mote ambient__mote--star" : "ambient__mote";
      mote.setAttribute("aria-hidden", "true");

      const size = star ? 2 + Math.random() * 2.2 : 1.6 + Math.random() * 2.6;
      const duration = 24 + Math.random() * 26;
      mote.style.setProperty("--left", `${(Math.random() * 100).toFixed(1)}%`);
      mote.style.setProperty("--size", `${size.toFixed(1)}px`);
      mote.style.setProperty("--dur", `${duration.toFixed(1)}s`);
      mote.style.setProperty("--delay", `${(-Math.random() * duration).toFixed(1)}s`);
      mote.style.setProperty("--drift", `${(Math.random() * 90 - 45).toFixed(0)}px`);
      mote.style.setProperty("--opacity", `${(0.25 + Math.random() * 0.4).toFixed(2)}`);
      fragment.appendChild(mote);
    }

    layer.appendChild(fragment);
  };

  createAmbient();

  const createOrbs = () => {
    const layer = document.getElementById("page-orbs");
    if (!layer || prefersReducedMotion) return;

    const compact = window.matchMedia("(max-width: 640px)").matches;
    const count = compact ? 6 : 10;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const gold = i % 3 === 1;
      const orb = document.createElement("span");
      orb.className = gold ? "orb orb--gold" : "orb orb--silver";
      orb.setAttribute("aria-hidden", "true");

      const size = 2 + Math.random() * 3.2;
      const duration = 10 + Math.random() * 9;
      orb.style.setProperty("--left", `${(Math.random() * 100).toFixed(1)}%`);
      orb.style.setProperty("--size", `${size.toFixed(1)}px`);
      orb.style.setProperty("--dur", `${duration.toFixed(1)}s`);
      orb.style.setProperty("--delay", `${(-Math.random() * duration).toFixed(1)}s`);
      orb.style.setProperty("--drift", `${(Math.random() * 7 + 1).toFixed(1)}vw`);
      orb.style.setProperty("--opacity", `${(0.28 + Math.random() * 0.42).toFixed(2)}`);
      fragment.appendChild(orb);
    }

    layer.appendChild(fragment);
  };

  createOrbs();

  const setInert = (el, value) => {
    el.inert = value;
    if (value) {
      el.setAttribute("inert", "");
    } else {
      el.removeAttribute("inert");
    }
  };

  const boot = document.getElementById("boot");
  const entry = document.getElementById("entry");
  const enterBtn = document.getElementById("enter-loop");
  const skipBtn = document.querySelector("[data-entry-skip]");
  const entryDust = document.getElementById("entry-dust");
  const entryStatus = document.getElementById("entry-status");
  const heroTitle = document.getElementById("hero-title");
  const introPending = doc.classList.contains("intro-pending");

  if (introPending && !(boot && entry && enterBtn)) {
    doc.classList.remove("intro-pending");
  }

  let rearmEntry = null;
  let stopEnterMusicGlobal = null;
  let startAuraMusicGlobal = null;

  if (introPending && boot && entry && enterBtn) {
    const lockedEls = [
      document.querySelector(".skip-link"),
      document.querySelector(".site-header"),
      document.getElementById("main"),
      document.querySelector(".site-footer"),
    ].filter(Boolean);

    const MIN_BOOT = 1150;
    const MAX_BOOT = 3000;
    const IGNITE_MS = 340;
    const BLOOM_MS = 2650;
    const LEAVE_MS = 1250;
    const INSTANT_MS = 420;

    let state = "boot";
    let timers = [];

    const later = (fn, ms) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const clearTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };

    const wait = (ms) =>
      new Promise((resolve) => {
        window.setTimeout(resolve, ms);
      });

    const setStatus = (message) => {
      if (entryStatus) entryStatus.textContent = message;
    };

    lockedEls.forEach((el) => {
      setInert(el, true);
      el.setAttribute("aria-hidden", "true");
    });

    setInert(entry, false);
    entry.removeAttribute("aria-hidden");
    entry.setAttribute("aria-busy", "true");
    if (!entry.hasAttribute("tabindex")) {
      entry.setAttribute("tabindex", "-1");
    }
    entry.focus({ preventScroll: true });

    const spawnDust = () => {
      if (!entryDust || prefersReducedMotion) return;
      entryDust.replaceChildren();

      const compact = window.matchMedia("(max-width: 640px)").matches;
      const count = compact ? 8 : 14;
      const vmin = Math.min(window.innerWidth, window.innerHeight);
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < count; i += 1) {
        const star = i % 5 === 0;
        const mote = document.createElement("span");
        mote.className = star ? "mote mote--star" : "mote";
        mote.setAttribute("aria-hidden", "true");

        const angle = Math.random() * Math.PI * 2;
        const reach = vmin * (0.1 + Math.random() * 0.38);
        const dx = Math.cos(angle) * reach;
        const dy = Math.sin(angle) * reach * 0.82 - vmin * 0.03;
        const size = star ? 1.3 + Math.random() * 1.5 : 1.6 + Math.random() * 2.8;

        mote.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        mote.style.setProperty("--dy", `${dy.toFixed(1)}px`);
        mote.style.setProperty("--size", `${size.toFixed(1)}px`);
        mote.style.setProperty("--dur", `${(2.6 + Math.random() * 2.8).toFixed(2)}s`);
        mote.style.setProperty("--delay", `${(Math.random() * 2.4).toFixed(2)}s`);
        mote.style.setProperty("--scale", `${(0.55 + Math.random() * 1.15).toFixed(2)}`);
        fragment.appendChild(mote);
      }

      entryDust.appendChild(fragment);
    };

    const syncFocus = () => {
      const rose = entry.querySelector(".entry__rose");
      if (!rose) return;
      const rect = rose.getBoundingClientRect();
      const box = entry.getBoundingClientRect();
      if (!rect.height || !box.height) return;
      const center = rect.top + rect.height / 2 - box.top + entry.scrollTop;
      const y = (center / box.height) * 100;
      if (y > 0 && y < 100) {
        entry.style.setProperty("--focus-y", `${y.toFixed(2)}%`);
      }
    };

    const onIntroResize = () => {
      if (state !== "done") syncFocus();
    };

    syncFocus();
    window.addEventListener("resize", onIntroResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (state !== "done") syncFocus();
      });
    }

    const onIntroKeydown = (event) => {
      if (state === "done") return;

      if (event.key === "Escape") {
        event.preventDefault();
        skipIntro();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = [skipBtn, enterBtn].filter((el) => el && !el.disabled);
      if (!focusables.length) {
        event.preventDefault();
        entry.focus({ preventScroll: true });
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (active === entry || !entry.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const finishIntro = () => {
      if (state === "done") return;
      state = "done";
      clearTimers();

      doc.classList.remove("intro-pending");
      doc.classList.add("loop-entered");
      boot.classList.remove("boot--done");
      boot.style.display = "none";
      boot.setAttribute("hidden", "");

      entry.classList.remove(
        "entry--ready",
        "entry--igniting",
        "entry--blooming",
        "entry--leaving",
        "entry--leaving-instant"
      );
      entry.removeAttribute("aria-busy");
      setInert(entry, true);
      entry.setAttribute("aria-hidden", "true");

      if (entryDust) entryDust.replaceChildren();

      lockedEls.forEach((el) => {
        setInert(el, false);
        el.removeAttribute("aria-hidden");
      });

      document.removeEventListener("keydown", onIntroKeydown, true);
      window.removeEventListener("resize", onIntroResize);
      setStatus("");

      let target = null;
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        try {
          target = document.querySelector(hash);
        } catch (error) {
          target = null;
        }
      }
      if (target && (entry.contains(target) || boot.contains(target))) {
        target = null;
      }

      if (target) {
        target.scrollIntoView({ block: "start" });
      } else {
        window.scrollTo(0, 0);
      }

      const focusTarget = target || heroTitle;
      if (focusTarget) {
        if (
          !focusTarget.hasAttribute("tabindex") &&
          !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(focusTarget.tagName)
        ) {
          focusTarget.setAttribute("tabindex", "-1");
        }
        window.requestAnimationFrame(() => {
          focusTarget.focus({ preventScroll: true });
        });
      }
    };

    const beginLeaving = (instant) => {
      if (state === "done") return;

      if (state === "leaving") {
        if (!instant || entry.classList.contains("entry--leaving-instant")) return;
        clearTimers();
        entry.classList.add("entry--leaving-instant");
        later(finishIntro, INSTANT_MS);
        return;
      }

      if (state === "boot") {
        finishIntro();
        return;
      }

      state = "leaving";
      clearTimers();
      doc.classList.add("loop-entered");
      entry.classList.add("entry--leaving");
      if (instant) entry.classList.add("entry--leaving-instant");
      setStatus(instant ? "Intro skipped." : "");
      later(finishIntro, instant ? INSTANT_MS : LEAVE_MS);
    };

    const skipIntro = () => {
      if (state === "done") return;
      if (state === "boot") {
        finishIntro();
        return;
      }
      beginLeaving(true);
    };

    const beginEntry = () => {
      if (state !== "entry") return;
      state = "igniting";
      clearTimers();

      entry.classList.add("entry--igniting");
      entry.focus({ preventScroll: true });
      enterBtn.disabled = true;
      enterBtn.setAttribute("aria-disabled", "true");
      setStatus("Unlooping.");
      spawnDust();

      later(() => {
        state = "blooming";
        entry.classList.add("entry--blooming");
        setStatus("The Eternal Loop is opening.");
      }, IGNITE_MS);

      later(() => beginLeaving(false), IGNITE_MS + BLOOM_MS);
    };

    const revealEntry = () => {
      if (state !== "boot") return;
      state = "entry";
      syncFocus();

      boot.classList.add("boot--done");
      entry.classList.add("entry--ready");
      entry.removeAttribute("aria-busy");

      window.setTimeout(() => {
        boot.style.display = "none";
        boot.setAttribute("hidden", "");
      }, 680);

      window.setTimeout(() => {
        if (state === "entry") enterBtn.focus({ preventScroll: true });
      }, 700);
    };

    const resetToEntry = () => {
      clearTimers();
      if (typeof stopEnterMusicGlobal === "function") stopEnterMusicGlobal();
      if (typeof startAuraMusicGlobal === "function") startAuraMusicGlobal();
      state = "entry";
      doc.classList.add("intro-pending");
      doc.classList.remove("loop-entered");

      boot.classList.remove("boot--done");
      boot.style.display = "none";
      boot.setAttribute("hidden", "");

      entry.classList.remove(
        "entry--igniting",
        "entry--blooming",
        "entry--leaving",
        "entry--leaving-instant",
        "entry--ready"
      );
      entry.removeAttribute("aria-busy");
      entry.removeAttribute("aria-hidden");
      setInert(entry, false);

      if (entryDust) entryDust.replaceChildren();
      setStatus("");
      enterBtn.disabled = false;
      enterBtn.removeAttribute("aria-disabled");

      lockedEls.forEach((el) => {
        setInert(el, true);
        el.setAttribute("aria-hidden", "true");
      });

      window.scrollTo(0, 0);
      entry.scrollTop = 0;

      document.addEventListener("keydown", onIntroKeydown, true);
      window.addEventListener("resize", onIntroResize);

      void entry.offsetWidth;
      entry.classList.add("entry--ready");
      syncFocus();
      entry.focus({ preventScroll: true });

      window.setTimeout(() => {
        if (state === "entry") enterBtn.focus({ preventScroll: true });
      }, 700);
    };
    rearmEntry = resetToEntry;

    enterBtn.addEventListener("click", beginEntry);
    if (skipBtn) skipBtn.addEventListener("click", skipIntro);
    document.addEventListener("keydown", onIntroKeydown, true);

    const loadReady = new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", resolve, { once: true });
      }
    });

    if (restarting) {
      revealEntry();
    } else {
      Promise.race([
        Promise.all([loadReady, wait(MIN_BOOT)]),
        wait(MAX_BOOT),
      ]).then(revealEntry);
    }
  }

  const auraMusic = document.getElementById("aura-music");
  const enterMusic = document.getElementById("enter-music");
  const totemSfx = document.getElementById("totem-sfx");
  const projectsSfx = document.getElementById("projects-sfx");
  const AURA_LIMIT_MS = 30000;
  const ENTER_LIMIT_MS = 30000;
  const TOTEM_LIMIT_MS = 3600;
  const PROJECTS_LIMIT_MS = 6600;
  const AUDIO_PRIORITY = {
    aura: 50,
    enter: 60,
    projects: 80,
    totem: 100,
  };

  let activeAudio = null;
  let auraActive = false;
  let auraQueued = false;
  let auraGestureBound = false;
  const auraGestureEvents = ["pointerdown", "keydown", "touchstart"];

  if (auraMusic) {
    auraMusic.loop = false;
    auraMusic.volume = 0.06;
  }
  if (enterMusic) {
    enterMusic.loop = false;
    enterMusic.volume = 0.06;
  }
  if (totemSfx) {
    totemSfx.loop = false;
    totemSfx.volume = 0.38;
  }
  if (projectsSfx) {
    projectsSfx.loop = false;
    projectsSfx.volume = 0.32;
  }

  function removeAuraGesture() {
    if (!auraGestureBound) return;
    auraGestureBound = false;
    auraGestureEvents.forEach((evt) => {
      window.removeEventListener(evt, onAuraGesture, true);
    });
  }

  function bindAuraGesture() {
    if (auraGestureBound || !auraActive) return;
    auraGestureBound = true;
    auraGestureEvents.forEach((evt) => {
      window.addEventListener(evt, onAuraGesture, { capture: true, passive: true });
    });
  }

  function stopActiveAudio() {
    if (!activeAudio) return;
    const current = activeAudio;
    activeAudio = null;
    if (current.timer !== null) {
      window.clearTimeout(current.timer);
      current.timer = null;
    }
    if (!current.el.paused) current.el.pause();
    try {
      current.el.currentTime = 0;
    } catch (error) {}
  }

  function flushQueuedAura() {
    if (!auraQueued) return;
    auraQueued = false;
    if (auraActive) attemptAura();
  }

  function finishActiveAudio() {
    if (!activeAudio) return;
    const current = activeAudio;
    activeAudio = null;
    if (current.timer !== null) {
      window.clearTimeout(current.timer);
      current.timer = null;
    }
    if (!current.el.paused) current.el.pause();
    try {
      current.el.currentTime = 0;
    } catch (error) {}
    if (current.role === "aura") {
      auraActive = false;
      auraQueued = false;
      removeAuraGesture();
    }
    flushQueuedAura();
  }

  function requestAudio(el, role, options = {}) {
    if (!el) return false;
    const priority = AUDIO_PRIORITY[role] || 0;
    if (activeAudio) {
      if (activeAudio.el === el) {
        stopActiveAudio();
      } else if (activeAudio.priority > priority) {
        return false;
      } else {
        const interruptedRole = activeAudio.role;
        stopActiveAudio();
        if (interruptedRole === "aura" && auraActive && role !== "aura") {
          auraQueued = true;
        }
      }
    }

    const entry = { el, role, priority, timer: null };
    activeAudio = entry;
    try {
      el.pause();
      el.currentTime = 0;
    } catch (error) {}
    try {
      const playback = el.play();
      const onStarted = () => {
        if (activeAudio !== entry) {
          if (!activeAudio || activeAudio.el !== el) {
            try {
              el.pause();
              el.currentTime = 0;
            } catch (error) {}
          }
          return;
        }
        const limit = options.durationMs || 0;
        if (limit > 0) {
          entry.timer = window.setTimeout(() => {
            if (activeAudio === entry) finishActiveAudio();
          }, limit);
        }
        if (typeof options.onStart === "function") options.onStart();
      };
      if (playback && typeof playback.then === "function") {
        playback
          .then(onStarted)
          .catch(() => {
            if (activeAudio !== entry) return;
            activeAudio = null;
            if (entry.timer !== null) {
              window.clearTimeout(entry.timer);
              entry.timer = null;
            }
            try {
              el.pause();
              el.currentTime = 0;
            } catch (error) {}
            if (typeof options.onBlocked === "function") options.onBlocked();
          });
      } else {
        onStarted();
      }
    } catch (error) {
      if (activeAudio === entry) activeAudio = null;
      if (typeof options.onBlocked === "function") options.onBlocked();
      return false;
    }
    return true;
  }

  [auraMusic, enterMusic, totemSfx, projectsSfx].forEach((el) => {
    if (!el) return;
    el.addEventListener("ended", () => {
      if (activeAudio && activeAudio.el === el) finishActiveAudio();
    });
  });

  function attemptAura() {
    if (!auraMusic || !auraActive) return;
    if (
      activeAudio &&
      activeAudio.role !== "aura" &&
      activeAudio.priority > AUDIO_PRIORITY.aura
    ) {
      auraQueued = true;
      return;
    }
    const accepted = requestAudio(auraMusic, "aura", {
      durationMs: AURA_LIMIT_MS,
      onStart: () => {
        auraQueued = false;
        removeAuraGesture();
      },
      onBlocked: () => {
        if (auraActive) bindAuraGesture();
      },
    });
    if (!accepted) auraQueued = true;
  }

  function onAuraGesture(event) {
    if (!auraActive) {
      removeAuraGesture();
      return;
    }
    const target = event.target;
    if (
      target &&
      typeof target.closest === "function" &&
      target.closest("#enter-loop, [data-entry-skip]")
    ) {
      return;
    }
    removeAuraGesture();
    attemptAura();
  }

  function startAuraSession() {
    if (!auraMusic) return;
    auraActive = true;
    auraQueued = false;
    removeAuraGesture();
    if (activeAudio && activeAudio.el === auraMusic) stopActiveAudio();
    attemptAura();
  }

  function stopAuraMusic() {
    auraActive = false;
    auraQueued = false;
    removeAuraGesture();
    if (activeAudio && activeAudio.el === auraMusic) stopActiveAudio();
    if (auraMusic) {
      if (!auraMusic.paused) auraMusic.pause();
      try {
        auraMusic.currentTime = 0;
      } catch (error) {}
    }
  }

  function stopEnterMusic() {
    if (activeAudio && activeAudio.el === enterMusic) stopActiveAudio();
    if (enterMusic) {
      if (!enterMusic.paused) enterMusic.pause();
      try {
        enterMusic.currentTime = 0;
      } catch (error) {}
    }
  }

  function startEnterMusic() {
    stopAuraMusic();
    if (!enterMusic) return;
    requestAudio(enterMusic, "enter", { durationMs: ENTER_LIMIT_MS });
  }

  function handleSkipClick() {
    const enterWasPlaying = activeAudio && activeAudio.el === enterMusic;
    if (enterWasPlaying) {
      stopEnterMusic();
      stopAuraMusic();
      return;
    }
    stopAuraMusic();
    startEnterMusic();
  }

  if (enterBtn && enterMusic) enterBtn.addEventListener("click", () => {
    startEnterMusic();
    startAuraSession();
  });
  if (skipBtn) skipBtn.addEventListener("click", handleSkipClick);
  if (auraMusic && doc.classList.contains("intro-pending")) {
    if (doc.classList.contains("restarting")) {
      window.setTimeout(() => {
        if (
          doc.classList.contains("intro-pending") &&
          !doc.classList.contains("loop-entered") &&
          enterBtn &&
          !enterBtn.disabled
        ) {
          startAuraSession();
        }
      }, 3550);
    } else {
      startAuraSession();
    }
  }
  stopEnterMusicGlobal = stopEnterMusic;
  startAuraMusicGlobal = startAuraSession;

  const restartKey = "loopy-restart";
  const blink = document.getElementById("blink");
  let resetting = false;

  const playTotemSfx = () => {
    if (!totemSfx) return;
    requestAudio(totemSfx, "totem", { durationMs: TOTEM_LIMIT_MS });
  };

  const restartFromBeginning = () => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    history.replaceState(null, "", window.location.pathname);
    window.scrollTo(0, 0);
    window.location.reload();
  };

  if (restarting && blink) {
    window.__loopRestartHandled = true;
    blink.classList.add("is-black");
    window.setTimeout(() => {
      blink.classList.add("is-totem");
      playTotemSfx();
    }, 100);
    window.setTimeout(() => {
      blink.classList.add("is-red-bloom");
    }, 1180);
    window.setTimeout(() => {
      blink.classList.add("is-purple-shift");
    }, 2380);
    window.setTimeout(() => {
      try {
        sessionStorage.removeItem(restartKey);
      } catch (error) {}
      doc.classList.remove("restarting");
      blink.classList.add("is-open");
      if (doc.classList.contains("intro-pending")) {
        const activeEnter = document.getElementById("enter-loop");
        if (activeEnter) activeEnter.focus({ preventScroll: true });
      }
    }, 3300);
    window.setTimeout(() => {
      blink.classList.remove(
        "is-black",
        "is-red-bloom",
        "is-purple-shift",
        "is-totem",
        "is-slash",
        "is-multi",
        "is-tear"
      );
    }, 4200);
    window.setTimeout(() => {
      blink.classList.remove("is-open", "is-closing");
    }, 4600);
  } else {
    try {
      sessionStorage.removeItem(restartKey);
    } catch (error) {}
    if (doc.classList.contains("restarting")) {
      doc.classList.remove("restarting");
    }
  }

  document.querySelectorAll('a[href="#hero"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (resetting) return;
      event.preventDefault();
      resetting = true;
      if (typeof stopEnterMusicGlobal === "function") stopEnterMusicGlobal();

      if (prefersReducedMotion || !blink) {
        restartFromBeginning();
        return;
      }

      blink.classList.add("is-slash");
      window.setTimeout(() => {
        blink.classList.add("is-multi");
      }, 380);
      window.setTimeout(() => {
        blink.classList.add("is-black", "is-tear");
      }, 640);

      if (typeof rearmEntry !== "function") {
        window.setTimeout(() => {
          try {
            sessionStorage.setItem(restartKey, "1");
          } catch (error) {}
          restartFromBeginning();
        }, 1220);
        return;
      }

      window.setTimeout(() => {
        blink.classList.add("is-totem");
        playTotemSfx();
      }, 1180);
      window.setTimeout(() => {
        blink.classList.add("is-red-bloom");
      }, 2260);
      window.setTimeout(() => {
        blink.classList.add("is-purple-shift");
      }, 3460);
      window.setTimeout(() => {
        try {
          history.replaceState(null, "", window.location.pathname);
        } catch (error) {}
        rearmEntry();
        blink.classList.add("is-open");
      }, 4380);
      window.setTimeout(() => {
        blink.classList.remove(
          "is-black",
          "is-red-bloom",
          "is-purple-shift",
          "is-totem",
          "is-slash",
          "is-multi",
          "is-tear"
        );
      }, 5280);
      window.setTimeout(() => {
        blink.classList.remove("is-open", "is-closing");
        resetting = false;
      }, 5680);
    });
  });

  const projectsSection = document.getElementById("projects");
  if (projectsSection && projectsSfx) {
    let projectsTimer = null;
    let projectsPlayed = false;

    const clearProjectsTimer = () => {
      if (projectsTimer !== null) {
        window.clearTimeout(projectsTimer);
        projectsTimer = null;
      }
    };

    const playProjectsSfx = () => {
      if (projectsPlayed) return;
      const accepted = requestAudio(projectsSfx, "projects", {
        durationMs: PROJECTS_LIMIT_MS,
        onBlocked: () => {
          projectsPlayed = false;
        },
      });
      if (accepted) projectsPlayed = true;
    };

    const startProjectsTimer = () => {
      if (projectsPlayed || projectsTimer !== null) return;
      if (projectsSfx.readyState === 0) {
        projectsSfx.load();
      }
      projectsTimer = window.setTimeout(() => {
        projectsTimer = null;
        playProjectsSfx();
      }, 3000);
    };

    if ("IntersectionObserver" in window) {
      const projectsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startProjectsTimer();
            } else if (!projectsPlayed) {
              clearProjectsTimer();
            }
          });
        },
        { rootMargin: "-38% 0px -38% 0px", threshold: 0 }
      );
      projectsObserver.observe(projectsSection);
    }
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${Math.round(x)}%`);
      card.style.setProperty("--my", `${Math.round(y)}%`);
    });
  });
})();
