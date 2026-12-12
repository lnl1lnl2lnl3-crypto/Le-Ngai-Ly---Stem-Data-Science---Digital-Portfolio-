// 1. Preloader Curtain Reveal + Kích hoạt chữ nhảy Hero
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    if (preloader) preloader.classList.add("is-hidden");
    triggerHeroPlayfulText();
  }, 750);
});

// 2. Hiệu ứng nhảy từng chữ cái cho "LÊ NGẢI LY"
const heroTitleEl = document.getElementById("hero-playful-title");
if (heroTitleEl) {
  const text = heroTitleEl.textContent.trim();
  heroTitleEl.innerHTML = text
    .split("")
    .map((ch, i) => {
      if (ch === " ") return `<span style="width: 0.28em; display: inline-block;"></span>`;
      return `<span class="bounce-char" style="--char-delay: ${i * 0.055}s">${ch}</span>`;
    })
    .join("");
}

function triggerHeroPlayfulText() {
  document.querySelectorAll(".bounce-char").forEach((span) => {
    span.classList.add("is-visible");
  });
}

// 3. Navbar Blur & Thanh tiến trình cuộn (Scroll Progress Bar)
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("scroll-progress");

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 36);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    }
  },
  { passive: true }
);

// 4. Đồng hồ thời gian thực tại Hà Nội
function updateHanoiClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;
  const now = new Date();
  const timeStr = now.toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  clockEl.textContent = `${timeStr} HN`;
}
updateHanoiClock();
setInterval(updateHanoiClock, 15000);

// 5. Hiệu ứng Nam châm (Magnet) + Nghiêng 3D (3D Tilt) cho ảnh chân dung Hero
const magnetEl = document.getElementById("hero-magnet");
const tiltCard = document.getElementById("tilt-card");

if (magnetEl) {
  const strength = parseFloat(magnetEl.dataset.strength || "4.5");
  const padding = 130;

  window.addEventListener(
    "mousemove",
    (e) => {
      const rect = magnetEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;

      if (
        Math.abs(distX) < rect.width / 2 + padding &&
        Math.abs(distY) < rect.height / 2 + padding
      ) {
        magnetEl.style.transition = "transform 0.25s ease-out";
        magnetEl.style.transform = `translate3d(${distX / strength}px, ${distY / strength}px, 0)`;

        if (tiltCard) {
          const rotY = (distX / (rect.width / 2)) * 7;
          const rotX = -(distY / (rect.height / 2)) * 7;
          tiltCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        }
      } else {
        magnetEl.style.transition = "transform 0.6s ease-in-out";
        magnetEl.style.transform = "translate3d(0, 0, 0)";
        if (tiltCard) {
          tiltCard.style.transform = "rotateX(0deg) rotateY(0deg)";
        }
      }
    },
    { passive: true }
  );
}

// 6. Hiệu ứng xuất hiện mượt cho các tiêu đề mục & các thẻ (Staggered Reveal)
const revealHeadings = document.querySelectorAll(".reveal-heading");
const headingObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.15 }
);
revealHeadings.forEach((h) => headingObserver.observe(h));

const revealBlocks = document.querySelectorAll(".reveal-block");
const blockObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.setProperty("--stagger-delay", `${(idx % 4) * 0.08}s`);
        entry.target.classList.add("is-shown");
      }
    });
  },
  { threshold: 0.12 }
);
revealBlocks.forEach((b) => blockObserver.observe(b));

// 7. Hiệu ứng chạy số mượt từ 1 đến số mục tiêu (90%, 95%, 80%...)
const compGrid = document.getElementById("competency-grid");
let hasCounted = false;

function animateCounters() {
  const counters = document.querySelectorAll(".count-up");
  const duration = 1400;

  counters.forEach((counter) => {
    const target = parseInt(counter.dataset.target || "100", 10);
    const startVal = 1;
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      counter.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(updateNumber);
  });
}

if (compGrid) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasCounted) {
          hasCounted = true;
          animateCounters();
        }
      });
    },
    { threshold: 0.25 }
  );
  counterObserver.observe(compGrid);
}

// 8. Chữ sáng dần từng ký tự trong đoạn Lời chào
const revealParagraph = document.getElementById("scroll-reveal-text");
let charSpans = [];
if (revealParagraph) {
  const rawText = revealParagraph.textContent.trim().replace(/\s+/g, " ");
  revealParagraph.innerHTML = rawText
    .split("")
    .map((ch) => `<span class="char">${ch}</span>`)
    .join("");
  charSpans = Array.from(revealParagraph.querySelectorAll(".char"));
}

// 9. Parallax rõ nét khi cuộn (4 góc trang trí, tiêu đề trượt ngang & thẻ Dự án xếp chồng)
const cornerOrnaments = document.querySelectorAll(".corner-ornament");
const parallaxTitles = document.querySelectorAll(".parallax-title");
const stackCards = Array.from(document.querySelectorAll(".stack-card"));

function handleScrollParallax() {
  const winH = window.innerHeight;

  // Parallax dọc cho 4 góc
  cornerOrnaments.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const speedY = parseFloat(el.dataset.parallaxY || "50");
    const progress = (rect.top - winH / 2) / winH;
    el.style.transform = `translate3d(0, ${progress * speedY}px, 0)`;
  });

  // Parallax ngang nhẹ cho các tiêu đề mục lớn khi lăn chuột
  if (window.innerWidth > 1024) {
    parallaxTitles.forEach((title) => {
      if (!title.classList.contains("in-view")) return;
      const rect = title.getBoundingClientRect();
      const speedX = parseFloat(title.dataset.parallaxX || "0.04");
      const offset = (rect.top - winH / 2) * speedX * 14;
      title.style.transform = `translate3d(${offset}px, 0, 0)`;
    });
  }

  // Chữ sáng dần từng ký tự
  if (revealParagraph && charSpans.length > 0) {
    const rect = revealParagraph.getBoundingClientRect();
    const startPoint = winH * 0.85;
    const endPoint = winH * 0.32;
    const progress = Math.min(
      1,
      Math.max(0, (startPoint - rect.top) / (startPoint - endPoint))
    );
    const activeCount = Math.floor(progress * charSpans.length);

    charSpans.forEach((span, idx) => {
      span.style.opacity = idx <= activeCount ? "1" : "0.2";
    });
  }

  // Thu nhỏ thẻ Dự án xếp chồng
  if (window.innerWidth > 1024 && stackCards.length > 0) {
    const total = stackCards.length;
    stackCards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const stickyTop = 92 + idx * 20;
      if (rect.top <= stickyTop + 5) {
        const targetScale = 1 - (total - 1 - idx) * 0.025;
        card.style.transform = `scale(${targetScale})`;
      } else {
        card.style.transform = "scale(1)";
      }
    });
  }
}

window.addEventListener("scroll", handleScrollParallax, { passive: true });
window.addEventListener("resize", handleScrollParallax, { passive: true });
handleScrollParallax();

