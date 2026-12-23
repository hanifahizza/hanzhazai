class ImageSlider {
  constructor(root, images, lang, start = 0){
    const t = lang.t, n = images.length || 1;
    root.className = "slider";
    root.innerHTML = `<div class="slides" tabindex="0">${(images.length ? images : [""]).map((src, i) => `<div class="slide">${src ? `<img src="${src}" alt="${i + 1}" loading="lazy" draggable="false">` : `<span>${t("noimg")}</span>`}</div>`).join("")}</div><div class="ctrl"></div>`;
    $$(".slide img", root).forEach(img => img.addEventListener("error", () => {
      const placeholder = document.createElement("span");
      placeholder.textContent = t("noimg");
      img.replaceWith(placeholder);
    }, { once:true }));
    const track = $(".slides", root), ctrl = $(".ctrl", root);
    if (n > 1) {
      ctrl.innerHTML = `<button class="btn" data-step="-1">‹ ${t("prev")}</button>${images.map((_, i) => `<button class="dot" data-go="${i}" aria-label="${i + 1}"></button>`).join("")}<b></b><button class="btn" data-step="1">${t("next")} ›</button>`;
    }
    const index = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
    const paint = i => { if (n < 2) return; $$(".dot", ctrl).forEach((d, k) => d.setAttribute("aria-pressed", k === i)); $("b", ctrl).textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`; };
    const go = i => { i = (i + n) % n; track.scrollTo({ left: i * track.clientWidth }); paint(i); };
    ctrl.onclick = e => { const d = e.target.dataset; if (d.step) go(index() + +d.step); if (d.go) go(+d.go); };
    track.onscroll = () => paint(index());
    let x = null, moved = false;
    track.onpointerdown = e => { moved = false; if (e.pointerType === "mouse") { x = e.clientX; track.setPointerCapture(e.pointerId); } };
    track.onpointermove = e => { if (x === null) return; const d = x - e.clientX; if (Math.abs(d) > 4) { moved = true; track.classList.add("drag"); track.scrollLeft += d; x = e.clientX; } };
    track.onpointerup = track.onpointercancel = () => { x = null; if (moved) { track.classList.remove("drag"); go(index()); } };
    track.ondblclick = null;
    track.addEventListener("pointerup", e => { const img = !moved && document.elementFromPoint(e.clientX, e.clientY); if (img?.tagName === "IMG") img.style.setProperty("--z", img.style.getPropertyValue("--z") > 1 ? 1 : 2); });
    this.key = e => { if (e.key === "ArrowLeft") { e.preventDefault(); go(index() - 1); } if (e.key === "ArrowRight") { e.preventDefault(); go(index() + 1); } };
    this.zoom = f => { const img = $$(".slide", track)[index()]?.querySelector("img"); if (img) img.style.setProperty("--z", Math.min(3, Math.max(1, +(img.style.getPropertyValue("--z") || 1) + f))); };
    requestAnimationFrame(() => {
      track.classList.add("drag");
      go(start);
      requestAnimationFrame(() => track.classList.remove("drag"));
    });
  }
}
class Popup {
  constructor(dialog, lang){
    this.el = dialog; this.lang = lang;
    dialog.onclick = e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) this.close(); } if (e.target.dataset.close !== undefined) this.close(); };
    dialog.oncancel = e => { e.preventDefault(); this.close(); };
    dialog.onkeydown = e => this.slider?.key(e);
  }
  show(html, images, start){
    this.el.classList.remove("gallery-lightbox");
    this.el.innerHTML = `<button class="btn close" data-close>${this.lang.t("close").toUpperCase()} ✕</button><div></div>${html}`;
    this.el.showModal(); document.body.style.overflow = "hidden";
    this.slider = new ImageSlider(this.el.children[1], images, this.lang, start);
  }
  close(){ this.el.classList.add("closing"); setTimeout(() => { this.el.classList.remove("closing"); this.el.close(); document.body.style.overflow = ""; }, calm ? 0 : 240); }
}
class ProjectModal extends Popup {
  open(p){ const t = this.lang.t; this.show(`<h2>${p.title}</h2><small>${p.kind}</small><p>${t(p.desc)}</p>${p.role ? `<p><b>${t("role")}:</b> ${t(p.role)}</p>` : ""}<p><b>${t("tech")}:</b> ${p.tech}</p>${p.link ? `<a class="btn main" href="${p.link}" target="_blank" rel="noopener">${t("visit")}</a>` : ""}`, p.images); }
}
class CertificateViewer extends Popup {
  open(list, i){
    // Judul mengikuti daftar berurutan di bawah gambar
    this.show(`<div class="ctrl"><button class="btn" data-zoom="-.5">Zoom −</button><button class="btn" data-zoom=".5">Zoom +</button></div><ol>${list.map(c => `<li>${this.lang.t(c.title)} — ${c.by}, ${c.year}</li>`).join("")}</ol>`, list.map(c => c.image), i);
    $$("[data-zoom]", this.el).forEach(b => b.onclick = () => this.slider.zoom(+b.dataset.zoom));
  }
}
class GalleryViewer extends Popup {
  open(images, start){
    this.show("", images, start);
    this.el.classList.add("gallery-lightbox");
  }
}
