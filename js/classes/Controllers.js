const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
class LanguageController {
  constructor(){ this.lang = store.get("lang") === "en" ? "en" : "id"; }
  t = x => x?.id !== undefined ? x[this.lang] : translations[this.lang][x] ?? x;
  apply(){ document.documentElement.lang = this.lang; $$("[data-i18n]").forEach(e => e.textContent = this.t(e.dataset.i18n)); }
  toggle(){ this.lang = this.lang === "id" ? "en" : "id"; store.set("lang", this.lang); }
}
class ThemeController {
  constructor(button){
    const set = v => { document.documentElement.dataset.theme = v; store.set("theme", v); };
    set(store.get("theme") || "light");
    button.onclick = () => { const next = document.documentElement.dataset.theme === "light" ? "dark" : "light"; document.startViewTransition ? document.startViewTransition(() => set(next)) : set(next); };
  }
}
class Navigation {
  constructor(header){
    const burger = $("#burger"), menu = $("#menu"), links = $$("#menu a");
    const indicator = document.createElement("span");
    indicator.id = "menuIndicator";
    indicator.setAttribute("aria-hidden", "true");
    menu.prepend(indicator);
    let activeLink = links[0];
    const moveIndicator = link => {
      if (!link || !menu.clientWidth) return;
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.height = `${link.offsetHeight}px`;
      indicator.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
      indicator.classList.toggle("is-active", link === activeLink);
      menu.classList.add("indicator-ready");
    };
    const scheduleIndicator = (link, attempts = 0) => {
      if (!menu.clientWidth && attempts < 10) {
        requestAnimationFrame(() => scheduleIndicator(link, attempts + 1));
        return;
      }
      moveIndicator(link);
    };
    const setActive = link => {
      if (!link) return;
      activeLink = link;
      links.forEach(a => a.classList.toggle("active", a === link));
      scheduleIndicator(link);
    };
    const toggle = o => {
      header.classList.toggle("open", o);
      burger.setAttribute("aria-expanded", o);
      if (o) scheduleIndicator(activeLink);
    };
    burger.onclick = () => toggle(!header.classList.contains("open"));
    links.forEach(link => {
      link.addEventListener("click", () => { setActive(link); toggle(false); });
      const preview = () => { menu.classList.add("has-hover"); moveIndicator(link); };
      link.addEventListener("pointerenter", preview);
      link.addEventListener("focus", preview);
    });
    menu.addEventListener("pointerleave", () => { menu.classList.remove("has-hover"); moveIndicator(activeLink); });
    menu.addEventListener("focusout", event => {
      if (!menu.contains(event.relatedTarget)) {
        menu.classList.remove("has-hover");
        moveIndicator(activeLink);
      }
    });
    const menuResizeObserver = new ResizeObserver(() => moveIndicator(activeLink));
    menuResizeObserver.observe(menu);
    const updateHeader = () => {
      header.classList.toggle("scrolled", scrollY > 20);
    };
    const sections = $$("main section");
    const visibility = new Map(sections.map(section => [section, 0]));
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => visibility.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0));
      const current = [...visibility].sort((a, b) => b[1] - a[1])[0];
      if (current?.[1] > 0) setActive(links.find(link => link.hash === `#${current[0].id}`));
    }, { threshold: [0, .1, .25, .5], rootMargin: "-25% 0px -60% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
    addEventListener("scroll", updateHeader, { passive: true });
    addEventListener("resize", () => moveIndicator(activeLink), { passive: true });
    setActive(links.find(link => link.hash === `#${sections[0]?.id}`) || links[0]);
    setTimeout(() => moveIndicator(activeLink), 0);
    addEventListener("load", () => scheduleIndicator(activeLink), { once: true });
    addEventListener("pageshow", () => scheduleIndicator(activeLink));
    document.fonts?.ready.then(() => scheduleIndicator(activeLink));
    updateHeader();
  }
}
class SlidingPillNavigation {
  constructor(container){
    this.container = container;
    this.indicator = null;
    this.container.classList.add("pill-nav");
    this.container.addEventListener("pointerover", event => {
      const button = event.target.closest("button");
      if (button && this.container.contains(button)) {
        this.container.classList.add("has-hover");
        this.move(button, false);
      }
    });
    this.container.addEventListener("pointerleave", () => {
      this.container.classList.remove("has-hover");
      this.move(this.activeButton(), true);
    });
    this.container.addEventListener("focusin", event => {
      const button = event.target.closest("button");
      if (button && this.container.contains(button)) {
        this.container.classList.add("has-hover");
        this.move(button, false);
      }
    });
    this.container.addEventListener("focusout", event => {
      if (!this.container.contains(event.relatedTarget)) {
        this.container.classList.remove("has-hover");
        this.move(this.activeButton(), true);
      }
    });
    this.refresh();
  }
  activeButton(){ return this.container.querySelector("button[aria-pressed='true']"); }
  refresh(){
    if (!this.indicator || !this.container.contains(this.indicator)) {
      this.indicator = document.createElement("span");
      this.indicator.className = "pill-indicator";
      this.indicator.setAttribute("aria-hidden", "true");
      this.container.prepend(this.indicator);
    }
    requestAnimationFrame(() => this.move(this.activeButton(), true));
  }
  move(button, active){
    if (!button || !this.container.clientWidth || !this.indicator) return;
    this.indicator.style.width = `${button.offsetWidth}px`;
    this.indicator.style.height = `${button.offsetHeight}px`;
    this.indicator.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
    this.indicator.classList.toggle("is-active", active);
  }
}