/* =========================================================
   ABOUT ME — INTERACTION ENGINE V3
   Dán thay thế toàn bộ khối About Me cũ ở cuối script.js.
========================================================= */
(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = () => window.innerWidth > 1024;
  const hoverCapable = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* 1. Reveal chữ theo tiến độ cuộn */
  const revealGroups = [];
  document.querySelectorAll(".word-reveal").forEach((el) => {
    const words = [];
    const walk = (node) => Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(document.createTextNode(part));
          else {
            const span = document.createElement("span");
            span.className = "w";
            span.textContent = part;
            frag.append(span);
            words.push(span);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
    walk(el);
    revealGroups.push({ el, words });
  });

  const updateReveal = () => {
    const vh = innerHeight;
    revealGroups.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * .86 - r.top) / (vh * .5), 0, 1);
      const active = Math.ceil(p * words.length);
      words.forEach((word, i) => word.style.opacity = reduceMotion || i < active ? "1" : ".2");
    });
  };

  /* 2. Bốn mục điều hướng */
  const pills = [...document.querySelectorAll(".ab-anchor-pills a")];
  const targets = pills.map((a) => document.querySelector(a.getAttribute("href")));
  const updateAnchors = () => {
    let current = -1;
    targets.forEach((target, i) => {
      if (target && target.getBoundingClientRect().top < innerHeight * .42) current = i;
    });
    pills.forEach((pill, i) => pill.classList.toggle("is-active", i === current));
  };

  /* 3. Counter */
  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const num = entry.target.querySelector(".ab-stat-count");
      if (!num) return;
      const target = Number.parseInt(num.dataset.target || "0", 10);
      const pad = Number.parseInt(num.dataset.pad || "0", 10);
      if (reduceMotion) { num.textContent = String(target).padStart(pad, "0"); return; }
      const start = performance.now();
      const tick = (now) => {
        const p = clamp((now - start) / 1450, 0, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        num.textContent = String(Math.round(target * eased)).padStart(pad, "0");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      entry.target.classList.add("is-counted");
    });
  }, { threshold: .35 });
  document.querySelectorAll(".ab-stat").forEach((stat) => statObserver.observe(stat));

  /* 4. Thẻ hồ sơ nghiêng 3D theo chuột */
  const cardWrap = document.querySelector(".ab-id-card-wrap");
  const idCard = document.querySelector(".ab-id-card");
  if (cardWrap && idCard && hoverCapable && !reduceMotion) {
    cardWrap.addEventListener("pointermove", (event) => {
      const r = idCard.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      idCard.style.transform = `rotateY(${x * 13}deg) rotateX(${-y * 11}deg) translateZ(8px)`;
    });
    cardWrap.addEventListener("pointerleave", () => {
      idCard.style.transform = "rotateX(0) rotateY(0) translateZ(0)";
    });
  }

  /* 5. Mục tiêu: cuộn dọc thành chuyển động ngang trên desktop */
  const goals = document.getElementById("about-goals");
  const cleanGoalsSec = document.getElementById("about-goals");
    if (cleanGoalsSec) cleanGoalsSec.style.height = "auto";
  const goalsTrack = document.getElementById("ab-goals-track");
  const goalsBar = document.getElementById("ab-goals-bar");
  const setupGoals = () => {
    if (!goals || !goalsTrack) return;
    if (!desktop()) { goals.style.height = ""; goalsTrack.style.transform = ""; return; }
    const distance = Math.max(0, goalsTrack.scrollWidth - innerWidth);
    goals.style.height = `${distance + innerHeight}px`;
  };
  const updateGoals = () => {
    if (!goals || !goalsTrack || !desktop()) return;
    const range = goals.offsetHeight - innerHeight;
    if (range <= 0) return;
    const p = clamp(-goals.getBoundingClientRect().top / range, 0, 1);
    const distance = Math.max(0, goalsTrack.scrollWidth - innerWidth);
    goalsTrack.style.transform = `translate3d(${-p * distance}px,0,0)`;
    if (goalsBar) goalsBar.style.width = `${p * 100}%`;
  };

  /* 6. Timeline progress */
  const timeline = document.getElementById("ab-timeline");
  const updateTimeline = () => {
    if (!timeline) return;
    const r = timeline.getBoundingClientRect();
    timeline.style.setProperty("--p", clamp((innerHeight * .62 - r.top) / Math.max(r.height, 1), 0, 1).toFixed(3));
    timeline.querySelectorAll(".ab-pillar").forEach((pillar) => {
      pillar.classList.toggle("is-active", pillar.getBoundingClientRect().top < innerHeight * .68);
    });
  };

  /* 7. Công cụ: logo favicon + liên kết website chính thức */
  const toolSites = {
    "Python & Pandas": ["python.org", "python"],
    "Windows File Explorer": ["support.microsoft.com", "windows"],
    "Google Colab / AI Studio": ["colab.research.google.com", "googlecolab"],
    "Telco Customer Churn": ["kaggle.com", "kaggle"],
    "ChatGPT": ["chatgpt.com", "openai"],
    "Google Gemini": ["gemini.google.com", "googlegemini"],
    "IEEE · ACM · Scholar": ["scholar.google.com", "googlescholar"],
    "Khung Prompt R-C-T-F": ["platform.openai.com", "openai"],
    "Canva AI": ["canva.com", "canva"],
    "Adobe Firefly": ["firefly.adobe.com", "adobe"],
    "CapCut": ["capcut.com", "capcut"],
    "HTML · CSS · JS": ["developer.mozilla.org", "html5"],
    "Trello": ["trello.com", "trello"],
    "Google Docs": ["docs.google.com", "googledocs"],
    "Google Drive": ["drive.google.com", "googledrive"],
    "Netlify": ["netlify.com", "netlify"]
  };
  document.querySelectorAll(".ab-tcard").forEach((card) => {
    const title = card.querySelector("h3")?.textContent.trim();
    const data = toolSites[title];
    if (!data || card.dataset.enhanced === "true") return;
    card.dataset.enhanced = "true";
    const logo = card.querySelector(".ab-tlogo");
    if (logo) {
      const img = document.createElement("img");
      img.className = "ab-tool-favicon";
      img.alt = "";
      img.loading = "lazy";
      img.src = `https://cdn.simpleicons.org/${data[1]}`;
      img.onerror = () => { img.src = `https://www.google.com/s2/favicons?domain=${data[0]}&sz=64`; };
      logo.style.position = "relative";
      logo.append(img);
    }
    card.style.position = "relative";
    const link = document.createElement("a");
    link.className = "ab-tool-open";
    link.href = `https://${data[0]}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Mở công cụ ↗";
    link.setAttribute("aria-label", `Mở ${title} trong tab mới`);
    card.append(link);
  });

  /* Duplicate each tool lane once so the continuous marquee has no empty gap. */
  document.querySelectorAll(".ab-wall-track").forEach((track) => {
    if (track.dataset.loopReady === "true") return;
    const originals = [...track.children];
    originals.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a").forEach((a) => a.setAttribute("tabindex", "-1"));
      track.append(clone);
    });
    track.dataset.loopReady = "true";
  });

  /* 8. 3D wall: pointer tilt, subtle depth and category filters */
  const wall = document.getElementById("ab-wall");
  const stage = document.getElementById("ab-wall-stage");
  const tabs = [...document.querySelectorAll(".ab-tab")];
  const rows = [...document.querySelectorAll(".ab-wall-row")];
  const count = document.getElementById("ab-tool-count");
  const applyFilter = (category) => {
    let visible = 0;
    rows.forEach((row) => {
      const match = category === "all" || row.dataset.cat === category;
      row.classList.toggle("is-dim", !match);
      if (match) visible += Number.parseInt(row.dataset.count || "4", 10);
    });
    if (count) count.textContent = `Đang làm nổi bật ${visible} / 16 công cụ`;
  };
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-pressed", "true");
    applyFilter(tab.dataset.filter || "all");
  }));
  applyFilter("all");

  const pointer = { x: 0, y: 0, cx: 0, cy: 0 };
  if (wall && stage && hoverCapable && !reduceMotion) {
    wall.addEventListener("pointermove", (event) => {
      const r = wall.getBoundingClientRect();
      pointer.x = ((event.clientX - r.left) / r.width - .5) * 2;
      pointer.y = ((event.clientY - r.top) / r.height - .5) * 2;
    });
    wall.addEventListener("pointerleave", () => { pointer.x = 0; pointer.y = 0; });
  }

  /* 9. Parallax layers with eased interpolation */
  const layers = [...document.querySelectorAll("[data-ab-y],[data-ab-x]")].map((el) => ({
    el, x: Number(el.dataset.abX || 0), y: Number(el.dataset.abY || 0),
    rot: Number(el.dataset.abR || 0), cx: 0, cy: 0, cr: 0, mid: 0
  }));
  const measureLayers = () => layers.forEach((layer) => {
    const r = layer.el.getBoundingClientRect();
    layer.mid = r.top + scrollY + r.height / 2;
  });
  const updateParallax = () => {
    if (reduceMotion || !desktop()) return;
    const sy = scrollY, vh = innerHeight;
    layers.forEach((layer) => {
      const d = sy + vh / 2 - layer.mid;
      if (Math.abs(d) > vh * 2.5) return;
      layer.cy = lerp(layer.cy, -d * layer.y, .075);
      layer.cx = lerp(layer.cx, -d * layer.x, .075);
      layer.cr = lerp(layer.cr, d * layer.rot, .075);
      layer.el.style.transform = `translate3d(${layer.cx}px,${layer.cy}px,0) rotate(${layer.cr}deg)`;
    });
    if (wall && stage) {
      pointer.cx = lerp(pointer.cx, pointer.x, .055);
      pointer.cy = lerp(pointer.cy, pointer.y, .055);
      const r = wall.getBoundingClientRect();
      const progress = clamp((vh - r.top) / (vh + r.height), 0, 1);
      stage.style.transform = `rotateX(${16 - progress * 8 - pointer.cy * 5}deg) rotateY(${-10 + progress * 5 + pointer.cx * 7}deg) translateZ(0)`;
    }
  };

  /* 10. Hover-preview ảnh sở thích */
  const hobbyList = document.querySelector(".ab-hobby-list");
  const hobbyRows = hobbyList ? [...hobbyList.querySelectorAll(".ab-hobby-row")] : [];
  if (hobbyList && hobbyRows.length && hoverCapable && !reduceMotion) {
    const preview = document.createElement("div");
    preview.className = "ab-hover-preview";
    preview.setAttribute("aria-hidden", "true");
    hobbyRows.forEach((row, index) => {
      const number = String(index + 1).padStart(2, "0");
      const frame = document.createElement("div");
      frame.className = "ab-img";
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.src = row.dataset.img || `assests/image/about-hobby-${number}.webp`;
      frame.append(img);
      preview.append(frame);
    });
    document.body.append(preview);
    const frames = [...preview.children];
    const mouse = { x: 0, y: 0, cx: 0, cy: 0, active: false, scale: .7, rot: 0 };
    window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    hobbyRows.forEach((row, index) => row.addEventListener("pointerenter", () => {
      frames.forEach((frame, i) => frame.classList.toggle("is-on", i === index));
      mouse.active = true;
    }));
    hobbyList.addEventListener("pointerleave", () => {
      mouse.active = false;
      frames.forEach((frame) => frame.classList.remove("is-on"));
    });
    const movePreview = () => {
      const previousX = mouse.cx;
      mouse.cx = lerp(mouse.cx, mouse.x, .16);
      mouse.cy = lerp(mouse.cy, mouse.y, .16);
      mouse.scale = lerp(mouse.scale, mouse.active ? 1 : .7, .14);
      mouse.rot = lerp(mouse.rot, clamp((mouse.cx - previousX) * 1.2, -12, 12), .18);
      preview.style.opacity = mouse.active ? "1" : "0";
      preview.style.transform = `translate3d(${mouse.cx + 28}px,${mouse.cy - 170}px,0) rotate(${mouse.rot}deg) scale(${mouse.scale})`;
      requestAnimationFrame(movePreview);
    };
    requestAnimationFrame(movePreview);
  }

  /* 11. Scroll engine */
  let scrollQueued = false;
  const onScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      updateReveal();
      updateAnchors();
      updateGoals();
      updateTimeline();
      updateParallax();
      scrollQueued = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    setupGoals();
    measureLayers();
    onScroll();
  }, { passive: true });
  window.addEventListener("load", () => {
    setupGoals();
    measureLayers();
    onScroll();
  });
  setupGoals();
  measureLayers();
  onScroll();
  if (!reduceMotion) {
    const animate = () => {
      if (!document.hidden) updateParallax();
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }
})();
/* =========================================================
   ===== ABOUT ME (V5) — DÁN NỐI VÀO CUỐI FILE script.js =====
========================================================= */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = () => window.innerWidth > 1024;
  const canHover = window.matchMedia("(hover: hover) and (min-width: 1025px)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- 0. Kích hoạt Hero 4 cột & đồng bộ chữ ABOUT ME xuyên cột ---------- */
  const abHero = document.getElementById("ab-hero");
  const abPanels = abHero ? Array.from(abHero.querySelectorAll(".ab-panel")) : [];
  const abTitles = abHero ? Array.from(abHero.querySelectorAll(".ab-hero-title")) : [];

  function syncHeroTitles() {
    if (!abHero || !isDesktop()) {
      abTitles.forEach((t) => (t.style.transform = ""));
      return;
    }
    const heroRect = abHero.getBoundingClientRect();
    abPanels.forEach((panel, idx) => {
      const title = abTitles[idx];
      if (!title) return;
      const pRect = panel.getBoundingClientRect();
      const offsetLeft = pRect.left - heroRect.left;
      title.style.transform = `translate3d(${-offsetLeft}px, 0, 0)`;
    });
  }

  if (abHero) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        abHero.classList.add("is-ready");
        syncHeroTitles();
      }, 780);
    });

    let titleRaf = null;
    function loopHeroSync() {
      syncHeroTitles();
      titleRaf = requestAnimationFrame(loopHeroSync);
    }
    abHero.addEventListener("mouseenter", () => {
      if (!titleRaf) loopHeroSync();
    });
    abHero.addEventListener("mouseleave", () => {
      setTimeout(() => {
        if (titleRaf) {
          cancelAnimationFrame(titleRaf);
          titleRaf = null;
        }
        syncHeroTitles();
      }, 700);
    });
    window.addEventListener("resize", syncHeroTitles, { passive: true });
    syncHeroTitles();
  }

  /* ---------- 1. Chữ sáng dần theo TỪ ---------- */
  const wordSpans = [];
  function splitWords(node, bucket) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const s = document.createElement("span");
          s.className = "w"; s.textContent = part;
          frag.appendChild(s); bucket.push(s);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) splitWords(child, bucket);
    });
  }
  document.querySelectorAll(".word-reveal").forEach((el) => {
    const bucket = []; splitWords(el, bucket); wordSpans.push({ el, words: bucket });
  });
  function updateWordReveal() {
    const winH = window.innerHeight;
    wordSpans.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      const s = winH * 0.85, e = winH * 0.35;
      const p = clamp((s - r.top) / (s - e), 0, 1);
      const active = Math.floor(p * words.length);
      words.forEach((w, i) => (w.style.opacity = reduceMotion || i <= active ? "1" : "0.2"));
    });
  }

  /* ---------- 2. Thanh pill neo ---------- */
  const pills = Array.from(document.querySelectorAll(".ab-anchor-pills a"));
  const pillTargets = pills.map((a) => document.querySelector(a.getAttribute("href")));
  function updateAnchors() {
    if (!pills.length) return;
    let cur = -1;
    pillTargets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = i; });
    pills.forEach((a, i) => a.classList.toggle("is-active", i === cur));
  }

  /* ---------- 3. Chạy số thống kê ---------- */
  const stats = document.querySelectorAll(".ab-stat");
  if (stats.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const stat = en.target; obs.unobserve(stat); stat.classList.add("is-counted");
        const num = stat.querySelector(".ab-stat-count");
        const target = parseInt(num.dataset.target, 10), pad = parseInt(num.dataset.pad || "0", 10);
        const t0 = performance.now();
        (function tick(now) {
          const p = Math.min((now - t0) / 1400, 1);
          num.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3)))).padStart(pad, "0");
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.4 });
    stats.forEach((s) => obs.observe(s));
  }

  /* ---------- 4. Thẻ sinh viên nghiêng 3D ---------- */
  const idCard = document.querySelector(".ab-id-card");
  if (idCard && !reduceMotion) {
    const wrap = idCard.closest(".ab-id-card-wrap");
    wrap.addEventListener("mousemove", (e) => {
      const r = idCard.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      idCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    wrap.addEventListener("mouseleave", () => { idCard.style.transform = "rotateX(0) rotateY(0)"; });
  }

  /* ---------- 5. Mục 03: trục thời gian ---------- */
  const timeline = document.getElementById("ab-timeline");
  const pillars = timeline ? Array.from(timeline.querySelectorAll(".ab-pillar")) : [];
  function updateTimeline() {
    if (!timeline) return;
    const r = timeline.getBoundingClientRect(), h = window.innerHeight;
    timeline.style.setProperty("--p", clamp((h * 0.6 - r.top) / r.height, 0, 1).toFixed(3));
    pillars.forEach((el) => el.classList.toggle("is-active", el.getBoundingClientRect().top < h * 0.62));
  }

  /* ---------- 6. Nhân đôi băng chuyền Mục tiêu, Công cụ & Trích dẫn để chạy liền mạch ---------- */
  function duplicateLoopTracks() {
    document.querySelectorAll("#ab-goals-track, .ab-flat-track, #ab-quote-track").forEach((track) => {
      if (track.dataset.cloned === "true") return;
      const items = Array.from(track.children);
      items.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
      track.dataset.cloned = "true";
    });
  }
  duplicateLoopTracks();

  const flatWall = document.getElementById("ab-wall");
  const tabs = document.querySelectorAll(".ab-tab");
  const toolCount = document.getElementById("ab-tool-count");
  if (tabs.length && flatWall) {
    const applyFilter = (cat) => {
      const allCards = flatWall.querySelectorAll(".ab-tcard");
      allCards.forEach((card) => {
        const match = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("is-dim", !match);
      });
      const activeCount = cat === "all" ? 16 : 4;
      if (toolCount) toolCount.textContent = `Đang làm nổi bật ${activeCount} / 16 công cụ thực hành`;
    };
    tabs.forEach((tab) =>
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-pressed", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-pressed", "true");
        applyFilter(tab.dataset.filter);
      })
    );
    applyFilter("all");
  }

  /* ---------- 7. Động cơ parallax mượt (lerp) ---------- */
  const layers = Array.from(document.querySelectorAll("[data-ab-y],[data-ab-x]")).map((el) => ({
    el, y: parseFloat(el.dataset.abY || "0"), x: parseFloat(el.dataset.abX || "0"), r: parseFloat(el.dataset.abR || "0"),
    cx: 0, cy: 0, cr: 0, midY: 0, midX: 0,
  }));
  const parImgs = Array.from(document.querySelectorAll(".ab-img[data-par]")).map((f) => ({
    f, img: f.querySelector("img"), mode: f.dataset.par, cur: 0,
  })).filter((o) => o.img);
  function measureLayers() {
    layers.forEach((l) => {
      l.el.style.transform = "none";
      const r = l.el.getBoundingClientRect();
      l.midY = r.top + window.scrollY + r.height / 2;
      l.midX = r.left + window.scrollX + r.width / 2;
    });
  }
  function frame() {
    if (!document.hidden && isDesktop() && !reduceMotion) {
      const vh = window.innerHeight, vw = window.innerWidth, sy = window.scrollY;
      layers.forEach((l) => {
        const d = sy + vh / 2 - l.midY;
        if (Math.abs(d) > vh * 3) return;
        l.cy = lerp(l.cy, -d * l.y, 0.085);
        l.cx = lerp(l.cx, -d * l.x, 0.085);
        l.cr = lerp(l.cr, d * l.r, 0.085);
        l.el.style.transform = `translate3d(${l.cx.toFixed(1)}px,${l.cy.toFixed(1)}px,0) rotate(${l.cr.toFixed(2)}deg)`;
      });
      parImgs.forEach((o) => {
        const r = o.f.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200 || r.right < -200 || r.left > vw + 200) return;
        let t;
        if (o.mode === "x") {
          const d = r.left + r.width / 2 - vw / 2;
          t = clamp(-d * 0.14, -r.width * 0.14, r.width * 0.14);
          o.cur = lerp(o.cur, t, 0.12);
          o.img.style.transform = `translate3d(${o.cur.toFixed(1)}px,0,0) scale(1.26)`;
        } else {
          const d = r.top + r.height / 2 - vh / 2;
          t = clamp(-d * 0.16, -r.height * 0.14, r.height * 0.14);
          o.cur = lerp(o.cur, t, 0.12);
          o.img.style.transform = `translate3d(0,${o.cur.toFixed(1)}px,0) scale(1.26)`;
        }
      });
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 8. Ảnh bay theo con trỏ ở danh sách sở thích ---------- */
  const hobbyList = document.querySelector(".ab-hobby-list");
  const hobbyRows = hobbyList ? Array.from(hobbyList.querySelectorAll(".ab-hobby-row")) : [];
  if (hobbyList && hobbyRows.length && canHover && !reduceMotion) {
    const preview = document.createElement("div");
    preview.className = "ab-hover-preview"; preview.setAttribute("aria-hidden", "true");
    hobbyRows.forEach((row, i) => {
      const n = String(i + 1).padStart(2, "0");
      const box = document.createElement("div");
      box.className = "ab-img";
      box.innerHTML = `<img src="${row.dataset.img || "assests/image/about-hobby-" + n + ".webp"}" alt="" onerror="this.style.display='none'">`;
      preview.appendChild(box);
    });
    document.body.appendChild(preview);
    const boxes = Array.from(preview.children);
    const m = { x: 0, y: 0, cx: 0, cy: 0, s: 0.6, show: 0, rot: 0 };
    window.addEventListener("mousemove", (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });
    hobbyRows.forEach((row, i) => row.addEventListener("mouseenter", () => {
      boxes.forEach((b, j) => b.classList.toggle("is-on", j === i)); m.show = 1;
    }));
    hobbyList.addEventListener("mouseleave", () => { m.show = 0; boxes.forEach((b) => b.classList.remove("is-on")); });
    (function loop() {
      const px = m.cx;
      m.cx = lerp(m.cx, m.x, 0.14); m.cy = lerp(m.cy, m.y, 0.14);
      m.rot = lerp(m.rot, clamp((m.cx - px) * 1.4, -14, 14), 0.2);
      m.s = lerp(m.s, m.show ? 1 : 0.6, 0.14);
      preview.style.opacity = m.show ? "1" : String(clamp((m.s - 0.6) / 0.4, 0, 1));
      preview.style.transform = `translate3d(${(m.cx + 34).toFixed(1)}px,${(m.cy - 170).toFixed(1)}px,0) rotate(${m.rot.toFixed(2)}deg) scale(${m.s.toFixed(3)})`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Gộp ---------- */
  function onScroll() { updateWordReveal(); updateAnchors(); updateTimeline(); }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { measureLayers(); onScroll(); }, { passive: true });
  window.addEventListener("load", () => { measureLayers(); onScroll(); });
  measureLayers(); onScroll();
  requestAnimationFrame(frame);
})();

/* =========================================================
   ===== PROJECTS BLOOM (BÔNG HOA 6 CÁNH) — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const bloomStage = document.getElementById("bloom-stage");
  const coreBtn = document.getElementById("flower-core-btn");
  const toggleBtn = document.getElementById("toggle-bloom-btn");
  const coreLabel = document.getElementById("core-action-label");
  const inspBadge = document.getElementById("insp-badge");
  const inspTitle = document.getElementById("insp-title");
  const inspDesc = document.getElementById("insp-desc");

  if (!bloomStage || !coreBtn) return;

  function setBloomState(isOpen) {
    bloomStage.classList.toggle("is-bloomed", isOpen);
    coreBtn.setAttribute("aria-expanded", String(isOpen));
    if (coreLabel) {
      coreLabel.textContent = isOpen ? "THU GỌN NỤ HOA ✕" : "BẤM ĐỂ NỞ HOA ✦";
    }
    if (toggleBtn) {
      const span = toggleBtn.querySelector("span");
      if (span) span.textContent = isOpen ? "Thu gọn nụ hoa ✕" : "Bung nở 6 cánh hoa ✦";
    }
    if (!isOpen && inspBadge && inspTitle && inspDesc) {
      inspBadge.textContent = "TỔNG QUAN • 06 CHUYÊN ĐỀ";
      inspTitle.textContent = "Bấm vào nhụy hoa ở giữa để bung nở 6 cánh dự án";
      inspDesc.textContent =
        "Mỗi cánh hoa đại diện cho một bài thực hành hoàn chỉnh trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Rê chuột vào từng cánh hoa sau khi nở để xem tóm tắt nhanh hoặc bấm trực tiếp để mở trang báo cáo chi tiết.";
    }
  }

  // Bấm vào nhụy hoa ở giữa để nở / thu cánh hoa
  coreBtn.addEventListener("click", () => {
    const nextState = !bloomStage.classList.contains("is-bloomed");
    setBloomState(nextState);
  });

  // Bấm nút điều khiển phụ ở bảng xem nhanh bên dưới
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextState = !bloomStage.classList.contains("is-bloomed");
      setBloomState(nextState);
    });
  }

  // Rê chuột vào từng cánh hoa -> cập nhật nội dung xem nhanh ở hộp bên dưới
  const petals = bloomStage.querySelectorAll(".petal-card");
  petals.forEach((petal) => {
    petal.addEventListener("mouseenter", () => {
      if (!bloomStage.classList.contains("is-bloomed")) return;
      if (inspBadge) inspBadge.textContent = `BÀI ${petal.dataset.num} • ${petal.dataset.cat}`;
      if (inspTitle) inspTitle.textContent = petal.dataset.title || "";
      if (inspDesc) inspDesc.textContent = petal.dataset.summary || "";
    });
  });
})();

/* =========================================================
   ===== BÀI 01: MÔ PHỎNG FILE EXPLORER — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const treeListEl = document.getElementById("win-tree-list");
  const consoleBoxEl = document.getElementById("win-console-box");
  const addrBarEl = document.getElementById("win-address-bar");
  const tabNameEl = document.getElementById("win-tab-name");

  if (!treeListEl || !consoleBoxEl) return;

  // Trạng thái hệ thống tệp mô phỏng theo đúng 12 bước của Lê Ngải Ly
  const initialState = () => ({
    selectedId: "folder-root",
    copiedToTaiLieu: false,
    movedToTaiLieu: false,
    deletedInTrash: false,
    permanentlyDeleted: false,
    lastActionLog: "Khởi tạo thành công thư mục Documents > ThucHanh_LeNgaiLy và thư mục con TaiLieu."
  });

  let state = initialState();

  function buildNodes() {
    const nodes = [
      {
        id: "folder-docs",
        indent: 0,
        icon: "📁",
        name: "Documents",
        badge: "Thư mục hệ thống",
        path: "This PC > Documents",
        tab: "Documents",
        status: "BƯỚC 02 • VỊ TRÍ LƯU TRỮ AN TOÀN",
        detail: "Do máy tính chỉ có phân vùng Acer (C:), lựa chọn thư mục Documents để tổ chức dữ liệu thực hành."
      },
      {
        id: "folder-root",
        indent: 1,
        icon: "📂",
        name: "ThucHanh_LeNgaiLy",
        badge: "Thư mục chính",
        path: "This PC > Documents > ThucHanh_LeNgaiLy",
        tab: "ThucHanh_LeNgaiLy",
        status: "BƯỚC 03–04 • QUY TẮC PASCALCASE_UNDERSCORE",
        detail: "Thư mục gốc của sinh viên Lê Ngải Ly (MSSV: 26000326). Chứa tệp văn bản gốc, thư mục con TaiLieu và các tệp thực hành."
      },
      {
        id: "file-ghichu",
        indent: 2,
        icon: "📄",
        name: "GhiChuQuanTrong.txt",
        badge: "0 KB • .txt",
        path: "This PC > Documents > ThucHanh_LeNgaiLy > GhiChuQuanTrong.txt",
        tab: "ThucHanh_LeNgaiLy",
        status: "BƯỚC 05–06 • ĐÃ ĐỔI TÊN TỪ GhiChu.txt (F2)",
        detail: "Tệp văn bản thuần túy tạo bằng New > Text Document và đổi tên qua phím F2 thành GhiChuQuanTrong.txt."
      }
    ];

    if (!state.movedToTaiLieu && !state.permanentlyDeleted) {
      nodes.push({
        id: "file-dichuyen-root",
        indent: 2,
        icon: "📄",
        name: "DiChuyen.txt",
        badge: "0 KB • Sẵn sàng Cut",
        path: "This PC > Documents > ThucHanh_LeNgaiLy > DiChuyen.txt",
        tab: "ThucHanh_LeNgaiLy",
        status: "BƯỚC 09 • TỆP CHỜ DI CHUYỂN (CTRL + X)",
        detail: "Tệp văn bản được tạo tại thư mục cha để thực hành thao tác Cut (Ctrl + X) và Paste (Ctrl + V) vào TaiLieu."
      });
    }

    nodes.push({
      id: "folder-tailieu",
      indent: 2,
      icon: "📁",
      name: "TaiLieu",
      badge: "Thư mục con",
      path: "This PC > Documents > ThucHanh_LeNgaiLy > TaiLieu",
      tab: "TaiLieu",
      status: "BƯỚC 07 • THƯ MỤC CON CHUYÊN BIỆT",
      detail: "Không gian lưu trữ các tệp đã sao chép (Copy) và di chuyển (Cut) từ thư mục cha."
    });

    if (state.copiedToTaiLieu && !state.deletedInTrash) {
      nodes.push({
        id: "file-ghichu-copy",
        indent: 3,
        icon: "📄",
        name: "GhiChuQuanTrong.txt (Bản sao)",
        badge: "0 KB • Copied",
        path: "This PC > Documents > ThucHanh_LeNgaiLy > TaiLieu > GhiChuQuanTrong.txt",
        tab: "TaiLieu",
        status: "BƯỚC 08 • ĐÃ SAO CHÉP VÀO TAILIEU (CTRL + C / V)",
        detail: "Bản sao tồn tại song song trong thư mục TaiLieu trong khi bản gốc bên ngoài vẫn được bảo toàn."
      });
    }

    if (state.movedToTaiLieu && !state.permanentlyDeleted) {
      nodes.push({
        id: "file-dichuyen-moved",
        indent: 3,
        icon: "📄",
        name: "DiChuyen.txt",
        badge: "0 KB • Moved",
        path: "This PC > Documents > ThucHanh_LeNgaiLy > TaiLieu > DiChuyen.txt",
        tab: "TaiLieu",
        status: "BƯỚC 09 • ĐÃ DI CHUYỂN SANG TAILIEU (CTRL + X / V)",
        detail: "Tệp gốc đã biến mất khỏi thư mục ThucHanh_LeNgaiLy và chỉ còn nằm tại vị trí mới TaiLieu."
      });
    }

    nodes.push({
      id: "folder-recycle",
      indent: 0,
      icon: "🗑️",
      name: "Recycle Bin (Thùng rác)",
      badge: state.deletedInTrash ? "1 tệp chờ Restore" : "Trống",
      path: "Desktop > Recycle Bin",
      tab: "Recycle Bin",
      status: "BƯỚC 10–12 • QUẢN LÝ XÓA & KHÔI PHỤC",
      detail: state.deletedInTrash
        ? "Đang lưu giữ tạm thời tệp GhiChuQuanTrong.txt. Bấm nút 'Khôi phục từ Recycle Bin' để đưa tệp về lại TaiLieu."
        : "Thùng rác hiện không có tệp bị xóa tạm thời. Lưu ý: các tệp xóa bằng Shift + Delete sẽ không đi qua đây."
    });

    if (state.deletedInTrash) {
      nodes.push({
        id: "file-in-trash",
        indent: 1,
        icon: "📄",
        name: "GhiChuQuanTrong.txt",
        badge: "Đã xóa (Delete)",
        deleted: true,
        path: "Recycle Bin > GhiChuQuanTrong.txt",
        tab: "Recycle Bin",
        status: "BƯỚC 10 • ĐANG NẰM TRONG THÙNG RÁC",
        detail: "Tệp bị xóa bằng phím Delete từ thư mục TaiLieu, sẵn sàng khôi phục bằng lệnh Restore."
      });
    }

    return nodes;
  }

  function renderExplorer() {
    const nodes = buildNodes();
    if (!nodes.some((n) => n.id === state.selectedId)) {
      state.selectedId = "folder-root";
    }
    const activeNode = nodes.find((n) => n.id === state.selectedId) || nodes[1];

    treeListEl.innerHTML = nodes
      .map((node) => {
        const isSel = node.id === activeNode.id ? "is-selected" : "";
        const isDel = node.deleted ? "is-deleted" : "";
        const padLeft = 14 + node.indent * 22;
        return `
          <li class="win-tree-item ${isSel} ${isDel}" data-id="${node.id}" style="padding-left: ${padLeft}px;">
            <span class="win-tree-left">
              <span>${node.icon}</span>
              <span>${node.name}</span>
            </span>
            <span class="win-tree-badge">${node.badge}</span>
          </li>
        `;
      })
      .join("");

    if (addrBarEl) {
      const parts = activeNode.path.split(" > ");
      addrBarEl.innerHTML = parts
        .map((p, idx) => (idx === parts.length - 1 ? `<strong>${p}</strong>` : `<span>${p}</span>`))
        .join(" &gt; ");
    }

    if (tabNameEl) {
      tabNameEl.textContent = activeNode.tab;
    }

    consoleBoxEl.innerHTML = `
      <div>
        <span class="console-status-tag">${activeNode.status}</span>
        <div><strong>Đối tượng đang chọn:</strong> ${activeNode.name}</div>
        <div><strong>Đường dẫn đầy đủ:</strong> ${activeNode.path}</div>
        <p style="margin-top: 10px; opacity: 0.9;">${activeNode.detail}</p>
      </div>
      <div class="console-log-history">
        <strong>[NHẬT KÝ THAO TÁC]:</strong> ${state.lastActionLog}
      </div>
    `;

    treeListEl.querySelectorAll(".win-tree-item").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedId = el.dataset.id;
        renderExplorer();
      });
    });
  }

  // Gắn sự kiện cho 6 nút thao tác tương tác
  const btnCopy = document.getElementById("act-copy");
  const btnMove = document.getElementById("act-move");
  const btnDelete = document.getElementById("act-delete");
  const btnPermDelete = document.getElementById("act-perm-delete");
  const btnRestore = document.getElementById("act-restore");
  const btnReset = document.getElementById("act-reset");
  const btnUp = document.getElementById("win-btn-up");
  const btnRefresh = document.getElementById("win-btn-refresh");

  if (btnCopy) {
    btnCopy.addEventListener("click", () => {
      state.copiedToTaiLieu = true;
      state.deletedInTrash = false;
      state.selectedId = "file-ghichu-copy";
      state.lastActionLog = "Bước 08: Đã sao chép GhiChuQuanTrong.txt vào TaiLieu (Ctrl + C -> Ctrl + V).";
      renderExplorer();
    });
  }

  if (btnMove) {
    btnMove.addEventListener("click", () => {
      if (state.permanentlyDeleted) {
        state.permanentlyDeleted = false;
      }
      state.movedToTaiLieu = true;
      state.selectedId = "file-dichuyen-moved";
      state.lastActionLog = "Bước 09: Đã di chuyển DiChuyen.txt sang TaiLieu (Ctrl + X -> Ctrl + V). Tệp biến mất khỏi thư mục gốc.";
      renderExplorer();
    });
  }

  if (btnDelete) {
    btnDelete.addEventListener("click", () => {
      state.copiedToTaiLieu = true;
      state.deletedInTrash = true;
      state.selectedId = "file-in-trash";
      state.lastActionLog = "Bước 10: Đã xóa GhiChuQuanTrong.txt trong TaiLieu bằng phím Delete -> chuyển vào Recycle Bin.";
      renderExplorer();
    });
  }

  if (btnPermDelete) {
    btnPermDelete.addEventListener("click", () => {
      state.permanentlyDeleted = true;
      state.selectedId = "folder-tailieu";
      state.lastActionLog = "Bước 11: Đã xóa vĩnh viễn DiChuyen.txt bằng tổ hợp Shift + Delete (không đi qua Recycle Bin).";
      renderExplorer();
    });
  }

  if (btnRestore) {
    btnRestore.addEventListener("click", () => {
      if (!state.deletedInTrash) {
        state.copiedToTaiLieu = true;
      }
      state.deletedInTrash = false;
      state.selectedId = "file-ghichu-copy";
      state.lastActionLog = "Bước 12: Đã chọn Restore trong Recycle Bin -> GhiChuQuanTrong.txt quay trở lại thư mục TaiLieu.";
      renderExplorer();
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      state = initialState();
      renderExplorer();
    });
  }

  if (btnUp) {
    btnUp.addEventListener("click", () => {
      state.selectedId = "folder-docs";
      renderExplorer();
    });
  }

  if (btnRefresh) {
    btnRefresh.addEventListener("click", () => {
      state.lastActionLog = "Đã làm mới trạng thái cây thư mục File Explorer.";
      renderExplorer();
    });
  }

  renderExplorer();
})();

/* =========================================================
   ===== BÀI 02: KHO 11 TÀI LIỆU KHOA HỌC & BIỂU ĐỒ F1 — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const listEl = document.getElementById("p2-paper-list");
  const cardEl = document.getElementById("p2-inspector-card");
  const countEl = document.getElementById("p2-result-count");
  const searchInput = document.getElementById("p2-search-input");
  const harvardListEl = document.getElementById("p2-harvard-list");

  if (!listEl || !cardEl) return;

  const papers = [
    {
      id: 1,
      authors: "Branco, P., Torgo, L. & Ribeiro, R.P. (2016)",
      title: "A survey of predictive modeling on imbalanced domains",
      journal: "ACM Computing Surveys, 49(2), Article 31",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["smote", "metric"],
      method: "Tổng quan phân loại và hồi quy mất cân bằng, hệ thống hóa cách đánh giá và xử lý dữ liệu hiếm.",
      pros: "Đưa ra hệ thống thuật ngữ và phân biệt rõ quy trình tiền xử lý, mô hình và hậu xử lý.",
      cons: "Không cung cấp thí nghiệm thống nhất để xếp hạng kỹ thuật ở mọi miền dữ liệu.",
      value: "Mở rộng vấn đề ngoài phân loại nhị phân; giúp đặt tiêu chí chọn nguồn và chỉ số.",
      doi: "https://doi.org/10.1145/2907070",
      harvard: "Branco, P., Torgo, L. and Ribeiro, R.P. (2016) ‘A survey of predictive modeling on imbalanced domains’, ACM Computing Surveys, 49(2), Article 31."
    },
    {
      id: 2,
      authors: "Buda, M., Maki, A. & Mazurowski, M.A. (2018)",
      title: "A systematic study of the class imbalance problem in convolutional neural networks",
      journal: "Neural Networks, 106, pp. 249–259",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["smote"],
      method: "Thực nghiệm CNN trên MNIST, CIFAR-10 và ImageNet; so sánh lấy mẫu, huấn luyện hai giai đoạn và hiệu chỉnh ngưỡng.",
      pros: "Kiểm tra cả bài toán học sâu và xem xét nhiều mức độ lệch lớp khác nhau.",
      cons: "Chỉ tập trung dữ liệu ảnh; ROC-AUC đa lớp không thay thế được AUPRC cho lớp hiếm.",
      value: "Chỉ ra hiệu quả phương pháp phụ thuộc cấu trúc mô hình và độ phức tạp tập dữ liệu.",
      doi: "https://doi.org/10.1016/j.neunet.2018.07.011",
      harvard: "Buda, M., Maki, A. and Mazurowski, M.A. (2018) ‘A systematic study of the class imbalance problem in convolutional neural networks’, Neural Networks, 106, pp. 249–259."
    },
    {
      id: 3,
      authors: "Chawla, N.V., Bowyer, K.W., Hall, L.O. & Kegelmeyer, W.P. (2002)",
      title: "SMOTE: Synthetic minority over-sampling technique",
      journal: "Journal of Artificial Intelligence Research (JAIR), 16, pp. 321–357",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["smote"],
      method: "Đề xuất nội suy k-láng giềng gần nhất để tạo mẫu thiểu số tổng hợp; đối chiếu ROC/AUC với undersampling và điều chỉnh chi phí.",
      pros: "Mô tả thuật toán gốc rõ ràng; có đường cong ROC và kiểm chứng trên nhiều bộ phân loại.",
      cons: "Bối cảnh năm 2002, chưa giải quyết trọn vẹn nhiễu đa chiều và nguy cơ rò rỉ tiền xử lý hiện đại.",
      value: "Nguồn nền tảng gốc để lý giải cơ chế và rủi ro nhân bản/tổng hợp dữ liệu.",
      doi: "https://doi.org/10.1613/jair.953",
      harvard: "Chawla, N.V., Bowyer, K.W., Hall, L.O. and Kegelmeyer, W.P. (2002) ‘SMOTE: Synthetic minority over-sampling technique’, Journal of Artificial Intelligence Research, 16, pp. 321–357."
    },
    {
      id: 4,
      authors: "Fernández, A., García, S., Herrera, F. & Chawla, N.V. (2018)",
      title: "SMOTE for learning from imbalanced data: Progress and challenges, marking the 15-year anniversary",
      journal: "Journal of Artificial Intelligence Research (JAIR), 61, pp. 863–905",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["smote"],
      method: "Tổng quan tiến hóa 15 năm của SMOTE và các biến thể theo dòng thời gian, đa nhãn và dữ liệu lớn (Big Data).",
      pros: "Bao quát toàn diện ứng dụng và hạn chế, truy nguyên trực tiếp từ công trình gốc.",
      cons: "Tập trung chủ yếu vào họ SMOTE; không phải phép đo hiệu quả thống nhất của mọi biến thể.",
      value: "Xác định các giới hạn nghiên cứu còn mở, tạo cơ sở đối chiếu thuật toán truyền thống với biến thể.",
      doi: "https://doi.org/10.1613/jair.1.11192",
      harvard: "Fernández, A., García, S., Herrera, F. and Chawla, N.V. (2018) ‘SMOTE for learning from imbalanced data: Progress and challenges, marking the 15-year anniversary’, Journal of Artificial Intelligence Research, 61, pp. 863–905."
    },
    {
      id: 5,
      authors: "Guo, H., Li, Y., Shang, J., Gu, M., Huang, Y. & Gong, B. (2017)",
      title: "Learning from class-imbalanced data: Review of methods and applications",
      journal: "Expert Systems with Applications, 73, pp. 220–239",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["smote", "metric"],
      method: "Tổng quan quy mô lớn các nghiên cứu hiếm lớp và khảo sát 162 nghiên cứu ứng dụng trong 13 miền thực tiễn.",
      pros: "Bao trùm cả kỹ thuật lẫn ứng dụng thực tế, đối chiếu trên nhiều loại hình dữ liệu.",
      cons: "Các ứng dụng dị biệt về nhãn, chỉ số và chất lượng đánh giá nên không gộp hiệu ứng thống kê.",
      value: "Chứng minh tính liên ngành; hỗ trợ phân loại năng lực chuyển giao của nguồn tài liệu.",
      doi: "https://doi.org/10.1016/j.eswa.2016.12.035",
      harvard: "Guo, H., Li, Y., Shang, J., Gu, M., Huang, Y. and Gong, B. (2017) ‘Learning from class-imbalanced data: Review of methods and applications’, Expert Systems with Applications, 73, pp. 220–239."
    },
    {
      id: 6,
      authors: "He, H. & Garcia, E.A. (2009)",
      title: "Learning from imbalanced data",
      journal: "IEEE Transactions on Knowledge and Data Engineering (TKDE), 21(9), pp. 1263–1284",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["metric", "smote"],
      method: "Tổng quan lý thuyết về bản chất lệch phân phối, thiết kế thuật toán nhạy chi phí và thước đo đánh giá.",
      pros: "Lập luận sắc bén về chi phí sai lầm và hạn chế của các chỉ số đánh giá truyền thống.",
      cons: "Xuất bản trước kỷ nguyên học sâu; thiếu thử nghiệm trên các kiến trúc mạng hiện đại.",
      value: "Làm rõ lý do Accuracy và lỗi tổng thể không đủ năng lực đánh giá lớp thiểu số.",
      doi: "https://doi.org/10.1109/TKDE.2008.239",
      harvard: "He, H. and Garcia, E.A. (2009) ‘Learning from imbalanced data’, IEEE Transactions on Knowledge and Data Engineering, 21(9), pp. 1263–1284."
    },
    {
      id: 7,
      authors: "Japkowicz, N. & Stephen, S. (2002)",
      title: "The class imbalance problem: A systematic study",
      journal: "Intelligent Data Analysis, 6(5), pp. 429–449",
      rating: "Cao",
      ratingKey: "high",
      tags: ["overlap"],
      method: "Thử nghiệm có kiểm soát mối quan hệ giữa kích thước mẫu, độ phức tạp khái niệm và tỷ lệ mất cân bằng.",
      pros: "Cô lập từng yếu tố gây khó học thay vì chỉ so sánh bề mặt giữa các thuật toán.",
      cons: "Các thuật toán và tập dữ liệu benchmark ra đời sớm, tính hiện đại có giới hạn.",
      value: "Cảnh báo không thể quy mọi sự suy giảm hiệu năng vào tỷ lệ lớp một cách đơn tuyến.",
      doi: "https://doi.org/10.3233/IDA-2002-6504",
      harvard: "Japkowicz, N. and Stephen, S. (2002) ‘The class imbalance problem: A systematic study’, Intelligent Data Analysis, 6(5), pp. 429–449."
    },
    {
      id: 8,
      authors: "Kaya, S. & Ünlü, R. (2026)",
      title: "Overlap mitigation versus classifier selection in imbalanced classification: A dual-baseline analysis",
      journal: "Applied Sciences, 16(14), Article 6905",
      rating: "Cao",
      ratingKey: "high",
      tags: ["overlap", "smote"],
      method: "So sánh 11 biện pháp xử lý trên 58 tập KEEL và 10 bộ phân loại (6.960 cấu hình) theo hai đường cơ sở so sánh.",
      pros: "Bảng dữ liệu công khai, có mã phân tích, số lượng cấu hình lớn và biểu đồ F1 truy xuất được.",
      cons: "Chuẩn hóa trước khi chia fold tiềm ẩn nguy cơ rò rỉ thông tin; chỉ xét bài toán nhị phân mẫu nhỏ.",
      value: "Minh họa sai lệch kết luận nếu chỉ so kỹ thuật xử lý với chính mô hình yếu ban đầu.",
      doi: "https://doi.org/10.3390/app16146905",
      harvard: "Kaya, S. and Ünlü, R. (2026) ‘Overlap mitigation versus classifier selection in imbalanced classification: A dual-baseline analysis’, Applied Sciences, 16(14), Article 6905."
    },
    {
      id: 9,
      authors: "Krawczyk, B. (2016)",
      title: "Learning from imbalanced data: Open challenges and future directions",
      journal: "Progress in Artificial Intelligence (Springer), 5(4), pp. 221–232",
      rating: "Cao",
      ratingKey: "high",
      tags: ["overlap"],
      method: "Tổng quan phản biện về mất cân bằng đa lớp, luồng dữ liệu (Data Streams) và học trên dữ liệu lớn.",
      pros: "Đặt ra các vấn đề mở định hướng nghiên cứu sâu, không quá lệ thuộc vào họ SMOTE.",
      cons: "Không cung cấp thiết kế thực nghiệm so sánh lặp lại định lượng giữa các kỹ thuật.",
      value: "Định vị khoảng trống nghiên cứu về trôi dạt khái niệm (Concept Drift) và tính khái quát.",
      doi: "https://doi.org/10.1007/s13748-016-0094-0",
      harvard: "Krawczyk, B. (2016) ‘Learning from imbalanced data: Open challenges and future directions’, Progress in Artificial Intelligence, 5(4), pp. 221–232."
    },
    {
      id: 10,
      authors: "López, V., Fernández, A., García, S., Palade, V. & Herrera, F. (2013)",
      title: "An insight into classification with imbalanced data: Empirical results and current trends on using data intrinsic characteristics",
      journal: "Information Sciences (Elsevier), 250, pp. 113–141",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["overlap"],
      method: "Thử nghiệm nhiều họ thuật toán; phân tích nhiễu, chồng lấn lớp (Class Overlap), tập con nhỏ và dịch chuyển dữ liệu.",
      pros: "Phân biệt rạch ròi vai trò của chồng lấn ranh giới và số lượng mẫu ít, nêu rõ bối cảnh đánh giá.",
      cons: "Chưa bao quát các kiến trúc Transformer/học sâu và dữ liệu dịch chuyển hiện đại.",
      value: "Cung cấp khung phân tích theo độ khó nội tại dữ liệu thay vì chỉ đếm tỷ lệ mất cân bằng.",
      doi: "https://doi.org/10.1016/j.ins.2013.07.007",
      harvard: "López, V., Fernández, A., García, S., Palade, V. and Herrera, F. (2013) ‘An insight into classification with imbalanced data: Empirical results and current trends on using data intrinsic characteristics’, Information Sciences, 250, pp. 113–141."
    },
    {
      id: 11,
      authors: "Saito, T. & Rehmsmeier, M. (2015)",
      title: "The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets",
      journal: "PLOS ONE, 10(3), e0118432",
      rating: "Rất cao",
      ratingKey: "very-high",
      tags: ["metric"],
      method: "Phân tích toán học và mô phỏng đối chiếu đường cong ROC với Precision–Recall khi tỷ lệ lớp dương thay đổi.",
      pros: "Làm rõ cơ chế ROC-AUC có thể tạo cảm giác lạc quan giả tạo khi Precision thực tế rất thấp.",
      cons: "Ví dụ minh họa tập trung vào phân loại nhị phân; không phải khuyến nghị chọn mô hình cụ thể.",
      value: "Là căn cứ bắt buộc báo cáo PR-AUC, Precision và Recall theo đúng lớp hiếm.",
      doi: "https://doi.org/10.1371/journal.pone.0118432",
      harvard: "Saito, T. and Rehmsmeier, M. (2015) ‘The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets’, PLOS ONE, 10(3), e0118432."
    }
  ];

  let activeFilter = "all";
  let searchQuery = "";
  let selectedId = 8; // Mặc định chọn nghiên cứu mới nhất Kaya & Ünlü (2026)

  function getFilteredPapers() {
    return papers.filter((p) => {
      const matchFilter =
        activeFilter === "all" ||
        activeFilter === p.ratingKey ||
        p.tags.includes(activeFilter);

      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.authors.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.journal.toLowerCase().includes(q) ||
        p.method.toLowerCase().includes(q);

      return matchFilter && matchSearch;
    });
  }

  function renderPapers() {
    const filtered = getFilteredPapers();
    if (countEl) {
      countEl.textContent = `HIỂN THỊ ${filtered.length} / 11 CÔNG TRÌNH BÌNH DUYỆT`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `<li class="p2-paper-item">Không tìm thấy công trình khớp với từ khóa "${searchQuery}". Hãy thử từ khóa khác.</li>`;
      return;
    }

    if (!filtered.some((p) => p.id === selectedId)) {
      selectedId = filtered[0].id;
    }

    const current = filtered.find((p) => p.id === selectedId) || filtered[0];

    listEl.innerHTML = filtered
      .map((p) => {
        const isSel = p.id === current.id ? "is-selected" : "";
        return `
          <li class="p2-paper-item ${isSel}" data-id="${p.id}">
            <div class="p2-paper-item-top">
              <span>#${String(p.id).padStart(2, "0")} • ${p.authors}</span>
              <span class="p2-rating-pill">${p.rating}</span>
            </div>
            <div class="p2-paper-item-title">${p.title}</div>
          </li>
        `;
      })
      .join("");

    cardEl.innerHTML = `
      <div>
        <div class="p2-insp-head">
          <span class="p2-insp-journal">${current.journal}</span>
          <span class="p2-insp-grade">MỨC ĐÁNH GIÁ: ${current.rating.toUpperCase()}</span>
        </div>
        <h3 class="p2-insp-title">${current.title}</h3>
        <div class="p2-insp-author">${current.authors}</div>

        <div class="p2-insp-blocks" style="margin-top: 16px;">
          <div class="p2-insp-row">
            <strong>Phương pháp &amp; Nội dung chính</strong>
            ${current.method}
          </div>
          <div class="p2-insp-row">
            <strong>Ưu điểm bằng chứng</strong>
            ${current.pros}
          </div>
          <div class="p2-insp-row">
            <strong>Hạn chế &amp; Giới hạn ngoại suy</strong>
            ${current.cons}
          </div>
          <div class="p2-insp-row">
            <strong>Giá trị đóng góp cho chuyên đề</strong>
            ${current.value}
          </div>
        </div>
      </div>

      <div class="p2-insp-foot">
        <a href="${current.doi}" target="_blank" rel="noopener" class="p2-doi-link">Mở nguồn gốc DOI: ${current.doi} ↗</a>
      </div>
    `;

    listEl.querySelectorAll(".p2-paper-item").forEach((item) => {
      item.addEventListener("click", () => {
        selectedId = parseInt(item.dataset.id, 10);
        renderPapers();
      });
    });
  }

  // Render danh mục trích dẫn Harvard ở Phần IV
  if (harvardListEl) {
    harvardListEl.innerHTML = papers
      .map(
        (p) => `
        <div class="p2-harvard-item">
          <div class="p2-harvard-text">
            <strong>[${String(p.id).padStart(2, "0")}]</strong> ${p.harvard}
            Available at: <a href="${p.doi}" target="_blank" rel="noopener">${p.doi}</a>
          </div>
          <button type="button" class="p2-copy-cite-btn" data-cite="${p.harvard} Available at: ${p.doi}">
            Sao chép trích dẫn
          </button>
        </div>
      `
      )
      .join("");

    harvardListEl.querySelectorAll(".p2-copy-cite-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.dataset.cite);
        const oldText = btn.textContent;
        btn.textContent = "Đã sao chép ✓";
        setTimeout(() => (btn.textContent = oldText), 1600);
      });
    });
  }

  // Gắn sự kiện lọc và tìm kiếm
  document.querySelectorAll(".p2-filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".p2-filter-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeFilter = chip.dataset.qfilter;
      renderPapers();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderPapers();
    });
  }

  // Điều khiển chế độ hiển thị Biểu đồ F1 Kaya & Ünlü (2026)
  const modeBtns = document.querySelectorAll(".p2-mode-btn");
  const barCols = document.querySelectorAll(".p2-bar-col");
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const mode = btn.dataset.chartMode;
      barCols.forEach((col) => {
        const show = mode === "both" || col.dataset.series === mode;
        col.classList.toggle("is-hidden", !show);
      });
    });
  });

  renderPapers();
})();

/* =========================================================
   ===== BÀI 03: PHÒNG THÍ NGHIỆM PROMPT LAB — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const labBody = document.getElementById("p3-lab-body");
  if (!labBody) return;

  const promptData = [
    {
      taskName: "Tác vụ 01: Phân tích Dữ liệu Khám phá (EDA) & Tiền xử lý",
      levels: {
        basic: {
          tech: "PROMPT CƠ BẢN • ĐƠN GIẢN, NGẮN GỌN",
          prompt: `"Hãy tóm tắt tập dữ liệu này giúp tôi."`,
          outTitle: "Báo cáo tóm tắt tập dữ liệu bán hàng (Sơ lược)",
          outSummary:
            "AI chỉ liệt kê các chỉ số tổng quan bề mặt (Tổng số đơn hàng: 5, Tổng số sản phẩm: 12, Tổng doanh thu: 11.985.000đ, Khách hàng: 5) mà chưa đi sâu vào phân phối xác suất hay xử lý dữ liệu khuyết thiếu.",
          highlights: [
            "Ưu điểm: Phản hồi nhanh, dễ đọc đối với bảng nhỏ.",
            "Hạn chế: Thiếu chiều sâu kỹ thuật, chưa chỉ ra rủi ro nhiễu, ngoại lai hoặc hướng chuẩn bị dữ liệu cho học máy."
          ]
        },
        improved: {
          tech: "PROMPT CẢI TIẾN • CHI TIẾT, CÓ CẤU TRÚC",
          prompt: `"Hãy tóm tắt quá trình tiền xử lý dữ liệu bao gồm: Xử lý missing values, chuẩn hóa dữ liệu (Normalization), phát hiện ngoại lai (Outliers) và các phương pháp trực quan hóa."`,
          outTitle: "Tóm tắt quy trình Tiền xử lý Dữ liệu (Data Preprocessing)",
          outSummary:
            "AI hệ thống hóa đầy đủ 4 nhóm kỹ thuật tiền xử lý gồm nhận diện giá trị khuyết thiếu (NULL, NaN) cùng phương pháp xóa dòng (Deletion) hoặc điền giá trị thay thế, chuẩn hóa thang đo và kiểm tra ngoại lai.",
          highlights: [
            "Cải thiện: Đã tách bạch rõ khái niệm, cách thực hiện và điều kiện áp dụng cho từng bước làm sạch.",
            "Điểm còn thiếu: Chưa gắn kết với bối cảnh bài toán kinh doanh hoặc rủi ro mất cân bằng lớp."
          ]
        },
        advanced: {
          tech: "PROMPT NÂNG CAO • ROLE + CHAIN-OF-THOUGHT + CONSTRAINTS",
          prompt: `"Bạn là Kỹ sư Dữ liệu Trưởng kiêm Chuyên gia Khai phá Dữ liệu. Hãy phân tích quy trình Tiền xử lý Dữ liệu và Khám phá (EDA) cho một tập dữ liệu khách hàng thương mại điện tử theo tư duy từng bước (Chain-of-Thought):
1. Khung lý thuyết chủ đạo: Đánh giá phân phối xác suất và phương pháp luận làm sạch dữ liệu.
2. Bảng đối chiếu đặc trưng: So sánh phương pháp xử lý giá trị khuyết thiếu giữa Imputation (điền khuyết) và Drop (xóa bỏ) theo tác động đến mô hình.
3. Bài tập tình huống thực tế: Xử lý tập dữ liệu mất cân bằng lớp (Imbalanced Dataset) trong bài toán dự báo gian lận thẻ tín dụng.
4. Giá trị ứng dụng thực tiễn: 3 chiến lược tối ưu hóa đặc trưng (Feature Engineering) dành cho Data Scientist."`,
          outTitle: "Phân tích Quy trình Tiền xử lý & EDA (Data Engineering Briefing)",
          outSummary:
            "AI vận hành theo tư duy từng bước: thiết lập khung lý thuyết đánh giá phân phối, lập bảng đối chiếu tác động của Imputation vs. Drop lên phương sai mô hình, giải quyết bài toán mất cân bằng lớp trong gian lận thẻ tín dụng và đề xuất 3 chiến lược Feature Engineering.",
          highlights: [
            "Định hình vai trò Kỹ sư Dữ liệu Trưởng giúp thuật ngữ chuẩn xác theo thực tiễn ngành.",
            "Ràng buộc đầu ra 4 phần rõ ràng, sẵn sàng áp dụng trực tiếp vào quy trình tiền xử lý."
          ]
        }
      }
    },
    {
      taskName: "Tác vụ 02: Tối ưu hóa Cú pháp Lập trình & Sửa lỗi Mã nguồn",
      levels: {
        basic: {
          tech: "PROMPT CƠ BẢN • ĐƠN GIẢN, NGẮN GỌN",
          prompt: `"Lỗi cú pháp trong Python là gì?"`,
          outTitle: "Định nghĩa Syntax Error & Các lỗi cơ bản",
          outSummary:
            "AI giải thích khái niệm Syntax Error ở mức nhập môn kèm 5 ví dụ cơ bản (thiếu dấu hai chấm :, thiếu dấu ngoặc, sai dấu nháy, sai khai báo hàm def và thụt lề không đúng).",
          highlights: [
            "Ưu điểm: Dễ hiểu cho người mới bắt đầu làm quen Python.",
            "Hạn chế: Chưa đề cập tới các lỗi đặc thù khi thao tác DataFrame trong thư viện Pandas."
          ]
        },
        improved: {
          tech: "PROMPT CẢI TIẾN • CHI TIẾT, CÓ CẤU TRÚC",
          prompt: `"Hãy giải thích lỗi liên quan đến việc tham chiếu biến sai vị trí hoặc lỗi cú pháp trong Pandas, nguyên nhân và 3 phương pháp sửa lỗi kèm ví dụ minh họa."`,
          outTitle: "Xử lý lỗi tham chiếu & cú pháp trong Pandas DataFrame",
          outSummary:
            "AI phân tích nguyên nhân truy cập sai tên cột, sai chỉ số hàng hoặc dùng biến chưa định nghĩa trên DataFrame mẫu (Product: Laptop, Phone, Tablet) kèm 3 hướng khắc phục.",
          highlights: [
            "Cải thiện: Đã đi vào ngữ cảnh thư viện Pandas với đoạn mã thực nghiệm cụ thể.",
            "Điểm còn thiếu: Chưa phân tích sâu lỗi ngầm SettingWithCopyWarning và tối ưu hiệu năng."
          ]
        },
        advanced: {
          tech: "PROMPT NÂNG CAO • ROLE-PLAYING + FEW-SHOT + FRAMEWORK",
          prompt: `"Bạn là Chuyên gia Kiến trúc Dữ liệu kiêm Code Reviewer cao cấp. Hãy giải thích chuyên sâu hiện tượng lỗi cú pháp và tham chiếu không hợp lệ ('Dangling/Misplaced Object References') trong mã nguồn Python/Pandas khi xử lý dữ liệu lớn theo phương pháp Few-Shot Learning:
1. Cơ sở Cú pháp học Dữ liệu: Phân tích mối quan hệ giữa biến tham chiếu (Dataframe Reference) và bộ nhớ thực thi trong môi trường Python.
2. Bảng phân biệt lỗi cú pháp: So sánh sự khác biệt giữa lỗi ngoại lệ cú pháp (SyntaxError) và lỗi logic dữ liệu ngầm (SettingWithCopyWarning trong Pandas).
3. Bộ ví dụ đối sánh thực tế (Few-Shot Examples): Đưa ra 3 đoạn mã nguồn xử lý dữ liệu chứa lỗi phổ biến kèm phân tích nguyên nhân và 2 phương án viết lại tối ưu hiệu suất.
4. Nguyên tắc lập trình sạch (Coding Guidelines): Bảng quy tắc kiểm tra nhanh (Checklist) dành cho sinh viên khoa học dữ liệu khi viết code phân tích."`,
          outTitle: "Phân tích Chuyên sâu Lỗi Cú pháp & Tham chiếu trong Python/Pandas",
          outSummary:
            "Dưới góc nhìn Code Reviewer cao cấp, AI bóc tách cơ chế tham chiếu bộ nhớ trên DataFrame, phân biệt rạch ròi SyntaxError với cảnh báo logic ngầm SettingWithCopyWarning, cung cấp 3 cặp mã đối sánh Few-Shot và Checklist kiểm tra mã nguồn sạch.",
          highlights: [
            "Áp dụng Few-Shot Learning giúp đối chiếu trực quan giữa mã lỗi và mã tối ưu hóa hiệu suất.",
            "Cung cấp bộ Checklist thực hành dùng ngay khi viết notebook phân tích dữ liệu."
          ]
        }
      }
    },
    {
      taskName: "Tác vụ 03: Xây dựng Ngân hàng Đề thi Học phần Khoa học Dữ liệu",
      levels: {
        basic: {
          tech: "PROMPT CƠ BẢN • ĐƠN GIẢN, NGẮN GỌN",
          prompt: `"Tạo câu hỏi trắc nghiệm ôn thi môn Khoa học dữ liệu."`,
          outTitle: "Bộ 10 câu hỏi trắc nghiệm ôn tập tổng hợp",
          outSummary:
            "AI tạo ngẫu nhiên 10 câu hỏi trắc nghiệm kiến thức đại cương (ví dụ nhận biết SyntaxError trong Python) ở mức độ cơ bản, chưa có bài tập tình huống mô hình hóa.",
          highlights: [
            "Ưu điểm: Khởi tạo nhanh câu hỏi kiểm tra trí nhớ thuật ngữ.",
            "Hạn chế: Độ khó đồng đều, chưa phân tầng năng lực tư duy và thiếu bài toán thực tế."
          ]
        },
        improved: {
          tech: "PROMPT CẢI TIẾN • CHI TIẾT, CÓ CẤU TRÚC",
          prompt: `"Hãy tạo 5 câu hỏi trắc nghiệm về học máy (Machine Learning algorithms, Evaluation metrics) có 4 lựa chọn kèm đáp án và 1 bài tập tình huống xây dựng mô hình dự báo."`,
          outTitle: "Bộ câu hỏi ôn tập Machine Learning & Tình huống dự báo",
          outSummary:
            "AI biên soạn 5 câu hỏi trắc nghiệm 4 lựa chọn về thuật toán Supervised Learning và thước đo đánh giá, đi kèm 1 bài tập tình huống xây dựng mô hình dự báo.",
          highlights: [
            "Cải thiện: Đã giới hạn đúng phạm vi thuật toán học máy và bổ sung bài tập vận dụng.",
            "Điểm còn thiếu: Chưa chuẩn hóa cấu trúc báo cáo dự án và phân tích toán học từng phương án."
          ]
        },
        advanced: {
          tech: "PROMPT NÂNG CAO • ROLE-PLAYING + CASE STUDY + BLOOM",
          prompt: `"Bạn là Chủ tịch Hội đồng Khảo thí Khoa học Dữ liệu kiêm Chuyên gia Trí tuệ Nhân tạo. Hãy xây dựng bộ công cụ ôn tập và đánh giá năng lực gồm 2 phần cho học phần Học máy và Khoa học Dữ liệu:
Phần 1: 5 câu hỏi trắc nghiệm phân loại theo thang Bloom (từ Nhận biết thuật toán phân loại đến Phân tích hiện tượng Overfitting/Underfitting qua các chỉ số ROC-AUC). Mỗi câu gồm 4 phương án, chỉ ra đáp án đúng và phân tích bản chất toán học chi tiết.
Phần 2: 1 bài tập tình huống xây dựng mô hình học máy dự báo giá nhà hoặc phân khúc khách hàng thực tế. Yêu cầu định hướng lời giải chi tiết áp dụng Lý thuyết Đánh giá Mô hình (Evaluation Framework), cung cấp cấu trúc báo cáo giải pháp dữ liệu (Data Science Project Report) chuẩn mực và phân tích độ đo hiệu năng."`,
          outTitle: "Bộ Công cụ Ôn tập & Đánh giá Năng lực chuẩn Khảo thí",
          outSummary:
            "AI xây dựng đề thi 2 phần chuẩn mực: (1) 5 câu hỏi phân tầng rõ từ Nhận biết đến Phân tích Overfitting/Underfitting qua ROC-AUC kèm giải thích bản chất toán học; (2) Tình huống dự báo giá nhà áp dụng Evaluation Framework và khung cấu trúc Data Science Project Report.",
          highlights: [
            "Phân hóa chính xác theo thang nhận thức Bloom, phù hợp chuẩn đánh giá đại học.",
            "Gắn kết lý thuyết độ đo hiệu năng với quy trình báo cáo dự án dữ liệu hoàn chỉnh."
          ]
        }
      }
    }
  ];

  let currentTask = 0;
  let currentLevel = "basic";

  function renderPromptLab() {
    const taskObj = promptData[currentTask];
    const data = taskObj.levels[currentLevel];

    labBody.innerHTML = `
      <div class="p3-prompt-pane">
        <div>
          <div class="p3-pane-top">
            <span class="p3-tech-tag">${data.tech}</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; opacity: 0.75;">INPUT PROMPT</span>
          </div>
          <div class="p3-prompt-text" style="margin-top: 14px;">${data.prompt}</div>
        </div>
        <button type="button" class="p3-copy-prompt-btn" id="p3-copy-btn">Sao chép câu lệnh Prompt</button>
      </div>

      <div class="p3-output-pane">
        <div>
          <div class="p3-pane-top">
            <span style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent-red);">${taskObj.taskName}</span>
            <span style="font-family: var(--font-mono); font-size: 11.5px; font-weight: 700;">CHATGPT OUTPUT</span>
          </div>
          <h3 class="p3-output-title" style="margin-top: 14px;">${data.outTitle}</h3>
          <p class="p3-output-body">${data.outSummary}</p>
          <ul class="p3-output-list">
            ${data.highlights.map((item) => `<li><strong>•</strong> ${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById("p3-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(data.prompt);
        copyBtn.textContent = "Đã sao chép Prompt ✓";
        setTimeout(() => (copyBtn.textContent = "Sao chép câu lệnh Prompt"), 1600);
      });
    }
  }

  document.querySelectorAll(".p3-task-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".p3-task-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentTask = parseInt(btn.dataset.task, 10);
      renderPromptLab();
    });
  });

  document.querySelectorAll(".p3-level-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".p3-level-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentLevel = btn.dataset.level;
      renderPromptLab();
    });
  });

  renderPromptLab();
})();

