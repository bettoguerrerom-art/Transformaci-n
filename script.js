(function () {
  "strict";

  const config = window.SITE_CONFIG || {};
  const colors = config.colors || {};
  if (colors.orange) document.documentElement.style.setProperty("--orange", colors.orange);
  if (colors.purple) document.documentElement.style.setProperty("--purple", colors.purple);
  if (colors.turquoise) document.documentElement.style.setProperty("--turquoise", colors.turquoise);

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element && value) element.textContent = value;
  };

  setText("brandName", config.eventName);
  setText("brandTagline", config.tagline);
  setText("heroTitle", config.heroTitle);
  setText("heroLead", config.heroLead);
  setText("footerName", config.eventName);
  setText("eventDate", config.date);
  setText("eventTime", config.time);
  setText("eventPlace", config.place);
  setText("eventMode", config.mode);
  setText("eventAudience", config.audience);
  if (config.perspectiveQuestion) {
    setText("perspectiveQuestion", "«" + config.perspectiveQuestion + "»");
  }
  if (config.eventName) document.title = config.eventName + " | Demostración";

  const agenda = document.getElementById("agenda");
  if (agenda && Array.isArray(config.agenda)) {
    agenda.innerHTML = config.agenda.map((item) => `
      <article class="agenda-item reveal">
        <time>${escapeHtml(item.time)}</time>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `).join("");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("mainMenu");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
    nav.classList.toggle("open", !open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    nav.classList.remove("open");
  }));

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((item) => observer.observe(item));
  } else {
    reveals.forEach((item) => item.classList.add("visible"));
  }

  const topbar = document.querySelector(".topbar");
  const progressBar = document.getElementById("progressBar");
  const backTop = document.getElementById("backTop");
  const sections = document.querySelectorAll(".section-observe");
  const navLinks = nav.querySelectorAll("a");

  function updateScrollState() {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (height > 0 ? Math.min(100, scrollTop / height * 100) : 0) + "%";
    topbar.classList.toggle("scrolled", scrollTop > 20);
    backTop.classList.toggle("visible", scrollTop > 700);

    let activeId = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < 180) activeId = section.id;
    });
    navLinks.forEach((link) => link.classList.toggle("active", activeId && link.getAttribute("href") === "#" + activeId));
  }
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("startReflection").addEventListener("click", () => {
    document.getElementById("perspectiveText").focus();
  });

  document.querySelectorAll(".accordion-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      panel.hidden = expanded;
      button.querySelector(".accordion-icon").textContent = expanded ? "+" : "−";
    });
  });

  const roleMessage = document.getElementById("roleMessage");
  document.querySelectorAll(".role-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".role-card").forEach((item) => item.setAttribute("aria-checked", "false"));
      card.setAttribute("aria-checked", "true");
      const role = card.dataset.role;
      const messages = config.messages || {};
      if (role.startsWith("Escucho")) roleMessage.textContent = messages.listening;
      else if (role.startsWith("Propongo")) roleMessage.textContent = messages.proposing;
      else roleMessage.textContent = messages.acting;
    });
  });

  const perspectiveText = document.getElementById("perspectiveText");
  const perspectiveCount = document.getElementById("perspectiveCount");
  perspectiveText.value = localStorage.getItem("transformacion-perspectiva") || "";
  perspectiveCount.textContent = perspectiveText.value.length + " / 280";
  perspectiveText.addEventListener("input", () => {
    perspectiveCount.textContent = perspectiveText.value.length + " / 280";
  });
  document.getElementById("savePerspective").addEventListener("click", () => {
    if (!perspectiveText.value.trim()) {
      document.getElementById("savedMessage").textContent = "Escribe una idea antes de guardarla.";
      perspectiveText.focus();
      return;
    }
    localStorage.setItem("transformacion-perspectiva", perspectiveText.value.trim());
    document.getElementById("savedMessage").textContent = "Perspectiva guardada únicamente en este dispositivo.";
  });

  const commitmentText = document.getElementById("commitmentText");
  const commitmentCount = document.getElementById("commitmentCount");
  const cardText = document.getElementById("cardText");
  const cardDimension = document.getElementById("cardDimension");
  const defaultCardText = "Escribe aquí el compromiso que quieres asumir.";

  commitmentText.addEventListener("input", () => {
    commitmentCount.textContent = commitmentText.value.length + " / 180";
    cardText.textContent = commitmentText.value.trim() || defaultCardText;
  });
  document.querySelectorAll('input[name="dimension"]').forEach((input) => {
    input.addEventListener("change", () => { cardDimension.textContent = input.value.toUpperCase(); });
  });

  document.getElementById("downloadCard").addEventListener("click", downloadCommitmentCard);

  function downloadCommitmentCard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 960;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalAlpha = .92;
    ctx.fillStyle = getCss("--orange");
    ctx.beginPath(); ctx.arc(1080, 0, 230, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = getCss("--purple");
    ctx.beginPath(); ctx.arc(1120, 890, 190, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = getCss("--turquoise");
    ctx.globalAlpha = .75;
    ctx.beginPath(); ctx.arc(0, 920, 150, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = getCss("--purple-dark");
    ctx.font = "900 38px Arial";
    ctx.fillText("MI COMPROMISO CON LA TRANSFORMACIÓN", 90, 125);
    ctx.fillStyle = getCss("--orange");
    ctx.fillRect(90, 160, 180, 14);

    ctx.fillStyle = "#20212a";
    ctx.font = "900 66px Arial";
    const commitment = commitmentText.value.trim() || "Escribe tu compromiso.";
    wrapText(ctx, commitment, 90, 285, 930, 76);

    ctx.fillStyle = "#eee5f4";
    roundedRect(ctx, 90, 760, 240, 62, 31);
    ctx.fill();
    ctx.fillStyle = getCss("--purple");
    ctx.font = "900 24px Arial";
    ctx.fillText(cardDimension.textContent, 130, 800);

    ctx.fillStyle = getCss("--purple-dark");
    ctx.textAlign = "right";
    ctx.font = "900 30px Arial";
    ctx.fillText("Transformar es construir juntos", 1110, 885);

    const link = document.createElement("a");
    link.download = "mi-compromiso-transformacion.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function getCss(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = "";
    let lineCount = 0;
    for (let index = 0; index < words.length; index++) {
      const testLine = line + words[index] + " ";
      if (context.measureText(testLine).width > maxWidth && index > 0) {
        context.fillText(line.trim(), x, y);
        line = words[index] + " ";
        y += lineHeight;
        lineCount++;
        if (lineCount > 5) break;
      } else {
        line = testLine;
      }
    }
    if (lineCount <= 5) context.fillText(line.trim(), x, y);
  }

  function roundedRect(context, x, y, width, height, radius) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + width, y, x + width, y + height, radius);
    context.arcTo(x + width, y + height, x, y + height, radius);
    context.arcTo(x, y + height, x, y, radius);
    context.arcTo(x, y, x + width, y, radius);
    context.closePath();
  }

  const registerButton = document.getElementById("registerButton");
  const registrationNote = document.getElementById("registrationNote");
  registerButton.addEventListener("click", () => {
    const url = String(config.registrationUrl || "").trim();
    if (!/^https:\/\/(?:forms\.office\.com|forms\.cloud\.microsoft)\/\S*/i.test(url)) {
      registrationNote.textContent = "Inscripción pendiente: configura un enlace válido de Microsoft Forms.";
      return;
    }
    registrationNote.textContent = "Se abrirá Microsoft Forms. Esta demostración no solicita datos dentro de GitHub Pages.";
    window.open(url, "_blank", "noopener,noreferrer");
  });

  updateScrollState();
})();
