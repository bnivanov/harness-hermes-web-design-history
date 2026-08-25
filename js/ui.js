import { ARCHIVE, MOVEMENTS } from "./data.js";

const $ = (sel, root = document) => root.querySelector(sel);

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export class ArchiveUI {
  constructor({ scene }) {
    this.scene = scene;
    this.view = "human";
    this.index = 0;
    this.introDismissed = false;

    this.root = document.body;
    this.els = {
      kicker: $("#hud-kicker"),
      title: $("#inspect-title"),
      era: $("#inspect-era"),
      years: $("#inspect-years"),
      body: $("#inspect-body"),
      viewHuman: $("#view-human"),
      viewAgent: $("#view-agent"),
      film: $("#filmstrip"),
      counter: $("#hud-counter"),
      skip: $("#intro-skip"),
      intro: $("#intro"),
      copyBtn: $("#copy-spec"),
      jsonLink: $("#json-link"),
    };

    this._bind();
    this._film();
    this._fromHash();
    this.render();
  }

  _bind() {
    this.els.viewHuman.addEventListener("click", () => this.setView("human"));
    this.els.viewAgent.addEventListener("click", () => this.setView("agent"));
    this.els.skip.addEventListener("click", () => this.dismissIntro());
    this.els.copyBtn.addEventListener("click", () => this.copySpec());

    window.addEventListener("keydown", (e) => {
      if (e.target.matches("input,textarea")) return;
      if (e.key === "ArrowRight" || e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        this.go(this.index + 1);
      } else if (e.key === "ArrowLeft" || e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        this.go(this.index - 1);
      } else if (e.key === "1") this.setView("human");
      else if (e.key === "2") this.setView("agent");
      else if (e.key === "Escape") this.dismissIntro();
      else if (e.key === "Enter" && !this.introDismissed) this.dismissIntro();
    });

    window.addEventListener("hashchange", () => this._fromHash());

    let wheelLock = 0;
    window.addEventListener(
      "wheel",
      (e) => {
        if (Date.now() < wheelLock) return;
        if (Math.abs(e.deltaY) < 18) return;
        wheelLock = Date.now() + 420;
        this.go(this.index + (e.deltaY > 0 ? 1 : -1));
        if (!this.introDismissed) this.dismissIntro();
      },
      { passive: true }
    );

    let touchY = null;
    window.addEventListener("touchstart", (e) => {
      touchY = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener(
      "touchend",
      (e) => {
        if (touchY == null) return;
        const dy = touchY - e.changedTouches[0].clientY;
        touchY = null;
        if (Math.abs(dy) < 40) return;
        this.go(this.index + (dy > 0 ? 1 : -1));
        if (!this.introDismissed) this.dismissIntro();
      },
      { passive: true }
    );
  }

  _film() {
    this.els.film.innerHTML = MOVEMENTS.map(
      (m, i) =>
        `<button class="bead" data-i="${i}" style="--bead:${m.accent}" title="${escapeHtml(m.title)}">
          <span class="bead-year">${m.yearStart}</span>
        </button>`
    ).join("");
    this.els.film.addEventListener("click", (e) => {
      const b = e.target.closest(".bead");
      if (!b) return;
      this.go(Number(b.dataset.i));
      this.dismissIntro();
    });
  }

  _fromHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [view, id] = raw.split("/");
    if (view === "human" || view === "agent") this.view = view;
    if (id) {
      const i = MOVEMENTS.findIndex((m) => m.id === id);
      if (i >= 0) {
        this.index = i;
        this.scene.setIndex(i);
      }
    }
    this.render();
  }

  _writeHash() {
    const id = MOVEMENTS[this.index].id;
    const next = `#/${this.view}/${id}`;
    if (location.hash !== next) history.replaceState(null, "", next);
  }

  setView(view) {
    this.view = view === "agent" ? "agent" : "human";
    this.root.dataset.view = this.view;
    this._writeHash();
    this.render();
  }

  go(i) {
    const next = Math.max(0, Math.min(MOVEMENTS.length - 1, i));
    if (next === this.index && this.introDismissed) return;
    this.index = next;
    this.scene.setIndex(next);
    this._writeHash();
    this.render();
  }

  dismissIntro() {
    if (this.introDismissed) return;
    this.introDismissed = true;
    this.els.intro.classList.add("is-gone");
    this.root.classList.add("is-live");
  }

  async copySpec() {
    const m = MOVEMENTS[this.index];
    const text = this.view === "agent" ? m.agent.prompt : `${m.title} (${m.yearStart}–${m.yearEnd})\n\n${m.thesis}\n\n${m.story}`;
    try {
      await navigator.clipboard.writeText(text);
      this.els.copyBtn.textContent = "Copied";
      setTimeout(() => {
        this.els.copyBtn.textContent = this.view === "agent" ? "Copy prompt" : "Copy reading";
      }, 1400);
    } catch {
      this.els.copyBtn.textContent = "Copy failed";
    }
  }

  render() {
    const m = MOVEMENTS[this.index];
    const n = String(this.index + 1).padStart(2, "0");
    const total = String(MOVEMENTS.length).padStart(2, "0");
    this.els.counter.textContent = `${n} / ${total}`;
    this.els.kicker.textContent = ARCHIVE.kicker;
    this.els.era.textContent = m.era;
    this.els.years.textContent = `${m.yearStart} — ${m.yearEnd}`;
    this.els.title.textContent = m.title;
    this.root.style.setProperty("--era", m.accent);
    this.root.dataset.view = this.view;

    this.els.viewHuman.classList.toggle("is-on", this.view === "human");
    this.els.viewAgent.classList.toggle("is-on", this.view === "agent");
    this.els.viewHuman.setAttribute("aria-selected", String(this.view === "human"));
    this.els.viewAgent.setAttribute("aria-selected", String(this.view === "agent"));
    this.els.copyBtn.textContent = this.view === "agent" ? "Copy prompt" : "Copy reading";
    this.els.jsonLink.href = `./data/movements.json#${m.id}`;

    [...this.els.film.children].forEach((el, i) => {
      el.classList.toggle("is-on", i === this.index);
    });

    this.els.body.innerHTML = this.view === "human" ? this._human(m) : this._agent(m);
  }

  _human(m) {
    const examples = m.examples
      .map(
        (ex) =>
          `<li><strong>${escapeHtml(ex.name)}</strong> <em>${escapeHtml(ex.year)}</em><span>${escapeHtml(ex.note)}</span></li>`
      )
      .join("");
    return `
      <p class="lede">${escapeHtml(m.thesis)}</p>
      <p>${escapeHtml(m.story)}</p>
      <h3>Notable examples</h3>
      <ul class="examples">${examples}</ul>
      <p class="after">${escapeHtml(m.aftermath)}</p>
    `;
  }

  _agent(m) {
    const a = m.agent;
    const swatches = Object.entries(a.tokens)
      .map(([k, v]) => {
        const isColor = /^#|rgba?/i.test(v);
        return `<div class="swatch">${isColor ? `<i style="background:${escapeHtml(v)}"></i>` : ""}<code>${escapeHtml(k)}</code><span>${escapeHtml(v)}</span></div>`;
      })
      .join("");
    const dont = a.dont.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
    const type = Object.entries(a.type)
      .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
      .join("");
    return `
      <p class="lede">${escapeHtml(a.intent)}</p>
      <p class="aliases">Also called ${escapeHtml(a.aliases.join(" · "))}</p>
      <h3>Tokens</h3>
      <div class="swatches">${swatches}</div>
      <h3>Type</h3>
      <table class="spec">${type}</table>
      <h3>Layout grammar</h3>
      <p>${escapeHtml(a.layout)}</p>
      <h3>Motion</h3>
      <p>${escapeHtml(a.motion)}</p>
      <h3>Stack</h3>
      <p>${escapeHtml(a.stack)}</p>
      <h3>Prompt recipe</h3>
      <pre class="prompt">${escapeHtml(a.prompt)}</pre>
      <h3>CSS recipe</h3>
      <pre class="prompt">${escapeHtml(a.css)}</pre>
      <h3>Do not</h3>
      <ul class="dont">${dont}</ul>
      <h3>Constraints</h3>
      <p>${escapeHtml(a.constraints)}</p>
    `;
  }
}