/* =========================================================
   ===== BÀI 04: KHÔNG GIAN CỘNG TÁC NHÓM 3 — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const wsBody = document.getElementById("p4-ws-body");
  if (!wsBody) return;

  const views = {
    trello: `
      <div class="win-pane-label">BẢNG TRELLO: NMCNS – PHÂN TÍCH THÓI QUEN HỌC TẬP CỦA SINH VIÊN (NHÓM 3)</div>
      <div class="p4-kanban-grid">
        <div class="p4-kanban-col">
          <div class="p4-col-head"><span>CẦN LÀM &amp; KẾ HOẠCH</span><span>2 THẺ</span></div>
          <div class="p4-kcard">
            <span class="p4-kcard-badge">MỐC 01 • 09/11</span>
            <h4>Chốt bộ câu hỏi khảo sát</h4>
            <div class="p4-kcard-meta">Hạn: 09/11/2026 20:00 • Đã rà soát câu hỏi khung giờ tự học</div>
          </div>
          <div class="p4-kcard">
            <span class="p4-kcard-badge">MỐC 02 • 10/11</span>
            <h4>Thu thập phản hồi khảo sát</h4>
            <div class="p4-kcard-meta">Đính kèm link thư mục Google Drive dùng chung của nhóm</div>
          </div>
        </div>

        <div class="p4-kanban-col">
          <div class="p4-col-head"><span>ĐANG LÀM (VAI TRÒ CÁ NHÂN)</span><span>2 THẺ</span></div>
          <div class="p4-kcard" style="border-color: var(--accent-red);">
            <span class="p4-kcard-badge">MỐC 03 • @lengaily</span>
            <h4>Kiểm tra và làm sạch dữ liệu</h4>
            <div class="p4-kcard-meta">Phụ trách: Lê Ngải Ly • Loại bản ghi trùng, đánh dấu ô trống</div>
          </div>
          <div class="p4-kcard">
            <span class="p4-kcard-badge">MỐC 04 • 12/11</span>
            <h4>Vẽ biểu đồ và nhận xét kết quả</h4>
            <div class="p4-kcard-meta">Hạn: 12/11/2026 20:00 • Đối chiếu trung vị giờ học &amp; biểu đồ cột</div>
          </div>
        </div>

        <div class="p4-kanban-col">
          <div class="p4-col-head"><span>HOÀN THÀNH &amp; BÀN GIAO</span><span>2 THẺ</span></div>
          <div class="p4-kcard">
            <span class="p4-kcard-badge">MỐC 05 • 13/11</span>
            <h4>Viết và rà soát báo cáo nhóm</h4>
            <div class="p4-kcard-meta">Kiểm tra chéo toàn bộ nội dung trên Google Docs</div>
          </div>
          <div class="p4-kcard">
            <span class="p4-kcard-badge">MỐC 06 • 14/11</span>
            <h4>Hoàn thiện báo cáo cá nhân</h4>
            <div class="p4-kcard-meta">Bàn giao báo cáo đầy đủ 8 minh chứng vận hành công cụ</div>
          </div>
        </div>
      </div>
    `,
    docs: `
      <div class="win-pane-label">GOOGLE DOCS: KẾ HOẠCH DỰ ÁN VÀ CÂU HỎI KHẢO SÁT — VERSION HISTORY &amp; COMMENTS</div>
      <div class="p4-split-pane">
        <div class="p4-doc-sheet">
          <div style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent-red);">
            TÀI LIỆU CỘNG TÁC • TÁC GIẢ CHỈNH SỬA: LE NGAI LY
          </div>
          <h3 style="font-family: var(--font-display); font-size: 30px; text-transform: uppercase;">
            Phương pháp khảo sát &amp; Bảng câu hỏi đề xuất
          </h3>
          <div class="p4-doc-highlight">
            <strong>1. Đối tượng và cách lấy mẫu:</strong> Khảo sát hướng đến sinh viên đang theo học đại học. Nhóm dự kiến mời sinh viên thuộc nhiều năm học tham gia tự nguyện qua các kênh lớp học có sẵn; chỉ thu thập mã phản hồi, không ghi họ tên hay mã sinh viên.
          </div>
          <div class="p4-doc-highlight">
            <strong>2. Thông tin cần thu thập:</strong> Số ngày và tổng số giờ tự học trong 7 ngày gần nhất, khung giờ tự học thường xuyên, phương pháp ôn tập chính và mức độ tập trung tự đánh giá theo thang 1–5.
          </div>
        </div>

        <div class="p4-side-panel">
          <div style="font-family: var(--font-mono); font-size: 11.5px; font-weight: 700; color: #ff8c66;">
            NHẬT KÝ BÌNH LUẬN &amp; PHIÊN BẢN (LE NGAI LY)
          </div>
          <div class="p4-comment-box">
            <strong>💬 Bình luận 1 (20:40, 14/11):</strong>
            “Mình nghĩ nhóm nên chia sẻ khảo sát cho vài lớp ở các năm khác nhau để phản hồi không tập trung quá nhiều vào một năm học.”
          </div>
          <div class="p4-comment-box">
            <strong>💬 Bình luận 2 (20:40, 14/11):</strong>
            “Nếu có bạn học vào cả buổi chiều lẫn buổi tối, nhóm mình nên cho chọn nhiều khung giờ hay yêu cầu chọn khung giờ học thường xuyên nhất để dễ tổng hợp nhỉ?”
          </div>
          <div class="p4-comment-box">
            <strong>🕒 Version History:</strong>
            Ghi nhận đầy đủ các mốc chỉnh sửa liên tục từ 11/11 đến 15/11 bởi tài khoản <em>Le Ngai Ly</em>.
          </div>
        </div>
      </div>
    `,
    drive: `
      <div class="win-pane-label">GOOGLE DRIVE: CÂY THƯ MỤC 2 CẤP &amp; PHÂN QUYỀN TRUY CẬP AN TOÀN</div>
      <div class="p4-split-pane">
        <div class="p4-doc-sheet">
          <div style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent-red);">
            DRIVE CỦA TÔI &gt; NMCNS – PHÂN TÍCH THÓI QUEN HỌC TẬP CỦA SINH VIÊN
          </div>
          <div class="p4-doc-highlight">
            <strong>📁 01 – Tài liệu làm việc nhóm:</strong> Lưu trữ tệp <em>“Kế hoạch dự án và câu hỏi khảo sát”</em> để cả nhóm tra cứu thống nhất.
          </div>
          <div class="p4-doc-highlight">
            <strong>📁 02 – Dữ liệu và biểu đồ:</strong> Lưu danh sách phản hồi hợp lệ đã làm sạch và biểu đồ cột tổng hợp kết quả.
          </div>
          <div class="p4-doc-highlight">
            <strong>📁 03 – Báo cáo và minh chứng cá nhân:</strong> Không gian lưu trữ báo cáo cá nhân và ảnh chụp minh chứng từng thành viên.
          </div>
        </div>

        <div class="p4-side-panel">
          <div style="font-family: var(--font-mono); font-size: 11.5px; font-weight: 700; color: #ff8c66;">
            THIẾT LẬP BẢO MẬT &amp; PHÂN QUYỀN
          </div>
          <div class="p4-comment-box">
            <strong>🔒 Quyền truy cập chung: Chế độ Hạn chế</strong>
            Chỉ những người được cấp quyền trực tiếp trong danh sách mới có thể mở hoặc chỉnh sửa thư mục dự án.
          </div>
          <div class="p4-comment-box">
            <strong>👤 Chủ sở hữu: Le Ngai Ly (lengaily@gmail.com)</strong>
            Phân quyền chỉnh sửa riêng cho từng người phụ trách đầu việc và gắn link trực tiếp vào thẻ Trello để bàn giao chính xác.
          </div>
        </div>
      </div>
    `
  };

  function renderWorkspace(key) {
    wsBody.innerHTML = views[key] || views.trello;
  }

  document.querySelectorAll(".p4-ws-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".p4-ws-tab").forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      renderWorkspace(tab.dataset.ws);
    });
  });

  renderWorkspace("trello");
})();

/* =========================================================
   ===== BÀI 05 & BÀI 06 (GỘP CHUNG) — NỐI CUỐI script.js =====
========================================================= */
(function () {
  /* ---------- 1. Xưởng thực hành Prompt đa công cụ (Bài 05) ---------- */
  const studioBody = document.getElementById("p5-studio-body");
  if (studioBody) {
    const tools5 = {
      chatgpt: {
        badge: "CHATGPT (GPT-4O) • BIÊN TẬP VĂN BẢN CẢNH BÁO",
        prompt1:
          "Lượt 1: Đóng vai chuyên gia truyền thông an toàn thông tin tại Việt Nam, đề xuất cấu trúc Infographic khổ dọc 4 phần: Bức tranh rủi ro, 3 thủ đoạn lừa đảo công nghệ cao, Con số cảnh báo và Nguyên tắc 4 bước tự bảo vệ (mỗi ý dưới 18 từ).",
        prompt2:
          "Lượt 2 (Tinh chỉnh): Rút gọn toàn bộ văn bản thành cụm từ khóa hành động dưới 12 từ cho mỗi thẻ. Tách bạch: Tiêu đề thẻ (tối đa 5 từ), Dấu hiệu nhận diện (1 câu ngắn) và Hành động phòng tránh (bắt đầu bằng động từ mạnh).",
        humanEdit: [
          "Loại bỏ toàn bộ các con số thống kê ước đoán do AI tự suy diễn (hallucination).",
          "Tra cứu và thay thế bằng số liệu chính thức từ Cục An ninh mạng A05 (Bộ Công an) và Hiệp hội An ninh mạng Quốc gia (> 6.000 tỷ đồng thiệt hại).",
          "Bổ sung hướng dẫn liên hệ đường dây nóng tiếp nhận phản ánh lừa đảo của cơ quan chức năng."
        ]
      },
      firefly: {
        badge: "ADOBE FIREFLY • KHỞI TẠO ĐỒ HỌA VECTOR PHẲNG",
        prompt1:
          "Lượt 1 (Hero Illustration): Tạo hình minh họa phong cách đồ họa vector phẳng hiện đại về an ninh mạng. Trung tâm là chiếc khiên màu xanh dương đậm bảo vệ biểu tượng ổ khóa kỹ thuật số và người dùng, nền trắng tinh khiết, không chứa chữ viết.",
        prompt2:
          "Lượt 2 (Bộ 4 Biểu tượng): Thiết kế bộ 4 biểu tượng vector phẳng tối giản tách biệt trên nền trắng: (1) Cuộc gọi giả mạo Deepfake, (2) Bảo vệ mã khóa OTP, (3) Chặn đường dẫn độc hại, (4) Khiên bảo mật đám mây.",
        humanEdit: [
          "Chọn lọc phương án cân đối nhất trong 4 biến thể và loại bỏ chi tiết sóng điện tử thừa ở viền ngoài.",
          "Tách từng biểu tượng thành tệp riêng biệt, xóa hoàn toàn phông nền trắng để chuyển sang định dạng PNG trong suốt.",
          "Chỉnh sửa thủ công các nét nhỏ ở biểu tượng ổ khóa trước khi đưa vào dàn trang."
        ]
      },
      canva: {
        badge: "CANVA AI • DÀN TRANG LƯỚI 2 CỘT & BIỂU ĐỒ DỮ LIỆU",
        prompt1:
          "Lượt 1 (Magic Design): Thiết kế infographic khổ dọc (800×2000 px) chủ đề 'Bảo vệ dữ liệu cá nhân trong kỷ nguyên AI' gồm 4 tầng rõ ràng tích hợp chiếc khiên trung tâm và 4 biểu tượng đã tải lên.",
        prompt2:
          "Lượt 2 (Tinh chỉnh kỹ thuật): Áp dụng bảng màu tương phản cao, bổ sung biểu đồ cột & biểu đồ vòng tròn tỷ trọng 3 hình thức lừa đảo, chia phần 'Dấu hiệu nhận diện – Cách phòng tránh' thành lưới 2 cột đối xứng theo luồng đọc chữ Z.",
        humanEdit: [
          "Nhập trực tiếp số liệu thực tế vào biểu đồ (Lừa đảo tài chính 46%, Mạo danh cơ quan 32%, Đánh cắp MXH 22%).",
          "Căn chỉnh lại khoảng cách lề giữa các khối văn bản và kiểm tra lỗi hiển thị dấu tiếng Việt trên toàn bộ ấn phẩm.",
          "Đảm bảo tỷ trọng đóng góp sáng tạo cá nhân đạt 60% so với 40% hỗ trợ từ AI."
        ]
      }
    };

    function renderStudio5(key) {
      const item = tools5[key] || tools5.chatgpt;
      studioBody.innerHTML = `
        <div class="p3-prompt-pane">
          <div>
            <div class="p3-pane-top">
              <span class="p3-tech-tag">${item.badge}</span>
              <span style="font-family: var(--font-mono); font-size: 11px; opacity: 0.75;">ITERATIVE PROMPTS</span>
            </div>
            <div class="p3-prompt-text" style="margin-top: 14px;">${item.prompt1}\n\n${item.prompt2}</div>
          </div>
        </div>

        <div class="p3-output-pane">
          <div>
            <div class="p3-pane-top">
              <span style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent-red);">KIỂM CHỨNG &amp; BIÊN TẬP THỦ CÔNG (60%)</span>
              <span style="font-family: var(--font-mono); font-size: 11px; font-weight: 700;">HUMAN CONTROL</span>
            </div>
            <h3 class="p3-output-title" style="margin-top: 14px;">Can thiệp chuyên môn của tác giả</h3>
            <ul class="p3-output-list">
              ${item.humanEdit.map((line) => `<li><strong>•</strong> ${line}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;
    }

    document.querySelectorAll(".p5-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".p5-tab-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderStudio5(btn.dataset.tool5);
      });
    });

    renderStudio5("chatgpt");
  }

  /* ---------- 2. Nhật ký Gemini & Kiểm chứng Pandas (Bài 06) ---------- */
  const edaBody = document.getElementById("p6-eda-body");
  if (edaBody) {
    const iterations = [
      {
        stage: "LẦN 1 • ĐỊNH KHUNG QUY TRÌNH EDA 5 BƯỚC (R-C-T-F)",
        prompt: `"Vai trò: Giảng viên Khoa học dữ liệu. Bối cảnh: Sinh viên năm nhất thực hành phân tích tập dữ liệu Telco Customer Churn (~7.000 dòng, có biến phân loại và biến số). Nhiệm vụ: Đề xuất quy trình 5 bước EDA chuẩn mực trước khi huấn luyện mô hình. Định dạng: Danh sách có mục tiêu từng bước."`,
        aiOut:
          "Gemini đề xuất 5 bước: (1) Kiểm tra kích thước, kiểu dữ liệu df.info(); (2) Thống kê mô tả df.describe(); (3) Phát hiện giá trị khuyết thiếu & trùng lặp; (4) Phân tích phân phối đơn biến & ngoại lai; (5) Phân tích tương quan với biến mục tiêu Churn.",
        verify:
          "Sinh viên đối chiếu cấu trúc 5 bước với giáo trình Nhập môn Khoa học dữ liệu, bổ sung bước kiểm tra sự mất cân bằng nhãn mục tiêu Churn (~26.5% rời bỏ) trước khi chọn độ đo đánh giá.",
        code: `# Bước 1-2: Khảo sát cấu trúc & kiểm tra mất cân bằng lớp
df.info()
print(df['Churn'].value_counts(normalize=True) * 100)`
      },
      {
        stage: "LẦN 2 • XỬ LÝ LỖI ÉP KIỂU CỘT TotalCharges (TENURE = 0)",
        prompt: `"Trong tập dữ liệu trên, cột TotalCharges đang ở kiểu object do chứa khoảng trắng ở các khách hàng mới (tenure = 0). Hãy giải thích bản chất lỗi ép kiểu và gợi ý cách xử lý hợp lý về mặt nghiệp vụ dữ liệu thay vì xóa bỏ dòng."`,
        aiOut:
          "Gemini giải thích pd.to_numeric(..., errors='coerce') chuyển khoảng trắng thành NaN, đồng thời gợi ý điền 0 (vì khách hàng tenure = 0 chưa phát sinh hóa đơn tích lũy) hoặc điền theo MonthlyCharges.",
        verify:
          "Kiểm chứng trên Pandas Documentation: phát hiện gợi ý inplace=True của AI đã lỗi thời (deprecated) nên chuyển sang phép gán tường minh sau khi xác minh 100% dòng thiếu đều có tenure == 0.",
        code: `# Chuyển kiểu an toàn & gán tường minh (loại bỏ inplace=True)
df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')
df['TotalCharges'] = df['TotalCharges'].fillna(0)`
      },
      {
        stage: "LẦN 3 • RÀ SOÁT TỐI ƯU MÃ NGUỒN & VECTOR HÓA PANDAS",
        prompt: `"Hãy kiểm tra đoạn mã Python kiểm tra tỷ lệ phần trăm giá trị khuyết thiếu và vẽ biểu đồ phân phối biến số do tôi tự viết, chỉ ra điểm chưa tối ưu về hiệu năng và tính sạch của mã (clean code)."`,
        aiOut:
          "Gemini nhận xét vòng lặp for duyệt từng cột làm giảm hiệu năng trên dữ liệu lớn; đề xuất thay bằng phép tính vector hóa df.isnull().mean() * 100 và dùng Seaborn để trực quan hóa phân phối theo nhóm Churn.",
        verify:
          "Tái cấu trúc mã nguồn theo chuẩn Clean Code, chạy kiểm thử thực tế trên Google Colab (telco_churn_eda.ipynb) và tự thiết kế thêm đặc trưng mới & biểu đồ Boxplot phân tích.",
        code: `# Tối ưu vector hóa kiểm tra khuyết thiếu (nhanh hơn vòng lặp for)
missing_pct = df.isnull().mean() * 100
print(missing_pct[missing_pct > 0])`
      }
    ];

    function renderEdaIter(idx) {
      const item = iterations[idx] || iterations[0];
      edaBody.innerHTML = `
        <div class="p3-prompt-pane">
          <div>
            <div class="p3-pane-top">
              <span class="p3-tech-tag">${item.stage}</span>
              <span style="font-family: var(--font-mono); font-size: 11px; opacity: 0.75;">GEMINI PROMPT</span>
            </div>
            <div class="p3-prompt-text" style="margin-top: 14px;">${item.prompt}</div>
            <pre class="p6-code-block">${item.code}</pre>
          </div>
        </div>

        <div class="p3-output-pane">
          <div>
            <div class="p3-pane-top">
              <span style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent-red);">PHẢN HỒI AI &amp; QUY TRÌNH KIỂM CHỨNG</span>
              <span style="font-family: var(--font-mono); font-size: 11px; font-weight: 700;">80% TỰ CHỦ</span>
            </div>
            <h3 class="p3-output-title" style="margin-top: 14px;">Tóm tắt gợi ý từ Google Gemini</h3>
            <p class="p3-output-body">${item.aiOut}</p>
            <div class="p2-insp-row" style="margin-top: 14px;">
              <strong>Kiểm chứng &amp; Chỉnh sửa của sinh viên (Pandas Docs)</strong>
              ${item.verify}
            </div>
          </div>
        </div>
      `;
    }

    document.querySelectorAll(".p6-iter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".p6-iter-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderEdaIter(parseInt(btn.dataset.iter, 10));
      });
    });

    renderEdaIter(0);
  }

  // Nút sao chép tuyên bố minh bạch APA 7 ở Bài 06
  const copyApaBtn = document.getElementById("p6-copy-apa");
  const apaTextEl = document.getElementById("p6-apa-text");
  if (copyApaBtn && apaTextEl) {
    copyApaBtn.addEventListener("click", () => {
      const fullCite =
        "Google. (2026). Gemini (Phiên bản ngày 10 tháng 12 năm 2026) [Mô hình ngôn ngữ lớn]. https://gemini.google.com/\n\n" +
        apaTextEl.textContent.trim();
      navigator.clipboard?.writeText(fullCite);
      copyApaBtn.textContent = "Đã sao chép APA 7 ✓";
      setTimeout(() => (copyApaBtn.textContent = "Sao chép khai báo APA 7"), 1600);
    });
  }
})();

