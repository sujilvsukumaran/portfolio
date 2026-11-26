/* Renders data-driven sections and wires up interactions. */
(() => {
  const { email, tools, experience, projects } = window.PORTFOLIO;
  const art = window.projectArt;
  const $ = sel => document.querySelector(sel);
  const list = items => items.map(i => `<li>${i}</li>`).join("");

  /* ---------- render ---------- */
  function renderTools() {
    $("#tool-list").innerHTML = tools
      .map(t => `<li class="tool" title="${t.name}" style="--bg:${t.bg};--fg:${t.fg}">${t.abbr}</li>`)
      .join("");
    $("#tool-names").textContent = tools.map(t => t.name).join(" · ");
  }

  function renderExperience() {
    $("#xp-list").innerHTML = experience
      .map((j, i) => `
        <article class="xp card lift reveal" style="--r:${i % 2 ? 1 : -1}deg">
          <div class="xp__no">No.${String(i + 1).padStart(2, "0")}</div>
          <div class="xp__body">
            <h3>${j.role}</h3>
            <div class="mono-label">${j.org} · ${j.dates}</div>
            <div class="xp__place">${j.place}</div>
            ${j.points.length ? `<ul>${list(j.points)}</ul>` : ""}
          </div>
        </article>`)
      .join("");
  }

  function renderParcels() {
    const featured = projects
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => p.featured)
      .sort((a, b) => a.p.featured - b.p.featured);
    $("#parcels").innerHTML = featured
      .map(({ p, i }, n) => `
        <button class="parcel taped" type="button" data-project="${i}" aria-label="Open ${p.title}">
          ${art(p, i, 240, n === 1 ? 240 : 300)}
          <span class="parcel__label"><span>${p.tag}</span><span>No.0${n + 1}</span></span>
        </button>`)
      .join("");
  }

  function renderSnaps() {
    const rots = [-2.5, 1.8, -1.2, 2.2, -1.6, 1];
    for (const group of [1, 2]) {
      $(`#snaps-${group}`).innerHTML = projects
        .map((p, i) => p.group !== group ? "" : `
          <button class="snap taped reveal" type="button" data-project="${i}" style="--rot:${rots[i % rots.length]}deg">
            ${art(p, i)}
            <span class="snap__cap">${p.title}</span>
            <span class="mono-label">${p.tag}</span>
          </button>`)
        .join("");
    }
  }

  function renderEmail() {
    for (const a of document.querySelectorAll("[data-email]")) {
      a.href = `mailto:${email}`;
      if (a.dataset.email === "text") a.textContent = email;
    }
  }

  /* ---------- lightbox (native <dialog>: focus trap + Esc for free) ---------- */
  function setupLightbox() {
    const dlg = $("#lightbox");
    const fill = i => {
      const p = projects[i];
      $("#lb-art").innerHTML = art(p, i, 480, 270);
      $("#lb-tag").textContent = p.tag;
      $("#lb-title").textContent = p.title;
      $("#lb-desc").textContent = p.desc;
      $("#lb-points").innerHTML = list(p.points);
      $("#lb-stack").innerHTML = list(p.stack);
    };
    document.addEventListener("click", e => {
      const trigger = e.target.closest("[data-project]");
      if (!trigger) return;
      fill(+trigger.dataset.project);
      dlg.showModal();
    });
    $("#lb-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); }); // backdrop
  }

  /* ---------- toast + email buttons ---------- */
  function setupContact() {
    const toast = $("#toast");
    let timer;
    const say = msg => {
      toast.textContent = msg;
      toast.classList.add("is-shown");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("is-shown"), 2600);
    };
    $("#copy-email").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(email); say("Email copied ✦"); }
      catch { say(`Copy blocked here: ${email}`); }
    });
    $("#send-email").addEventListener("click", () => say("Opening your mail app…"));
  }

  /* ---------- scroll reveal ---------- */
  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(el => io.observe(el));
  }

  renderTools();
  renderExperience();
  renderParcels();
  renderSnaps();
  renderEmail();
  setupLightbox();
  setupContact();
  setupReveal(); // last, so rendered cards are observed too
})();
