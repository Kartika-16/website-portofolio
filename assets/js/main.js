(() => {
  "use strict";
  const data = window.PORTFOLIO_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (data) {
    const about = $("#about-description");
    if (about && data.profile.about) about.textContent = data.profile.about;

    const projectGrid = $("#project-grid");
    if (projectGrid) {
      projectGrid.innerHTML = data.projects.map(project => {
        const projectVisual = project.visualImage
          ? `<div class="project-visual project-visual--screens ${escapeHTML(project.visual)}${project.secondaryImage ? " project-visual--has-secondary" : ""}">
              <div class="project-image-stack">
                <figure class="project-shot project-shot--main">
                  <img src="${escapeHTML(project.visualImage)}" alt="${escapeHTML(project.visualAlt || project.title)}" loading="lazy">
                  ${project.imageCaption ? `<figcaption>${escapeHTML(project.imageCaption)}</figcaption>` : ""}
                </figure>
                ${project.secondaryImage ? `<figure class="project-shot project-shot--secondary">
                  <img src="${escapeHTML(project.secondaryImage)}" alt="${escapeHTML(project.secondaryAlt || project.title)}" loading="lazy">
                  ${project.secondaryCaption ? `<figcaption>${escapeHTML(project.secondaryCaption)}</figcaption>` : ""}
                </figure>` : ""}
              </div>
              <span class="visual-index">PROJECT / ${escapeHTML(project.number)}</span>
              <span class="visual-deco">✦</span>
            </div>`
          : `<div class="project-visual ${escapeHTML(project.visual)}">
              <div class="visual-window">
                <div class="visual-window-bar"><i></i><i></i><i></i><span>${escapeHTML(project.categoryLabel)}</span></div>
                <div class="visual-window-content">
                  <div class="visual-lines"><b></b><b></b><b></b><b></b></div>
                  <div class="visual-widget"><span>${escapeHTML(project.symbol)}</span><small>IDEA → EXPERIENCE</small></div>
                  <div class="visual-orb"></div>
                </div>
              </div>
              <span class="visual-index">PROJECT / ${escapeHTML(project.number)}</span>
              <span class="visual-deco">✦</span>
            </div>`;
        return `
        <article class="project-card" data-category="${escapeHTML(project.category)}" data-reveal>
          ${projectVisual}
          <div class="project-info">
            <div class="project-meta"><span>${escapeHTML(project.categoryLabel)}</span><span>${escapeHTML(project.year)}</span></div>
            <h3>${escapeHTML(project.title)}</h3><p class="project-role">${escapeHTML(project.role)}</p>
            <p class="project-description">${escapeHTML(project.description)}</p>
            <div class="tag-list">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
            ${project.link && /^https?:\/\//i.test(project.link) ? `<a class="text-link" href="${escapeHTML(project.link)}" target="_blank" rel="noreferrer">Lihat project <span>↗</span></a>` : `<span class="project-footnote">PROJECT EXPERIENCE <span>✳</span></span>`}
          </div>
        </article>`;
      }).join("");
    }
    const timelineCard = item => `
      <article class="timeline-item" data-reveal>
        <span class="timeline-marker" aria-hidden="true"></span>
        <p class="timeline-period">${escapeHTML(item.period)}</p>
        <h3>${escapeHTML(item.title)}</h3><p class="timeline-organization">${escapeHTML(item.organization)}</p>
        <p class="timeline-description">${escapeHTML(item.description)}</p><span class="timeline-type">${escapeHTML(item.type)}</span>
      </article>`;
    const experienceList = $("#experience-list");
    const organizationList = $("#organization-list");
    if (experienceList) experienceList.innerHTML = data.experience.map(timelineCard).join("");
    if (organizationList) organizationList.innerHTML = data.organizations.map(timelineCard).join("");

    const certificateGrid = $("#certificate-grid");
    if (certificateGrid) {
      certificateGrid.innerHTML = data.certificates.map((certificate, index) => {
        const imageMarkup = certificate.image
          ? `<img src="${escapeHTML(certificate.image)}" alt="Pratinjau sertifikat ${escapeHTML(certificate.title)}" loading="lazy">`
          : `<div class="certificate-placeholder"><span>✧</span><small>AMALIA KARTIKA</small><b>AK</b></div>`;
        const inner = `
          <div class="certificate-image">${imageMarkup}<span class="certificate-number">${String(index + 1).padStart(2, "0")}</span></div>
          <div class="certificate-info">
            <div class="certificate-meta"><span>${escapeHTML(certificate.category || "CERTIFICATE")}</span><time>${escapeHTML(certificate.date || "")}</time></div>
            <h3>${escapeHTML(certificate.title)}</h3>
            <p class="certificate-issuer">${escapeHTML(certificate.issuer)}</p>
            <p class="certificate-detail">${escapeHTML(certificate.detail || "")}</p>
            <span class="certificate-open">Lihat sertifikat PDF <b>↗</b></span>
          </div>`;
        const destination = certificate.pdf || certificate.link || "#";
        return `<a class="certificate-card" href="${escapeHTML(destination)}" target="_blank" rel="noopener noreferrer" data-reveal aria-label="Buka PDF ${escapeHTML(certificate.title)}">${inner}</a>`;
      }).join("");
    }

    const skillGroups = $("#skill-groups");
    if (skillGroups) {
      skillGroups.innerHTML = data.skills.map((group, index) => `
        <section class="skill-group" data-skill-index="${index}">
          <div class="skill-group-title"><span>${escapeHTML(group.icon)}</span><h3>${escapeHTML(group.title)}</h3><b>0${index + 1}</b></div>
          <div class="skill-chips">${group.items.map(item => `<span class="skill-chip">${escapeHTML(item)}</span>`).join("")}</div>
        </section>`).join("");
    }

    const contactAction = $("#contact-action");
    if (contactAction) {
      if (data.profile.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.profile.email)) {
        const email = escapeHTML(data.profile.email);
        contactAction.innerHTML = `<a class="button button-primary" href="mailto:${email}">Send me an email <span>↗</span></a><span class="contact-email">${email}</span>`;
      }
    }
    const socials = $("#social-links");
    if (socials) {
      const validSocials = data.socials.filter(item => item.url && /^https?:\/\//i.test(item.url));
      socials.innerHTML = validSocials.map(item => `<a href="${escapeHTML(item.url)}" target="_blank" rel="noreferrer">${escapeHTML(item.label)} <span>↗</span></a>`).join("");
    }
  }

  const year = $("#current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Theme switch: dark is the original visual direction; choice is remembered locally.
  const root = document.documentElement;
  const themeToggle = $("#theme-toggle");
  const themeIcon = $("#theme-icon");
  const themeLabel = $("#theme-label");
  const themeMeta = $('meta[name="theme-color"]');
  const applyTheme = theme => {
    root.dataset.theme = theme;
    const isDark = theme === "dark";
    if (themeIcon) themeIcon.textContent = isDark ? "☼" : "☾";
    if (themeLabel) themeLabel.textContent = isDark ? "LIGHT MODE" : "DARK MODE";
    if (themeToggle) themeToggle.setAttribute("aria-label", isDark ? "Aktifkan mode siang" : "Aktifkan mode malam");
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#090d17" : "#f3f6ff");
    try { localStorage.setItem("amalia-portfolio-theme", theme); } catch (_) {}
  };
  try {
    const savedTheme = localStorage.getItem("amalia-portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") applyTheme(savedTheme);
  } catch (_) {}
  themeToggle?.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  // Mobile navigation.
  const menuToggle = $("#menu-toggle");
  const nav = $("#main-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    $$('a', nav).forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka navigasi");
      document.body.classList.remove("menu-open");
    }));
  }

  // Project filters.
  $$(".filter-button").forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    $$(".filter-button").forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    $$(".project-card").forEach(card => card.classList.toggle("is-filtered-out", filter !== "all" && card.dataset.category !== filter));
  }));

  // Scroll reveal and current section navigation.
  const observeReveal = () => {
    const revealElements = $$('[data-reveal]');
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.1, rootMargin: "0px 0px -35px 0px" });
    revealElements.forEach(element => observer.observe(element));
  };
  observeReveal();

  const sections = $$('main section[id]');
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) $$(".main-nav a[href^='#']").forEach(link => link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`));
    }), { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Page progress and back-to-top.
  const progressBar = $("#scroll-progress-bar");
  const backToTop = $("#back-to-top");
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 650);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // Typewriter roles.
  const roleElement = $("#typed-role");
  const roles = ["UI/UX Enthusiast", "Front-End Developer", "Creative Problem Solver"];
  if (roleElement && !reduceMotion) {
    let roleIndex = 0, charIndex = roles[0].length, deleting = true;
    const tick = () => {
      const current = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      roleElement.textContent = current.slice(0, charIndex);
      let delay = deleting ? 48 : 82;
      if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 320; }
      else if (charIndex >= roles[roleIndex].length) { deleting = true; delay = 1500; }
      window.setTimeout(tick, delay);
    };
    window.setTimeout(tick, 1800);
  }

  // Small animated shooting stars and twinkling star field (canvas, no external library).
  const canvas = $("#starfield");
  const ctx = canvas?.getContext("2d", { alpha: true });
  if (canvas && ctx) {
    let width = 0, height = 0, dpr = 1, stars = [], meteors = [], raf = 0, lastMeteor = 0;
    const random = (min, max) => Math.random() * (max - min) + min;
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(230, Math.max(90, Math.floor((width * height) / 7600)));
      stars = Array.from({ length: count }, () => ({ x: random(0, width), y: random(0, height), r: random(.45, 1.65), a: random(.18, .9), phase: random(0, Math.PI * 2), speed: random(.5, 1.9), hue: Math.random() > .78 ? "violet" : "blue" }));
    };
    const spawnMeteor = () => {
      const startX = random(width * .25, width * 1.08);
      const startY = random(-40, height * .48);
      const length = random(85, 185);
      meteors.push({ x: startX, y: startY, vx: random(-7.2, -4.3), vy: random(3.4, 5.5), length, life: 0, maxLife: random(32, 57), width: random(.8, 1.7) });
    };
    const draw = time => {
      ctx.clearRect(0, 0, width, height);
      const light = root.dataset.theme === "light";
      const starTint = light ? "67, 91, 150" : "207, 224, 255";
      stars.forEach(star => {
        const twinkle = .55 + Math.sin(time * .001 * star.speed + star.phase) * .35;
        ctx.beginPath(); ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starTint},${star.a * twinkle * (light ? .34 : .9)})`; ctx.fill();
        if (star.r > 1.35) {
          ctx.beginPath(); ctx.arc(star.x, star.y, star.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${starTint},${star.a * twinkle * (light ? .045 : .12)})`; ctx.fill();
        }
      });
      if (time - lastMeteor > (light ? 2100 : 850) + Math.random() * (light ? 2500 : 1800) && meteors.length < (light ? 2 : 5)) { spawnMeteor(); lastMeteor = time; }
      meteors = meteors.filter(meteor => meteor.life < meteor.maxLife);
      meteors.forEach(meteor => {
        meteor.x += meteor.vx; meteor.y += meteor.vy; meteor.life++;
        const alpha = Math.sin((meteor.life / meteor.maxLife) * Math.PI) * (light ? .3 : .9);
        const tailX = meteor.x - meteor.vx * (meteor.length / 8);
        const tailY = meteor.y - meteor.vy * (meteor.length / 8);
        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(${light ? "104,124,210" : "204,233,255"},${alpha})`);
        gradient.addColorStop(1, `rgba(${light ? "151,137,222" : "143,118,255"},0)`);
        ctx.beginPath(); ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = gradient; ctx.lineWidth = meteor.width; ctx.lineCap = "round"; ctx.stroke();
        ctx.beginPath(); ctx.arc(meteor.x, meteor.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${light ? "110,125,205" : "232,246,255"},${alpha})`; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    resize();
    if (reduceMotion) {
      stars.forEach(star => { ctx.beginPath(); ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2); ctx.fillStyle = "rgba(180,205,255,.5)"; ctx.fill(); });
    } else {
      raf = requestAnimationFrame(draw);
      window.addEventListener("resize", resize, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) cancelAnimationFrame(raf);
        else if (!reduceMotion) raf = requestAnimationFrame(draw);
      });
    }
  }

  // Custom cursor: soft ring, center dot, sparkle trail and click burst for fine pointers.
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (dot && ring && finePointer && !reduceMotion) {
    document.body.classList.add("custom-cursor-enabled");
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2, ringX = mouseX, ringY = mouseY, lastSparkle = 0, frame = 0;
    const move = () => {
      ringX += (mouseX - ringX) * .17; ringY += (mouseY - ringY) * .17;
      dot.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%)`;
      ring.style.transform = `translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    const sparkle = (x, y, burst = false) => {
      const element = document.createElement("span");
      element.className = burst ? "cursor-sparkle burst" : "cursor-sparkle";
      element.textContent = Math.random() > .42 ? "✦" : "·";
      element.style.left = `${x}px`; element.style.top = `${y}px`;
      element.style.setProperty("--drift", `${randomDrift()}px`);
      document.body.appendChild(element);
      window.setTimeout(() => element.remove(), burst ? 850 : 620);
    };
    const randomDrift = () => (Math.random() - .5) * 42;
    window.addEventListener("pointermove", event => {
      mouseX = event.clientX; mouseY = event.clientY;
      const now = performance.now();
      if (now - lastSparkle > 43) { sparkle(mouseX + (Math.random() - .5) * 9, mouseY + (Math.random() - .5) * 9); lastSparkle = now; }
    }, { passive: true });
    window.addEventListener("pointerdown", event => {
      ring.classList.add("is-pressed");
      for (let i = 0; i < 7; i++) sparkle(event.clientX + (Math.random() - .5) * 40, event.clientY + (Math.random() - .5) * 40, true);
    });
    window.addEventListener("pointerup", () => ring.classList.remove("is-pressed"));
    $$("a, button, .project-card, .certificate-card").forEach(element => {
      element.addEventListener("pointerenter", () => ring.classList.add("is-hovering"));
      element.addEventListener("pointerleave", () => ring.classList.remove("is-hovering"));
    });
    window.addEventListener("blur", () => cancelAnimationFrame(frame));
    window.addEventListener("focus", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(move); });
  }
})();