/* =========================================================
   ===== DATA ROADMAP — DÁN NỐI VÀO CUỐI script.js CHUNG =====
========================================================= */
(function () {
  const roadmapRoot = document.querySelector(".page-roadmap");
  if (!roadmapRoot) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  /* 1. Băng chuyền 5 trụ cột nền tảng chạy vô tận 90px/s */
  const marqueeTrack = document.getElementById("rm-marquee-track");
  let marqueeX = 0;
  if (marqueeTrack) {
    const baseTiles = Array.from(marqueeTrack.children);
    for (let i = 0; i < 2; i++) {
      baseTiles.forEach((tile) => {
        const clone = tile.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        marqueeTrack.appendChild(clone);
      });
    }
  }

  /* 2. Hiệu ứng Parallax ngang mềm mại cho các tiêu đề lớn khi cuộn chuột */
  const parallaxTitles = Array.from(document.querySelectorAll(".page-roadmap .rm-parallax-x"));

  function updateRoadmapParallax() {
    if (reducedMotion || window.innerWidth <= 900) return;
    const vh = window.innerHeight;
    parallaxTitles.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const progress = (vh * 0.5 - rect.top) / vh;
      const speed = parseFloat(el.dataset.px || "0.04");
      const shiftX = Math.max(-44, Math.min(44, progress * window.innerWidth * speed));
      el.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
    });
  }

  /* 3. Đường cong chuyển động WAAPI (trượt tiêu đề & trồi 4 thẻ chặng bậc thang) */
  function buildStepsKeyframes(steps, axis, startPx) {
    const sum = steps.reduce((a, b) => a + b, 0);
    let acc = 0;
    const frames = [{ transform: `${axis}(${startPx}px)`, opacity: 0.2 }];
    steps.forEach((s) => {
      acc += s;
      const ratio = acc / sum;
      frames.push({
        transform: `${axis}(${(startPx * (1 - ratio)).toFixed(2)}px)`,
        opacity: Math.min(1, 0.2 + ratio * 0.8)
      });
    });
    return frames;
  }

  const titleSteps = [13, 63, 69, 66, 57, 47, 40, 32, 26, 22, 17, 13, 10, 7, 5, 3, 1];
  const cardSteps = [87, 71, 61, 51, 42, 34, 28, 21, 17, 13, 9, 6, 5, 2, 1];

  const slideHeads = Array.from(document.querySelectorAll(".page-roadmap .rm-slide-head"));
  const stageCards = Array.from(document.querySelectorAll(".page-roadmap .rm-stage-card"));
  let cardsAnimated = false;

  function checkRoadmapTriggers() {
    if (reducedMotion) return;
    const vh = window.innerHeight;

    slideHeads.forEach((head) => {
      if (head.dataset.played) return;
      if (head.getBoundingClientRect().top < vh * 0.82) {
        head.dataset.played = "1";
        const h2 = head.querySelector(".rm-section-title");
        if (h2) {
          h2.animate(buildStepsKeyframes(titleSteps, "translateX", -180), {
            duration: 530,
            easing: "linear",
            fill: "backwards"
          });
        }
      }
    });

    const grid = document.getElementById("rm-cards-grid");
    if (grid && !cardsAnimated && grid.getBoundingClientRect().top < vh * 0.82) {
      cardsAnimated = true;
      stageCards.forEach((card, idx) => {
        card.animate(buildStepsKeyframes(cardSteps, "translateY", 140), {
          duration: 550,
          delay: idx * 140,
          easing: "linear",
          fill: "backwards"
        });
      });
    }
  }

  /* 4. Tương tác chạm / phím Enter cho 4 thẻ chặng 2 mặt */
  stageCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (!isTouch) return;
      if (!card.classList.contains("is-open")) {
        e.preventDefault();
        stageCards.forEach((c) => c.classList.remove("is-open"));
        card.classList.add("is-open");
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const next = !card.classList.contains("is-open");
        stageCards.forEach((c) => c.classList.remove("is-open"));
        card.classList.toggle("is-open", next);
      }
    });
  });

  /* 5. Vòng lặp mượt cho Marquee & Parallax */
  let lastTs = performance.now();
  function tickRoadmap(now) {
    const dt = Math.min(0.1, (now - lastTs) / 1000);
    lastTs = now;

    if (marqueeTrack && !reducedMotion) {
      const firstTile = marqueeTrack.firstElementChild;
      if (firstTile) {
        const setWidth = (firstTile.offsetWidth + 20) * 5;
        marqueeX -= 75 * dt;
        if (marqueeX <= -setWidth) marqueeX += setWidth;
        marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px, 0, 0)`;
      }
    }

    updateRoadmapParallax();
    checkRoadmapTriggers();
    requestAnimationFrame(tickRoadmap);
  }

  requestAnimationFrame(tickRoadmap);
})();

/* =========================================================
   ===== TRANG TỔNG KẾT V2 (TIMELINE RELAY & MULTI-LAYER PARALLAX) — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const summaryRoot = document.querySelector(".page-summary");
  if (!summaryRoot) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Chuỗi Timeline 4 mốc tự động chạy tiếp sức (và cho phép người dùng bấm trực tiếp) */
  const tlNodes = Array.from(document.querySelectorAll(".sm-tl-node"));
  const railFill = document.getElementById("sm-rail-fill");
  let curStep = 0;
  let relayTimer = null;

  function setTimelineStep(idx) {
    curStep = idx;
    tlNodes.forEach((node, i) => {
      node.classList.toggle("is-active", i === idx);
    });
    if (railFill) {
      const pct = ((idx + 1) / tlNodes.length) * 100;
      railFill.style.width = `${pct}%`;
    }
  }

  function startTimelineRelay() {
    if (reducedMotion || !tlNodes.length) return;
    clearInterval(relayTimer);
    relayTimer = setInterval(() => {
      const next = (curStep + 1) % tlNodes.length;
      setTimelineStep(next);
    }, 3400);
  }

  tlNodes.forEach((node, idx) => {
    node.addEventListener("click", () => {
      setTimelineStep(idx);
      startTimelineRelay();
    });
    node.addEventListener("mouseenter", () => {
      setTimelineStep(idx);
    });
  });

  startTimelineRelay();

  /* 2. Parallax đa tầng cho chữ nền khổng lồ & tiêu đề các Band */
  const pxItems = Array.from(document.querySelectorAll(".page-summary .sm-px"));

  function updateSummaryParallax() {
    if (reducedMotion || window.innerWidth <= 720) return;
    const vh = window.innerHeight;
    pxItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const progress = (vh * 0.5 - rect.top) / vh;
      const speed = parseFloat(el.dataset.px || "0.04");
      const shiftX = Math.max(-70, Math.min(70, progress * window.innerWidth * speed));
      if (el.classList.contains("sm-bg-watermark") || el.classList.contains("sm-band-watermark")) {
        el.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(1)}px), 0, 0)`;
      } else {
        el.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
      }
    });
  }

  window.addEventListener("scroll", updateSummaryParallax, { passive: true });
  window.addEventListener("resize", updateSummaryParallax, { passive: true });
  updateSummaryParallax();

  /* 3. Nhịp sáng luân phiên nhẹ nhàng trên 16 ô vuông Bento */
  const bentoTiles = Array.from(document.querySelectorAll(".page-summary .sm-tile"));
  if (bentoTiles.length && !reducedMotion) {
    let glowIdx = 0;
    setInterval(() => {
      bentoTiles.forEach((t) => t.classList.remove("is-ambient-glow"));
      bentoTiles[glowIdx].classList.add("is-ambient-glow");
      glowIdx = (glowIdx + 1) % bentoTiles.length;
    }, 2000);
  }
})();

/* =========================================================
   ===== TRANG MINH CHỨNG & THAM KHẢO — NỐI CUỐI script.js =====
========================================================= */
(function () {
  const triggerBtn = document.getElementById("ar-folder-trigger");
  const drawerEl = document.getElementById("ar-files-drawer");
  const stateLabel = document.getElementById("ar-folder-state-label");

  if (!triggerBtn || !drawerEl) return;

  triggerBtn.addEventListener("click", () => {
    const isExpanded = triggerBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;

    triggerBtn.setAttribute("aria-expanded", String(nextState));
    drawerEl.hidden = !nextState;

    if (stateLabel) {
      stateLabel.textContent = nextState ? "THU GỌN THƯ MỤC ▴" : "MỞ THƯ MỤC ▾";
    }
  });
})();