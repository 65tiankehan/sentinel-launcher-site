/* SENTINEL Launcher official site — tiny, dependency-free progressive enhancement. */
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ---------------------------------------------------------------------
     Header + mobile navigation
     --------------------------------------------------------------------- */
  const header = $(".site-header");
  const navToggle = $(".nav-toggle");
  const mobileMenu = $("#mobileMenu");

  const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  function setMenu(open, returnFocus = false) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
    header.classList.toggle("menu-open", open);
    if (returnFocus) navToggle.focus();
  }

  navToggle?.setAttribute("aria-controls", "mobileMenu");
  navToggle?.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });
  $$("#mobileMenu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle?.getAttribute("aria-expanded") === "true") {
      setMenu(false, true);
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (navToggle?.getAttribute("aria-expanded") !== "true") return;
    if (!mobileMenu?.contains(event.target) && !navToggle.contains(event.target)) setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMenu(false);
  });

  /* ---------------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------------- */
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
  reduceMotion.addEventListener?.("change", (event) => {
    if (event.matches) revealItems.forEach((item) => item.classList.add("is-visible"));
  });

  /* ---------------------------------------------------------------------
     Theme workbench
     --------------------------------------------------------------------- */
  const THEMES = {
    ember: {
      name: "Ember",
      tag: "DEFAULT",
      accent: "249, 115, 22",
      mood: "暖黑墨色 · 橙光",
      copy: "默认主题。炭黑与暖灰打底，余烬橙只点亮真正重要的动作，像守夜时仍亮着的一盏灯。",
      palette: ["#0c0b0a", "#1c1712", "#6b4a2e", "#f97316", "#fff1df"]
    },
    obsidian: {
      name: "Obsidian",
      tag: "MONOCHROME",
      accent: "212, 212, 212",
      mood: "纯中性黑 · 银白",
      copy: "把颜色全部收走，只留下纯黑、灰阶与银白。信息从明暗里浮现，安静、克制，适合长时间盯屏。",
      palette: ["#0c0c0c", "#191919", "#5a5a5a", "#d4d4d4", "#f5f5f5"]
    },
    paper: {
      name: "Paper",
      tag: "DAYLIGHT",
      accent: "246, 220, 183",
      mood: "暖纸白 · 墨黑",
      copy: "像翻开一本暖白的纸质手册。墨色文字落在柔和的纸面上，白天或明亮环境下依旧从容清晰。",
      palette: ["#f7f6f3", "#e7dfd3", "#a69b8d", "#524a42", "#141413"]
    },
    vice: {
      name: "Vice",
      tag: "NEON",
      accent: "255, 77, 141",
      mood: "午夜紫 · 霓虹粉",
      copy: "午夜的深紫，被霓虹粉点亮。一点青蓝藏在暗处，像霓虹照进安静的机房，锋利但不喧闹。",
      palette: ["#0b0714", "#1c1233", "#54308a", "#ff4d8d", "#5de4e8"]
    },
    ocean: {
      name: "Ocean",
      tag: "DEEP",
      accent: "24, 224, 208",
      mood: "深海蓝 · 青绿",
      copy: "从深海的蓝里打捞一束青绿。冷色不是疏离，而是把杂讯沉到水面以下，让每次操作都清醒。",
      palette: ["#06111a", "#0a2331", "#16546a", "#18e0d0", "#d9fbf6"]
    },
    leonida: {
      name: "Leonida",
      tag: "SUNSET",
      accent: "255, 148, 66",
      mood: "迈阿密暮色 · 橙霞",
      copy: "把迈阿密的暮色装进窗口：钨紫在天边褪去，橙霞落在按钮上。热烈、复古，带着一点不守规矩。",
      palette: ["#120a0d", "#2a1820", "#7a3c52", "#ff9442", "#ffd29a"]
    },
    zinc: {
      name: "Zinc",
      tag: "INDUSTRIAL",
      accent: "212, 212, 216",
      mood: "冷调金属 · 银灰",
      copy: "冷峻的锌灰，像一件称手的金属工具。没有多余装饰，低饱和的银灰把层级与焦点交代得干净利落。",
      palette: ["#18181b", "#27272a", "#52525b", "#a1a1aa", "#f4f4f6"]
    },
    chalk: {
      name: "Chalk",
      tag: "LIGHT",
      accent: "214, 214, 204",
      mood: "粉笔灰白 · 墨黑",
      copy: "像在黑板上用粉笔写下的战术板。灰白底色略带暖意，墨色线条清楚直接，一眼就能读懂。",
      palette: ["#e6e6e4", "#cfcfca", "#94948e", "#484843", "#1a1a1a"]
    },
    ink: {
      name: "Ink",
      tag: "PURE",
      accent: "235, 235, 235",
      mood: "纯墨黑 · 纸白",
      copy: "最纯粹的黑，配上最克制的白。没有颜色偏向，只有钢笔落纸般的对比，给深夜一个绝对安静的界面。",
      palette: ["#000000", "#111111", "#3a3a3a", "#b8b8b8", "#ffffff"]
    }
  };

  const THEME_ORDER = Object.keys(THEMES);
  const themesSection = $("#themes");
  const themeWorkbench = $("#themeWorkbench");
  const themeShot = $("#themeShot");
  const themeImage = $("#themeImage");
  const themeButtons = $$(".theme-btn", themeWorkbench || document);
  const themePanel = $("#themePanel");
  const themeTag = $(".theme-tag", themePanel || document);
  const themeFields = {
    count: $("#themeCount"),
    name: $("#themeName"),
    mood: $("#themeMood"),
    copy: $("#themeCopy"),
    palette: $$("#themePalette span"),
    shotTheme: $("#shotTheme")
  };
  let activeTheme = "ember";
  let themeRequest = 0;
  let themeImageFallback;

  const themeSrc = (id) => `assets/shots/theme-${id}.webp`;

  function commitThemeImage(id, request) {
    if (request !== themeRequest) return;
    window.clearTimeout(themeImageFallback);
    const theme = THEMES[id];
    const nextSrc = themeSrc(id);
    if (themeImage.getAttribute("src") !== nextSrc) themeImage.setAttribute("src", nextSrc);
    themeImage.alt = `SENTINEL Launcher 在 ${theme.name} 主题下的外观主题页面截图`;
    // Two frames let the browser apply the new bitmap before restoring opacity.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (request === themeRequest) themeShot?.classList.remove("is-switching");
    }));
  }

  function selectTheme(id, { focus = false, instant = false } = {}) {
    if (!THEMES[id] || !themeWorkbench) return;
    const theme = THEMES[id];
    const index = THEME_ORDER.indexOf(id);
    const isSame = activeTheme === id;
    activeTheme = id;
    themeRequest += 1;
    const request = themeRequest;
    themeWorkbench.dataset.theme = id;
    themesSection?.style.setProperty("--stage-glow", theme.accent);
    themeFields.count.textContent = `${pad2(index + 1)} / ${pad2(THEME_ORDER.length)}`;
    themeFields.name.textContent = theme.name;
    themeFields.mood.textContent = theme.mood;
    themeFields.copy.textContent = theme.copy;
    themeFields.shotTheme.textContent = theme.name;
    if (themeTag) themeTag.textContent = theme.tag;
    themeFields.palette.forEach((chip, i) => {
      if (theme.palette[i]) chip.style.backgroundColor = theme.palette[i];
    });
    themeButtons.forEach((button) => {
      const selected = button.dataset.theme === id;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    themePanel?.setAttribute("aria-labelledby", `theme-tab-${id}`);
    if (isSame && !instant) return;
    if (instant || reduceMotion.matches) {
      commitThemeImage(id, request);
      return;
    }
    themeShot?.classList.add("is-switching");
    const preload = new Image();
    preload.onload = () => commitThemeImage(id, request);
    preload.onerror = () => commitThemeImage(id, request);
    preload.src = themeSrc(id);
    // Cached images may resolve from the memory cache before handlers attach in odd engines.
    themeImageFallback = window.setTimeout(() => commitThemeImage(id, request), 420);
  }

  themeButtons.forEach((button, index) => {
    button.addEventListener("click", () => selectTheme(button.dataset.theme));
    button.addEventListener("keydown", (event) => {
      let targetIndex = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") targetIndex = (index + 1) % themeButtons.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") targetIndex = (index - 1 + themeButtons.length) % themeButtons.length;
      if (event.key === "Home") targetIndex = 0;
      if (event.key === "End") targetIndex = themeButtons.length - 1;
      if (targetIndex === null) return;
      event.preventDefault();
      selectTheme(themeButtons[targetIndex].dataset.theme, { focus: true });
    });
  });
  if (themeWorkbench) selectTheme("ember", { instant: true });

  /* ---------------------------------------------------------------------
     Screenshot lightbox
     --------------------------------------------------------------------- */
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxTheme = $("#lightboxTheme");

  function openLightbox() {
    if (!lightbox || !themeImage) return;
    const theme = THEMES[activeTheme];
    lightboxImage.src = themeSrc(activeTheme);
    lightboxImage.alt = `SENTINEL Launcher ${theme.name} 主题界面截图放大预览`;
    lightboxTheme.textContent = theme.name;
    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
  }
  themeShot?.addEventListener("click", openLightbox);
  $("#zoomTheme")?.addEventListener("click", openLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close?.();
  });

  /* ---------------------------------------------------------------------
     Copy SHA-256 + quiet toast feedback
     --------------------------------------------------------------------- */
  const checksum = $("#checksum");
  const copyButton = $("#copyChecksum");
  const toast = $("#toast");
  let toastTimer;
  let copyResetTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2300);
  }

  async function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Permission or focus failure: try the legacy selection path below.
      }
    }
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
    field.remove();
    return ok;
  }

  copyButton?.addEventListener("click", async () => {
    const value = checksum?.textContent.trim() || "";
    if (!/^[a-f0-9]{64}$/i.test(value)) return;
    const copied = await writeClipboard(value);
    if (copied) {
      copyButton.classList.add("is-copied");
      copyButton.setAttribute("aria-label", "SHA-256 已复制");
      showToast("SHA-256 校验值已复制");
      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        copyButton.classList.remove("is-copied");
        copyButton.setAttribute("aria-label", "复制 SHA-256 校验值");
      }, 1900);
    } else {
      showToast("复制未成功，请直接选择并复制校验值");
    }
  });
})();
