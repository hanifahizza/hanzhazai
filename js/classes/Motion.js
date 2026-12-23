class AnimationController {
  constructor(){ this.initialized = false; this.revealObserver = null; }
  split(el){ let i = 0; const text = el.textContent.trim(); el.setAttribute("aria-label", text.replace(/\s+/g, " ")); el.innerHTML = text.split("\n").map(line => line.split(" ").map(w => `<span class="word" aria-hidden="true">${[...w].map(c => `<span class="ch" style="animation-delay:${300 + i++ * 25}ms">${c}</span>`).join("")}</span>`).join(" ")).join("<br>"); }
  reveal(){
    const targets = $$("main section > h1, main section > h2, main section > .hero-content, main section > figure, main section > .chips, main section > .contact, main section .education-card, main section .timeline > li, main section .grid > .card, main section .language-card, main section .gallery-item, main section .card");
    const grouped = new Map();
    targets.forEach(target => {
      const section = target.closest("section");
      if (!grouped.has(section)) grouped.set(section, []);
      grouped.get(section).push(target);
    });
    grouped.forEach(elements => elements.forEach((element, index) => {
      if (this.initialized || calm) {
        element.classList.add("reveal", "in");
        return;
      }
      element.classList.add("reveal");
      const stagger = `${Math.min(index * 100, 400)}ms`;
      element.style.transitionDelay = `${stagger}, ${stagger}, 0s, 0s, 0s, 0s`;
      const rect = element.getBoundingClientRect();
      if (rect.top < innerHeight * .92 && rect.bottom > 0) element.classList.add("in");
    }));
    this.initialized = true;
    if (calm) return;
    if (!this.revealObserver) this.revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        this.revealObserver.unobserve(entry.target);
      }
    }), { threshold: .08, rootMargin: "0px 0px -5% 0px" });
    $$(".reveal:not(.in)").forEach(element => this.revealObserver.observe(element));
  }
}
class EntranceAnimation {
  play(){ if (window.gsap && !calm) gsap.from("#nav .logo, #menu > *", { opacity: 0, y: -12, stagger: .07, duration: .5, clearProps: "all" }); }
}
class ParallaxEffect {
  constructor(){
    if (calm) return;
    $("#snow").innerHTML = Array.from({ length: 32 }, (_, i) => {
      const size = 2 + (i * 7 % 5);
      const duration = 14 + (i * 3 % 12);
      const opacity = (30 + i * 11 % 55) / 100;
      return `<b style="left:${(i * 37 + 11) % 100}%;width:${size}px;height:${size}px;opacity:${opacity};animation-duration:${duration}s;animation-delay:-${i * 1.7}s"></b>`;
    }).join("");
    addEventListener("scroll", () => $$("[data-speed]").forEach(e => e.style.translate = `0 ${scrollY * e.dataset.speed}px`), { passive: true });
    if (window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); gsap.fromTo("#timeline", { "--grow": 0 }, { "--grow": 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 75%", end: "bottom 60%", scrub: true } }); }
  }
}
