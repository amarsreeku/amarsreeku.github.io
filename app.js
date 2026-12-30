/* ==========================================================================
   Amar Krishna E.V — Portfolio Interactive Choreography & Motion Engine
   - 3D WebP Image Sequence (190 frames) with scroll + cursor + tilt scrubbing
   - Scroll-driven 12-column Squares Wipe Transitions
   - Selected work horizontal scroll title
   - 3 sticky statement reveals
   - 4-project × 5-frame interactive showcase with crossfading details
   - Magnetic cursor physics (Magnet2 replica)
   - Parallax scroll offsets (Parallax_1 replica)
   - Header light/dark adaptive theme & fullscreen pixel menu
   - Click-to-copy email toast & working contact form validation
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ------------------------------------------------------------------------
     Project Data (authentic work & deliverables from Amar Krishna E.V.'s CV)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      key: "bb-career-point",
      name: "BB Career Point",
      num: "01",
      headline: "Poster design & Meta Ads campaigns",
      desc: "Designed posters and ran Meta Ads campaigns focused on audience targeting, campaign execution, and lead generation.",
      ctaText: "View project",
      ctaHref: "work/bb-career-point.html",
      disabled: false,
      scope: [
        { label: "Creative", val: "Poster Design" },
        { label: "Paid Ads", val: "Meta Ads" },
        { label: "Goal", val: "Lead Generation" },
      ],
      thumbs: [
        { label: "01", cls: "thumb-mini--accent", img: "assets/posters/bbcp_dubai.jpg" },
        { label: "02", cls: "thumb-mini--dark", img: "assets/posters/bbcp_qatar.jpg" },
        { label: "03", cls: "thumb-mini--sand", img: "assets/posters/bbcp_oman.jpg" },
      ],
    },
    {
      key: "bb-academy",
      name: "BB Academy",
      num: "02",
      headline: "Poster design & social media marketing",
      desc: "Designed posters and handled social media marketing to support consistent brand presence and campaign communication.",
      ctaText: "View project",
      ctaHref: "work/bb-academy.html",
      disabled: false,
      scope: [
        { label: "Creative", val: "Poster Design" },
        { label: "Channel", val: "Social Media" },
        { label: "Planning", val: "Content Strategy" },
      ],
      thumbs: [
        { label: "01", cls: "thumb-mini--dark", img: "assets/posters/bb_academy_mela.jpg" },
        { label: "02", cls: "" },
        { label: "03", cls: "thumb-mini--slate" },
      ],
    },
    {
      key: "organic-waves",
      name: "Organic Waves",
      num: "03",
      headline: "Meta Ads campaign management",
      desc: "Managed Meta Ads campaigns with audience targeting and ongoing optimization to support online visibility and client growth.",
      ctaText: "View project",
      ctaHref: "work/organic-waves.html",
      disabled: false,
      scope: [
        { label: "Platform", val: "Meta Ads" },
        { label: "Focus", val: "Audience Targeting" },
        { label: "Execution", val: "Optimization" },
      ],
      thumbs: [
        { label: "01", cls: "thumb-mini--sand", img: "assets/posters/organic_waves_meta_ads.jpg" },
        { label: "02", cls: "thumb-mini--slate" },
        { label: "03", cls: "thumb-mini--accent" },
      ],
    },
    {
      key: "nfly",
      name: "Nfly",
      num: "04",
      headline: "Google Ads & social media marketing",
      desc: "Handled Google Ads and social media marketing to drive search visibility, consistent content presence, and audience reach.",
      ctaText: "View project",
      ctaHref: "work/nfly.html",
      disabled: false,
      scope: [
        { label: "Paid Search", val: "Google Ads" },
        { label: "Channel", val: "Social Media" },
        { label: "Outcome", val: "Online Visibility" },
      ],
      thumbs: [
        { label: "01", cls: "", img: "assets/posters/nfly_instagram.jpg" },
        { label: "02", cls: "thumb-mini--dark" },
        { label: "03", cls: "thumb-mini--sand" },
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     Global Mouse Tracker (used by cursor dot, 3D sequence scrub, magnets)
     ------------------------------------------------------------------------ */
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, normX: 0.5 };
  window.__mouseTracker = mouse;

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.normX = Math.max(0, Math.min(1, e.clientX / Math.max(1, window.innerWidth)));
  }, { passive: true });

  /* ------------------------------------------------------------------------
     1. Custom Pixel Cursor
     ------------------------------------------------------------------------ */
  const cursorDot = document.querySelector(".cursor-dot");
  if (cursorDot && !isTouch) {
    let cx = mouse.x, cy = mouse.y;
    document.addEventListener("mouseenter", () => cursorDot.classList.add("is-visible"));
    document.addEventListener("mouseleave", () => cursorDot.classList.remove("is-visible"));
    const hoverTargets = "a, button, input, textarea, .project-thumb, .footer-wordmark-wrap";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverTargets)) cursorDot.classList.add("is-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hoverTargets)) cursorDot.classList.remove("is-hover");
    });
    const tickCursor = () => {
      cx += (mouse.x - cx) * 0.22;
      cy += (mouse.y - cy) * 0.22;
      cursorDot.style.left = `${cx}px`;
      cursorDot.style.top = `${cy}px`;
      cursorDot.classList.add("is-visible");
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);
  }

  /* ------------------------------------------------------------------------
     2. Magnetic Cursor Physics (exact Magnet2 spring + friction replica)
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReducedMotion) {
    document.querySelectorAll(".magnet").forEach((el) => {
      const strength = parseFloat(el.dataset.strength) || 0.28;
      const speed = 0.08;
      const spring = 0.1;
      const friction = 0.78;
      let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, hovering = false;

      el.addEventListener("mouseenter", () => { hovering = true; });
      el.addEventListener("mouseleave", () => {
        hovering = false;
        tx = 0; ty = 0; vx = 0; vy = 0;
      });

      const step = () => {
        if (hovering) {
          const r = el.getBoundingClientRect();
          tx = (mouse.x - (r.left + r.width / 2)) * strength;
          ty = (mouse.y - (r.top + r.height / 2)) * strength;
          x += (tx - x) * speed * 2.2;
          y += (ty - y) * speed * 2.2;
        } else {
          vx = (vx + (tx - x) * spring) * friction;
          vy = (vy + (ty - y) * spring) * friction;
          x += vx;
          y += vy;
        }
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------------------
     3. Header Menu Overlay & Adaptive Theme
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const menuOverlay = document.getElementById("menuOverlay");
  const siteHeader = document.getElementById("siteHeader");

  if (menuToggle && menuOverlay) {
    const closeMenu = () => {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuOverlay.setAttribute("aria-hidden", "true");
    };
    menuToggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuOverlay.setAttribute("aria-hidden", String(!open));
    });
    menuOverlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  }

  // Adaptive header ink color depending on section behind it
  const themedSections = Array.from(document.querySelectorAll("[data-header-theme]"));
  const updateHeaderTheme = () => {
    if (!siteHeader || themedSections.length === 0) return;
    let activeTheme = "dark";
    const probeY = 42;
    for (const sec of themedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom >= probeY) {
        activeTheme = sec.dataset.headerTheme;
        break;
      }
    }
    siteHeader.classList.toggle("is-light", activeTheme === "light");
  };

  /* ------------------------------------------------------------------------
     4. Scroll Hint & Generic Reveal Observer
     ------------------------------------------------------------------------ */
  const scrollHint = document.getElementById("scrollHint");
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.14 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ------------------------------------------------------------------------
     5. Hero 3D Character — Single Crisp Image with Smooth 3D Rotation
        No image swapping/crossfading; pure GPU rotateY / rotateX / float
     ------------------------------------------------------------------------ */
  const seqCanvas = document.getElementById("seqCanvas");
  const seqWrap = document.getElementById("seqCanvasWrap");
  const seqStatus = document.getElementById("seqStatus");
  const detailsTarget = document.getElementById("details");
  const startSection = document.getElementById("start");

  if (seqCanvas && seqWrap && startSection) {
    const ctx = seqCanvas.getContext("2d");
    const CHARACTER_SRC = "assets/character/angle_01_front.png";
    let characterImg = null;
    let gyroNormX = null;
    let targetNormX = 0.5;
    let targetNormY = 0.5;
    let smoothNormX = 0.5;
    let smoothNormY = 0.5;
    let smoothScroll = 0;

    // Crisp portrait canvas matching 2:3 render
    seqCanvas.width = 860;
    seqCanvas.height = 1290;

    const drawCharacter = () => {
      if (!characterImg) return;
      const cw = seqCanvas.width;
      const ch = seqCanvas.height;
      const iw = characterImg.naturalWidth || cw;
      const ih = characterImg.naturalHeight || ch;
      const scale = Math.min(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(characterImg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    if (seqStatus) {
      seqStatus.textContent = "Loading 3D character…";
      seqStatus.classList.add("is-loading");
    }

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      characterImg = img;
      drawCharacter();
      if (seqStatus) seqStatus.classList.remove("is-loading");
    };
    img.onerror = () => {
      if (seqStatus) seqStatus.classList.remove("is-loading");
    };
    img.src = CHARACTER_SRC;

    window.addEventListener("mousemove", (e) => {
      targetNormX = Math.max(0, Math.min(1, e.clientX / Math.max(1, window.innerWidth)));
      targetNormY = Math.max(0, Math.min(1, e.clientY / Math.max(1, window.innerHeight)));
    }, { passive: true });

    // Mobile gyroscope tilt rotation
    if (isTouch && window.DeviceOrientationEvent) {
      window.addEventListener("deviceorientation", (e) => {
        if (e.gamma !== null) {
          gyroNormX = (Math.max(-30, Math.min(30, e.gamma)) + 30) / 60;
        }
      }, { passive: true });
    }

    const startTime = performance.now();
    const updateRotation = (now) => {
      const rect = startSection.getBoundingClientRect();
      const totalScroll = Math.max(1, startSection.offsetHeight - window.innerHeight * 0.55);
      const rawScroll = Math.max(0, Math.min(1, -rect.top / totalScroll));

      const desiredX = gyroNormX !== null ? gyroNormX : targetNormX;
      smoothNormX += (desiredX - smoothNormX) * 0.08;
      smoothNormY += (targetNormY - smoothNormY) * 0.08;
      smoothScroll += (rawScroll - smoothScroll) * 0.09;

      if (!prefersReducedMotion && detailsTarget) {
        const elapsed = (now - startTime) * 0.001;
        const floatY = Math.sin(elapsed * 1.35) * 6;
        // Pure smooth 3D rotation from mouse + gentle scroll turn
        const rotateY = (smoothNormX - 0.5) * 38 + (smoothScroll - 0.25) * 26;
        const rotateX = (0.5 - smoothNormY) * 14;
        const s = 1 - smoothScroll * 0.05;
        const opacity = rect.bottom < window.innerHeight * 0.35
          ? Math.max(0, rect.bottom / (window.innerHeight * 0.35))
          : 1;

        // Shift shadow opposite to tilt for realistic 3D depth
        const shX = (-rotateY * 0.9).toFixed(1);
        const shY = (26 + rotateX * 0.6).toFixed(1);

        seqCanvas.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg)`;
        seqCanvas.style.filter = `drop-shadow(${shX}px ${shY}px 38px rgba(12, 13, 13, 0.20))`;
        seqWrap.style.transform = `scale(${s.toFixed(4)})`;
        seqWrap.style.opacity = opacity.toFixed(3);
      }
      requestAnimationFrame(updateRotation);
    };
    requestAnimationFrame(updateRotation);
  }

  /* ------------------------------------------------------------------------
     6. 12-Column Squares Wipe Transitions (SquaresBlack / SquaresGrey)
     ------------------------------------------------------------------------ */
  const wipeEls = Array.from(document.querySelectorAll(".squares-wipe")).map((el) => {
    const cols = 12;
    const rows = window.innerWidth < 800 ? 4 : 5;
    const total = cols * rows;
    const sqColor = el.dataset.sqColor || "#1a1e1e";
    const dir = el.dataset.direction || "bottom";
    const cells = [];

    for (let i = 0; i < total; i++) {
      const cell = document.createElement("div");
      cell.className = "sq-cell";
      cell.style.setProperty("--sq-color", sqColor);
      // Slight subtle slate variation on a few pixels for rich texture
      if (sqColor === "#1a1e1e" && Math.random() < 0.22) {
        cell.style.backgroundColor = "#5f6b6b";
      }
      const row = Math.floor(i / cols);
      const rowWeight = dir === "bottom" ? (row / Math.max(1, rows - 1)) : (1 - row / Math.max(1, rows - 1));
      const threshold = Math.max(0.02, Math.min(0.95, 1 - rowWeight * 0.72 + (Math.random() - 0.5) * 0.35));
      el.appendChild(cell);
      cells.push({ cell, threshold });
    }
    return { el, cells };
  });

  const updateWipes = () => {
    const vh = window.innerHeight;
    for (const w of wipeEls) {
      const r = w.el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (vh * 0.95 - r.top) / (vh * 0.85)));
      for (const c of w.cells) {
        c.cell.classList.toggle("is-on", progress >= c.threshold);
      }
    }
  };

  /* ------------------------------------------------------------------------
     7. Horizontal Scroll "Selected work" Title
     ------------------------------------------------------------------------ */
  const horTrack = document.getElementById("horScrollTrack");
  const horInner = document.getElementById("horScrollInner");
  const updateHorScroll = () => {
    if (!horTrack || !horInner) return;
    const r = horTrack.getBoundingClientRect();
    const scrollable = Math.max(1, horTrack.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, -r.top / scrollable));
    const maxShift = Math.max(0, horInner.scrollWidth - window.innerWidth + 80);
    horInner.style.transform = `translate3d(${(-p * maxShift).toFixed(1)}px, 0, 0)`;
  };

  /* ------------------------------------------------------------------------
     8. Sticky Statement Active Highlight
     ------------------------------------------------------------------------ */
  const statementBands = Array.from(document.querySelectorAll("[data-statement]"));
  const updateStatements = () => {
    const vh = window.innerHeight;
    for (const band of statementBands) {
      const r = band.getBoundingClientRect();
      const inView = r.top < vh * 0.75 && r.bottom > vh * 0.15;
      band.classList.toggle("is-active", inView);
    }
  };

  /* ------------------------------------------------------------------------
     9. Parallax Offsets (Parallax_1 replica)
     ------------------------------------------------------------------------ */
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
  const updateParallax = () => {
    if (window.innerWidth < 800 || prefersReducedMotion) return;
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const amp = parseFloat(el.dataset.parallax) || 24;
      const r = el.getBoundingClientRect();
      const center = (r.top + r.height / 2) / vh;
      const p = Math.max(-1, Math.min(1, center - 0.5));
      el.style.transform = `translate3d(0, ${(p * amp * 1.4).toFixed(1)}px, 0)`;
    }
  };

  /* ------------------------------------------------------------------------
     10. Interactive 4-Project × 5-Frame Sticky Showcase
     ------------------------------------------------------------------------ */
  const projTabs = Array.from(document.querySelectorAll(".project-tab"));
  const projEyebrow = document.getElementById("projEyebrow");
  const projHeadline = document.getElementById("projHeadline");
  const projDesc = document.getElementById("projDesc");
  const projCta = document.getElementById("projCta");
  const projCtaText = document.getElementById("projCtaText");
  const projImpactBlock = document.getElementById("projImpactBlock");
  const projMetrics = document.getElementById("projMetrics");
  const projThumbs = document.getElementById("projThumbs");
  const frameEls = Array.from(document.querySelectorAll(".project-frame"));

  let currentProj = 0;
  let currentFrame = 0;

  const renderThumbs = (projIdx, activeFrameIdx) => {
    if (!projThumbs) return;
    const proj = PROJECTS[projIdx];
    projThumbs.innerHTML = proj.thumbs
      .map(
        (t, fi) => `
        <button type="button" class="project-thumb ${fi === activeFrameIdx ? "is-active" : ""}" data-p="${projIdx}" data-f="${fi}" aria-label="View ${proj.name} frame ${fi + 1}">
          ${t.img ? `<img src="${t.img}" alt="${proj.name} poster ${fi + 1}" loading="lazy" />` : `<span class="thumb-mini ${t.cls}">${t.label}</span>`}
        </button>`
      )
      .join("");
    projThumbs.querySelectorAll(".project-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fi = parseInt(btn.dataset.f, 10);
        const target = document.getElementById(`p${projIdx + 1}${fi + 1}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  };

  const setActiveProject = (projIdx, frameIdx, force = false) => {
    if (!projHeadline || (!force && projIdx === currentProj && frameIdx === currentFrame)) return;
    const projChanged = force || projIdx !== currentProj;
    currentProj = projIdx;
    currentFrame = frameIdx;

    const proj = PROJECTS[projIdx];
    if (projEyebrow) projEyebrow.textContent = `${proj.num} — ${proj.name} / Frame 0${frameIdx + 1}`;

    projTabs.forEach((tab, idx) => {
      tab.classList.toggle("is-active", idx === projIdx);
      tab.querySelectorAll(".project-tab__frame-dot").forEach((dot) => {
        const dp = parseInt(dot.dataset.p, 10);
        const df = parseInt(dot.dataset.f, 10);
        dot.classList.toggle("is-current", dp === projIdx && df === frameIdx);
      });
    });

    if (projChanged) {
      projHeadline.classList.add("is-swapping");
      projDesc.classList.add("is-swapping");
      if (projImpactBlock) projImpactBlock.classList.add("is-swapping");

      setTimeout(() => {
        projHeadline.textContent = proj.headline;
        projDesc.textContent = proj.desc;

        if (projCta && projCtaText) {
          projCtaText.textContent = proj.ctaText;
          if (proj.disabled) {
            projCta.classList.add("is-disabled");
            projCta.removeAttribute("href");
            projCta.querySelector(".bracket-btn__arrow").style.display = "none";
          } else {
            projCta.classList.remove("is-disabled");
            projCta.setAttribute("href", proj.ctaHref);
            projCta.querySelector(".bracket-btn__arrow").style.display = "inline-block";
          }
        }

        if (projImpactBlock && projMetrics) {
          if (proj.scope && proj.scope.length) {
            projImpactBlock.style.display = "block";
            projMetrics.innerHTML = proj.scope
              .map(
                (s) => `<div><div class="scope-item__label">${s.label}</div><div class="scope-item__val">${s.val}</div></div>`
              )
              .join("");
          } else {
            projImpactBlock.style.display = "none";
          }
        }

        renderThumbs(projIdx, frameIdx);
        projHeadline.classList.remove("is-swapping");
        projDesc.classList.remove("is-swapping");
        if (projImpactBlock) projImpactBlock.classList.remove("is-swapping");
      }, 150);
    } else if (projThumbs) {
      projThumbs.querySelectorAll(".project-thumb").forEach((b, idx) => {
        b.classList.toggle("is-active", idx === frameIdx);
      });
    }
  };

  if (projTabs.length && frameEls.length) {
    renderThumbs(0, 0);
    projTabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        const dot = e.target.closest(".project-tab__frame-dot");
        const pIdx = parseInt(tab.dataset.projectIdx, 10);
        const fIdx = dot ? parseInt(dot.dataset.f, 10) : 0;
        const target = document.getElementById(`p${pIdx + 1}${fIdx + 1}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    const updateActiveFrame = () => {
      const center = window.innerHeight * 0.48;
      let best = null;
      let bestDist = Infinity;
      for (const f of frameEls) {
        const r = f.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = f;
        }
      }
      if (best && bestDist < window.innerHeight * 0.9) {
        setActiveProject(parseInt(best.dataset.project, 10), parseInt(best.dataset.frame, 10));
      }
    };
    window.addEventListener("scroll", updateActiveFrame, { passive: true });
    updateActiveFrame();
  }

  /* ------------------------------------------------------------------------
     11. Unified Scroll Loop
     ------------------------------------------------------------------------ */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateHeaderTheme();
      updateWipes();
      updateHorScroll();
      updateStatements();
      updateParallax();
      if (scrollHint) scrollHint.classList.toggle("is-hidden", window.scrollY > 140);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     12. Click-to-Copy Email Toast
     ------------------------------------------------------------------------ */
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  document.querySelectorAll(".js-copy-email").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const email = el.dataset.email || "amarkrishna@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          () => showToast(`Copied ${email}`),
          () => showToast(`Email: ${email}`)
        );
      } else {
        showToast(`Email: ${email}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     13. Contact Form Validation & Sent State
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        formFeedback.className = "form-feedback";
        formFeedback.textContent = "Please fill in all three fields.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.className = "form-feedback";
        formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      formFeedback.className = "form-feedback is-success";
      formFeedback.textContent = `Thanks, ${name}! Your message has been queued.`;
      showToast("Message sent — thank you!");
      contactForm.reset();
    });
  }
  /* ------------------------------------------------------------------------
     14. Auto-Sliding Poster Carousel (.poster-slider)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".poster-slider").forEach((slider) => {
    const track = slider.querySelector(".poster-slider__track");
    const slides = Array.from(slider.querySelectorAll(".poster-slide"));
    const badge = slider.querySelector(".poster-slider__badge");
    const prevBtn = slider.querySelector(".poster-slider__nav--prev");
    const nextBtn = slider.querySelector(".poster-slider__nav--next");
    const dotsWrap = slider.querySelector(".poster-slider__dots");
    if (!track || slides.length <= 1) return;

    const intervalMs = parseInt(slider.dataset.interval, 10) || 2800;
    let index = 0;
    let timer = null;
    let paused = false;

    const dots = slides.map((_, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `poster-slider__dot ${i === 0 ? "is-active" : ""}`;
      btn.setAttribute("aria-label", `Go to poster ${i + 1}`);
      btn.addEventListener("click", () => {
        goTo(i);
        restart();
      });
      if (dotsWrap) dotsWrap.appendChild(btn);
      return btn;
    });

    const updateUI = () => {
      track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
      if (badge) {
        const num = String(index + 1).padStart(2, "0");
        const tot = String(slides.length).padStart(2, "0");
        const lbl = slides[index].dataset.label || "";
        badge.innerHTML = `<span>${num} / ${tot}</span><span>${lbl}</span>`;
      }
    };

    const goTo = (nextIdx) => {
      index = (nextIdx + slides.length) % slides.length;
      updateUI();
    };

    const start = () => {
      if (prefersReducedMotion || timer) return;
      timer = setInterval(() => {
        if (!paused) goTo(index + 1);
      }, intervalMs);
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const restart = () => {
      stop();
      start();
    };

    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.preventDefault(); goTo(index - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.preventDefault(); goTo(index + 1); restart(); });

    slider.addEventListener("mouseenter", () => { paused = true; });
    slider.addEventListener("mouseleave", () => { paused = false; });

    // Touch swipe support
    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
      paused = true;
    }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? index + 1 : index - 1);
        restart();
      }
      paused = false;
    }, { passive: true });

    updateUI();
    start();
  });
})();
