/* =========================================================
   IoTWonders — Interactions
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Loader ---------- */
  window.addEventListener("load", () => {
    setTimeout(() => $("#loader")?.classList.add("hidden"), 350);
  });

  /* ---------- Theme toggle (persisted) ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("iotw-theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.setAttribute("data-theme", "dark");
  $$("[data-theme-toggle]").forEach((b) =>
    b.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("iotw-theme", next);
    })
  );

  /* ---------- Scroll progress + sticky nav + back-to-top ---------- */
  const nav = $("header.nav");
  const progress = $("#progress");
  const topBtn = $(".fab.top");
  const onScroll = () => {
    const st = window.scrollY;
    const h = document.body.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (st / h) * 100 + "%";
    nav?.classList.toggle("scrolled", st > 10);
    topBtn?.classList.toggle("show", st > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  const drawer = $("#drawer");
  $("#hamburger")?.addEventListener("click", () => drawer?.classList.add("open"));
  $("#drawerClose")?.addEventListener("click", () => drawer?.classList.remove("open"));
  $$("#drawer a").forEach((a) => a.addEventListener("click", () => drawer?.classList.remove("open")));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = $$("[data-count]");
  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const dur = 1600;
        let start = null;
        const step = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (target % 1 === 0 ? Math.floor(val) : val.toFixed(0)) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        };
        requestAnimationFrame(step);
        counterIO.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterIO.observe(c));

  /* ---------- Scroll spy ---------- */
  const spySections = $$("section[id]");
  const spyLinks = $$(".nav-links a[href^='#']");
  const spyIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = e.target.getAttribute("id");
          spyLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + id));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  spySections.forEach((s) => spyIO.observe(s));

  /* ---------- Portfolio / gallery filters ---------- */
  $$("[data-filter-group]").forEach((group) => {
    const btns = $$(".filter-btn", group);
    const items = $$("[data-cat]", group.parentElement);
    btns.forEach((btn) =>
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.dataset.filter;
        items.forEach((it) => {
          const show = f === "all" || it.dataset.cat.includes(f);
          it.classList.toggle("hide", !show);
        });
      })
    );
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach((item) => {
    const q = $(".faq-q", item);
    const a = $(".faq-a", item);
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".faq-item").forEach((i) => {
        i.classList.remove("open");
        $(".faq-a", i).style.maxHeight = null;
      });
      if (!open) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ---------- Contact + newsletter forms ---------- */
  $$("form[data-fake]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = $(".form-msg", form);
      if (msg) msg.classList.add("show");
      form.reset();
      if (msg) setTimeout(() => msg.classList.remove("show"), 4500);
    });
  });

  /* ---------- Modals (quote / consultation) ---------- */
  $$("[data-modal-open]").forEach((t) =>
    t.addEventListener("click", (e) => {
      e.preventDefault();
      $("#" + t.dataset.modalOpen)?.classList.add("open");
    })
  );
  $$("[data-modal-close]").forEach((t) =>
    t.addEventListener("click", () => t.closest(".modal-overlay")?.classList.remove("open"))
  );
  $$(".modal-overlay").forEach((o) =>
    o.addEventListener("click", (e) => {
      if (e.target === o) o.classList.remove("open");
    })
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $$(".modal-overlay.open").forEach((o) => o.classList.remove("open"));
  });

  /* ---------- Quote calculator ---------- */
  const calcForm = $("#calcForm");
  if (calcForm) {
    calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const type = +$("#calcType").value;
      const complexity = +$("#calcComplexity").value;
      const qty = +$("#calcQty").value || 1;
      const base = type * complexity;
      const unit = Math.max(12, 90 - Math.log10(qty + 1) * 22).toFixed(0);
      const est = base + qty * unit;
      const low = Math.round((est * 0.85) / 100) * 100;
      const high = Math.round((est * 1.25) / 100) * 100;
      $("#calcOut").innerHTML = `Estimated engagement: <span class="gradient-text">$${low.toLocaleString()} – $${high.toLocaleString()}</span><br><small style="font-weight:500;color:var(--muted)">Indicative only. Book a discovery call for a precise scope.</small>`;
      $("#calcOut").style.display = "block";
    });
  }

  /* ---------- Chat assistant (canned) ---------- */
  const chat = $("#chatPanel");
  $("#chatToggle")?.addEventListener("click", () => chat?.classList.toggle("open"));
  $("#chatClose")?.addEventListener("click", () => chat?.classList.remove("open"));
  const chatForm = $("#chatForm");
  if (chatForm) {
    const body = $("#chatBody");
    const replies = [
      "Great question! Our engineers typically scope a project within 48 hours. Want me to arrange a call?",
      "We handle everything end-to-end — hardware, firmware, cloud, and manufacturing. What are you building?",
      "Yes! We support ESP32, STM32, ARM Cortex, Nordic, NXP and more. Tell me about your use case.",
      "You can start with a free consultation. Shall I open the quote calculator for you?",
    ];
    let i = 0;
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#chatInput");
      const val = input.value.trim();
      if (!val) return;
      const me = document.createElement("div");
      me.className = "bubble me";
      me.textContent = val;
      body.appendChild(me);
      input.value = "";
      setTimeout(() => {
        const bot = document.createElement("div");
        bot.className = "bubble bot";
        bot.textContent = replies[i % replies.length];
        i++;
        body.appendChild(bot);
        body.scrollTop = body.scrollHeight;
      }, 650);
      body.scrollTop = body.scrollHeight;
    });
  }

  /* ---------- Cookie banner ---------- */
  const cookie = $("#cookie");
  if (cookie && !localStorage.getItem("iotw-cookie")) {
    setTimeout(() => cookie.classList.add("show"), 1400);
  }
  $$("[data-cookie]").forEach((b) =>
    b.addEventListener("click", () => {
      localStorage.setItem("iotw-cookie", b.dataset.cookie);
      cookie?.classList.remove("show");
    })
  );

  /* ---------- Newsletter popup (once per session) ---------- */
  const popup = $("#newsletterModal");
  if (popup && !sessionStorage.getItem("iotw-popup")) {
    setTimeout(() => {
      popup.classList.add("open");
      sessionStorage.setItem("iotw-popup", "1");
    }, 9000);
  }

  /* ---------- Hero particle canvas ---------- */
  const canvas = $("#particles");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w, h, pts;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.min(70, Math.floor(w / 22));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const dark = root.getAttribute("data-theme") === "dark";
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${dark ? "124,120,240" : "37,99,235"},${(1 - d / 120) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = dark ? "rgba(150,150,255,.8)" : "rgba(37,99,235,.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  /* ---------- Tilt effect ---------- */
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });

  /* ---------- Search (simple in-page) ---------- */
  const searchBtn = $("#searchToggle");
  const searchModal = $("#searchModal");
  searchBtn?.addEventListener("click", () => {
    searchModal?.classList.add("open");
    setTimeout(() => $("#searchInput")?.focus(), 100);
  });
  const searchInput = $("#searchInput");
  if (searchInput) {
    const results = $("#searchResults");
    const index = $$("section[id]").map((s) => ({
      id: s.id,
      title: (s.querySelector("h2, h1")?.textContent || s.id).trim(),
    }));
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.toLowerCase().trim();
      results.innerHTML = "";
      if (!q) return;
      index
        .filter((i) => i.title.toLowerCase().includes(q) || i.id.includes(q))
        .forEach((i) => {
          const a = document.createElement("a");
          a.href = "#" + i.id;
          a.textContent = i.title;
          a.style.cssText = "display:block;padding:12px 14px;border-radius:10px;font-weight:600;";
          a.addEventListener("click", () => searchModal.classList.remove("open"));
          a.addEventListener("mouseenter", () => (a.style.background = "var(--bg-alt)"));
          a.addEventListener("mouseleave", () => (a.style.background = "none"));
          results.appendChild(a);
        });
    });
  }

  /* ---------- Year ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
