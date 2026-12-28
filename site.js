(() => {
  "use strict";
  const phone = "5546999754900";
  const messageByMode = {
    mensalistas: "Olá! Conheci a SYNGEST pelo site e gostaria de solicitar uma demonstração da gestão de mensalistas.",
    equipe: "Olá! Conheci a SYNGEST pelo site e gostaria de solicitar uma demonstração da gestão de equipes amadoras.",
    geral: "Olá! Conheci a SYNGEST pelo site e gostaria de conhecer melhor a plataforma e solicitar uma demonstração."
  };
  document.querySelectorAll("[data-demo]").forEach(link => {
    const mode = link.getAttribute("data-demo");
    link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(messageByMode[mode] || messageByMode.geral);
  });
  const logo = document.querySelector(".brand-image");
  const fallback = document.querySelector(".brand-fallback");
  const showLogo = () => {
    if (logo.naturalWidth > 0) {
      logo.hidden = false;
      fallback.hidden = true;
    }
  };
  logo.addEventListener("load", showLogo);
  if (logo.complete) showLogo();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  const setMenu = open => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", e => {
    if (toggle.getAttribute("aria-expanded") === "true" && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  window.matchMedia("(min-width: 951px)").addEventListener("change", event => {
    if (event.matches) setMenu(false);
  });

  const examples = {
    mensalistas: {
      stats: [
        ["Atletas ativos", "32", "Jogadores cadastrados", true],
        ["Mensalidades pagas", "26/32", "Controle do mês", false],
        ["Saldo atual", "R$ 850", "Receitas menos despesas", true]
      ],
      presence: "18 de 22", progress: "82%"
    },
    equipe: {
      stats: [
        ["Atletas ativos", "24", "Elenco cadastrado", true],
        ["Jogos realizados", "12", "Histórico da temporada", false],
        ["Saldo atual", "R$ 1.250", "Receitas menos despesas", true]
      ],
      presence: "20 de 24", progress: "83%"
    }
  };
  const modeButtons = document.querySelectorAll(".mode-button");
  const stats = document.querySelector("#demo-stats");
  modeButtons.forEach(button => button.addEventListener("click", () => {
    const mode = button.getAttribute("data-mode");
    const sample = examples[mode];
    if (!sample) return;
    modeButtons.forEach(btn => {
      const selected = btn === button;
      btn.classList.toggle("active", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
    stats.replaceChildren(...sample.stats.map(([label, value, note, positive]) => {
      const card = document.createElement("div");
      card.className = "dashboard-stat";
      const name = document.createElement("span");
      const metric = document.createElement("strong");
      const caption = document.createElement("small");
      name.textContent = label; metric.textContent = value; caption.textContent = note;
      if (positive) caption.className = "positive";
      card.append(name, metric, caption);
      return card;
    }));
    document.querySelector("#demo-presence").textContent = sample.presence;
    document.querySelector("#demo-progress").style.width = sample.progress;
  }));
  document.querySelector("#year").textContent = String(new Date().getFullYear());
})();
