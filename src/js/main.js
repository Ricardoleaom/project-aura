(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const navSentinel = document.getElementById("nav-sentinel");
  const navToggle = document.querySelector(".nav__toggle");
  const navMobile = document.getElementById("nav-mobile");
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const revealElements = document.querySelectorAll(".reveal");
  const portfolioItems = document.querySelectorAll(".portfolio__item");
  const mobileFab = document.getElementById("mobile-fab");
  const heroSection = document.getElementById("inicio");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isTouchDevice = window.matchMedia("(hover: none)").matches;

  let buildSequenceTimeline = null;

  function setNavScrolled(isScrolled) {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", isScrolled);
  }

  function closeMobileMenu() {
    if (!navToggle || !navMobile) return;

    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
    navMobile.classList.remove("is-open");
    navMobile.hidden = true;
    document.body.style.overflow = "";
  }

  function openMobileMenu() {
    if (!navToggle || !navMobile) return;

    navToggle.classList.add("is-active");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Fechar menu");
    navMobile.hidden = false;
    requestAnimationFrame(() => navMobile.classList.add("is-open"));
    document.body.style.overflow = "hidden";
  }

  function setupNav() {
    if (navSentinel && nav) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setNavScrolled(!entry.isIntersecting);
        },
        { threshold: 0, rootMargin: "0px" }
      );

      observer.observe(navSentinel);
    }

    if (!navToggle || !navMobile) return;

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.classList.contains("is-active");
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileMenu();
    });
  }

  function setupReveal() {
    if (!revealElements.length) return;

    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  function getBuildSequenceScrollLength() {
    const isMobile = window.innerWidth < 768;
    const multiplier = isMobile ? 1.8 : 3;
    const minLength = isMobile ? 1400 : 2400;
    return Math.max(window.innerHeight * multiplier, minLength);
  }

  function setupPortfolioTouch() {
    if (!isTouchDevice || !portfolioItems.length) return;

    portfolioItems.forEach((item) => {
      item.addEventListener("click", (event) => {
        const alreadyActive = item.classList.contains("is-active");

        portfolioItems.forEach((other) => other.classList.remove("is-active"));

        if (!alreadyActive) {
          item.classList.add("is-active");
          event.preventDefault();
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest(".portfolio__item")) return;
      portfolioItems.forEach((item) => item.classList.remove("is-active"));
    });
  }

  function setupMobileFab() {
    if (!mobileFab || !heroSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        mobileFab.classList.toggle("is-visible", !entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "0px" }
    );

    observer.observe(heroSection);
  }

  function syncBuildSequenceVideo(progress, videoDuration, video) {
    if (!video || !Number.isFinite(videoDuration) || videoDuration <= 0) return;

    const clamped = gsap.utils.clamp(0, 1, progress);
    const targetTime = videoDuration * clamped;

    if (Math.abs(video.currentTime - targetTime) > 0.015) {
      video.currentTime = targetTime;
    }
  }

  function refreshBuildSequence() {
    if (typeof ScrollTrigger === "undefined") return;

    ScrollTrigger.refresh();

    const st = ScrollTrigger.getById("build-sequence");
    const video = document.querySelector(".build-sequence__video");

    if (!st || !video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    requestAnimationFrame(() => {
      syncBuildSequenceVideo(st.progress, video.duration, video);

      if (buildSequenceTimeline) {
        buildSequenceTimeline.progress(st.progress);
      }
    });
  }

  function setupBuildSequence() {
    const section = document.querySelector(".build-sequence");
    const pin = section?.querySelector(".build-sequence__pin");
    const video = section?.querySelector(".build-sequence__video");
    const blocks = section
      ? Array.from(section.querySelectorAll(".build-sequence__block"))
      : [];

    if (!section || !pin || !video || blocks.length !== 3) return;
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    let videoDuration = 0;
    let isVideoReady = false;

    const setVideoTime = (time) => {
      if (!isVideoReady || !Number.isFinite(videoDuration)) return;
      video.currentTime = gsap.utils.clamp(0, videoDuration, time);
    };

    const destroySequence = () => {
      buildSequenceTimeline?.scrollTrigger?.kill();
      buildSequenceTimeline?.kill();
      buildSequenceTimeline = null;
      ScrollTrigger.getById("build-sequence")?.kill();
    };

    const showStaticFallback = () => {
      gsap.set(blocks, { autoAlpha: 0, x: 0, y: 0 });
      gsap.set(blocks[0], { autoAlpha: 1, visibility: "visible" });
    };

    const initSequence = () => {
      destroySequence();

      if (prefersReducedMotion) {
        setVideoTime(videoDuration * 0.5);
        showStaticFallback();
        return;
      }

      gsap.set(blocks, { autoAlpha: 0, visibility: "hidden", x: 0, y: 24 });
      gsap.set(blocks[0], { x: -48 });
      gsap.set(blocks[1], { x: 48 });
      gsap.set(blocks[2], { x: -48 });
      setVideoTime(0);
      document.documentElement.classList.add("scroll-trigger-active");

      buildSequenceTimeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          id: "build-sequence",
          trigger: section,
          start: "center center",
          end: () => `+=${getBuildSequenceScrollLength()}`,
          pin,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            syncBuildSequenceVideo(self.progress, videoDuration, video);
          },
          onEnter: (self) => {
            syncBuildSequenceVideo(self.progress, videoDuration, video);
          },
          onEnterBack: (self) => {
            syncBuildSequenceVideo(self.progress, videoDuration, video);
          },
          onLeave: () => {
            setVideoTime(videoDuration);
          },
          onLeaveBack: () => {
            setVideoTime(0);
          },
        },
      });

      buildSequenceTimeline
        .fromTo(
          blocks[0],
          { autoAlpha: 0, x: -48, y: 32 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.1, ease: "power2.out" },
          0
        )
        .to(
          blocks[0],
          { autoAlpha: 0, x: -24, y: -12, duration: 0.08, ease: "power2.in" },
          0.22
        )
        .fromTo(
          blocks[1],
          { autoAlpha: 0, x: 48, y: 32 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.1, ease: "power2.out" },
          0.42
        )
        .to(
          blocks[1],
          { autoAlpha: 0, x: 24, y: -12, duration: 0.08, ease: "power2.in" },
          0.64
        )
        .fromTo(
          blocks[2],
          { autoAlpha: 0, x: -48, y: 32 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.1, ease: "power2.out" },
          0.78
        )
        .to(
          blocks[2],
          { autoAlpha: 0, x: -24, y: -12, duration: 0.08, ease: "power2.in" },
          0.96
        )
        .to({}, { duration: 0.04 }, 1);

      refreshBuildSequence();
    };

    const primeVideo = () => {
      // iOS Safari never decodes/paints a frame for a video that is only
      // seeked via currentTime — it has to actually play at least once first.
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        return playPromise.then(() => video.pause()).catch(() => {});
      }
      video.pause();
      return Promise.resolve();
    };

    const onVideoReady = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return;

      videoDuration = video.duration;
      isVideoReady = true;
      primeVideo().then(initSequence);
    };

    if (video.readyState >= 1 && video.duration) {
      onVideoReady();
    } else {
      video.addEventListener("loadedmetadata", onVideoReady, { once: true });
      video.addEventListener(
        "loadeddata",
        () => {
          if (!isVideoReady) onVideoReady();
        },
        { once: true }
      );
      video.addEventListener("error", showStaticFallback, { once: true });
    }
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}-error`);
    const wrapper = field ? field.closest(".form-field") : null;

    if (!field || !error || !wrapper) return;

    wrapper.classList.toggle("is-error", Boolean(message));
    error.textContent = message;
  }

  function validateForm() {
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");
    let isValid = true;

    setFieldError("nome", "");
    setFieldError("email", "");
    setFieldError("mensagem", "");

    if (!nome.value.trim()) {
      setFieldError("nome", "Informe seu nome completo.");
      isValid = false;
    }

    if (!email.value.trim()) {
      setFieldError("email", "Informe seu e-mail.");
      isValid = false;
    } else if (!validateEmail(email.value.trim())) {
      setFieldError("email", "Informe um e-mail válido.");
      isValid = false;
    }

    if (!mensagem.value.trim()) {
      setFieldError("mensagem", "Escreva uma mensagem sobre seu projeto.");
      isValid = false;
    } else if (mensagem.value.trim().length < 12) {
      setFieldError("mensagem", "A mensagem precisa ter pelo menos 12 caracteres.");
      isValid = false;
    }

    return isValid;
  }

  function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!validateForm()) return;

      contactForm.reset();
      if (formSuccess) {
        formSuccess.classList.add("is-visible");
        window.setTimeout(() => {
          formSuccess.classList.remove("is-visible");
        }, 5000);
      }
    });

    ["nome", "email", "mensagem"].forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      if (!field) return;

      field.addEventListener("input", () => {
        if (field.closest(".form-field")?.classList.contains("is-error")) {
          setFieldError(fieldId, "");
        }
      });
    });
  }

  function initVideos() {
    const videos = document.querySelectorAll("video[autoplay]");

    videos.forEach((video) => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          video.removeAttribute("autoplay");
        });
      }
    });
  }

  function initScrollSync() {
    window.addEventListener("load", refreshBuildSequence);
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) refreshBuildSequence();
    });
    window.addEventListener("resize", () => {
      window.requestAnimationFrame(refreshBuildSequence);
    });
  }

  setupNav();
  setupReveal();
  setupBuildSequence();
  setupPortfolioTouch();
  setupMobileFab();
  initContactForm();
  initVideos();
  initScrollSync();
})();
