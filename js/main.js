import { ARCHIVE, MOVEMENTS } from "./data.js";
import { ArchiveScene } from "./scene.js";
import { ArchiveUI } from "./ui.js";

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const canvas = document.getElementById("stage");
const fallback = document.getElementById("fallback");

let scene = {
  setIndex() {},
};

if (webglOk() && canvas) {
  scene = new ArchiveScene(canvas, (index) => ui.go(index));
} else if (fallback) {
  fallback.hidden = false;
  canvas.hidden = true;
}

const ui = new ArchiveUI({ scene });

if (!webglOk() && fallback) {
  fallback.innerHTML =
    `<ol class="fallback-list">` +
    MOVEMENTS.map(
      (m, i) =>
        `<li><button data-i="${i}"><b>${m.yearStart}</b> ${m.title}</button></li>`
    ).join("") +
    `</ol>`;
  fallback.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) ui.go(Number(b.dataset.i));
  });
}

document.getElementById("intro-title").textContent = ARCHIVE.title;
document.getElementById("intro-blurb").textContent = ARCHIVE.blurb;
document.getElementById("intro-years").textContent = ARCHIVE.years;

document.getElementById("count-label").textContent = `${MOVEMENTS.length} movements`;
