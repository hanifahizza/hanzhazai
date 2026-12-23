const cover = (title, src) => `<div class="thumb">${src ? `<img src="${src}" alt="${title}" loading="lazy"><span hidden>${title}</span>` : title}</div>`;
const enableImageFallbacks = root => $$("img", root).forEach(img => img.addEventListener("error", () => {
  const fallback = img.nextElementSibling;
  if (fallback) fallback.hidden = false;
  img.remove();
}, { once:true }));
class ProjectManager {
  constructor(lang, modal){ this.lang = lang; this.modal = modal; this.filter = "all"; this.pills = new SlidingPillNavigation($("#filters")); }
  render(){
    const t = this.lang.t, grid = $("#projects"), bar = $("#filters");
    bar.innerHTML = ["all","web","app","design"].map(f => `<button data-f="${f}" aria-pressed="${f === this.filter}">${t(f)}</button>`).join("");
    bar.onclick = e => { const button = e.target.closest("button[data-f]"); if (button) { this.filter = button.dataset.f; this.render(); $$(".reveal", grid).forEach(c => c.classList.add("in")); } };
    this.pills.refresh();
    const shown = DATA.projects.filter(p => this.filter === "all" || p.groups.includes(this.filter));
    grid.innerHTML = shown.map(p => `<article class="card reveal">${cover(p.title, p.images[0])}<small>${p.kind}</small><h3>${p.title}</h3><p>${t(p.desc)}</p><p><small>${p.tech}</small></p><button class="btn">${t("details")}</button></article>`).join("");
    enableImageFallbacks(grid);
    [...grid.children].forEach((c, i) => c.onclick = () => this.modal.open(shown[i]));
  }
}
class CertificateManager {
  constructor(lang, viewer){
    this.lang = lang;
    this.viewer = viewer;
    const tabs = $("#tabs");
    this.pills = new SlidingPillNavigation(tabs);
    tabs.onclick = e => {
      const button = e.target.closest("button[data-tab]");
      if (!button) return;
      const tab = button.dataset.tab;
      $$("#tabs button").forEach(b => b.setAttribute("aria-pressed", b === button));
      ["awards","certs"].forEach(id => $("#" + id).hidden = id !== tab);
      $$("#" + tab + " .reveal").forEach(c => c.classList.add("in"));
      this.pills.refresh();
    };
  }
  render(){
    const t = this.lang.t, all = DATA.certificates, box = $("#certs");
    box.innerHTML = all.map(c => `<article class="card reveal">${cover(t(c.title), c.image)}<h3>${t(c.title)}</h3><p>${c.by} · ${c.year}</p><button class="btn">${t("view")}</button></article>`).join("");
    enableImageFallbacks(box);
    this.pills.refresh();
    $$("button", box).forEach((b, i) => b.onclick = () => this.viewer.open(all, i));
  }
}
class GalleryManager {
  constructor(viewer, lang){
    this.viewer = viewer;
    this.lang = lang;
    const grid = $("#galleryGrid");
    grid.onclick = event => {
      const item = event.target.closest("button[data-index]");
      if (item) this.viewer.open(DATA.gallery, Number(item.dataset.index));
    };
  }
  render(){
    const grid = $("#galleryGrid"), t = this.lang.t;
    grid.innerHTML = DATA.gallery.map((src, index) => `<button class="gallery-item glass reveal" type="button" data-index="${index}" aria-label="${t("viewPhoto")} ${index + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("");
    $$("img", grid).forEach(img => img.addEventListener("error", () => {
      img.closest(".gallery-item")?.classList.add("image-missing");
      img.remove();
    }, { once:true }));
  }
}
