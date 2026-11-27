const filters = [...document.querySelectorAll(".filter-chip")];
const services = [...document.querySelectorAll(".service-card")];
const serviceCount = document.querySelector(".service-count");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.filter;
    let visible = 0;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    services.forEach((card) => {
      const show = choice === "todos" || card.dataset.category === choice;
      card.hidden = !show;
      if (show) visible += 1;
    });
    serviceCount.textContent = `${visible} ${visible === 1 ? "opção" : "opções"}`;
  });
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  nav.classList.toggle("is-open", open);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
  }
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observed = document.querySelectorAll(".section-heading, .service-card, .gallery-photo, .team-card");
  observed.forEach((element) => element.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -45px 0px", threshold: 0.08 });
  observed.forEach((element) => observer.observe(element));
}
