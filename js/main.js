(() => {
  const lang = new LanguageController(), anim = new AnimationController(), dialog = $("#modal");
  // Satu dialog dipakai bergantian: handler dipasang saat dibuka
  const popup = Type => ({ open: (...a) => new Type(dialog, lang).open(...a) });
  const projects = new ProjectManager(lang, popup(ProjectModal)), certs = new CertificateManager(lang, popup(CertificateViewer));
  const gallery = new GalleryManager(popup(GalleryViewer), lang);
  const render = () => {
    const t = lang.t;
    lang.apply();
    $("#educationGrid").innerHTML = DATA.education.map(e => `<article class="education-card glass reveal"><div class="institution-logo"><img src="${e.logo}" alt="Logo ${e.institution}" loading="lazy"></div><div class="education-copy"><h3>${e.institution}</h3><p class="education-program">${t(e.program)}</p><div class="education-meta"><span>${t(e.degree)}</span><span>${t(e.period)}</span></div></div></article>`).join("");
    $("#languageGrid").innerHTML = DATA.languages.map(l => `<article class="language-card glass reveal"><img class="language-flag" src="${l.flag}" alt="${t(l.name)} flag" loading="lazy"><div class="language-copy"><h3>${t(l.name)}</h3><p>${t(l.level)}</p>${l.progress ? `<div class="language-progress" role="progressbar" aria-label="${t(l.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${l.progress}"><span style="width:${l.progress}%"></span></div>` : ""}</div></article>`).join("");
    $("#timeline").innerHTML = DATA.experience.map(([o, r, pts]) => `<li class="card reveal"><h3>${o}</h3><b>${r}</b><ul>${pts.map(p => `<li>${t(p)}</li>`).join("")}</ul></li>`).join("");
    $("#skillGrid").innerHTML = DATA.skills.map(([icon, name, items]) => `<article class="card reveal"><i data-lucide="${icon}"></i><h3>${t(name)}</h3><ul class="chips">${items.map(x => `<li>${t(x)}</li>`).join("")}</ul></article>`).join("");
    $("#awards").innerHTML = DATA.awards.map(([n, d]) => `<article class="card reveal"><i data-lucide="medal"></i><h3>${n}</h3><p>${t(d)}</p></article>`).join("");
    projects.render(); certs.render(); gallery.render();
    anim.split($("#title")); anim.reveal(); window.lucide?.createIcons();
  };
  $("#track").innerHTML = `<span>${DATA.marquee}</span>`.repeat(8);
  if (DATA.photo) $("#photo").innerHTML = `<img src="${DATA.photo}" alt="Nur Hanifah Izzati">`;
  $$(".cv").forEach(a => { a.href = DATA.cv; a.download = ""; });
  new ThemeController($("#theme")); render();
  $("#lang").onclick = () => { lang.toggle(); render(); };
  new Navigation($("#nav")); new ParallaxEffect(); new EntranceAnimation().play();
})();
